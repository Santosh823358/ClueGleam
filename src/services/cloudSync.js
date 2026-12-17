/**
 * Optional Google Account Cloud Sync & Gmail Recovery Vault for ClueGleam.
 * 100% optional — Guest play never blocks the user.
 * When liveConfig.googleClientId is configured in content-manifest.json, enables
 * Google Identity Services + Google Drive appDataFolder automatic sync.
 * Also generates portable signed Save Codes linked to the player's Gmail anytime.
 */

import { decodeSignedSave, encodeSignedSave } from './platform.js';

const DRIVE_FILE_NAME = 'cluegleam_cloud_save_v1.json';
const CREATOR_CLIENT_ID_KEY = 'cluegleam_google_client_id';

export function getEffectiveGoogleClientId(manifestClientId = '') {
  try {
    const localOverride = localStorage.getItem(CREATOR_CLIENT_ID_KEY) || '';
    if (localOverride && localOverride.includes('.apps.googleusercontent.com')) return localOverride.trim();
  } catch {}
  return typeof manifestClientId === 'string' && manifestClientId.includes('.apps.googleusercontent.com')
    ? manifestClientId.trim()
    : '';
}

export function setLocalGoogleClientId(rawId = '') {
  try {
    const clean = String(rawId || '').trim();
    if (clean) localStorage.setItem(CREATOR_CLIENT_ID_KEY, clean);
    else localStorage.removeItem(CREATOR_CLIENT_ID_KEY);
  } catch {}
}

function loadGsiScript() {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || window.google?.accounts?.oauth2) {
      resolve(Boolean(window.google?.accounts?.oauth2));
      return;
    }
    const existing = document.querySelector('script[data-cg-gsi="1"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(Boolean(window.google?.accounts?.oauth2)));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.defer = true;
    s.dataset.cgGsi = '1';
    s.onload = () => resolve(Boolean(window.google?.accounts?.oauth2));
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
}

async function fetchGoogleUserInfo(accessToken) {
  const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  if (!res.ok) return null;
  return res.json();
}

async function findDriveSaveFile(accessToken) {
  const q = encodeURIComponent(`name='${DRIVE_FILE_NAME}' and trashed=false`);
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id,name,modifiedTime)`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );
  if (!res.ok) return null;
  const json = await res.json();
  return json.files?.[0] || null;
}

export async function signInWithGoogleLive({ clientId, currentProgress }) {
  if (!clientId || typeof clientId !== 'string' || !clientId.includes('.apps.googleusercontent.com')) {
    return { ok: false, mode: 'needs-client-id', error: 'Live Google Drive OAuth Client ID is not configured yet.' };
  }
  const loaded = await loadGsiScript();
  if (!loaded || !window.google?.accounts?.oauth2) {
    return { ok: false, mode: 'offline', error: 'Could not load Google Sign-In SDK (check internet connection).' };
  }

  return new Promise((resolve) => {
    try {
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        prompt: 'select_account',
        scope: 'https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/drive.appdata',
        callback: async (tokenRes) => {
          if (!tokenRes || tokenRes.error || !tokenRes.access_token) {
            resolve({ ok: false, mode: 'cancelled', error: tokenRes?.error_description || 'Sign-in cancelled.' });
            return;
          }
          const token = tokenRes.access_token;
          try {
            const profile = await fetchGoogleUserInfo(token);
            const existingFile = await findDriveSaveFile(token);
            let restoredState = null;

            if (existingFile?.id) {
              const dl = await fetch(
                `https://www.googleapis.com/drive/v3/files/${existingFile.id}?alt=media`,
                { headers: { Authorization: `Bearer ${token}` } }
              );
              if (dl.ok) {
                const rawText = await dl.text();
                restoredState = decodeSignedSave(rawText);
              }
            }

            // Merge rule: keep whichever save has more solved levels/IQ
            const curSolved = Object.keys(currentProgress?.completed || {}).length;
            const cloudSolved = Object.keys(restoredState?.completed || {}).length;
            const finalState =
              restoredState && (cloudSolved > curSolved || (cloudSolved === curSolved && (restoredState.iq || 0) > (currentProgress.iq || 0)))
                ? restoredState
                : currentProgress;

            // Upload latest merged save to Google Drive appDataFolder
            const signedPayload = encodeSignedSave({
              ...finalState,
              playerName: profile?.name || finalState.playerName,
              googleAccount: {
                linked: true,
                email: profile?.email || '',
                displayName: profile?.name || finalState.playerName || 'Player',
                lastSyncedAt: Date.now(),
                driveSynced: true
              }
            });

            if (existingFile?.id) {
              await fetch(`https://www.googleapis.com/upload/drive/v3/files/${existingFile.id}?uploadType=media`, {
                method: 'PATCH',
                headers: {
                  Authorization: `Bearer ${token}`,
                  'Content-Type': 'application/json'
                },
                body: signedPayload
              });
            } else {
              const metadata = { name: DRIVE_FILE_NAME, parents: ['appDataFolder'] };
              const boundary = 'cluegleam_boundary_7492';
              const body = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(
                metadata
              )}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n${signedPayload}\r\n--${boundary}--`;
              await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
                method: 'POST',
                headers: {
                  Authorization: `Bearer ${token}`,
                  'Content-Type': `multipart/related; boundary=${boundary}`
                },
                body
              });
            }

            resolve({
              ok: true,
              mode: 'google-drive-live',
              email: profile?.email || '',
              displayName: profile?.name || finalState.playerName || 'Player',
              restoredFromCloud: Boolean(restoredState && cloudSolved > curSolved),
              mergedState: decodeSignedSave(signedPayload)
            });
          } catch {
            resolve({ ok: false, mode: 'error', error: 'Google Drive sync failed. Please try again.' });
          }
        }
      });
      client.requestAccessToken({ prompt: 'select_account' });
    } catch {
      resolve({ ok: false, mode: 'error', error: 'Google Sign-In unavailable in this browser.' });
    }
  });
}
