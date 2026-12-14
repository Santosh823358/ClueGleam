import { isOverlapping, makeDraggable } from '../utils/drag.js';
import {
  SVG_BANANA,
  SVG_BOOK,
  SVG_CAP,
  SVG_CAT,
  SVG_COIN,
  SVG_COMB,
  SVG_GYM_BAG,
  SVG_HEADPHONES,
  SVG_SLEEPER,
  svgSuspect
} from '../art/svgArt.js';

export const LEVELS_PART_1 = [
  {
    id: 1,
    tag: 'Out-of-the-Box',
    title: 'Turn On the Light!',
    prompt: 'It is way too dark to see anything!',
    hint: 'The wall switch is busted! Grab the yellow word "DARK" and throw it into the Trash Bin.',
    winLine: 'Genius! You literally threw the darkness in the trash.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      stage.classList.add('scene-dark');

      stage.innerHTML = `
        <div class="prop" style="left:235px; top:0px; width:70px; pointer-events:none;">
          <svg viewBox="0 0 80 120">
            <line x1="40" y1="0" x2="40" y2="48" stroke="#94a3b8" stroke-width="5"/>
            <path id="bulb-glass" d="M40 46c-18 0-30 13-30 29 0 12 7 21 15 27h30c8-6 15-15 15-27 0-16-12-29-30-29z" fill="#334155" stroke="#cbd5e1" stroke-width="3.5"/>
            <rect x="28" y="102" width="24" height="12" rx="4" fill="#94a3b8"/>
          </svg>
        </div>

        <button id="broken-switch" class="prop-btn" style="left:66px; top:190px; width:100px; height:114px;">
          <svg viewBox="0 0 80 96">
            <rect x="8" y="6" width="64" height="84" rx="12" fill="#e2e8f0" stroke="#1e293b" stroke-width="4"/>
            <rect x="26" y="24" width="28" height="44" rx="6" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
            <path d="M18 18l14 14m24 36l-10-12" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/>
          </svg>
          <span class="prop-label">Switch</span>
        </button>

        <div id="trash-bin" class="prop" style="left:388px; top:248px; width:100px; height:116px; text-align:center;">
          <svg viewBox="0 0 90 100">
            <rect x="18" y="24" width="54" height="66" rx="10" fill="#64748b" stroke="#1e293b" stroke-width="4"/>
            <rect x="12" y="14" width="66" height="12" rx="5" fill="#94a3b8" stroke="#1e293b" stroke-width="3.5"/>
            <rect x="34" y="6" width="22" height="10" rx="4" fill="#cbd5e1" stroke="#1e293b" stroke-width="3"/>
            <line x1="33" y1="38" x2="33" y2="76" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
            <line x1="45" y1="38" x2="45" y2="76" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
            <line x1="57" y1="38" x2="57" y2="76" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
          </svg>
          <span class="prop-label">Trash</span>
        </div>
      `;

      const wordChip = document.createElement('div');
      wordChip.className = 'draggable-word';
      wordChip.textContent = 'DARK';
      wordChip.style.left = '278px';
      wordChip.style.top = '144px';
      stage.appendChild(wordChip);

      const caption = document.createElement('div');
      caption.className = 'stage-subcaption';
      caption.innerHTML = 'This room is way too <span class="ghost-gap">[ _____ ]</span> right now!';
      stage.appendChild(caption);

      // Align DARK chip cleanly over the gap regardless of font metrics or device DPI
      const gap = caption.querySelector('.ghost-gap');
      if (gap) {
        gap.style.display = 'inline-block';
        gap.style.width = `${Math.max(86, wordChip.offsetWidth + 8)}px`;
        gap.style.textAlign = 'center';
        const gx = caption.offsetLeft + gap.offsetLeft + Math.round((gap.offsetWidth - wordChip.offsetWidth) / 2);
        const gy = caption.offsetTop + gap.offsetTop - 6;
        wordChip.style.left = `${gx}px`;
        wordChip.style.top = `${gy}px`;
      }

      const sw = stage.querySelector('#broken-switch');
      sw.onclick = () => {
        sound.playSpark();
        sw.classList.remove('shake');
        void sw.offsetWidth;
        sw.classList.add('shake');
        toast('⚡ Switch is fried! Try another way to get rid of the dark.');
      };

      const bin = stage.querySelector('#trash-bin');
      const bulb = stage.querySelector('#bulb-glass');

      makeDraggable(wordChip, {
        stageEl: stage,
        getScale,
        onEnd: (el, { baseLeft, baseTop }) => {
          if (isOverlapping(el, bin, 10)) {
            sound.playPop();
            el.style.display = 'none';
            stage.classList.remove('scene-dark');
            stage.classList.add('scene-lit');
            bulb.setAttribute('fill', '#fde047');
            bulb.setAttribute('stroke', '#1e293b');
            win();
          } else {
            el.style.left = `${baseLeft}px`;
            el.style.top = `${baseTop}px`;
          }
        }
      });
    }
  },
  {
    id: 2,
    tag: 'Mini Detective',
    title: 'Who Stole the Cookies?',
    prompt: 'Inspect their stuff to find proof, then tap the thief!',
    hint: 'Drag their Bag, Book, and Cap aside! One of them is hiding the stolen cookies.',
    winLine: 'Busted! Aarav stuffed the cookies under his red cap!',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let proofFound = false;

      stage.innerHTML = `
        <div class="prop" style="left:210px; top:14px; width:120px; text-align:center; pointer-events:none;">
          <div style="display:inline-block; background:#e0f2fe; border:3px solid #1e293b; border-radius:14px; padding:4px 12px; font-weight:900; font-size:0.8rem;">
            🫙 Empty Cookie Jar
          </div>
        </div>

        <div class="suspect-card" id="sus-riya" style="left:24px; top:78px;">
          <div class="speech">"I was at the gym!"</div>
          ${svgSuspect('riya')}
          <div class="name">Riya</div>
          <div id="riya-clue" class="hidden-clue" style="color:#0284c7;">🏋️‍♀️ Dumbbell</div>
        </div>
        <div id="drag-bag" class="prop-item" style="left:64px; top:284px;">${SVG_GYM_BAG}</div>

        <div class="suspect-card" id="sus-aarav" style="left:196px; top:78px;">
          <div class="speech">"I was napping!"</div>
          ${svgSuspect('aarav')}
          <div class="name">Aarav</div>
          <div id="aarav-clue" class="hidden-clue" style="color:#dc2626;">🍪 STOLEN COOKIES!</div>
        </div>
        <div id="drag-cap" class="prop-item" style="left:235px; top:104px;">${SVG_CAP}</div>

        <div class="suspect-card" id="sus-kabir" style="left:368px; top:78px;">
          <div class="speech">"I was studying!"</div>
          ${svgSuspect('kabir')}
          <div class="name">Kabir</div>
          <div id="kabir-clue" class="hidden-clue" style="color:#16a34a;">📐 Math Notes</div>
        </div>
        <div id="drag-book" class="prop-item" style="left:412px; top:280px;">${SVG_BOOK}</div>
      `;

      const bag = stage.querySelector('#drag-bag');
      const cap = stage.querySelector('#drag-cap');
      const book = stage.querySelector('#drag-book');

      makeDraggable(bag, {
        stageEl: stage,
        getScale,
        onMove: () => stage.querySelector('#riya-clue').classList.add('revealed')
      });

      makeDraggable(book, {
        stageEl: stage,
        getScale,
        onMove: () => stage.querySelector('#kabir-clue').classList.add('revealed')
      });

      makeDraggable(cap, {
        stageEl: stage,
        getScale,
        onMove: (_, { dx, dy }) => {
          if (Math.hypot(dx, dy) > 26 && !proofFound) {
            proofFound = true;
            sound.playPop();
            stage.querySelector('#aarav-clue').classList.add('revealed');
            toast('🍪 Caught red-handed! Now tap Aarav to accuse him!');
          }
        }
      });

      stage.querySelector('#sus-riya').onclick = () => {
        sound.playBuzz();
        toast('❌ Riya really does have gym gear. Not her!');
      };
      stage.querySelector('#sus-kabir').onclick = () => {
        sound.playBuzz();
        toast('❌ Kabir only has math notes!');
      };
      stage.querySelector('#sus-aarav').onclick = () => {
        if (!proofFound) {
          sound.playBuzz();
          toast('🔍 Need hard proof first! Drag their items to inspect.');
          return;
        }
        win();
      };
    }
  },
  {
    id: 3,
    tag: 'Visual Twist',
    title: 'Rescue the Kitten!',
    prompt: 'The ladder is way too short to reach the high shelf!',
    hint: 'Grab the yellow STRETCH handle on top of the ladder and pull it upward, then position it under the shelf!',
    winLine: 'Purr-fect! Elastic engineering saves the day.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;

      stage.innerHTML = `
        <div style="position:absolute; left:300px; top:86px; width:190px; height:16px; background:#b45309; border:3px solid #1e293b; border-radius:8px;"></div>
        <div id="cat-box" style="position:absolute; left:356px; top:12px;">${SVG_CAT}</div>

        <div id="ladder-wrap" style="position:absolute; left:105px; top:220px; width:88px; height:140px;">
          <div id="ladder-handle" style="position:absolute; top:-20px; left:6px; right:6px; height:26px; background:#fde047; color:#1e293b; border:2.5px solid #1e293b; border-radius:999px; font-size:0.7rem; font-weight:900; display:flex; align-items:center; justify-content:center; cursor:ns-resize; box-shadow:0 3px 0 #1e293b;">
            ▲ STRETCH
          </div>
          <div style="width:100%; height:100%; border-left:9px solid #d97706; border-right:9px solid #d97706; background:repeating-linear-gradient(to bottom, transparent 0px, transparent 22px, #92400e 22px, #92400e 29px); border-radius:4px;"></div>
        </div>
      `;

      const wrap = stage.querySelector('#ladder-wrap');
      const handle = stage.querySelector('#ladder-handle');

      makeDraggable(wrap, {
        stageEl: stage,
        getScale,
        onEnd: () => checkReach()
      });

      let stretching = false;
      let startY = 0;
      let startTop = 220;
      let startH = 140;

      handle.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        e.preventDefault();
        stretching = true;
        startY = e.clientY;
        startTop = parseFloat(wrap.style.top);
        startH = parseFloat(wrap.style.height);
        handle.setPointerCapture?.(e.pointerId);
      });

      handle.addEventListener('pointermove', (e) => {
        if (!stretching) return;
        const scale = getScale() || 1;
        const dy = (e.clientY - startY) / scale;
        const newH = Math.max(90, Math.min(315, startH - dy));
        const newTop = Math.max(48, startTop - (newH - startH));
        wrap.style.height = `${newH}px`;
        wrap.style.top = `${newTop}px`;
      });

      const endStretch = (e) => {
        if (!stretching) return;
        stretching = false;
        handle.releasePointerCapture?.(e.pointerId);
        sound.playPop();
        checkReach();
      };

      handle.addEventListener('pointerup', endStretch);
      handle.addEventListener('pointercancel', endStretch);

      function checkReach() {
        const h = parseFloat(wrap.style.height);
        const top = parseFloat(wrap.style.top);
        const left = parseFloat(wrap.style.left);
        if (h >= 240 && top <= 118 && left >= 255 && left <= 440) {
          win();
        } else if (h < 220 && left >= 255) {
          toast('📏 Still too short! Drag the yellow top handle upward.');
        }
      }
    }
  },
  {
    id: 4,
    tag: 'Science Trick',
    title: 'Charge the Dead Phone!',
    prompt: 'The charger cable snapped! Fix the circuit and plug it in.',
    hint: 'Metal conducts electricity! Drop the Copper Coin into the broken wire gap, then drag the Plug to the Wall Socket.',
    winLine: '100% Charged! The copper coin completed the electrical loop.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let wireFixed = false;

      stage.innerHTML = `
        <div id="wall-socket" style="position:absolute; left:412px; top:68px; width:88px; height:98px; background:#ffffff; border-radius:16px; border:3.5px solid #1e293b; box-shadow:0 4px 0 #1e293b; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;">
          <div style="display:flex; gap:14px;">
            <div style="width:9px; height:18px; background:#1e293b; border-radius:4px;"></div>
            <div style="width:9px; height:18px; background:#1e293b; border-radius:4px;"></div>
          </div>
          <span style="font-size:0.7rem; font-weight:900;">OUTLET</span>
        </div>

        <div id="phone-box" style="position:absolute; left:36px; top:66px; width:104px; height:164px; background:#1e293b; border:4px solid #0f172a; border-radius:20px; box-shadow:0 6px 0 #0f172a; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; color:#ffffff;">
          <div id="phone-emoji" style="font-size:2.3rem;">🪫</div>
          <div id="batt-pct" style="font-weight:900; color:#fb7185; font-size:1.2rem;">0%</div>
        </div>

        <svg viewBox="0 0 540 400" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">
          <path d="M140 155 L220 155" stroke="#0284c7" stroke-width="8" stroke-linecap="round"/>
          <path d="M295 155 L350 155" stroke="#0284c7" stroke-width="8" stroke-linecap="round"/>
        </svg>

        <div id="wire-gap" style="position:absolute; left:220px; top:128px; width:74px; height:54px; border:3px dashed #eab308; background:rgba(250,204,21,0.18); border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:0.72rem; color:#854d0e; font-weight:900;">
          GAP
        </div>

        <div id="plug-item" class="prop-item" style="left:336px; top:124px; background:#ffffff; border:3px solid #1e293b; border-radius:14px; padding:6px 10px; font-size:1.7rem; box-shadow:0 3px 0 #1e293b;">🔌</div>

        <div id="item-banana" class="prop-item" style="left:76px; top:282px;">${SVG_BANANA}</div>
        <div id="item-comb" class="prop-item" style="left:224px; top:288px;">${SVG_COMB}</div>
        <div id="item-coin" class="prop-item" style="left:382px; top:282px;">${SVG_COIN}</div>
      `;

      const gap = stage.querySelector('#wire-gap');
      const socket = stage.querySelector('#wall-socket');
      const plug = stage.querySelector('#plug-item');

      makeDraggable(stage.querySelector('#item-banana'), {
        stageEl: stage,
        getScale,
        onEnd: (el, { baseLeft, baseTop }) => {
          if (isOverlapping(el, gap, 8)) {
            sound.playBuzz();
            toast('🍌 Bananas do not conduct electricity!');
          }
          el.style.left = `${baseLeft}px`;
          el.style.top = `${baseTop}px`;
        }
      });

      makeDraggable(stage.querySelector('#item-comb'), {
        stageEl: stage,
        getScale,
        onEnd: (el, { baseLeft, baseTop }) => {
          if (isOverlapping(el, gap, 8)) {
            sound.playBuzz();
            toast('🪮 Plastic is an insulator!');
          }
          el.style.left = `${baseLeft}px`;
          el.style.top = `${baseTop}px`;
        }
      });

      makeDraggable(stage.querySelector('#item-coin'), {
        stageEl: stage,
        getScale,
        onEnd: (el, { baseLeft, baseTop }) => {
          if (isOverlapping(el, gap, 10)) {
            wireFixed = true;
            sound.playPop();
            el.style.left = '235px';
            el.style.top = '132px';
            gap.style.borderColor = '#16a34a';
            gap.textContent = '';
            toast('⚡ Circuit bridged! Now plug the charger into the outlet!');
          } else {
            el.style.left = `${baseLeft}px`;
            el.style.top = `${baseTop}px`;
          }
        }
      });

      makeDraggable(plug, {
        stageEl: stage,
        getScale,
        onEnd: (el, { baseLeft, baseTop }) => {
          if (isOverlapping(el, socket, 12)) {
            if (!wireFixed) {
              sound.playBuzz();
              toast('🔌 Fix the broken wire gap first!');
              el.style.left = `${baseLeft}px`;
              el.style.top = `${baseTop}px`;
              return;
            }
            el.style.left = '424px';
            el.style.top = '88px';
            stage.querySelector('#phone-emoji').textContent = '🔋';
            stage.querySelector('#batt-pct').textContent = '100%';
            stage.querySelector('#batt-pct').style.color = '#4ade80';
            win();
          } else {
            el.style.left = `${baseLeft}px`;
            el.style.top = `${baseTop}px`;
          }
        }
      });
    }
  },
  {
    id: 5,
    tag: 'Comedy Trick',
    title: 'Wake Up the Sleeper!',
    prompt: 'He is late for work! Find a way to wake him up.',
    hint: 'His noise-canceling headphones block the alarm! Drag the headphones off first, then ring the alarm or tickle him with the feather.',
    winLine: 'Wide awake! Those noise-canceling headphones were too good.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let headphonesOff = false;

      stage.innerHTML = `
        <div style="position:absolute; left:52px; top:135px; width:240px; height:150px; background:#dbeafe; border:3.5px solid #1e293b; border-radius:22px; box-shadow:0 5px 0 #1e293b; display:flex; flex-direction:column; align-items:center; justify-content:center;">
          <div id="sleeper-face">${SVG_SLEEPER}</div>
          <div id="zzz-tag" style="font-size:0.95rem; color:#0284c7; font-weight:900;">Zzz... Zzz...</div>
        </div>

        <div id="headphones" class="prop-item" style="left:130px; top:124px;">${SVG_HEADPHONES}</div>

        <button id="alarm-btn" class="prop-btn" style="left:355px; top:102px; width:100px; height:100px; background:#ffffff; border:3px solid #1e293b; border-radius:20px; box-shadow:0 4px 0 #1e293b; font-size:2.5rem;">
          ⏰
          <span style="font-size:0.74rem; font-weight:900;">Ring</span>
        </button>

        <div id="feather" class="prop-item" style="left:368px; top:242px; background:#ffffff; border:3px solid #1e293b; border-radius:16px; padding:6px 14px; font-size:2.3rem; box-shadow:0 4px 0 #1e293b;">🪶</div>
      `;

      const hp = stage.querySelector('#headphones');
      const alarm = stage.querySelector('#alarm-btn');
      const feather = stage.querySelector('#feather');
      const face = stage.querySelector('#sleeper-face');

      makeDraggable(hp, {
        stageEl: stage,
        getScale,
        onMove: (_, { dx, dy }) => {
          if (Math.hypot(dx, dy) > 45 && !headphonesOff) {
            headphonesOff = true;
            sound.playPop();
            toast('🎧 Headphones off! Now ring the alarm or tickle his nose!');
          }
        }
      });

      alarm.onclick = () => {
        if (!headphonesOff) {
          sound.playSpark();
          alarm.classList.remove('shake');
          void alarm.offsetWidth;
          alarm.classList.add('shake');
          toast('🔊 Alarm is ringing, but his headphones block everything!');
          return;
        }
        face.textContent = '😳';
        stage.querySelector('#zzz-tag').textContent = 'AWAKE!';
        win();
      };

      makeDraggable(feather, {
        stageEl: stage,
        getScale,
        onEnd: (el, { baseLeft, baseTop }) => {
          if (isOverlapping(el, face, 20)) {
            if (!headphonesOff) {
              sound.playBuzz();
              toast('😴 He is in deep sleep — remove the headphones first!');
              el.style.left = `${baseLeft}px`;
              el.style.top = `${baseTop}px`;
              return;
            }
            face.textContent = '😂';
            stage.querySelector('#zzz-tag').textContent = 'HAHAHA!';
            win();
          } else {
            el.style.left = `${baseLeft}px`;
            el.style.top = `${baseTop}px`;
          }
        }
      });
    }
  }
];
