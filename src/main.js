import { Capacitor } from '@capacitor/core';
import {
  CHAPTERS,
  LEVELS_PER_CHAPTER,
  TOTAL_CAMPAIGN_LEVELS,
  getInfinityLevel,
  getLevel,
  getLevelKey,
  getNextLevelRef,
  getPrevLevelRef
} from './cases/registry.js';
import { buildDailyPuzzle, getTodayDateKey } from './cases/dailyChallenge.js';
import { fetchContentManifest, isNewerVersion } from './cases/contentLoader.js';

const APP_VERSION = '1.9.4';
const isNativeApp = Capacitor.isNativePlatform();
const IS_PLAY_STORE_BUILD = import.meta.env.VITE_PLAYSTORE === 'true';
const ALLOW_IN_APP_APK_UPDATE = !IS_PLAY_STORE_BUILD;
import { SVG_YOUTUBE_LOGO, svgBossCrown, svgGrandma, svgSagaLandmark, svgSagaSkyDecor } from './art/svgArt.js';
import { gameIcon } from './art/uiIcons.js';
import {
  deleteFirebaseAccountAndData,
  fetchGlobalLeaderboard,
  getFirebaseAuthSummary,
  initFirebase,
  signInOrRegisterFirebaseEmail,
  signInWithFirebaseGoogle,
  signOutFirebaseAccount,
  syncProgressWithFirebase,
  trackFirebaseEvent
} from './services/firebaseClient.js';
import {
  DUEL_MISTAKE_PENALTY_MS,
  DUEL_SKIP_PENALTY_MS,
  createRandomDuelSeed,
  decodeDuelChallenge,
  encodeDuelChallenge,
  formatDuelTime,
  generateDuelDeck
} from './services/duel.js';
import { soundEngine } from './audio/soundEngine.js';
import { launchConfetti } from './utils/confetti.js';
import {
  WHEEL_PRIZES,
  renderAboutModalHtml,
  renderDailyRewardsModalHtml,
  renderDemoLabScreen,
  renderHintVaultModalHtml,
  renderHowToPlayScreen,
  renderLuckyWheelModalHtml,
  renderMissionsModalHtml,
  renderStoreModalHtml,
  renderTrophiesModalHtml
} from './ui/studioViews.js';
import {
  PRESET_AVATARS,
  escapeHtml,
  renderAvatarHtml,
  resizeImageFileToAvatarDataUrl
} from './ui/profileAvatars.js';
import {
  BOARD_THEMES,
  DAILY_MISSION_DEFS,
  UI_MODES,
  advanceCampaignClear,
  canClaimDailyReward,
  checkNewAchievements,
  claimDailyMission,
  claimDailyReward,
  exportSignedSaveCode,
  getBrainRank,
  getClaimableMissionsCount,
  getCurrentPlayTarget,
  getRankProgressInfo,
  initNativeAds,
  isChapterCompleted,
  isChapterUnlocked,
  isLevelUnlocked,
  loadProgress,
  recordMissionProgress,
  requestRewardedAd,
  resetAllProgress,
  restorePersistentBackupIfNeeded,
  runNativeInterstitialIfReady,
  sanitizePlayerAvatar,
  sanitizePlayerName,
  saveProgress,
  shouldShowInterstitial,
  syncDailyMissionsDate,
  tryImportSignedSave
} from './services/platform.js';

initNativeAds();

const appEl = document.getElementById('app');

let progress = loadProgress();
soundEngine.setMuted(progress.muted);
soundEngine.setMusicEnabled(progress.musicEnabled);
soundEngine.setHapticsEnabled(progress.hapticsEnabled);

const unlockAudioUntilRunning = () => {
  const running = soundEngine.unlockFromGesture();
  if (running) {
    window.removeEventListener('pointerdown', unlockAudioUntilRunning);
    window.removeEventListener('touchstart', unlockAudioUntilRunning);
    window.removeEventListener('click', unlockAudioUntilRunning);
    window.removeEventListener('keydown', unlockAudioUntilRunning);
  }
};
window.addEventListener('pointerdown', unlockAudioUntilRunning, { passive: true });
window.addEventListener('touchstart', unlockAudioUntilRunning, { passive: true });
window.addEventListener('click', unlockAudioUntilRunning, { passive: true });
window.addEventListener('keydown', unlockAudioUntilRunning, { passive: true });

function applyUiMode(modeId) {
  const modeObj = UI_MODES.find((m) => m.id === modeId) || UI_MODES[0];
  document.documentElement.setAttribute('data-ui-mode', modeObj.id);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', modeObj.themeColor);
  return modeObj;
}

function setUiMode(modeId) {
  const modeObj = applyUiMode(modeId);
  progress.uiMode = modeObj.id;
  saveProgress(progress);
}

applyUiMode(progress.uiMode);

const urlParams = new URLSearchParams(window.location.search);
const initialScreenParam = urlParams.get('screen');
const initialDuelToken = urlParams.get('duel');
const decodedBootDuel = initialDuelToken ? decodeDuelChallenge(initialDuelToken) : null;

const state = {
  screen: initialScreenParam === 'home' ? 'home' : 'splash', // 'splash' | 'home' | 'chapters' | 'chapter' | 'demo' | 'howtoplay' | 'about' | 'play'
  returnScreen: 'home',
  splashTimer: null,
  browseChapterId: 1,
  browsePage: 0,
  activeLevel: getLevel(1, 1),
  duelMatch: null,
  solvedShown: false,
  hintShown: false,
  levelMistakes: 0,
  modal: decodedBootDuel?.ok
    ? {
        type: 'duelHub',
        tab: 'link',
        incoming: decodedBootDuel.challenge,
        codeInput: initialDuelToken,
        codeError: ''
      }
    : null,
  cleanupLevel: null,
  stageScale: 1,
  manifest: null,
  manifestSource: 'bundled',
  spinState: { angle: 0, spinning: false, lastMsg: '' }
};

// Global crash protection so unexpected device quirks never white-screen the app
window.addEventListener('error', (e) => {
  e.preventDefault();
});
window.addEventListener('unhandledrejection', (e) => {
  e.preventDefault();
});

// Restore persistent IndexedDB backup if WebView/browser cleared localStorage
restorePersistentBackupIfNeeded().then((restored) => {
  if (restored) {
    progress = restored;
    state.homeSagaManual = false;
    soundEngine.setMuted(progress.muted);
    soundEngine.setMusicEnabled(progress.musicEnabled);
    soundEngine.setHapticsEnabled(progress.hapticsEnabled);
    applyUiMode(progress.uiMode);
    if (['home', 'chapters', 'chapter', 'settings'].includes(state.screen)) {
      renderScreen();
    }
  }
});

// Flush save state automatically on app background/hide/unload
const flushProgress = () => saveProgress(progress);
window.addEventListener('pagehide', flushProgress);
window.addEventListener('beforeunload', flushProgress);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') flushProgress();
});

let firebaseSyncTimer = null;
function scheduleFirebaseSync() {
  if (firebaseSyncTimer) clearTimeout(firebaseSyncTimer);
  firebaseSyncTimer = setTimeout(() => {
    syncProgressWithFirebase(progress, {
      rankTitle: getRankProgressInfo(progress.iq).rank,
      mergeRemote: false
    }).catch(() => {});
  }, 1200);
}

initFirebase();
trackFirebaseEvent('app_open', { app_version: APP_VERSION });
syncProgressWithFirebase(progress, {
  rankTitle: getRankProgressInfo(progress.iq).rank,
  mergeRemote: true
})
  .then((res) => {
    if (res?.ok && res.restoredFromCloud && res.mergedState) {
      progress = res.mergedState;
      saveProgress(progress);
      soundEngine.setMuted(progress.muted);
      soundEngine.setMusicEnabled(progress.musicEnabled);
      soundEngine.setHapticsEnabled(progress.hapticsEnabled);
      applyUiMode(progress.uiMode);
      if (['home', 'chapters', 'chapter', 'settings'].includes(state.screen)) {
        renderScreen();
      }
    }
  })
  .catch(() => {});

fetchContentManifest().then(({ manifest, source }) => {
  if (manifest) {
    state.manifest = manifest;
    state.manifestSource = source;
    if (ALLOW_IN_APP_APK_UPDATE && isNewerVersion(manifest.apkVersion, APP_VERSION)) {
      if (!state.modal && state.screen === 'home') {
        state.modal = { type: 'updates' };
        renderModal();
      } else {
        state.pendingUpdateNotice = true;
      }
    }
    if (state.screen === 'home') renderHome();
  }
});

function showAchievementBanner(ach) {
  const el = document.createElement('div');
  el.className = 'ach-toast';
  el.textContent = `🏆 Trophy Unlocked: ${ach.title} (+${ach.rewardCoins} 🪙)`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function getTotalSolved() {
  return CHAPTERS.reduce(
    (sum, ch) => sum + (isChapterUnlocked(progress, ch.id) ? getChapterSolvedCount(ch.id) : 0),
    0
  );
}

function getChapterSolvedCount(chapterId) {
  const prefix = `ch${chapterId}-`;
  return Object.keys(progress.completed).filter((k) => k.startsWith(prefix)).length;
}

function renderSplash() {
  if (state.splashTimer) clearTimeout(state.splashTimer);
  appEl.innerHTML = `
    <div class="cinematic-splash" id="cinematic-splash" title="Tap anywhere to start">
      <div class="splash-center">
        <div class="splash-logo-halo">
          <img src="./cluegleam-logo.png" alt="ClueGleam Logo" />
        </div>
        <h1 class="splash-title" style="margin-top:16px;">ClueGleam</h1>
        <p style="margin:0; font-size:0.96rem; font-weight:800; color:var(--muted);">
          Brain &amp; Clue Lab • Outsmart Every Trap
        </p>

        <div class="boot-dots" aria-hidden="true">
          <span class="boot-dot"></span>
          <span class="boot-dot"></span>
          <span class="boot-dot"></span>
        </div>
        <div class="boot-pct" id="boot-pct-label">0%</div>

        <div style="margin-top:26px; font-size:0.78rem; font-weight:800; color:var(--muted);">
          by <b>Santosh Kumar Gupta</b> • Tap anywhere
        </div>
      </div>
    </div>
  `;

  let pct = 12;
  const pctEl = document.getElementById('boot-pct-label');
  if (pctEl) pctEl.textContent = `${pct}%`;
  const pctTimer = setInterval(() => {
    pct = Math.min(100, pct + 14);
    if (pctEl) pctEl.textContent = `${pct}%`;
  }, 160);

  let finished = false;
  const finishSplash = () => {
    if (finished || state.screen !== 'splash') return;
    finished = true;
    clearInterval(pctTimer);
    if (pctEl) pctEl.textContent = '100%';
    if (state.splashTimer) {
      clearTimeout(state.splashTimer);
      state.splashTimer = null;
    }
    const enterHome = () => {
      if (state.screen === 'splash') {
        state.screen = 'home';
        if (state.pendingUpdateNotice && !state.modal) {
          state.modal = { type: 'updates' };
          state.pendingUpdateNotice = false;
        }
        renderScreen();
      }
    };
    const el = document.getElementById('cinematic-splash');
    if (el) {
      el.classList.add('fade-out');
      setTimeout(enterHome, 260);
    } else {
      enterHome();
    }
  };

  state.splashTimer = setTimeout(finishSplash, 1450);
  const el = document.getElementById('cinematic-splash');
  if (el) {
    el.onclick = () => {
      soundEngine.playTap();
      finishSplash();
    };
  }
}

function renderTopHudHtml() {
  const rank = getBrainRank(progress.iq);
  return `
    <div class="top-controls">
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        <span class="iq-pill">🧠 IQ ${progress.iq} • ${rank}</span>
        <span class="coin-pill">🪙 ${progress.coins}</span>
        <button id="btn-hint-vault" class="btn btn-gold btn-sm">🔑 ${progress.hintsBalance} Hints</button>
        ${progress.adsRemoved ? `<span class="badge" style="background:#bbf7d0;">VIP • No Ads</span>` : ''}
      </div>
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        <div class="mode-switch" role="group" aria-label="Display Mode">
          ${UI_MODES.map(
            (m) => `<button class="mode-pill-btn ${
              progress.uiMode === m.id ? 'active' : ''
            }" data-ui-mode="${m.id}" title="${m.label} Mode">${m.icon} ${m.label}</button>`
          ).join('')}
        </div>
        <button id="btn-shop" class="btn btn-sm">🛒 Store</button>
        <button id="btn-settings" class="btn btn-sm">⚙️</button>
      </div>
    </div>
  `;
}

function bindTopHudHandlers() {
  const hvBtn = document.getElementById('btn-hint-vault');
  if (hvBtn) {
    hvBtn.onclick = () => {
      soundEngine.playTap();
      state.modal = { type: 'hintVault' };
      renderModal();
    };
  }
  appEl.querySelectorAll('.mode-pill-btn').forEach((btn) => {
    btn.onclick = () => {
      soundEngine.playTap();
      setUiMode(btn.dataset.uiMode);
      renderScreen();
    };
  });
  const shopBtn = document.getElementById('btn-shop');
  if (shopBtn) {
    shopBtn.onclick = () => {
      soundEngine.playTap();
      state.modal = { type: 'shop' };
      renderModal();
    };
  }
  const setBtn = document.getElementById('btn-settings');
  if (setBtn) {
    setBtn.onclick = () => {
      soundEngine.playTap();
      state.confirmResetInline = false;
      state.screen = 'settings';
      renderScreen();
    };
  }
}

function renderGameDockHtml(activeTab) {
  const tabs = [
    { id: 'home', icon: gameIcon('home', 21), label: 'Home' },
    { id: 'chapters', icon: gameIcon('map', 21), label: 'Chapters' },
    { id: 'demo', icon: gameIcon('flask', 21), label: 'Demo' },
    { id: 'howtoplay', icon: gameIcon('book', 21), label: 'Guide' },
    { id: 'settings', icon: gameIcon('gear', 21), label: 'Settings' }
  ];
  return `
    <nav class="game-dock" id="game-dock" aria-label="Main Navigation">
      ${tabs
        .map(
          (t) => `<button class="dock-tab ${activeTab === t.id ? 'active' : ''}" data-tab="${t.id}">
            <span class="dock-tab-ico">${t.icon}</span>
            <span>${t.label}</span>
          </button>`
        )
        .join('')}
    </nav>
  `;
}

function bindGameDockHandlers() {
  appEl.querySelectorAll('.dock-tab').forEach((btn) => {
    btn.onclick = () => {
      soundEngine.playTap();
      if (btn.dataset.tab === 'settings') state.confirmResetInline = false;
      state.screen = btn.dataset.tab;
      renderScreen();
    };
  });
}

function renderScreen() {
  if (state.cleanupLevel) {
    state.cleanupLevel();
    state.cleanupLevel = null;
  }
  const mood = state.screen === 'play' ? (state.activeLevel?.isDuel ? 'duel' : 'play') : 'lobby';
  soundEngine.setMusicMood(mood);
  if (state.screen === 'splash') renderSplash();
  else if (state.screen === 'home') renderHome();
  else if (state.screen === 'chapters') renderChaptersTab();
  else if (state.screen === 'chapter') renderChapterBrowser();
  else if (state.screen === 'settings') renderSettingsTab();
  else if (state.screen === 'about') renderAboutTab();
  else if (state.screen === 'demo') {
    renderDemoLabScreen(appEl, {
      onBack: () => {
        state.screen = 'home';
        renderScreen();
      },
      onPlayShowcase: (chId, lvlNum) => startCampaignLevel(chId, lvlNum, { isDemo: true }),
      onSoundTap: () => soundEngine.playTap(),
      onSoundPop: () => soundEngine.playPop(),
      onOpenLines: () => {
        state.modal = { type: 'menuLines' };
        renderModal();
      },
      onOpenDots: () => {
        state.modal = { type: 'menuDots' };
        renderModal();
      }
    });
    appEl.firstElementChild?.classList.add('app-shell-pad');
    appEl.insertAdjacentHTML('beforeend', renderGameDockHtml('demo'));
    bindGameDockHandlers();
  } else if (state.screen === 'howtoplay') {
    renderHowToPlayScreen(appEl, {
      onBack: () => {
        state.screen = 'home';
        renderScreen();
      },
      onStartFirstLevel: () => {
        const t = getCurrentPlayTarget(progress);
        startCampaignLevel(t.chapterId, t.levelInChapter);
      },
      onOpenDemo: () => {
        state.screen = 'demo';
        renderScreen();
      },
      onSoundTap: () => soundEngine.playTap(),
      onOpenLines: () => {
        state.modal = { type: 'menuLines' };
        renderModal();
      },
      onOpenDots: () => {
        state.modal = { type: 'menuDots' };
        renderModal();
      }
    });
    appEl.firstElementChild?.classList.add('app-shell-pad');
    appEl.insertAdjacentHTML('beforeend', renderGameDockHtml('howtoplay'));
    bindGameDockHandlers();
  } else {
    renderPlay();
  }

  renderModal();
}

function startCampaignLevel(chapterId, levelInChapter, options = {}) {
  const isDemo = Boolean(options.isDemo);
  if (!isDemo && !isLevelUnlocked(progress, chapterId, levelInChapter)) {
    soundEngine.playBuzz();
    state.modal = isChapterUnlocked(progress, chapterId)
      ? { type: 'locked', chapterId, levelNum: levelInChapter }
      : { type: 'lockedChapter', chapterId };
    renderModal();
    return;
  }
  const lvl = getLevel(chapterId, levelInChapter);
  if (!lvl) return;
  state.activeLevel = isDemo ? { ...lvl, isDemo: true } : lvl;
  state.screen = 'play';
  renderScreen();
}

function startInfinity() {
  state.duelMatch = null;
  state.activeLevel = getInfinityLevel(progress.infinityStage || 1);
  state.screen = 'play';
  renderScreen();
}

function startDuelRound(roundIdx) {
  const m = state.duelMatch;
  if (!m) return;
  m.roundIdx = roundIdx;
  if (roundIdx === 0) m.turnStartAt = Date.now();
  state.activeLevel = m.deck[roundIdx];
  state.modal = null;
  state.screen = 'play';
  renderScreen();
}

function startDuelMatch({ mode, seed, diff, p1Name, p2Name, targetChallenge = null }) {
  const cleanSeed = seed || createRandomDuelSeed();
  const deck = generateDuelDeck(cleanSeed, diff || 'mixed');
  state.duelMatch = {
    mode,
    seed: cleanSeed,
    diff: diff || 'mixed',
    deck,
    turn: 1,
    roundIdx: 0,
    turnStartAt: Date.now(),
    p1: {
      name: String(p1Name || progress.playerName || 'Player 1').trim().slice(0, 16) || 'Player 1',
      avatar: progress.playerAvatar || 'preset:sleuth',
      rawMs: 0,
      mistakes: 0,
      skips: 0,
      scoreMs: 0
    },
    p2: {
      name: String(p2Name || 'Challenger').trim().slice(0, 16) || 'Challenger',
      avatar: 'preset:owl',
      rawMs: 0,
      mistakes: 0,
      skips: 0,
      scoreMs: 0
    },
    targetChallenge
  };
  startDuelRound(0);
}

const CHAPTER_BIOMES = {
  1: { icon: gameIcon('home', 16), name: 'Lantern Meadow', sub: 'Warmup Trails • Ancient Grandma Cottage', cls: 'saga-world-1' },
  2: { icon: gameIcon('map', 16), name: 'Clockwork Harbor', sub: 'Brass Piers • Cipher & Logic Docks', cls: 'saga-world-2' },
  3: { icon: gameIcon('torch', 16), name: 'Crystal Observatory', sub: 'Arcane Star-Vaults • Deep Deduction', cls: 'saga-world-3' },
  4: { icon: gameIcon('crown', 16), name: 'Grandmaster Citadel', sub: 'Royal Detective Trials • Summit 2000', cls: 'saga-world-4' }
};

const SAGA_LEVEL_STEP_PX = 76;
const SAGA_TOP_PAD_PX = 54;
const SAGA_BOTTOM_PAD_PX = 46;
const SAGA_LANDMARK_CACHE = {};

function getSagaNodeX(num) {
  return Number((50 + Math.sin((num - 1) * 0.85 - 0.5) * 26).toFixed(2));
}

function getSagaNodeWorldY(num) {
  return SAGA_TOP_PAD_PX + (num - 0.5) * SAGA_LEVEL_STEP_PX;
}

function getSagaTotalHeight(totalLevels) {
  return SAGA_TOP_PAD_PX + totalLevels * SAGA_LEVEL_STEP_PX + SAGA_BOTTOM_PAD_PX;
}

function getSagaLandmarkBitmaps(chapterId, onReady) {
  if (SAGA_LANDMARK_CACHE[chapterId]) return SAGA_LANDMARK_CACHE[chapterId];
  const variants = ['top', 'mid', 'bot'];
  const map = {};
  variants.forEach((slot) => {
    const rawSvg = svgSagaLandmark(chapterId, slot);
    const img = new Image();
    img.onload = () => {
      if (typeof onReady === 'function') onReady();
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(rawSvg)}`;
    map[slot] = img;
  });
  SAGA_LANDMARK_CACHE[chapterId] = map;
  return map;
}

function buildSingleSagaNodeHtml({ ch, num, currentOpenLvl }) {
  const labelNum = String(num).padStart(2, '0');
  const key = getLevelKey(ch.id, num);
  const val = progress.completed[key];
  const done = Boolean(val);
  const starCount = typeof val === 'number' ? val : done ? 3 : 0;
  const isBoss = num % 50 === 0;
  const isChest = !isBoss && num % 10 === 0;
  const lvlMeta = getLevel(ch.id, num);
  const isGrandma = Boolean(lvlMeta?.isGrandma);
  const open = isLevelUnlocked(progress, ch.id, num);
  const isCurrent = open && !done && num === currentOpenLvl;
  const nodeColorClasses = ['saga-gem-emerald', 'saga-gem-sapphire', 'saga-gem-amber', 'saga-gem-berry'];
  const gemCls = isBoss
    ? 'saga-gem-boss'
    : isGrandma
      ? 'saga-gem-grandma'
      : nodeColorClasses[(num - 1) % nodeColorClasses.length];
  const avatarPinHtml = isCurrent
    ? `<div class="saga-avatar-pin" title="You are here">
         <div class="saga-avatar-pin-ring">${renderAvatarHtml(progress.playerAvatar, 30)}</div>
       </div>`
    : '';
  const badgeHtml = isBoss
    ? `<span class="saga-node-crest boss" title="Boss Stage (+35 Coins)">${svgBossCrown(16)}</span>`
    : isGrandma
      ? `<span class="saga-node-crest grandma" title="Ancient Grandma Puzzle">${svgGrandma(16)}</span>`
      : isChest
        ? `<span class="saga-node-crest chest" title="Milestone Bonus (+25 Coins)">${gameIcon('gift', 15)}</span>`
        : '';
  const starsHtml = done
    ? `<div class="saga-stars" aria-label="${starCount} stars">${[1, 2, 3]
        .map((s) => `<span class="saga-star ${s <= starCount ? 'on' : 'dim'}">★</span>`)
        .join('')}</div>`
    : isCurrent
      ? `<div class="saga-play-flag">▶ #${labelNum}</div>`
      : !open
        ? `<div class="saga-lock-tag">${gameIcon('lock', 12)}</div>`
        : `<div class="saga-stars"><span class="saga-star dim">★</span><span class="saga-star dim">★</span><span class="saga-star dim">★</span></div>`;
  return `
    <div class="saga-node-wrap ${isCurrent ? 'is-current' : ''}" ${
      isCurrent ? 'id="saga-current-node"' : ''
    } data-wrap-n="${num}">
      ${avatarPinHtml}
      <button
        class="saga-node ${gemCls} ${done ? 'done' : ''} ${!open ? 'locked' : ''} ${
          isBoss ? 'boss-tile' : ''
        } ${isGrandma ? 'grandma-tile' : ''} ${isCurrent ? 'current-tile-pulse' : ''}"
        data-n="${num}"
        title="Level ${labelNum}${isCurrent ? ' • Play Next (?)' : ''}${isGrandma ? ' • Ancient Grandma' : ''}${isBoss ? ' • Boss (+35 Coins)' : isChest ? ' • Milestone Chest (+25 Coins)' : ''}"
      >
        ${badgeHtml}
        ${isCurrent ? '<span class="saga-node-qn" aria-label="Next Level">?</span>' : `<span class="saga-node-num">${labelNum}</span>`}
      </button>
      ${starsHtml}
    </div>
  `;
}

function getSagaBiomePalette(chapterId, isDark) {
  if (isDark) {
    if (chapterId === 2) return ['#7c2d12', '#115e59', '#0f766e'];
    if (chapterId === 3) return ['#312e81', '#1e1b4b', '#164e63'];
    if (chapterId === 4) return ['#1e1b4b', '#312e81', '#3b0764'];
    return ['#0c4a6e', '#065f46', '#064e3b'];
  }
  if (chapterId === 2) return ['#fed7aa', '#bae6fd', '#2dd4bf'];
  if (chapterId === 3) return ['#e0e7ff', '#c4b5fd', '#818cf8'];
  if (chapterId === 4) return ['#1e1b4b', '#4c1d95', '#3b0764'];
  return ['#bae6fd', '#d9f99d', '#4ade80'];
}

function buildSagaWorldBoardHtml({ ch, currentOpenLvl, dailyDone, isHomeView = false }) {
  const biome = CHAPTER_BIOMES[ch.id] || CHAPTER_BIOMES[1];

  return `
    <div class="saga-world-board ${biome.cls} ${isHomeView ? 'home-saga-board' : 'chapter-saga-board'}">
      ${
        isHomeView
          ? ''
          : `<div class="saga-world-header">
               <div class="saga-zone-ribbon" id="saga-live-range" style="display:inline-flex; align-items:center; gap:5px;">${biome.icon} ${biome.name} • Levels 1–500</div>
               <div style="display:flex; align-items:center; gap:6px;">
                 <button id="browser-jump-current" class="btn btn-gold btn-sm" style="padding:4px 9px; display:inline-flex; align-items:center; gap:4px;">${gameIcon('target', 14)} #${currentOpenLvl}</button>
                 <button id="browser-go-daily" class="saga-daily-float" title="Play Daily IQ Challenge">
                   <span style="display:inline-flex; align-items:center; gap:4px;">${gameIcon('daily', 14)} Daily</span>
                   <span class="saga-daily-tag">${dailyDone ? '✓' : '+25 IQ'}</span>
                 </button>
               </div>
             </div>`
      }

      <div class="saga-world-scroll saga-viewport-stage" id="active-saga-scroll">
        <canvas class="saga-road-canvas" aria-hidden="true"></canvas>
        <div class="saga-nodes-layer"></div>
        <div class="saga-scrub-rail" id="saga-scrub-rail" aria-hidden="true">
          <div class="saga-scrub-thumb" id="saga-scrub-thumb"></div>
        </div>
        <div class="saga-scrub-badge" id="saga-scrub-badge" hidden>#01</div>
      </div>
    </div>
  `;
}

function mountVirtualSagaBoard({ ch, currentOpenLvl, isHomeView }) {
  const scroller = document.getElementById('active-saga-scroll');
  if (!scroller) return null;

  const canvas = scroller.querySelector('.saga-road-canvas');
  const nodesLayer = scroller.querySelector('.saga-nodes-layer');
  const scrubRail = scroller.querySelector('.saga-scrub-rail');
  const scrubThumb = scroller.querySelector('.saga-scrub-thumb');
  const scrubBadge = scroller.querySelector('.saga-scrub-badge');
  const liveRangeEl = document.getElementById('saga-live-range');
  const biome = CHAPTER_BIOMES[ch.id] || CHAPTER_BIOMES[1];
  const totalLevels = ch.totalLevels;
  const totalHeight = getSagaTotalHeight(totalLevels);

  const maxDpr = isNativeApp ? 1.5 : 2;
  let vw = scroller.clientWidth || 360;
  let vh = scroller.clientHeight || 480;
  let dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  let scrollY = 0;
  let velocity = 0;
  let inertiaRaf = 0;
  let drawRaf = 0;
  let suppressClickUntil = 0;
  let lastRangeKey = '';
  const mountedWraps = new Map();

  const ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
  const landmarks = getSagaLandmarkBitmaps(ch.id, () => scheduleDraw());

  const clampScroll = (y) => {
    const maxScroll = Math.max(0, totalHeight - vh);
    return Math.max(0, Math.min(maxScroll, y));
  };

  const syncCanvasSize = () => {
    const w = scroller.clientWidth || 360;
    const h = scroller.clientHeight || 480;
    const nextDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    if (w !== vw || h !== vh || nextDpr !== dpr || canvas.width !== Math.round(w * nextDpr)) {
      vw = w;
      vh = h;
      dpr = nextDpr;
      canvas.width = Math.max(1, Math.round(vw * dpr));
      canvas.height = Math.max(1, Math.round(vh * dpr));
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      scrollY = clampScroll(scrollY);
    }
  };

  const drawFrame = () => {
    drawRaf = 0;
    if (!scroller.isConnected || !ctx) return;
    syncCanvasSize();

    const w = vw;
    const h = vh;
    const isDark = progress.uiMode === 'dark';
    const colors = getSagaBiomePalette(ch.id, isDark);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Opaque Biome Gradient Sky + Meadow (zero transparency over scrolled buffers)
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, colors[0]);
    bgGrad.addColorStop(0.45, colors[1]);
    bgGrad.addColorStop(1, colors[2]);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Soft parallax atmospheric hill arcs
    ctx.fillStyle = isDark || ch.id === 4 ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.22)';
    const drift = (scrollY * 0.18) % 360;
    for (let k = -1; k <= 2; k++) {
      const cy = k * 360 - drift + 130;
      ctx.beginPath();
      ctx.ellipse(w * 0.22, cy, 130, 44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(w * 0.82, cy + 160, 140, 48, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Determine visible world slice
    const firstVis = Math.max(1, Math.floor((scrollY - 95 - SAGA_TOP_PAD_PX) / SAGA_LEVEL_STEP_PX) + 1);
    const lastVis = Math.min(totalLevels, Math.ceil((scrollY + h + 95 - SAGA_TOP_PAD_PX) / SAGA_LEVEL_STEP_PX) + 1);

    // 2. Crisp Landmarks drawn onto canvas (no giant SVG compositor layer)
    const firstZone = Math.floor((firstVis - 1) / 10);
    const lastZone = Math.floor((lastVis - 1) / 10);
    for (let z = firstZone; z <= lastZone; z++) {
      const zoneStart = z * 10 + 1;
      const zoneEnd = Math.min(totalLevels, zoneStart + 9);
      const slotA = z % 3 === 0 ? 'top' : 'mid';
      const slotB = z % 2 === 0 ? 'mid' : 'bot';
      const imgA = landmarks[slotA];
      const imgB = landmarks[slotB];

      const yA = getSagaNodeWorldY(zoneStart + 1) - scrollY - 34;
      const nodeXA = getSagaNodeX(zoneStart + 1);
      const sideAX = nodeXA > 50 ? Math.max(12, w * 0.05) : Math.min(w - 86, w * 0.74);
      if (imgA?.complete && imgA.naturalWidth > 0) {
        ctx.drawImage(imgA, sideAX, yA, 72, 70);
      }

      if (zoneStart + 5 <= totalLevels) {
        const yB = getSagaNodeWorldY(zoneStart + 5) - scrollY - 32;
        const nodeXB = getSagaNodeX(zoneStart + 5);
        const sideBX = nodeXB > 50 ? Math.max(12, w * 0.06) : Math.min(w - 84, w * 0.75);
        if (imgB?.complete && imgB.naturalWidth > 0) {
          ctx.drawImage(imgB, sideBX, yB, 70, 68);
        }
      }

      // Zone milestone badge directly on canvas
      const pillY = SAGA_TOP_PAD_PX + z * 10 * SAGA_LEVEL_STEP_PX - scrollY + 6;
      if (pillY > -36 && pillY < h + 16) {
        const label = `Zone ${z + 1} • Levels ${zoneStart}–${zoneEnd}`;
        ctx.font = '800 11px Nunito, Segoe UI, system-ui, sans-serif';
        const tw = ctx.measureText(label).width;
        const pw = tw + 18;
        const px = getSagaNodeX(zoneStart) > 50 ? 12 : Math.max(12, w - pw - 22);
        ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.9)';
        ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(15, 23, 42, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(px, pillY, pw, 22, 11);
        } else {
          ctx.rect(px, pillY, pw, 22);
        }
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, px + 9, pillY + 11.5);
      }
    }

    // 3. Winding S-curve Road in true 1:1 device-independent pixels (zero SVG stretching)
    const roadWidthUsable = Math.max(180, w - 16);
    const pts = [];
    const pathStart = Math.max(1, firstVis - 1);
    const pathEnd = Math.min(totalLevels, lastVis + 1);
    for (let n = pathStart; n <= pathEnd; n++) {
      pts.push({
        num: n,
        x: (getSagaNodeX(n) / 100) * roadWidthUsable,
        y: getSagaNodeWorldY(n) - scrollY
      });
    }

    if (pts.length >= 2) {
      const traceCurve = (subset) => {
        ctx.beginPath();
        ctx.moveTo(subset[0].x, subset[0].y);
        for (let i = 1; i < subset.length; i++) {
          const p0 = subset[i - 1];
          const p1 = subset[i];
          const cy = (p0.y + p1.y) / 2;
          ctx.bezierCurveTo(p0.x, cy, p1.x, cy, p1.x, p1.y);
        }
      };

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      traceCurve(pts);
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.16)';
      ctx.lineWidth = 24;
      ctx.stroke();

      traceCurve(pts);
      ctx.strokeStyle = 'rgba(255, 251, 235, 0.94)';
      ctx.lineWidth = 17;
      ctx.stroke();

      traceCurve(pts);
      ctx.setLineDash([7, 7]);
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.28)';
      ctx.lineWidth = 3.2;
      ctx.stroke();

      const unlockedPts = pts.filter((p) => isLevelUnlocked(progress, ch.id, p.num));
      if (unlockedPts.length >= 2) {
        traceCurve(unlockedPts);
        ctx.setLineDash([9, 6]);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 5.4;
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    // 4. Pooled Visible Level Nodes (~8-12 DOM buttons max!)
    const needed = new Set();
    for (let n = firstVis; n <= lastVis; n++) needed.add(n);

    for (const [num, wrap] of mountedWraps.entries()) {
      if (!needed.has(num)) {
        wrap.remove();
        mountedWraps.delete(num);
      }
    }

    for (let n = firstVis; n <= lastVis; n++) {
      const xPx = ((getSagaNodeX(n) / 100) * roadWidthUsable).toFixed(1);
      const yPx = (getSagaNodeWorldY(n) - scrollY).toFixed(1);
      let wrap = mountedWraps.get(n);
      if (!wrap) {
        const tmp = document.createElement('div');
        tmp.innerHTML = buildSingleSagaNodeHtml({ ch, num: n, currentOpenLvl }).trim();
        wrap = tmp.firstElementChild;
        wrap.style.left = '0px';
        wrap.style.top = '0px';
        nodesLayer.appendChild(wrap);
        mountedWraps.set(n, wrap);
      }
      wrap.style.transform = `translate3d(${xPx}px, ${yPx}px, 0) translate(-50%, -50%)`;
    }

    // 5. Update interactive scrollbar thumb & header live zone indicator
    const maxScroll = Math.max(1, totalHeight - vh);
    if (scrubThumb && scrubRail) {
      const railH = scrubRail.clientHeight || Math.max(120, vh - 16);
      const thumbH = Math.max(36, Math.round((vh / totalHeight) * railH));
      const ratio = Math.max(0, Math.min(1, scrollY / maxScroll));
      const thumbTop = Math.round(ratio * (railH - thumbH));
      scrubThumb.style.height = `${thumbH}px`;
      scrubThumb.style.transform = `translateY(${thumbTop}px)`;
    }

    const centerLvl = Math.max(1, Math.min(totalLevels, Math.round((scrollY + vh * 0.45 - SAGA_TOP_PAD_PX) / SAGA_LEVEL_STEP_PX) + 1));
    const centerZone = Math.floor((centerLvl - 1) / 10);
    const sNum = centerZone * 10 + 1;
    const eNum = Math.min(totalLevels, sNum + 9);
    const rangeKey = `${sNum}-${eNum}`;
    if (liveRangeEl && rangeKey !== lastRangeKey) {
      lastRangeKey = rangeKey;
      liveRangeEl.innerHTML = isHomeView
        ? `${biome.icon} <span>${biome.name} • #${sNum}–${eNum} of 500</span>`
        : `${biome.icon} <span>${biome.name} • Levels ${sNum}–${eNum} (1–500)</span>`;
    }
  };

  const scheduleDraw = () => {
    if (!drawRaf) drawRaf = requestAnimationFrame(drawFrame);
  };

  const stopInertia = () => {
    if (inertiaRaf) {
      cancelAnimationFrame(inertiaRaf);
      inertiaRaf = 0;
    }
  };

  const setScrollY = (nextY) => {
    syncCanvasSize();
    scrollY = clampScroll(nextY);
    drawFrame();
  };

  const scrollToLevel = (lvlNum, smooth = false) => {
    stopInertia();
    syncCanvasSize();
    const targetY = clampScroll(getSagaNodeWorldY(lvlNum) - vh * 0.46);
    if (!smooth) {
      setScrollY(targetY);
      return;
    }
    const startY = scrollY;
    const diff = targetY - startY;
    const startTime = performance.now();
    const dur = Math.min(480, Math.max(180, Math.abs(diff) * 0.25));
    const step = (now) => {
      if (!scroller.isConnected) return;
      const t = Math.min(1, (now - startTime) / dur);
      const ease = 1 - Math.pow(1 - t, 3);
      setScrollY(startY + diff * ease);
      if (t < 1) inertiaRaf = requestAnimationFrame(step);
      else inertiaRaf = 0;
    };
    inertiaRaf = requestAnimationFrame(step);
  };

  // Expose compatible scrollTop / scrollHeight / scrollTo interface on scroller element
  Object.defineProperty(scroller, 'scrollHeight', {
    get: () => totalHeight,
    configurable: true
  });
  Object.defineProperty(scroller, 'scrollTop', {
    get: () => scrollY,
    set: (val) => {
      stopInertia();
      setScrollY(Number(val) || 0);
    },
    configurable: true
  });
  scroller.scrollTo = (arg1, arg2) => {
    const top = typeof arg1 === 'object' && arg1 !== null ? Number(arg1.top || 0) : Number(arg2 || 0);
    const smooth = typeof arg1 === 'object' && arg1 !== null && arg1.behavior === 'smooth';
    if (!smooth) {
      stopInertia();
      setScrollY(top);
      return;
    }
    const startY = scrollY;
    const diff = clampScroll(top) - startY;
    const startTime = performance.now();
    const step = (now) => {
      if (!scroller.isConnected) return;
      const t = Math.min(1, (now - startTime) / 320);
      setScrollY(startY + diff * (1 - Math.pow(1 - t, 3)));
      if (t < 1) inertiaRaf = requestAnimationFrame(step);
      else inertiaRaf = 0;
    };
    inertiaRaf = requestAnimationFrame(step);
  };

  // Level click handling (with drag guard)
  scroller.addEventListener('click', (e) => {
    if (Date.now() < suppressClickUntil) return;
    const btn = e.target.closest('.saga-node');
    if (!btn) return;
    const num = Number(btn.dataset.n);
    if (!isLevelUnlocked(progress, ch.id, num)) {
      soundEngine.playBuzz();
      state.modal = { type: 'locked', chapterId: ch.id, levelNum: num };
      renderModal();
      return;
    }
    soundEngine.playTap();
    startCampaignLevel(ch.id, num);
  });

  // Smooth touch & pointer drag scrolling with momentum inertia
  let pointerId = null;
  let dragging = false;
  let downX = 0;
  let downY = 0;
  let lastY = 0;
  let lastTime = 0;
  let scrubbing = false;

  const updateScrubFromClientY = (clientY) => {
    const rect = scrubRail.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(1, rect.height)));
    const maxScroll = Math.max(0, totalHeight - vh);
    scrollY = clampScroll(ratio * maxScroll);
    scheduleDraw();
    if (scrubBadge) {
      const approxLvl = Math.max(1, Math.min(totalLevels, Math.round((scrollY + vh * 0.45 - SAGA_TOP_PAD_PX) / SAGA_LEVEL_STEP_PX) + 1));
      scrubBadge.hidden = false;
      scrubBadge.textContent = `#${approxLvl}`;
      scrubBadge.style.top = `${Math.max(8, Math.min(vh - 34, clientY - rect.top - 12))}px`;
    }
  };

  scroller.addEventListener('pointerdown', (e) => {
    if (e.button && e.button !== 0) return;
    stopInertia();
    pointerId = e.pointerId;
    dragging = false;
    downX = e.clientX;
    downY = e.clientY;
    lastY = e.clientY;
    lastTime = performance.now();
    velocity = 0;
    if (e.target.closest('.saga-scrub-rail')) {
      scrubbing = true;
      scroller.setPointerCapture?.(e.pointerId);
      updateScrubFromClientY(e.clientY);
    }
  });

  scroller.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointerId) return;
    if (scrubbing) {
      updateScrubFromClientY(e.clientY);
      return;
    }
    const totalDx = Math.abs(e.clientX - downX);
    const totalDy = Math.abs(e.clientY - downY);
    if (!dragging && totalDy > 7 && totalDy >= totalDx) {
      dragging = true;
      suppressClickUntil = Date.now() + 250;
      scroller.setPointerCapture?.(e.pointerId);
    }
    if (dragging) {
      const now = performance.now();
      const dy = lastY - e.clientY;
      const dt = Math.max(4, now - lastTime);
      velocity = velocity * 0.45 + (dy / dt) * 16.667 * 0.55;
      lastY = e.clientY;
      lastTime = now;
      scrollY = clampScroll(scrollY + dy);
      scheduleDraw();
    }
  });

  const endPointer = (e) => {
    if (e.pointerId !== pointerId) return;
    const wasScrubbing = scrubbing;
    const wasDragging = dragging;
    pointerId = null;
    scrubbing = false;
    dragging = false;
    if (scrubBadge) scrubBadge.hidden = true;
    try {
      scroller.releasePointerCapture?.(e.pointerId);
    } catch {}
    if (wasScrubbing) {
      suppressClickUntil = Date.now() + 200;
      return;
    }
    if (wasDragging) {
      suppressClickUntil = Date.now() + 220;
      if (Math.abs(velocity) > 0.6) {
        let lastFrameTime = performance.now();
        const coast = (now) => {
          if (!scroller.isConnected) return;
          const frameDt = Math.min(36, Math.max(4, now - lastFrameTime));
          lastFrameTime = now;
          const scale = frameDt / 16.667;
          velocity *= Math.pow(0.935, scale);
          const prev = scrollY;
          scrollY = clampScroll(scrollY + velocity * scale);
          drawFrame();
          if (Math.abs(velocity) > 0.3 && scrollY !== prev) {
            inertiaRaf = requestAnimationFrame(coast);
          } else {
            inertiaRaf = 0;
          }
        };
        inertiaRaf = requestAnimationFrame(coast);
      }
    }
  };

  scroller.addEventListener('pointerup', endPointer);
  scroller.addEventListener('pointercancel', endPointer);

  scroller.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      stopInertia();
      setScrollY(scrollY + e.deltaY * 0.85);
    },
    { passive: false }
  );

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      if (!scroller.isConnected) {
        ro.disconnect();
        return;
      }
      scheduleDraw();
    });
    ro.observe(scroller);
  }

  scrollToLevel(currentOpenLvl, false);
  requestAnimationFrame(() => {
    if (scroller.isConnected) scrollToLevel(currentOpenLvl, false);
  });
  return { scrollToLevel };
}

function renderHome() {
  const todayKey = getTodayDateKey();
  syncDailyMissionsDate(progress, todayKey);
  const totalSolved = getTotalSolved();
  const dailyDone = Boolean(progress.dailyCompleted[todayKey]);
  const rewardReady = canClaimDailyReward(progress, todayKey);
  const spinReady = progress.lastSpinDate !== todayKey;
  const claimableMissions = getClaimableMissionsCount(progress, todayKey);
  const remoteApkVer = state.manifest?.apkVersion || APP_VERSION;
  const hasAppUpdate = ALLOW_IN_APP_APK_UPDATE && isNewerVersion(remoteApkVer, APP_VERSION);
  const hasAlerts = rewardReady || spinReady || claimableMissions > 0 || hasAppUpdate;
  const playTarget = getCurrentPlayTarget(progress);
  const ch = CHAPTERS.find((c) => c.id === playTarget.chapterId) || CHAPTERS[0];
  const currentOpenLvl = Math.max(1, progress.chapterUnlocked[ch.id] || playTarget.levelInChapter || 1);

  appEl.innerHTML = `
    <div class="container app-shell-pad home-saga-shell">
      <div class="home-top-strip">
        <div style="display:flex; align-items:center; gap:7px; min-width:0;">
          <button id="btn-menu-lines" class="menu-trigger-btn" title="All Menus & Options (☰)" aria-label="Menu">
            <span class="menu-lines-ico">☰</span>
            ${hasAlerts ? '<span class="notify-dot"></span>' : ''}
          </button>
          <button id="home-profile-btn" class="home-hud-profile" title="Edit Name & Avatar">
            ${renderAvatarHtml(progress.playerAvatar, 30)}
            <div class="home-hud-profile-txt">
              <span class="home-profile-name">${escapeHtml(progress.playerName || 'Player')}</span>
              <span class="home-hud-sub">${gameIcon('brain', 14)} ${progress.iq} • ${gameIcon('trophy', 14)} ${totalSolved}${
                progress.winStreak >= 2 ? ` • ${gameIcon('flame', 14)}${progress.winStreak}x` : ''
              }</span>
            </div>
          </button>
        </div>

        <div class="home-currency-row">
          <span class="coin-pill">${gameIcon('coin', 16)} ${progress.coins}</span>
          <button id="btn-menu-dots" class="menu-trigger-btn" title="Quick Options, Daily IQ, Duel & Infinity (⋮)" aria-label="More Options">
            <span class="menu-dots-ico">⋮</span>
          </button>
        </div>
      </div>

      ${buildSagaWorldBoardHtml({
        ch,
        currentOpenLvl,
        dailyDone,
        isHomeView: true
      })}

      <div class="home-floating-controls">
        <button id="btn-continue" class="btn btn-primary home-play-cta home-play-cta-compact">
          <span class="play-cta-main">▶ PLAY</span>
          <span class="play-cta-level">Ch${playTarget.chapterId} • No.${playTarget.levelInChapter}</span>
        </button>
      </div>
    </div>
    ${renderGameDockHtml('home')}
  `;

  bindGameDockHandlers();
  const sagaCtrl = mountVirtualSagaBoard({ ch, currentOpenLvl, isHomeView: true });

  document.getElementById('btn-menu-lines').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'menuLines' };
    renderModal();
  };
  document.getElementById('btn-menu-dots').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'menuDots' };
    renderModal();
  };
  document.getElementById('home-profile-btn').onclick = () => {
    soundEngine.playTap();
    state.modal = {
      type: 'profile',
      draftName: progress.playerName || 'Player',
      draftAvatar: progress.playerAvatar || 'preset:sleuth',
      uploadError: ''
    };
    renderModal();
  };
  document.getElementById('btn-continue').onclick = () => {
    soundEngine.playPop();
    startCampaignLevel(playTarget.chapterId, playTarget.levelInChapter);
  };
}

function renderChaptersTab() {
  const playTarget = getCurrentPlayTarget(progress);
  if (!state.browseChapterId || !isChapterUnlocked(progress, state.browseChapterId)) {
    state.browseChapterId = playTarget.chapterId;
    const unlocked = progress.chapterUnlocked[state.browseChapterId] || 1;
    state.browsePage = Math.floor((unlocked - 1) / 20);
  }
  renderChapterBrowser();
}

function renderSettingsTab() {
  const modeObj = UI_MODES.find((m) => m.id === progress.uiMode) || UI_MODES[0];
  const versionLabel = APP_VERSION;
  const remoteApkVer = state.manifest?.apkVersion || APP_VERSION;
  const hasAppUpdate = ALLOW_IN_APP_APK_UPDATE && isNewerVersion(remoteApkVer, APP_VERSION);
  const confirmReset = Boolean(state.confirmResetInline);

  appEl.innerHTML = `
    <div class="settings-screen-wrap">
      <div class="play-topbar">
        <div style="display:flex; align-items:center; gap:6px;">
          <button id="set-tab-lines" class="menu-trigger-btn" title="All Menus (☰)" aria-label="Menu">☰</button>
          <button id="set-tab-back" class="play-icon-btn" title="Home">←</button>
        </div>
        <div class="play-level-heading" style="font-size:1.3rem;">Settings</div>
        <div style="display:flex; align-items:center; gap:6px;">
          <span class="badge">${hasAppUpdate ? `v${versionLabel} → v${escapeHtml(remoteApkVer)}` : `v${versionLabel}`}</span>
          <button id="set-tab-dots" class="menu-trigger-btn" title="Quick Options (⋮)" aria-label="Quick Options">⋮</button>
        </div>
      </div>

      <button id="set-tab-profile" class="settings-profile-card">
        <div style="display:flex; align-items:center; gap:12px; min-width:0;">
          ${renderAvatarHtml(progress.playerAvatar, 46)}
          <div style="min-width:0;">
            <div style="font-weight:900; font-size:1.05rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ${escapeHtml(progress.playerName || 'Player')}
            </div>
            <div style="font-size:0.78rem; color:var(--muted); font-weight:800;">
              IQ ${progress.iq} • Tap to change name &amp; photo
            </div>
          </div>
        </div>
        <span style="font-weight:900; font-size:1.1rem;">›</span>
      </button>

      <div class="settings-quick-grid-4">
        <button id="set-tab-sound" class="settings-quick-btn">
          <span>${gameIcon(progress.muted ? 'soundOff' : 'soundOn', 24)}</span>
          <span>SFX: ${progress.muted ? 'Off' : 'On'}</span>
        </button>
        <button id="set-tab-music" class="settings-quick-btn">
          <span>${gameIcon(progress.musicEnabled ? 'musicOn' : 'musicOff', 24)}</span>
          <span>Music: ${progress.musicEnabled ? 'On' : 'Off'}</span>
        </button>
        <button id="set-tab-haptics" class="settings-quick-btn">
          <span>${gameIcon(progress.hapticsEnabled ? 'hapticsOn' : 'hapticsOff', 24)}</span>
          <span>Haptics: ${progress.hapticsEnabled ? 'On' : 'Off'}</span>
        </button>
        <button id="set-tab-mode" class="settings-quick-btn">
          <span>${gameIcon(modeObj.id === 'dark' ? 'modeDark' : modeObj.id === 'light' ? 'modeLight' : 'modeSky', 24)}</span>
          <span>Mode: ${modeObj.label}</span>
        </button>
      </div>

      <div class="settings-menu-list">
        <button id="set-tab-missions" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">${gameIcon('target', 22)}</span> Daily Missions &amp; Combo Rewards</span>
          <span>›</span>
        </button>
        <a
          id="set-tab-youtube"
          href="https://youtube.com/@cluegleam?si=0_k17M3IuhB2tfqK"
          target="_blank"
          rel="noopener noreferrer"
          class="settings-row-btn"
          style="text-decoration:none; background:#fef2f2; color:#991b1b; border-color:#dc2626;"
        >
          <span class="settings-row-left"><span class="settings-row-ico" style="display:inline-flex; align-items:center;">${SVG_YOUTUBE_LOGO}</span> For more visit YouTube (@cluegleam)</span>
          <span>↗</span>
        </a>
        <button id="set-tab-backup" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">${gameIcon('cloud', 22)}</span> Firebase Cloud Sync &amp; Backup</span>
          <span>›</span>
        </button>
        <button id="set-tab-rewards" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">${gameIcon('daily', 22)}</span> Daily Bonus &amp; Rewards</span>
          <span>›</span>
        </button>
        <button id="set-tab-wheel" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">${gameIcon('wheel', 22)}</span> Lucky Spin Wheel</span>
          <span>›</span>
        </button>
        <button id="set-tab-store" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">${gameIcon('store', 22)}</span> Store &amp; Board Themes</span>
          <span>›</span>
        </button>
        <button id="set-tab-trophies" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">${gameIcon('trophy', 22)}</span> Trophies &amp; Ranks</span>
          <span>›</span>
        </button>
        <button id="set-tab-leaderboard" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">${gameIcon('globe', 22)}</span> Global IQ Leaderboard</span>
          <span>›</span>
        </button>
        <button id="set-tab-guide" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">${gameIcon('book', 22)}</span> How to Play Video Guide</span>
          <span>›</span>
        </button>
        <button id="set-tab-updates" class="settings-row-btn">
          <span class="settings-row-left">
            <span class="settings-row-ico">${gameIcon('rocket', 22)}</span>
            Live OTA Updates
            ${hasAppUpdate ? `<span class="badge" style="margin-left:6px; background:#fef08a; color:#451a03;">v${escapeHtml(remoteApkVer)} New!</span>` : ''}
          </span>
          <span>›</span>
        </button>
        <button id="set-tab-download" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">${gameIcon('share', 22)}</span> ${isNativeApp ? 'Share ClueGleam with Friends' : 'Get Android APK / Share Link'}</span>
          <span>›</span>
        </button>
        <button id="set-tab-about" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">${gameIcon('info', 22)}</span> About Creator (Santosh Kumar Gupta)</span>
          <span>›</span>
        </button>
        <button id="set-tab-privacy" class="settings-row-btn">
          <span class="settings-row-left"><span class="settings-row-ico">${gameIcon('shield', 22)}</span> Privacy &amp; Security Policy</span>
          <span>›</span>
        </button>
        ${
          !confirmReset
            ? `<button id="set-tab-reset-ask" class="settings-row-btn" style="background:#fee2e2; color:#991b1b;">
                <span class="settings-row-left"><span class="settings-row-ico">${gameIcon('trash', 22)}</span> Reset Save Progress</span>
                <span>›</span>
              </button>`
            : `<div style="background:#fef2f2; border:3px solid #dc2626; border-radius:18px; padding:12px;">
                <div style="font-weight:900; color:#991b1b; font-size:0.88rem; margin-bottom:8px;">
                  ⚠️ Erase all solved chapters, coins, hints &amp; IQ?
                </div>
                <div style="display:flex; gap:8px;">
                  <button id="set-tab-reset-ok" class="btn btn-sm" style="flex:1; background:#dc2626; color:#fff;">Yes, Reset</button>
                  <button id="set-tab-reset-no" class="btn btn-sm" style="flex:1;">Cancel</button>
                </div>
              </div>`
        }
      </div>
    </div>
    ${renderGameDockHtml('settings')}
  `;

  bindGameDockHandlers();

  document.getElementById('set-tab-lines').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'menuLines' };
    renderModal();
  };
  document.getElementById('set-tab-dots').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'menuDots' };
    renderModal();
  };
  document.getElementById('set-tab-missions').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'missions' };
    renderModal();
  };
  document.getElementById('set-tab-back').onclick = () => {
    soundEngine.playTap();
    state.screen = 'home';
    renderScreen();
  };
  document.getElementById('set-tab-profile').onclick = () => {
    soundEngine.playTap();
    state.modal = {
      type: 'profile',
      draftName: progress.playerName || 'Player',
      draftAvatar: progress.playerAvatar || 'preset:sleuth',
      uploadError: ''
    };
    renderModal();
  };
  document.getElementById('set-tab-sound').onclick = () => {
    progress.muted = !progress.muted;
    soundEngine.setMuted(progress.muted);
    saveProgress(progress);
    renderSettingsTab();
  };
  document.getElementById('set-tab-music').onclick = () => {
    progress.musicEnabled = !progress.musicEnabled;
    soundEngine.setMusicEnabled(progress.musicEnabled);
    soundEngine.playTap();
    saveProgress(progress);
    renderSettingsTab();
  };
  document.getElementById('set-tab-haptics').onclick = () => {
    progress.hapticsEnabled = !progress.hapticsEnabled;
    soundEngine.setHapticsEnabled(progress.hapticsEnabled);
    soundEngine.playTap();
    saveProgress(progress);
    renderSettingsTab();
  };
  document.getElementById('set-tab-backup').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'backup', importError: '', importSuccess: '' };
    renderModal();
  };
  document.getElementById('set-tab-mode').onclick = () => {
    const idx = UI_MODES.findIndex((m) => m.id === progress.uiMode);
    const next = UI_MODES[(idx + 1) % UI_MODES.length];
    soundEngine.playTap();
    setUiMode(next.id);
    renderSettingsTab();
  };
  document.getElementById('set-tab-rewards').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'dailyRewards' };
    renderModal();
  };
  document.getElementById('set-tab-wheel').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'luckyWheel' };
    renderModal();
  };
  document.getElementById('set-tab-store').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'shop' };
    renderModal();
  };
  document.getElementById('set-tab-trophies').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'trophies' };
    renderModal();
  };
  document.getElementById('set-tab-leaderboard').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'leaderboard', loading: true, entries: [], errorMsg: '' };
    renderModal();
  };
  document.getElementById('set-tab-guide').onclick = () => {
    soundEngine.playTap();
    state.screen = 'howtoplay';
    renderScreen();
  };
  document.getElementById('set-tab-updates').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'updates' };
    renderModal();
  };
  document.getElementById('set-tab-download').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'shareApk', copied: false };
    renderModal();
  };
  document.getElementById('set-tab-about').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'about' };
    renderModal();
  };
  document.getElementById('set-tab-privacy').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'privacy', returnTo: null };
    renderModal();
  };
  const askR = document.getElementById('set-tab-reset-ask');
  if (askR) {
    askR.onclick = () => {
      state.confirmResetInline = true;
      renderSettingsTab();
    };
  }
  const okR = document.getElementById('set-tab-reset-ok');
  if (okR) {
    okR.onclick = () => {
      progress = resetAllProgress();
      soundEngine.setMuted(progress.muted);
      applyUiMode(progress.uiMode);
      state.confirmResetInline = false;
      state.screen = 'home';
      renderScreen();
    };
  }
  const noR = document.getElementById('set-tab-reset-no');
  if (noR) {
    noR.onclick = () => {
      state.confirmResetInline = false;
      renderSettingsTab();
    };
  }
}

function renderAboutTab() {
  const versionLabel = APP_VERSION;
  appEl.innerHTML = `
    <div class="container app-shell-pad">
      ${renderTopHudHtml()}

      <div class="home-hero-card">
        <div class="badge">ℹ️ About ClueGleam</div>
        <div style="margin-top:12px;">
          <div class="splash-logo-halo" style="padding:8px;">
            <img src="./cluegleam-logo.png" alt="ClueGleam Logo" style="width:84px; height:84px; border-radius:22px;" />
          </div>
        </div>
        <h2 style="margin:10px 0 4px;">ClueGleam — Brain &amp; Clue Lab</h2>
        <div style="font-size:0.84rem; font-weight:800; color:var(--muted);">
          Version v${versionLabel} • Sync: ${state.manifestSource === 'live-ota' ? '🟢 Live OTA' : '📦 Ready'}
        </div>

        <div style="margin:16px auto 0; max-width:520px; background:var(--surface-alt); border:2.5px solid var(--border-ink); border-radius:18px; padding:16px; text-align:left;">
          <div style="font-size:0.75rem; font-weight:900; text-transform:uppercase; color:var(--muted);">
            👨‍💻 Created &amp; Published By
          </div>
          <div style="font-size:1.25rem; font-weight:900; margin-top:4px;">Santosh Kumar Gupta</div>
          <div style="font-size:0.86rem; font-weight:700; color:var(--muted); margin-top:4px; line-height:1.45;">
            Game Designer, Creator &amp; Publisher of ClueGleam. Crafted to deliver endless logic twists, clean multi-device play, and step-by-step mastery.
          </div>
        </div>

        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:16px;">
          <button id="about-tab-demo" class="btn btn-blue btn-sm">🧪 Try Demo Lab</button>
          <button id="about-tab-updates" class="btn btn-gold btn-sm">🚀 Check Updates</button>
          <button id="about-tab-privacy" class="btn btn-sm">📄 Privacy Policy</button>
        </div>

        <div style="margin-top:14px; font-size:0.78rem; font-weight:800; color:var(--muted);">
          © 2026 Santosh Kumar Gupta • All Rights Reserved
        </div>
      </div>
    </div>
    ${renderGameDockHtml('about')}
  `;

  bindTopHudHandlers();
  bindGameDockHandlers();

  document.getElementById('about-tab-demo').onclick = () => {
    soundEngine.playTap();
    state.screen = 'demo';
    renderScreen();
  };
  document.getElementById('about-tab-updates').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'updates' };
    renderModal();
  };
  document.getElementById('about-tab-privacy').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'privacy', returnTo: null };
    renderModal();
  };
}

function renderChapterBrowser() {
  const ch = CHAPTERS.find((c) => c.id === state.browseChapterId) || CHAPTERS[0];
  if (!isChapterUnlocked(progress, ch.id)) {
    state.screen = 'home';
    state.modal = { type: 'lockedChapter', chapterId: ch.id };
    renderScreen();
    return;
  }
  const solved = getChapterSolvedCount(ch.id);
  const todayKey = getTodayDateKey();
  const dailyDone = Boolean(progress.dailyCompleted[todayKey]);
  const currentOpenLvl = Math.max(1, progress.chapterUnlocked[ch.id] || 1);
  const biome = CHAPTER_BIOMES[ch.id] || CHAPTER_BIOMES[1];
  const chPct = Math.round((solved / ch.totalLevels) * 100);

  appEl.innerHTML = `
    <div class="container app-shell-pad chapter-saga-shell">
      <div class="play-topbar">
        <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
          <button id="btn-chapter-lines" class="menu-trigger-btn" title="All Menus (☰)" aria-label="Menu">☰</button>
          <button id="btn-back-home" class="play-icon-btn" title="Home">←</button>
        </div>
        <div class="play-level-heading">Ch${ch.id} • ${biome.name}</div>
        <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
          <span class="badge">${solved}/500</span>
          <button id="btn-chapter-dots" class="menu-trigger-btn" title="Quick Options (⋮)" aria-label="Quick Options">⋮</button>
        </div>
      </div>

      <div class="chapter-pill-bar">
        ${CHAPTERS.map((c) => {
          const openCh = isChapterUnlocked(progress, c.id);
          const doneCh = isChapterCompleted(progress, c.id);
          const isAct = c.id === ch.id;
          return `
            <button class="chapter-pill-btn ${isAct ? 'active' : ''} ${!openCh ? 'locked' : ''}" data-ch="${c.id}">
              <span style="display:inline-flex; align-items:center; gap:5px;">${openCh ? (doneCh ? gameIcon('check', 15) : (CHAPTER_BIOMES[c.id]?.icon || gameIcon('book', 15))) : gameIcon('lock', 15)} Ch${c.id}</span>
              <span style="font-size:0.65rem; opacity:0.85;">${openCh ? `${getChapterSolvedCount(c.id)}/500` : 'Locked'}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="chapter-mastery-strip">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:0.73rem; font-weight:900;">
          <span>${biome.sub}</span>
          <span style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0; white-space:nowrap;">${gameIcon('gift', 13)}/10 • ${gameIcon('crown', 13)}/50 • ${chPct}%</span>
        </div>
        <div class="progress-wrap" style="height:7px; margin-top:4px;">
          <div class="progress-fill" style="width:${chPct}%"></div>
        </div>
      </div>

      ${buildSagaWorldBoardHtml({
        ch,
        currentOpenLvl,
        dailyDone,
        isHomeView: false
      })}
    </div>
    ${renderGameDockHtml('chapters')}
  `;

  bindGameDockHandlers();
  const sagaCtrl = mountVirtualSagaBoard({ ch, currentOpenLvl, isHomeView: false });

  document.getElementById('btn-chapter-lines').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'menuLines' };
    renderModal();
  };
  document.getElementById('btn-chapter-dots').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'menuDots' };
    renderModal();
  };

  document.getElementById('browser-go-daily').onclick = () => {
    soundEngine.playTap();
    state.activeLevel = buildDailyPuzzle(todayKey, state.manifest?.bonusDailyBank || []);
    state.screen = 'play';
    renderScreen();
  };

  document.getElementById('btn-back-home').onclick = () => {
    soundEngine.playTap();
    state.screen = 'home';
    renderScreen();
  };

  const jumpCurBtn = document.getElementById('browser-jump-current');
  if (jumpCurBtn) {
    jumpCurBtn.onclick = () => {
      soundEngine.playTap();
      sagaCtrl?.scrollToLevel(currentOpenLvl, true);
    };
  }

  appEl.querySelectorAll('.chapter-pill-btn').forEach((btn) => {
    btn.onclick = () => {
      const chId = Number(btn.dataset.ch);
      if (!isChapterUnlocked(progress, chId)) {
        soundEngine.playBuzz();
        state.modal = { type: 'lockedChapter', chapterId: chId };
        renderModal();
        return;
      }
      soundEngine.playTap();
      state.browseChapterId = chId;
      renderChapterBrowser();
    };
  });
}

function renderPlayProfileInner() {
  return `${renderAvatarHtml(progress.playerAvatar, 26)}<span class="play-profile-name">${escapeHtml(
    progress.playerName || 'Player'
  )}</span><span class="play-online-dot"></span>`;
}

function getLevelDiffMeta(lvl) {
  const raw = String(
    lvl.difficultyLabel ||
      lvl.difficulty ||
      (lvl.isInfinity ? 'Master' : lvl.chapterId === 1 ? 'Easy' : lvl.chapterId === 2 ? 'Medium' : lvl.chapterId === 3 ? 'Hard' : 'Master')
  ).toLowerCase();
  if (raw.includes('master')) return { label: 'MASTER', cls: 'diff-master', ico: '🟣' };
  if (raw.includes('hard')) return { label: 'HARD', cls: 'diff-hard', ico: '🟠' };
  if (raw.includes('med')) return { label: 'MEDIUM', cls: 'diff-medium', ico: '🟡' };
  return { label: 'EASY', cls: 'diff-easy', ico: '🟢' };
}

function renderPlay() {
  const lvl = state.activeLevel;
  const diffMeta = getLevelDiffMeta(lvl);
  const levelStartedAt = Date.now();
  state.solvedShown = false;
  state.hintShown = false;
  state.levelMistakes = 0;

  const activeDuel = lvl.isDuel ? state.duelMatch : null;
  const duelPlayer = activeDuel ? (activeDuel.turn === 1 ? activeDuel.p1 : activeDuel.p2) : null;

  const levelHeadline = lvl.isDuel
    ? `⚔️ ${duelPlayer.name} • ${lvl.duelRound}/${lvl.duelTotal}`
    : lvl.isDaily
      ? 'Daily IQ'
      : lvl.isInfinity
        ? `Stage ${lvl.stageNum}`
        : lvl.isDemo
          ? `Demo • No.${lvl.levelInChapter}`
          : `Ch${lvl.chapterId} • No.${lvl.levelInChapter}`;

  const showNavControls = !lvl.isDaily && !lvl.isDemo && !lvl.isDuel;
  const isCampaignLevel = showNavControls && !lvl.isInfinity;
  const isBossStage = isCampaignLevel && lvl.levelInChapter % 50 === 0;
  const getProjectedStars = () =>
    state.levelMistakes === 0 && !state.hintShown ? 3 : state.levelMistakes <= 2 ? 2 : 1;
  const renderPaceStarsMarkup = (s) =>
    [1, 2, 3].map((n) => `<span class="pace-star ${n <= s ? 'on' : 'dim'}">★</span>`).join('');
  const syncPaceHud = () => {
    const el = document.getElementById('live-pace-stars');
    if (el) el.innerHTML = renderPaceStarsMarkup(getProjectedStars());
  };
  const prevRef = isCampaignLevel ? getPrevLevelRef(lvl.chapterId, lvl.levelInChapter) : null;
  const nextRef = isCampaignLevel ? getNextLevelRef(lvl.chapterId, lvl.levelInChapter) : null;
  const hasPrevInf = Boolean(lvl.isInfinity && lvl.stageNum > 1);
  const canGoPrev = Boolean(prevRef) || hasPrevInf;
  const canGoNextUnlocked = lvl.isInfinity
    ? lvl.stageNum < (progress.infinityStage || 1)
    : Boolean(nextRef && isLevelUnlocked(progress, nextRef.chapterId, nextRef.levelInChapter));

  appEl.innerHTML = `
    <div class="play-shell">
      <div>
        <div class="play-topbar">
          <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
            <button id="btn-play-lines" class="menu-trigger-btn" title="Game Menu (☰)" aria-label="Menu">☰</button>
            <button id="btn-back" class="play-icon-btn" title="Back">←</button>
          </div>

          ${
            isCampaignLevel
              ? `<button id="btn-play-jump" class="play-level-heading play-level-heading-btn" title="Open Saga Map for Chapter ${lvl.chapterId}">${levelHeadline}</button>`
              : `<div class="play-level-heading">${levelHeadline}</div>`
          }

          <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
            <span class="coin-pill">🪙 ${progress.coins}</span>
            <button id="btn-play-dots" class="menu-trigger-btn" title="Quick Options (⋮)" aria-label="Quick Options">⋮</button>
          </div>
        </div>

        <div class="play-prompt-open">
          ${
            activeDuel
              ? `<div class="duel-hud-strip">
                  <span>⏱ <span id="duel-clock">${formatDuelTime(Date.now() - activeDuel.turnStartAt)}</span></span>
                  <span>•</span>
                  <span>❌ <span id="duel-miss">${duelPlayer.mistakes}</span></span>
                  ${
                    activeDuel.targetChallenge
                      ? `<span>•</span><span style="color:#dc2626;">🎯 Beat ${formatDuelTime(
                          activeDuel.targetChallenge.scoreMs
                        )}</span>`
                      : ''
                  }
                </div>`
              : ''
          }
          <div class="play-prompt-tag">
            <span class="diff-pill ${diffMeta.cls}">${diffMeta.ico} ${diffMeta.label}</span>
            ${
              isBossStage
                ? `<span class="boss-stage-pill">${svgBossCrown(15)} BOSS STAGE</span>`
                : ''
            }
            ${
              lvl.isGrandma
                ? `<span class="grandma-stage-pill">👵 ANCIENT GRANDMA</span>`
                : ''
            }
            ${
              !lvl.isDuel && !lvl.isDemo
                ? `<span id="live-pace-stars" class="pace-stars-pill" title="0 mistakes & no hint = 3 Stars">${renderPaceStarsMarkup(3)}</span>`
                : ''
            }
            <span>${lvl.tag} • ${lvl.title}${!activeDuel && progress.winStreak >= 1 ? ` • 🔥 ${progress.winStreak}x` : ''}</span>
          </div>
          <div class="play-prompt-question">${lvl.prompt}</div>
        </div>
      </div>

      <div class="play-center-wrap">
        <div class="stage-viewport" id="stage-viewport">
          <div class="stage-scale-box" id="stage-scale-box">
            <div class="stage-frame ${isBossStage ? 'boss-stage-frame' : ''} theme-${
              progress.activeTheme || 'sketch'
            }" id="stage-frame"></div>
          </div>
        </div>

        <div id="toast-bar" class="toast-whisper">
          👆 Tap, drag, or inspect objects inside the scene!
        </div>
        <div id="hint-slot" style="width:100%; max-width:540px;"></div>
      </div>

      <div class="play-bottom-dock">
        ${
          showNavControls
            ? `<button id="btn-prev-lvl" class="play-dock-btn nav-step-btn" title="${
                canGoPrev ? 'Previous Level' : 'First Level'
              }" ${canGoPrev ? '' : 'disabled'}>◀</button>`
            : ''
        }
        <button id="btn-reset" class="play-dock-btn" title="Restart Level">↺</button>
        <button id="btn-hint" class="play-dock-btn hint-glow" title="Get Hint">
          <span id="header-key-icon">💡</span>
          <span id="hint-btn-text">Hint (${progress.hintsBalance})</span>
        </button>
        ${
          lvl.isDuel
            ? `<button id="btn-duel-skip" class="play-dock-btn skip-btn" title="Skip puzzle (+15s penalty)">⏭ +15s</button>`
            : canGoNextUnlocked
              ? `<button id="btn-next-lvl" class="play-dock-btn nav-next-btn" title="Next Unlocked Level">Next ▶</button>`
              : showNavControls && (lvl.isInfinity || lvl.levelInChapter < LEVELS_PER_CHAPTER)
                ? `<button id="btn-skip" class="play-dock-btn skip-btn" title="Unlocks after 10s or Hint">⏭ 10s</button>`
                : ''
        }
      </div>
    </div>
    <div id="modal-root"></div>
  `;

  const viewport = document.getElementById('stage-viewport');
  const scaleBox = document.getElementById('stage-scale-box');
  const stage = document.getElementById('stage-frame');
  const toastBar = document.getElementById('toast-bar');
  const headerKeyEl = document.getElementById('header-key-icon');

  const updateScale = () => {
    const availW = Math.max(240, viewport.clientWidth - 2);
    const scale = Math.min(1, availW / 540);
    state.stageScale = scale;
    scaleBox.style.width = `${Math.round(540 * scale)}px`;
    scaleBox.style.height = `${Math.round(400 * scale) + 10}px`;
    stage.style.transform = `scale(${scale})`;
  };
  updateScale();
  window.onresize = updateScale;

  const toast = (msg) => {
    toastBar.textContent = msg;
    const isWarn = /^[❌🔐🧪🎨⚖️🐾😜🪨⚡🔥🚫]/u.test(msg) || /trap|wrong|oops|fail|reset/i.test(msg);
    const isOk = /^[✓✔✨🎉🌟]/u.test(msg);
    toastBar.classList.toggle('toast-warn', isWarn && !isOk);
    toastBar.classList.toggle('toast-ok', isOk);
  };

  // Track mistakes cleanly when buzz plays
  const levelSound = {
    playTap: () => soundEngine.playTap(),
    playPop: () => soundEngine.playPop(),
    playClink: () => soundEngine.playClink(),
    playSpark: () => soundEngine.playSpark(),
    playHint: () => soundEngine.playHint(),
    playTone: (...args) => soundEngine.playTone(...args),
    playVictory: () => soundEngine.playVictory(),
    playBuzz: () => {
      state.levelMistakes++;
      syncPaceHud();
      if (duelPlayer) {
        duelPlayer.mistakes++;
        const missEl = document.getElementById('duel-miss');
        if (missEl) missEl.textContent = String(duelPlayer.mistakes);
      }
      soundEngine.playBuzz();
      const sf = document.getElementById('stage-frame');
      if (sf) {
        sf.classList.remove('stage-shake');
        void sf.offsetWidth;
        sf.classList.add('stage-shake');
      }
    }
  };

  let duelClockTimer = null;
  let duelRoundTimer = null;
  if (activeDuel) {
    duelClockTimer = setInterval(() => {
      const clkEl = document.getElementById('duel-clock');
      if (clkEl && state.duelMatch) {
        clkEl.textContent = formatDuelTime(Date.now() - state.duelMatch.turnStartAt);
      }
    }, 100);
  }

  // Gentle auto-nudge on Level 1-1 after 6 seconds if player hasn't solved yet
  let idleNudgeTimer = null;
  if (lvl.chapterId === 1 && lvl.levelInChapter === 1 && !lvl.isDuel) {
    idleNudgeTimer = setTimeout(() => {
      if (!state.solvedShown) {
        toast('💡 Tip: Drag the yellow "DARK" word box into the Trash bin!');
      }
    }, 6000);
  }

  const finishDuelTurn = () => {
    const m = state.duelMatch;
    if (!m) return;
    const p = m.turn === 1 ? m.p1 : m.p2;
    const rawElapsed = Math.max(400, Date.now() - m.turnStartAt) + p.skips * DUEL_SKIP_PENALTY_MS;
    p.rawMs = rawElapsed;
    p.scoreMs = rawElapsed + p.mistakes * DUEL_MISTAKE_PENALTY_MS;

    if (m.mode === 'passplay' && m.turn === 1) {
      state.modal = { type: 'duelHandoff' };
      renderModal();
      return;
    }

    progress.duelPlayed = (progress.duelPlayed || 0) + 1;
    let won = false;
    let rewardCoins = 10;
    if (m.mode === 'passplay') {
      won = m.p1.scoreMs <= m.p2.scoreMs;
      rewardCoins = 30;
      progress.duelWins = (progress.duelWins || 0) + 1;
    } else if (m.mode === 'link-versus' && m.targetChallenge) {
      won = m.p1.scoreMs <= m.targetChallenge.scoreMs;
      if (won) {
        rewardCoins = 35;
        progress.duelWins = (progress.duelWins || 0) + 1;
      }
    } else {
      won = true;
      rewardCoins = 20;
    }
    progress.coins += rewardCoins;
    saveProgress(progress);
    const challengeInfo = encodeDuelChallenge({
      seed: m.seed,
      diff: m.diff,
      hostName: m.p1.name,
      hostAvatar: m.p1.avatar,
      rawMs: m.p1.rawMs,
      mistakes: m.p1.mistakes
    });
    state.modal = { type: 'duelResult', rewardCoins, won, challengeInfo, copied: false };
    renderModal();
  };

  const win = () => {
    if (state.solvedShown) return;
    state.solvedShown = true;
    if (idleNudgeTimer) clearTimeout(idleNudgeTimer);
    if (duelClockTimer) clearInterval(duelClockTimer);
    soundEngine.playVictory();
    launchConfetti();

    if (lvl.isDuel && state.duelMatch) {
      const m = state.duelMatch;
      if (m.roundIdx + 1 < m.deck.length) {
        toast(`✓ Round ${m.roundIdx + 1}/${m.deck.length} cleared! Next puzzle...`);
        duelRoundTimer = setTimeout(() => {
          startDuelRound(m.roundIdx + 1);
        }, 550);
      } else {
        duelRoundTimer = setTimeout(() => finishDuelTurn(), 450);
      }
      return;
    }

    const stars =
      state.levelMistakes === 0 && !state.hintShown
        ? 3
        : state.levelMistakes <= 2
          ? 2
          : 1;

    let iqGain = 0;
    let coinsGain = 15;
    let bossBonus = 0;
    let unlockedNextChapter = null;

    if (lvl.isDemo) {
      coinsGain = 0;
      setTimeout(() => {
        state.modal = { type: 'demoVictory', lvl, stars };
        renderModal();
      }, 450);
      return;
    }

    if (lvl.isDaily) {
      const dk = lvl.dateKey;
      coinsGain = 40;
      if (!progress.dailyCompleted[dk]) {
        progress.dailyCompleted[dk] = true;
        iqGain = 25;
        progress.iq += iqGain;
        const y = new Date();
        y.setDate(y.getDate() - 1);
        const yk = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(
          y.getDate()
        ).padStart(2, '0')}`;
        progress.dailyStreak = progress.lastDailyDate === yk ? progress.dailyStreak + 1 : 1;
        progress.lastDailyDate = dk;
      }
    } else if (lvl.isInfinity) {
      iqGain = 10;
      coinsGain = 25;
      progress.iq += iqGain;
      progress.infinityStage = Math.max(progress.infinityStage || 1, lvl.stageNum + 1);
    } else {
      const res = advanceCampaignClear(progress, lvl.chapterId, lvl.levelInChapter, stars, false);
      iqGain = res.iqGain;
      coinsGain = res.coinsGain;
      if (isBossStage) {
        bossBonus = 35;
      } else if (lvl.levelInChapter % 10 === 0) {
        bossBonus = 25;
      }
      unlockedNextChapter = res.unlockedNextChapter;
    }

    let streakBonus = 0;
    if (!lvl.isDemo) {
      if (state.levelMistakes === 0 && !state.hintShown) {
        progress.winStreak = (progress.winStreak || 0) + 1;
        progress.bestStreak = Math.max(progress.bestStreak || 0, progress.winStreak);
        if (progress.winStreak >= 2) {
          streakBonus = Math.min(30, progress.winStreak * 5);
        }
      } else {
        progress.winStreak = 0;
      }
    }

    const totalCoinsWon = coinsGain + streakBonus + bossBonus;
    progress.coins += totalCoinsWon;
    if (!lvl.isDemo) {
      recordMissionProgress(progress, getTodayDateKey(), {
        isCampaign: !lvl.isDaily && !lvl.isInfinity && !lvl.isDuel,
        stars,
        isSpecial: Boolean(lvl.isDaily || lvl.isInfinity || lvl.isDuel)
      });
      if (progress.winStreak >= 2) {
        setTimeout(() => soundEngine.playCombo(progress.winStreak), 220);
      }
    }
    saveProgress(progress);
    trackFirebaseEvent('level_complete', {
      chapter_id: lvl.chapterId || 0,
      level_num: lvl.levelInChapter || 0,
      stars,
      iq: progress.iq
    });
    scheduleFirebaseSync();

    const sf = document.getElementById('stage-frame');
    if (sf) {
      sf.classList.add('stage-win-flash');
      const pop = document.createElement('div');
      pop.className = 'float-reward-pop';
      pop.innerHTML = `${isBossStage ? '👑 BOSS CLEAR! ' : ''}+${totalCoinsWon} 🪙${iqGain > 0 ? ` • +${iqGain} IQ` : ''}`;
      sf.appendChild(pop);
    }

    const unlockedAchs = checkNewAchievements(progress);
    unlockedAchs.forEach((a, idx) => {
      setTimeout(() => showAchievementBanner(a), 600 + idx * 900);
    });

    const solveSeconds = Number(Math.max(0.4, (Date.now() - levelStartedAt) / 1000).toFixed(1));

    setTimeout(() => {
      state.modal = {
        type: 'victory',
        lvl,
        iqGain,
        coinsGain: totalCoinsWon,
        streakBonus,
        bossBonus,
        isBossStage,
        winStreak: progress.winStreak || 0,
        stars,
        solveSeconds,
        doubled: false,
        unlockedNextChapter
      };
      renderModal();
    }, 450);
  };

  let cleanup = null;
  try {
    cleanup = lvl.mount({
      level: lvl,
      stage,
      headerKeyEl,
      getScale: () => state.stageScale,
      sound: levelSound,
      toast,
      win
    });
    if (isBossStage) {
      const wm = document.createElement('div');
      wm.className = 'stage-boss-watermark';
      wm.innerHTML = `${svgBossCrown(14)} BOSS`;
      stage.appendChild(wm);
    }
    trackFirebaseEvent('level_start', {
      chapter_id: lvl.chapterId || 0,
      level_num: lvl.levelInChapter || 0
    });
  } catch {
    stage.innerHTML = `
      <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; padding:24px; text-align:center;">
        <div style="font-size:2.4rem;">🛠️</div>
        <h3 style="margin:0;">Scene Needed a Quick Reset</h3>
        <button id="err-reload-lvl" class="btn btn-primary btn-sm">Reload Level</button>
      </div>
    `;
    const rBtn = stage.querySelector('#err-reload-lvl');
    if (rBtn) rBtn.onclick = () => renderPlay();
  }

  let skipCountdown = state.manifest?.liveConfig?.skipWaitSeconds ?? 10;
  let skipTimer = null;
  const skipBtn = document.getElementById('btn-skip');
  const unlockSkipNow = () => {
    skipCountdown = 0;
    if (skipTimer) {
      clearInterval(skipTimer);
      skipTimer = null;
    }
    if (skipBtn) {
      skipBtn.textContent = '⏭ Skip';
      skipBtn.style.opacity = '1';
      skipBtn.title = 'Watch Ad to Skip Level (0 IQ / 0 Coins)';
    }
  };
  if (skipBtn) {
    if (skipCountdown <= 0) {
      unlockSkipNow();
    } else {
      skipBtn.textContent = `⏭ ${skipCountdown}s`;
      skipBtn.style.opacity = '0.72';
      skipTimer = setInterval(() => {
        skipCountdown = Math.max(0, skipCountdown - 1);
        if (skipCountdown <= 0) {
          unlockSkipNow();
        } else if (skipBtn) {
          skipBtn.textContent = `⏭ ${skipCountdown}s`;
        }
      }, 1000);
    }
  }

  state.cleanupLevel = () => {
    if (idleNudgeTimer) clearTimeout(idleNudgeTimer);
    if (skipTimer) clearInterval(skipTimer);
    if (duelClockTimer) clearInterval(duelClockTimer);
    if (duelRoundTimer) clearTimeout(duelRoundTimer);
    if (typeof cleanup === 'function') cleanup();
  };

  document.getElementById('btn-back').onclick = () => {
    if (lvl.isDuel) {
      state.duelMatch = null;
      state.screen = 'home';
    } else if (lvl.isDemo) {
      state.screen = 'demo';
    } else {
      state.screen = lvl.isDaily || lvl.isInfinity ? 'home' : 'chapter';
      state.browseChapterId = lvl.chapterId || 1;
    }
    renderScreen();
  };

  const duelSkipBtn = document.getElementById('btn-duel-skip');
  if (duelSkipBtn && activeDuel) {
    duelSkipBtn.onclick = () => {
      if (state.solvedShown) return;
      soundEngine.playTap();
      duelPlayer.skips++;
      if (activeDuel.roundIdx + 1 < activeDuel.deck.length) {
        startDuelRound(activeDuel.roundIdx + 1);
      } else {
        finishDuelTurn();
      }
    };
  }
  document.getElementById('btn-play-lines').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'menuLines' };
    renderModal();
  };
  document.getElementById('btn-play-dots').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'menuDots' };
    renderModal();
  };
  document.getElementById('btn-reset').onclick = () => {
    soundEngine.playTap();
    renderPlay();
  };
  const prevLvlBtn = document.getElementById('btn-prev-lvl');
  if (prevLvlBtn) {
    prevLvlBtn.onclick = () => {
      if (!canGoPrev) return;
      soundEngine.playTap();
      if (hasPrevInf) {
        state.activeLevel = getInfinityLevel(lvl.stageNum - 1);
        renderScreen();
      } else if (prevRef) {
        startCampaignLevel(prevRef.chapterId, prevRef.levelInChapter);
      }
    };
  }
  const nextLvlBtn = document.getElementById('btn-next-lvl');
  if (nextLvlBtn) {
    nextLvlBtn.onclick = () => {
      if (!canGoNextUnlocked) return;
      soundEngine.playTap();
      if (lvl.isInfinity) {
        state.activeLevel = getInfinityLevel(lvl.stageNum + 1);
        renderScreen();
      } else if (nextRef) {
        startCampaignLevel(nextRef.chapterId, nextRef.levelInChapter);
      }
    };
  }
  const jumpBtn = document.getElementById('btn-play-jump');
  if (jumpBtn) {
    jumpBtn.onclick = () => {
      soundEngine.playTap();
      state.browseChapterId = lvl.chapterId || 1;
      state.browsePage = Math.floor(((lvl.levelInChapter || 1) - 1) / 20);
      state.screen = 'chapter';
      renderScreen();
    };
  }

  if (skipBtn) {
    skipBtn.onclick = () => {
      if (skipCountdown > 0) {
        soundEngine.playTap();
        toast(`💡 Try solving for ${skipCountdown}s first, or tap Hint!`);
        return;
      }
      requestRewardedAd(
        () => {
          progress.winStreak = 0;
          if (lvl.isInfinity) {
            progress.infinityStage = Math.max(progress.infinityStage || 1, lvl.stageNum + 1);
            saveProgress(progress);
            state.activeLevel = getInfinityLevel(lvl.stageNum + 1);
            renderScreen();
            return;
          }
          advanceCampaignClear(progress, lvl.chapterId, lvl.levelInChapter, 1, true);
          saveProgress(progress);
          const nextRef = getNextLevelRef(lvl.chapterId, lvl.levelInChapter);
          if (nextRef) startCampaignLevel(nextRef.chapterId, nextRef.levelInChapter);
          else startInfinity();
        },
        (onReward, label) => {
          state.modal = {
            type: 'ad',
            onReward,
            label,
            waitSeconds: state.manifest?.liveConfig?.skipWaitAdSeconds ?? 4
          };
          renderModal();
        },
        'Skip to Next Level'
      );
    };
  }

  document.getElementById('btn-hint').onclick = () => {
    if (state.hintShown) return;
    const showHint = () => {
      state.hintShown = true;
      syncPaceHud();
      unlockSkipNow();
      soundEngine.playHint();
      document.getElementById('hint-slot').innerHTML = `<div class="hint-banner">💡 ${lvl.hint}</div>`;
      document.getElementById('hint-btn-text').textContent = `Hint (${progress.hintsBalance})`;
    };

    if (progress.hintsBalance > 0) {
      progress.hintsBalance--;
      saveProgress(progress);
      showHint();
      return;
    }

    requestRewardedAd(
      () => {
        progress.hintsBalance += 3;
        progress.hintsBalance--;
        saveProgress(progress);
        showHint();
      },
      (onReward, label) => {
        state.modal = { type: 'ad', onReward, label };
        renderModal();
      },
      'Unlock +3 Hints'
    );
  };
}

function syncActiveUiAfterModal() {
  if (state.screen === 'play') {
    const coinEl = appEl.querySelector('.play-topbar .coin-pill');
    if (coinEl) coinEl.textContent = `🪙 ${progress.coins}`;
    const hintTextEl = document.getElementById('hint-btn-text');
    if (hintTextEl) hintTextEl.textContent = `Hint (${progress.hintsBalance})`;
    const pBtn = document.getElementById('play-profile-btn');
    if (pBtn) {
      pBtn.innerHTML = renderPlayProfileInner();
      pBtn.title = `Account Profile (${progress.playerName || 'Player'})`;
    }
    const stageEl = document.getElementById('stage-frame');
    if (stageEl) {
      stageEl.classList.remove('theme-sketch', 'theme-cyber', 'theme-royal', 'theme-midnight');
      stageEl.classList.add(`theme-${progress.activeTheme || 'sketch'}`);
    }
    renderModal();
  } else {
    renderScreen();
  }
}

function shareResultText(text, btn, doneLabel) {
  if (navigator.share) {
    navigator.share({ title: 'ClueGleam', text }).catch(() => {
      navigator.clipboard?.writeText(text).catch(() => {});
    });
  } else {
    navigator.clipboard?.writeText(text).catch(() => {});
  }
  btn.textContent = doneLabel;
}

function proceedAfterVictory(nextAction) {
  const lvl = state.activeLevel;
  if (shouldShowInterstitial(progress, lvl?.levelInChapter)) {
    runNativeInterstitialIfReady().then((shownNative) => {
      if (shownNative) {
        nextAction();
        return;
      }
      state.modal = { type: 'interstitial', nextAction };
      renderModal();
    });
    return;
  }
  nextAction();
}

function renderModal() {
  let root = document.getElementById('modal-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'modal-root';
    appEl.appendChild(root);
  }
  if (!state.modal) {
    root.innerHTML = '';
    return;
  }

  const m = state.modal;

  if (m.type === 'victory') {
    const {
      lvl,
      iqGain,
      coinsGain,
      streakBonus = 0,
      bossBonus = 0,
      isBossStage = false,
      winStreak = 0,
      stars,
      solveSeconds = null,
      doubled,
      unlockedNextChapter
    } = m;
    const diffMeta = getLevelDiffMeta(lvl);
    const isSpeedClear = typeof solveSeconds === 'number' && solveSeconds <= 8 && stars === 3;
    const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    const starsHtml = [1, 2, 3]
      .map(
        (n) =>
          `<span class="victory-star-pop delay-${n}" style="color:${n <= stars ? '#f59e0b' : '#cbd5e1'};">${
            n <= stars ? '★' : '☆'
          }</span>`
      )
      .join('');
    const rankInfo = getRankProgressInfo(progress.iq);
    const nextRef =
      !lvl.isDaily && !lvl.isInfinity
        ? getNextLevelRef(lvl.chapterId, lvl.levelInChapter)
        : null;
    const nextBossLvl =
      !lvl.isDaily && !lvl.isInfinity && !lvl.isDemo
        ? Math.min(LEVELS_PER_CHAPTER, Math.ceil((lvl.levelInChapter + 1) / 50) * 50)
        : null;
    const distToBoss = nextBossLvl ? nextBossLvl - lvl.levelInChapter : 0;
    const bossTeaserHtml =
      nextBossLvl && distToBoss > 0 && !isBossStage
        ? `<div class="next-boss-teaser">${
            distToBoss === 1
              ? `🔥 NEXT STAGE: <b>👑 Ch${lvl.chapterId} Boss #${nextBossLvl}</b>!`
              : `👑 Next Boss Stage: Ch${lvl.chapterId} • #${nextBossLvl} (${distToBoss} away)`
          }</div>`
        : '';

    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div style="display:flex; justify-content:center; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
            <span class="badge">${isBossStage ? '👑 BOSS DEFEATED!' : '🎉 CLUE SOLVED!'}</span>
            <span class="diff-pill ${diffMeta.cls}">${diffMeta.ico} ${diffMeta.label}</span>
          </div>
          ${
            bossBonus > 0
              ? `<div class="boss-stage-pill" style="margin:0 auto 6px;">${svgBossCrown(15)} BOSS CLEAR BONUS +${bossBonus} 🪙</div>`
              : ''
          }
          <div class="home-stage-pill" style="padding:3px 12px 3px 4px; margin-bottom:6px; font-size:0.78rem;">
            ${renderAvatarHtml(progress.playerAvatar, 22)}
            <span>Great job, ${escapeHtml(progress.playerName || 'Player')}!</span>
          </div>
          ${
            unlockedNextChapter
              ? `<div class="badge" style="background:#bbf7d0; margin-bottom:8px;">🎊 CHAPTER ${lvl.chapterId} COMPLETE! Chapter ${unlockedNextChapter} Unlocked!</div>`
              : ''
          }
          <h2 style="margin:4px 0;">${lvl.title}</h2>
          <div class="victory-star-halo">
            <div class="victory-sunburst"></div>
            <div class="star-row" style="position:relative; z-index:2;">${starsHtml}</div>
          </div>
          ${stars === 3 ? '<div class="perfect-clear-pill">✨ PERFECT 3★ CLEAR!</div>' : ''}
          <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:6px 0;">
            <span class="coin-pill">+${coinsGain} 🪙</span>
            ${iqGain > 0 ? `<span class="iq-pill">+${iqGain} IQ • ${progress.iq}</span>` : ''}
            ${typeof solveSeconds === 'number' ? `<span class="badge" style="background:#e0f2fe; color:#075985;">⏱ ${solveSeconds}s</span>` : ''}
            ${isSpeedClear ? `<span class="badge" style="background:#dcfce7; color:#166534;">⚡ SPEED CLEAR!</span>` : ''}
            ${
              streakBonus > 0
                ? `<span class="streak-pill">🔥 ${winStreak}x Streak +${streakBonus} 🪙</span>`
                : ''
            }
          </div>
          <div class="rank-progress-box" style="margin:6px 0;">
            <div style="display:flex; justify-content:space-between; font-size:0.74rem; font-weight:900;">
              <span>🧠 ${rankInfo.rank}</span>
              <span>${rankInfo.nextRank ? `${progress.iq} / ${rankInfo.nextIq} → ${rankInfo.nextRank}` : 'MAX RANK ✓'}</span>
            </div>
            <div class="progress-wrap" style="margin-top:4px; height:8px;">
              <div class="progress-fill" style="width:${rankInfo.pct}%"></div>
            </div>
          </div>
          ${bossTeaserHtml}
          <p style="color:var(--muted); font-weight:700; line-height:1.45; margin:6px 0;">${lvl.winLine}</p>
          <div class="modal-actions">
            ${
              !doubled
                ? `<button id="btn-double-coins" class="btn btn-gold">🎬 Watch Ad for 2x Coins (+${coinsGain} 🪙)</button>`
                : `<button class="btn" disabled>✓ 2x Coins Claimed!</button>`
            }
            ${
              lvl.isDaily
                ? `<button id="btn-share-daily" class="btn btn-blue">📤 Share Daily IQ Card</button>`
                : lvl.isInfinity
                  ? `<button id="btn-next-inf" class="btn btn-primary">Next: Stage ${lvl.stageNum + 1} →</button>`
                  : nextRef
                    ? `<button id="btn-next" class="btn btn-primary">Next: Ch${nextRef.chapterId} • Lvl ${nextRef.levelInChapter} →</button>`
                    : `<button id="btn-go-inf" class="btn btn-gold">♾️ Enter Infinity Mode!</button>`
            }
            <button id="btn-challenge-friend" class="btn btn-sm">📤 Challenge a Friend</button>
            <div style="display:flex; gap:8px;">
              <button id="btn-replay" class="btn btn-sm" style="flex:1;">Replay</button>
              <button id="btn-menu" class="btn btn-sm" style="flex:1;">Home</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const dblBtn = document.getElementById('btn-double-coins');
    if (dblBtn) {
      dblBtn.onclick = () => {
        requestRewardedAd(
          () => {
            progress.coins += coinsGain;
            saveProgress(progress);
            soundEngine.playCoin();
            m.coinsGain *= 2;
            m.doubled = true;
            state.modal = m;
            renderModal();
          },
          (onReward, label) => {
            state.modal = { type: 'ad', onReward, label, returnTo: m };
            renderModal();
          },
          `Double Your Coins (+${coinsGain} 🪙)`
        );
      };
    }

    const chalBtn = document.getElementById('btn-challenge-friend');
    if (chalBtn) {
      chalBtn.onclick = () => {
        const text = `🔍 I just cracked "${lvl.title}" (${starStr}) on ClueGleam!\n🧠 My IQ: ${
          progress.iq
        } (${getBrainRank(progress.iq)}) — Can you beat this twist?`;
        shareResultText(text, chalBtn, 'Challenge Shared / Copied ✓');
      };
    }

    const shareBtn = document.getElementById('btn-share-daily');
    if (shareBtn) {
      shareBtn.onclick = () => {
        const text = `🔍 ClueGleam Daily IQ (${lvl.dateKey})\n${starStr} • 🧠 IQ: ${
          progress.iq
        } (${getBrainRank(progress.iq)})\nStreak: ${progress.dailyStreak}🔥`;
        shareResultText(text, shareBtn, 'Shared / Copied ✓');
      };
    }

    const nextBtn = document.getElementById('btn-next');
    if (nextBtn && nextRef) {
      nextBtn.onclick = () =>
        proceedAfterVictory(() => {
          state.modal = null;
          startCampaignLevel(nextRef.chapterId, nextRef.levelInChapter);
        });
    }
    const nextInfBtn = document.getElementById('btn-next-inf');
    if (nextInfBtn) {
      nextInfBtn.onclick = () =>
        proceedAfterVictory(() => {
          state.modal = null;
          state.activeLevel = getInfinityLevel(lvl.stageNum + 1);
          renderScreen();
        });
    }
    const goInfBtn = document.getElementById('btn-go-inf');
    if (goInfBtn) {
      goInfBtn.onclick = () => {
        state.modal = null;
        startInfinity();
      };
    }
    document.getElementById('btn-replay').onclick = () => {
      state.modal = null;
      renderScreen();
    };
    document.getElementById('btn-menu').onclick = () => {
      state.modal = null;
      state.screen = 'home';
      renderScreen();
    };
  } else if (m.type === 'interstitial') {
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">✨ ClueGleam Sponsor Break</div>
          <h2 style="margin:10px 0 6px;">Quick Sponsored Intermission</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.9rem;">
            Grabbing your next puzzle! Activate <b>VIP No-Ads</b> in the Store anytime for nonstop uninterrupted play.
          </p>
          <div class="modal-actions">
            <button id="int-continue" class="btn btn-primary">Continue to Next Level →</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('int-continue').onclick = () => {
      state.modal = null;
      m.nextAction();
    };
  } else if (m.type === 'luckyWheel') {
    root.innerHTML = renderLuckyWheelModalHtml(progress, state.spinState);

    const runSpin = (isFree) => {
      if (state.spinState.spinning) return;
      const prizeIdx = Math.floor(Math.random() * WHEEL_PRIZES.length);
      const prize = WHEEL_PRIZES[prizeIdx];
      const sliceAngle = 360 - (prizeIdx * 60 + 30);
      const spins = 1440 + sliceAngle - (state.spinState.angle % 360);

      state.spinState.spinning = true;
      state.spinState.angle += spins;
      state.spinState.lastMsg = 'Spinning... Good luck!';

      const disc = document.getElementById('lucky-disc');
      const resEl = document.getElementById('wheel-result');
      const centerBtn = document.getElementById('wheel-center-spin');
      const freeB = document.getElementById('btn-spin-free');
      const adB = document.getElementById('btn-spin-ad');
      const closeB = document.getElementById('close-modal');
      if (resEl) resEl.textContent = state.spinState.lastMsg;
      if (centerBtn) centerBtn.disabled = true;
      if (freeB) freeB.disabled = true;
      if (adB) adB.disabled = true;
      if (closeB) closeB.disabled = true;

      if (disc) {
        requestAnimationFrame(() => {
          disc.style.transform = `rotate(${state.spinState.angle}deg)`;
        });
      }

      setTimeout(() => {
        if (isFree) progress.lastSpinDate = getTodayDateKey();
        progress.coins += prize.coins;
        progress.hintsBalance += prize.hints;
        progress.totalSpins = (progress.totalSpins || 0) + 1;
        saveProgress(progress);

        const achs = checkNewAchievements(progress);
        achs.forEach((a) => showAchievementBanner(a));

        soundEngine.playVictory();
        launchConfetti();
        state.spinState.spinning = false;
        state.spinState.lastMsg = `🎉 You won ${prize.label}!`;
        if (state.modal?.type === 'luckyWheel') renderModal();
      }, 2650);
    };

    const triggerAdSpin = () => {
      requestRewardedAd(
        () => {
          state.modal = { type: 'luckyWheel' };
          runSpin(false);
        },
        (onReward, label) => {
          state.modal = { type: 'ad', onReward, label, returnTo: { type: 'luckyWheel' } };
          renderModal();
        },
        'Bonus Lucky Spin'
      );
    };

    const centerSpinBtn = document.getElementById('wheel-center-spin');
    if (centerSpinBtn) {
      centerSpinBtn.onclick = () => {
        const freeAvailable = progress.lastSpinDate !== getTodayDateKey();
        if (freeAvailable) runSpin(true);
        else triggerAdSpin();
      };
    }

    const freeBtn = document.getElementById('btn-spin-free');
    if (freeBtn) freeBtn.onclick = () => runSpin(true);

    const adSpinBtn = document.getElementById('btn-spin-ad');
    if (adSpinBtn) adSpinBtn.onclick = triggerAdSpin;

    document.getElementById('close-modal').onclick = () => {
      if (state.spinState.spinning) return;
      state.modal = null;
      syncActiveUiAfterModal();
    };
  } else if (m.type === 'trophies') {
    const newlyUnlocked = checkNewAchievements(progress);
    if (newlyUnlocked.length > 0) {
      saveProgress(progress);
      newlyUnlocked.forEach((a) => showAchievementBanner(a));
    }
    root.innerHTML = renderTrophiesModalHtml(progress);
    const lbOpenBtn = document.getElementById('trophies-open-leaderboard');
    if (lbOpenBtn) {
      lbOpenBtn.onclick = () => {
        soundEngine.playTap();
        state.modal = { type: 'leaderboard', loading: true, entries: [], errorMsg: '' };
        renderModal();
      };
    }
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      syncActiveUiAfterModal();
    };
  } else if (m.type === 'dailyRewards') {
    root.innerHTML = renderDailyRewardsModalHtml(progress);
    const claimBtn = document.getElementById('claim-daily-btn');
    if (claimBtn) {
      claimBtn.onclick = () => {
        const reward = claimDailyReward(progress, getTodayDateKey());
        if (reward) {
          checkNewAchievements(progress).forEach((a) => showAchievementBanner(a));
          soundEngine.playVictory();
          launchConfetti();
          renderModal();
        }
      };
    }
    document.getElementById('open-daily-iq-from-rew').onclick = () => {
      state.modal = null;
      state.activeLevel = buildDailyPuzzle(getTodayDateKey(), state.manifest?.bonusDailyBank || []);
      state.screen = 'play';
      renderScreen();
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      syncActiveUiAfterModal();
    };
  } else if (m.type === 'hintVault') {
    root.innerHTML = renderHintVaultModalHtml(progress);
    document.getElementById('hv-watch-ad').onclick = () => {
      requestRewardedAd(
        () => {
          progress.hintsBalance += 3;
          saveProgress(progress);
          soundEngine.playPop();
          state.modal = { type: 'hintVault' };
          syncActiveUiAfterModal();
        },
        (onReward, label) => {
          state.modal = { type: 'ad', onReward, label, returnTo: { type: 'hintVault' } };
          renderModal();
        },
        'Unlock +3 Free Hints'
      );
    };
    const buyCoinBtn = document.getElementById('hv-buy-coins');
    if (buyCoinBtn) {
      buyCoinBtn.onclick = () => {
        if (progress.coins < 100) {
          soundEngine.playBuzz();
          return;
        }
        progress.coins -= 100;
        progress.hintsBalance += 3;
        saveProgress(progress);
        soundEngine.playPop();
        syncActiveUiAfterModal();
      };
    }
    document.getElementById('hv-daily-reward').onclick = () => {
      state.modal = { type: 'dailyRewards' };
      renderModal();
    };
    document.getElementById('hv-open-store').onclick = () => {
      state.modal = { type: 'shop', feedbackMsg: '' };
      renderModal();
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      syncActiveUiAfterModal();
    };
  } else if (m.type === 'quickHelp') {
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">❓ Quick Tips</div>
          <h2 style="margin:10px 0 6px;">How to Solve Puzzles</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.9rem; line-height:1.5; text-align:left;">
            • <b>Tap everything:</b> Buttons, doors, suspects, switches.<br/>
            • <b>Drag &amp; move:</b> Hats, paintings, flags, tools, even words!<br/>
            • <b>Wipe &amp; scan:</b> Rub cloths over dust or drag UV torches.<br/>
            • <b>Earn ★★★:</b> Solve without mistakes or Hints!
          </p>
          <div class="modal-actions">
            <button id="open-video-guide" class="btn btn-gold">🎬 Watch Video Tutorial</button>
            <button id="close-modal" class="btn btn-primary">Got It!</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('open-video-guide').onclick = () => {
      state.modal = null;
      state.screen = 'howtoplay';
      renderScreen();
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'leaderboard') {
    const myRankInfo = getRankProgressInfo(progress.iq);
    const myTotalSolved = getTotalSolved();
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:460px; max-height:90dvh; overflow-y:auto;">
          <div class="badge">${gameIcon('globe', 15)} Global Sleuth Rankings</div>
          <h2 style="margin:10px 0 4px;">World IQ Leaderboard</h2>
          <div style="font-size:0.78rem; font-weight:800; color:var(--muted); margin-bottom:10px; display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:center;">
            Your Stats: <b>${gameIcon('brain', 14)} ${progress.iq} IQ</b> • <b>${gameIcon('trophy', 14)} ${myTotalSolved} Solved</b> (${escapeHtml(myRankInfo.rank)})
          </div>
          ${
            m.loading
              ? `<div style="padding:26px 12px; font-weight:800; color:var(--muted);">Loading top Firebase players...</div>`
              : m.errorMsg
                ? `<div style="padding:14px; border-radius:14px; background:#fef2f2; border:2px solid #dc2626; color:#991b1b; font-weight:800; font-size:0.82rem; margin-bottom:10px;">${escapeHtml(m.errorMsg)}</div>`
                : m.entries.length === 0
                  ? `<div style="padding:20px 12px; border-radius:14px; background:#f8fafc; border:2px dashed #94a3b8; font-weight:800; color:#475569; font-size:0.84rem; margin-bottom:10px;">
                       You are the pioneer! Tap <b>Sync &amp; Refresh</b> below to claim <b>#1</b> on Firebase!
                     </div>`
                  : `<div style="display:flex; flex-direction:column; gap:7px; max-height:290px; overflow-y:auto; text-align:left; margin-bottom:10px;">
                       ${m.entries
                         .map((row, idx) => {
                           const isMe = m.currentUid && row.uid === m.currentUid;
                           const medal =
                             idx === 0
                               ? gameIcon('medal1', 24)
                               : idx === 1
                                 ? gameIcon('medal2', 24)
                                 : idx === 2
                                   ? gameIcon('medal3', 24)
                                   : `#${idx + 1}`;
                           return `
                             <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 10px; border:2.5px solid #1e293b; border-radius:14px; background:${
                               isMe ? '#fef08a' : idx < 3 ? '#f0fdf4' : '#f8fafc'
                             }; color:#1e293b;">
                               <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                                 <span style="min-width:26px; font-weight:900; font-size:0.95rem; text-align:center; display:inline-flex; justify-content:center;">${medal}</span>
                                 ${renderAvatarHtml(row.avatarPreset, 28)}
                                 <div style="min-width:0;">
                                   <div style="font-weight:900; font-size:0.86rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                                     ${escapeHtml(row.displayName)}${isMe ? ' (YOU)' : ''}
                                   </div>
                                   <div style="font-size:0.7rem; font-weight:800; color:#64748b; display:inline-flex; align-items:center; gap:4px;">
                                     ${escapeHtml(row.rankTitle)} • ${gameIcon('trophy', 12)} ${row.totalSolved}
                                   </div>
                                 </div>
                               </div>
                               <span class="badge" style="background:#dbeafe; color:#1e3a8a; flex-shrink:0;">${gameIcon('brain', 13)} ${row.iq}</span>
                             </div>
                           `;
                         })
                         .join('')}
                     </div>`
          }
          <div class="modal-actions" style="display:flex; gap:8px;">
            <button id="lb-refresh-btn" class="btn btn-blue" style="flex:1;" ${m.loading ? 'disabled' : ''}>🔄 Sync &amp; Refresh</button>
            <button id="close-modal" class="btn btn-primary" style="flex:1;">Back</button>
          </div>
        </div>
      </div>
    `;

    const loadLb = async () => {
      await syncProgressWithFirebase(progress, { rankTitle: myRankInfo.rank, mergeRemote: false });
      const res = await fetchGlobalLeaderboard(25);
      if (state.modal?.type !== 'leaderboard') return;
      state.modal.loading = false;
      if (res.ok) {
        state.modal.entries = res.entries;
        state.modal.currentUid = res.currentUid;
        state.modal.errorMsg = '';
      } else {
        state.modal.entries = [];
        state.modal.errorMsg = res.error || 'Unable to load rankings.';
      }
      renderModal();
    };

    if (m.loading && !m.fetching) {
      m.fetching = true;
      loadLb();
    }

    document.getElementById('lb-refresh-btn').onclick = () => {
      soundEngine.playTap();
      m.loading = true;
      m.fetching = false;
      renderModal();
    };
    document.getElementById('close-modal').onclick = () => {
      soundEngine.playTap();
      state.modal = null;
      syncActiveUiAfterModal();
    };
  } else if (m.type === 'updates') {
    const notes = state.manifest?.releaseNotes || [
      '2,000 Progressive Campaign Levels (4 × 500)',
      'Endless Infinity Mode, Lucky Spin & Daily IQ',
      '7-Day Daily Rewards, Hint Vault, Trophies & Themes'
    ];
    const bonusCount = state.manifest?.bonusDailyBank?.length || 0;
    const remoteApkVer = state.manifest?.apkVersion || APP_VERSION;
    const hasAppUpdate = ALLOW_IN_APP_APK_UPDATE && isNewerVersion(remoteApkVer, APP_VERSION);
    const updateUrl = state.manifest?.apkDownloadUrl || './download.html';
    const directApkUrl = ALLOW_IN_APP_APK_UPDATE
      ? state.manifest?.directApkUrl ||
        `https://santosh823358.github.io/ClueGleam/downloads/ClueGleam-v${encodeURIComponent(remoteApkVer)}.apk`
      : '';

    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">${hasAppUpdate ? '🎉 New Update Ready!' : '🚀 Live OTA Updates'}</div>
          <h2 style="margin:10px 0 4px;">ClueGleam v${hasAppUpdate ? remoteApkVer : APP_VERSION}</h2>
          <div style="font-size:0.78rem; font-weight:800; color:${hasAppUpdate ? '#d97706' : '#16a34a'}; margin-bottom:6px;">
            Installed: v${APP_VERSION}${ALLOW_IN_APP_APK_UPDATE ? ` • Live Server: v${escapeHtml(remoteApkVer)}` : ''} • ${bonusCount} Live Riddles
          </div>
          <div style="font-size:0.74rem; font-weight:800; color:var(--muted); margin-bottom:8px;">
            ${
              m.otaStatusMsg
                ? escapeHtml(m.otaStatusMsg)
                : hasAppUpdate
                  ? '🟢 New APK update found! Download directly below.'
                  : state.manifestSource === 'live-ota'
                    ? `🟢 Live OTA Connected • Up to Date (v${APP_VERSION})`
                    : `📦 Offline Bundle (v${APP_VERSION})`
            }
          </div>
          <ul style="text-align:left; color:var(--muted); font-weight:700; font-size:0.86rem; padding-left:20px; line-height:1.5;">
            ${notes.map((n) => `<li>${n}</li>`).join('')}
          </ul>
          <p style="font-size:0.82rem; color:#0284c7; font-weight:800;">
            ${
              !ALLOW_IN_APP_APK_UPDATE
                ? 'New daily puzzles sync automatically over-the-air, and app updates arrive seamlessly via Google Play!'
                : hasAppUpdate
                  ? 'Tap Download &amp; Update APK below — your unlocked levels, IQ, coins &amp; profile stay 100% saved!'
                  : 'New daily riddles sync automatically over-the-air. You can also check or re-download the APK anytime below!'
            }
          </p>
          <div class="modal-actions">
            ${
              !ALLOW_IN_APP_APK_UPDATE
                ? ''
                : hasAppUpdate
                  ? `<a id="btn-ota-download-apk" href="${escapeHtml(directApkUrl)}" download="ClueGleam-v${escapeHtml(remoteApkVer)}.apk" target="_blank" rel="noopener" class="btn btn-primary" style="text-decoration:none;">⬇ Download &amp; Update APK v${remoteApkVer}</a>
                     <a id="btn-ota-download-page" href="${escapeHtml(updateUrl)}" target="_blank" rel="noopener" class="btn" style="text-decoration:none;">🌐 Open Download Page</a>`
                  : `<a id="btn-ota-download-apk" href="${escapeHtml(directApkUrl)}" download="ClueGleam-v${escapeHtml(remoteApkVer)}.apk" target="_blank" rel="noopener" class="btn" style="text-decoration:none;">⬇ Download APK (v${remoteApkVer})</a>`
            }
            <button id="btn-check-ota" class="btn btn-blue">🔄 Check for Live Updates</button>
            <button id="close-modal" class="btn ${hasAppUpdate ? '' : 'btn-primary'}">Close</button>
          </div>
        </div>
      </div>
    `;
    const otaDlBtn = document.getElementById('btn-ota-download-apk');
    if (otaDlBtn && isNativeApp) {
      otaDlBtn.onclick = (e) => {
        e.preventDefault();
        soundEngine.playPop();
        window.open(directApkUrl, '_system');
      };
    }
    const otaPageBtn = document.getElementById('btn-ota-download-page');
    if (otaPageBtn && isNativeApp) {
      otaPageBtn.onclick = (e) => {
        e.preventDefault();
        soundEngine.playTap();
        window.open(updateUrl, '_system');
      };
    }
    document.getElementById('btn-check-ota').onclick = async () => {
      const btn = document.getElementById('btn-check-ota');
      btn.textContent = 'Checking...';
      btn.disabled = true;
      const res = await fetchContentManifest(true);
      if (res.manifest) {
        state.manifest = res.manifest;
        state.manifestSource = res.source;
      }
      const checkedVer = res.manifest?.apkVersion || APP_VERSION;
      const updateNow = ALLOW_IN_APP_APK_UPDATE && isNewerVersion(checkedVer, APP_VERSION);
      m.otaStatusMsg = !res.liveCheckedOk
        ? '⚠️ Could not reach update server — check internet & tap Check again.'
        : updateNow
          ? `🎉 Update v${checkedVer} found! Tap Download & Update APK below.`
          : !ALLOW_IN_APP_APK_UPDATE
            ? `✅ Live riddles synced (${res.manifest?.bonusDailyBank?.length || 0} active)! App v${APP_VERSION} is current.`
            : `✅ Checked Live Server: v${checkedVer} is the latest version!`;
      soundEngine.playPop();
      renderModal();
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'shareApk') {
    const shareUrl = isNativeApp
      ? 'https://santosh823358.github.io/ClueGleam/'
      : state.manifest?.apkDownloadUrl || 'https://santosh823358.github.io/ClueGleam/download.html';
    const apkDirectUrl = !isNativeApp && ALLOW_IN_APP_APK_UPDATE
      ? state.manifest?.directApkUrl || `https://santosh823358.github.io/ClueGleam/downloads/ClueGleam-v${APP_VERSION}.apk`
      : '';
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">${isNativeApp ? '📲 Share ClueGleam' : '📲 Android APK &amp; Share Link'}</div>
          <h2 style="margin:10px 0 4px;">ClueGleam v${APP_VERSION}</h2>
          <p style="font-size:0.84rem; color:var(--muted); font-weight:700; line-height:1.45; margin:4px 0 10px;">
            ${isNativeApp ? 'Invite friends to challenge their IQ and play ClueGleam!' : 'Share this game with friends or download the latest signed Android APK!'}
          </p>
          <div style="background:var(--surface-alt); border:2.5px solid var(--border-ink); border-radius:14px; padding:8px 10px; font-size:0.74rem; font-weight:800; color:#0284c7; word-break:break-all; margin-bottom:10px;">
            ${escapeHtml(shareUrl)}
          </div>
          <div class="modal-actions">
            <button id="btn-share-apk-link" class="btn btn-blue">📤 Share Link with Friends</button>
            <button id="btn-copy-apk-link" class="btn">${m.copied ? '✓ Link Copied!' : '📋 Copy Game Link'}</button>
            ${
              !isNativeApp
                ? `<a href="${escapeHtml(apkDirectUrl)}" target="_blank" rel="noopener" class="btn btn-primary" style="text-decoration:none;">⬇ Download Latest APK</a>`
                : ''
            }
            <button id="close-modal" class="btn">← Back to Settings</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('btn-share-apk-link').onclick = () => {
      soundEngine.playPop();
      shareResultText(
        `Play ClueGleam — 2,000+ Tricky Brain Puzzles & 1v1 Duel! Play here: ${shareUrl}`,
        document.getElementById('btn-share-apk-link'),
        '✓ Ready to Share!'
      );
    };
    document.getElementById('btn-copy-apk-link').onclick = () => {
      soundEngine.playPop();
      navigator.clipboard?.writeText(shareUrl).catch(() => {});
      state.modal.copied = true;
      renderModal();
    };
    document.getElementById('close-modal').onclick = () => {
      soundEngine.playTap();
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'privacy') {
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:460px; text-align:left;">
          <div class="badge">📄 Privacy &amp; Security</div>
          <h2 style="margin:10px 0 6px;">ClueGleam Privacy Policy</h2>
          <div style="font-size:0.84rem; color:var(--muted); font-weight:700; line-height:1.5; max-height:290px; overflow-y:auto;">
            <p><b>1. Local Save Integrity:</b> Game progress, IQ, coins, and unlocked themes are stored locally on your device so you can play offline anytime.</p>
            <p><b>2. Firebase Cloud &amp; Analytics:</b> Uses Google Firebase (Authentication, Cloud Firestore, Analytics) for optional cross-device save sync, the public Global IQ Leaderboard (display name &amp; IQ), and gameplay quality stats.</p>
            <p><b>3. Advertising (Google AdMob):</b> Optional Rewarded &amp; Interstitial ads use Google AdMob in line with Google Privacy Policy.</p>
            <p><b>4. Free Virtual Items:</b> In-game VIP No-Ads, coins, hints, and themes unlock using free in-game rewards. Zero payment card data is collected.</p>
            <p><b>5. Account &amp; Data Deletion:</b> You can permanently delete your Firebase cloud account &amp; leaderboard data anytime from <b>Settings → Firebase Cloud Sync &amp; Backup</b> or by emailing <a href="mailto:gsantoshkumar862@gmail.com">gsantoshkumar862@gmail.com</a>.</p>
            <p><b>6. Developer &amp; Publisher:</b> Created by <b>Santosh Kumar Gupta</b>.</p>
          </div>
          <div class="modal-actions">
            <a href="./privacy.html" target="_blank" rel="noopener" class="btn btn-sm" style="text-decoration:none;">🌐 Full Policy &amp; Deletion Page</a>
            <button id="close-modal" class="btn btn-primary">Back</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('close-modal').onclick = () => {
      state.modal = m.returnTo ? { type: m.returnTo } : null;
      renderModal();
    };
  } else if (m.type === 'ad') {
    const waitSec = Math.max(2, Number(m.waitSeconds) || 2);
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">🎁 Sponsored Bonus</div>
          <h2 style="margin:10px 0 6px;">${m.label || 'Unlock Reward'}</h2>
          <p id="ad-status-txt" style="color:var(--muted); font-weight:800; font-size:0.88rem; margin:4px 0 10px;">
            Unlocking reward in ${waitSec}s...
          </p>
          <div class="progress-wrap" style="height:12px; margin-bottom:12px;">
            <div id="ad-bar-fill" class="progress-fill" style="width:12%; transition:width ${waitSec}s linear;"></div>
          </div>
          <div class="modal-actions">
            <button id="btn-sim-ad" class="btn btn-gold" disabled>⏳ Preparing Reward...</button>
            <button id="btn-cancel-ad" class="btn">Cancel</button>
          </div>
        </div>
      </div>
    `;
    requestAnimationFrame(() => {
      const bar = document.getElementById('ad-bar-fill');
      if (bar) bar.style.width = '100%';
    });
    const timerId = setTimeout(() => {
      const claimBtn = document.getElementById('btn-sim-ad');
      const statusTxt = document.getElementById('ad-status-txt');
      if (statusTxt) statusTxt.textContent = 'Bonus unlocked! Tap below to claim.';
      if (claimBtn) {
        claimBtn.disabled = false;
        claimBtn.textContent = '🎁 Claim Reward Now!';
      }
    }, waitSec * 1000);
    document.getElementById('btn-sim-ad').onclick = () => {
      clearTimeout(timerId);
      state.modal = null;
      m.onReward();
    };
    document.getElementById('btn-cancel-ad').onclick = () => {
      clearTimeout(timerId);
      state.modal = m.returnTo || null;
      renderModal();
    };
  } else if (m.type === 'shop') {
    root.innerHTML = renderStoreModalHtml(progress, m.feedbackMsg || '');
    document.getElementById('buy-noads').onclick = () => {
      progress.adsRemoved = true;
      saveProgress(progress);
      soundEngine.playVictory();
      launchConfetti();
      m.feedbackMsg = '✓ VIP No-Ads Activated! Forced breaks removed.';
      syncActiveUiAfterModal();
    };
    document.getElementById('buy-starter').onclick = () => {
      progress.hintsBalance += 15;
      progress.coins += 500;
      saveProgress(progress);
      soundEngine.playVictory();
      launchConfetti();
      m.feedbackMsg = '⚡ Added +15 🔑 Hints & +500 🪙 Coins!';
      syncActiveUiAfterModal();
    };
    document.getElementById('buy-hints-coins').onclick = () => {
      if (progress.coins < 100) {
        soundEngine.playBuzz();
        m.feedbackMsg = `Need ${100 - progress.coins} more 🪙 Coins for +3 Hints!`;
        renderModal();
        return;
      }
      progress.coins -= 100;
      progress.hintsBalance += 3;
      saveProgress(progress);
      soundEngine.playPop();
      m.feedbackMsg = '✓ Traded 100 🪙 Coins for +3 🔑 Hints!';
      syncActiveUiAfterModal();
    };
    root.querySelectorAll('.theme-buy-btn').forEach((btn) => {
      btn.onclick = () => {
        const th = BOARD_THEMES.find((x) => x.id === btn.dataset.th);
        if (!th) return;
        if (progress.ownedThemes.includes(th.id)) {
          progress.activeTheme = th.id;
          saveProgress(progress);
          soundEngine.playTap();
          m.feedbackMsg = `🎨 Equipped "${th.name}" board theme!`;
          syncActiveUiAfterModal();
        } else if (progress.coins >= th.cost) {
          progress.coins -= th.cost;
          progress.ownedThemes.push(th.id);
          progress.activeTheme = th.id;
          saveProgress(progress);
          soundEngine.playPop();
          m.feedbackMsg = `🎨 Unlocked & Equipped "${th.name}"!`;
          syncActiveUiAfterModal();
        } else {
          soundEngine.playBuzz();
          m.feedbackMsg = `Need ${th.cost - progress.coins} more 🪙 Coins to unlock "${th.name}"!`;
          renderModal();
        }
      };
    });
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      syncActiveUiAfterModal();
    };
  } else if (m.type === 'demoVictory') {
    const { lvl, stars } = m;
    const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    const target = getCurrentPlayTarget(progress);
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge" style="margin-bottom:6px;">🧪 DEMO SHOWCASE SOLVED!</div>
          <h2 style="margin:4px 0;">${lvl.title}</h2>
          <div class="victory-star-halo">
            <div class="victory-sunburst"></div>
            <div class="star-row" style="position:relative; z-index:2;">${starStr}</div>
          </div>
          <p style="color:var(--muted); font-weight:700; line-height:1.45; margin:8px 0;">
            ${lvl.winLine}<br/><br/>
            <b>Note:</b> Demo Showcase is practice mode. Play Campaign step-by-step to earn IQ, Coins &amp; unlock Chapters!
          </p>
          <div class="modal-actions">
            <button id="demo-play-campaign" class="btn btn-primary">▶ Continue Campaign (Ch${target.chapterId} • Lvl ${target.levelInChapter})</button>
            <button id="demo-back-lab" class="btn btn-gold">← Back to Demo Lab</button>
            <button id="demo-replay" class="btn btn-sm">Replay Demo</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('demo-play-campaign').onclick = () => {
      state.modal = null;
      startCampaignLevel(target.chapterId, target.levelInChapter);
    };
    document.getElementById('demo-back-lab').onclick = () => {
      state.modal = null;
      state.screen = 'demo';
      renderScreen();
    };
    document.getElementById('demo-replay').onclick = () => {
      state.modal = null;
      renderScreen();
    };
  } else if (m.type === 'settings') {
    const confirmReset = Boolean(m.confirmReset);
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">Settings</div>
          <h2 style="margin:10px 0 6px;">Game Preferences</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.82rem; margin:0 0 8px;">
            💾 Auto-Save Active (Dual Local + Backup Protection)
          </p>
          <div style="margin:8px 0 4px;">
            <div style="font-weight:900; font-size:0.84rem; margin-bottom:6px;">🎨 Display Mode</div>
            <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
              ${UI_MODES.map(
                (mode) => `
                <button class="btn btn-sm set-mode-btn ${
                  progress.uiMode === mode.id ? 'btn-gold' : ''
                }" data-ui-mode="${mode.id}">
                  ${mode.icon} ${mode.label}${progress.uiMode === mode.id ? ' ✓' : ''}
                </button>`
              ).join('')}
            </div>
          </div>
          <div class="modal-actions">
            <button id="set-mute" class="btn">
              ${progress.muted ? '🔇 Sound: Muted' : '🔊 Sound: On'}
            </button>
            ${
              !confirmReset
                ? `<button id="set-reset-ask" class="btn" style="background:#fee2e2; color:#991b1b;">
                    🗑️ Reset Save Progress
                  </button>`
                : `<div style="background:#fef2f2; border:2.5px solid #dc2626; border-radius:14px; padding:10px;">
                    <div style="font-weight:900; color:#991b1b; font-size:0.86rem; margin-bottom:8px;">
                      ⚠️ Erase all solved chapters, coins, hints &amp; IQ?
                    </div>
                    <div style="display:flex; gap:8px;">
                      <button id="set-reset-confirm" class="btn btn-sm" style="flex:1; background:#dc2626; color:#fff;">Yes, Reset</button>
                      <button id="set-reset-cancel" class="btn btn-sm" style="flex:1;">Cancel</button>
                    </div>
                  </div>`
            }
            <button id="set-about" class="btn">
              ℹ️ About &amp; Creator Credits
            </button>
            <button id="set-privacy" class="btn">
              📄 Privacy &amp; Security Policy
            </button>
            <button id="close-modal" class="btn">Close</button>
          </div>
        </div>
      </div>
    `;
    root.querySelectorAll('.set-mode-btn').forEach((btn) => {
      btn.onclick = () => {
        soundEngine.playTap();
        setUiMode(btn.dataset.uiMode);
        renderModal();
      };
    });
    document.getElementById('set-mute').onclick = () => {
      progress.muted = !progress.muted;
      soundEngine.setMuted(progress.muted);
      saveProgress(progress);
      renderModal();
    };
    const askReset = document.getElementById('set-reset-ask');
    if (askReset) {
      askReset.onclick = () => {
        state.modal = { type: 'settings', confirmReset: true };
        renderModal();
      };
    }
    const confirmBtn = document.getElementById('set-reset-confirm');
    if (confirmBtn) {
      confirmBtn.onclick = () => {
        progress = resetAllProgress();
        soundEngine.setMuted(progress.muted);
        applyUiMode(progress.uiMode);
        state.modal = null;
        state.screen = 'home';
        renderScreen();
      };
    }
    const cancelBtn = document.getElementById('set-reset-cancel');
    if (cancelBtn) {
      cancelBtn.onclick = () => {
        state.modal = { type: 'settings', confirmReset: false };
        renderModal();
      };
    }
    document.getElementById('set-about').onclick = () => {
      state.modal = { type: 'about', returnTo: 'settings' };
      renderModal();
    };
    document.getElementById('set-privacy').onclick = () => {
      state.modal = { type: 'privacy' };
      renderModal();
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderScreen();
    };
  } else if (m.type === 'about') {
    root.innerHTML = renderAboutModalHtml(state.manifest?.version || '1.0.0');
    document.getElementById('about-privacy').onclick = () => {
      state.modal = { type: 'privacy', returnTo: 'about' };
      renderModal();
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = m.returnTo === 'settings' ? { type: 'settings' } : null;
      renderModal();
    };
  } else if (m.type === 'locked') {
    const chNext = Math.max(1, progress.chapterUnlocked[m.chapterId] || 1);
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">🔒 Locked Level</div>
          <h2 style="margin:10px 0 6px;">Ch${m.chapterId} • Level ${m.levelNum} is Locked</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.9rem;">
            Solve Level ${m.levelNum - 1} first! ClueGleam levels unlock step by step as you progress.
          </p>
          <div class="modal-actions">
            <button id="jump-unlocked-lvl" class="btn btn-primary">▶ Play Ch${m.chapterId} • Level ${chNext}</button>
            <button id="close-modal" class="btn">OK</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('jump-unlocked-lvl').onclick = () => {
      state.modal = null;
      startCampaignLevel(m.chapterId, chNext);
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'lockedChapter') {
    const target = getCurrentPlayTarget(progress);
    const prevCh = Math.max(1, m.chapterId - 1);
    const prevSolved = getChapterSolvedCount(prevCh);
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">🔒 Chapter Locked</div>
          <h2 style="margin:10px 0 6px;">Chapter ${m.chapterId} is Locked</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.9rem;">
            Complete all 500 levels of <b>Chapter ${prevCh}</b> first (${prevSolved}/500 solved) to unlock Chapter ${m.chapterId}!
          </p>
          <div class="modal-actions">
            <button id="jump-active-ch" class="btn btn-primary">▶ Continue Ch${target.chapterId} • Lvl ${target.levelInChapter}</button>
            <button id="close-modal" class="btn">OK</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('jump-active-ch').onclick = () => {
      state.modal = null;
      startCampaignLevel(target.chapterId, target.levelInChapter);
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'profile') {
    const draftName = m.draftName ?? progress.playerName ?? 'Player';
    const draftAvatar = sanitizePlayerAvatar(m.draftAvatar ?? progress.playerAvatar);
    const isCustomUpload = !draftAvatar.startsWith('preset:');
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">👤 Player Profile</div>
          <h2 style="margin:8px 0 4px;">Customize Your Profile</h2>

          <div class="profile-preview-row">
            ${renderAvatarHtml(draftAvatar, 68)}
            <div style="display:flex; flex-direction:column; gap:6px; flex:1; align-items:flex-start;">
              <label for="profile-file-input" class="btn btn-blue btn-sm" style="cursor:pointer;">
                📷 Upload Your Photo
              </label>
              <input id="profile-file-input" type="file" accept="image/*" hidden />
              <span style="font-size:0.74rem; color:var(--muted); font-weight:800;">
                ${isCustomUpload ? 'Custom photo selected ✓' : 'Pick a photo from device or choose an avatar below'}
              </span>
            </div>
          </div>

          ${
            m.uploadError
              ? `<div style="font-size:0.78rem; color:#dc2626; font-weight:800; margin-bottom:6px;">${escapeHtml(m.uploadError)}</div>`
              : ''
          }

          <label for="profile-name-field" style="display:block; text-align:left; font-size:0.8rem; font-weight:900; margin:6px 0 4px;">
            Your Name
          </label>
          <input
            id="profile-name-field"
            class="profile-name-input"
            type="text"
            maxlength="22"
            placeholder="Enter your name"
            value="${escapeHtml(draftName)}"
          />

          <div style="text-align:left; font-size:0.8rem; font-weight:900; margin:12px 0 2px;">
            Ready-Made ClueGleam Avatars
          </div>
          <div class="avatar-picker-grid">
            ${PRESET_AVATARS.map(
              (av) => `
              <button
                type="button"
                class="avatar-pick-btn ${draftAvatar === av.id ? 'selected' : ''}"
                data-av="${av.id}"
              >
                ${renderAvatarHtml(av.id, 46)}
                <span>${av.label}</span>
              </button>`
            ).join('')}
          </div>

          <div class="modal-actions" style="margin-top:14px;">
            <button id="profile-save-btn" class="btn btn-primary">✓ Save Profile</button>
            <button id="close-modal" class="btn">Cancel</button>
          </div>
        </div>
      </div>
    `;

    const nameInput = document.getElementById('profile-name-field');
    nameInput.oninput = () => {
      m.draftName = nameInput.value;
    };

    document.getElementById('profile-file-input').onchange = async (ev) => {
      const file = ev.target.files?.[0];
      if (!file) return;
      m.draftName = nameInput.value;
      try {
        const compressedDataUrl = await resizeImageFileToAvatarDataUrl(file);
        soundEngine.playPop();
        m.draftAvatar = compressedDataUrl;
        m.uploadError = '';
        renderModal();
      } catch (err) {
        soundEngine.playBuzz();
        m.uploadError = err?.message || 'Could not load image.';
        renderModal();
      }
    };

    root.querySelectorAll('.avatar-pick-btn').forEach((btn) => {
      btn.onclick = () => {
        soundEngine.playTap();
        m.draftName = nameInput.value;
        m.draftAvatar = btn.dataset.av;
        m.uploadError = '';
        renderModal();
      };
    });

    const saveAndClose = () => {
      progress.playerName = sanitizePlayerName(nameInput.value);
      progress.playerAvatar = sanitizePlayerAvatar(m.draftAvatar);
      saveProgress(progress);
      soundEngine.playPop();
      state.modal = null;
      if (state.screen === 'play') {
        syncActiveUiAfterModal();
      } else {
        renderScreen();
      }
    };

    document.getElementById('profile-save-btn').onclick = saveAndClose;
    nameInput.onkeydown = (e) => {
      if (e.key === 'Enter') saveAndClose();
    };
    document.getElementById('close-modal').onclick = () => {
      soundEngine.playTap();
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'backup') {
    const backupCode = exportSignedSaveCode(progress);
    const fbSummary = getFirebaseAuthSummary();
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:460px; max-height:92dvh; overflow-y:auto; text-align:left;">
          <div class="badge">☁️ Firebase Cloud &amp; Save Backup</div>
          <h2 style="margin:10px 0 4px;">Cloud Sync &amp; Progress Vault</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.82rem; margin:0 0 10px;">
            Your progress automatically syncs to Firebase Cloud (${escapeHtml(fbSummary.providerLabel)}) and can also be exported with a signed code.
          </p>

          <div style="background:#f0fdf4; border:2.5px solid #16a34a; border-radius:16px; padding:10px 12px; margin-bottom:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
              <div style="font-size:0.78rem; font-weight:900; color:#166534;">
                ${fbSummary.connected ? `🟢 ${escapeHtml(fbSummary.providerLabel)}` : '☁️ Firebase Cloud Ready'}
              </div>
              <button id="fb-sync-btn" class="btn btn-primary btn-sm" ${m.cloudBusy ? 'disabled' : ''}>
                ${m.cloudBusy ? 'Syncing...' : '☁️ Sync Cloud Now'}
              </button>
            </div>
            ${
              m.cloudMsg
                ? `<div style="font-size:0.76rem; font-weight:800; color:#15803d; margin-top:6px;">${escapeHtml(m.cloudMsg)}</div>`
                : ''
            }
            ${
              m.cloudErr
                ? `<div style="font-size:0.76rem; font-weight:800; color:#dc2626; margin-top:6px;">${escapeHtml(m.cloudErr)}</div>`
                : ''
            }
            <div style="margin-top:8px; display:flex; gap:6px; flex-wrap:wrap;">
              <button id="fb-toggle-auth" class="btn btn-sm" style="flex:1; background:#ffffff; color:#0f172a;">
                ${m.showAuth ? '▲ Hide Account Link' : fbSummary.isAnonymous ? '🔐 Link Email / Google (Cross-Device)' : '⚙️ Switch / Manage Account'}
              </button>
              ${
                !fbSummary.isAnonymous
                  ? `<button id="fb-signout-btn" class="btn btn-sm" style="background:#fee2e2; color:#991b1b;">Sign Out</button>`
                  : ''
              }
            </div>
            ${
              m.showAuth
                ? `<div style="margin-top:10px; border-top:2px dashed #86efac; padding-top:8px; display:flex; flex-direction:column; gap:7px;">
                    <input id="fb-email-in" type="email" placeholder="Email (e.g. name@gmail.com)" value="${escapeHtml(m.draftEmail || '')}" style="width:100%; padding:8px 10px; border-radius:10px; border:2px solid #1e293b; font-weight:700; font-size:0.84rem;" />
                    <input id="fb-pass-in" type="password" placeholder="Password (6+ chars)" value="${escapeHtml(m.draftPass || '')}" style="width:100%; padding:8px 10px; border-radius:10px; border:2px solid #1e293b; font-weight:700; font-size:0.84rem;" />
                    <div style="display:flex; gap:6px;">
                      <button id="fb-signin-btn" class="btn btn-blue btn-sm" style="flex:1;" ${m.cloudBusy ? 'disabled' : ''}>Sign In</button>
                      <button id="fb-signup-btn" class="btn btn-gold btn-sm" style="flex:1;" ${m.cloudBusy ? 'disabled' : ''}>Create Account</button>
                    </div>
                    <button id="fb-google-btn" class="btn btn-sm" style="width:100%; background:#ffffff; color:#1e293b;" ${m.cloudBusy ? 'disabled' : ''}>
                      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.9-5H1.1v3.1C3.1 21.4 7.2 24 12 24z"/><path fill="#FBBC05" d="M5.1 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.1C.4 8.2 0 10.1 0 12s.4 3.8 1.1 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.2 0 3.1 2.6 1.1 6.6l4 3.1c1-2.9 3.7-4.9 6.9-4.9z"/></svg>
                      Continue with Google
                    </button>
                  </div>`
                : ''
            }
            ${
              fbSummary.connected
                ? `<div style="margin-top:8px; border-top:1.5px dashed #bbf7d0; padding-top:8px;">
                    ${
                      !m.confirmDeleteCloud
                        ? `<button id="fb-delete-ask" class="btn btn-sm" style="width:100%; background:#fff1f2; color:#be123c; border-color:#fb7185;">
                             🗑️ Delete Cloud Account &amp; Data
                           </button>`
                        : `<div style="background:#fef2f2; border:2px solid #dc2626; border-radius:12px; padding:8px; font-size:0.74rem; font-weight:800; color:#991b1b;">
                             Permanently delete your Firebase cloud save &amp; leaderboard entry? (Local device save stays safe.)
                             <div style="display:flex; gap:6px; margin-top:6px;">
                               <button id="fb-delete-confirm" class="btn btn-sm" style="flex:1; background:#dc2626; color:#fff;" ${m.cloudBusy ? 'disabled' : ''}>Yes, Delete Cloud</button>
                               <button id="fb-delete-cancel" class="btn btn-sm" style="flex:1;">Cancel</button>
                             </div>
                           </div>`
                    }
                   </div>`
                : ''
            }
          </div>

          <div style="font-size:0.78rem; font-weight:900; margin-bottom:4px;">Your Current Save Code:</div>
          <textarea id="backup-export-area" class="backup-code-box" readonly>${escapeHtml(backupCode)}</textarea>
          <button id="backup-copy-btn" class="btn btn-blue btn-sm" style="margin-top:6px; width:100%;">
            📋 Copy My Backup Code
          </button>

          <div style="font-size:0.78rem; font-weight:900; margin:14px 0 4px;">Restore from Backup Code:</div>
          <textarea
            id="backup-import-area"
            class="backup-code-box"
            placeholder="Paste a saved ClueGleam backup code here..."
          ></textarea>
          ${
            m.importError
              ? `<div style="font-size:0.78rem; color:#dc2626; font-weight:900; margin-top:4px;">${escapeHtml(m.importError)}</div>`
              : ''
          }
          ${
            m.importSuccess
              ? `<div style="font-size:0.78rem; color:#16a34a; font-weight:900; margin-top:4px;">${escapeHtml(m.importSuccess)}</div>`
              : ''
          }
          <div class="modal-actions" style="margin-top:10px;">
            <button id="backup-restore-btn" class="btn btn-primary">📥 Verify &amp; Restore Save</button>
            <button id="close-modal" class="btn">Close</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('fb-sync-btn').onclick = async () => {
      soundEngine.playTap();
      m.cloudBusy = true;
      m.cloudErr = '';
      m.cloudMsg = '';
      renderModal();
      const res = await syncProgressWithFirebase(progress, {
        rankTitle: getRankProgressInfo(progress.iq).rank,
        mergeRemote: true
      });
      m.cloudBusy = false;
      if (res.ok) {
        if (res.mergedState) {
          progress = res.mergedState;
          saveProgress(progress);
        }
        soundEngine.playPop();
        m.cloudMsg = res.restoredFromCloud
          ? '✓ Restored higher progress from Firebase Cloud & synced!'
          : '✓ Synced progress & leaderboard rank to Firebase Cloud!';
      } else {
        m.cloudErr = res.error || 'Could not sync right now.';
      }
      renderModal();
    };

    document.getElementById('fb-toggle-auth').onclick = () => {
      soundEngine.playTap();
      m.showAuth = !m.showAuth;
      renderModal();
    };

    const fbSignout = document.getElementById('fb-signout-btn');
    if (fbSignout) {
      fbSignout.onclick = async () => {
        soundEngine.playTap();
        await signOutFirebaseAccount();
        m.cloudMsg = 'Signed out from cloud account (local progress stays safe).';
        m.cloudErr = '';
        renderModal();
      };
    }

    if (m.showAuth) {
      const readCreds = () => {
        m.draftEmail = document.getElementById('fb-email-in')?.value || '';
        m.draftPass = document.getElementById('fb-pass-in')?.value || '';
        return { email: m.draftEmail, password: m.draftPass };
      };
      const handleEmailAuth = async (createAccount) => {
        const { email, password } = readCreds();
        soundEngine.playTap();
        m.cloudBusy = true;
        m.cloudErr = '';
        m.cloudMsg = '';
        renderModal();
        const res = await signInOrRegisterFirebaseEmail({
          email,
          password,
          createAccount,
          currentProgress: progress,
          rankTitle: getRankProgressInfo(progress.iq).rank
        });
        m.cloudBusy = false;
        if (res.ok) {
          if (res.syncRes?.mergedState) {
            progress = res.syncRes.mergedState;
            saveProgress(progress);
          }
          soundEngine.playVictory();
          m.cloudMsg = `✓ Connected as ${res.summary?.email || email}! Progress synced.`;
          m.showAuth = false;
        } else {
          soundEngine.playBuzz();
          m.cloudErr = res.error || 'Could not sign in.';
        }
        renderModal();
      };
      document.getElementById('fb-signin-btn').onclick = () => handleEmailAuth(false);
      document.getElementById('fb-signup-btn').onclick = () => handleEmailAuth(true);
      document.getElementById('fb-google-btn').onclick = async () => {
        soundEngine.playTap();
        m.cloudBusy = true;
        m.cloudErr = '';
        m.cloudMsg = '';
        renderModal();
        const res = await signInWithFirebaseGoogle(progress, getRankProgressInfo(progress.iq).rank);
        m.cloudBusy = false;
        if (res.ok) {
          if (res.syncRes?.mergedState) {
            progress = res.syncRes.mergedState;
            saveProgress(progress);
          }
          soundEngine.playVictory();
          m.cloudMsg = `✓ Google Cloud Connected (${res.summary?.email || 'Synced'})!`;
          m.showAuth = false;
        } else {
          m.cloudErr = res.error || 'Google sign-in unavailable.';
        }
        renderModal();
      };
    }

    const fbDelAsk = document.getElementById('fb-delete-ask');
    if (fbDelAsk) {
      fbDelAsk.onclick = () => {
        soundEngine.playTap();
        m.confirmDeleteCloud = true;
        renderModal();
      };
    }
    const fbDelCancel = document.getElementById('fb-delete-cancel');
    if (fbDelCancel) {
      fbDelCancel.onclick = () => {
        soundEngine.playTap();
        m.confirmDeleteCloud = false;
        renderModal();
      };
    }
    const fbDelConfirm = document.getElementById('fb-delete-confirm');
    if (fbDelConfirm) {
      fbDelConfirm.onclick = async () => {
        soundEngine.playTap();
        m.cloudBusy = true;
        m.cloudErr = '';
        m.cloudMsg = '';
        renderModal();
        const delRes = await deleteFirebaseAccountAndData();
        m.cloudBusy = false;
        m.confirmDeleteCloud = false;
        if (delRes.ok) {
          soundEngine.playPop();
          m.cloudMsg = '✓ Cloud account & leaderboard data permanently deleted.';
        } else {
          soundEngine.playBuzz();
          m.cloudErr = delRes.error || 'Could not delete cloud account.';
        }
        renderModal();
      };
    }

    document.getElementById('backup-copy-btn').onclick = () => {
      navigator.clipboard?.writeText(backupCode).catch(() => {});
      soundEngine.playPop();
      document.getElementById('backup-copy-btn').textContent = '✓ Backup Code Copied!';
    };

    document.getElementById('backup-restore-btn').onclick = () => {
      const raw = document.getElementById('backup-import-area')?.value || '';
      const res = tryImportSignedSave(raw);
      if (!res.ok) {
        soundEngine.playBuzz();
        m.importError = res.error;
        m.importSuccess = '';
        renderModal();
        return;
      }
      progress = res.state;
      saveProgress(progress);
      soundEngine.setMuted(progress.muted);
      soundEngine.setMusicEnabled(progress.musicEnabled);
      soundEngine.setHapticsEnabled(progress.hapticsEnabled);
      applyUiMode(progress.uiMode);
      soundEngine.playVictory();
      launchConfetti();
      state.modal = null;
      renderScreen();
    };

    document.getElementById('close-modal').onclick = () => {
      soundEngine.playTap();
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'duelHub') {
    const tab = m.tab || (m.incoming ? 'link' : 'passplay');
    const diff = m.diff || 'mixed';
    const incoming = m.incoming || null;

    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:460px; text-align:left;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="badge">⚔️ 1v1 Brain Duel</span>
            <span class="badge" style="background:#dcfce7; color:#166534;">🏆 ${progress.duelWins || 0} Wins • ${progress.duelPlayed || 0} Duels</span>
          </div>
          <h2 style="margin:10px 0 6px; text-align:center;">Multiplayer Arena</h2>

          ${
            incoming
              ? `
            <div style="background:#fef3c7; border:3px solid #1e293b; border-radius:18px; padding:12px 14px; margin-bottom:10px;">
              <div style="font-size:0.78rem; font-weight:900; color:#92400e;">📩 INCOMING FRIEND CHALLENGE!</div>
              <div style="font-size:1rem; font-weight:900; color:#1e293b; margin:4px 0;">
                ${escapeHtml(incoming.hostName)} scored <b>${formatDuelTime(incoming.scoreMs)}</b> (${incoming.mistakes} mistakes)
              </div>
              <button id="duel-accept-incoming" class="btn btn-primary" style="width:100%; margin-top:6px;">
                ⚔️ Accept &amp; Beat ${formatDuelTime(incoming.scoreMs)}!
              </button>
            </div>
          `
              : ''
          }

          <div class="mode-switch" style="width:100%; margin:8px 0 12px;">
            <button id="duel-tab-pp" class="mode-pill ${tab === 'passplay' ? 'active' : ''}" style="flex:1;">🤝 Pass &amp; Play</button>
            <button id="duel-tab-link" class="mode-pill ${tab === 'link' ? 'active' : ''}" style="flex:1;">📲 Challenge Link</button>
          </div>

          ${
            tab === 'passplay'
              ? `
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px;">
              <div>
                <div style="font-size:0.74rem; font-weight:900; color:var(--muted); margin-bottom:3px;">PLAYER 1</div>
                <input id="duel-p1-name" maxlength="16" value="${escapeHtml(m.p1Name || progress.playerName || 'Player 1')}" style="width:100%; padding:9px 10px; border-radius:12px; border:2.5px solid #1e293b; font-weight:800;" />
              </div>
              <div>
                <div style="font-size:0.74rem; font-weight:900; color:var(--muted); margin-bottom:3px;">PLAYER 2</div>
                <input id="duel-p2-name" maxlength="16" value="${escapeHtml(m.p2Name || 'Player 2')}" style="width:100%; padding:9px 10px; border-radius:12px; border:2.5px solid #1e293b; font-weight:800;" />
              </div>
            </div>
            <div style="font-size:0.74rem; font-weight:900; color:var(--muted); margin-bottom:4px;">DIFFICULTY (3 IDENTICAL PUZZLES)</div>
            <div style="display:flex; gap:6px; margin-bottom:12px;">
              ${[
                ['easy', 'Easy'],
                ['mixed', 'Mixed'],
                ['hard', 'Hard']
              ]
                .map(
                  ([dId, lbl]) => `<button class="btn btn-sm duel-diff-btn ${diff === dId ? 'btn-gold' : ''}" data-d="${dId}" style="flex:1;">${lbl}</button>`
                )
                .join('')}
            </div>
            <button id="duel-start-pp" class="btn btn-primary" style="width:100%;">⚔️ Start 1v1 Pass &amp; Play</button>
          `
              : `
            <button id="duel-create-link" class="btn btn-primary" style="width:100%; margin-bottom:12px;">
              🚀 Play 3 Puzzles &amp; Create Share Link
            </button>
            <div style="font-size:0.76rem; font-weight:900; color:var(--muted); margin-bottom:4px;">OR PASTE A FRIEND'S DUEL CODE / LINK</div>
            <input id="duel-code-in" placeholder="Paste CGD1-... code or link" value="${escapeHtml(m.codeInput || '')}" style="width:100%; padding:9px 10px; border-radius:12px; border:2.5px solid #1e293b; font-weight:800; margin-bottom:6px;" />
            ${
              m.codeError
                ? `<div style="font-size:0.76rem; font-weight:900; color:#dc2626; margin-bottom:6px;">${escapeHtml(m.codeError)}</div>`
                : ''
            }
            <button id="duel-verify-code" class="btn btn-blue" style="width:100%;">⚔️ Load Friend Challenge</button>
          `
          }

          <div class="modal-actions" style="margin-top:12px;">
            <button id="close-modal" class="btn">Close</button>
          </div>
        </div>
      </div>
    `;

    const acceptBtn = document.getElementById('duel-accept-incoming');
    if (acceptBtn && incoming) {
      acceptBtn.onclick = () => {
        soundEngine.playPop();
        startDuelMatch({
          mode: 'link-versus',
          seed: incoming.seed,
          diff: incoming.diff,
          p1Name: progress.playerName || 'You',
          p2Name: incoming.hostName,
          targetChallenge: incoming
        });
      };
    }

    document.getElementById('duel-tab-pp').onclick = () => {
      soundEngine.playTap();
      m.tab = 'passplay';
      renderModal();
    };
    document.getElementById('duel-tab-link').onclick = () => {
      soundEngine.playTap();
      m.tab = 'link';
      renderModal();
    };

    const ppStart = document.getElementById('duel-start-pp');
    if (ppStart) {
      root.querySelectorAll('.duel-diff-btn').forEach((b) => {
        b.onclick = () => {
          m.p1Name = document.getElementById('duel-p1-name')?.value || m.p1Name;
          m.p2Name = document.getElementById('duel-p2-name')?.value || m.p2Name;
          m.diff = b.dataset.d;
          soundEngine.playTap();
          renderModal();
        };
      });
      ppStart.onclick = () => {
        const p1 = document.getElementById('duel-p1-name')?.value || 'Player 1';
        const p2 = document.getElementById('duel-p2-name')?.value || 'Player 2';
        soundEngine.playPop();
        startDuelMatch({ mode: 'passplay', diff, p1Name: p1, p2Name: p2 });
      };
    }

    const createBtn = document.getElementById('duel-create-link');
    if (createBtn) {
      createBtn.onclick = () => {
        soundEngine.playPop();
        startDuelMatch({
          mode: 'solo-create',
          diff,
          p1Name: progress.playerName || 'Player',
          p2Name: 'Friend'
        });
      };
    }

    const verifyBtn = document.getElementById('duel-verify-code');
    if (verifyBtn) {
      verifyBtn.onclick = () => {
        const raw = document.getElementById('duel-code-in')?.value || '';
        const res = decodeDuelChallenge(raw);
        if (!res.ok) {
          soundEngine.playBuzz();
          m.codeInput = raw;
          m.codeError = res.error;
          renderModal();
          return;
        }
        soundEngine.playPop();
        m.incoming = res.challenge;
        m.codeInput = raw;
        m.codeError = '';
        renderModal();
      };
    }

    document.getElementById('close-modal').onclick = () => {
      soundEngine.playTap();
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'duelHandoff') {
    const dm = state.duelMatch;
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">⚔️ TURN 1 COMPLETE!</div>
          <h2 style="margin:10px 0 6px;">Pass Phone to ${escapeHtml(dm.p2.name)}!</h2>
          <p style="font-size:0.95rem; font-weight:800; color:#1e293b; margin:6px 0;">
            ${escapeHtml(dm.p1.name)} finished 3 puzzles in <b>${formatDuelTime(dm.p1.scoreMs)}</b>
            <br/><span style="font-size:0.8rem; color:var(--muted);">(${formatDuelTime(dm.p1.rawMs)} + ${dm.p1.mistakes} mistakes)</span>
          </p>
          <p style="font-size:0.84rem; color:#0284c7; font-weight:800;">
            Don’t peek! Hand the device to ${escapeHtml(dm.p2.name)} to play the exact same 3 puzzles.
          </p>
          <div class="modal-actions">
            <button id="duel-start-p2" class="btn btn-primary">▶ Start ${escapeHtml(dm.p2.name)}'s Turn</button>
            <button id="duel-quit-ho" class="btn">Cancel Duel</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('duel-start-p2').onclick = () => {
      soundEngine.playPop();
      dm.turn = 2;
      startDuelRound(0);
    };
    document.getElementById('duel-quit-ho').onclick = () => {
      soundEngine.playTap();
      state.duelMatch = null;
      state.modal = null;
      state.screen = 'home';
      renderScreen();
    };
  } else if (m.type === 'duelResult') {
    const dm = state.duelMatch;
    const isLinkVs = dm.mode === 'link-versus' && dm.targetChallenge;
    const isSolo = dm.mode === 'solo-create';
    const oppName = isLinkVs ? dm.targetChallenge.hostName : dm.p2.name;
    const oppRaw = isLinkVs ? dm.targetChallenge.rawMs : dm.p2.rawMs;
    const oppMiss = isLinkVs ? dm.targetChallenge.mistakes : dm.p2.mistakes;
    const oppScore = isLinkVs ? dm.targetChallenge.scoreMs : dm.p2.scoreMs;
    const p1Won = isSolo ? true : dm.p1.scoreMs <= oppScore;
    const winnerLabel = isSolo
      ? `Challenge Ready! (${formatDuelTime(dm.p1.scoreMs)})`
      : p1Won
        ? `🏆 ${dm.p1.name} Wins!`
        : `🏆 ${oppName} Wins!`;

    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:450px;">
          <div class="badge">${isSolo ? '📲 SHARE YOUR CHALLENGE' : '⚔️ 1v1 DUEL RESULT'}</div>
          <h2 style="margin:10px 0 4px;">${escapeHtml(winnerLabel)}</h2>
          <div class="duel-score-grid" style="${isSolo ? 'grid-template-columns:1fr;' : ''}">
            <div class="duel-score-card ${p1Won ? 'winner' : ''}">
              <div style="font-weight:900; font-size:0.88rem;">${escapeHtml(dm.p1.name)}</div>
              <div style="font-size:1.45rem; font-weight:900; color:#15803d; margin:4px 0;">${formatDuelTime(dm.p1.scoreMs)}</div>
              <div style="font-size:0.74rem; color:var(--muted); font-weight:800;">${formatDuelTime(dm.p1.rawMs)} • ${dm.p1.mistakes} ❌</div>
            </div>
            ${
              !isSolo
                ? `
              <div class="duel-score-card ${!p1Won ? 'winner' : ''}">
                <div style="font-weight:900; font-size:0.88rem;">${escapeHtml(oppName)}</div>
                <div style="font-size:1.45rem; font-weight:900; color:#0284c7; margin:4px 0;">${formatDuelTime(oppScore)}</div>
                <div style="font-size:0.74rem; color:var(--muted); font-weight:800;">${formatDuelTime(oppRaw)} • ${oppMiss} ❌</div>
              </div>
            `
                : ''
            }
          </div>

          <div class="badge" style="background:#fef08a; margin-bottom:10px;">Reward: +${m.rewardCoins} 🪙 Added!</div>

          <div class="modal-actions">
            <button id="duel-share-btn" class="btn btn-blue">
              ${m.copied ? '✓ Challenge Copied! Paste on WhatsApp' : '📤 Copy WhatsApp Challenge Link'}
            </button>
            <button id="duel-rematch-btn" class="btn btn-primary">🔁 Rematch (New Puzzles)</button>
            <button id="duel-home-btn" class="btn">🏠 Back to Home</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('duel-share-btn').onclick = () => {
      const shareText = `⚔️ ${dm.p1.name} challenged you to a 1v1 ClueGleam Brain Duel!\nCan you beat ${formatDuelTime(
        dm.p1.scoreMs
      )} across 3 puzzles?\n👉 ${m.challengeInfo.url}\n(Code: ${m.challengeInfo.code})`;
      navigator.clipboard?.writeText(shareText).catch(() => {});
      if (navigator.share) {
        navigator.share({ title: 'ClueGleam 1v1 Challenge', text: shareText, url: m.challengeInfo.url }).catch(() => {});
      }
      soundEngine.playPop();
      m.copied = true;
      renderModal();
    };
    document.getElementById('duel-rematch-btn').onclick = () => {
      soundEngine.playPop();
      startDuelMatch({
        mode: isSolo ? 'solo-create' : 'passplay',
        diff: dm.diff,
        p1Name: dm.p1.name,
        p2Name: oppName
      });
    };
    document.getElementById('duel-home-btn').onclick = () => {
      soundEngine.playTap();
      state.duelMatch = null;
      state.modal = null;
      state.screen = 'home';
      renderScreen();
    };
  } else if (m.type === 'menuLines') {
    const todayKey = getTodayDateKey();
    const rewardReady = canClaimDailyReward(progress, todayKey);
    const spinReady = progress.lastSpinDate !== todayKey;
    const claimableMissions = getClaimableMissionsCount(progress, todayKey);
    const remoteApkVer = state.manifest?.apkVersion || APP_VERSION;
    const hasAppUpdate = ALLOW_IN_APP_APK_UPDATE && isNewerVersion(remoteApkVer, APP_VERSION);
    const menuItems = [
      { id: 'missions', ico: gameIcon('target', 26), label: 'Daily Missions', badge: claimableMissions > 0 ? `${claimableMissions}` : '' },
      { id: 'dailyRewards', ico: gameIcon('gift', 26), label: 'Daily Gift', dot: rewardReady },
      { id: 'luckyWheel', ico: gameIcon('wheel', 26), label: 'Lucky Spin', dot: spinReady },
      { id: 'hintVault', ico: gameIcon('key', 26), label: `Hint Vault (${progress.hintsBalance})` },
      { id: 'shop', ico: gameIcon('store', 26), label: 'Store & Themes' },
      { id: 'trophies', ico: gameIcon('trophy', 26), label: 'Trophies & Ranks' },
      { id: 'chapter', ico: gameIcon('map', 26), label: 'Saga Map' },
      { id: 'demo', ico: gameIcon('flask', 26), label: 'Demo Lab' },
      { id: 'howtoplay', ico: gameIcon('book', 26), label: 'Video Guide' },
      { id: 'backup', ico: gameIcon('cloud', 26), label: 'Save & Backup' },
      { id: 'updates', ico: gameIcon('rocket', 26), label: hasAppUpdate ? `Update v${remoteApkVer}!` : `Updates v${APP_VERSION}`, dot: hasAppUpdate },
      { id: 'shareApk', ico: gameIcon('share', 26), label: isNativeApp ? 'Share Game' : 'Get APK / Share' }
    ];
    root.innerHTML = `
      <div class="modal-backdrop menu-sheet-backdrop">
        <div class="modal-card menu-drawer-card">
          <div class="menu-drawer-head">
            <div style="display:flex; align-items:center; gap:10px; min-width:0;">
              ${renderAvatarHtml(progress.playerAvatar, 42)}
              <div style="text-align:left; min-width:0;">
                <div style="font-weight:900; font-size:0.98rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                  ${escapeHtml(progress.playerName || 'Player')}
                </div>
                <div style="font-size:0.75rem; font-weight:800; color:var(--muted); display:inline-flex; align-items:center; gap:5px; flex-wrap:wrap;">
                  ${gameIcon('brain', 14)} IQ ${progress.iq} • ${gameIcon('coin', 14)} ${progress.coins} • ${gameIcon('flame', 14)} ${progress.winStreak || 0}x
                </div>
              </div>
            </div>
            <button id="menu-lines-x" class="play-icon-btn" title="Close">✕</button>
          </div>

          <div class="menu-grid">
            ${menuItems
              .map(
                (it) => `
              <button class="menu-grid-tile" data-mact="${it.id}">
                <span class="menu-grid-ico">${it.ico}</span>
                <span class="menu-grid-lbl">${it.label}</span>
                ${it.badge ? `<span class="menu-grid-badge">${it.badge}</span>` : ''}
                ${it.dot ? '<span class="notify-dot"></span>' : ''}
              </button>
            `
              )
              .join('')}
          </div>

          <div class="modal-actions" style="margin-top:12px;">
            ${
              state.screen === 'play'
                ? `<button id="ml-restart" class="btn btn-gold btn-sm">↻ Restart Level</button>
                   <button id="ml-home" class="btn btn-blue btn-sm">${gameIcon('home', 16)} Home</button>`
                : ''
            }
            <button id="ml-settings" class="btn btn-sm">${gameIcon('gear', 16)} Settings</button>
            <button id="close-modal" class="btn btn-primary btn-sm">Close</button>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-mact]').forEach((btn) => {
      btn.onclick = () => {
        soundEngine.playTap();
        const act = btn.dataset.mact;
        if (act === 'chapter' || act === 'demo' || act === 'howtoplay') {
          state.modal = null;
          state.screen = act;
          renderScreen();
        } else if (act === 'googleSync') {
          state.modal = { type: 'googleSync', statusMsg: '', errorMsg: '', busy: false };
          renderModal();
        } else {
          state.modal = { type: act };
          renderModal();
        }
      };
    });
    const mlRestart = document.getElementById('ml-restart');
    if (mlRestart) {
      mlRestart.onclick = () => {
        soundEngine.playTap();
        state.modal = null;
        renderPlay();
      };
    }
    const mlHome = document.getElementById('ml-home');
    if (mlHome) {
      mlHome.onclick = () => {
        soundEngine.playTap();
        state.duelMatch = null;
        state.modal = null;
        state.screen = 'home';
        renderScreen();
      };
    }
    document.getElementById('ml-settings').onclick = () => {
      soundEngine.playTap();
      state.confirmResetInline = false;
      state.modal = null;
      state.screen = 'settings';
      renderScreen();
    };
    const closeLines = () => {
      soundEngine.playTap();
      state.modal = null;
      renderModal();
    };
    document.getElementById('menu-lines-x').onclick = closeLines;
    document.getElementById('close-modal').onclick = closeLines;
  } else if (m.type === 'menuDots') {
    const modeIdx = Math.max(
      0,
      UI_MODES.findIndex((x) => x.id === progress.uiMode)
    );
    const curMode = UI_MODES[modeIdx] || UI_MODES[0];
    const nextMode = UI_MODES[(modeIdx + 1) % UI_MODES.length];
    const todayKey = getTodayDateKey();
    const dailyDone = Boolean(progress.dailyCompleted[todayKey]);
    const claimableMissions = getClaimableMissionsCount(progress, todayKey);
    root.innerHTML = `
      <div class="modal-backdrop menu-sheet-backdrop">
        <div class="modal-card menu-dots-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span class="badge">⋮ Game Modes &amp; Quick Options</span>
            <button id="menu-dots-x" class="play-icon-btn" title="Close">✕</button>
          </div>
          <div class="dots-list">
            <div class="dots-modes-strip">
              <button id="md-daily" class="dots-mode-btn dots-mode-blue">
                <span>${gameIcon('daily', 24)}</span>
                <span style="font-weight:900; font-size:0.78rem;">Daily IQ</span>
                <span style="font-size:0.64rem; opacity:0.85;">${dailyDone ? 'Solved ✓' : '+25 IQ'}</span>
              </button>
              <button id="md-duel" class="dots-mode-btn dots-mode-duel">
                <span>${gameIcon('duel', 24)}</span>
                <span style="font-weight:900; font-size:0.78rem;">1v1 Duel</span>
                <span style="font-size:0.64rem; opacity:0.85;">VS Friend</span>
              </button>
              <button id="md-infinity" class="dots-mode-btn dots-mode-gold">
                <span>${gameIcon('infinity', 24)}</span>
                <span style="font-weight:900; font-size:0.78rem;">Infinity #${progress.infinityStage || 1}</span>
                <span style="font-size:0.64rem; opacity:0.85;">Endless</span>
              </button>
            </div>
            <button id="md-sound" class="dots-row-btn">
              <span>${gameIcon(progress.muted ? 'soundOff' : 'soundOn', 20)} Sound Effects</span>
              <span class="dots-pill">${progress.muted ? 'OFF' : 'ON'}</span>
            </button>
            <button id="md-music" class="dots-row-btn">
              <span>${gameIcon(progress.musicEnabled ? 'musicOn' : 'musicOff', 20)} Background Music</span>
              <span class="dots-pill">${progress.musicEnabled ? 'ON' : 'OFF'}</span>
            </button>
            <button id="md-haptics" class="dots-row-btn">
              <span>${gameIcon(progress.hapticsEnabled ? 'hapticsOn' : 'hapticsOff', 20)} Vibration / Haptics</span>
              <span class="dots-pill">${progress.hapticsEnabled ? 'ON' : 'OFF'}</span>
            </button>
            <button id="md-mode" class="dots-row-btn">
              <span>${gameIcon(curMode.id === 'dark' ? 'modeDark' : curMode.id === 'light' ? 'modeLight' : 'modeSky', 20)} Display Theme (${curMode.label})</span>
              <span class="dots-pill">→ ${nextMode.label}</span>
            </button>
            <button id="md-profile" class="dots-row-btn">
              <span>${gameIcon('profile', 20)} Edit Player &amp; Avatar</span>
              <span>›</span>
            </button>
            <button id="md-missions" class="dots-row-btn">
              <span>${gameIcon('target', 20)} Daily Quests &amp; Fever Streak</span>
              <span class="dots-pill">${claimableMissions > 0 ? `${claimableMissions} Ready!` : `${progress.winStreak || 0}x`}</span>
            </button>
            <button id="md-leaderboard" class="dots-row-btn">
              <span>${gameIcon('globe', 20)} Global IQ Leaderboard</span>
              <span class="dots-pill">Live</span>
            </button>
            <button id="md-backup" class="dots-row-btn">
              <span>${gameIcon('cloud', 20)} Firebase Cloud Sync &amp; Backup</span>
              <span class="dots-pill">Cloud</span>
            </button>
            ${
              state.screen === 'play'
                ? `<button id="md-quickhelp" class="dots-row-btn"><span>${gameIcon('info', 20)} How to Solve (Video Tips)</span><span>›</span></button>
                   <button id="md-restart" class="dots-row-btn"><span>↻ Restart Current Puzzle</span><span>›</span></button>`
                : ''
            }
            <button id="md-about" class="dots-row-btn">
              <span>${gameIcon('info', 20)} About Santosh Kumar Gupta • v${APP_VERSION}</span>
              <span>›</span>
            </button>
          </div>
          <div class="modal-actions" style="margin-top:12px;">
            <button id="close-modal" class="btn btn-primary" style="width:100%;">Done</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('md-daily').onclick = () => {
      soundEngine.playTap();
      state.modal = null;
      state.activeLevel = buildDailyPuzzle(todayKey, state.manifest?.bonusDailyBank || []);
      state.screen = 'play';
      renderScreen();
    };
    document.getElementById('md-duel').onclick = () => {
      soundEngine.playTap();
      state.modal = {
        type: 'duelHub',
        tab: 'passplay',
        diff: 'mixed',
        p1Name: progress.playerName || 'Player 1',
        p2Name: 'Player 2',
        codeInput: '',
        codeError: '',
        incoming: null
      };
      renderModal();
    };
    document.getElementById('md-infinity').onclick = () => {
      soundEngine.playTap();
      state.modal = null;
      startInfinity();
    };

    document.getElementById('md-sound').onclick = () => {
      progress.muted = !progress.muted;
      soundEngine.setMuted(progress.muted);
      soundEngine.playTap();
      saveProgress(progress);
      renderModal();
    };
    document.getElementById('md-music').onclick = () => {
      progress.musicEnabled = !progress.musicEnabled;
      soundEngine.setMusicEnabled(progress.musicEnabled);
      soundEngine.playTap();
      saveProgress(progress);
      renderModal();
    };
    document.getElementById('md-haptics').onclick = () => {
      progress.hapticsEnabled = !progress.hapticsEnabled;
      soundEngine.setHapticsEnabled(progress.hapticsEnabled);
      soundEngine.playTap();
      saveProgress(progress);
      renderModal();
    };
    document.getElementById('md-mode').onclick = () => {
      soundEngine.playTap();
      setUiMode(nextMode.id);
      renderModal();
    };
    document.getElementById('md-profile').onclick = () => {
      soundEngine.playTap();
      state.modal = {
        type: 'profile',
        draftName: progress.playerName || 'Player',
        draftAvatar: progress.playerAvatar || 'preset:sleuth',
        uploadError: ''
      };
      renderModal();
    };
    document.getElementById('md-missions').onclick = () => {
      soundEngine.playTap();
      state.modal = { type: 'missions' };
      renderModal();
    };
    document.getElementById('md-leaderboard').onclick = () => {
      soundEngine.playTap();
      state.modal = { type: 'leaderboard', loading: true, entries: [], errorMsg: '' };
      renderModal();
    };
    document.getElementById('md-backup').onclick = () => {
      soundEngine.playTap();
      state.modal = { type: 'backup' };
      renderModal();
    };
    const mdHelp = document.getElementById('md-quickhelp');
    if (mdHelp) {
      mdHelp.onclick = () => {
        soundEngine.playTap();
        state.modal = { type: 'quickHelp' };
        renderModal();
      };
    }
    const mdRestart = document.getElementById('md-restart');
    if (mdRestart) {
      mdRestart.onclick = () => {
        soundEngine.playTap();
        state.modal = null;
        renderPlay();
      };
    }
    document.getElementById('md-about').onclick = () => {
      soundEngine.playTap();
      state.modal = { type: 'about' };
      renderModal();
    };
    const closeDots = () => {
      soundEngine.playTap();
      state.modal = null;
      if (state.screen === 'play') renderModal();
      else renderScreen();
    };
    document.getElementById('menu-dots-x').onclick = closeDots;
    document.getElementById('close-modal').onclick = closeDots;
  } else if (m.type === 'missions') {
    const todayKey = getTodayDateKey();
    root.innerHTML = renderMissionsModalHtml(progress, todayKey);
    root.querySelectorAll('.claim-mission-btn').forEach((btn) => {
      btn.onclick = () => {
        const mid = btn.dataset.mid;
        const reward = claimDailyMission(progress, todayKey, mid);
        if (reward) {
          saveProgress(progress);
          soundEngine.playVictory();
          launchConfetti();
          syncActiveUiAfterModal();
          renderModal();
        }
      };
    });
    document.getElementById('close-modal').onclick = () => {
      soundEngine.playTap();
      state.modal = null;
      syncActiveUiAfterModal();
    };
  } else if (m.type === 'googleSync') {
    const clientId = getEffectiveGoogleClientId(state.manifest?.liveConfig?.googleClientId || '');
    const hasClientId = Boolean(clientId);
    const linked = Boolean(progress.googleAccount?.linked);
    const totalSolved = getTotalSolved();
    const backupCode = exportSignedSaveCode(progress);

    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:460px; text-align:left; max-height:90dvh; overflow-y:auto;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="badge">☁️ Google Account &amp; Cloud Sync</span>
            <button id="gs-close-x" class="play-icon-btn" title="Close">✕</button>
          </div>

          <h2 style="margin:10px 0 4px;">Keep Progress Across Devices</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.83rem; margin:0 0 12px; line-height:1.45;">
            <b>Optional Cloud Sync:</b> Always play offline as Guest! Sign in with Google (or export a backup file) to protect all <b>${totalSolved} solved levels, IQ ${progress.iq} &amp; ${progress.coins} coins</b>.
          </p>

          ${
            linked
              ? `<div style="background:#dcfce7; border:1.5px solid #16a34a; border-radius:14px; padding:10px 12px; margin-bottom:10px; color:#14532d;">
                  <div style="font-weight:900; font-size:0.9rem;">✅ Google Account Synced</div>
                  <div style="font-size:0.78rem; font-weight:800; margin-top:2px;">
                    ${escapeHtml(progress.googleAccount.email || progress.googleAccount.displayName || 'Connected')}
                    ${progress.googleAccount.driveSynced ? ' • Google Drive AppData Sync' : ' • Backup Vault'}
                  </div>
                </div>`
              : ''
          }

          <button id="gs-connect-btn" class="btn-google" style="width:100%; justify-content:center; padding:11px 14px;" ${
            m.busy ? 'disabled' : ''
          }>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.25-.96 2.31-2.04 3.02l3.3 2.56c1.92-1.77 3.04-4.38 3.04-7.48 0-.72-.06-1.41-.2-2.08H12z"/>
              <path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.62-2.42l-3.3-2.56c-.9.61-2.06.98-3.32.98-2.55 0-4.72-1.72-5.49-4.04H3.1v2.64A10 10 0 0 0 12 22z"/>
              <path fill="#FBBC05" d="M6.51 13.96A5.97 5.97 0 0 1 6.2 12c0-.68.12-1.35.31-1.96V7.4H3.1A10 10 0 0 0 2 12c0 1.61.39 3.13 1.1 4.6l3.41-2.64z"/>
              <path fill="#4285F4" d="M12 6c1.47 0 2.79.51 3.83 1.5l2.87-2.87C16.95 2.99 14.7 2 12 2a10 10 0 0 0-8.9 5.4l3.41 2.64C7.28 7.72 9.45 6 12 6z"/>
            </svg>
            <span>${
              m.busy
                ? 'Opening Google Account Picker...'
                : linked
                  ? 'Switch / Sync Google Account'
                  : 'Continue with Google'
            }</span>
          </button>

          ${
            !hasClientId
              ? `<div style="margin-top:9px; background:#fef3c7; border:1.5px solid #f59e0b; border-radius:14px; padding:9px 11px; color:#78350f; font-size:0.76rem; font-weight:800; line-height:1.4;">
                  🔐 <b>Why didn't an email popup open?</b> Google only allows native "Choose Gmail Account" popups after an OAuth Client ID is added by the developer in Google Cloud Console.
                  <button id="gs-toggle-setup" class="btn btn-gold btn-sm" style="margin-top:7px; width:100%;">
                    ${m.showSetup ? 'Hide Developer Setup ▲' : '⚙️ Enable Real Google Email Picker (3 Steps) ▼'}
                  </button>
                  ${
                    m.showSetup
                      ? `<div style="margin-top:8px; padding-top:8px; border-top:1px dashed rgba(120,53,15,0.3);">
                          1. Open <b>console.cloud.google.com</b> → Create OAuth 2.0 Web Client ID.<br/>
                          2. Add Origin: <code>https://santosh823358.github.io</code><br/>
                          3. Paste Client ID below (or in <code>content-manifest.json</code>):
                          <div style="display:flex; gap:6px; margin-top:6px;">
                            <input id="gs-clientid-in" type="text" placeholder="12345-abc.apps.googleusercontent.com" style="flex:1; padding:6px 8px; border-radius:10px; border:1.5px solid #b45309; font-size:0.74rem;" />
                            <button id="gs-clientid-save" class="btn btn-primary btn-sm">Activate</button>
                          </div>
                        </div>`
                      : ''
                  }
                </div>`
              : ''
          }

          ${
            m.statusMsg
              ? `<div style="margin-top:8px; font-size:0.8rem; font-weight:900; color:#15803d; background:#dcfce7; padding:7px 10px; border-radius:10px;">${escapeHtml(m.statusMsg)}</div>`
              : ''
          }
          ${
            m.errorMsg
              ? `<div style="margin-top:8px; font-size:0.8rem; font-weight:900; color:#dc2626;">${escapeHtml(m.errorMsg)}</div>`
              : ''
          }

          <div style="margin-top:11px; background:var(--surface-alt); border:1.5px solid var(--chrome-border); border-radius:16px; padding:10px 12px;">
            <div style="font-size:0.76rem; font-weight:900; margin-bottom:7px;">💾 Instant Reinstall Backup (Works Without OAuth)</div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:7px;">
              <button id="gs-export-file" class="btn btn-blue btn-sm">📥 Save Backup File</button>
              <label for="gs-file-input" class="btn btn-sm" style="cursor:pointer; margin:0;">📂 Restore Save File</label>
              <button id="gs-copy-code" class="btn btn-sm">📋 Copy Code</button>
              <button id="gs-open-backup" class="btn btn-sm">🔑 Paste Code</button>
            </div>
            <input id="gs-file-input" type="file" accept=".cluegleam,.json,.txt" style="display:none;" />
          </div>

          <div class="modal-actions" style="margin-top:12px;">
            ${
              linked
                ? `<button id="gs-unlink-btn" class="btn btn-sm" style="background:#fee2e2; color:#991b1b;">Unlink Google Account</button>`
                : ''
            }
            <button id="close-modal" class="btn btn-primary">Play as Guest / Continue</button>
          </div>
        </div>
      </div>
    `;

    const toggleSetupBtn = document.getElementById('gs-toggle-setup');
    if (toggleSetupBtn) {
      toggleSetupBtn.onclick = () => {
        soundEngine.playTap();
        m.showSetup = !m.showSetup;
        renderModal();
      };
    }

    const saveClientIdBtn = document.getElementById('gs-clientid-save');
    if (saveClientIdBtn) {
      saveClientIdBtn.onclick = () => {
        const val = (document.getElementById('gs-clientid-in')?.value || '').trim();
        if (!val.includes('.apps.googleusercontent.com')) {
          soundEngine.playBuzz();
          m.errorMsg = 'Invalid Client ID — must end with .apps.googleusercontent.com';
          renderModal();
          return;
        }
        setLocalGoogleClientId(val);
        soundEngine.playPop();
        m.showSetup = false;
        m.errorMsg = '';
        m.statusMsg = '✓ Google Client ID activated! Now tap "Continue with Google" above.';
        renderModal();
      };
    }

    document.getElementById('gs-connect-btn').onclick = async () => {
      soundEngine.playTap();
      if (!hasClientId) {
        m.showSetup = true;
        m.errorMsg = 'Google Account Chooser needs a free Google Cloud Client ID (tap Activate in box below) — or use "Save Backup File" right now!';
        m.statusMsg = '';
        renderModal();
        return;
      }
      m.busy = true;
      m.errorMsg = '';
      m.statusMsg = '';
      renderModal();
      const res = await signInWithGoogleLive({ clientId, currentProgress: progress });
      m.busy = false;
      if (!res.ok) {
        soundEngine.playBuzz();
        m.errorMsg = res.error || 'Could not sign in with Google.';
        renderModal();
        return;
      }
      if (res.mergedState) {
        progress = res.mergedState;
      } else {
        progress.googleAccount = {
          linked: true,
          email: res.email || '',
          displayName: res.displayName || progress.playerName,
          lastSyncedAt: Date.now(),
          driveSynced: true
        };
      }
      saveProgress(progress);
      soundEngine.playVictory();
      launchConfetti();
      m.statusMsg = res.restoredFromCloud
        ? `Restored & synced progress with ${res.email || 'Google Account'}!`
        : `Cloud backup synced to Google Drive (${res.email || 'Connected'})!`;
      renderModal();
    };

    document.getElementById('gs-export-file').onclick = async () => {
      soundEngine.playPop();
      const freshCode = exportSignedSaveCode(progress);
      navigator.clipboard?.writeText(freshCode).catch(() => {});
      const fileName = `ClueGleam-Backup-${progress.playerName || 'Player'}.cluegleam`;
      let shared = false;
      try {
        const fileObj = new File([freshCode], fileName, { type: 'text/plain' });
        if (navigator.canShare && navigator.canShare({ files: [fileObj] })) {
          await navigator.share({
            title: 'ClueGleam Save Backup',
            text: `ClueGleam Save (${totalSolved} levels, IQ ${progress.iq})`,
            files: [fileObj]
          });
          shared = true;
        }
      } catch {}

      if (!shared) {
        try {
          const blob = new Blob([freshCode], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch {}
      }

      m.errorMsg = '';
      m.statusMsg = shared
        ? '✓ Shared! Save the file to Google Drive or Gmail.'
        : '✓ Downloaded ClueGleam-Backup.cluegleam & copied Recovery Code!';
      renderModal();
    };

    document.getElementById('gs-file-input').onchange = async (ev) => {
      const f = ev.target.files?.[0];
      if (!f) return;
      try {
        const raw = await f.text();
        const res = tryImportSignedSave(raw.trim());
        if (!res.ok) {
          soundEngine.playBuzz();
          m.errorMsg = res.error || 'Invalid ClueGleam backup file.';
          renderModal();
          return;
        }
        progress = res.state;
        saveProgress(progress);
        soundEngine.setMuted(progress.muted);
        soundEngine.setMusicEnabled(progress.musicEnabled);
        soundEngine.setHapticsEnabled(progress.hapticsEnabled);
        applyUiMode(progress.uiMode);
        soundEngine.playVictory();
        launchConfetti();
        m.errorMsg = '';
        m.statusMsg = `✓ Restored ${Object.keys(progress.completed || {}).length} solved levels!`;
        renderModal();
      } catch {
        soundEngine.playBuzz();
        m.errorMsg = 'Could not read that backup file.';
        renderModal();
      }
    };

    document.getElementById('gs-copy-code').onclick = () => {
      navigator.clipboard?.writeText(backupCode).catch(() => {});
      soundEngine.playPop();
      m.statusMsg = '✓ Signed Recovery Code copied! Keep it in Notes or WhatsApp.';
      m.errorMsg = '';
      renderModal();
    };

    document.getElementById('gs-open-backup').onclick = () => {
      soundEngine.playTap();
      state.modal = { type: 'backup', importError: '', importSuccess: '' };
      renderModal();
    };

    const unlinkBtn = document.getElementById('gs-unlink-btn');
    if (unlinkBtn) {
      unlinkBtn.onclick = () => {
        soundEngine.playTap();
        progress.googleAccount = { linked: false, email: '', displayName: '', lastSyncedAt: 0, driveSynced: false };
        saveProgress(progress);
        m.statusMsg = 'Google account unlinked. Local progress stays safe.';
        renderModal();
      };
    }

    const closeGs = () => {
      soundEngine.playTap();
      state.modal = null;
      syncActiveUiAfterModal();
    };
    document.getElementById('gs-close-x').onclick = closeGs;
    document.getElementById('close-modal').onclick = closeGs;
  }
}

renderScreen();

if ('serviceWorker' in navigator) {
  if (import.meta.env.PROD && !isNativeApp) {
    let swReloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloading) return;
      swReloading = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register(`./sw.js?v=${encodeURIComponent(APP_VERSION)}`)
        .then((reg) => {
          reg.update().catch(() => {});
        })
        .catch(() => {});
    });
  } else {
    const hadController = Boolean(navigator.serviceWorker.controller);
    Promise.allSettled([
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister()))),
      typeof caches !== 'undefined'
        ? caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
        : Promise.resolve()
    ])
      .then(() => {
        if (hadController && !sessionStorage.getItem('cg_native_sw_purged')) {
          sessionStorage.setItem('cg_native_sw_purged', '1');
          window.location.reload();
        }
      })
      .catch(() => {});
  }
}
