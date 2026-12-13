import { DAILY_REWARDS, canClaimDailyReward } from '../services/platform.js';
import { getTodayDateKey } from '../cases/dailyChallenge.js';

export const DEMO_SHOWCASE = [
  {
    chapterId: 1,
    levelInChapter: 1,
    badge: 'Beginner Trick',
    desc: 'Throw the word DARK in the trash to light the room!'
  },
  {
    chapterId: 1,
    levelInChapter: 2,
    badge: 'Mini Detective',
    desc: 'Inspect suspects & lift hats to catch the cookie thief.'
  },
  {
    chapterId: 2,
    levelInChapter: 1,
    badge: 'Wipe & Crack',
    desc: 'Scrub dust off the chalkboard to crack the safe PIN.'
  },
  {
    chapterId: 3,
    levelInChapter: 1,
    badge: 'Advanced Logic',
    desc: 'Find 1 heavy fake coin among 8 in just 2 weighings.'
  },
  {
    chapterId: 4,
    levelInChapter: 1,
    badge: 'Mastermind Grid',
    desc: 'Flip connected security nodes to turn all 9 green.'
  }
];

export function renderDemoLabScreen(appEl, handlers) {
  const { onBack, onPlayShowcase, onSoundTap, onSoundPop } = handlers;

  appEl.innerHTML = `
    <div class="container">
      <div class="top-controls">
        <button id="demo-back" class="btn btn-sm">← Home</button>
        <span class="badge">🧪 Interactive Demo Lab</span>
        <span class="iq-pill">All Showcases Unlocked</span>
      </div>

      <div class="hero" style="margin-top:14px;">
        <h1>TRY THE DEMO LAB</h1>
        <p>
          New to OUTSMART? Practice dragging &amp; dropping on the sandbox pad below,
          or jump straight into our 5 signature puzzles from Easy to Mastermind!
        </p>

        <!-- 5-Second Interactive Practice Pad -->
        <div id="practice-pad" style="position:relative; margin:16px auto 4px; max-width:460px; height:112px; background:#fffbeb; border:3px dashed #1e293b; border-radius:18px; overflow:hidden;">
          <div style="position:absolute; left:14px; top:10px; font-size:0.78rem; font-weight:900; color:#64748b;">
            PRACTICE PAD: Drag the Star ⭐ into the Target Box 🎯
          </div>
          <div id="prac-target" style="position:absolute; right:26px; top:38px; width:110px; height:54px; background:#dcfce7; border:3px solid #1e293b; border-radius:14px; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:0.9rem;">
            🎯 DROP HERE
          </div>
          <div id="prac-star" style="position:absolute; left:34px; top:40px; width:52px; height:52px; background:#fde047; border:3px solid #1e293b; border-radius:14px; display:flex; align-items:center; justify-content:center; font-size:1.7rem; cursor:grab; box-shadow:0 3px 0 #1e293b; touch-action:none;">
            ⭐
          </div>
        </div>
      </div>

      <div class="level-grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
        ${DEMO_SHOWCASE.map(
          (item) => `
          <div class="chapter-card" style="margin-top:0; display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
            <div>
              <span class="badge">${item.badge}</span>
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
      target.textContent = '🎉 AWESOME!';
      target.style.background = '#fde047';
      star.style.left = '34px';
      star.style.top = '40px';
    }
  };
  star.addEventListener('pointerup', endPrac);
  star.addEventListener('pointercancel', endPrac);
}

export function renderHowToPlayScreen(appEl, handlers) {
  const { onBack, onStartFirstLevel, onSoundTap } = handlers;

  const cards = [
    {
      icon: '👆',
      title: '1. Tap & Inspect Everything',
      body: 'Do not just tap the obvious answer! Tap switches, doors, suspects, buttons, and even suspicious objects to see how the scene reacts.'
    },
    {
      icon: '✋',
      title: '2. Drag, Move & Stretch',
      body: 'Almost anything can move! Drag hats off suspects, slide paintings off walls, stretch ladders, move finish flags, or even drag words from the question!'
    },
    {
      icon: '🔦',
      title: '3. Wipe, Scan & Combine',
      body: 'Use cloths to scrub away dust, drag UV flashlights or magnifying glasses to uncover hidden lies, and combine items like coins into broken circuits.'
    },
    {
      icon: '🧠',
      title: '4. Read Clues & Deduce',
      body: 'In Chapters 3 & 4, read sticky-note math clues, balance gold coins on scales, pour exact water volumes, and outsmart liar guards.'
    },
    {
      icon: '🔑',
      title: '5. Stuck? Use the Hint Vault',
      body: 'Tap Hint anytime during a puzzle for a clear nudge. Out of Hints? Claim your 7-Day Daily Reward, solve the Daily IQ, or watch a short Rewarded Ad.'
    },
    {
      icon: '🎁',
      title: '6. Play Daily for Rewards & Updates',
      body: 'Open the Daily Rewards calendar every day for free Hints & IQ boosts! Future updates will keep adding new 500-level chapters automatically.'
    }
  ];

  appEl.innerHTML = `
    <div class="container">
      <div class="top-controls">
        <button id="htp-back" class="btn btn-sm">← Home</button>
        <span class="badge">📖 How to Play Guide</span>
        <button id="htp-play" class="btn btn-primary btn-sm">▶ Play Level 1</button>
      </div>

      <div class="hero" style="margin-top:14px;">
        <h1>HOW TO PLAY OUTSMART</h1>
        <p>
          Watch the 15-second walkthrough video below or read the 6 simple tips — anyone can play on Mobile, Laptop, or PC!
        </p>

        <div class="video-guide-box">
          <video
            id="tutorial-video"
            src="./tutorial.mp4"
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
            <div style="font-size:2rem; line-height:1;">${c.icon}</div>
            <h3 style="margin:8px 0 6px;">${c.title}</h3>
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

  document.getElementById('htp-back').onclick = () => {
    onSoundTap();
    onBack();
  };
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
        <div class="badge">🎁 7-Day Daily Rewards</div>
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
                <div style="font-size:1.15rem;">${isClaimed ? '✅' : r.day === 7 ? '👑' : '🔑'}</div>
                <div style="font-size:0.72rem; font-weight:800;">+${r.hints} Hints<br/>+${r.iq} IQ</div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="modal-actions">
          ${
            claimable
              ? `<button id="claim-daily-btn" class="btn btn-primary">🎁 Claim Today's Reward!</button>`
              : `<button class="btn" disabled>✓ Today's Reward Already Claimed</button>`
          }
          <button id="open-daily-iq-from-rew" class="btn btn-blue">📅 Play Today's Daily IQ Puzzle</button>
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
        <div class="badge">🔑 Hint Vault</div>
        <h2 style="margin:10px 0 6px;">Balance: ${progress.hintsBalance} Hints</h2>
        <p style="color:var(--muted); font-weight:700; font-size:0.88rem; margin:0 0 10px;">
          Use Hints inside any puzzle when you get stuck. Earn free Hints below!
        </p>

        <div class="modal-actions">
          <button id="hv-watch-ad" class="btn btn-gold">🎬 Watch Demo Ad (+3 Free Hints)</button>
          <button id="hv-daily-reward" class="btn btn-primary" ${!claimable ? 'disabled' : ''}>
            ${claimable ? '🎁 Claim Daily Login Hints' : '✓ Daily Login Reward Claimed'}
          </button>
          <button id="hv-open-store" class="btn btn-blue">🛒 Open Store Packs</button>
          <button id="close-modal" class="btn">Close</button>
        </div>
      </div>
    </div>
  `;
}
