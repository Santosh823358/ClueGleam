import {
  CHAPTERS,
  LEVELS_PER_CHAPTER,
  TOTAL_CAMPAIGN_LEVELS,
  getInfinityLevel,
  getLevel
} from '../src/cases/registry.js';
import { buildDailyPuzzle } from '../src/cases/dailyChallenge.js';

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

// Verify Infinity Mode beyond 2000
for (const stage of [1, 25, 100, 500, 1500]) {
  const inf = getInfinityLevel(stage);
  if (!inf || !inf.isInfinity || typeof inf.mount !== 'function') {
    throw new Error(`Infinity stage ${stage} invalid`);
  }
}

// Verify Daily Generator across sample dates
for (const d of ['2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16']) {
  const daily = buildDailyPuzzle(d);
  if (!daily || typeof daily.mount !== 'function' || !daily.isDaily) {
    throw new Error(`Daily puzzle invalid for ${d}`);
  }
}

console.log(
  `PASS: Verified ${CHAPTERS.length} chapters × ${LEVELS_PER_CHAPTER} = ${checked} campaign levels + Infinity Mode + Daily IQ!`
);
