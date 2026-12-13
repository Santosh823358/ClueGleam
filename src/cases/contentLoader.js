const OTA_CACHE_KEY = 'cluetwist_ota_manifest_v1';
const REMOTE_URL =
  'https://raw.githubusercontent.com/Santosh823358/OUTSMART/main/public/content-manifest.json';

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

export function validateManifest(data) {
  if (!data || typeof data !== 'object' || typeof data.version !== 'string') return null;
  const bonusDailyBank = Array.isArray(data.bonusDailyBank)
    ? data.bonusDailyBank.filter(isValidDailyItem)
    : [];
  return {
    version: data.version,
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

async function fetchWithTimeout(url, timeoutMs = 3500) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { cache: 'no-cache', signal: ctrl.signal });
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
    const remoteJson = await fetchWithTimeout(`${REMOTE_URL}?t=${Date.now()}`, 3500);
    const validRemote = validateManifest(remoteJson);
    if (validRemote) {
      try {
        localStorage.setItem(OTA_CACHE_KEY, JSON.stringify(validRemote));
      } catch {
        // Ignore quota errors
      }
      return { manifest: validRemote, source: 'live-ota' };
    }
  }

  return { manifest: base, source: localManifest ? 'bundled' : 'cached' };
}
