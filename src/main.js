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
  renderDailyRewardsModalHtml,
  renderDemoLabScreen,
  renderHintVaultModalHtml,
  renderHowToPlayScreen
} from './ui/studioViews.js';
import {
  canClaimDailyReward,
  claimDailyReward,
  getBrainRank,
  loadProgress,
  requestRewardedAd,
  resetAllProgress,
  saveProgress
} from './services/platform.js';

const appEl = document.getElementById('app');

let progress = loadProgress();
soundEngine.setMuted(progress.muted);

const state = {
  screen: 'home', // 'home' | 'chapter' | 'demo' | 'howtoplay' | 'play'
  browseChapterId: 1,
  browsePage: 0,
  activeLevel: getLevel(1, 1),
  solvedShown: false,
  hintShown: false,
  modal: null,
  cleanupLevel: null,
  stageScale: 1,
  manifest: null
};

fetchContentManifest().then((m) => {
  if (m) {
    state.manifest = m;
    if (state.screen === 'home') renderHome();
  }
});

function getTotalSolved() {
  return Object.keys(progress.completed).length;
}

function getChapterSolvedCount(chapterId) {
  const prefix = `ch${chapterId}-`;
  return Object.keys(progress.completed).filter((k) => k.startsWith(prefix)).length;
}

function isLevelUnlocked(chapterId, levelInChapter) {
  return (
    progress.unlockAllPreview ||
    levelInChapter <= (progress.chapterUnlocked[chapterId] || 1)
  );
}

function renderScreen() {
  if (state.cleanupLevel) {
    state.cleanupLevel();
    state.cleanupLevel = null;
  }
  if (state.screen === 'home') renderHome();
  else if (state.screen === 'chapter') renderChapterBrowser();
  else if (state.screen === 'demo') {
    renderDemoLabScreen(appEl, {
      onBack: () => {
        state.screen = 'home';
        renderScreen();
      },
      onPlayShowcase: (chId, lvlNum) => startCampaignLevel(chId, lvlNum),
      onSoundTap: () => soundEngine.playTap(),
      onSoundPop: () => soundEngine.playPop()
    });
  } else if (state.screen === 'howtoplay') {
    renderHowToPlayScreen(appEl, {
      onBack: () => {
        state.screen = 'home';
        renderScreen();
      },
      onStartFirstLevel: () => startCampaignLevel(1, 1),
      onSoundTap: () => soundEngine.playTap()
    });
  } else {
    renderPlay();
  }

  renderModal();
}

function startCampaignLevel(chapterId, levelInChapter) {
  const lvl = getLevel(chapterId, levelInChapter);
  if (!lvl) return;
  state.activeLevel = lvl;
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
  const ch1Next = Math.min(LEVELS_PER_CHAPTER, progress.chapterUnlocked[1] || 1);
  const versionLabel = state.manifest?.version || '1.0.0';
  const upcoming = state.manifest?.upcomingChapters?.[0];

  appEl.innerHTML = `
    <div class="container">
      <div class="top-controls">
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <span class="iq-pill">🧠 IQ ${progress.iq} • ${rank}</span>
          <button id="btn-hint-vault" class="btn btn-gold btn-sm">🔑 ${progress.hintsBalance} Hints</button>
          ${progress.adsRemoved ? `<span class="badge" style="background:#bbf7d0;">VIP • No Ads</span>` : ''}
        </div>
        <div style="display:flex; gap:8px;">
          <button id="btn-shop" class="btn btn-sm">🛒 Store</button>
          <button id="btn-settings" class="btn btn-sm">⚙️ Settings</button>
        </div>
      </div>

      <div class="hero">
        <div class="hero-icon">💡</div>
        <h1>OUTSMART</h1>
        <p>
          <b>${TOTAL_CAMPAIGN_LEVELS.toLocaleString()} Brain Levels</b> across 4 Chapters
          (500 Levels each) + <b>Infinity Mode</b>, <b>Daily Rewards</b> &amp; <b>Demo Lab</b>!
        </p>

        <div style="margin-top:16px; display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <button id="btn-continue" class="btn btn-primary" style="padding:12px 24px; font-size:1.02rem;">
            ▶ Play Ch1 • Lvl ${ch1Next}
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
          <button id="btn-demo-lab" class="btn btn-sm">🧪 Try Demo Lab</button>
          <button id="btn-how-to-play" class="btn btn-sm">📖 How to Play</button>
        </div>

        <div style="margin-top:12px; font-size:0.86rem; color:var(--muted); font-weight:800;">
          Campaign Progress: ${totalSolved} / ${TOTAL_CAMPAIGN_LEVELS.toLocaleString()} Solved
        </div>
      </div>

      <div class="level-grid" style="grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));">
        ${CHAPTERS.map((ch) => {
          const solved = getChapterSolvedCount(ch.id);
          const pct = Math.round((solved / ch.totalLevels) * 100);
          const curLvl = Math.min(ch.totalLevels, progress.chapterUnlocked[ch.id] || 1);
          return `
            <div class="chapter-card" style="margin-top:0;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <span class="badge">Chapter ${ch.id} • 500 Levels</span>
                <span style="font-weight:900; font-size:0.86rem; color:#0284c7;">${solved} / 500</span>
              </div>
              <h3 style="margin:10px 0 4px;">${ch.title.replace(/^Chapter \d+:\s*/, '')}</h3>
              <div style="font-size:0.85rem; color:var(--muted); font-weight:700;">${ch.subtitle}</div>
              <div class="progress-wrap"><div class="progress-fill" style="width:${pct}%"></div></div>

              <div style="display:flex; gap:10px; margin-top:14px;">
                <button class="btn btn-primary btn-sm ch-play" data-ch="${ch.id}" data-lvl="${curLvl}" style="flex:1;">
                  ▶ Play Lvl ${curLvl}
                </button>
                <button class="btn btn-sm ch-browse" data-ch="${ch.id}">Browse 1–500</button>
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
        </div>
        <button id="btn-updates-info" class="btn btn-sm">What’s New</button>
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
  document.getElementById('btn-demo-lab').onclick = () => {
    soundEngine.playTap();
    state.screen = 'demo';
    renderScreen();
  };
  document.getElementById('btn-how-to-play').onclick = () => {
    soundEngine.playTap();
    state.screen = 'howtoplay';
    renderScreen();
  };
  document.getElementById('btn-updates-info').onclick = () => {
    soundEngine.playTap();
    state.modal = { type: 'updates' };
    renderModal();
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
    startCampaignLevel(1, ch1Next);
  };
  document.getElementById('btn-infinity').onclick = () => {
    soundEngine.playTap();
    startInfinity();
  };
  document.getElementById('btn-daily').onclick = () => {
    soundEngine.playTap();
    state.activeLevel = buildDailyPuzzle(todayKey);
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
      soundEngine.playTap();
      state.browseChapterId = Number(btn.dataset.ch);
      const unlocked = progress.chapterUnlocked[state.browseChapterId] || 1;
      state.browsePage = Math.floor((unlocked - 1) / 50);
      state.screen = 'chapter';
      renderScreen();
    };
  });
}

function renderChapterBrowser() {
  const ch = CHAPTERS.find((c) => c.id === state.browseChapterId) || CHAPTERS[0];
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
          const done = Boolean(progress.completed[key]);
          const open = isLevelUnlocked(ch.id, num);
          return `
            <button class="num-tile ${done ? 'done' : ''} ${!open ? 'locked' : ''}" data-n="${num}">
              <span>${done ? '✅' : open ? '▶' : '🔒'}</span>
              <span>Lvl ${num}</span>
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
      if (!isLevelUnlocked(ch.id, num)) {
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

  const badgeLabel = lvl.isDaily
    ? 'Daily IQ'
    : lvl.isInfinity
      ? `♾️ Stage ${lvl.stageNum}`
      : `Ch${lvl.chapterId} • Lvl ${lvl.levelInChapter}/500`;

  appEl.innerHTML = `
    <div class="play-shell">
      <div class="play-header">
        <div style="display:flex; align-items:center; gap:8px;">
          <button id="btn-back" class="btn btn-sm">← Menu</button>
          <span class="badge">${badgeLabel}</span>
        </div>

        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <span class="iq-pill">🧠 ${progress.iq}</span>
          <button id="btn-help-play" class="btn btn-sm" title="How to Play">❓</button>
          <button id="btn-reset" class="btn btn-sm" title="Restart">↺</button>
          <button id="btn-mute-play" class="btn btn-sm">${progress.muted ? '🔇' : '🔊'}</button>
          ${!lvl.isDaily ? `<button id="btn-skip" class="btn btn-sm">⏭ Skip</button>` : ''}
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
        <div class="stage-frame" id="stage-frame"></div>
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

  const win = () => {
    if (state.solvedShown) return;
    state.solvedShown = true;
    soundEngine.playVictory();
    launchConfetti();

    let iqGain = 0;
    if (lvl.isDaily) {
      const dk = lvl.dateKey;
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
      progress.iq += iqGain;
      progress.infinityStage = Math.max(progress.infinityStage || 1, lvl.stageNum + 1);
    } else {
      if (!progress.completed[lvl.key]) {
        progress.completed[lvl.key] = true;
        iqGain = 10;
        progress.iq += iqGain;
      }
      const curUnlocked = progress.chapterUnlocked[lvl.chapterId] || 1;
      if (lvl.levelInChapter >= curUnlocked && lvl.levelInChapter < LEVELS_PER_CHAPTER) {
        progress.chapterUnlocked[lvl.chapterId] = lvl.levelInChapter + 1;
      }
    }
    saveProgress(progress);

    setTimeout(() => {
      state.modal = { type: 'victory', lvl, iqGain };
      renderModal();
    }, 450);
  };

  const cleanup = lvl.mount({
    level: lvl,
    stage,
    headerKeyEl,
    getScale: () => state.stageScale,
    sound: soundEngine,
    toast,
    win
  });

  if (typeof cleanup === 'function') {
    state.cleanupLevel = cleanup;
  }

  document.getElementById('btn-back').onclick = () => {
    state.screen = lvl.isDaily || lvl.isInfinity ? 'home' : 'chapter';
    state.browseChapterId = lvl.chapterId || 1;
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
          const curUnlocked = progress.chapterUnlocked[lvl.chapterId] || 1;
          if (lvl.levelInChapter >= curUnlocked && lvl.levelInChapter < LEVELS_PER_CHAPTER) {
            progress.chapterUnlocked[lvl.chapterId] = lvl.levelInChapter + 1;
          }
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
    const { lvl, iqGain } = m;
    const nextRef =
      !lvl.isDaily && !lvl.isInfinity
        ? getNextLevelRef(lvl.chapterId, lvl.levelInChapter)
        : null;

    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge" style="margin-bottom:8px;">🎉 OUTSMARTED!</div>
          <h2 style="margin:6px 0;">${lvl.title}</h2>
          ${
            iqGain > 0
              ? `<div style="margin:6px 0;"><span class="iq-pill">+${iqGain} IQ • Total ${progress.iq} (${getBrainRank(
                  progress.iq
                )})</span></div>`
              : ''
          }
          <p style="color:var(--muted); font-weight:700; line-height:1.45;">${lvl.winLine}</p>
          <div class="modal-actions">
            ${
              lvl.isDaily
                ? `<button id="btn-share-daily" class="btn btn-gold">📋 Share Daily IQ Card</button>`
                : lvl.isInfinity
                  ? `<button id="btn-next-inf" class="btn btn-primary">Next: Stage ${
                      lvl.stageNum + 1
                    } →</button>`
                  : nextRef
                    ? `<button id="btn-next" class="btn btn-primary">Next: Ch${nextRef.chapterId} • Lvl ${nextRef.levelInChapter} →</button>`
                    : `<button id="btn-go-inf" class="btn btn-gold">♾️ Enter Infinity Mode!</button>`
            }
            <button id="btn-replay" class="btn">Replay</button>
            <button id="btn-menu" class="btn">Home</button>
          </div>
        </div>
      </div>
    `;

    const shareBtn = document.getElementById('btn-share-daily');
    if (shareBtn) {
      shareBtn.onclick = () => {
        const text = `💡 OUTSMART Daily IQ (${lvl.dateKey})\nSolved! 🧠 IQ: ${progress.iq} (${getBrainRank(
          progress.iq
        )})\nStreak: ${progress.dailyStreak}🔥`;
        navigator.clipboard?.writeText(text).catch(() => {});
        shareBtn.textContent = 'Copied to Clipboard! ✓';
      };
    }

    const nextBtn = document.getElementById('btn-next');
    if (nextBtn && nextRef) {
      nextBtn.onclick = () => {
        state.modal = null;
        startCampaignLevel(nextRef.chapterId, nextRef.levelInChapter);
      };
    }
    const nextInfBtn = document.getElementById('btn-next-inf');
    if (nextInfBtn) {
      nextInfBtn.onclick = () => {
        state.modal = null;
        state.activeLevel = getInfinityLevel(lvl.stageNum + 1);
        renderScreen();
      };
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
  } else if (m.type === 'dailyRewards') {
    root.innerHTML = renderDailyRewardsModalHtml(progress);
    const claimBtn = document.getElementById('claim-daily-btn');
    if (claimBtn) {
      claimBtn.onclick = () => {
        const reward = claimDailyReward(progress, getTodayDateKey());
        if (reward) {
          soundEngine.playVictory();
          launchConfetti();
          renderModal();
        }
      };
    }
    document.getElementById('open-daily-iq-from-rew').onclick = () => {
      state.modal = null;
      state.activeLevel = buildDailyPuzzle(getTodayDateKey());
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
            • <b>Stuck?</b> Tap <b>🔑 Hint</b> in the top bar anytime.
          </p>
          <div class="modal-actions">
            <button id="close-modal" class="btn btn-primary">Got It!</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'updates') {
    const notes = state.manifest?.releaseNotes || [
      '2,000 Progressive Campaign Levels (4 × 500)',
      'Endless Infinity Mode & Daily IQ',
      '7-Day Daily Rewards, Hint Vault & Demo Lab'
    ];
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">🚀 Live Updates &amp; Roadmap</div>
          <h2 style="margin:10px 0 6px;">OUTSMART v${state.manifest?.version || '1.0.0'}</h2>
          <ul style="text-align:left; color:var(--muted); font-weight:700; font-size:0.88rem; padding-left:20px; line-height:1.55;">
            ${notes.map((n) => `<li>${n}</li>`).join('')}
          </ul>
          <p style="font-size:0.84rem; color:#0284c7; font-weight:800;">
            Future updates add new 500-level chapters via content-manifest &amp; modular case files without touching saved progress!
          </p>
          <div class="modal-actions">
            <button id="close-modal" class="btn btn-primary">Awesome!</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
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
      renderModal();
      m.onReward();
    };
    document.getElementById('btn-cancel-ad').onclick = () => {
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'shop') {
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">OUTSMART Store (IAP Ready)</div>
          <h2 style="margin:10px 0 6px;">Power-Ups &amp; VIP</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.88rem;">
            Current Balance: <b>🔑 ${progress.hintsBalance} Hints</b>
          </p>
          <div class="modal-actions">
            <button id="buy-noads" class="btn btn-primary" ${progress.adsRemoved ? 'disabled' : ''}>
              ${progress.adsRemoved ? '✓ Ads Removed (Active)' : '🚫 Remove Forced Ads ($2.99 Demo)'}
            </button>
            <button id="buy-hints" class="btn btn-gold">🔑 +10 Hints Pack ($0.99 Demo)</button>
            <button id="close-modal" class="btn">Close</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('buy-noads').onclick = () => {
      progress.adsRemoved = true;
      saveProgress(progress);
      soundEngine.playVictory();
      state.modal = null;
      renderScreen();
    };
    document.getElementById('buy-hints').onclick = () => {
      progress.hintsBalance += 10;
      saveProgress(progress);
      soundEngine.playPop();
      state.modal = null;
      renderScreen();
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'settings') {
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">Settings</div>
          <h2 style="margin:10px 0 6px;">Game Preferences</h2>
          <div class="modal-actions">
            <button id="set-mute" class="btn">
              ${progress.muted ? '🔇 Sound: Muted' : '🔊 Sound: On'}
            </button>
            <button id="set-unlock" class="btn btn-blue">
              ${
                progress.unlockAllPreview
                  ? '🔓 Unlock All 2,000 Levels: ON'
                  : '🔒 Unlock All 2,000 Levels: OFF'
              }
            </button>
            <button id="set-reset" class="btn" style="background:#fee2e2; color:#991b1b;">
              🗑️ Reset Save Progress
            </button>
            <button id="close-modal" class="btn">Close</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('set-mute').onclick = () => {
      progress.muted = !progress.muted;
      soundEngine.setMuted(progress.muted);
      saveProgress(progress);
      renderModal();
    };
    document.getElementById('set-unlock').onclick = () => {
      progress.unlockAllPreview = !progress.unlockAllPreview;
      saveProgress(progress);
      renderScreen();
    };
    document.getElementById('set-reset').onclick = () => {
      progress = resetAllProgress();
      soundEngine.setMuted(progress.muted);
      state.modal = null;
      renderScreen();
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderModal();
    };
  } else if (m.type === 'locked') {
    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="badge">Locked Case</div>
          <h2 style="margin:10px 0 6px;">Ch${m.chapterId} • Level ${m.levelNum} is Locked</h2>
          <p style="color:var(--muted); font-weight:700; font-size:0.9rem;">
            Solve Level ${m.levelNum - 1} first — or enable <b>Unlock All 2,000 Levels</b> to jump anywhere!
          </p>
          <div class="modal-actions">
            <button id="unlock-now" class="btn btn-gold">🔓 Unlock All 2,000 Levels</button>
            <button id="close-modal" class="btn">OK</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('unlock-now').onclick = () => {
      progress.unlockAllPreview = true;
      saveProgress(progress);
      state.modal = null;
      renderScreen();
    };
    document.getElementById('close-modal').onclick = () => {
      state.modal = null;
      renderModal();
    };
  }
}

renderScreen();

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
