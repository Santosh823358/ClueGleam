import { isOverlapping, makeDraggable } from '../utils/drag.js';
import { SVG_MAGNIFIER } from '../art/svgArt.js';

export const LEVELS_PART_3 = [
  {
    id: 11,
    tag: 'Deduction',
    difficulty: 'Hard',
    title: 'Find the Heavy Fake Coin!',
    prompt: 'One of these 8 gold coins is slightly heavier. Use only 2 weighings!',
    hint: 'Compare 3 vs 3 first! If balanced, compare the remaining 2. If tilted, compare 1 vs 1 from the heavier group of 3!',
    winLine: 'Pure logic! Classic 8-coin balance deduction solved in 2 weighings.',
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      const fakeId = 6;
      let weighingsLeft = 2;
      let accuseMode = false;
      const coinSide = {}; // 1..8 -> 'L' | 'R' | null

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <!-- Balance Scale -->
          <div style="width:100%; display:flex; flex-direction:column; align-items:center; gap:8px;">
            <div id="scale-beam" style="width:400px; display:flex; justify-content:space-between; align-items:flex-end; transition:transform 0.35s ease;">
              <div id="pan-left" style="width:155px; min-height:66px; background:#fef3c7; border:3px solid #1e293b; border-radius:14px; padding:6px; display:flex; flex-wrap:wrap; gap:4px; justify-content:center; align-items:center;">
                <span style="font-size:0.74rem; font-weight:900; color:#92400e;">LEFT PAN</span>
              </div>
              <div id="pan-right" style="width:155px; min-height:66px; background:#fef3c7; border:3px solid #1e293b; border-radius:14px; padding:6px; display:flex; flex-wrap:wrap; gap:4px; justify-content:center; align-items:center;">
                <span style="font-size:0.74rem; font-weight:900; color:#92400e;">RIGHT PAN</span>
              </div>
            </div>
            <div style="width:18px; height:28px; background:#475569; border:2.5px solid #1e293b; border-radius:4px;"></div>
            <div id="scale-result" style="font-weight:900; font-size:0.86rem; color:#0284c7;">Tap coins below to place Left / Right</div>
          </div>

          <!-- Coin Tray -->
          <div id="coin-tray" style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            ${[1, 2, 3, 4, 5, 6, 7, 8]
              .map(
                (n) => `<button class="coin-chip" data-c="${n}" style="width:52px; height:52px; border-radius:999px; background:#fbbf24; border:3px solid #1e293b; font-weight:900; font-size:1rem; cursor:pointer; box-shadow:0 3px 0 #1e293b;">#${n}</button>`
              )
              .join('')}
          </div>

          <!-- Controls -->
          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            <button id="btn-weigh" class="btn btn-primary btn-sm">⚖️ Weigh (2 left)</button>
            <button id="btn-clear-pans" class="btn btn-sm">Clear Pans</button>
            <button id="btn-accuse-mode" class="btn btn-gold btn-sm">🎯 Pick Fake Coin</button>
          </div>
        </div>
      `;

      const panL = stage.querySelector('#pan-left');
      const panR = stage.querySelector('#pan-right');
      const beam = stage.querySelector('#scale-beam');
      const resEl = stage.querySelector('#scale-result');
      const weighBtn = stage.querySelector('#btn-weigh');
      const accuseBtn = stage.querySelector('#btn-accuse-mode');

      const renderCoins = () => {
        const leftNums = Object.keys(coinSide).filter((k) => coinSide[k] === 'L');
        const rightNums = Object.keys(coinSide).filter((k) => coinSide[k] === 'R');
        panL.innerHTML = leftNums.length
          ? leftNums.map((n) => `<span class="badge">#${n}</span>`).join('')
          : '<span style="font-size:0.74rem; font-weight:900; color:#92400e;">LEFT PAN</span>';
        panR.innerHTML = rightNums.length
          ? rightNums.map((n) => `<span class="badge">#${n}</span>`).join('')
          : '<span style="font-size:0.74rem; font-weight:900; color:#92400e;">RIGHT PAN</span>';

        stage.querySelectorAll('.coin-chip').forEach((btn) => {
          const id = btn.dataset.c;
          const s = coinSide[id];
          btn.style.background = accuseMode
            ? '#fb7185'
            : s === 'L'
              ? '#7dd3fc'
              : s === 'R'
                ? '#c4b5fd'
                : '#fbbf24';
          btn.textContent = s && !accuseMode ? `#${id}(${s})` : `#${id}`;
        });
      };

      stage.querySelectorAll('.coin-chip').forEach((btn) => {
        btn.onclick = () => {
          const id = Number(btn.dataset.c);
          if (accuseMode) {
            if (id === fakeId) {
              win();
            } else {
              sound.playBuzz();
              accuseMode = false;
              accuseBtn.textContent = '🎯 Pick Fake Coin';
              toast(`❌ Coin #${id} is genuine! Use the scale carefully.`);
              renderCoins();
            }
            return;
          }
          sound.playClink();
          const cur = coinSide[id];
          coinSide[id] = !cur ? 'L' : cur === 'L' ? 'R' : null;
          renderCoins();
        };
      });

      stage.querySelector('#btn-clear-pans').onclick = () => {
        Object.keys(coinSide).forEach((k) => delete coinSide[k]);
        beam.style.transform = 'rotate(0deg)';
        sound.playTap();
        renderCoins();
      };

      accuseBtn.onclick = () => {
        accuseMode = !accuseMode;
        sound.playTap();
        accuseBtn.textContent = accuseMode ? '⬅️ Back to Scale' : '🎯 Pick Fake Coin';
        toast(accuseMode ? '🎯 Tap the coin you think is HEAVIER!' : 'Tap coins to assign Left or Right pan.');
        renderCoins();
      };

      weighBtn.onclick = () => {
        if (weighingsLeft <= 0) {
          sound.playBuzz();
          toast('⚖️ Out of weighings! Tap "Pick Fake Coin" to make your final call.');
          return;
        }
        const leftNums = Object.keys(coinSide).filter((k) => coinSide[k] === 'L').map(Number);
        const rightNums = Object.keys(coinSide).filter((k) => coinSide[k] === 'R').map(Number);
        if (leftNums.length === 0 || rightNums.length === 0) {
          sound.playBuzz();
          toast('⚖️ Put at least 1 coin on BOTH pans!');
          return;
        }

        weighingsLeft--;
        weighBtn.textContent = `⚖️ Weigh (${weighingsLeft} left)`;
        sound.playClink();

        const leftW = leftNums.reduce((s, n) => s + (n === fakeId ? 1.5 : 1), 0);
        const rightW = rightNums.reduce((s, n) => s + (n === fakeId ? 1.5 : 1), 0);

        if (leftW > rightW) {
          beam.style.transform = 'rotate(-6deg)';
          resEl.textContent = '⬅️ LEFT PAN IS HEAVIER!';
        } else if (rightW > leftW) {
          beam.style.transform = 'rotate(6deg)';
          resEl.textContent = '➡️ RIGHT PAN IS HEAVIER!';
        } else {
          beam.style.transform = 'rotate(0deg)';
          resEl.textContent = '⚖️ PERFECTLY BALANCED!';
        }
      };
    }
  },
  {
    id: 12,
    tag: 'Code Logic',
    difficulty: 'Hard',
    title: 'Crack the Color Safe!',
    prompt: 'Deduce the 3-digit RGB code from the scientist’s sticky notes.',
    hint: 'Blue is even and between 2 & 6 → Blue = 4. Red + 4 = 7 → Red = 3. Green = 3 + 3 = 6!',
    winLine: 'Code 3-4-6 cracked! Pure deductive reasoning.',
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      const dials = [0, 0, 0];
      const colors = [
        { name: 'RED', bg: '#fecdd3', accent: '#e11d48' },
        { name: 'BLUE', bg: '#bae6fd', accent: '#0284c7' },
        { name: 'GREEN', bg: '#bbf7d0', accent: '#16a34a' }
      ];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:18px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; width:100%;">
            <div style="background:#fef08a; border:2.5px solid #1e293b; border-radius:12px; padding:10px; font-size:0.8rem; font-weight:800; box-shadow:0 3px 0 #1e293b;">
              📝 Clue 1:<br/><b>Red + Blue = 7</b>
            </div>
            <div style="background:#fef08a; border:2.5px solid #1e293b; border-radius:12px; padding:10px; font-size:0.8rem; font-weight:800; box-shadow:0 3px 0 #1e293b;">
              📝 Clue 2:<br/><b>Green = Red + 3</b>
            </div>
            <div style="background:#fef08a; border:2.5px solid #1e293b; border-radius:12px; padding:10px; font-size:0.8rem; font-weight:800; box-shadow:0 3px 0 #1e293b;">
              📝 Clue 3:<br/><b>Blue is even, 2 &lt; Blue &lt; 6</b>
            </div>
          </div>

          <div style="display:flex; gap:20px; align-items:center;">
            ${colors
              .map(
                (c, idx) => `
              <div style="background:${c.bg}; border:3px solid #1e293b; border-radius:18px; padding:12px 16px; display:flex; flex-direction:column; align-items:center; gap:6px; box-shadow:0 4px 0 #1e293b;">
                <span style="font-size:0.76rem; font-weight:900; color:${c.accent};">${c.name}</span>
                <button class="btn btn-sm dial-up" data-i="${idx}">▲</button>
                <div id="dial-${idx}" style="font-size:2rem; font-weight:900; width:44px; text-align:center;">0</div>
                <button class="btn btn-sm dial-dn" data-i="${idx}">▼</button>
              </div>
            `
              )
              .join('')}
          </div>

          <button id="unlock-rgb" class="btn btn-primary" style="width:210px;">🔓 Unlock Safe</button>
        </div>
      `;

      const sync = () => {
        dials.forEach((v, i) => {
          stage.querySelector(`#dial-${i}`).textContent = String(v);
        });
      };

      stage.querySelectorAll('.dial-up').forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.i);
          dials[i] = (dials[i] + 1) % 10;
          sound.playTap();
          sync();
        };
      });
      stage.querySelectorAll('.dial-dn').forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.i);
          dials[i] = (dials[i] + 9) % 10;
          sound.playTap();
          sync();
        };
      });

      stage.querySelector('#unlock-rgb').onclick = () => {
        if (dials[0] === 3 && dials[1] === 4 && dials[2] === 6) {
          win();
        } else {
          sound.playBuzz();
          toast('❌ Wrong combination! Re-read all 3 sticky notes.');
        }
      };
    }
  },
  {
    id: 13,
    tag: 'River Crossing',
    difficulty: 'Hard',
    title: 'Cross the River Safely!',
    prompt: 'Carry Fox, Chicken & Corn across. Never leave Fox+Chicken or Chicken+Corn alone!',
    hint: 'Step 1: Take Chicken → Return alone → Take Fox → Bring Chicken BACK! → Take Corn → Return alone → Take Chicken!',
    winLine: 'Smooth sailing! Every passenger made it across intact.',
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      const loc = { fox: 'L', chicken: 'L', corn: 'L' }; // 'L' | 'B' | 'R'
      let boatSide = 'L';

      const items = [
        { id: 'fox', label: '🦊 Fox' },
        { id: 'chicken', label: '🐔 Chicken' },
        { id: 'corn', label: '🌽 Corn' }
      ];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:grid; grid-template-columns:130px 1fr 130px; gap:10px; align-items:stretch;">
          <div style="background:#dcfce7; border:3px solid #1e293b; border-radius:16px; padding:10px; display:flex; flex-direction:column; gap:8px; align-items:center;">
            <div style="font-weight:900; font-size:0.78rem;">LEFT BANK</div>
            <div id="bank-L" style="display:flex; flex-direction:column; gap:8px; width:100%;"></div>
          </div>

          <div style="background:linear-gradient(180deg,#7dd3fc,#38bdf8); border:3px solid #1e293b; border-radius:16px; padding:12px; display:flex; flex-direction:column; justify-content:space-between; align-items:center;">
            <div id="boat-pos" style="font-weight:900; font-size:0.84rem; background:#ffffff; border:2px solid #1e293b; padding:4px 10px; border-radius:999px;">Boat on LEFT</div>
            <div id="boat-slot" style="width:140px; min-height:92px; background:#b45309; border:3px solid #1e293b; border-radius:14px 14px 36px 36px; padding:10px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; color:#ffffff;">
              <span style="font-size:0.76rem; font-weight:800;">👨‍🌾 Farmer +</span>
              <div id="boat-cargo"></div>
            </div>
            <button id="btn-row" class="btn btn-gold btn-sm">🚣 Row Across</button>
          </div>

          <div style="background:#dcfce7; border:3px solid #1e293b; border-radius:16px; padding:10px; display:flex; flex-direction:column; gap:8px; align-items:center;">
            <div style="font-weight:900; font-size:0.78rem;">RIGHT BANK</div>
            <div id="bank-R" style="display:flex; flex-direction:column; gap:8px; width:100%;"></div>
          </div>
        </div>
      `;

      const renderRiver = () => {
        const bankL = stage.querySelector('#bank-L');
        const bankR = stage.querySelector('#bank-R');
        const cargo = stage.querySelector('#boat-cargo');
        stage.querySelector('#boat-pos').textContent = `Boat on ${boatSide === 'L' ? 'LEFT ⬅️' : 'RIGHT ➡️'}`;

        bankL.innerHTML = '';
        bankR.innerHTML = '';
        cargo.innerHTML = '';

        for (const it of items) {
          const btn = document.createElement('button');
          btn.className = 'btn btn-sm';
          btn.textContent = it.label;
          btn.onclick = () => {
            const cur = loc[it.id];
            if (cur === 'B') {
              loc[it.id] = boatSide;
              sound.playTap();
              renderRiver();
              return;
            }
            if (cur !== boatSide) {
              sound.playBuzz();
              toast('🚣 Row the boat to that bank first!');
              return;
            }
            const inBoat = Object.values(loc).filter((v) => v === 'B').length;
            if (inBoat >= 1) {
              sound.playBuzz();
              toast('⛵ Boat can only carry 1 passenger at a time!');
              return;
            }
            loc[it.id] = 'B';
            sound.playPop();
            renderRiver();
          };

          if (loc[it.id] === 'L') bankL.appendChild(btn);
          else if (loc[it.id] === 'R') bankR.appendChild(btn);
          else cargo.appendChild(btn);
        }
      };

      stage.querySelector('#btn-row').onclick = () => {
        const leavingBank = boatSide;
        const leftAlone = Object.keys(loc).filter((k) => loc[k] === leavingBank);
        if (leftAlone.includes('fox') && leftAlone.includes('chicken')) {
          sound.playBuzz();
          toast('🦊 Oh no! The Fox ate the Chicken on that bank!');
          return;
        }
        if (leftAlone.includes('chicken') && leftAlone.includes('corn')) {
          sound.playBuzz();
          toast('🐔 Oh no! The Chicken ate the Corn!');
          return;
        }
        boatSide = boatSide === 'L' ? 'R' : 'L';
        sound.playPop();
        // Auto-unload on right if solved check
        if (
          boatSide === 'R' &&
          Object.keys(loc).filter((k) => loc[k] === 'R' || loc[k] === 'B').length === 3
        ) {
          Object.keys(loc).forEach((k) => {
            if (loc[k] === 'B') loc[k] = 'R';
          });
          renderRiver();
          win();
          return;
        }
        renderRiver();
      };

      renderRiver();
    }
  },
  {
    id: 14,
    tag: 'Crime Board',
    difficulty: 'Hard',
    title: 'Spot the 3 Lies!',
    prompt: 'Inspect the room with the Magnifying Glass and tap the 3 clues proving he is lying!',
    hint: 'Compare his 3 claims ("left at 8:00", "dry outside", "clean shoes") against the Clock, Umbrella, and Floor Prints!',
    winLine: '3/3 Lies Exposed! Detective instincts on point.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      const found = new Set();

      stage.innerHTML = `
        <div style="position:absolute; left:18px; right:18px; top:14px; background:#fef08a; border:3px solid #1e293b; border-radius:14px; padding:8px 12px; font-size:0.78rem; font-weight:800;">
          🗣️ Suspect: <i>"I arrived at <b>8:00 PM</b>, it was <b>bone dry</b> outside, and my shoes are <b>spotless</b>!"</i>
        </div>

        <button class="clue-spot" data-id="clock" data-lie="1" style="left:45px; top:95px;">
          <div style="font-size:2.3rem;">🕰️</div>
          <div class="clue-reveal" id="cr-clock">9:45 PM!</div>
        </button>

        <button class="clue-spot" data-id="plant" data-lie="0" style="left:220px; top:95px;">
          <div style="font-size:2.3rem;">🪴</div>
          <div class="clue-reveal" id="cr-plant">Normal</div>
        </button>

        <button class="clue-spot" data-id="umbrella" data-lie="1" style="left:395px; top:95px;">
          <div style="font-size:2.3rem;">☂️</div>
          <div class="clue-reveal" id="cr-umbrella">Dripping Wet!</div>
        </button>

        <button class="clue-spot" data-id="cup" data-lie="0" style="left:85px; top:235px;">
          <div style="font-size:2.3rem;">☕</div>
          <div class="clue-reveal" id="cr-cup">Cold</div>
        </button>

        <button class="clue-spot" data-id="prints" data-lie="1" style="left:350px; top:235px;">
          <div style="font-size:2.3rem;">🥾</div>
          <div class="clue-reveal" id="cr-prints">Muddy Prints!</div>
        </button>

        <div id="mag" class="prop-item" style="left:240px; top:248px;">${SVG_MAGNIFIER}</div>
      `;

      const mag = stage.querySelector('#mag');
      const spots = [...stage.querySelectorAll('.clue-spot')];

      makeDraggable(mag, {
        stageEl: stage,
        getScale,
        onMove: (el) => {
          spots.forEach((s) => {
            if (isOverlapping(el, s, 8)) {
              s.querySelector('.clue-reveal').style.opacity = '1';
              s.dataset.inspected = '1';
            }
          });
        }
      });

      spots.forEach((s) => {
        s.onclick = () => {
          if (s.dataset.inspected !== '1') {
            sound.playBuzz();
            toast('🔍 Inspect items with the Magnifying Glass first!');
            return;
          }
          if (s.dataset.lie === '1') {
            if (!found.has(s.dataset.id)) {
              found.add(s.dataset.id);
              s.style.borderColor = '#16a34a';
              s.style.background = '#dcfce7';
              sound.playPop();
              toast(`✅ Lie ${found.size}/3 exposed!`);
              if (found.size === 3) win();
            }
          } else {
            sound.playBuzz();
            toast('❌ That matches his story — look for contradictions!');
          }
        };
      });
    }
  },
  {
    id: 15,
    tag: 'Meta Bomb',
    difficulty: 'Hard',
    title: 'Defuse the Impossible Bomb!',
    prompt: 'Every wire triggers the blast! Stop the timer before it hits 0.',
    hint: 'Do not cut ANY wire! Slide off the "BACK COVER" on the bomb and pull out the Battery!',
    winLine: 'Boom avoided! No power = no explosion.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let timeLeft = 15;
      let coverOpen = false;
      let stopped = false;

      stage.innerHTML = `
        <div style="position:absolute; left:115px; top:48px; width:310px; height:305px; background:#334155; border:4px solid #1e293b; border-radius:24px; box-shadow:0 7px 0 #1e293b; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div id="bomb-clock" style="width:190px; background:#0f172a; border:3px solid #1e293b; border-radius:12px; padding:8px; text-align:center; font-size:2rem; font-weight:900; color:#fb7185; font-family:monospace;">
            00:15
          </div>

          <div style="display:flex; gap:16px;">
            <button class="btn btn-sm wire-btn" style="background:#fecdd3;">✂️ Red</button>
            <button class="btn btn-sm wire-btn" style="background:#bae6fd;">✂️ Blue</button>
            <button class="btn btn-sm wire-btn" style="background:#fef08a;">✂️ Yellow</button>
          </div>

          <div style="position:relative; width:170px; height:72px; background:#1e293b; border-radius:12px; display:flex; align-items:center; justify-content:center;">
            <div id="bomb-battery" class="prop-item" style="left:55px; top:14px; background:#4ade80; border:2.5px solid #1e293b; border-radius:8px; padding:4px 10px; font-weight:900; font-size:0.85rem;">🔋 9V</div>
            <div id="battery-cover" class="prop-item" style="left:0; top:0; width:170px; height:72px; background:#64748b; border:3px solid #1e293b; border-radius:12px; color:#ffffff; font-weight:900; font-size:0.8rem;">
              BACK COVER (Slide)
            </div>
          </div>
        </div>
      `;

      const clockEl = stage.querySelector('#bomb-clock');
      const cover = stage.querySelector('#battery-cover');
      const battery = stage.querySelector('#bomb-battery');

      const timer = setInterval(() => {
        if (stopped) return;
        timeLeft--;
        clockEl.textContent = `00:${String(timeLeft).padStart(2, '0')}`;
        if (timeLeft <= 0) {
          sound.playBuzz();
          toast('💥 Time up! Timer reset — think fast, skip the wires!');
          timeLeft = 15;
        }
      }, 1000);

      stage.querySelectorAll('.wire-btn').forEach((b) => {
        b.onclick = () => {
          sound.playSpark();
          toast('💥 Trap wire! Timer reset! Look somewhere else on the bomb.');
          timeLeft = 15;
        };
      });

      makeDraggable(cover, {
        stageEl: stage,
        getScale,
        onMove: (_, { dx, dy }) => {
          if (Math.hypot(dx, dy) > 45 && !coverOpen) {
            coverOpen = true;
            sound.playPop();
            toast('🔋 Battery exposed! Pull the 9V Battery right out!');
          }
        }
      });

      makeDraggable(battery, {
        stageEl: stage,
        getScale,
        onMove: (_, { dx, dy }) => {
          if (coverOpen && Math.hypot(dx, dy) > 55 && !stopped) {
            stopped = true;
            clearInterval(timer);
            clockEl.textContent = 'DEAD';
            clockEl.style.color = '#4ade80';
            win();
          }
        }
      });

      return () => {
        stopped = true;
        clearInterval(timer);
      };
    }
  }
];
