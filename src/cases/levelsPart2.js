import { isOverlapping, makeDraggable } from '../utils/drag.js';
import { SVG_GHOST, SVG_HARE, SVG_TORTOISE, SVG_VAULT } from '../art/svgArt.js';

export const LEVELS_PART_2 = [
  {
    id: 6,
    tag: 'Wipe & Crack',
    title: 'Open the Secret Safe!',
    prompt: 'Find the hidden 4-digit PIN and unlock the steel vault.',
    hint: 'Drag the Sponge back and forth across the dusty chalkboard on the left to reveal the code!',
    winLine: 'Jackpot! Code 4829 was hiding right under the dust.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let dustOpacity = 1;
      let code = '';

      stage.innerHTML = `
        <div id="chalkboard" style="position:absolute; left:28px; top:55px; width:210px; height:150px; background:#065f46; border:8px solid #92400e; border-radius:14px; box-shadow:0 5px 0 #1e293b; display:flex; flex-direction:column; align-items:center; justify-content:center; overflow:hidden;">
          <div style="font-size:0.78rem; color:#a7f3d0; font-weight:900;">SECRET PIN</div>
          <div style="font-size:2.3rem; font-weight:900; letter-spacing:4px; color:#fef08a;">4829</div>
          <div id="dust-layer" style="position:absolute; inset:0; background:radial-gradient(circle, #94a3b8 25%, #64748b 85%); display:flex; align-items:center; justify-content:center; color:#ffffff; font-size:0.9rem; font-weight:900;">
            ☁️ Thick Dust
          </div>
        </div>

        <div id="cloth" class="prop-item" style="left:90px; top:252px; font-size:2.5rem; background:#ffffff; border:3px solid #1e293b; border-radius:16px; padding:6px 14px; box-shadow:0 4px 0 #1e293b;">🧽</div>

        <div style="position:absolute; left:275px; top:42px; width:235px; height:322px; background:#cbd5e1; border:4px solid #1e293b; border-radius:20px; box-shadow:0 6px 0 #1e293b; padding:14px; display:flex; flex-direction:column; align-items:center; gap:10px;">
          <div style="font-weight:900; font-size:0.86rem; color:#334155;">VAULT LOCK</div>
          <div id="pin-display" style="width:100%; background:#0f172a; border:3px solid #1e293b; border-radius:12px; padding:8px; text-align:center; font-size:1.35rem; font-weight:900; letter-spacing:6px; color:#38bdf8;">----</div>
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; width:100%;">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, 'OK']
              .map((k) => `<button class="safe-key" data-k="${k}">${k}</button>`)
              .join('')}
          </div>
        </div>
      `;

      const dust = stage.querySelector('#dust-layer');
      const board = stage.querySelector('#chalkboard');
      const cloth = stage.querySelector('#cloth');
      const pinDisplay = stage.querySelector('#pin-display');

      let lastWipe = 0;
      makeDraggable(cloth, {
        stageEl: stage,
        getScale,
        onMove: (el) => {
          if (isOverlapping(el, board, 0) && dustOpacity > 0) {
            const now = Date.now();
            if (now - lastWipe > 45) {
              lastWipe = now;
              dustOpacity = Math.max(0, dustOpacity - 0.14);
              dust.style.opacity = String(dustOpacity);
              if (dustOpacity === 0) {
                dust.style.display = 'none';
                sound.playPop();
                toast('✨ Code revealed: 4829! Punch it into the keypad.');
              }
            }
          }
        }
      });

      stage.querySelectorAll('.safe-key').forEach((btn) => {
        btn.onclick = () => {
          const val = btn.dataset.k;
          sound.playTap();
          if (val === 'C') {
            code = '';
          } else if (val === 'OK') {
            if (code === '4829') {
              win();
              return;
            }
            sound.playBuzz();
            toast('❌ Wrong PIN! Try wiping the dusty chalkboard.');
            code = '';
          } else if (code.length < 4) {
            code += val;
          }
          pinDisplay.textContent = code.padEnd(4, '-');
        };
      });
    }
  },
  {
    id: 7,
    tag: 'Rule Breaker',
    title: 'Help the Tortoise Win!',
    prompt: 'The Hare is 10x faster. Make the Tortoise cross the Finish Line first!',
    hint: 'Nobody locked the Finish Flag! Drag the Finish Flag right in front of the Tortoise, then hit START RACE!',
    winLine: 'Work smarter, not harder! Moving the finish line always works.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let racing = false;

      stage.innerHTML = `
        <div style="position:absolute; left:24px; right:24px; top:92px; height:72px; background:#dcfce7; border:3px solid #1e293b; border-radius:16px;"></div>
        <div style="position:absolute; left:24px; right:24px; top:192px; height:72px; background:#dcfce7; border:3px solid #1e293b; border-radius:16px;"></div>

        <div id="finish-flag" class="prop-item" style="left:442px; top:82px; width:64px; height:192px; border-left:5px dashed #ef4444; display:flex; flex-direction:column; align-items:flex-start; padding-left:4px;">
          <span style="font-size:1.9rem;">🏁</span>
          <span style="font-size:0.7rem; font-weight:900; color:#1e293b; background:#fde047; border:2px solid #1e293b; padding:2px 6px; border-radius:8px;">FINISH</span>
        </div>

        <div id="hare" style="position:absolute; left:38px; top:94px; transition:left 0.68s ease-in;">${SVG_HARE}</div>
        <div id="tortoise" style="position:absolute; left:38px; top:200px; transition:left 1.05s linear;">${SVG_TORTOISE}</div>

        <button id="race-go" class="btn btn-primary" style="position:absolute; left:185px; top:308px; width:170px;">
          🏁 START RACE!
        </button>
      `;

      const flag = stage.querySelector('#finish-flag');
      const hare = stage.querySelector('#hare');
      const tortoise = stage.querySelector('#tortoise');
      const goBtn = stage.querySelector('#race-go');

      makeDraggable(flag, {
        stageEl: stage,
        getScale,
        lockY: true
      });

      goBtn.onclick = () => {
        if (racing) return;
        racing = true;
        sound.playTap();
        const flagX = parseFloat(flag.style.left);

        if (flagX <= 190 && flagX >= 60) {
          tortoise.style.left = `${flagX + 8}px`;
          hare.style.left = `${Math.max(38, flagX - 6)}px`;
          setTimeout(() => win(), 800);
          return;
        }

        hare.style.left = `${Math.min(445, flagX)}px`;
        tortoise.style.left = '130px';
        setTimeout(() => {
          sound.playBuzz();
          toast('🐇 Too slow! Can you drag the Finish Flag closer to the Tortoise?');
          hare.style.left = '38px';
          tortoise.style.left = '38px';
          racing = false;
        }, 900);
      };
    }
  },
  {
    id: 8,
    tag: 'Pure Logic',
    title: 'Measure Exactly 4 Liters!',
    prompt: 'Using a 5L Beaker and a 3L Beaker, get exactly 4L inside the 5L Beaker.',
    hint: 'Fill 5L → Pour into 3L (2L left) → Empty 3L → Pour 2L into 3L → Fill 5L → Top up 3L = 4L!',
    winLine: 'Sharp math! Classic water-jug puzzle solved cleanly.',
    mount(ctx) {
      const { stage, sound, win } = ctx;
      let j5 = 0;
      let j3 = 0;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px; padding:16px;">
          <div style="display:flex; gap:36px; align-items:flex-end;">
            <div style="display:flex; flex-direction:column; align-items:center; gap:10px;">
              <div style="width:110px; height:170px; border:4px solid #1e293b; border-top:none; border-radius:0 0 20px 20px; position:relative; overflow:hidden; background:#e0f2fe; box-shadow:0 5px 0 #1e293b;">
                <div id="fill-5" style="position:absolute; bottom:0; left:0; right:0; height:0%; background:linear-gradient(180deg, #38bdf8, #0284c7); transition:height 0.25s ease;"></div>
                <div id="label-5" style="position:relative; z-index:2; height:100%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:1.3rem; color:#1e293b;">0 / 5 L</div>
              </div>
              <div style="display:flex; gap:6px;">
                <button id="fill5-btn" class="btn btn-blue btn-sm">Fill</button>
                <button id="empty5-btn" class="btn btn-sm">Empty</button>
              </div>
            </div>

            <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:48px;">
              <button id="pour-5to3" class="btn btn-gold btn-sm">5L → 3L</button>
              <button id="pour-3to5" class="btn btn-gold btn-sm">3L → 5L</button>
            </div>

            <div style="display:flex; flex-direction:column; align-items:center; gap:10px;">
              <div style="width:90px; height:118px; border:4px solid #1e293b; border-top:none; border-radius:0 0 18px 18px; position:relative; overflow:hidden; background:#f3e8ff; box-shadow:0 5px 0 #1e293b;">
                <div id="fill-3" style="position:absolute; bottom:0; left:0; right:0; height:0%; background:linear-gradient(180deg, #c084fc, #7e22ce); transition:height 0.25s ease;"></div>
                <div id="label-3" style="position:relative; z-index:2; height:100%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:1.15rem; color:#1e293b;">0 / 3 L</div>
              </div>
              <div style="display:flex; gap:6px;">
                <button id="fill3-btn" class="btn btn-blue btn-sm">Fill</button>
                <button id="empty3-btn" class="btn btn-sm">Empty</button>
              </div>
            </div>
          </div>
        </div>
      `;

      const updateJugs = () => {
        stage.querySelector('#fill-5').style.height = `${(j5 / 5) * 100}%`;
        stage.querySelector('#label-5').textContent = `${j5} / 5 L`;
        stage.querySelector('#fill-3').style.height = `${(j3 / 3) * 100}%`;
        stage.querySelector('#label-3').textContent = `${j3} / 3 L`;
        if (j5 === 4) win();
      };

      stage.querySelector('#fill5-btn').onclick = () => { sound.playPop(); j5 = 5; updateJugs(); };
      stage.querySelector('#empty5-btn').onclick = () => { sound.playTap(); j5 = 0; updateJugs(); };
      stage.querySelector('#fill3-btn').onclick = () => { sound.playPop(); j3 = 3; updateJugs(); };
      stage.querySelector('#empty3-btn').onclick = () => { sound.playTap(); j3 = 0; updateJugs(); };

      stage.querySelector('#pour-5to3').onclick = () => {
        const move = Math.min(j5, 3 - j3);
        j5 -= move;
        j3 += move;
        sound.playPop();
        updateJugs();
      };

      stage.querySelector('#pour-3to5').onclick = () => {
        const move = Math.min(j3, 5 - j5);
        j3 -= move;
        j5 += move;
        sound.playPop();
        updateJugs();
      };
    }
  },
  {
    id: 9,
    tag: 'Detective UV',
    title: 'Spot the Fake Ghost!',
    prompt: 'One ghost is a prankster in a bedsheet! Scan and expose the fake.',
    hint: 'Drag the glowing UV Flashlight over each ghost to see what is hiding underneath!',
    winLine: 'Unmasked! Real ghosts definitely do not wear sneakers.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      stage.classList.add('scene-spooky');
      let scannedFake = false;

      stage.innerHTML = `
        <div class="ghost-wrap" id="g1" style="left:52px; top:70px;">
          ${SVG_GHOST}
          <div class="uv-reveal" id="uv1" style="color:#38bdf8;">✨ Real Spirit</div>
        </div>

        <div class="ghost-wrap" id="g2" style="left:212px; top:70px; animation-delay:0.4s;">
          ${SVG_GHOST}
          <div class="uv-reveal" id="uv2" style="color:#38bdf8;">✨ Real Spirit</div>
        </div>

        <div class="ghost-wrap" id="g3" style="left:372px; top:70px; animation-delay:0.8s;">
          ${SVG_GHOST}
          <div class="uv-reveal" id="uv3" style="color:#fde047;">👟 SNEAKERS!</div>
        </div>

        <div id="uv-torch" class="prop-item" style="left:222px; top:286px; background:#fde047; color:#1e293b; border:3px solid #1e293b; border-radius:999px; padding:8px 18px; font-size:1.3rem; font-weight:900; box-shadow:0 4px 0 #1e293b;">
          🔦 UV SCAN
        </div>
      `;

      const torch = stage.querySelector('#uv-torch');
      const g1 = stage.querySelector('#g1');
      const g2 = stage.querySelector('#g2');
      const g3 = stage.querySelector('#g3');

      makeDraggable(torch, {
        stageEl: stage,
        getScale,
        onMove: (el) => {
          stage.querySelector('#uv1').style.opacity = isOverlapping(el, g1, 16) ? '1' : '0';
          stage.querySelector('#uv2').style.opacity = isOverlapping(el, g2, 16) ? '1' : '0';
          const hit3 = isOverlapping(el, g3, 16);
          stage.querySelector('#uv3').style.opacity = hit3 ? '1' : '0';
          if (hit3 && !scannedFake) {
            scannedFake = true;
            sound.playPop();
            toast('👟 Sneakers spotted under the sheet! Tap that fake ghost!');
          }
        }
      });

      g1.onclick = () => { sound.playBuzz(); toast('👻 Nope, that ghost is genuinely floating!'); };
      g2.onclick = () => { sound.playBuzz(); toast('👻 That one is real too!'); };
      g3.onclick = () => {
        if (!scannedFake) {
          sound.playBuzz();
          toast('🔦 Scan with the UV Flashlight first — no blind guessing!');
          return;
        }
        win();
      };
    }
  },
  {
    id: 10,
    tag: 'Meta Finale',
    title: 'Unlock the Boss Vault!',
    prompt: 'There is NO key inside the room... or is it hiding on your screen?',
    hint: 'Look at the top bar! Drag the golden 🔑 icon right off the "Hint" button and drop it onto the Vault keyhole!',
    winLine: 'LEGENDARY! You broke the 4th wall and outsmarted every puzzle!',
    mount(ctx) {
      const { stage, sound, toast, win, headerKeyEl } = ctx;

      stage.innerHTML = `
        <div style="position:absolute; left:165px; top:38px;">
          ${SVG_VAULT}
        </div>
        <div id="keyhole" style="position:absolute; left:240px; top:125px; width:68px; height:68px; border-radius:999px; background:#0f172a; border:3.5px dashed #fde047; display:flex; align-items:center; justify-content:center; font-size:1.9rem; cursor:pointer;">
          🔒
        </div>
        <div style="position:absolute; left:100px; right:100px; bottom:24px; text-align:center; font-weight:900; font-size:0.92rem; color:#475569;">
          Search the whole screen carefully...
        </div>
      `;

      const keyhole = stage.querySelector('#keyhole');
      keyhole.onclick = () => {
        sound.playBuzz();
        toast('🔒 Locked tight! Look closely at the buttons at the top of your screen...');
      };

      if (headerKeyEl) {
        headerKeyEl.classList.add('active-meta-key');
        let dragging = false;
        let clone = null;

        const onDown = (e) => {
          e.preventDefault();
          e.stopPropagation();
          dragging = true;
          sound.playTap();

          clone = document.createElement('div');
          clone.textContent = '🔑';
          clone.style.position = 'fixed';
          clone.style.fontSize = '2.5rem';
          clone.style.zIndex = '9999';
          clone.style.pointerEvents = 'none';
          clone.style.left = `${e.clientX - 20}px`;
          clone.style.top = `${e.clientY - 20}px`;
          clone.style.filter = 'drop-shadow(0 4px 10px rgba(250,204,21,0.8))';
          document.body.appendChild(clone);
          headerKeyEl.style.opacity = '0.2';
        };

        const onMove = (e) => {
          if (!dragging || !clone) return;
          clone.style.left = `${e.clientX - 20}px`;
          clone.style.top = `${e.clientY - 20}px`;
        };

        const onUp = () => {
          if (!dragging) return;
          dragging = false;
          if (clone) {
            const cRect = clone.getBoundingClientRect();
            const kRect = keyhole.getBoundingClientRect();
            const hit = !(
              cRect.right < kRect.left - 14 ||
              cRect.left > kRect.right + 14 ||
              cRect.bottom < kRect.top - 14 ||
              cRect.top > kRect.bottom + 14
            );
            clone.remove();
            clone = null;
            if (hit) {
              keyhole.textContent = '🔓';
              keyhole.style.borderColor = '#4ade80';
              win();
              return;
            }
          }
          headerKeyEl.style.opacity = '1';
        };

        headerKeyEl.addEventListener('pointerdown', onDown);
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);

        return () => {
          headerKeyEl.removeEventListener('pointerdown', onDown);
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          headerKeyEl.classList.remove('active-meta-key');
          headerKeyEl.style.opacity = '1';
          clone?.remove();
        };
      }
    }
  }
];
