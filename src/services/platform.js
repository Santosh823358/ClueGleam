const STORAGE_KEY = 'outsmart_lab_save_v5';

export const DAILY_REWARDS = [
  { day: 1, hints: 2, iq: 10, label: '+2 Hints & +10 IQ' },
  { day: 2, hints: 3, iq: 15, label: '+3 Hints & +15 IQ' },
  { day: 3, hints: 3, iq: 20, label: '+3 Hints & +20 IQ' },
  { day: 4, hints: 4, iq: 25, label: '+4 Hints & +25 IQ' },
  { day: 5, hints: 5, iq: 30, label: '+5 Hints & +30 IQ' },
  { day: 6, hints: 6, iq: 40, label: '+6 Hints & +40 IQ' },
  { day: 7, hints: 10, iq: 75, label: 'JACKPOT: +10 Hints & +75 IQ' }
];

const DEFAULT_STATE = {
  completed: {},
  chapterUnlocked: { 1: 1, 2: 1, 3: 1, 4: 1 },
  infinityStage: 1,
  unlockAllPreview: false,
  iq: 100,
  muted: false,
  hintsBalance: 5,
  adsRemoved: false,
  dailyCompleted: {},
  dailyStreak: 0,
  lastDailyDate: null,
  rewardDay: 0, // 0..7 claimed in current 7-day cycle
  lastRewardClaimDate: null
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      chapterUnlocked: { ...DEFAULT_STATE.chapterUnlocked, ...(parsed.chapterUnlocked || {}) }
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
  state.iq += reward.iq;
  saveProgress(state);
  return reward;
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

export function requestRewardedAd(onReward, onOpenPreviewModal, rewardLabel) {
  if (window.Capacitor?.isNativePlatform?.()) {
    onReward();
    return;
  }
  onOpenPreviewModal(onReward, rewardLabel);
}
