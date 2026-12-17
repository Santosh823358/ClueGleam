import { Capacitor } from '@capacitor/core';
import {
  initNativeAds,
  showNativeInterstitialAd,
  showNativeRewardedAd
} from './admobBridge.js';

const STORAGE_KEY = 'cluegleam_save_v1';
const BACKUP_STORAGE_KEY = 'cluegleam_save_backup_v1';
const LEGACY_KEYS = ['cluetwist_save_v1', 'cluetwist_save_backup_v1', 'outsmart_lab_save_v6'];
const SAVE_SALT = 'CG-BL-9482-INTEGRITY';
const PREV_SAVE_SALT = 'CT-BL-9482-INTEGRITY';
const IDB_NAME = 'cluegleam_persistent_store';
const IDB_STORE = 'saves';
const IDB_RECORD_KEY = 'primary_v1';
const CHAPTER_IDS = [1, 2, 3, 4];
const LEVELS_PER_CH = 500;

export const DAILY_REWARDS = [
  { day: 1, hints: 2, coins: 50, iq: 10 },
  { day: 2, hints: 3, coins: 75, iq: 15 },
  { day: 3, hints: 3, coins: 100, iq: 20 },
  { day: 4, hints: 4, coins: 125, iq: 25 },
  { day: 5, hints: 5, coins: 150, iq: 30 },
  { day: 6, hints: 6, coins: 200, iq: 40 },
  { day: 7, hints: 10, coins: 500, iq: 75 }
];

export const UI_MODES = [
  { id: 'sky', label: 'Sky', icon: '🌤️', themeColor: '#38bdf8' },
  { id: 'light', label: 'White', icon: '☀️', themeColor: '#ffffff' },
  { id: 'dark', label: 'Black', icon: '🌙', themeColor: '#050811' }
];

export const BOARD_THEMES = [
  { id: 'sketch', name: 'Sketchbook', cost: 0, bg: '#fffdf7', dot: '#cbd5e1', preview: '#fef3c7' },
  { id: 'cyber', name: 'Cyber Mint', cost: 150, bg: '#ecfdf5', dot: '#6ee7b7', preview: '#a7f3d0' },
  { id: 'royal', name: 'Royal Gold', cost: 300, bg: '#fefce8', dot: '#fde047', preview: '#fde047' },
  { id: 'midnight', name: 'Midnight Lab', cost: 450, bg: '#0f172a', dot: '#334155', preview: '#1e293b' }
];

export const ACHIEVEMENTS = [
  { id: 'first_win', title: 'First Spark', desc: 'Solve your first puzzle', rewardCoins: 50, check: (s) => Object.keys(s.completed).length >= 1 },
  { id: 'five_wins', title: 'Rising Sleuth', desc: 'Solve 5 campaign puzzles', rewardCoins: 100, check: (s) => Object.keys(s.completed).length >= 5 },
  { id: 'twenty_wins', title: 'Logic Veteran', desc: 'Solve 20 campaign puzzles', rewardCoins: 250, check: (s) => Object.keys(s.completed).length >= 20 },
  { id: 'iq_150', title: 'Sharp Brain', desc: 'Reach 150 IQ', rewardCoins: 150, check: (s) => s.iq >= 150 },
  { id: 'daily_player', title: 'Daily Habit', desc: 'Claim a Daily Login Reward', rewardCoins: 75, check: (s) => s.rewardDay >= 1 },
  { id: 'wheel_spinner', title: 'Lucky Spinner', desc: 'Spin the Lucky Wheel', rewardCoins: 50, check: (s) => s.totalSpins >= 1 }
];

const VALID_PRESET_AVATARS = new Set([
  'preset:sleuth',
  'preset:spark',
  'preset:fox',
  'preset:owl',
  'preset:bot',
  'preset:crown',
  'preset:ninja',
  'preset:star'
]);

export function sanitizePlayerName(raw) {
  if (typeof raw !== 'string') return 'Player';
  const cleaned = raw.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 22);
  return cleaned || 'Player';
}

export function sanitizePlayerAvatar(raw) {
  if (typeof raw !== 'string') return 'preset:sleuth';
  if (VALID_PRESET_AVATARS.has(raw)) return raw;
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(raw) && raw.length <= 160000) {
    return raw;
  }
  return 'preset:sleuth';
}

const DEFAULT_STATE = {
  saveVersion: 3,
  playerName: 'Player',
  playerAvatar: 'preset:sleuth',
  completed: {},
  chapterUnlocked: { 1: 1, 2: 0, 3: 0, 4: 0 },
  chaptersCompleted: { 1: false, 2: false, 3: false, 4: false },
  infinityStage: 1,
  unlockAllPreview: false,
  iq: 100,
  coins: 100,
  hintsBalance: 5,
  muted: false,
  musicEnabled: true,
  hapticsEnabled: true,
  adsRemoved: false,
  winStreak: 0,
  bestStreak: 0,
  activeTheme: 'sketch',
  uiMode: 'sky',
  ownedThemes: ['sketch'],
  claimedAchievements: {},
  dailyCompleted: {},
  dailyStreak: 0,
  lastDailyDate: null,
  rewardDay: 0,
  lastRewardClaimDate: null,
  lastSpinDate: null,
  totalSpins: 0,
  duelWins: 0,
  duelPlayed: 0,
  levelsSinceAd: 0,
  lastUpdatedAt: 0,
  dailyMissions: {
    date: null,
    solvedCount: 0,
    threeStarCount: 0,
    specialCount: 0,
    claimed: {}
  },
  googleAccount: {
    linked: false,
    email: '',
    displayName: '',
    lastSyncedAt: 0,
    driveSynced: false
  },
  googlePromptDismissed: false
};

export const DAILY_MISSION_DEFS = [
  { id: 'm1', target: 3, key: 'solvedCount', title: 'Warmup Streak', desc: 'Solve 3 Campaign Levels today', coins: 60, hints: 1 },
  { id: 'm2', target: 2, key: 'threeStarCount', title: 'Master Perfector', desc: 'Earn 2 Perfect 3★ Clears today', coins: 90, hints: 2 },
  { id: 'm3', target: 1, key: 'specialCount', title: 'Arena Explorer', desc: 'Clear 1 Daily IQ, 1v1 Duel or Infinity', coins: 75, hints: 1 }
];

function sanitizeDailyMissions(raw) {
  const m = raw && typeof raw === 'object' ? raw : {};
  const c = m.claimed && typeof m.claimed === 'object' ? m.claimed : {};
  return {
    date: typeof m.date === 'string' ? m.date : null,
    solvedCount: clampInt(m.solvedCount, 0, 9999, 0),
    threeStarCount: clampInt(m.threeStarCount, 0, 9999, 0),
    specialCount: clampInt(m.specialCount, 0, 9999, 0),
    claimed: {
      m1: Boolean(c.m1),
      m2: Boolean(c.m2),
      m3: Boolean(c.m3)
    }
  };
}

function sanitizeGoogleAccount(raw) {
  const g = raw && typeof raw === 'object' ? raw : {};
  const rawEmail = typeof g.email === 'string' ? g.email.trim().slice(0, 80) : '';
  const safeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail) ? rawEmail : '';
  const safeName = typeof g.displayName === 'string' ? sanitizePlayerName(g.displayName) : '';
  return {
    linked: Boolean(g.linked && safeEmail),
    email: safeEmail,
    displayName: safeName,
    lastSyncedAt: clampInt(g.lastSyncedAt, 0, 9999999999999, 0),
    driveSynced: Boolean(g.driveSynced)
  };
}

export function syncDailyMissionsDate(state, dateKey) {
  if (!state.dailyMissions || state.dailyMissions.date !== dateKey) {
    state.dailyMissions = {
      date: dateKey,
      solvedCount: 0,
      threeStarCount: 0,
      specialCount: 0,
      claimed: { m1: false, m2: false, m3: false }
    };
  }
  return state.dailyMissions;
}

export function recordMissionProgress(state, dateKey, { isCampaign = false, stars = 3, isSpecial = false }) {
  const dm = syncDailyMissionsDate(state, dateKey);
  if (isCampaign) dm.solvedCount++;
  if (stars === 3) dm.threeStarCount++;
  if (isSpecial) dm.specialCount++;
}

export function claimDailyMission(state, dateKey, missionId) {
  const dm = syncDailyMissionsDate(state, dateKey);
  const def = DAILY_MISSION_DEFS.find((d) => d.id === missionId);
  if (!def || dm.claimed[missionId]) return null;
  if ((dm[def.key] || 0) < def.target) return null;
  dm.claimed[missionId] = true;
  state.coins += def.coins;
  state.hintsBalance += def.hints;
  saveProgress(state);
  return def;
}

export function getClaimableMissionsCount(state, dateKey) {
  const dm = syncDailyMissionsDate(state, dateKey);
  return DAILY_MISSION_DEFS.filter((d) => !dm.claimed[d.id] && (dm[d.key] || 0) >= d.target).length;
}

function computeIntegritySig(jsonPayload, salt = SAVE_SALT) {
  let h = 2166136261 >>> 0;
  const input = `${salt}:${jsonPayload}`;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function clampInt(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.floor(n)));
}

function sanitizeCompletedMap(rawCompleted) {
  const clean = {};
  if (!rawCompleted || typeof rawCompleted !== 'object') return clean;
  for (const [k, v] of Object.entries(rawCompleted)) {
    if (!/^ch[1-4]-\d+$/.test(k) || !v) continue;
    clean[k] = typeof v === 'number' ? clampInt(v, 1, 3, 3) : true;
  }
  return clean;
}

function getSolvedFrontierByChapter(completedMap) {
  const frontier = { 1: 1, 2: 0, 3: 0, 4: 0 };
  for (const key of Object.keys(completedMap)) {
    const m = /^ch([1-4])-(\d+)$/.exec(key);
    if (!m) continue;
    const chId = Number(m[1]);
    const lvlNum = Number(m[2]);
    if (lvlNum >= 1 && lvlNum <= LEVELS_PER_CH) {
      const next = Math.min(LEVELS_PER_CH, lvlNum + 1);
      if (next > frontier[chId]) frontier[chId] = next;
    }
  }
  return frontier;
}

export function sanitizeState(rawObj) {
  const base = structuredClone(DEFAULT_STATE);
  if (!rawObj || typeof rawObj !== 'object') return base;

  const chUnlocked = rawObj.chapterUnlocked || {};
  const rawChaptersDone = rawObj.chaptersCompleted || {};
  const completed = sanitizeCompletedMap(rawObj.completed);
  const solvedFrontier = getSolvedFrontierByChapter(completed);

  const validThemeIds = new Set(BOARD_THEMES.map((t) => t.id));
  const validUiModes = new Set(UI_MODES.map((m) => m.id));
  const ownedThemes = Array.isArray(rawObj.ownedThemes)
    ? [...new Set(rawObj.ownedThemes.filter((id) => validThemeIds.has(id)))]
    : ['sketch'];
  if (!ownedThemes.includes('sketch')) ownedThemes.unshift('sketch');

  const rawCh1Done = Boolean(rawChaptersDone[1]) || Boolean(completed[`ch1-${LEVELS_PER_CH}`]);
  const rawCh2Done = Boolean(rawChaptersDone[2]) || Boolean(completed[`ch2-${LEVELS_PER_CH}`]);
  const rawCh3Done = Boolean(rawChaptersDone[3]) || Boolean(completed[`ch3-${LEVELS_PER_CH}`]);
  const rawCh4Done = Boolean(rawChaptersDone[4]) || Boolean(completed[`ch4-${LEVELS_PER_CH}`]);

  // Strict chain: Chapter N can only be completed/unlocked if Chapters 1..N-1 are completed
  const chaptersCompleted = {
    1: rawCh1Done,
    2: rawCh1Done && rawCh2Done,
    3: rawCh1Done && rawCh2Done && rawCh3Done,
    4: rawCh1Done && rawCh2Done && rawCh3Done && rawCh4Done
  };

  // Sequential chapter unlock: Ch1 starts at 1; Ch2..4 open strictly after previous chapter completes
  const chapterUnlocked = {
    1: Math.max(1, clampInt(chUnlocked[1], 1, LEVELS_PER_CH, 1), solvedFrontier[1]),
    2: 0,
    3: 0,
    4: 0
  };
  for (const chId of [2, 3, 4]) {
    if (chaptersCompleted[chId - 1] && chapterUnlocked[chId - 1] > 0) {
      const savedFloor = clampInt(chUnlocked[chId], 1, LEVELS_PER_CH, 1);
      chapterUnlocked[chId] = Math.max(1, savedFloor, solvedFrontier[chId]);
    } else {
      chapterUnlocked[chId] = 0;
    }
  }

  return {
    ...base,
    saveVersion: 3,
    playerName: sanitizePlayerName(rawObj.playerName),
    playerAvatar: sanitizePlayerAvatar(rawObj.playerAvatar),
    completed,
    chapterUnlocked,
    chaptersCompleted,
    infinityStage: clampInt(rawObj.infinityStage, 1, 999999, 1),
    unlockAllPreview: false,
    iq: clampInt(rawObj.iq, 100, 999999, 100),
    coins: clampInt(rawObj.coins, 0, 9999999, 100),
    hintsBalance: clampInt(rawObj.hintsBalance, 0, 9999, 5),
    muted: Boolean(rawObj.muted),
    musicEnabled: rawObj.musicEnabled === undefined ? true : Boolean(rawObj.musicEnabled),
    hapticsEnabled: rawObj.hapticsEnabled === undefined ? true : Boolean(rawObj.hapticsEnabled),
    adsRemoved: Boolean(rawObj.adsRemoved),
    winStreak: clampInt(rawObj.winStreak, 0, 99999, 0),
    bestStreak: clampInt(rawObj.bestStreak, 0, 99999, 0),
    activeTheme: ownedThemes.includes(rawObj.activeTheme) ? rawObj.activeTheme : 'sketch',
    uiMode: validUiModes.has(rawObj.uiMode) ? rawObj.uiMode : 'sky',
    ownedThemes,
    claimedAchievements:
      rawObj.claimedAchievements && typeof rawObj.claimedAchievements === 'object'
        ? rawObj.claimedAchievements
        : {},
    dailyCompleted:
      rawObj.dailyCompleted && typeof rawObj.dailyCompleted === 'object'
        ? rawObj.dailyCompleted
        : {},
    dailyStreak: clampInt(rawObj.dailyStreak, 0, 99999, 0),
    lastDailyDate: typeof rawObj.lastDailyDate === 'string' ? rawObj.lastDailyDate : null,
    rewardDay: clampInt(rawObj.rewardDay, 0, 7, 0),
    lastRewardClaimDate:
      typeof rawObj.lastRewardClaimDate === 'string' ? rawObj.lastRewardClaimDate : null,
    lastSpinDate: typeof rawObj.lastSpinDate === 'string' ? rawObj.lastSpinDate : null,
    totalSpins: clampInt(rawObj.totalSpins, 0, 999999, 0),
    duelWins: clampInt(rawObj.duelWins, 0, 999999, 0),
    duelPlayed: clampInt(rawObj.duelPlayed, 0, 999999, 0),
    levelsSinceAd: clampInt(rawObj.levelsSinceAd, 0, 10, 0),
    lastUpdatedAt: clampInt(rawObj.lastUpdatedAt, 0, 9999999999999, 0),
    dailyMissions: sanitizeDailyMissions(rawObj.dailyMissions),
    googleAccount: sanitizeGoogleAccount(rawObj.googleAccount),
    googlePromptDismissed: Boolean(rawObj.googlePromptDismissed)
  };
}

export function isChapterCompleted(state, chapterId) {
  if (!state || chapterId < 1 || chapterId > 4) return false;
  if (state.chaptersCompleted?.[chapterId]) return true;
  if (state.completed?.[`ch${chapterId}-${LEVELS_PER_CH}`]) return true;
  return false;
}

export function isChapterUnlocked(state, chapterId) {
  if (!state) return chapterId === 1;
  if (chapterId === 1) return true;
  if (chapterId < 1 || chapterId > 4) return false;
  return isChapterUnlocked(state, chapterId - 1) && isChapterCompleted(state, chapterId - 1);
}

export function isLevelUnlocked(state, chapterId, levelInChapter) {
  if (!isChapterUnlocked(state, chapterId)) return false;
  const maxOpen = Math.max(1, state?.chapterUnlocked?.[chapterId] || 1);
  return levelInChapter >= 1 && levelInChapter <= maxOpen;
}

export function getCurrentPlayTarget(state) {
  for (const chId of CHAPTER_IDS) {
    if (!isChapterUnlocked(state, chId)) break;
    if (!isChapterCompleted(state, chId)) {
      const nextLvl = Math.max(1, Math.min(LEVELS_PER_CH, state.chapterUnlocked?.[chId] || 1));
      return { chapterId: chId, levelInChapter: nextLvl };
    }
  }
  return { chapterId: 4, levelInChapter: LEVELS_PER_CH };
}

export function advanceCampaignClear(state, chapterId, levelInChapter, stars = 3, isSkip = false) {
  const key = `ch${chapterId}-${levelInChapter}`;
  let iqGain = 0;
  let coinsGain = 0;
  let unlockedNextChapter = null;

  if (!isSkip) {
    const prev = state.completed[key];
    if (!prev) {
      state.completed[key] = stars;
      iqGain = 10;
      coinsGain = 25;
      state.iq += iqGain;
    } else {
      coinsGain = 15;
      if (typeof prev === 'number' && stars > prev) {
        state.completed[key] = stars;
      }
    }
  }

  if (isSkip) {
    state.winStreak = 0;
  }

  const curUnlocked = Math.max(1, state.chapterUnlocked[chapterId] || 1);
  if (levelInChapter >= curUnlocked && levelInChapter < LEVELS_PER_CH) {
    state.chapterUnlocked[chapterId] = levelInChapter + 1;
  } else if (!isSkip && levelInChapter >= LEVELS_PER_CH) {
    state.chaptersCompleted[chapterId] = true;
    state.chapterUnlocked[chapterId] = LEVELS_PER_CH;
    if (chapterId < 4 && (state.chapterUnlocked[chapterId + 1] || 0) < 1) {
      state.chapterUnlocked[chapterId + 1] = 1;
      unlockedNextChapter = chapterId + 1;
    }
  }

  return { iqGain, coinsGain, unlockedNextChapter };
}

export function encodeSignedSave(state) {
  const clean = sanitizeState(state);
  const payload = JSON.stringify(clean);
  return JSON.stringify({ v: 1, sig: computeIntegritySig(payload), payload });
}

export function decodeSignedSave(raw) {
  if (!raw || typeof raw !== 'string') return structuredClone(DEFAULT_STATE);
  const parsed = JSON.parse(raw);
  if (parsed && parsed.v === 1 && typeof parsed.payload === 'string') {
    if (computeIntegritySig(parsed.payload) !== parsed.sig) {
      // Integrity mismatch: reset to safe clean state to protect against tampering/corruption
      return structuredClone(DEFAULT_STATE);
    }
    return sanitizeState(JSON.parse(parsed.payload));
  }
  // Legacy unsigned migration
  return sanitizeState(parsed);
}

function tryDecodeRawEnvelope(raw, allowLegacySalt = false) {
  if (!raw || typeof raw !== 'string') return { ok: false, state: null };
  try {
    const parsed = JSON.parse(raw);
    if (parsed && parsed.v === 1 && typeof parsed.payload === 'string') {
      const validPrimary = computeIntegritySig(parsed.payload, SAVE_SALT) === parsed.sig;
      const validLegacy =
        allowLegacySalt && computeIntegritySig(parsed.payload, PREV_SAVE_SALT) === parsed.sig;
      if (!validPrimary && !validLegacy) {
        return { ok: false, tampered: true, state: null };
      }
      return { ok: true, state: sanitizeState(JSON.parse(parsed.payload)) };
    }
    if (parsed && typeof parsed === 'object') {
      return { ok: true, state: sanitizeState(parsed) };
    }
  } catch {
    return { ok: false, corrupted: true, state: null };
  }
  return { ok: false, state: null };
}

function openSaveIDB() {
  return new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function mirrorSaveToIDB(encoded) {
  openSaveIDB().then((db) => {
    if (!db) return;
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(encoded, IDB_RECORD_KEY);
      tx.oncomplete = () => db.close();
      tx.onerror = () => db.close();
    } catch {
      db.close();
    }
  });
}

export async function restorePersistentBackupIfNeeded() {
  try {
    const primary = localStorage.getItem(STORAGE_KEY);
    const primaryRes = tryDecodeRawEnvelope(primary);
    if (primaryRes.tampered) return null;
    const db = await openSaveIDB();
    if (!db) return null;
    return await new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(IDB_RECORD_KEY);
        req.onsuccess = () => {
          const idbRaw = req.result;
          db.close();
          const idbRes = tryDecodeRawEnvelope(idbRaw);
          if (!idbRes.ok || !idbRes.state) {
            resolve(null);
            return;
          }
          // Restore from IDB only if localStorage was wiped/corrupted or fell behind IDB timestamp
          const primaryTime = primaryRes.ok ? primaryRes.state.lastUpdatedAt || 0 : -1;
          const idbTime = idbRes.state.lastUpdatedAt || 0;
          if (!primaryRes.ok || idbTime > primaryTime) {
            saveProgress(idbRes.state);
            resolve(idbRes.state);
            return;
          }
          resolve(null);
        };
        req.onerror = () => {
          db.close();
          resolve(null);
        };
      } catch {
        db.close();
        resolve(null);
      }
    });
  } catch {
    return null;
  }
}

export function loadProgress() {
  try {
    const primaryRaw = localStorage.getItem(STORAGE_KEY);
    if (primaryRaw) {
      const res = tryDecodeRawEnvelope(primaryRaw);
      if (res.ok && res.state) {
        // Persist migrated v2 save immediately if upgraded from v1
        const parsed = JSON.parse(primaryRaw);
        if (parsed?.v === 1 && typeof parsed.payload === 'string') {
          const rawPayload = JSON.parse(parsed.payload);
          if (!rawPayload.saveVersion || rawPayload.saveVersion < 3 || rawPayload.unlockAllPreview) {
            saveProgress(res.state);
          }
        }
        return res.state;
      }
      if (res.tampered) {
        const clean = structuredClone(DEFAULT_STATE);
        saveProgress(clean);
        return clean;
      }
    }

    const backupRaw = localStorage.getItem(BACKUP_STORAGE_KEY);
    if (backupRaw) {
      const backupRes = tryDecodeRawEnvelope(backupRaw);
      if (backupRes.ok && backupRes.state) {
        saveProgress(backupRes.state);
        return backupRes.state;
      }
    }

    for (const legacyKey of LEGACY_KEYS) {
      const legacyRaw = localStorage.getItem(legacyKey);
      if (legacyRaw) {
        const legacyRes = tryDecodeRawEnvelope(legacyRaw, true);
        if (legacyRes.ok && legacyRes.state) {
          saveProgress(legacyRes.state);
          return legacyRes.state;
        }
      }
    }

    return structuredClone(DEFAULT_STATE);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveProgress(state) {
  try {
    if (state && typeof state === 'object') {
      state.lastUpdatedAt = Date.now();
    }
    const encoded = encodeSignedSave(state);
    localStorage.setItem(STORAGE_KEY, encoded);
    localStorage.setItem(BACKUP_STORAGE_KEY, encoded);
    mirrorSaveToIDB(encoded);
  } catch {
    // Ignore storage quota errors
  }
}

export function resetAllProgress() {
  const fresh = structuredClone(DEFAULT_STATE);
  saveProgress(fresh);
  return fresh;
}

export function canClaimDailyReward(state, todayKey) {
  return state.lastRewardClaimDate !== todayKey;
}

export function claimDailyReward(state, todayKey) {
  if (!canClaimDailyReward(state, todayKey)) return null;
  const nextDayIndex = state.rewardDay >= 7 ? 0 : state.rewardDay;
  const reward = DAILY_REWARDS[nextDayIndex];
  state.rewardDay = nextDayIndex + 1;
  state.lastRewardClaimDate = todayKey;
  state.hintsBalance += reward.hints;
  state.coins += reward.coins;
  state.iq += reward.iq;
  saveProgress(state);
  return reward;
}

export function checkNewAchievements(state) {
  const newlyUnlocked = [];
  for (const ach of ACHIEVEMENTS) {
    if (!state.claimedAchievements[ach.id] && ach.check(state)) {
      state.claimedAchievements[ach.id] = true;
      state.coins += ach.rewardCoins;
      newlyUnlocked.push(ach);
    }
  }
  if (newlyUnlocked.length > 0) saveProgress(state);
  return newlyUnlocked;
}

export function getBrainRank(iq) {
  if (iq >= 1000) return 'Cosmic Brain';
  if (iq >= 500) return 'Grandmaster';
  if (iq >= 260) return 'Mastermind';
  if (iq >= 180) return 'Genius';
  if (iq >= 140) return 'Sharp Detective';
  if (iq >= 115) return 'Clever Thinker';
  return 'Rookie Sleuth';
}

export function getRankProgressInfo(iq) {
  const tiers = [
    { name: 'Rookie Sleuth', min: 100 },
    { name: 'Clever Thinker', min: 115 },
    { name: 'Sharp Detective', min: 140 },
    { name: 'Genius', min: 180 },
    { name: 'Mastermind', min: 260 },
    { name: 'Grandmaster', min: 500 },
    { name: 'Cosmic Brain', min: 1000 }
  ];
  let curIdx = 0;
  for (let i = 0; i < tiers.length; i++) {
    if (iq >= tiers[i].min) curIdx = i;
  }
  const cur = tiers[curIdx];
  const next = tiers[curIdx + 1] || null;
  if (!next) {
    return { rank: cur.name, nextRank: null, nextIq: null, pct: 100 };
  }
  const span = Math.max(1, next.min - cur.min);
  const pct = Math.max(4, Math.min(100, Math.round(((iq - cur.min) / span) * 100)));
  return { rank: cur.name, nextRank: next.name, nextIq: next.min, pct };
}

export function tryImportSignedSave(rawInput) {
  try {
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) return { ok: false, error: 'Please paste a ClueGleam backup code first.' };
    let jsonStr = trimmed;
    if (!trimmed.startsWith('{')) {
      jsonStr = decodeURIComponent(escape(atob(trimmed)));
    }
    const res = tryDecodeRawEnvelope(jsonStr, true);
    if (!res.ok || !res.state) {
      return { ok: false, error: 'Invalid or tampered ClueGleam backup code.' };
    }
    return { ok: true, state: res.state };
  } catch {
    return { ok: false, error: 'Could not read backup code. Copy the full code and retry.' };
  }
}

export function exportSignedSaveCode(state) {
  const signed = encodeSignedSave(state);
  return btoa(unescape(encodeURIComponent(signed)));
}

export { initNativeAds };

export function requestRewardedAd(onReward, onOpenPreviewModal, rewardLabel) {
  if (Capacitor.isNativePlatform()) {
    showNativeRewardedAd().then((earned) => {
      if (earned) onReward();
      else onOpenPreviewModal(onReward, rewardLabel);
    });
    return;
  }
  onOpenPreviewModal(onReward, rewardLabel);
}

export function shouldShowInterstitial(state, levelInChapter) {
  if (state.adsRemoved) return false;
  if (levelInChapter && levelInChapter <= 3 && state.chapterUnlocked[1] <= 3) return false;
  state.levelsSinceAd = (state.levelsSinceAd || 0) + 1;
  if (state.levelsSinceAd >= 3) {
    state.levelsSinceAd = 0;
    saveProgress(state);
    return true;
  }
  saveProgress(state);
  return false;
}

export async function runNativeInterstitialIfReady() {
  if (!Capacitor.isNativePlatform()) return false;
  return await showNativeInterstitialAd();
}
