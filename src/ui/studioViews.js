import {
  ACHIEVEMENTS,
  BOARD_THEMES,
  DAILY_MISSION_DEFS,
  DAILY_REWARDS,
  canClaimDailyReward,
  getRankProgressInfo,
  syncDailyMissionsDate
} from '../services/platform.js';
import { getTodayDateKey } from '../cases/dailyChallenge.js';
import { SVG_YOUTUBE_LOGO, svgGrandma } from '../art/svgArt.js';
import { gameIcon } from '../art/uiIcons.js';

export const DEMO_SHOWCASE = [
  {
    chapterId: 1,
    levelInChapter: 1,
    badge: 'Beginner Trick',
    diffCls: 'diff-easy',
    diffIco: '<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#16a34a;"></span>',
    diffTxt: 'EASY',
    desc: 'Throw the word DARK in the trash to light the room!'
  },
  {
    chapterId: 1,
    levelInChapter: 2,
    badge: 'Mini Detective',
    diffCls: 'diff-easy',
    diffIco: '<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#16a34a;"></span>',
    diffTxt: 'EASY',
    desc: 'Inspect suspects & lift hats to catch the cookie thief.'
  },
  {
    chapterId: 1,
    levelInChapter: 21,
    badge: 'Ancient Grandma',
    diffCls: 'diff-easy',
    diffIco: svgGrandma(14),
    diffTxt: 'GRANDMA',
    desc: "Brew Grandma's secret herbal potion matching her poetic recipe!"
  },
  {
    chapterId: 2,
    levelInChapter: 1,
    badge: 'Wipe & Crack',
    diffCls: 'diff-medium',
    diffIco: '<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#ca8a04;"></span>',
    diffTxt: 'MEDIUM',
    desc: 'Scrub dust off the chalkboard to crack the safe PIN.'
  },
  {
    chapterId: 3,
    levelInChapter: 1,
    badge: 'Advanced Logic',
    diffCls: 'diff-hard',
    diffIco: '<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#ea580c;"></span>',
    diffTxt: 'HARD',
    desc: 'Find 1 heavy fake coin among 8 in just 2 weighings.'
  },
  {
    chapterId: 4,
    levelInChapter: 1,
    badge: 'Mastermind Grid',
    diffCls: 'diff-master',
    diffIco: '<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#9333ea;"></span>',
    diffTxt: 'MASTER',
    desc: 'Flip connected security nodes to turn all 9 green.'
  }
];

const SVG_PRACTICE_STAR = `
<svg viewBox="0 0 36 36" width="28" height="28" style="pointer-events:none;">
  <polygon points="18,3 22.6,12.5 33,14 25.5,21.3 27.3,31.7 18,26.8 8.7,31.7 10.5,21.3 3,14 13.4,12.5" fill="#fde047" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>
</svg>`;

const SVG_PRACTICE_TARGET = `
<svg viewBox="0 0 32 32" width="22" height="22" style="pointer-events:none; flex-shrink:0;">
  <circle cx="16" cy="16" r="13" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
  <circle cx="16" cy="16" r="8" fill="#ef4444"/>
  <circle cx="16" cy="16" r="3.5" fill="#ffffff"/>
</svg>`;

export function renderDemoLabScreen(appEl, handlers) {
  const { onBack, onPlayShowcase, onSoundTap, onSoundPop, onOpenLines, onOpenDots } = handlers;

  appEl.innerHTML = `
    <div class="container">
      <div class="play-topbar">
        <button id="demo-lines" class="play-icon-btn menu-trig-btn" title="Game Menu">☰</button>
        <div class="play-level-heading" style="font-size:1.3rem;">Demo Lab</div>
        <div style="display:flex; gap:6px; align-items:center;">
          <button id="demo-back" class="play-icon-btn" title="Home">←</button>
          <button id="demo-dots" class="play-icon-btn menu-trig-btn" title="Quick Options">⋮</button>
        </div>
      </div>

      <div class="hero" style="margin-top:12px;">
        <div class="badge">${gameIcon('flask', 15)} Interactive Practice</div>
        <h1 style="font-size:clamp(1.75rem, 4.4vw, 2.35rem);">TRY THE DEMO LAB</h1>
        <p>
          Practice dragging &amp; dropping on the sandbox pad below,
          or test 5 signature puzzles from Easy to Master!
        </p>

        <!-- 5-Second Interactive Practice Pad -->
        <div id="practice-pad" style="position:relative; margin:16px auto 4px; max-width:460px; height:114px; background:#fffbeb; color:#1e293b; border:3px dashed #1e293b; border-radius:20px; overflow:hidden; box-shadow:inset 0 2px 6px rgba(15,23,42,0.06);">
          <div style="position:absolute; left:14px; top:10px; font-size:0.76rem; font-weight:900; color:#64748b;">
            PRACTICE PAD: Drag the Golden Star into the Target
          </div>
          <div id="prac-target" style="position:absolute; right:22px; top:38px; width:126px; height:54px; background:#dcfce7; border:3px solid #1e293b; border-radius:14px; display:flex; align-items:center; justify-content:center; gap:6px; font-weight:900; font-size:0.84rem; box-shadow:0 3px 0 #1e293b;">
            ${SVG_PRACTICE_TARGET}
            <span>DROP HERE</span>
          </div>
          <div id="prac-star" style="position:absolute; left:30px; top:40px; width:54px; height:54px; background:#fef9c3; border:3px solid #1e293b; border-radius:16px; display:flex; align-items:center; justify-content:center; cursor:grab; box-shadow:0 4px 0 #1e293b; touch-action:none;">
            ${SVG_PRACTICE_STAR}
          </div>
        </div>
      </div>

      <div class="level-grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
        ${DEMO_SHOWCASE.map(
          (item) => `
          <div class="chapter-card" style="margin-top:0; display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="badge">${item.badge}</span>
                <span class="diff-pill ${item.diffCls}">${item.diffIco} ${item.diffTxt}</span>
              </div>
              <h3 style="margin:8px 0 4px;">Ch${item.chapterId} • Level ${item.levelInChapter}</h3>
              <p style="margin:0; font-size:0.86rem; color:var(--muted); font-weight:700;">${item.desc}</p>
            </div>
            <button class="btn btn-primary btn-sm demo-launch" data-ch="${item.chapterId}" data-lvl="${item.levelInChapter}">
              ▶ Try This Demo
            </button>
          </div>
        `
        ).join('')}
      </div>
    </div>
  `;

  document.getElementById('demo-back').onclick = () => {
    onSoundTap();
    onBack();
  };
  document.getElementById('demo-lines')?.addEventListener('click', () => {
    onSoundTap();
    onOpenLines?.();
  });
  document.getElementById('demo-dots')?.addEventListener('click', () => {
    onSoundTap();
    onOpenDots?.();
  });

  appEl.querySelectorAll('.demo-launch').forEach((btn) => {
    btn.onclick = () => {
      onSoundTap();
      onPlayShowcase(Number(btn.dataset.ch), Number(btn.dataset.lvl));
    };
  });

  // Mini practice drag-and-drop
  const star = document.getElementById('prac-star');
  const target = document.getElementById('prac-target');
  const pad = document.getElementById('practice-pad');
  let active = false;
  let sx = 0;
  let sy = 0;
  let bx = 34;
  let by = 40;

  star.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    active = true;
    sx = e.clientX;
    sy = e.clientY;
    bx = parseFloat(star.style.left);
    by = parseFloat(star.style.top);
    star.setPointerCapture?.(e.pointerId);
    star.style.cursor = 'grabbing';
  });

  star.addEventListener('pointermove', (e) => {
    if (!active) return;
    const nx = Math.max(6, Math.min(pad.clientWidth - 60, bx + e.clientX - sx));
    const ny = Math.max(28, Math.min(pad.clientHeight - 58, by + e.clientY - sy));
    star.style.left = `${nx}px`;
    star.style.top = `${ny}px`;
  });

  const endPrac = (e) => {
    if (!active) return;
    active = false;
    star.style.cursor = 'grab';
    star.releasePointerCapture?.(e.pointerId);
    const a = star.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const hit = !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
    if (hit) {
      onSoundPop();
      target.innerHTML = `${SVG_PRACTICE_TARGET}<span>SOLVED!</span>`;
      target.style.background = '#fde047';
      star.style.left = '34px';
      star.style.top = '40px';
    }
  };
  star.addEventListener('pointerup', endPrac);
  star.addEventListener('pointercancel', endPrac);
}

export function renderHowToPlayScreen(appEl, handlers) {
  const { onBack, onStartFirstLevel, onOpenDemo, onSoundTap, onOpenLines, onOpenDots } = handlers;

  const cards = [
    {
      num: '01',
      badgeColor: '#bae6fd',
      icon: gameIcon('touch', 26),
      title: 'Tap & Inspect Everything',
      body: 'Do not just tap the obvious answer! Tap switches, doors, suspects, buttons, and even suspicious objects to see how the scene reacts.'
    },
    {
      num: '02',
      badgeColor: '#fde047',
      icon: gameIcon('hand', 26),
      title: 'Drag, Move & Stretch',
      body: 'Almost anything can move! Drag hats off suspects, slide paintings off walls, stretch ladders, move finish flags, or even drag words from the question!'
    },
    {
      num: '03',
      badgeColor: '#fed7aa',
      icon: gameIcon('torch', 26),
      title: 'Wipe, Scan & Combine',
      body: 'Use sponges to scrub away dust, drag UV flashlights or magnifying glasses to uncover hidden lies, and combine items like coins into broken circuits.'
    },
    {
      num: '04',
      badgeColor: '#e9d5ff',
      icon: gameIcon('brain', 26),
      title: 'Read Clues & Deduce',
      body: 'In Chapters 3 & 4, read sticky-note math clues, balance gold coins on scales, pour exact water volumes, and outsmart liar guards.'
    },
    {
      num: '05',
      badgeColor: '#bbf7d0',
      icon: gameIcon('key', 26),
      title: 'Stuck? Use the Hint Vault',
      body: 'Tap Hint anytime during a puzzle for a clear nudge. Out of Hints? Claim your 7-Day Daily Reward, solve the Daily IQ, or watch a short Rewarded Ad.'
    },
    {
      num: '06',
      badgeColor: '#fbcfe8',
      icon: gameIcon('gift', 26),
      title: 'Play Daily for Rewards & Updates',
      body: 'Open the Daily Rewards calendar every day for free Hints & IQ boosts! Future updates will keep adding new 500-level chapters automatically.'
    }
  ];

  appEl.innerHTML = `
    <div class="container">
      <div class="play-topbar">
        <button id="htp-lines" class="play-icon-btn menu-trig-btn" title="Game Menu">☰</button>
        <div class="play-level-heading" style="font-size:1.28rem;">Player Guide</div>
        <div style="display:flex; gap:6px; flex-shrink:0; align-items:center;">
          <button id="htp-play" class="btn btn-primary btn-sm">▶ Play</button>
          <button id="htp-dots" class="play-icon-btn menu-trig-btn" title="Quick Options">⋮</button>
        </div>
      </div>

      <div class="hero" style="margin-top:12px;">
        <div class="badge">${gameIcon('book', 15)} How to Play ClueGleam</div>
        <h1 style="font-size:clamp(1.7rem, 4.2vw, 2.3rem);">MASTER EVERY TRAP</h1>
        <p>
          Watch the 19-second walkthrough video below or read the 6 simple tips — anyone can play on Mobile, Laptop, or PC!
        </p>

        <div class="video-guide-box">
          <video
            id="tutorial-video"
            src="./tutorial-guide.mp4"
            controls
            playsinline
            preload="metadata"
            style="width:100%; display:block; border-radius:16px; background:#0f172a;"
          ></video>
        </div>
      </div>

      <div class="level-grid" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));">
        ${cards
          .map(
            (c) => `
          <div class="chapter-card" style="margin-top:0;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
              <span class="guide-step-pill" style="background:${c.badgeColor};">STEP ${c.num}</span>
              <span style="font-size:1.45rem; line-height:1;">${c.icon}</span>
            </div>
            <h3 style="margin:0 0 6px;">${c.title}</h3>
            <p style="margin:0; font-size:0.88rem; color:var(--muted); font-weight:700; line-height:1.45;">
              ${c.body}
            </p>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  document.getElementById('htp-lines')?.addEventListener('click', () => {
    onSoundTap();
    onOpenLines?.();
  });
  document.getElementById('htp-dots')?.addEventListener('click', () => {
    onSoundTap();
    onOpenDots?.();
  });
  document.getElementById('htp-back')?.addEventListener('click', () => {
    onSoundTap();
    onBack();
  });
  const demoBtn = document.getElementById('htp-demo');
  if (demoBtn && onOpenDemo) {
    demoBtn.onclick = () => {
      onSoundTap();
      onOpenDemo();
    };
  }
  document.getElementById('htp-play').onclick = () => {
    onSoundTap();
    onStartFirstLevel();
  };
}

export function renderDailyRewardsModalHtml(progress) {
  const todayKey = getTodayDateKey();
  const claimable = canClaimDailyReward(progress, todayKey);
  const claimedCount = progress.rewardDay || 0;

  return `
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:480px;">
        <div class="badge">${gameIcon('gift', 15)} 7-Day Daily Rewards</div>
        <h2 style="margin:10px 0 4px;">Daily Play Streak Bonus</h2>
        <p style="color:var(--muted); font-weight:700; font-size:0.86rem; margin:0 0 12px;">
          Come back every day to earn free Hints &amp; IQ points!
        </p>

        <div class="reward-grid">
          ${DAILY_REWARDS.map((r, idx) => {
            const isClaimed = idx < claimedCount;
            const isTodayTarget = claimable && idx === (claimedCount >= 7 ? 0 : claimedCount);
            return `
              <div class="reward-cell ${isClaimed ? 'claimed' : ''} ${isTodayTarget ? 'today' : ''} ${
              r.day === 7 ? 'jackpot' : ''
            }">
                <div style="font-size:0.72rem; font-weight:900;">DAY ${r.day}</div>
                <div style="margin:2px 0;">${isClaimed ? gameIcon('check', 20) : r.day === 7 ? gameIcon('crown', 20) : gameIcon('key', 20)}</div>
                <div style="font-size:0.68rem; font-weight:800;">+${r.hints} Hints • +${r.coins} Coins<br/>+${r.iq} IQ</div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="modal-actions">
          ${
            claimable
              ? `<button id="claim-daily-btn" class="btn btn-primary">${gameIcon('gift', 18)} Claim Today's Reward!</button>`
              : `<button class="btn" disabled>✓ Today's Reward Already Claimed</button>`
          }
          <button id="open-daily-iq-from-rew" class="btn btn-blue">${gameIcon('daily', 18)} Play Today's Daily IQ Puzzle</button>
          <button id="close-modal" class="btn">Close</button>
        </div>
      </div>
    </div>
  `;
}

export function renderHintVaultModalHtml(progress) {
  const todayKey = getTodayDateKey();
  const claimable = canClaimDailyReward(progress, todayKey);

  return `
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:440px;">
        <div class="badge">${gameIcon('key', 15)} Hint Vault</div>
        <h2 style="margin:10px 0 6px;">Balance: ${progress.hintsBalance} Hints</h2>
        <p style="color:var(--muted); font-weight:700; font-size:0.88rem; margin:0 0 10px;">
          Coins: <b>${gameIcon('coin', 14)} ${progress.coins}</b> • Earn or trade Coins for Hints anytime!
        </p>

        <div class="modal-actions">
          <button id="hv-watch-ad" class="btn btn-gold">${gameIcon('gift', 18)} Sponsored Bonus (+3 Free Hints)</button>
          <button id="hv-buy-coins" class="btn btn-blue" ${progress.coins < 100 ? 'disabled' : ''}>
            ${gameIcon('coin', 18)} Trade 100 Coins → +3 Hints
          </button>
          <button id="hv-daily-reward" class="btn btn-primary" ${!claimable ? 'disabled' : ''}>
            ${claimable ? `${gameIcon('gift', 18)} Claim Daily Login Bonus` : '✓ Daily Login Bonus Claimed'}
          </button>
          <button id="hv-open-store" class="btn">${gameIcon('store', 18)} Open Store &amp; Themes</button>
          <button id="close-modal" class="btn">Close</button>
        </div>
      </div>
    </div>
  `;
}

export const WHEEL_PRIZES = [
  { label: '+50 Coins', coins: 50, hints: 0 },
  { label: '+2 Hints', coins: 0, hints: 2 },
  { label: '+100 Coins', coins: 100, hints: 0 },
  { label: '+3 Hints', coins: 0, hints: 3 },
  { label: '+200 Coins', coins: 200, hints: 0 },
  { label: '+5 Hints', coins: 0, hints: 5 }
];

export function renderLuckyWheelModalHtml(progress, spinState) {
  const todayKey = getTodayDateKey();
  const freeAvailable = progress.lastSpinDate !== todayKey;

  return `
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:430px;">
        <div class="badge">${gameIcon('wheel', 15)} Lucky Spin Wheel</div>
        <h2 style="margin:8px 0 4px;">Win Coins &amp; Hints!</h2>
        <p style="color:var(--muted); font-weight:700; font-size:0.82rem; margin:0;">
          Win up to 200 Coins or 5 Free Hints!
        </p>

        <div class="wheel-wrap">
          <div class="wheel-pointer" style="color:#dc2626; font-weight:900;">▼</div>
          <div id="lucky-disc" class="wheel-disc" style="transform:rotate(${spinState.angle}deg);">
            ${Array.from({ length: 12 }, (_, idx) => `<span class="wheel-peg" style="transform:rotate(${idx * 30}deg) translateY(-105px);"></span>`).join('')}
            ${WHEEL_PRIZES.map((p, idx) => {
              const deg = idx * 60 + 30;
              return `<div class="wheel-slice-label" style="transform:rotate(${deg}deg) translateY(-68px); font-size:0.68rem;">${p.label}</div>`;
            }).join('')}
          </div>
          <button id="wheel-center-spin" class="wheel-spin-hub" ${spinState.spinning ? 'disabled' : ''}>
            SPIN
          </button>
        </div>

        <div id="wheel-result" style="min-height:24px; font-weight:900; color:#0284c7; font-size:0.95rem;">
          ${spinState.lastMsg || (freeAvailable ? '1 Free Daily Spin Ready!' : 'Tap SPIN or Claim Bonus Spin!')}
        </div>

        <div class="modal-actions">
          ${
            freeAvailable
              ? `<button id="btn-spin-free" class="btn btn-primary" ${spinState.spinning ? 'disabled' : ''}>${gameIcon('wheel', 18)} Spin Free Now!</button>`
              : `<button id="btn-spin-ad" class="btn btn-gold" ${spinState.spinning ? 'disabled' : ''}>${gameIcon('gift', 18)} Claim Bonus Spin!</button>`
          }
          <button id="close-modal" class="btn" ${spinState.spinning ? 'disabled' : ''}>Close</button>
        </div>
      </div>
    </div>
  `;
}

export function renderTrophiesModalHtml(progress) {
  const rankInfo = getRankProgressInfo(progress.iq);
  return `
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:460px;">
        <div class="badge">${gameIcon('trophy', 15)} Trophies &amp; Milestones</div>
        <h2 style="margin:10px 0 6px;">Your Brain Badges</h2>

        <div class="rank-progress-box">
          <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:900;">
            <span style="display:inline-flex; align-items:center; gap:5px;">${gameIcon('brain', 15)} ${rankInfo.rank} (IQ ${progress.iq})</span>
            <span style="display:inline-flex; align-items:center; gap:5px;">${gameIcon('flame', 15)} Best Streak: ${progress.bestStreak || 0}x</span>
          </div>
          <div class="progress-wrap" style="margin-top:6px; height:9px;">
            <div class="progress-fill" style="width:${rankInfo.pct}%"></div>
          </div>
          <div style="font-size:0.72rem; color:var(--muted); font-weight:800; margin-top:4px;">
            ${rankInfo.nextRank ? `Next Rank: ${rankInfo.nextRank} at ${rankInfo.nextIq} IQ` : 'Highest Brain Rank Reached!'}
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:8px; max-height:260px; overflow-y:auto; text-align:left;">
          ${ACHIEVEMENTS.map((a) => {
            const done = Boolean(progress.claimedAchievements[a.id]);
            return `
              <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 12px; border:2.5px solid #1e293b; border-radius:14px; color:#1e293b; background:${
                done ? '#dcfce7' : '#f8fafc'
              };">
                <div>
                  <div style="font-weight:900; font-size:0.9rem; display:inline-flex; align-items:center; gap:6px;">${done ? gameIcon('trophy', 16) : gameIcon('lock', 16)} ${a.title}</div>
                  <div style="font-size:0.78rem; color:#64748b; font-weight:700;">${a.desc}</div>
                </div>
                <span class="badge" style="background:${done ? '#bbf7d0' : '#fef08a'};">+${a.rewardCoins} ${gameIcon('coin', 14)}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div class="modal-actions" style="display:flex; gap:8px;">
          <button id="trophies-open-leaderboard" class="btn btn-gold" style="flex:1;">${gameIcon('globe', 18)} Leaderboard</button>
          <button id="close-modal" class="btn btn-primary" style="flex:1;">Back</button>
        </div>
      </div>
    </div>
  `;
}

export function renderStoreModalHtml(progress, feedbackMsg = '') {
  return `
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:470px; max-height:90dvh; overflow-y:auto;">
        <div class="badge">${gameIcon('store', 15)} ClueGleam Store &amp; Themes</div>
        <h2 style="margin:8px 0 4px;">VIP, Packs &amp; Themes</h2>
        <p style="color:var(--muted); font-weight:700; font-size:0.86rem; margin:0 0 8px;">
          Balance: <b>${gameIcon('coin', 14)} ${progress.coins} Coins</b> &nbsp;|&nbsp; <b>${gameIcon('key', 14)} ${progress.hintsBalance} Hints</b>
        </p>
        ${
          feedbackMsg
            ? `<div style="background:#dbeafe; color:#1e3a8a; border:2px solid #1e293b; border-radius:12px; padding:6px 10px; font-size:0.8rem; font-weight:900; margin-bottom:8px;">${feedbackMsg}</div>`
            : ''
        }

        <div class="modal-actions" style="margin-top:8px;">
          <button id="buy-noads" class="btn btn-primary" ${progress.adsRemoved ? 'disabled' : ''}>
            ${progress.adsRemoved ? '✓ VIP No-Ads Active' : 'Activate VIP • Remove Forced Ads'}
          </button>
          <button id="buy-starter" class="btn btn-gold">
            ${gameIcon('gift', 18)} Starter Boost: +15 Hints +500 Coins (Free Gift)
          </button>
          <button id="buy-hints-coins" class="btn btn-blue">
            ${gameIcon('coin', 18)} Trade 100 Coins → +3 Hints
          </button>
        </div>

        <div style="margin-top:16px; text-align:left;">
          <div style="font-weight:900; font-size:0.86rem; margin-bottom:8px;">Puzzle Board Themes</div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            ${BOARD_THEMES.map((th) => {
              const owned = progress.ownedThemes.includes(th.id);
              const active = progress.activeTheme === th.id;
              return `
                <button class="btn btn-sm theme-buy-btn" data-th="${th.id}" style="flex-direction:column; padding:10px; color:#1e293b; background:${
                active ? '#dcfce7' : '#ffffff'
              };">
                  <span style="display:inline-block; width:28px; height:14px; border-radius:6px; border:2px solid #1e293b; background:${
                    th.preview
                  };"></span>
                  <span>${th.name}</span>
                  <span style="font-size:0.74rem; color:#0284c7;">
                    ${active ? '✓ Equipped' : owned ? 'Tap to Equip' : `${th.cost} Coins`}
                  </span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="modal-actions">
          <button id="close-modal" class="btn">Close</button>
        </div>
      </div>
    </div>
  `;
}

export function renderAboutModalHtml(versionLabel = '1.0.0') {
  return `
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:450px;">
        <div class="badge">${gameIcon('info', 15)} About ClueGleam</div>
        <div style="display:flex; justify-content:center; margin:12px 0 6px;">
          <img
            src="./cluegleam-logo.png"
            alt="ClueGleam Logo"
            style="width:74px; height:74px; border-radius:20px; border:3px solid var(--border-ink); box-shadow:0 4px 0 var(--border-ink);"
          />
        </div>
        <h2 style="margin:4px 0 2px;">ClueGleam</h2>
        <div style="font-size:0.82rem; font-weight:800; color:var(--muted); margin-bottom:12px;">
          Brain &amp; Clue Lab • Version v${versionLabel}
        </div>

        <div style="background:var(--surface-alt); border:2.5px solid var(--border-ink); border-radius:16px; padding:12px 14px; text-align:left; margin-bottom:12px;">
          <div style="font-size:0.74rem; font-weight:900; text-transform:uppercase; color:var(--muted); letter-spacing:0.04em; display:inline-flex; align-items:center; gap:5px;">
            ${gameIcon('profile', 14)} Created &amp; Developed By
          </div>
          <div style="font-size:1.12rem; font-weight:900; margin-top:3px;">
            Santosh Kumar Gupta
          </div>
          <div style="font-size:0.82rem; font-weight:700; color:var(--muted); margin-top:2px;">
            Game Designer, Creator &amp; Publisher • ClueGleam Official
          </div>
        </div>

        <div style="font-size:0.84rem; color:var(--muted); font-weight:700; line-height:1.5; text-align:left;">
          • <b>2,000+ Progressive Puzzles</b> across 4 unlockable Chapters + Endless Infinity Run.<br/>
          • Playable seamlessly across <b>Android, Mobile Browser, Laptop &amp; PC</b>.<br/>
          • <b>Firebase Cloud Sync</b> with backup recovery &amp; Global IQ Leaderboard.
        </div>

        <div style="margin-top:10px; font-size:0.78rem; font-weight:800; color:var(--muted);">
          © 2026 Santosh Kumar Gupta • All Rights Reserved
        </div>

        <div class="modal-actions">
          <a
            href="https://youtube.com/@cluegleam?si=0_k17M3IuhB2tfqK"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-sm"
            style="text-decoration:none; background:#fee2e2; color:#991b1b; display:inline-flex; align-items:center; justify-content:center; gap:8px;"
          >
            ${SVG_YOUTUBE_LOGO}
            <span>For more visit YouTube (@cluegleam)</span>
          </a>
          <button id="about-privacy" class="btn btn-sm">${gameIcon('shield', 16)} Privacy &amp; Security Policy</button>
          <button id="close-modal" class="btn btn-primary">Close</button>
        </div>
      </div>
    </div>
  `;
}

export function renderMissionsModalHtml(progress, dateKey) {
  const dm = syncDailyMissionsDate(progress, dateKey);
  return `
    <div class="modal-backdrop">
      <div class="modal-card" style="max-width:460px;">
        <div class="badge">${gameIcon('target', 15)} Daily Quests &amp; Streak</div>
        <h2 style="margin:10px 0 4px;">Today's Missions</h2>
        <p style="color:var(--muted); font-weight:700; font-size:0.84rem; margin:0 0 12px;">
          Complete quests daily for bonus Coins &amp; Hints! Current Streak: <b>${gameIcon('flame', 14)} ${progress.winStreak || 0}x</b>
        </p>

        <div style="display:flex; flex-direction:column; gap:10px; text-align:left;">
          ${DAILY_MISSION_DEFS.map((m) => {
            const cur = Math.min(m.target, dm[m.key] || 0);
            const pct = Math.round((cur / m.target) * 100);
            const ready = cur >= m.target && !dm.claimed[m.id];
            const claimed = Boolean(dm.claimed[m.id]);
            return `
              <div style="background:${claimed ? '#dcfce7' : 'var(--surface-alt)'}; border:2.5px solid var(--border-ink); border-radius:16px; padding:10px 12px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <div>
                    <div style="font-weight:900; font-size:0.9rem; display:inline-flex; align-items:center; gap:6px;">${claimed ? gameIcon('check', 16) : gameIcon('target', 16)} ${m.title}</div>
                    <div style="font-size:0.76rem; color:var(--muted); font-weight:700;">${m.desc} (${cur}/${m.target})</div>
                  </div>
                  ${
                    claimed
                      ? '<span class="badge" style="background:#bbf7d0;">CLAIMED</span>'
                      : ready
                        ? `<button class="btn btn-primary btn-sm claim-mission-btn" data-mid="${m.id}">Claim +${m.coins}C +${m.hints}H</button>`
                        : `<span class="badge">+${m.coins} Coins +${m.hints} Hints</span>`
                  }
                </div>
                <div class="progress-wrap" style="margin-top:6px; height:7px;">
                  <div class="progress-fill" style="width:${pct}%"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="modal-actions">
          <button id="close-modal" class="btn btn-primary">Close</button>
        </div>
      </div>
    </div>
  `;
}
