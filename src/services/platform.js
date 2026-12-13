import { Capacitor } from '@capacitor/core';
import {
  initNativeAds,
  showNativeInterstitialAd,
  showNativeRewardedAd
} from './admobBridge.js';

const STORAGE_KEY = 'cluetwist_save_v1';
const LEGACY_KEY = 'outsmart_lab_save_v6';

export const DAILY_REWARDS = [
  { day: 1, hints: 2, coins: 50, iq: 10 },
  { day: 2, hints: 3, coins: 75, iq: 15 },
  { day: 3, hints: 3, coins: 100, iq: 20 },
  { day: 4, hints: 4, coins: 125, iq: 25 },
  { day: 5, hints: 5, coins: 150, iq: 30 },
  { day: 6, hints: 6, coins: 200, iq: 40 },
  { day: 7, hints: 10, coins: 500, iq: 75 }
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

const DEFAULT_STATE = {
  completed: {}, // key -> stars (1..3) or true
  chapterUnlocked: { 1: 1, 2: 1, 3: 1, 4: 1 },
  infinityStage: 1,
  unlockAllPreview: false,
  iq: 100,
  coins: 100,
  hintsBalance: 5,
  muted: false,
  adsRemoved: false,
  activeTheme: 'sketch',
  ownedThemes: ['sketch'],
  claimedAchievements: {},
  dailyCompleted: {},
  dailyStreak: 0,
  lastDailyDate: null,
  rewardDay: 0,
  lastRewardClaimDate: null,
  lastSpinDate: null,
  totalSpins: 0,
  levelsSinceAd: 0
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      chapterUnlocked: { ...DEFAULT_STATE.chapterUnlocked, ...(parsed.chapterUnlocked || {}) },
      ownedThemes: Array.isArray(parsed.ownedThemes) ? parsed.ownedThemes : ['sketch']
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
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

/**
 * Smart non-intrusive interstitial pacing:
 * Never during first 3 levels, never if VIP/No-Ads is active, once every 3 completions.
 */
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
