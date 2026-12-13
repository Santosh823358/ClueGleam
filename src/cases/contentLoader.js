/**
 * Update-ready Content Manifest Loader.
 * Allows future OTA / Play Store updates to announce new chapters, events, or remote JSON level packs
 * without breaking existing saved progress.
 */
export async function fetchContentManifest() {
  try {
    const res = await fetch('./content-manifest.json', { cache: 'no-cache' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
