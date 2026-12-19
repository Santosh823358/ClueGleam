/**
 * ClueGleam Firebase Integration (Project: cluegleam-brain-lab-863f4)
 * Connects Auth (Guest Anonymous + Email + Google), Cloud Firestore
 * (private player save sync + public Global IQ Leaderboard), and Analytics.
 * Strictly modular Web SDK v9+ — offline/Guest play is never blocked.
 */

import { Capacitor } from '@capacitor/core';
import { FirebaseAuthentication } from '@capacitor-firebase/authentication';
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  EmailAuthProvider,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  deleteUser,
  getAuth,
  getRedirectResult,
  linkWithCredential,
  linkWithPopup,
  onAuthStateChanged,
  signInAnonymously,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  setDoc
} from 'firebase/firestore';
import { getAnalytics, isSupported as isAnalyticsSupported, logEvent } from 'firebase/analytics';
import firebaseConfig from './firebaseConfig.generated.json';
import { decodeSignedSave, encodeSignedSave, sanitizePlayerName } from './platform.js';

let fbApp = null;
let fbAuth = null;
let fbDb = null;
let fbAnalytics = null;
let analyticsInitPromise = null;
let authReadyPromise = null;
let sessionPromise = null;

function canRunFirebaseInEnv() {
  return (
    typeof window !== 'undefined' &&
    typeof document !== 'undefined' &&
    typeof fetch !== 'undefined'
  );
}

export function initFirebase() {
  if (!canRunFirebaseInEnv()) return null;
  if (!fbApp) {
    fbApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
    fbAuth = getAuth(fbApp);
    fbDb = getFirestore(fbApp);

    authReadyPromise = new Promise((resolve) => {
      const unsub = onAuthStateChanged(
        fbAuth,
        (user) => {
          unsub();
          resolve(user || null);
        },
        () => resolve(null)
      );
      setTimeout(() => resolve(fbAuth?.currentUser || null), 1800);
    });

    if (!Capacitor.isNativePlatform()) {
      getRedirectResult(fbAuth).catch(() => null);
    }

    if (
      !analyticsInitPromise &&
      (window.location?.protocol === 'https:' || window.location?.protocol === 'http:')
    ) {
      analyticsInitPromise = isAnalyticsSupported()
        .then((supported) => {
          if (supported && fbApp) {
            fbAnalytics = getAnalytics(fbApp);
            return fbAnalytics;
          }
          return null;
        })
        .catch(() => null);
    }
  }
  return { app: fbApp, auth: fbAuth, db: fbDb };
}

export function trackFirebaseEvent(eventName, params = {}) {
  try {
    if (!canRunFirebaseInEnv()) return;
    if (!fbApp) initFirebase();
    if (fbAnalytics) {
      logEvent(fbAnalytics, eventName, params);
      return;
    }
    if (analyticsInitPromise) {
      analyticsInitPromise
        .then((an) => {
          if (an) logEvent(an, eventName, params);
        })
        .catch(() => {});
    }
  } catch {
    // Telemetry is strictly best-effort and non-blocking
  }
}

export async function ensureFirebaseSession() {
  if (!canRunFirebaseInEnv()) return null;
  initFirebase();
  if (!fbAuth) return null;
  if (fbAuth.currentUser) return fbAuth.currentUser;
  if (sessionPromise) return sessionPromise;

  sessionPromise = (async () => {
    try {
      const hydrated = authReadyPromise ? await authReadyPromise : null;
      if (hydrated) return hydrated;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;
      const cred = await signInAnonymously(fbAuth);
      return cred?.user || null;
    } catch {
      return null;
    } finally {
      sessionPromise = null;
    }
  })();

  return sessionPromise;
}

export function getFirebaseAuthSummary() {
  if (!fbAuth) initFirebase();
  const user = fbAuth?.currentUser || null;
  if (!user) {
    return {
      connected: false,
      uid: '',
      isAnonymous: true,
      email: '',
      displayName: '',
      providerLabel: 'Offline / Local Save'
    };
  }
  const hasGoogle = user.providerData?.some((p) => p.providerId === 'google.com');
  const hasEmail = user.providerData?.some((p) => p.providerId === 'password');
  return {
    connected: true,
    uid: user.uid,
    isAnonymous: Boolean(user.isAnonymous),
    email: user.email || '',
    displayName: user.displayName || '',
    providerLabel: hasGoogle
      ? `Google (${user.email || 'Linked'})`
      : hasEmail
        ? `Email (${user.email || 'Linked'})`
        : 'Firebase Guest Cloud'
  };
}

function pickHigherProgress(localState, cloudState) {
  if (!cloudState || typeof cloudState !== 'object') return { state: localState, fromCloud: false };
  const localSolved = Object.keys(localState?.completed || {}).length;
  const cloudSolved = Object.keys(cloudState?.completed || {}).length;
  const localIq = Number(localState?.iq || 0);
  const cloudIq = Number(cloudState?.iq || 0);

  if (cloudSolved > localSolved || (cloudSolved === localSolved && cloudIq > localIq)) {
    return { state: cloudState, fromCloud: true };
  }
  return { state: localState, fromCloud: false };
}

function safeAvatarPreset(rawAvatar) {
  if (typeof rawAvatar === 'string' && rawAvatar.startsWith('preset:') && rawAvatar.length <= 40) {
    return rawAvatar;
  }
  return 'preset:sleuth';
}

function buildPlayerPayload(uid, progress) {
  const totalSolved = Object.keys(progress?.completed || {}).length;
  const signedBackup = encodeSignedSave(progress);
  return {
    uid,
    playerName: sanitizePlayerName(progress?.playerName || 'Player').slice(0, 25) || 'Player',
    iq: Math.max(0, Math.min(500000, Math.round(Number(progress?.iq) || 0))),
    totalSolved: Math.max(0, Math.min(2500, Math.round(totalSolved))),
    coins: Math.max(0, Math.min(10000000, Math.round(Number(progress?.coins) || 0))),
    signedBackup: signedBackup.length <= 350000 ? signedBackup : encodeSignedSave({ ...progress, playerAvatar: 'preset:sleuth' }),
    updatedAt: Math.max(1, Math.floor(Date.now()))
  };
}

function buildLeaderboardPayload(uid, progress, rankTitle = 'Sleuth') {
  const totalSolved = Object.keys(progress?.completed || {}).length;
  return {
    uid,
    displayName: sanitizePlayerName(progress?.playerName || 'Player').slice(0, 25) || 'Player',
    avatarPreset: safeAvatarPreset(progress?.playerAvatar),
    iq: Math.max(0, Math.min(500000, Math.round(Number(progress?.iq) || 0))),
    totalSolved: Math.max(0, Math.min(2500, Math.round(totalSolved))),
    rankTitle: String(rankTitle || 'Sleuth').trim().slice(0, 32) || 'Sleuth',
    updatedAt: Math.max(1, Math.floor(Date.now()))
  };
}

export async function syncProgressWithFirebase(
  currentProgress,
  { rankTitle = 'Sleuth', mergeRemote = true } = {}
) {
  if (!canRunFirebaseInEnv()) return { ok: false, error: 'Browser unavailable' };
  const user = await ensureFirebaseSession();
  if (!user || !fbDb) {
    return { ok: false, error: 'Offline — progress saved locally on device.' };
  }

  try {
    let finalState = currentProgress;
    let restoredFromCloud = false;
    const playerRef = doc(fbDb, 'players', user.uid);

    if (mergeRemote) {
      try {
        const snap = await getDoc(playerRef);
        if (snap.exists()) {
          const rawBackup = snap.data()?.signedBackup;
          if (typeof rawBackup === 'string') {
            const decoded = decodeSignedSave(rawBackup);
            if (decoded) {
              const chosen = pickHigherProgress(currentProgress, decoded);
              finalState = chosen.state;
              restoredFromCloud = chosen.fromCloud;
            }
          }
        }
      } catch {
        // Proceed cleanly to write current local state if initial read fails
      }
    }

    await Promise.all([
      setDoc(playerRef, buildPlayerPayload(user.uid, finalState)),
      setDoc(doc(fbDb, 'leaderboard', user.uid), buildLeaderboardPayload(user.uid, finalState, rankTitle))
    ]);

    trackFirebaseEvent('cloud_sync_ok', {
      total_solved: Object.keys(finalState?.completed || {}).length,
      iq: Number(finalState?.iq || 100),
      anonymous: Boolean(user.isAnonymous)
    });

    return {
      ok: true,
      uid: user.uid,
      mergedState: finalState,
      restoredFromCloud
    };
  } catch (err) {
    return {
      ok: false,
      error: err?.message || 'Cloud sync paused. Local save stays safe.'
    };
  }
}

export async function fetchGlobalLeaderboard(maxRows = 25) {
  if (!canRunFirebaseInEnv()) return { ok: false, entries: [], error: 'Offline' };
  initFirebase();
  if (!fbDb) return { ok: false, entries: [], error: 'Firebase unavailable' };

  try {
    const q = query(
      collection(fbDb, 'leaderboard'),
      orderBy('iq', 'desc'),
      orderBy('totalSolved', 'desc'),
      limit(Math.max(1, Math.min(50, maxRows)))
    );
    const snap = await getDocs(q);
    const entries = [];
    snap.forEach((d) => {
      const data = d.data();
      if (data && typeof data.displayName === 'string') {
        entries.push({
          uid: d.id,
          displayName: data.displayName,
          avatarPreset: safeAvatarPreset(data.avatarPreset),
          iq: Number(data.iq || 0),
          totalSolved: Number(data.totalSolved || 0),
          rankTitle: data.rankTitle || 'Sleuth'
        });
      }
    });
    return {
      ok: true,
      entries,
      currentUid: fbAuth?.currentUser?.uid || ''
    };
  } catch (err) {
    return {
      ok: false,
      entries: [],
      error: err?.message || 'Could not load global leaderboard right now.'
    };
  }
}

function isGoogleCancelMessage(msg = '') {
  const lower = String(msg).toLowerCase();
  return (
    lower.includes('cancel') ||
    lower.includes('dismissed') ||
    lower.includes('aborted') ||
    lower.includes('user_canceled')
  );
}

async function applyFirebaseCredential(credential) {
  if (fbAuth.currentUser?.isAnonymous) {
    try {
      await linkWithCredential(fbAuth.currentUser, credential);
    } catch (linkErr) {
      if (
        linkErr?.code === 'auth/credential-already-in-use' ||
        linkErr?.code === 'auth/email-already-in-use' ||
        linkErr?.code === 'auth/provider-already-linked'
      ) {
        await signInWithCredential(fbAuth, credential);
      } else {
        throw linkErr;
      }
    }
  } else {
    await signInWithCredential(fbAuth, credential);
  }
}

export async function signInWithFirebaseGoogle(currentProgress, rankTitle = 'Sleuth') {
  if (!canRunFirebaseInEnv()) return { ok: false, error: 'Browser unavailable' };
  initFirebase();
  if (!fbAuth) return { ok: false, error: 'Firebase Auth unavailable' };

  if (Capacitor.isNativePlatform()) {
    try {
      let nativeRes = null;
      try {
        nativeRes = await FirebaseAuthentication.signInWithGoogle({
          useCredentialManager: true
        });
      } catch (cmErr) {
        if (isGoogleCancelMessage(cmErr?.message || cmErr?.code)) {
          return { ok: false, error: 'Google sign-in cancelled.' };
        }
        // Fallback to classic GoogleSignInClient picker for older Play Services / Android devices
        nativeRes = await FirebaseAuthentication.signInWithGoogle({
          useCredentialManager: false
        });
      }

      const idToken = nativeRes?.credential?.idToken;
      if (!idToken) {
        return {
          ok: false,
          error: 'Google account token unavailable. Please update Google Play Services or use Email sync below.'
        };
      }

      const credential = GoogleAuthProvider.credential(idToken);
      await applyFirebaseCredential(credential);

      const syncRes = await syncProgressWithFirebase(currentProgress, { rankTitle, mergeRemote: true });
      trackFirebaseEvent('login', { method: 'google_android' });
      return {
        ok: true,
        summary: getFirebaseAuthSummary(),
        syncRes
      };
    } catch (err) {
      const msg = err?.message || '';
      if (isGoogleCancelMessage(msg) || isGoogleCancelMessage(err?.code)) {
        return { ok: false, error: 'Google sign-in cancelled.' };
      }
      return {
        ok: false,
        error: msg || 'Could not complete Google sign-in on this device.'
      };
    }
  }

  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  try {
    if (fbAuth.currentUser?.isAnonymous) {
      try {
        await linkWithPopup(fbAuth.currentUser, provider);
      } catch (linkErr) {
        if (
          linkErr?.code === 'auth/credential-already-in-use' ||
          linkErr?.code === 'auth/email-already-in-use'
        ) {
          await signInWithPopup(fbAuth, provider);
        } else {
          throw linkErr;
        }
      }
    } else {
      await signInWithPopup(fbAuth, provider);
    }

    const syncRes = await syncProgressWithFirebase(currentProgress, { rankTitle, mergeRemote: true });
    trackFirebaseEvent('login', { method: 'google' });
    return {
      ok: true,
      summary: getFirebaseAuthSummary(),
      syncRes
    };
  } catch (err) {
    const code = err?.code || '';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      return { ok: false, error: 'Google sign-in cancelled.' };
    }
    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
      try {
        await signInWithRedirect(fbAuth, provider);
        return { ok: false, error: 'Redirecting to Google Sign-In...' };
      } catch {}
    }
    return {
      ok: false,
      error: err?.message || 'Could not complete Google sign-in.'
    };
  }
}

export async function signInOrRegisterFirebaseEmail({
  email,
  password,
  createAccount = false,
  currentProgress,
  rankTitle = 'Sleuth'
}) {
  if (!canRunFirebaseInEnv()) return { ok: false, error: 'Browser unavailable' };
  initFirebase();
  if (!fbAuth) return { ok: false, error: 'Firebase Auth unavailable' };

  const cleanEmail = String(email || '').trim();
  const cleanPass = String(password || '');
  if (!cleanEmail || !cleanEmail.includes('@')) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (cleanPass.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' };
  }

  try {
    if (createAccount) {
      if (fbAuth.currentUser?.isAnonymous) {
        try {
          const cred = EmailAuthProvider.credential(cleanEmail, cleanPass);
          await linkWithCredential(fbAuth.currentUser, cred);
        } catch (linkErr) {
          if (linkErr?.code === 'auth/email-already-in-use' || linkErr?.code === 'auth/credential-already-in-use') {
            await signInWithEmailAndPassword(fbAuth, cleanEmail, cleanPass);
          } else {
            throw linkErr;
          }
        }
      } else {
        await createUserWithEmailAndPassword(fbAuth, cleanEmail, cleanPass);
      }
    } else {
      await signInWithEmailAndPassword(fbAuth, cleanEmail, cleanPass);
    }

    const syncRes = await syncProgressWithFirebase(currentProgress, { rankTitle, mergeRemote: true });
    trackFirebaseEvent(createAccount ? 'sign_up' : 'login', { method: 'password' });
    return {
      ok: true,
      summary: getFirebaseAuthSummary(),
      syncRes
    };
  } catch (err) {
    const code = err?.code || '';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return { ok: false, error: 'Email or password did not match. Try Sign Up if this is a new email!' };
    }
    if (code === 'auth/email-already-in-use') {
      return { ok: false, error: 'Account already exists — tap Sign In instead!' };
    }
    return { ok: false, error: err?.message || 'Could not sign in right now.' };
  }
}

export async function signOutFirebaseAccount() {
  if (Capacitor.isNativePlatform()) {
    try {
      await FirebaseAuthentication.signOut();
    } catch {}
  }
  if (!fbAuth) return;
  try {
    await signOut(fbAuth);
  } catch {
    // Ignore sign-out errors
  }
}

export async function deleteFirebaseAccountAndData() {
  if (!canRunFirebaseInEnv()) return { ok: false, error: 'Browser unavailable.' };
  initFirebase();
  const user = fbAuth?.currentUser;
  if (!user) {
    return { ok: false, error: 'No active cloud account signed in right now.' };
  }
  const uid = user.uid;
  try {
    if (fbDb) {
      await Promise.allSettled([
        deleteDoc(doc(fbDb, 'players', uid)),
        deleteDoc(doc(fbDb, 'leaderboard', uid))
      ]);
    }
    await deleteUser(user);
    return { ok: true };
  } catch (err) {
    if (err?.code === 'auth/requires-recent-login') {
      return {
        ok: false,
        error: 'For security, please sign in once again using Email/Google above, then tap Delete Account.'
      };
    }
    return { ok: false, error: err?.message || 'Could not delete cloud account right now.' };
  }
}
