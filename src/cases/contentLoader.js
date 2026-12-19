import { Capacitor, CapacitorHttp } from '@capacitor/core';

const IS_PLAYSTORE_BUILD = import.meta.env?.VITE_PLAYSTORE === 'true';
const OTA_CACHE_KEY = 'cluegleam_ota_manifest_v1';
const REMOTE_URL =
  'https://raw.githubusercontent.com/Santosh823358/ClueGleam/main/public/content-manifest.json';
const PAGES_MANIFEST_URL = 'https://santosh823358.github.io/ClueGleam/content-manifest.json';

function isValidDailyItem(item) {
  return (
    item &&
    typeof item.title === 'string' &&
    typeof item.prompt === 'string' &&
    typeof item.questionBox === 'string' &&
    Array.isArray(item.options) &&
    item.options.length === 4 &&
    typeof item.answer === 'string' &&
    item.options.includes(item.answer) &&
    typeof item.hint === 'string' &&
    typeof item.winLine === 'string'
  );
}

export function isNewerVersion(remoteVer, currentVer) {
  if (typeof remoteVer !== 'string' || typeof currentVer !== 'string') return false;
  const a = remoteVer.replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const b = currentVer.replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const x = a[i] || 0;
    const y = b[i] || 0;
    if (x > y) return true;
    if (x < y) return false;
  }
  return false;
}

export function validateManifest(data) {
  if (!data || typeof data !== 'object' || typeof data.version !== 'string') return null;
  const bonusDailyBank = Array.isArray(data.bonusDailyBank)
    ? data.bonusDailyBank.filter(isValidDailyItem)
    : [];
  const rawCfg = data.liveConfig && typeof data.liveConfig === 'object' ? data.liveConfig : {};
  const clampNum = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
  };
  return {
    version: data.version,
    apkVersion: typeof data.apkVersion === 'string' ? data.apkVersion : data.version,
    apkDownloadUrl: IS_PLAYSTORE_BUILD
      ? ''
      : typeof data.apkDownloadUrl === 'string'
        ? data.apkDownloadUrl
        : 'https://santosh823358.github.io/ClueGleam/download.html',
    directApkUrl: IS_PLAYSTORE_BUILD
      ? ''
      : typeof data.directApkUrl === 'string'
        ? data.directApkUrl
        : 'https://santosh823358.github.io/ClueGleam/downloads/ClueGleam-v1.9.4.apk',
    liveConfig: {
      skipWaitSeconds: clampNum(rawCfg.skipWaitSeconds, 0, 30, 10),
      skipWaitAdSeconds: clampNum(rawCfg.skipWaitAdSeconds, 2, 15, 4),
      hintAdSeconds: clampNum(rawCfg.hintAdSeconds, 1, 10, 2),
      googleClientId: typeof rawCfg.googleClientId === 'string' ? rawCfg.googleClientId.trim() : ''
    },
    liveNotice: typeof data.liveNotice === 'string' ? data.liveNotice : '',
    releaseNotes: Array.isArray(data.releaseNotes)
      ? data.releaseNotes.filter((x) => typeof x === 'string')
      : [],
    bonusDailyBank,
    upcomingChapters: Array.isArray(data.upcomingChapters) ? data.upcomingChapters : []
  };
}

export function getCachedManifest() {
  try {
    const raw = localStorage.getItem(OTA_CACHE_KEY);
    if (!raw) return null;
    return validateManifest(JSON.parse(raw));
  } catch {
    return null;
  }
}

async function fetchWithTimeout(url, timeoutMs = 8000, allowNativeHttp = false) {
  if (allowNativeHttp && Capacitor.isNativePlatform()) {
    try {
      const res = await CapacitorHttp.get({
        url,
        connectTimeout: timeoutMs,
        readTimeout: timeoutMs,
        headers: { 'Cache-Control': 'no-cache' }
      });
      if (res && res.status >= 200 && res.status < 300 && res.data) {
        return typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
      }
    } catch {
      // Fall back to WebView fetch
    }
  }
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { cache: 'no-store', signal: ctrl.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(id);
  }
}

/**
 * Loads local manifest first, then attempts safe OTA JSON refresh from remoteManifestUrl.
 * Zero remote JS execution — strictly validated JSON data only (Play Store policy safe).
 */
export async function fetchContentManifest(forceRemote = false) {
  let localManifest = null;
  try {
    const localJson = await fetchWithTimeout('./content-manifest.json', 2500);
    localManifest = validateManifest(localJson);
  } catch {
    localManifest = null;
  }

  const cached = getCachedManifest();
  const base = localManifest || cached;

  if (forceRemote || (typeof navigator !== 'undefined' && navigator.onLine !== false)) {
    const bust = Date.now();
    const [rawJson, pagesJson] = await Promise.all([
      fetchWithTimeout(`${REMOTE_URL}?t=${bust}`, 8000, true),
      fetchWithTimeout(`${PAGES_MANIFEST_URL}?t=${bust}`, 8000, true)
    ]);
    const validRaw = validateManifest(rawJson);
    const validPages = validateManifest(pagesJson);
    let validRemote = validPages || validRaw;
    if (validRaw && validPages && isNewerVersion(validRaw.apkVersion, validPages.apkVersion)) {
      validRemote = validRaw;
    }
    if (validRemote) {
      try {
        localStorage.setItem(OTA_CACHE_KEY, JSON.stringify(validRemote));
      } catch {
        // Ignore quota errors
      }
      return { manifest: validRemote, source: 'live-ota', liveCheckedOk: true };
    }
    return { manifest: base, source: localManifest ? 'bundled' : 'cached', liveCheckedOk: false };
  }

  return { manifest: base, source: localManifest ? 'bundled' : 'cached', liveCheckedOk: false };
}
