import fs from 'node:fs';
import {
  CHAPTERS,
  LEVELS_PER_CHAPTER,
  TOTAL_CAMPAIGN_LEVELS,
  getInfinityLevel,
  getLevel
} from '../src/cases/registry.js';
import { buildDailyPuzzle } from '../src/cases/dailyChallenge.js';
import { renderAboutModalHtml } from '../src/ui/studioViews.js';
import { validateManifest } from '../src/cases/contentLoader.js';
import {
  decodeDuelChallenge,
  encodeDuelChallenge,
  generateDuelDeck
} from '../src/services/duel.js';
import {
  advanceCampaignClear,
  decodeSignedSave,
  encodeSignedSave,
  getCurrentPlayTarget,
  isChapterCompleted,
  isChapterUnlocked,
  isLevelUnlocked,
  loadProgress,
  sanitizeState,
  saveProgress
} from '../src/services/platform.js';

if (CHAPTERS.length !== 4) {
  throw new Error(`Expected 4 chapters, got ${CHAPTERS.length}`);
}

if (TOTAL_CAMPAIGN_LEVELS !== 2000) {
  throw new Error(`Expected 2000 total levels, got ${TOTAL_CAMPAIGN_LEVELS}`);
}

let checked = 0;
for (const ch of CHAPTERS) {
  const seenTitles = new Set();
  const recentArchetypes = [];
  let prevTag = '';
  for (let n = 1; n <= LEVELS_PER_CHAPTER; n++) {
    const lvl = getLevel(ch.id, n);
    if (!lvl) throw new Error(`Missing level ch${ch.id}-${n}`);
    for (const field of ['tag', 'title', 'prompt', 'hint', 'winLine']) {
      if (!lvl[field] || typeof lvl[field] !== 'string') {
        throw new Error(`ch${ch.id}-${n} missing string field '${field}'`);
      }
    }
    if (typeof lvl.mount !== 'function') {
      throw new Error(`ch${ch.id}-${n} missing mount() function`);
    }
    if (seenTitles.has(lvl.title)) {
      throw new Error(`Duplicate title "${lvl.title}" in Chapter ${ch.id} at level ${n}`);
    }
    seenTitles.add(lvl.title);
    if (lvl.tag === prevTag) {
      throw new Error(`Consecutive duplicate tag "${lvl.tag}" in Chapter ${ch.id} at levels ${n - 1} & ${n}`);
    }
    prevTag = lvl.tag;
    if (typeof lvl.archetypeIndex === 'number') {
      if (recentArchetypes.includes(lvl.archetypeIndex)) {
        throw new Error(`Archetype ${lvl.archetypeIndex} repeated within 15 levels at ch${ch.id}-${n}`);
      }
      recentArchetypes.push(lvl.archetypeIndex);
      if (recentArchetypes.length > 15) recentArchetypes.shift();
    }
    checked++;
  }
}

for (const stage of [1, 25, 100, 500, 1500]) {
  const inf = getInfinityLevel(stage);
  if (!inf || !inf.isInfinity || typeof inf.mount !== 'function') {
    throw new Error(`Infinity stage ${stage} invalid`);
  }
}

// Verify OTA manifest schema & bonusDailyBank
const manifestRaw = JSON.parse(fs.readFileSync('./public/content-manifest.json', 'utf8'));
const manifest = validateManifest(manifestRaw);
if (!manifest || manifest.bonusDailyBank.length < 2) {
  throw new Error('OTA content-manifest.json invalid');
}

for (const d of ['2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16']) {
  const daily = buildDailyPuzzle(d, manifest.bonusDailyBank);
  if (!daily || typeof daily.mount !== 'function' || !daily.isDaily) {
    throw new Error(`Daily puzzle invalid for ${d}`);
  }
}

// Verify save integrity & tamper protection
const encoded = encodeSignedSave({ coins: 500, iq: 175 });
const decoded = decodeSignedSave(encoded);
if (decoded.coins !== 500 || decoded.iq !== 175) {
  throw new Error('Save integrity round-trip failed');
}
const tamperedObj = JSON.parse(encoded);
tamperedObj.payload = tamperedObj.payload.replace('"coins":500', '"coins":999999');
const afterTamper = decodeSignedSave(JSON.stringify(tamperedObj));
if (afterTamper.coins !== 100) {
  throw new Error('Tamper protection failed to reject modified save');
}

// Verify sequential chapter unlock & v1 save migration
const freshState = sanitizeState({});
if (
  !isChapterUnlocked(freshState, 1) ||
  isChapterUnlocked(freshState, 2) ||
  isChapterUnlocked(freshState, 3) ||
  isChapterUnlocked(freshState, 4)
) {
  throw new Error('New save must only unlock Chapter 1 initially');
}
if (!isLevelUnlocked(freshState, 1, 1) || isLevelUnlocked(freshState, 1, 2) || isLevelUnlocked(freshState, 2, 1)) {
  throw new Error('New save must only unlock Ch1 Level 1 initially');
}

// Legacy v1/v2 migration & unlockAllPreview bypass check: Ch2..4 stay locked until Ch1 completes
const migratedV1 = sanitizeState({
  saveVersion: 2,
  completed: { 'ch1-1': 3, 'ch1-2': 2, 'ch2-1': 3 },
  chapterUnlocked: { 1: 3, 2: 2, 3: 1, 4: 1 },
  unlockAllPreview: true,
  coins: 450,
  iq: 140
});
if (
  isChapterUnlocked(migratedV1, 2) ||
  migratedV1.unlockAllPreview !== false ||
  migratedV1.chapterUnlocked[1] !== 3 ||
  migratedV1.coins !== 450 ||
  migratedV1.iq !== 140
) {
  throw new Error('Save migration failed to enforce strict chapter locks or lost user data');
}

// Completing Ch1 Lvl 500 must unlock Ch2 Lvl 1 (while keeping Ch3 & Ch4 locked)
const progState = sanitizeState({ completed: {}, chapterUnlocked: { 1: 500, 2: 0, 3: 0, 4: 0 }, saveVersion: 2 });
const ch1Clear = advanceCampaignClear(progState, 1, 500, 3, false);
if (
  ch1Clear.unlockedNextChapter !== 2 ||
  !isChapterCompleted(progState, 1) ||
  !isChapterUnlocked(progState, 2) ||
  isChapterUnlocked(progState, 3) ||
  getCurrentPlayTarget(progState).chapterId !== 2 ||
  getCurrentPlayTarget(progState).levelInChapter !== 1
) {
  throw new Error('Completing Chapter 1 Level 500 failed to unlock Chapter 2');
}

// Verify dual-slot localStorage persistence & backup recovery
const memStore = new Map();
globalThis.localStorage = {
  getItem: (k) => (memStore.has(k) ? memStore.get(k) : null),
  setItem: (k, v) => memStore.set(k, String(v))
};
saveProgress(progState);
const loadedPrimary = loadProgress();
if (!loadedPrimary.completed['ch1-500'] || !isChapterUnlocked(loadedPrimary, 2)) {
  throw new Error('Save persistence failed across loadProgress()');
}
// Corrupt primary slot and verify automatic recovery from backup slot
memStore.set('cluegleam_save_v1', '{broken-json');
const recoveredFromBackup = loadProgress();
if (!recoveredFromBackup.completed['ch1-500'] || !isChapterUnlocked(recoveredFromBackup, 2)) {
  throw new Error('Backup save recovery failed after corrupted primary slot');
}

// Verify 3-mode theme persistence & invalid uiMode fallback
const darkModeSave = encodeSignedSave({ uiMode: 'dark', coins: 220 });
if (decodeSignedSave(darkModeSave).uiMode !== 'dark') {
  throw new Error('Failed to persist dark uiMode');
}
const lightModeSave = encodeSignedSave({ uiMode: 'light' });
if (decodeSignedSave(lightModeSave).uiMode !== 'light') {
  throw new Error('Failed to persist light uiMode');
}
if (sanitizeState({ uiMode: 'invalid-mode' }).uiMode !== 'sky') {
  throw new Error('Invalid uiMode should fall back cleanly to sky');
}
if (!renderAboutModalHtml('1.0.0').includes('Santosh Kumar Gupta')) {
  throw new Error('About modal missing creator credit');
}

// Verify 1v1 Multiplayer Duel deck uniqueness & signed challenge links
const deck = generateDuelDeck(424242, 'mixed');
if (deck.length !== 3 || new Set(deck.map((d) => d.tag)).size !== 3) {
  throw new Error('Duel deck must generate 3 distinct puzzles');
}
const duelEnc = encodeDuelChallenge({ seed: 424242, diff: 'mixed', hostName: 'Santosh', rawMs: 21500, mistakes: 1 });
const duelDec = decodeDuelChallenge(duelEnc.url);
if (!duelDec.ok || duelDec.challenge.scoreMs !== 24500 || duelDec.challenge.hostName !== 'Santosh') {
  throw new Error('Duel link round-trip failed');
}
const duelTampered = decodeDuelChallenge(`${duelEnc.code.slice(0, -4)}AAAA`);
if (duelTampered.ok) {
  throw new Error('Duel signature verification failed to reject tampered code');
}

console.log(
  `PASS: Verified ${checked} campaign levels, Infinity Mode, 1v1 Duel & Link Challenges, OTA Manifest (${manifest.bonusDailyBank.length} live riddles), Sequential Unlocks, 3 Display Modes, Dual Backup & Save Integrity!`
);
