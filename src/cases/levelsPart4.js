import { isOverlapping, makeDraggable } from '../utils/drag.js';
import { svgPotion } from '../art/svgArt.js';

export const LEVELS_PART_4 = [
  {
    id: 16,
    tag: 'Master Grid',
    difficulty: 'Master',
    title: 'Lights Out Security Panel!',
    prompt: 'Tapping a tile flips it AND its neighbors. Turn ALL 9 nodes Green!',
    hint: 'From this exact pattern, tap Top-Left (1,1), Middle-Right (2,3), and Bottom-Left (3,1)!',
    winLine: 'Security grid bypassed! 3-move Lights-Out mastery.',
    mount(ctx) {
      const { stage, sound, win } = ctx;
      // Verified 3-click solvable from clicks (0,0), (1,2), (2,0)
      const board = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 0]
      ];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px;">
          <div id="lights-grid" style="display:grid; grid-template-columns:repeat(3, 86px); gap:10px;"></div>
        </div>
      `;

      const gridEl = stage.querySelector('#lights-grid');

      const toggle = (r, c) => {
        if (r >= 0 && r < 3 && c >= 0 && c < 3) {
          board[r][c] = board[r][c] ? 0 : 1;
        }
      };

      const render = () => {
        gridEl.innerHTML = '';
        let allGreen = true;
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const on = board[r][c] === 1;
            if (!on) allGreen = false;
            const btn = document.createElement('button');
            btn.className = 'btn';
            btn.style.height = '82px';
            btn.style.fontSize = '1.5rem';
            btn.style.background = on ? '#4ade80' : '#fb7185';
            btn.textContent = on ? '🟢' : '🔴';
            btn.onclick = () => {
              sound.playTap();
              toggle(r, c);
              toggle(r - 1, c);
              toggle(r + 1, c);
              toggle(r, c - 1);
              toggle(r, c + 1);
              render();
            };
            gridEl.appendChild(btn);
          }
        }
        if (allGreen) win();
      };

      render();
    }
  },
  {
    id: 17,
    tag: 'Alchemy Logic',
    difficulty: 'Master',
    title: 'Order the Antidote Potions!',
    prompt: 'Place all 4 potions into Slots 1–4 following every clue.',
    hint: 'Red = Slot 4. Blue is directly left of Gold (neither end for Gold), and Green cannot touch Red → Green, Blue, Gold, Red!',
    winLine: 'Alchemist Master! Exact sequence: Green → Blue → Gold → Red.',
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      const slots = [null, null, null, null];
      let selected = null;
      const potions = [
        { id: 'green', color: '#22c55e', label: 'GRN' },
        { id: 'blue', color: '#38bdf8', label: 'BLU' },
        { id: 'gold', color: '#facc15', label: 'GLD' },
        { id: 'red', color: '#ef4444', label: 'RED' }
      ];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="background:#fef08a; border:2.5px solid #1e293b; border-radius:14px; padding:10px 14px; font-size:0.78rem; font-weight:800; line-height:1.45; width:100%;">
            • <b>Red</b> is in Slot 4. &nbsp;• <b>Gold</b> is NOT in Slot 1 or 4.<br/>
            • <b>Blue</b> is immediately left of <b>Gold</b>. &nbsp;• <b>Green</b> is NOT next to Red.
          </div>

          <div id="potion-slots" style="display:flex; gap:14px;">
            ${[0, 1, 2, 3]
              .map(
                (i) => `
              <button class="potion-slot" data-s="${i}" style="width:88px; height:102px; background:#ffffff; border:3px dashed #1e293b; border-radius:16px; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer;">
                <span style="font-size:0.74rem; font-weight:900; color:#64748b;">Slot ${i + 1}</span>
              </button>
            `
              )
              .join('')}
          </div>

          <div id="potion-tray" style="display:flex; gap:14px;"></div>
          <button id="check-potions" class="btn btn-primary btn-sm">🧪 Brew Formula</button>
        </div>
      `;

      const render = () => {
        const trayEl = stage.querySelector('#potion-tray');
        trayEl.innerHTML = '';
        potions.forEach((p) => {
          const placed = slots.includes(p.id);
          const btn = document.createElement('button');
          btn.className = 'btn btn-sm';
          btn.style.padding = '6px 10px';
          btn.style.opacity = placed ? '0.35' : '1';
          btn.style.outline = selected === p.id ? '3px solid #0284c7' : 'none';
          btn.disabled = placed;
          btn.innerHTML = svgPotion(p.color, p.label);
          btn.onclick = () => {
            sound.playTap();
            selected = p.id;
            render();
          };
          trayEl.appendChild(btn);
        });

        stage.querySelectorAll('.potion-slot').forEach((slotEl) => {
          const idx = Number(slotEl.dataset.s);
          const pid = slots[idx];
          if (pid) {
            const p = potions.find((x) => x.id === pid);
            slotEl.innerHTML = svgPotion(p.color, p.label);
          } else {
            slotEl.innerHTML = `<span style="font-size:0.74rem; font-weight:900; color:#64748b;">Slot ${idx + 1}</span>`;
          }
          slotEl.onclick = () => {
            if (pid && !selected) {
              slots[idx] = null;
              sound.playTap();
              render();
              return;
            }
            if (selected) {
              slots[idx] = selected;
              selected = null;
              sound.playPop();
              render();
            }
          };
        });
      };

      stage.querySelector('#check-potions').onclick = () => {
        if (slots.includes(null)) {
          sound.playBuzz();
          toast('🧪 Fill all 4 slots first! Tap a bottle, then tap a slot.');
          return;
        }
        if (
          slots[0] === 'green' &&
          slots[1] === 'blue' &&
          slots[2] === 'gold' &&
          slots[3] === 'red'
        ) {
          win();
        } else {
          sound.playBuzz();
          toast('❌ Poison! Check every clue again (tap a slot to remove).');
        }
      };

      render();
    }
  },
  {
    id: 18,
    tag: 'Stealth Puzzle',
    difficulty: 'Master',
    title: 'Bypass the Laser Vault!',
    prompt: 'Grab the Ruby Jewel without triggering the alarm lasers!',
    hint: 'Something suspicious is hanging on the wall! Slide the Painting aside to find the Power Breaker!',
    winLine: 'Smooth heist! Always check behind wall art.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let lasersOn = true;

      stage.innerHTML = `
        <div style="position:absolute; left:60px; top:85px; width:130px; height:120px; background:#e2e8f0; border:3px solid #1e293b; border-radius:14px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;">
          <span style="font-size:0.72rem; font-weight:900;">LASER POWER</span>
          <button id="breaker-btn" class="btn btn-sm" style="background:#ef4444; color:#ffffff;">ON</button>
        </div>

        <div id="painting" class="prop-item" style="left:50px; top:76px; width:150px; height:138px; background:#fef3c7; border:6px solid #92400e; border-radius:10px; box-shadow:0 5px 0 #1e293b; flex-direction:column;">
          <span style="font-size:2.4rem;">🖼️</span>
          <span style="font-size:0.74rem; font-weight:900; color:#78350f;">Mona Cat</span>
        </div>

        <div id="laser-grid" style="position:absolute; left:290px; top:55px; width:205px; height:270px; border:3px solid #1e293b; border-radius:18px; background:#0f172a; display:flex; align-items:center; justify-content:center;">
          <button id="ruby-btn" style="background:transparent; border:none; font-size:3.6rem; cursor:pointer;">💎</button>
          <div id="laser-beams" style="position:absolute; inset:0; pointer-events:none; display:flex; flex-direction:column; justify-content:space-evenly; padding:18px;">
            <div style="height:5px; background:#f43f5e; box-shadow:0 0 12px #f43f5e;"></div>
            <div style="height:5px; background:#f43f5e; box-shadow:0 0 12px #f43f5e;"></div>
            <div style="height:5px; background:#f43f5e; box-shadow:0 0 12px #f43f5e;"></div>
          </div>
        </div>
      `;

      makeDraggable(stage.querySelector('#painting'), {
        stageEl: stage,
        getScale
      });

      const breaker = stage.querySelector('#breaker-btn');
      breaker.onclick = () => {
        lasersOn = false;
        sound.playPop();
        breaker.textContent = 'OFF';
        breaker.style.background = '#4ade80';
        breaker.style.color = '#052e16';
        stage.querySelector('#laser-beams').style.display = 'none';
        toast('🔌 Lasers powered down! Grab the diamond!');
      };

      stage.querySelector('#ruby-btn').onclick = () => {
        if (lasersOn) {
          sound.playBuzz();
          toast('🚨 ALARM! You cannot reach past active lasers!');
          return;
        }
        win();
      };
    }
  },
  {
    id: 19,
    tag: 'Paradox Logic',
    difficulty: 'Master',
    title: 'The Two Guards Riddle!',
    prompt: 'One guard ALWAYS tells the truth, one ALWAYS lies. Ask 1 question, then pick the Safe Door!',
    hint: 'Ask "Which door would the OTHER guard say is SAFE?" Both guards will point to the TRAP door — so pick the opposite!',
    winLine: 'Master logician! Double-negation always exposes the truth.',
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let asked = false;
      // Left Guard = Truth, Right Guard = Liar. Safe Door = Door B
      let selectedGuard = 'L';

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:14px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:flex; gap:36px;">
            <button id="door-A" class="btn" style="width:120px; height:84px; background:#fed7aa; flex-direction:column;">
              🚪 <b>Door A</b>
            </button>
            <button id="door-B" class="btn" style="width:120px; height:84px; background:#fed7aa; flex-direction:column;">
              🚪 <b>Door B</b>
            </button>
          </div>

          <div style="display:flex; gap:24px; align-items:center;">
            <button id="g-left" class="btn btn-blue btn-sm">🛡️ Guard 1 (Selected)</button>
            <button id="g-right" class="btn btn-sm">🛡️ Guard 2</button>
          </div>

          <div id="guard-reply" style="width:100%; min-height:46px; background:#e0f2fe; border:2.5px solid #1e293b; border-radius:12px; padding:8px 12px; font-weight:800; font-size:0.86rem; text-align:center;">
            Select a guard and ask 1 question below:
          </div>

          <div style="display:flex; flex-direction:column; gap:6px; width:100%;">
            <button class="btn btn-sm q-btn" data-q="1">"Are you the truth-teller?"</button>
            <button class="btn btn-sm q-btn" data-q="2">"Is Door A safe?"</button>
            <button class="btn btn-gold btn-sm q-btn" data-q="3">"Which door would the OTHER guard say is SAFE?"</button>
          </div>
        </div>
      `;

      const gL = stage.querySelector('#g-left');
      const gR = stage.querySelector('#g-right');
      const replyEl = stage.querySelector('#guard-reply');

      gL.onclick = () => {
        selectedGuard = 'L';
        gL.className = 'btn btn-blue btn-sm';
        gL.textContent = '🛡️ Guard 1 (Selected)';
        gR.className = 'btn btn-sm';
        gR.textContent = '🛡️ Guard 2';
      };
      gR.onclick = () => {
        selectedGuard = 'R';
        gR.className = 'btn btn-blue btn-sm';
        gR.textContent = '🛡️ Guard 2 (Selected)';
        gL.className = 'btn btn-sm';
        gL.textContent = '🛡️ Guard 1';
      };

      stage.querySelectorAll('.q-btn').forEach((b) => {
        b.onclick = () => {
          if (asked) {
            sound.playBuzz();
            toast('☝️ Only 1 question allowed! Choose a door above.');
            return;
          }
          asked = true;
          sound.playPop();
          const q = b.dataset.q;
          const gName = selectedGuard === 'L' ? 'Guard 1' : 'Guard 2';
          if (q === '1') {
            replyEl.textContent = `${gName}: "Yes, of course I always tell the truth!"`;
          } else if (q === '2') {
            replyEl.textContent =
              selectedGuard === 'L'
                ? `${gName}: "No, Door A is NOT safe."`
                : `${gName}: "Yes, Door A is 100% safe!"`;
          } else {
            replyEl.textContent = `${gName}: "The other guard would definitely say Door A is SAFE!"`;
          }
        };
      });

      stage.querySelector('#door-A').onclick = () => {
        sound.playBuzz();
        toast('🕳️ Trap Door! Resetting level — think about that 3rd question!');
        asked = false;
        replyEl.textContent = 'Trap hit! Ask 1 question again and deduce wisely:';
      };
      stage.querySelector('#door-B').onclick = () => {
        if (!asked) {
          sound.playBuzz();
          toast('🗣️ Ask 1 question first — no guessing!');
          return;
        }
        win();
      };
    }
  },
  {
    id: 20,
    tag: 'Grandmaster Boss',
    difficulty: 'Master',
    title: 'The Grandmaster Paradox!',
    prompt: 'Uncover the secret UV switch, decode the wall runes, and open the Master Chest!',
    hint: 'Drag the heavy "FINAL BOSS" plaque aside → press the UV Switch → match the 3 glowing symbols (★ ▲ ◆) on the chest!',
    winLine: 'GRANDMASTER! You conquered all 20 levels of OUTSMART!',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      const symbols = ['●', '★', '▲', '◆', '■'];
      const picks = [0, 0, 0];
      let uvOn = false;

      stage.innerHTML = `
        <div style="position:absolute; left:36px; top:38px; width:160px; height:90px; background:#e2e8f0; border:3px solid #1e293b; border-radius:14px; display:flex; align-items:center; justify-content:center;">
          <button id="uv-power" class="btn btn-sm" style="background:#a855f7; color:#ffffff;">⚡ UV LIGHT</button>
        </div>

        <div id="boss-plaque" class="prop-item" style="left:28px; top:30px; width:176px; height:106px; background:#facc15; border:4px solid #1e293b; border-radius:16px; box-shadow:0 5px 0 #1e293b; font-weight:900; font-size:1rem;">
          👑 FINAL BOSS
        </div>

        <div id="secret-wall" style="position:absolute; left:240px; top:32px; width:266px; height:104px; background:#0f172a; border:4px solid #1e293b; border-radius:16px; display:flex; align-items:center; justify-content:center; font-size:2.1rem; letter-spacing:14px; color:#1e293b;">
          <span id="uv-runes" style="opacity:0.06; color:#38bdf8; text-shadow:0 0 16px #38bdf8;">★ ▲ ◆</span>
        </div>

        <div style="position:absolute; left:80px; right:80px; bottom:24px; background:#cbd5e1; border:4px solid #1e293b; border-radius:20px; box-shadow:0 6px 0 #1e293b; padding:16px; display:flex; flex-direction:column; align-items:center; gap:12px;">
          <div style="display:flex; gap:16px;">
            ${[0, 1, 2]
              .map(
                (i) => `<button class="btn rune-dial" data-i="${i}" style="width:74px; height:64px; font-size:1.7rem;">●</button>`
              )
              .join('')}
          </div>
          <button id="open-boss-chest" class="btn btn-primary" style="width:220px;">👑 Open Grandmaster Chest</button>
        </div>
      `;

      makeDraggable(stage.querySelector('#boss-plaque'), {
        stageEl: stage,
        getScale
      });

      stage.querySelector('#uv-power').onclick = () => {
        uvOn = true;
        sound.playPop();
        stage.querySelector('#uv-runes').style.opacity = '1';
        toast('🔮 UV Runes revealed on the dark panel!');
      };

      stage.querySelectorAll('.rune-dial').forEach((btn) => {
        btn.onclick = () => {
          const i = Number(btn.dataset.i);
          picks[i] = (picks[i] + 1) % symbols.length;
          btn.textContent = symbols[picks[i]];
          sound.playTap();
        };
      });

      stage.querySelector('#open-boss-chest').onclick = () => {
        if (!uvOn) {
          sound.playBuzz();
          toast('🔍 Find the UV Light switch hidden on the screen first!');
          return;
        }
        if (
          symbols[picks[0]] === '★' &&
          symbols[picks[1]] === '▲' &&
          symbols[picks[2]] === '◆'
        ) {
          win();
        } else {
          sound.playBuzz();
          toast('❌ Wrong rune combo! Match ★ ▲ ◆.');
        }
      };
    }
  }
];
