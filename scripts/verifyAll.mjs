import fs from 'node:fs';
import {
  CHAPTERS,
  LEVELS_PER_CHAPTER,
  TOTAL_CAMPAIGN_LEVELS,
  getInfinityLevel,
  getLevel
} from '../src/cases/registry.js';
import { buildDailyPuzzle } from '../src/cases/dailyChallenge.js';
import { validateManifest } from '../src/cases/contentLoader.js';
import { decodeSignedSave, encodeSignedSave } from '../src/services/platform.js';

if (CHAPTERS.length !== 4) {
  throw new Error(`Expected 4 chapters, got ${CHAPTERS.length}`);
}

if (TOTAL_CAMPAIGN_LEVELS !== 2000) {
  throw new Error(`Expected 2000 total levels, got ${TOTAL_CAMPAIGN_LEVELS}`);
}

let checked = 0;
for (const ch of CHAPTERS) {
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

console.log(
  `PASS: Verified ${checked} campaign levels, Infinity Mode, OTA Manifest (${manifest.bonusDailyBank.length} live riddles), and Save Integrity!`
);
