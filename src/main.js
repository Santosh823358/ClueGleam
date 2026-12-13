import {
  CHAPTERS,
  LEVELS_PER_CHAPTER,
  TOTAL_CAMPAIGN_LEVELS,
  getInfinityLevel,
  getLevel,
  getLevelKey,
  getNextLevelRef
} from './cases/registry.js';
import { buildDailyPuzzle, getTodayDateKey } from './cases/dailyChallenge.js';
import { fetchContentManifest } from './cases/contentLoader.js';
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
  renderStoreModalHtml,
  renderTrophiesModalHtml
} from './ui/studioViews.js';
import {
  BOARD_THEMES,
  UI_MODES,
  advanceCampaignClear,
  canClaimDailyReward,
  checkNewAchievements,
  claimDailyReward,
  getBrainRank,
  getCurrentPlayTarget,
  initNativeAds,
  isChapterCompleted,
  isChapterUnlocked,
  isLevelUnlocked,
  loadProgress,
  requestRewardedAd,
  resetAllProgress,
  restorePersistentBackupIfNeeded,
  runNativeInterstitialIfReady,
  saveProgress,
  shouldShowInterstitial
} from './services/platform.js';

initNativeAds();

const appEl = document.getElementById('app');

let progress = loadProgress();
soundEngine.setMuted(progress.muted);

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

const initialScreenParam = new URLSearchParams(window.location.search).get('screen');

const state = {
  screen: initialScreenParam === 'home' ? 'home' : 'splash', // 'splash' | 'title' | 'home' | 'chapter' | 'demo' | 'howtoplay' | 'play'
  returnScreen: 'home',
  splashTimer: null,
  browseChapterId: 1,
  browsePage: 0,
  activeLevel: getLevel(1, 1),
  solvedShown: false,
  hintShown: false,
  levelMistakes: 0,
  modal: null,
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
    soundEngine.setMuted(progress.muted);
    applyUiMode(progress.uiMode);
    if (state.screen === 'title' || state.screen === 'home' || state.screen === 'chapter') {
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

fetchContentManifest().then(({ manifest, source }) => {
  if (manifest) {
    state.manifest = manifest;
    state.manifestSource = source;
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
    <div class="splash-shell">
      <div class="splash-card" id="splash-skip-card" title="Tap to continue">
        <div class="badge">✨ Brain &amp; Clue Studio</div>
        <div style="margin-top:16px;">
          <div class="splash-logo-halo">
            <img src="./cluegleam-logo.png" alt="ClueGleam Logo" />
          </div>
        </div>
        <h1 class="splash-title">ClueGleam</h1>
        <p style="margin:0; font-size:0.95rem; font-weight:800; color:var(--muted);">
          Outsmart Every Trap • 2,000+ Logic Levels
        </p>

        <div class="splash-bar-track">
          <div class="splash-bar-fill"></div>
        </div>
        <div style="margin-top:10px; font-size:0.8rem; font-weight:800; color:var(--muted);">
          Loading Brain Lab &amp; Saved Progress...
        </div>

        <div style="margin-top:18px; padding-top:14px; border-top:2px dashed var(--border-ink); font-size:0.8rem; font-weight:800; color:var(--muted);">
          Presented by <b>Santosh Kumar Gupta</b> • Tap anywhere to enter
        </div>
      </div>
    </div>
  `;

  const goTitle = () => {
    if (state.splashTimer) {
      clearTimeout(state.splashTimer);
      state.splashTimer = null;
    }
    if (state.screen === 'splash') {
      state.screen = 'title';
      renderScreen();
    }
  };

  state.splashTimer = setTimeout(goTitle, 1700);
  const card = document.getElementById('splash-skip-card');
  if (card) {
    card.onclick = () => {
      soundEngine.playTap();
      goTitle();
    };
  }
}

function renderTitleScreen() {
  const playTarget = getCurrentPlayTarget(progress);
  const rank = getBrainRank(progress.iq);
  const totalSolved = getTotalSolved();
  const versionLabel = state.manifest?.version || '1.0.0';

  appEl.innerHTML = `
    <div class="title-shell">
      <div class="top-controls" style="width:100%;">
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <span class="iq-pill">🧠 IQ ${progress.iq} • ${rank}</span>
          <span class="coin-pill">🪙 ${progress.coins}</span>
        </div>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <div class="mode-switch" role="group" aria-label="Display Mode">
            ${UI_MODES.map(
              (m) => `<button class="mode-pill-btn ${
                progress.uiMode === m.id ? 'active' : ''
              }" data-ui-mode="${m.id}" title="${m.label} Mode">${m.icon} ${m.label}</button>`
            ).join('')}
          </div>
          <button id="title-settings" class="btn btn-sm">⚙️</button>
        </div>
      </div>

      <div class="title-stage">
        <div class="badge">🎯 Ready to Play</div>
        <div style="margin-top:14px;">
          <div class="splash-logo-halo">
            <img src="./cluegleam-logo.png" alt="ClueGleam Logo" />
          </div>
        </div>
        <h1 class="splash-title" style="margin-top:12px;">ClueGleam</h1>
        <p style="margin:0 auto; max-width:420px; font-weight:800; color:var(--muted); font-size:0.95rem; line-height:1.45;">
          Think outside the box! Tap traps, drag clues, and unlock all 4 progressive chapters.
        </p>

        <div class="float-chip-row">
          <span class="float-chip">🔍 Ch${playTarget.chapterId} • Lvl ${playTarget.levelInChapter}</span>
          <span class="float-chip">🏆 ${totalSolved} / ${TOTAL_CAMPAIGN_LEVELS.toLocaleString()} Solved</span>
          <span class="float-chip">🔑 ${progress.hintsBalance} Hints</span>
        </div>

        <button id="title-play-now" class="btn btn-primary title-cta-play">
          ▶ PLAY NOW • Ch${playTarget.chapterId} Lvl ${playTarget.levelInChapter}
        </button>

        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:6px;">
          <button id="title-open-hub" class="btn btn-blue btn-sm">🗂️ Chapters &amp; All Modes</button>
          <button id="title-how-to-play" class="btn btn-sm">📖 How to Play</button>
          <button id="title-about" class="btn btn-sm">ℹ️ About</button>
        </div>
      </div>

      <div style="font-size:0.8rem; font-weight:800; color:var(--muted); text-align:center; padding-bottom:6px;">
        Created &amp; Published by <b>Santosh Kumar Gupta</b> • ClueGleam v${versionLabel}
      </div>
    </div>
  `;

  appEl.querySelectorAll('.mode-pill-btn').forEach((btn) => {
    btn.onclick = () => {
      soundEngine.playTap();
      setUiMode(btn.dataset.uiMode);
      renderTitleScreen();
    };
  });
  document.getElementById('title-settings').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'settings' };
    renderModal();
  };
  document.getElementById('title-play-now').onclick = () => {
    soundEngine.playPop();
    startCampaignLevel(playTarget.chapterId, playTarget.levelInChapter);
  };
  document.getElementById('title-open-hub').onclick = () => {
    soundEngine.playTap();
    state.screen = 'home';
    renderScreen();
  };
  document.getElementById('title-how-to-play').onclick = () => {
    soundEngine.playTap();
    state.returnScreen = 'title';
    state.screen = 'howtoplay';
    renderScreen();
  };
  document.getElementById('title-about').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'about' };
    renderModal();
  };
}

function renderScreen() {
  if (state.cleanupLevel) {
    state.cleanupLevel();
    state.cleanupLevel = null;
  }
  if (state.screen === 'splash') renderSplash();
  else if (state.screen === 'title') renderTitleScreen();
  else if (state.screen === 'home') renderHome();
  else if (state.screen === 'chapter') renderChapterBrowser();
  else if (state.screen === 'demo') {
    renderDemoLabScreen(appEl, {
      onBack: () => {
        state.screen = 'home';
        renderScreen();
      },
      onPlayShowcase: (chId, lvlNum) => startCampaignLevel(chId, lvlNum, { isDemo: true }),
      onSoundTap: () => soundEngine.playTap(),
      onSoundPop: () => soundEngine.playPop()
    });
  } else if (state.screen === 'howtoplay') {
    renderHowToPlayScreen(appEl, {
      onBack: () => {
        state.screen = state.returnScreen || 'home';
        state.returnScreen = 'home';
        renderScreen();
      },
      onStartFirstLevel: () => {
        const t = getCurrentPlayTarget(progress);
        startCampaignLevel(t.chapterId, t.levelInChapter);
      },
      onSoundTap: () => soundEngine.playTap()
    });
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
  state.activeLevel = getInfinityLevel(progress.infinityStage || 1);
  state.screen = 'play';
  renderScreen();
}

function renderHome() {
  const totalSolved = getTotalSolved();
  const rank = getBrainRank(progress.iq);
  const todayKey = getTodayDateKey();
  const dailyDone = Boolean(progress.dailyCompleted[todayKey]);
  const rewardReady = canClaimDailyReward(progress, todayKey);
  const spinReady = progress.lastSpinDate !== todayKey;
  const playTarget = getCurrentPlayTarget(progress);
  const versionLabel = state.manifest?.version || '1.0.0';
  const upcoming = state.manifest?.upcomingChapters?.[0];

  appEl.innerHTML = `
    <div class="container">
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
          <button id="btn-back-title" class="btn btn-sm" title="Title Screen">🏠 Title</button>
          <button id="btn-shop" class="btn btn-sm">🛒 Store</button>
          <button id="btn-settings" class="btn btn-sm">⚙️</button>
        </div>
      </div>

      <div class="hero">
        <div class="hero-icon">
          <img src="./cluegleam-logo.png" alt="ClueGleam Logo" style="width:82px; height:82px; border-radius:22px; border:3px solid #1e293b; box-shadow:0 4px 0 #1e293b; display:block;" />
        </div>
        <h1>ClueGleam</h1>
        <p>
          <b>${TOTAL_CAMPAIGN_LEVELS.toLocaleString()} Brain Levels</b> across 4 Chapters
          + <b>Infinity Mode</b>, <b>Lucky Spin</b> &amp; <b>Daily Rewards</b>!
        </p>

        <div style="margin-top:16px; display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <button id="btn-continue" class="btn btn-primary" style="padding:12px 24px; font-size:1.02rem;">
            ▶ Play Ch${playTarget.chapterId} • Lvl ${playTarget.levelInChapter}
          </button>
          <button id="btn-infinity" class="btn btn-gold" style="padding:12px 20px;">
            ♾️ Infinity Run (Stage ${progress.infinityStage || 1})
          </button>
          <button id="btn-daily" class="btn btn-blue" style="padding:12px 18px;">
            ${dailyDone ? '📅 Daily IQ ✓' : `📅 Daily IQ • 🔥${progress.dailyStreak}`}
          </button>
        </div>

        <div class="studio-nav">
          <button id="btn-daily-rewards" class="btn btn-sm">
            🎁 Daily Rewards ${rewardReady ? '<span class="notify-dot"></span>' : ''}
          </button>
          <button id="btn-lucky-wheel" class="btn btn-sm">
            🎡 Lucky Spin ${spinReady ? '<span class="notify-dot"></span>' : ''}
          </button>
          <button id="btn-trophies" class="btn btn-sm">🏆 Trophies</button>
          <button id="btn-demo-lab" class="btn btn-sm">🧪 Demo Lab</button>
          <button id="btn-how-to-play" class="btn btn-sm">📖 How to Play</button>
          <button id="btn-about" class="btn btn-sm">ℹ️ About</button>
        </div>

        <div style="margin-top:12px; font-size:0.86rem; color:var(--muted); font-weight:800;">
          Campaign Progress: ${totalSolved} / ${TOTAL_CAMPAIGN_LEVELS.toLocaleString()} Solved
        </div>
      </div>

      <div class="level-grid" style="grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));">
        ${CHAPTERS.map((ch) => {
          const chOpen = isChapterUnlocked(progress, ch.id);
          const chDone = isChapterCompleted(progress, ch.id);
          const solved = getChapterSolvedCount(ch.id);
          const pct = Math.round((solved / ch.totalLevels) * 100);
          const prevSolved = ch.id > 1 ? getChapterSolvedCount(ch.id - 1) : 0;
          const curLvl = Math.min(ch.totalLevels, Math.max(1, progress.chapterUnlocked[ch.id] || 1));
          return `
            <div class="chapter-card ${!chOpen ? 'locked-chapter' : ''}" style="margin-top:0;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <span class="badge">Chapter ${ch.id} • 500 Levels</span>
                ${
                  chDone
                    ? `<span class="badge" style="background:#bbf7d0;">✅ Completed</span>`
                    : chOpen
                      ? `<span style="font-weight:900; font-size:0.86rem; color:#0284c7;">${solved} / 500</span>`
                      : `<span class="badge" style="background:#e2e8f0; color:#475569;">🔒 Locked</span>`
                }
              </div>
              <h3 style="margin:10px 0 4px;">${ch.title.replace(/^Chapter \d+:\s*/, '')}</h3>
              <div style="font-size:0.85rem; color:var(--muted); font-weight:700;">
                ${
                  chOpen
                    ? ch.subtitle
                    : `🔒 Complete Chapter ${ch.id - 1} (${prevSolved}/500) to unlock`
                }
              </div>
              <div class="progress-wrap"><div class="progress-fill" style="width:${pct}%"></div></div>

              <div style="display:flex; gap:10px; margin-top:14px;">
                ${
                  chOpen
                    ? `<button class="btn btn-primary btn-sm ch-play" data-ch="${ch.id}" data-lvl="${curLvl}" style="flex:1;">
                        ▶ Play Lvl ${curLvl}
                      </button>
                      <button class="btn btn-sm ch-browse" data-ch="${ch.id}">Browse 1–500</button>`
                    : `<button class="btn btn-sm ch-locked" data-ch="${ch.id}" style="flex:1; background:#e2e8f0; color:#475569;">
                        🔒 Complete Chapter ${ch.id - 1} to Unlock
                      </button>`
                }
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="updates-footer">
        <div>
          <span class="badge">Version v${versionLabel}</span>
          <div style="margin-top:6px; font-weight:800; font-size:0.9rem;">
            ${
              upcoming
                ? `🚀 Next Update Ready: <b>${upcoming.title}</b> (${upcoming.plannedLevels} Levels)`
                : '🚀 Modular Update Engine Active — New chapters deploy cleanly!'
            }
          </div>
          <div style="margin-top:4px; font-size:0.78rem; font-weight:800; color:var(--muted);">
            Created &amp; Published by <b>Santosh Kumar Gupta</b>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button id="btn-about-footer" class="btn btn-sm">ℹ️ About</button>
          <button id="btn-updates-info" class="btn btn-sm">What’s New</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-hint-vault').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'hintVault' };
    renderModal();
  };
  document.getElementById('btn-daily-rewards').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'dailyRewards' };
    renderModal();
  };
  document.getElementById('btn-lucky-wheel').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'luckyWheel' };
    renderModal();
  };
  document.getElementById('btn-trophies').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'trophies' };
    renderModal();
  };
  document.getElementById('btn-demo-lab').onclick = () => {
    soundEngine.playTap();
    state.screen = 'demo';
    renderScreen();
  };
  document.getElementById('btn-how-to-play').onclick = () => {
    soundEngine.playTap();
    state.returnScreen = 'home';
    state.screen = 'howtoplay';
    renderScreen();
  };
  document.getElementById('btn-about').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'about' };
    renderModal();
  };
  document.getElementById('btn-about-footer').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'about' };
    renderModal();
  };
  document.getElementById('btn-updates-info').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'updates' };
    renderModal();
  };
  appEl.querySelectorAll('.mode-pill-btn').forEach((btn) => {
    btn.onclick = () => {
      soundEngine.playTap();
      setUiMode(btn.dataset.uiMode);
      renderHome();
    };
  });
  document.getElementById('btn-back-title').onclick = () => {
    soundEngine.playTap();
    state.screen = 'title';
    renderScreen();
  };
  document.getElementById('btn-shop').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'shop' };
    renderModal();
  };
  document.getElementById('btn-settings').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'settings' };
    renderModal();
  };
  document.getElementById('btn-continue').onclick = () => {
    soundEngine.playTap();
    startCampaignLevel(playTarget.chapterId, playTarget.levelInChapter);
  };
  document.getElementById('btn-infinity').onclick = () => {
    soundEngine.playTap();
    startInfinity();
  };
  document.getElementById('btn-daily').onclick = () => {
    soundEngine.playTap();
    state.activeLevel = buildDailyPuzzle(todayKey, state.manifest?.bonusDailyBank || []);
    state.screen = 'play';
    renderScreen();
  };

  appEl.querySelectorAll('.ch-play').forEach((btn) => {
    btn.onclick = () => {
      soundEngine.playTap();
      startCampaignLevel(Number(btn.dataset.ch), Number(btn.dataset.lvl));
    };
  });

  appEl.querySelectorAll('.ch-browse').forEach((btn) => {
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
      const unlocked = progress.chapterUnlocked[state.browseChapterId] || 1;
      state.browsePage = Math.floor((unlocked - 1) / 50);
      state.screen = 'chapter';
      renderScreen();
    };
  });

  appEl.querySelectorAll('.ch-locked').forEach((btn) => {
    btn.onclick = () => {
      soundEngine.playBuzz();
      state.modal = { type: 'lockedChapter', chapterId: Number(btn.dataset.ch) };
      renderModal();
    };
  });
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
  const totalPages = Math.ceil(ch.totalLevels / 50);
  const startNum = state.browsePage * 50 + 1;
  const endNum = Math.min(ch.totalLevels, startNum + 49);

  appEl.innerHTML = `
    <div class="container">
      <div class="top-controls">
        <button id="btn-back-home" class="btn btn-sm">← All Chapters</button>
        <span class="iq-pill">${ch.title}</span>
        <span class="badge">${solved} / 500 Solved</span>
      </div>

      <div class="page-tabs">
        ${Array.from({ length: totalPages }, (_, p) => {
          const s = p * 50 + 1;
          const e = Math.min(ch.totalLevels, s + 49);
          const active = p === state.browsePage;
          return `<button class="btn btn-sm ${active ? 'btn-gold' : ''} page-btn" data-p="${p}">${s}–${e}</button>`;
        }).join('')}
      </div>

      <div class="num-grid">
        ${Array.from({ length: endNum - startNum + 1 }, (_, i) => {
          const num = startNum + i;
          const key = getLevelKey(ch.id, num);
          const val = progress.completed[key];
          const done = Boolean(val);
          const stars = typeof val === 'number' ? '★'.repeat(val) : done ? '★★★' : '';
          const open = isLevelUnlocked(progress, ch.id, num);
          return `
            <button class="num-tile ${done ? 'done' : ''} ${!open ? 'locked' : ''}" data-n="${num}">
              <span>${done ? '✅' : open ? '▶' : '🔒'}</span>
              <span>Lvl ${num}</span>
              ${stars ? `<span style="font-size:0.65rem; color:#ca8a04;">${stars}</span>` : ''}
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  document.getElementById('btn-back-home').onclick = () => {
    soundEngine.playTap();
    state.screen = 'home';
    renderScreen();
  };

  appEl.querySelectorAll('.page-btn').forEach((b) => {
    b.onclick = () => {
      soundEngine.playTap();
      state.browsePage = Number(b.dataset.p);
      renderChapterBrowser();
    };
  });

  appEl.querySelectorAll('.num-tile').forEach((tile) => {
    tile.onclick = () => {
      const num = Number(tile.dataset.n);
      if (!isLevelUnlocked(progress, ch.id, num)) {
        soundEngine.playBuzz();
        state.modal = { type: 'locked', chapterId: ch.id, levelNum: num };
        renderModal();
        return;
      }
      soundEngine.playTap();
      startCampaignLevel(ch.id, num);
    };
  });
}

function renderPlay() {
  const lvl = state.activeLevel;
  state.solvedShown = false;
  state.hintShown = false;
  state.levelMistakes = 0;

  const badgeLabel = lvl.isDaily
    ? 'Daily IQ'
    : lvl.isInfinity
      ? `♾️ Stage ${lvl.stageNum}`
      : lvl.isDemo
        ? `🧪 Demo • Ch${lvl.chapterId} Lvl ${lvl.levelInChapter}`
        : `Ch${lvl.chapterId} • Lvl ${lvl.levelInChapter}/500`;

  appEl.innerHTML = `
    <div class="play-shell">
      <div class="play-header">
        <div style="display:flex; align-items:center; gap:8px;">
          <button id="btn-back" class="btn btn-sm">← Menu</button>
          <span class="badge">${badgeLabel}</span>
        </div>

        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <span class="coin-pill">🪙 ${progress.coins}</span>
          <button id="btn-help-play" class="btn btn-sm" title="How to Play">❓</button>
          <button id="btn-reset" class="btn btn-sm" title="Restart">↺</button>
          <button id="btn-mode-play" class="btn btn-sm" title="Switch Display Mode (Sky / White / Black)">
            ${(UI_MODES.find((m) => m.id === progress.uiMode) || UI_MODES[0]).icon}
          </button>
          <button id="btn-mute-play" class="btn btn-sm">${progress.muted ? '🔇' : '🔊'}</button>
          ${!lvl.isDaily && !lvl.isDemo ? `<button id="btn-skip" class="btn btn-sm">⏭ Skip</button>` : ''}
          <button id="btn-hint" class="btn btn-gold btn-sm">
            <span id="header-key-icon">🔑</span> <span id="hint-btn-text">Hint (${progress.hintsBalance})</span>
          </button>
        </div>
      </div>

      <div class="prompt-card">
        <div class="prompt-title">${lvl.tag} • ${lvl.title}</div>
        <div class="prompt-text">${lvl.prompt}</div>
      </div>

      <div class="stage-viewport" id="stage-viewport">
        <div class="stage-frame theme-${progress.activeTheme || 'sketch'}" id="stage-frame"></div>
      </div>

      <div id="toast-bar" class="toast-bar">
        👆 Drag, tap, or inspect objects inside the scene to solve!
      </div>

      <div id="hint-slot"></div>
    </div>
    <div id="modal-root"></div>
  `;

  const viewport = document.getElementById('stage-viewport');
  const stage = document.getElementById('stage-frame');
  const toastBar = document.getElementById('toast-bar');
  const headerKeyEl = document.getElementById('header-key-icon');

  const updateScale = () => {
    const availW = Math.min(viewport.clientWidth, 560);
    const scale = Math.min(1, availW / 540);
    state.stageScale = scale;
    stage.style.transform = `scale(${scale})`;
    viewport.style.height = `${Math.round(400 * scale) + 10}px`;
  };
  updateScale();
  window.onresize = updateScale;

  const toast = (msg) => {
    toastBar.textContent = msg;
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
      soundEngine.playBuzz();
    }
  };

  // Gentle auto-nudge on Level 1-1 after 6 seconds if player hasn't solved yet
  let idleNudgeTimer = null;
  if (lvl.chapterId === 1 && lvl.levelInChapter === 1) {
    idleNudgeTimer = setTimeout(() => {
      if (!state.solvedShown) {
        toast('💡 Tip: Drag the yellow "DARK" word box into the Trash bin!');
      }
    }, 6000);
  }

  const win = () => {
    if (state.solvedShown) return;
    state.solvedShown = true;
    if (idleNudgeTimer) clearTimeout(idleNudgeTimer);
    soundEngine.playVictory();
    launchConfetti();

    const stars =
      state.levelMistakes === 0 && !state.hintShown
        ? 3
        : state.levelMistakes <= 2
          ? 2
          : 1;

    let iqGain = 0;
    let coinsGain = 15;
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
      unlockedNextChapter = res.unlockedNextChapter;
    }

    progress.coins += coinsGain;
    saveProgress(progress);

    const unlockedAchs = checkNewAchievements(progress);
    unlockedAchs.forEach((a, idx) => {
      setTimeout(() => showAchievementBanner(a), 600 + idx * 900);
    });

    setTimeout(() => {
      state.modal = {
        type: 'victory',
        lvl,
        iqGain,
        coinsGain,
        stars,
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

  state.cleanupLevel = () => {
    if (idleNudgeTimer) clearTimeout(idleNudgeTimer);
    if (typeof cleanup === 'function') cleanup();
  };

  document.getElementById('btn-back').onclick = () => {
    if (lvl.isDemo) {
      state.screen = 'demo';
    } else {
      state.screen = lvl.isDaily || lvl.isInfinity ? 'home' : 'chapter';
      state.browseChapterId = lvl.chapterId || 1;
    }
    renderScreen();
  };
  document.getElementById('btn-help-play').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'quickHelp' };
    renderModal();
  };
  document.getElementById('btn-reset').onclick = () => {
    soundEngine.playTap();
    renderPlay();
  };
  document.getElementById('btn-mode-play').onclick = () => {
    const idx = UI_MODES.findIndex((m) => m.id === progress.uiMode);
    const next = UI_MODES[(idx + 1) % UI_MODES.length];
    soundEngine.playTap();
    setUiMode(next.id);
    document.getElementById('btn-mode-play').textContent = next.icon;
  };
  document.getElementById('btn-mute-play').onclick = () => {
    progress.muted = !progress.muted;
    soundEngine.setMuted(progress.muted);
    saveProgress(progress);
    document.getElementById('btn-mute-play').textContent = progress.muted ? '🔇' : '🔊';
  };

  const skipBtn = document.getElementById('btn-skip');
  if (skipBtn) {
    skipBtn.onclick = () => {
      requestRewardedAd(
        () => {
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
          state.modal = { type: 'ad', onReward, label };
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
    const { lvl, iqGain, coinsGain, stars, doubled, unlockedNextChapter } = m;
    const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    const nextRef =
      !lvl.isDaily && !lvl.isInfinity
        ? getNextLevelRef(lvl.chapterId, lvl.levelInChapter)
        : null;

    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge" style="margin-bottom:6px;">🎉 CLUE SOLVED!</div>
          ${
            unlockedNextChapter
              ? `<div class="badge" style="background:#bbf7d0; margin-bottom:8px;">🎊 CHAPTER ${lvl.chapterId} COMPLETE! Chapter ${unlockedNextChapter} Unlocked!</div>`
              : ''
          }
          <h2 style="margin:4px 0;">${lvl.title}</h2>
          <div class="star-row">${starStr}</div>
          <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:6px 0;">
            <span class="coin-pill">+${coinsGain} 🪙</span>
            ${iqGain > 0 ? `<span class="iq-pill">+${iqGain} IQ • ${progress.iq}</span>` : ''}
          </div>
          <p style="color:var(--muted); font-weight:700; line-height:1.45; margin:8px 0;">${lvl.winLine}</p>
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
            soundEngine.playVictory();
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
        navigator.clipboard?.writeText(text).catch(() => {});
        chalBtn.textContent = 'Challenge Copied! Share on WhatsApp ✓';
      };
    }

    const shareBtn = document.getElementById('btn-share-daily');
    if (shareBtn) {
      shareBtn.onclick = () => {
        const text = `🔍 ClueGleam Daily IQ (${lvl.dateKey})\n${starStr} • 🧠 IQ: ${
          progress.iq
        } (${getBrainRank(progress.iq)})\nStreak: ${progress.dailyStreak}🔥`;
        navigator.clipboard?.writeText(text).catch(() => {});
        shareBtn.textContent = 'Copied to Clipboard! ✓';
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
          <div class="badge">AdMob Interstitial Hook</div>
          <h2 style="margin:10px 0 6px;">Quick Sponsored Break</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.9rem;">
            On Play Store, a brief ad plays here once every 3 levels (unless VIP No-Ads is active).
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
      state.spinState.lastMsg = 'Spinning...';
      renderModal();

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
        renderModal();
      }, 2650);
    };

    const freeBtn = document.getElementById('btn-spin-free');
    if (freeBtn) freeBtn.onclick = () => runSpin(true);

    const adSpinBtn = document.getElementById('btn-spin-ad');
    if (adSpinBtn) {
      adSpinBtn.onclick = () => {
        requestRewardedAd(
          () => {
            state.modal = { type: 'luckyWheel' };
            runSpin(false);
          },
          (onReward, label) => {
            state.modal = { type: 'ad', onReward, label };
            renderModal();
          },
          'Extra Lucky Spin'
        );
      };
    }

    document.getElementById('close-modal').onclick = () => {
      if (state.spinState.spinning) return;
      state.modal = null;
      renderScreen();
    };
  } else if (m.type === 'trophies') {
    root.innerHTML = renderTrophiesModalHtml(progress);
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderModal();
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
      renderScreen();
    };
  } else if (m.type === 'hintVault') {
    root.innerHTML = renderHintVaultModalHtml(progress);
    document.getElementById('hv-watch-ad').onclick = () => {
      state.modal = {
        type: 'ad',
        label: 'Unlock +3 Hints',
        onReward: () => {
          progress.hintsBalance += 3;
          saveProgress(progress);
          soundEngine.playPop();
          state.modal = { type: 'hintVault' };
          renderScreen();
        }
      };
      renderModal();
    };
    const buyCoinBtn = document.getElementById('hv-buy-coins');
    if (buyCoinBtn) {
      buyCoinBtn.onclick = () => {
        if (progress.coins < 100) return;
        progress.coins -= 100;
        progress.hintsBalance += 3;
        saveProgress(progress);
        soundEngine.playPop();
        renderModal();
      };
    }
    document.getElementById('hv-daily-reward').onclick = () => {
      state.modal = { type: 'dailyRewards' };
      renderModal();
    };
    document.getElementById('hv-open-store').onclick = () => {
      state.modal = { type: 'shop' };
      renderModal();
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderScreen();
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
  } else if (m.type === 'updates') {
    const notes = state.manifest?.releaseNotes || [
      '2,000 Progressive Campaign Levels (4 × 500)',
      'Endless Infinity Mode, Lucky Spin & Daily IQ',
      '7-Day Daily Rewards, Hint Vault, Trophies & Themes'
    ];
    const bonusCount = state.manifest?.bonusDailyBank?.length || 0;
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">🚀 Live OTA Updates</div>
          <h2 style="margin:10px 0 4px;">ClueGleam v${state.manifest?.version || '1.0.0'}</h2>
          <div style="font-size:0.78rem; font-weight:800; color:#16a34a; margin-bottom:8px;">
            Sync Status: ${state.manifestSource === 'live-ota' ? '🟢 Live OTA Connected' : '📦 Offline Bundle'} • ${bonusCount} Bonus Daily Riddles
          </div>
          <ul style="text-align:left; color:var(--muted); font-weight:700; font-size:0.86rem; padding-left:20px; line-height:1.5;">
            ${notes.map((n) => `<li>${n}</li>`).join('')}
          </ul>
          <p style="font-size:0.82rem; color:#0284c7; font-weight:800;">
            New puzzles &amp; announcements pushed to GitHub sync automatically to already-installed apps!
          </p>
          <div class="modal-actions">
            <button id="btn-check-ota" class="btn btn-blue">🔄 Check for Live Updates</button>
            <button id="close-modal" class="btn btn-primary">Close</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('btn-check-ota').onclick = async () => {
      const btn = document.getElementById('btn-check-ota');
      btn.textContent = 'Checking...';
      btn.disabled = true;
      const res = await fetchContentManifest(true);
      if (res.manifest) {
        state.manifest = res.manifest;
        state.manifestSource = res.source;
      }
      soundEngine.playPop();
      renderModal();
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'privacy') {
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:460px; text-align:left;">
          <div class="badge">📄 Privacy &amp; Security</div>
          <h2 style="margin:10px 0 6px;">ClueGleam Privacy Policy</h2>
          <div style="font-size:0.85rem; color:var(--muted); font-weight:700; line-height:1.5; max-height:260px; overflow-y:auto;">
            <p><b>1. Local Save Integrity:</b> Game progress, IQ, coins, and unlocked themes are stored locally on your device with integrity checks. No personal accounts or private data are collected.</p>
            <p><b>2. Advertising (Google AdMob):</b> Free tiers display optional Rewarded Video Ads and periodic Interstitial Ads via Google AdMob.</p>
            <p><b>3. In-App Purchases:</b> Store bundles are processed securely via Google Play Billing. ClueGleam never sees or stores payment details.</p>
            <p><b>4. Developer &amp; Publisher:</b> Created by <b>Santosh Kumar Gupta</b>.</p>
          </div>
          <div class="modal-actions">
            <button id="close-modal" class="btn btn-primary">Back</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('close-modal').onclick = () => {
      state.modal = { type: m.returnTo || 'settings' };
      renderModal();
    };
  } else if (m.type === 'ad') {
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">Rewarded Ad Preview</div>
          <h2 style="margin:10px 0 6px;">${m.label || 'Unlock Reward'}</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.9rem;">
            On Play Store, watching a short Rewarded Ad grants this reward instantly.
          </p>
          <div class="modal-actions">
            <button id="btn-sim-ad" class="btn btn-gold">▶ Watch Demo Ad &amp; Claim</button>
            <button id="btn-cancel-ad" class="btn">Cancel</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('btn-sim-ad').onclick = () => {
      state.modal = null;
      m.onReward();
    };
    document.getElementById('btn-cancel-ad').onclick = () => {
      state.modal = m.returnTo || null;
      renderModal();
    };
  } else if (m.type === 'shop') {
    root.innerHTML = renderStoreModalHtml(progress);
    document.getElementById('buy-noads').onclick = () => {
      progress.adsRemoved = true;
      saveProgress(progress);
      soundEngine.playVictory();
      state.modal = null;
      renderScreen();
    };
    document.getElementById('buy-starter').onclick = () => {
      progress.hintsBalance += 15;
      progress.coins += 500;
      saveProgress(progress);
      soundEngine.playVictory();
      launchConfetti();
      renderModal();
    };
    document.getElementById('buy-hints-coins').onclick = () => {
      if (progress.coins < 100) return;
      progress.coins -= 100;
      progress.hintsBalance += 3;
      saveProgress(progress);
      soundEngine.playPop();
      renderModal();
    };
    root.querySelectorAll('.theme-buy-btn').forEach((btn) => {
      btn.onclick = () => {
        const th = BOARD_THEMES.find((x) => x.id === btn.dataset.th);
        if (!th) return;
        if (progress.ownedThemes.includes(th.id)) {
          progress.activeTheme = th.id;
          saveProgress(progress);
          soundEngine.playTap();
          renderModal();
        } else if (progress.coins >= th.cost) {
          progress.coins -= th.cost;
          progress.ownedThemes.push(th.id);
          progress.activeTheme = th.id;
          saveProgress(progress);
          soundEngine.playPop();
          renderModal();
        } else {
          soundEngine.playBuzz();
        }
      };
    });
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderScreen();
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
          <div class="star-row">${starStr}</div>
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
  }
}

renderScreen();

if ('serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  } else {
    navigator.serviceWorker
      .getRegistrations()
      .then((regs) => regs.forEach((r) => r.unregister()))
      .catch(() => {});
  }
}
