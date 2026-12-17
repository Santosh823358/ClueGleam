import { isOverlapping, makeDraggable } from '../utils/drag.js';
import {
  SVG_BANANA,
  SVG_BOOK,
  SVG_BUSH,
  SVG_CANDLE,
  SVG_CAP,
  SVG_CAR,
  SVG_CAT,
  SVG_COIN,
  SVG_COMB,
  SVG_COOKIE_JAR,
  SVG_DIAMOND,
  SVG_ELEPHANT,
  SVG_GOLDFISH,
  SVG_GYM_BAG,
  SVG_HAMMER,
  SVG_HEADPHONES,
  SVG_MOUSE,
  SVG_PLUG,
  SVG_SLEEPER,
  SVG_SUN,
  svgBatteryIcon,
  svgCloud,
  svgDuck,
  svgFlower,
  svgGrandma,
  svgGrandmaBell,
  svgHerbBadge,
  svgMandalaRune,
  svgOrnateChest,
  svgOwl,
  svgRobot,
  svgSuspect
} from '../art/svgArt.js';
import {
  makeGrandmaBrew,
  makeGrandmaChests,
  makeGrandmaChime,
  makeGrandmaHeirloom,
  makeGrandmaTapestry
} from './grandmaPuzzles.js';
import { mulberry32 } from './extraMechanics.js';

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
        <div class="prop" style="left:175px; top:10px; width:190px; text-align:center; pointer-events:none;">
          <div style="display:inline-flex; align-items:center; gap:6px; background:#e0f2fe; border:3px solid #1e293b; border-radius:16px; padding:4px 12px 4px 8px; font-weight:900; font-size:0.78rem; box-shadow:0 3px 0 #1e293b;">
            ${SVG_COOKIE_JAR}
            <span>Empty Cookie Jar</span>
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

        <div id="phone-box" style="position:absolute; left:36px; top:66px; width:104px; height:164px; background:#1e293b; border:4px solid #0f172a; border-radius:20px; box-shadow:0 6px 0 #0f172a; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; color:#ffffff;">
          <div id="phone-emoji" style="display:flex; align-items:center; justify-content:center;">${svgBatteryIcon(false)}</div>
          <div id="batt-pct" style="font-weight:900; color:#fb7185; font-size:1.2rem;">0%</div>
        </div>

        <svg viewBox="0 0 540 400" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">
          <path d="M140 155 L220 155" stroke="#0284c7" stroke-width="8" stroke-linecap="round"/>
          <path d="M295 155 L350 155" stroke="#0284c7" stroke-width="8" stroke-linecap="round"/>
        </svg>

        <div id="wire-gap" style="position:absolute; left:220px; top:128px; width:74px; height:54px; border:3px dashed #eab308; background:rgba(250,204,21,0.18); border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:0.72rem; color:#854d0e; font-weight:900;">
          GAP
        </div>

        <div id="plug-item" class="prop-item" style="left:336px; top:126px; background:#ffffff; border:3px solid #1e293b; border-radius:14px; padding:6px 8px; display:flex; align-items:center; justify-content:center; box-shadow:0 3px 0 #1e293b;">${SVG_PLUG}</div>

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
            stage.querySelector('#phone-emoji').innerHTML = svgBatteryIcon(true);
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
  },
  {
    id: 6,
    tag: 'Weather Trick',
    title: 'Make It Rain!',
    prompt: 'The poor sunflower is drying out! Make it rain to help it bloom.',
    hint: 'Drag the two white clouds together so they merge into a dark storm cloud above the flower!',
    winLine: 'Boom! Merged clouds turned into a refreshing rainstorm!',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let rained = false;

      stage.innerHTML = `
        <div id="weather-sky" style="position:absolute; inset:0; background:linear-gradient(180deg,#bae6fd,#fef9c3); transition:background 0.4s;">
          <div style="position:absolute; right:26px; top:18px;">${SVG_SUN}</div>
          <div id="c-left" class="prop-item" style="left:56px; top:32px; z-index:8;">${svgCloud(false)}</div>
          <div id="c-right" class="prop-item" style="left:255px; top:44px; z-index:8;">${svgCloud(false)}</div>
          <div id="storm" style="position:absolute; left:208px; top:24px; display:none; z-index:9;">${svgCloud(true)}</div>
          <div id="rain-drops" class="rain-stream" style="position:absolute; left:222px; top:104px; font-size:1.7rem; display:none; letter-spacing:10px; color:#0284c7;">💧💧💧</div>
          <div id="flower" style="position:absolute; left:222px; bottom:18px;">${svgFlower(false)}</div>
          <button id="pot-tap" class="btn btn-sm" style="position:absolute; left:34px; bottom:26px;">🪴 Empty Can</button>
        </div>
      `;

      const cL = stage.querySelector('#c-left');
      const cR = stage.querySelector('#c-right');
      const storm = stage.querySelector('#storm');
      const drops = stage.querySelector('#rain-drops');
      const flower = stage.querySelector('#flower');
      const wSky = stage.querySelector('#weather-sky');

      stage.querySelector('#pot-tap').onclick = () => {
        sound.playBuzz();
        toast('🪴 Watering can is bone dry! Look up at the clouds.');
      };

      const checkMerge = () => {
        if (rained) return;
        if (isOverlapping(cL, cR, -12)) {
          rained = true;
          cL.style.display = 'none';
          cR.style.display = 'none';
          storm.style.display = 'block';
          drops.style.display = 'block';
          wSky.style.background = 'linear-gradient(180deg,#64748b,#cbd5e1)';
          flower.innerHTML = svgFlower(true);
          sound.playSpark();
          setTimeout(() => win(), 520);
        }
      };

      [cL, cR].forEach((c) =>
        makeDraggable(c, { stageEl: stage, getScale, onStart: () => sound.playTap(), onMove: checkMerge })
      );
    }
  },
  {
    id: 7,
    tag: 'Hidden Count',
    title: 'Count All the Ducks!',
    prompt: 'How many ducks are in the pond? Count every single one!',
    hint: 'Not everything is visible at first! Drag the green bush aside to check behind it.',
    winLine: 'Sharp eyes! 3 big ducks + 2 hidden ducklings = 5!',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      stage.innerHTML = `
        <div style="position:absolute; left:36px; top:24px; width:468px; height:234px; background:linear-gradient(180deg,#bae6fd,#7dd3fc); border:4px solid #1e293b; border-radius:24px; overflow:hidden;">
          <div class="anim-pop-bob" style="position:absolute; left:32px; top:52px;">${svgDuck(false)}</div>
          <div class="anim-pop-bob" style="position:absolute; left:138px; top:114px;">${svgDuck(false)}</div>
          <div class="anim-pop-bob" style="position:absolute; left:352px; top:44px;">${svgDuck(false)}</div>
          <div style="position:absolute; left:232px; top:130px;">${svgDuck(true)}</div>
          <div style="position:absolute; left:284px; top:136px;">${svgDuck(true)}</div>
          <div id="duck-bush" class="prop-item" style="left:214px; top:102px; z-index:9;">${SVG_BUSH}</div>
        </div>
        <div style="position:absolute; left:40px; right:40px; bottom:24px; display:flex; justify-content:center; gap:14px;">
          ${[3, 4, 5, 6].map((n) => `<button class="btn btn-gold duck-ans" data-n="${n}" style="width:86px; height:64px; font-size:1.35rem;">${n}</button>`).join('')}
        </div>
      `;

      makeDraggable(stage.querySelector('#duck-bush'), {
        stageEl: stage,
        getScale,
        onStart: () => sound.playTap()
      });

      stage.querySelectorAll('.duck-ans').forEach((b) => {
        b.onclick = () => {
          if (Number(b.dataset.n) === 5) win();
          else {
            sound.playBuzz();
            toast('🦆 Try dragging the bush aside to see who is hiding!');
          }
        };
      });
    }
  },
  {
    id: 8,
    tag: 'Bridge Hack',
    title: 'Cross the Broken Bridge!',
    prompt: 'Get the red car safely across the canyon gap!',
    hint: 'No wooden planks in sight? Drag the wooden "BRIDGE OUT" sign horizontally over the gap!',
    winLine: 'Genius engineering! That warning sign held like a pro.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let bridged = false;

      stage.innerHTML = `
        <div style="position:absolute; left:0; top:220px; width:190px; height:180px; background:#64748b; border-top:6px solid #1e293b;"></div>
        <div style="position:absolute; right:0; top:220px; width:190px; height:180px; background:#64748b; border-top:6px solid #1e293b;"></div>
        <div id="gap-zone" style="position:absolute; left:190px; top:205px; width:160px; height:42px; border:3px dashed #94a3b8; border-radius:10px;"></div>

        <div id="plank-sign" class="prop-item" style="left:36px; top:70px; width:174px; height:40px; background:#f59e0b; border:3.5px solid #1e293b; border-radius:10px; box-shadow:0 4px 0 #1e293b; font-weight:900; font-size:0.86rem; color:#1e293b; z-index:9;">
          ⚠️ BRIDGE OUT
        </div>

        <div id="red-car" style="position:absolute; left:32px; top:160px; transition:left 0.7s ease-in-out;">${SVG_CAR}</div>
        <button id="drive-btn" class="btn btn-primary" style="position:absolute; right:36px; top:64px;">▶ DRIVE!</button>
      `;

      const sign = stage.querySelector('#plank-sign');
      const gap = stage.querySelector('#gap-zone');
      const car = stage.querySelector('#red-car');

      makeDraggable(sign, {
        stageEl: stage,
        getScale,
        onEnd: (el) => {
          if (isOverlapping(el, gap, -4)) {
            bridged = true;
            el.style.left = '184px';
            el.style.top = '208px';
            sound.playPop();
            toast('🪵 Sign locked across the canyon! Hit DRIVE!');
          }
        }
      });

      stage.querySelector('#drive-btn').onclick = () => {
        if (!bridged) {
          sound.playBuzz();
          toast('💥 Too wide to jump! Use something sturdy to cover the gap.');
          return;
        }
        sound.playPop();
        car.style.left = '415px';
        setTimeout(() => win(), 750);
      };
    }
  },
  {
    id: 9,
    tag: 'Physics Trick',
    title: 'Melt the Frozen Key!',
    prompt: 'The golden key is frozen solid inside an ice block. Free it!',
    hint: 'Pick up the lit Candle and hold it over the ice block until the ice completely melts!',
    winLine: 'Hot thinking! Melted the ice and grabbed the treasure key.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let melt = 1;
      let lastTick = 0;

      stage.innerHTML = `
        <div id="ice-box" style="position:absolute; left:185px; top:74px; width:176px; height:176px; display:flex; align-items:center; justify-content:center;">
          <button id="free-key" class="btn btn-gold" style="font-size:2.6rem; width:96px; height:96px; border-radius:22px;">🗝️</button>
          <div id="ice-cover" style="position:absolute; inset:0; background:linear-gradient(135deg,#bae6fd,#38bdf8); opacity:0.93; border:5px solid #0284c7; border-radius:28px; display:flex; align-items:center; justify-content:center; font-size:3rem; box-shadow:inset 0 8px 0 rgba(255,255,255,0.65);">❄️</div>
        </div>

        <div id="candle" class="prop-item" style="left:58px; top:242px; background:#fef3c7; border:3.5px solid #1e293b; border-radius:20px; padding:6px 12px; box-shadow:0 4px 0 #1e293b; z-index:9;">${SVG_CANDLE}</div>
      `;

      const iceBox = stage.querySelector('#ice-box');
      const iceCover = stage.querySelector('#ice-cover');
      const candle = stage.querySelector('#candle');

      makeDraggable(candle, {
        stageEl: stage,
        getScale,
        onMove: (el) => {
          if (isOverlapping(el, iceBox, 8) && melt > 0) {
            const now = Date.now();
            if (now - lastTick > 75) {
              lastTick = now;
              melt = Math.max(0, melt - 0.16);
              iceCover.style.opacity = String(melt * 0.92);
              iceCover.style.transform = `scale(${0.4 + melt * 0.6})`;
              if (melt === 0) {
                iceCover.style.display = 'none';
                sound.playPop();
                toast('💧 Ice melted! Tap the Golden Key!');
              }
            }
          }
        }
      });

      stage.querySelector('#free-key').onclick = () => {
        if (melt > 0) {
          sound.playBuzz();
          toast('🥶 Frozen solid! Melt the ice with heat first.');
          return;
        }
        win();
      };
    }
  },
  {
    id: 10,
    tag: 'Material Test',
    title: 'Spot the Real Diamond!',
    prompt: 'Two of these 3 diamonds are cheap glass fakes. Find the unbreakable real one!',
    hint: 'Real diamonds are the hardest mineral! Drag the Hammer onto each gem — fakes will shatter!',
    winLine: 'Unbreakable sparkle! You proved which gem was 100% real.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      const realIdx = 1;
      const broken = [false, false, false];

      stage.innerHTML = `
        <div style="position:absolute; left:40px; right:40px; top:68px; display:flex; justify-content:space-around;">
          ${[0, 1, 2]
            .map(
              (i) => `
            <div class="gem-slot" data-i="${i}" style="width:124px; height:136px; background:#f8fafc; border:4px solid #1e293b; border-radius:22px; box-shadow:0 5px 0 #1e293b; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; cursor:pointer;">
              <span class="gem-ico">${SVG_DIAMOND}</span>
              <span class="gem-lbl" style="font-size:0.78rem; font-weight:900; color:#475569;">Gem #${i + 1}</span>
            </div>
          `
            )
            .join('')}
        </div>

        <div id="hammer" class="prop-item" style="left:222px; top:242px; background:#fef08a; border:4px solid #1e293b; border-radius:20px; padding:6px 14px; box-shadow:0 5px 0 #1e293b; z-index:9;">${SVG_HAMMER}</div>
      `;

      const hammer = stage.querySelector('#hammer');
      const slots = [...stage.querySelectorAll('.gem-slot')];

      slots.forEach((slot) => {
        slot.onclick = () => {
          sound.playBuzz();
          toast('🔨 Don’t guess visually! Test each gem with the Hammer.');
        };
      });

      makeDraggable(hammer, {
        stageEl: stage,
        getScale,
        onEnd: (el, { baseLeft, baseTop }) => {
          slots.forEach((slot, idx) => {
            if (isOverlapping(el, slot, 6)) {
              if (idx === realIdx) {
                sound.playClink();
                slot.style.background = '#bbf7d0';
                slot.querySelector('.gem-lbl').textContent = '100% REAL!';
                win();
              } else if (!broken[idx]) {
                broken[idx] = true;
                sound.playBuzz();
                slot.style.background = '#fee2e2';
                slot.querySelector('.gem-ico').textContent = '💥';
                slot.querySelector('.gem-lbl').textContent = 'FAKE GLASS';
                toast(`💥 Gem #${idx + 1} shattered! Try testing the others.`);
              }
            }
          });
          el.style.left = `${baseLeft}px`;
          el.style.top = `${baseTop}px`;
        }
      });
    }
  },
  {
    id: 11,
    tag: 'Day & Night',
    title: 'Put the Owl to Sleep!',
    prompt: 'Owls only sleep at night, and it is blazing noon outside!',
    hint: 'Cover the bright Sun completely with the dark Raincloud so night falls!',
    winLine: 'Sweet dreams! Covering the sun brought instant night.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let asleep = false;

      stage.innerHTML = `
        <div id="owl-sky" style="position:absolute; inset:0; background:linear-gradient(180deg,#7dd3fc,#fef9c3); transition:background 0.4s;">
          <div id="sun-orb" style="position:absolute; right:48px; top:28px;">${SVG_SUN}</div>
          <div id="dark-cloud" class="prop-item" style="left:52px; top:40px; z-index:9;">${svgCloud(true)}</div>
          <div id="owl-bird" style="position:absolute; left:218px; top:195px;">${svgOwl(false)}</div>
          <div id="owl-msg" class="badge" style="position:absolute; left:175px; bottom:24px;">Wide Awake! 👀</div>
        </div>
      `;

      const sun = stage.querySelector('#sun-orb');
      const cloud = stage.querySelector('#dark-cloud');
      const sky = stage.querySelector('#owl-sky');
      const owlBird = stage.querySelector('#owl-bird');
      const msg = stage.querySelector('#owl-msg');

      owlBird.onclick = () => {
        sound.playBuzz();
        toast('☀️ Way too bright for an owl! Turn daytime into night.');
      };

      makeDraggable(cloud, {
        stageEl: stage,
        getScale,
        onMove: (el) => {
          if (!asleep && isOverlapping(el, sun, -4)) {
            asleep = true;
            sky.style.background = 'linear-gradient(180deg,#0f172a,#1e293b)';
            owlBird.innerHTML = svgOwl(true);
            msg.textContent = 'Zzz... Fast Asleep! 😴';
            sound.playPop();
            setTimeout(() => win(), 480);
          }
        }
      });
    }
  },
  {
    id: 12,
    tag: 'Outsmart Sports',
    title: 'Score the Impossible Goal!',
    prompt: 'The giant Goalkeeper covers 100% of the net. Score anyway!',
    hint: 'Kick button gets blocked? Grab the Goalkeeper and drag him right out of the goalmouth!',
    winLine: 'GOOOAL! Nobody said the goalie was glued to the net.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let gkMoved = false;

      stage.innerHTML = `
        <div id="goal-box" style="position:absolute; left:135px; top:34px; width:270px; height:128px; border:6px solid #1e293b; border-bottom:none; background:repeating-linear-gradient(45deg,#ffffff,#ffffff 12px,#e2e8f0 12px,#e2e8f0 14px);"></div>
        <div id="gk" class="prop-item" style="left:212px; top:66px; width:116px; height:94px; background:#ef4444; border:4px solid #1e293b; border-radius:18px; font-size:2.7rem; box-shadow:0 4px 0 #1e293b; z-index:9;">🧤</div>
        <div id="ball" style="position:absolute; left:245px; top:250px; font-size:3rem; transition:top 0.45s ease-out;">⚽</div>
        <button id="kick-btn" class="btn btn-primary" style="position:absolute; left:185px; bottom:20px; width:170px;">⚽ KICK BALL!</button>
      `;

      const goal = stage.querySelector('#goal-box');
      const gk = stage.querySelector('#gk');
      const ball = stage.querySelector('#ball');

      makeDraggable(gk, {
        stageEl: stage,
        getScale,
        onMove: (el) => {
          gkMoved = !isOverlapping(el, goal, -12);
        }
      });

      stage.querySelector('#kick-btn').onclick = () => {
        if (!gkMoved) {
          sound.playBuzz();
          toast('🧤 Blocked! Move that massive Goalkeeper out of the way!');
          return;
        }
        sound.playPop();
        ball.style.top = '82px';
        setTimeout(() => win(), 500);
      };
    }
  },
  {
    id: 13,
    tag: 'Care Trick',
    title: 'Warm the Baby’s Milk!',
    prompt: 'Feed the hungry baby, but the bottle is freezing cold!',
    hint: 'Warm the Milk Bottle over the Campfire flame first, then drag the warm bottle to the Baby!',
    winLine: 'Warm milk served! Happy smiling baby.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let warm = false;

      stage.innerHTML = `
        <div id="baby" style="position:absolute; left:46px; top:112px; width:130px; height:140px; background:#fef3c7; border:4px solid #1e293b; border-radius:24px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;">
          <span id="baby-face" style="font-size:3.5rem;">😭</span>
          <span id="baby-st" style="font-size:0.78rem; font-weight:900;">Hungry!</span>
        </div>

        <div id="fire" style="position:absolute; right:52px; top:56px; font-size:4rem;">🔥</div>

        <div id="milk" class="prop-item" style="left:235px; top:235px; background:#bae6fd; border:4px solid #1e293b; border-radius:18px; padding:10px 16px; display:flex; flex-direction:column; align-items:center; box-shadow:0 4px 0 #1e293b; z-index:9;">
          <span style="font-size:2.4rem;">🍼</span>
          <span id="milk-temp" style="font-size:0.74rem; font-weight:900; color:#0284c7;">❄️ COLD</span>
        </div>
      `;

      const baby = stage.querySelector('#baby');
      const fire = stage.querySelector('#fire');
      const milk = stage.querySelector('#milk');
      const tempLbl = stage.querySelector('#milk-temp');

      makeDraggable(milk, {
        stageEl: stage,
        getScale,
        onMove: (el) => {
          if (!warm && isOverlapping(el, fire, 6)) {
            warm = true;
            el.style.background = '#fef08a';
            tempLbl.style.color = '#ca8a04';
            tempLbl.textContent = '♨️ WARM!';
            sound.playSpark();
            toast('♨️ Perfect temperature! Now feed the baby!');
          }
        },
        onEnd: (el, { baseLeft, baseTop }) => {
          if (isOverlapping(el, baby, 10)) {
            if (!warm) {
              sound.playBuzz();
              toast('🥶 Too cold! Heat the bottle over the fire first.');
              el.style.left = `${baseLeft}px`;
              el.style.top = `${baseTop}px`;
              return;
            }
            stage.querySelector('#baby-face').textContent = '👶';
            stage.querySelector('#baby-st').textContent = 'Yum! ❤️';
            win();
          }
        }
      });
    }
  },
  {
    id: 14,
    tag: 'Matchstick Flip',
    title: 'Fix the Broken Equation!',
    prompt: 'Make this equation true by moving ONE bar from "+" onto "6"!',
    hint: 'Grab the glowing yellow bar on "+" to turn "6 + 4 = 4" into "8 - 4 = 4"!',
    winLine: 'Sharp eyes! Turning + into - turns 6 into 8: 8 - 4 = 4!',
    mount(ctx) {
      const { stage, getScale, sound, win } = ctx;
      let done = false;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:24px; background:#065f46; border-radius:20px; margin:24px; border:6px solid #92400e;">
          <div id="target-six" style="position:relative; font-size:5.6rem; font-weight:900; color:#fef08a; padding:6px 18px; border:3px dashed rgba(255,255,255,0.28); border-radius:16px;">
            <span id="six-digit">6</span>
          </div>
          <div style="position:relative; width:74px; height:84px; display:flex; align-items:center; justify-content:center;">
            <div style="width:54px; height:12px; background:#fef08a; border-radius:6px;"></div>
            <div id="plus-stick" class="prop-item" style="left:31px; top:14px; width:14px; height:56px; background:#fde047; border:3px solid #1e293b; border-radius:8px; z-index:9;"></div>
          </div>
          <div style="font-size:5.6rem; font-weight:900; color:#fef08a;">4 = 4</div>
        </div>
      `;

      const stick = stage.querySelector('#plus-stick');
      const sixBox = stage.querySelector('#target-six');
      const sixDigit = stage.querySelector('#six-digit');

      makeDraggable(stick, {
        stageEl: stage,
        getScale,
        onEnd: (el) => {
          if (!done && isOverlapping(el, sixBox, 10)) {
            done = true;
            el.style.display = 'none';
            sixDigit.textContent = '8';
            sound.playPop();
            setTimeout(() => win(), 360);
          }
        }
      });
    }
  },
  {
    id: 15,
    tag: 'X-Ray Inspector',
    title: 'Catch the Lying Robot!',
    prompt: 'All 3 robots claim "Battery 100%". Spot who is hiding an overloaded battery!',
    hint: 'Drag the metal chest panels off each robot to inspect their real battery gauge!',
    winLine: 'Busted! Robot B hid a dangerously overloaded 999% cell.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      stage.innerHTML = `
        <div style="position:absolute; left:30px; right:30px; top:48px; display:flex; justify-content:space-around;">
          ${[
            { id: 'A', gauge: '🔋 98%', bad: false },
            { id: 'B', gauge: '⚠️ 999%', bad: true },
            { id: 'C', gauge: '🔋 100%', bad: false }
          ]
            .map(
              (r, i) => `
            <div style="position:relative; width:136px; height:246px; background:#e2e8f0; border:4px solid #1e293b; border-radius:22px; box-shadow:0 5px 0 #1e293b; display:flex; flex-direction:column; align-items:center; justify-content:space-between; padding:14px;">
              <span style="margin-top:-4px;">${svgRobot(r.id, r.bad ? '#f43f5e' : '#38bdf8')}</span>
              <span style="font-weight:900; font-size:0.84rem;">Bot ${r.id}</span>
              <button class="btn btn-sm rob-pick" data-bad="${r.bad}" style="width:100%; background:${
                r.bad ? '#fecdd3' : '#bbf7d0'
              };">${r.gauge}</button>
              <div class="prop-item rob-lid" style="left:16px; top:140px; width:96px; height:76px; background:#64748b; color:#ffffff; border:3px solid #1e293b; border-radius:14px; font-size:0.75rem; font-weight:900; z-index:9;">
                🔧 PANEL ${r.id}
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      `;

      stage.querySelectorAll('.rob-lid').forEach((lid) =>
        makeDraggable(lid, { stageEl: stage, getScale, onStart: () => sound.playTap() })
      );

      stage.querySelectorAll('.rob-pick').forEach((b) => {
        b.onclick = () => {
          if (b.dataset.bad === 'true') win();
          else {
            sound.playBuzz();
            toast('🔋 This robot’s battery is totally normal!');
          }
        };
      });
    }
  },
  {
    id: 16,
    tag: 'Number Size Trap',
    title: 'Pop Smallest to Biggest!',
    prompt: 'Tap the balloons strictly from SMALLEST number to BIGGEST number!',
    hint: 'Ignore balloon size — read the actual numbers (2 → 5 → 9 → 14)!',
    winLine: 'Did not fall for big-font deception! 2 → 5 → 9 → 14.',
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      const balloons = [
        { val: 2, scale: '3.4rem', color: '#bae6fd', x: 70, y: 80 },
        { val: 14, scale: '1.35rem', color: '#fecdd3', x: 350, y: 74 },
        { val: 9, scale: '2.6rem', color: '#fef08a', x: 135, y: 225 },
        { val: 5, scale: '1.85rem', color: '#bbf7d0', x: 325, y: 215 }
      ];
      const order = [2, 5, 9, 14];
      let step = 0;

      stage.innerHTML = balloons
        .map(
          (b) => `
        <button class="btn bal-btn" data-v="${b.val}" style="position:absolute; left:${b.x}px; top:${b.y}px; width:108px; height:108px; border-radius:999px; background:${b.color}; font-size:${b.scale};">
          ${b.val}
        </button>
      `
        )
        .join('');

      stage.querySelectorAll('.bal-btn').forEach((btn) => {
        btn.onclick = () => {
          const v = Number(btn.dataset.v);
          if (v === order[step]) {
            sound.playPop();
            btn.style.visibility = 'hidden';
            step++;
            if (step === order.length) win();
          } else {
            sound.playBuzz();
            toast(`🎈 Wrong! Look at the numbers, not how huge the circle looks.`);
          }
        };
      });
    }
  },
  {
    id: 17,
    tag: 'Balance Twist',
    title: 'Level the Seesaw!',
    prompt: 'The giant Elephant crushes the seesaw down! Make the beam level.',
    hint: 'Nothing in the weight tray matches an Elephant — just drag the Elephant straight off the seesaw!',
    winLine: 'Problem solved! Empty seesaw balances effortlessly.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let balanced = false;

      stage.innerHTML = `
        <div id="beam-wrap" style="position:absolute; left:95px; top:175px; width:350px; height:18px; background:#f59e0b; border:4px solid #1e293b; border-radius:10px; transform:rotate(-13deg); transition:transform 0.35s ease;"></div>
        <div style="position:absolute; left:252px; top:188px; font-size:2.4rem;">🔺</div>
        <div id="ele" class="prop-item" style="left:98px; top:106px; z-index:9;">${SVG_ELEPHANT}</div>
        <div style="position:absolute; right:102px; top:112px;">${SVG_MOUSE}</div>
        <button id="wt-add" class="btn btn-sm" style="position:absolute; left:195px; bottom:24px;">⚖️ Add 1kg Weight</button>
      `;

      const beam = stage.querySelector('#beam-wrap');
      const ele = stage.querySelector('#ele');

      stage.querySelector('#wt-add').onclick = () => {
        sound.playBuzz();
        toast('⚖️ 1kg against a 5,000kg Elephant?! Think outside the seesaw.');
      };

      makeDraggable(ele, {
        stageEl: stage,
        getScale,
        onMove: (el) => {
          if (!balanced && !isOverlapping(el, beam, 22)) {
            balanced = true;
            beam.style.transform = 'rotate(0deg)';
            sound.playPop();
            setTimeout(() => win(), 380);
          }
        }
      });
    }
  },
  {
    id: 18,
    tag: 'Hidden Control',
    title: 'Escape the Jammed Lift!',
    prompt: 'All floor buttons are broken! Find a way to call the Master Rescue Lift.',
    hint: 'Pull off the yellow "OUT OF ORDER" warning plate at the bottom to expose the Master Switch!',
    winLine: 'Rescue hatch unlocked! Always inspect behind warning signs.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      stage.innerHTML = `
        <div style="position:absolute; left:155px; top:32px; width:230px; height:336px; background:#cbd5e1; border:5px solid #1e293b; border-radius:24px; box-shadow:0 7px 0 #1e293b; padding:18px; display:flex; flex-direction:column; align-items:center; gap:14px;">
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; width:100%;">
            ${[1, 2, 3, 4, 5, 6]
              .map((n) => `<button class="btn btn-sm dead-flr" style="height:46px;">${n}</button>`)
              .join('')}
          </div>
          <button id="master-call" class="btn btn-primary" style="width:100%; height:64px; margin-top:26px;">🚨 MASTER LIFT</button>
        </div>

        <div id="ood-plate" class="prop-item" style="left:168px; top:250px; width:204px; height:84px; background:#fde047; border:4px solid #1e293b; border-radius:16px; box-shadow:0 5px 0 #1e293b; font-weight:900; font-size:0.95rem; color:#1e293b; z-index:9;">
          🚧 OUT OF ORDER
        </div>
      `;

      stage.querySelectorAll('.dead-flr').forEach((b) => {
        b.onclick = () => {
          sound.playBuzz();
          toast('⚡ Floor buttons are dead! Look around the panel.');
        };
      });

      makeDraggable(stage.querySelector('#ood-plate'), {
        stageEl: stage,
        getScale,
        onStart: () => sound.playTap()
      });

      stage.querySelector('#master-call').onclick = () => win();
    }
  },
  {
    id: 19,
    tag: 'Fix & Fill',
    title: 'Save the Leaking Bowl!',
    prompt: 'The goldfish bowl is cracked and leaking! Patch the leak before refilling.',
    hint: 'Drag the Bandage (🩹) directly onto the crack first, THEN tap the Water Pitcher (🫗)!',
    winLine: 'Splash saved! Patched the leak before pouring water.',
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let patched = false;

      stage.innerHTML = `
        <div id="fish-bowl" style="position:absolute; left:175px; top:76px; width:190px; height:175px; border:5px solid #1e293b; border-radius:40px 40px 80px 80px; background:#e0f2fe; overflow:hidden; display:flex; align-items:center; justify-content:center;">
          <div id="water-lvl" style="position:absolute; left:0; right:0; bottom:0; height:24%; background:#38bdf8; transition:height 0.4s;"></div>
          <span style="position:relative; z-index:2;">${SVG_GOLDFISH}</span>
          <div id="bowl-crack" style="position:absolute; right:26px; bottom:24px; font-size:2rem; z-index:3;">⚡</div>
        </div>

        <div id="bandaid" class="prop-item" style="left:44px; top:112px; background:#ffffff; border:3.5px solid #1e293b; border-radius:16px; padding:10px 16px; font-size:2.3rem; box-shadow:0 4px 0 #1e293b; z-index:9;">🩹</div>
        <button id="pour-btn" class="btn btn-blue" style="position:absolute; left:165px; bottom:24px; width:210px;">🫗 Pour Fresh Water</button>
      `;

      const crack = stage.querySelector('#bowl-crack');
      const band = stage.querySelector('#bandaid');
      const water = stage.querySelector('#water-lvl');

      makeDraggable(band, {
        stageEl: stage,
        getScale,
        onEnd: (el) => {
          if (!patched && isOverlapping(el, crack, 12)) {
            patched = true;
            crack.textContent = '🩹';
            el.style.display = 'none';
            sound.playPop();
            toast('🩹 Crack sealed tight! Now pour the water!');
          }
        }
      });

      stage.querySelector('#pour-btn').onclick = () => {
        if (!patched) {
          sound.playBuzz();
          toast('💧 Water keeps leaking straight out of the crack!');
          return;
        }
        sound.playPop();
        water.style.height = '76%';
        setTimeout(() => win(), 460);
      };
    }
  },
  {
    id: 20,
    tag: 'Chapter Boss',
    title: 'Boss: Mirror Clock!',
    prompt: 'Looking into a wall MIRROR, a clock shows 3:30. Set the REAL clock time!',
    hint: 'Mirror flips 12:00 horizontally → 12:00 minus 3:30 = 8:30!',
    winLine: 'Chapter 1 Foundation Boss mastered! 8:30 is exact.',
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let h = 3;
      let m = 30;
      const fmt = (hr, mn) => `${hr}:${String(mn).padStart(2, '0')}`;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:18px; display:flex; align-items:center; justify-content:space-around;">
          <div style="background:#f8fafc; border:4px solid #1e293b; border-radius:20px; padding:14px 18px; text-align:center; box-shadow:0 5px 0 #1e293b;">
            <div style="font-size:0.78rem; font-weight:900; color:#64748b;">🪞 MIRROR REFLECTION</div>
            <div style="font-size:2.4rem; font-weight:900; color:#1e293b; margin-top:4px;">3:30</div>
          </div>

          <div style="background:#fef3c7; border:4px solid #1e293b; border-radius:20px; padding:16px 20px; display:flex; flex-direction:column; align-items:center; gap:10px; box-shadow:0 5px 0 #1e293b;">
            <div style="font-size:0.78rem; font-weight:900; color:#92400e;">REAL CLOCK TIME</div>
            <div id="mc-read" style="font-size:2.2rem; font-weight:900; color:#1e293b;">3:30</div>
            <div style="display:flex; gap:8px;">
              <button id="mc-hp" class="btn btn-gold btn-sm">+1 Hour</button>
              <button id="mc-mp" class="btn btn-blue btn-sm">+30 Min</button>
            </div>
            <button id="mc-go" class="btn btn-primary btn-sm" style="width:160px;">✓ Unlock Boss</button>
          </div>
        </div>
      `;

      const readEl = stage.querySelector('#mc-read');
      stage.querySelector('#mc-hp').onclick = () => { h = (h % 12) + 1; sound.playTap(); readEl.textContent = fmt(h, m); };
      stage.querySelector('#mc-mp').onclick = () => { m = (m + 30) % 60; sound.playTap(); readEl.textContent = fmt(h, m); };
      stage.querySelector('#mc-go').onclick = () => {
        if (h === 8 && m === 30) win();
        else {
          sound.playBuzz();
          toast('🪞 Hint: Subtract the mirror time (3:30) from 12:00!');
        }
      };
    }
  },
  (() => {
    const base = makeGrandmaBrew(mulberry32(1021), 1, 21, 1);
    return { ...base, id: 21, title: "Ancient Grandma's Secret Tea" };
  })(),
  (() => {
    const base = makeGrandmaHeirloom(mulberry32(1022), 1, 22);
    return { ...base, id: 22, title: "Grandma's Locked Heirloom" };
  })(),
  (() => {
    const base = makeGrandmaTapestry(mulberry32(1023), 1, 23, 1);
    return { ...base, id: 23, title: "Ancient Grandma's Sacred Loom" };
  })(),
  (() => {
    const base = makeGrandmaChime(mulberry32(1024), 1, 24, 1);
    return { ...base, id: 24, title: "Grandma's Temple Bell Ritual" };
  })(),
  (() => {
    const base = makeGrandmaChests(mulberry32(1025), 1, 25);
    return { ...base, id: 25, title: "Grandma's Three Proverb Chests" };
  })()
];
