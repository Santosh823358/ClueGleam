import { LEVELS_PART_1 } from './levelsPart1.js';
import { LEVELS_PART_2 } from './levelsPart2.js';
import { LEVELS_PART_3 } from './levelsPart3.js';
import { LEVELS_PART_4 } from './levelsPart4.js';
import { generateProceduralLevel } from './proceduralFactory.js';

export const LEVELS_PER_CHAPTER = 500;

const SIGNATURE_MAP = {
  1: LEVELS_PART_1,
  2: LEVELS_PART_2,
  3: LEVELS_PART_3,
  4: LEVELS_PART_4
};

export const CHAPTERS = [
  {
    id: 1,
    title: 'Chapter 1: Clever Foundations',
    subtitle: '500 progressive levels — Tricks, clues & foundations',
    totalLevels: LEVELS_PER_CHAPTER
  },
  {
    id: 2,
    title: 'Chapter 2: Investigation & Trickery',
    subtitle: '500 progressive levels — Detective scans & mind traps',
    totalLevels: LEVELS_PER_CHAPTER
  },
  {
    id: 3,
    title: 'Chapter 3: Advanced Mind Benders',
    subtitle: '500 progressive levels — Scales, codes & deductions',
    totalLevels: LEVELS_PER_CHAPTER
  },
  {
    id: 4,
    title: 'Chapter 4: Mastermind Trials',
    subtitle: '500 progressive levels — Paradoxes & high-IQ mastery',
    totalLevels: LEVELS_PER_CHAPTER
  }
];

export const TOTAL_CAMPAIGN_LEVELS = CHAPTERS.length * LEVELS_PER_CHAPTER; // 2000

export function getLevelKey(chapterId, levelInChapter) {
  return `ch${chapterId}-${levelInChapter}`;
}

export function getLevel(chapterId, levelInChapter) {
  const ch = CHAPTERS.find((c) => c.id === chapterId);
  if (!ch || levelInChapter < 1 || levelInChapter > LEVELS_PER_CHAPTER) return null;

  const key = getLevelKey(chapterId, levelInChapter);
  const sigList = SIGNATURE_MAP[chapterId] || [];
  if (levelInChapter <= sigList.length) {
    const base = sigList[levelInChapter - 1];
    return {
      ...base,
      key,
      chapterId,
      levelInChapter,
      chapterTitle: ch.title
    };
  }

  const proc = generateProceduralLevel(chapterId, levelInChapter, key);
  return {
    ...proc,
    key,
    chapterId,
    levelInChapter,
    chapterTitle: ch.title
  };
}

/** Return previous chapter/level reference, or null at Chapter 1 Level 1. */
export function getPrevLevelRef(chapterId, levelInChapter) {
  if (levelInChapter > 1) {
    return { chapterId, levelInChapter: levelInChapter - 1 };
  }
  if (chapterId > 1) {
    return { chapterId: chapterId - 1, levelInChapter: LEVELS_PER_CHAPTER };
  }
  return null;
}

export function getNextLevelRef(chapterId, levelInChapter) {
  if (levelInChapter < LEVELS_PER_CHAPTER) {
    return { chapterId, levelInChapter: levelInChapter + 1 };
  }
  if (chapterId < CHAPTERS.length) {
    return { chapterId: chapterId + 1, levelInChapter: 1 };
  }
  return null;
}

export function getInfinityLevel(stageNum) {
  const tierChapter = Math.min(8, 4 + Math.ceil(stageNum / 100));
  const lvl = generateProceduralLevel(tierChapter, stageNum, `inf-${stageNum}`);
  return {
    ...lvl,
    key: `inf-${stageNum}`,
    isInfinity: true,
    stageNum,
    title: `Infinity Stage #${stageNum}`
  };
}
