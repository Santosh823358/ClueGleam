import { isOverlapping, makeDraggable } from '../utils/drag.js';
import {
  SVG_BOOK,
  SVG_BUSH,
  SVG_CAP,
  SVG_COIN,
  SVG_COMB,
  SVG_DIAMOND,
  SVG_GYM_BAG,
  SVG_HEADPHONES,
  SVG_PEBBLE,
  SVG_SPONGE,
  svgPotion
} from '../art/svgArt.js';

/**
 * 18 Diverse Puzzle Engines for ClueGleam (includes Spotlight Hunt, Dust Scrub,
 * Animated Potion Mixing, Layer Peel + logic/board mechanics).
 */

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

export function randInt(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

export function shuffle(rng, arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const RIDDLE_BANK = [
  { clue: 'I follow you in sunlight, yet vanish in total dark.', answer: 'SHADOW' },
  { clue: 'I repeat everything you shout across a canyon, without a mouth.', answer: 'ECHO' },
  { clue: 'The more you take away from me, the bigger I get.', answer: 'HOLE' },
  { clue: 'I have hands that cannot clap, and a face that never smiles.', answer: 'CLOCK' },
  { clue: 'Say my name once and you immediately break me.', answer: 'SILENCE' },
  { clue: 'I grow tall while young and shrink short as I burn.', answer: 'CANDLE' },
  { clue: 'I am full of keys, yet I cannot open a single door.', answer: 'PIANO' },
  { clue: 'I travel around the whole world while staying in one corner.', answer: 'STAMP' },
  { clue: 'I have cities and roads, yet zero houses or cars.', answer: 'MAP' },
  { clue: 'You break me right before you are able to eat me.', answer: 'EGG' },
  { clue: 'I have a single eye, yet I cannot see anything at all.', answer: 'NEEDLE' },
  { clue: 'I stay dry even while drying everything else you touch.', answer: 'TOWEL' },
  { clue: 'I reflect your face perfectly without using ink or paint.', answer: 'MIRROR' },
  { clue: 'I always arrive tomorrow, yet never become today.', answer: 'FUTURE' },
  { clue: 'I have teeth that never bite, keeping hair neat every morning.', answer: 'COMB' },
  { clue: 'Feed me air and I float; prick me once and I burst.', answer: 'BALLOON' },
  { clue: 'I run forward forever along banks, yet never walk a step.', answer: 'RIVER' },
  { clue: 'I point north across oceans so lost sailors find home.', answer: 'COMPASS' },
  { clue: 'Drop me from a roof and I survive, drop me in water and I vanish.', answer: 'PAPER' },
  { clue: 'I hold endless stories inside pages without uttering a word.', answer: 'BOOK' },
  { clue: 'I hold lots of water even though I am covered in tiny holes.', answer: 'SPONGE' },
  { clue: 'You leave me behind with every step you take across sand.', answer: 'PRINTS' },
  { clue: 'I wear no crown yet guard chests until the right tooth turns me.', answer: 'KEY' },
  { clue: 'I shine brightest only after darkness falls.', answer: 'STAR' },
  { clue: 'I have four legs in the morning yet cannot walk across the floor.', answer: 'TABLE' },
  { clue: 'I link two cliffs without moving an inch.', answer: 'BRIDGE' },
  { clue: 'Light me inside glass and darkness runs away.', answer: 'LANTERN' },
  { clue: 'Keep me hidden between friends or I stop existing.', answer: 'SECRET' }
];

/** 11. Word Riddle Cipher (Tap scrambled letter tiles to spell the answer) */
export function makeWordCipher(rng, chapterId, levelNum) {
  const entry = RIDDLE_BANK[(levelNum * 7 + chapterId * 5) % RIDDLE_BANK.length];
  const letters = shuffle(rng, entry.answer.split('')).map((ch, idx) => ({ id: idx, ch }));

  return {
    tag: 'Word Riddle',
    title: `Riddle Cipher #${levelNum}`,
    prompt: `Solve the riddle and tap letters in order: "${entry.clue}"`,
    hint: `Starts with "${entry.answer[0]}" and has ${entry.answer.length} letters (${entry.answer}).`,
    winLine: `Brilliant! The answer was "${entry.answer}".`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let picked = [];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:18px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="background:#fef08a; border:3px solid #1e293b; border-radius:16px; padding:12px 16px; font-weight:800; font-size:0.95rem; text-align:center; color:#1e293b; box-shadow:0 4px 0 #1e293b; width:100%;">
            🧩 ${entry.clue}
          </div>
          <div id="wc-slots" style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;"></div>
          <div id="wc-bank" style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; max-width:460px;"></div>
          <button id="wc-clr" class="btn btn-sm">↺ Clear Word</button>
        </div>
      `;

      const slotsEl = stage.querySelector('#wc-slots');
      const bankEl = stage.querySelector('#wc-bank');

      const render = () => {
        slotsEl.innerHTML = Array.from({ length: entry.answer.length }, (_, i) => {
          const item = picked[i];
          return `<div style="width:44px; height:48px; border-radius:12px; border:3px solid #1e293b; background:${
            item ? '#bae6fd' : '#ffffff'
          }; display:flex; align-items:center; justify-content:center; font-size:1.3rem; font-weight:900; color:#1e293b;">${
            item ? item.ch : ''
          }</div>`;
        }).join('');

        bankEl.innerHTML = '';
        letters.forEach((item) => {
          const used = picked.some((p) => p.id === item.id);
          const b = document.createElement('button');
          b.className = `btn ${used ? '' : 'btn-gold'}`;
          b.style.width = '48px';
          b.style.height = '50px';
          b.style.fontSize = '1.2rem';
          b.style.opacity = used ? '0.35' : '1';
          b.disabled = used;
          b.textContent = item.ch;
          b.onclick = () => {
            sound.playTap();
            picked.push(item);
            render();
            if (picked.length === entry.answer.length) {
              const word = picked.map((p) => p.ch).join('');
              if (word === entry.answer) win();
              else {
                sound.playBuzz();
                toast(`❌ "${word}" is not right — think about the riddle!`);
                picked = [];
                render();
              }
            }
          };
          bankEl.appendChild(b);
        });
      };

      stage.querySelector('#wc-clr').onclick = () => {
        picked = [];
        sound.playTap();
        render();
      };

      render();
    }
  };
}

/** 12. Sliding 3x3 Number Tiles (Guaranteed solvable via random valid reverse moves) */
export function makeSlidePuzzle(rng, chapterId, levelNum, tier) {
  const state = [1, 2, 3, 4, 5, 6, 7, 8, 0];
  let blank = 8;
  const steps = Math.min(26, 10 + tier * 3);
  const reverseHint = [];
  let prev = -1;

  for (let s = 0; s < steps; s++) {
    const r = Math.floor(blank / 3);
    const c = blank % 3;
    const nbrs = [];
    if (r > 0) nbrs.push(blank - 3);
    if (r < 2) nbrs.push(blank + 3);
    if (c > 0) nbrs.push(blank - 1);
    if (c < 2) nbrs.push(blank + 1);
    const candidates = nbrs.filter((n) => n !== prev);
    const pickIdx = pick(rng, candidates.length ? candidates : nbrs);
    reverseHint.unshift(state[pickIdx]);
    [state[blank], state[pickIdx]] = [state[pickIdx], state[blank]];
    prev = blank;
    blank = pickIdx;
  }

  // Never spawn already solved
  if (state.every((v, i) => v === (i < 8 ? i + 1 : 0))) {
    reverseHint.unshift(state[7]);
    [state[8], state[7]] = [state[7], state[8]];
  }

  return {
    tag: 'Tile Slider',
    title: `Sliding Order #${levelNum}`,
    prompt: 'Slide tiles into the open slot to restore order 1 through 8!',
    hint: `Try sliding tile #${reverseHint[0]} first into the empty spot, working row 1 → 2 → 3!`,
    winLine: 'Smooth sliding! All 8 tiles snapped into place.',
    mount(ctx) {
      const { stage, sound, win } = ctx;
      const tiles = [...state];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center;">
          <div id="sl-grid" style="display:grid; grid-template-columns:repeat(3, 86px); gap:10px; background:#e2e8f0; border:4px solid #1e293b; border-radius:20px; padding:12px; box-shadow:0 6px 0 #1e293b;"></div>
        </div>
      `;

      const gridEl = stage.querySelector('#sl-grid');
      const render = () => {
        gridEl.innerHTML = '';
        const bIdx = tiles.indexOf(0);
        const br = Math.floor(bIdx / 3);
        const bc = bIdx % 3;

        tiles.forEach((val, idx) => {
          const r = Math.floor(idx / 3);
          const c = idx % 3;
          const isAdj = Math.abs(r - br) + Math.abs(c - bc) === 1;
          const b = document.createElement('button');
          if (val === 0) {
            b.style.cssText = 'height:82px; border-radius:14px; border:3px dashed #94a3b8; background:#f8fafc;';
            b.disabled = true;
          } else {
            const correct = val === idx + 1;
            b.className = `btn ${correct ? 'btn-primary' : 'btn-gold'}`;
            b.style.height = '82px';
            b.style.fontSize = '1.65rem';
            b.textContent = String(val);
            b.onclick = () => {
              if (!isAdj) {
                sound.playBuzz();
                return;
              }
              sound.playTap();
              [tiles[bIdx], tiles[idx]] = [tiles[idx], tiles[bIdx]];
              render();
              if (tiles.every((v, i) => v === (i < 8 ? i + 1 : 0))) win();
            };
          }
          gridEl.appendChild(b);
        });
      };
      render();
    }
  };
}

/** 13. Rotating Water Pipe Network (Guaranteed connected path from Source to Flower) */
export function makePipeConnect(rng, chapterId, levelNum) {
  // Hand-verified 4x3 continuous pipe blueprints (dir bits: 1=N, 2=E, 4=S, 8=W)
  const paths = [
    [
      [0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]
    ],
    [
      [0, 0], [1, 0], [2, 0], [2, 1], [1, 1], [1, 2], [1, 3], [2, 3]
    ],
    [
      [0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 3]
    ],
    [
      [0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3]
    ]
  ];
  const path = paths[(levelNum + chapterId) % paths.length];
  const R = 3;
  const C = 4;
  const targetMask = Array.from({ length: R }, () => Array(C).fill(0));
  const dirBit = (dr, dc) => (dr === -1 ? 1 : dc === 1 ? 2 : dr === 1 ? 4 : 8);

  for (let i = 0; i < path.length; i++) {
    const [r, c] = path[i];
    if (i === 0) targetMask[r][c] |= 8; // enters from West tap
    if (i === path.length - 1) targetMask[r][c] |= 2; // exits East to flower
    if (i > 0) {
      const [pr, pc] = path[i - 1];
      targetMask[r][c] |= dirBit(pr - r, pc - c);
    }
    if (i < path.length - 1) {
      const [nr, nc] = path[i + 1];
      targetMask[r][c] |= dirBit(nr - r, nc - c);
    }
  }

  const rotMask = (m, steps) => {
    let cur = m;
    for (let s = 0; s < steps; s++) {
      let next = 0;
      if (cur & 1) next |= 2;
      if (cur & 2) next |= 4;
      if (cur & 4) next |= 8;
      if (cur & 8) next |= 1;
      cur = next;
    }
    return cur;
  };

  // Fill decoys + scramble rotations
  const grid = Array.from({ length: R }, (_, r) =>
    Array.from({ length: C }, (_, c) => {
      const base = targetMask[r][c] || pick(rng, [5, 10, 3, 6, 12, 9]);
      const rots = targetMask[r][c] ? randInt(rng, 1, 3) : randInt(rng, 0, 3);
      return rotMask(base, rots);
    })
  );

  const glyphFor = (m) => {
    const map = { 5: '│', 10: '─', 3: '└', 6: '┌', 12: '┐', 9: '┘' };
    return map[m] || '┼';
  };

  return {
    tag: 'Pipe Flow',
    title: `Water Route #${levelNum}`,
    prompt: 'Tap pipes to rotate them and connect the Water Tap 🚰 to the Flower 🌻!',
    hint: 'Start from the Top-Left tap (🚰) and align each pipe opening continuously to Bottom-Right (🌻).',
    winLine: 'Splash! Pure water reached the thirsty flower.',
    mount(ctx) {
      const { stage, sound, win } = ctx;
      const cur = grid.map((row) => [...row]);

      stage.innerHTML = `
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:12px; padding:12px;">
          <div style="font-size:2.1rem; align-self:flex-start; margin-top:46px;">🚰</div>
          <div id="pipe-grid" style="display:grid; grid-template-columns:repeat(4, 78px); gap:8px; background:#e0f2fe; border:4px solid #1e293b; border-radius:20px; padding:10px; box-shadow:0 5px 0 #1e293b;"></div>
          <div style="font-size:2.1rem; align-self:flex-end; margin-bottom:46px;">🌻</div>
        </div>
      `;

      const el = stage.querySelector('#pipe-grid');
      const getWetSet = () => {
        const wet = new Set();
        if ((cur[0][0] & 8) === 0) return wet;
        const q = [[0, 0]];
        wet.add('0,0');
        const dirs = [
          [-1, 0, 1, 4],
          [0, 1, 2, 8],
          [1, 0, 4, 1],
          [0, -1, 8, 2]
        ];
        while (q.length) {
          const [r, c] = q.shift();
          for (const [dr, dc, outB, inB] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
            if ((cur[r][c] & outB) && (cur[nr][nc] & inB) && !wet.has(`${nr},${nc}`)) {
              wet.add(`${nr},${nc}`);
              q.push([nr, nc]);
            }
          }
        }
        return wet;
      };

      const render = () => {
        const wet = getWetSet();
        const solved = wet.has(`${R - 1},${C - 1}`) && Boolean(cur[R - 1][C - 1] & 2);
        el.innerHTML = '';
        for (let r = 0; r < R; r++) {
          for (let c = 0; c < C; c++) {
            const isWet = wet.has(`${r},${c}`);
            const b = document.createElement('button');
            b.className = 'btn';
            b.style.height = '76px';
            b.style.fontSize = '2.2rem';
            b.style.background = isWet ? '#bae6fd' : '#ffffff';
            b.style.color = isWet ? '#0284c7' : '#1e293b';
            b.textContent = glyphFor(cur[r][c]);
            b.onclick = () => {
              sound.playTap();
              cur[r][c] = rotMask(cur[r][c], 1);
              render();
            };
            el.appendChild(b);
          }
        }
        if (solved) win();
      };
      render();
    }
  };
}

/** 14. Laser Mirror Bounce (Rotate angled mirrors to bounce beam into Diamond) */
export function makeLaserMirror(rng, chapterId, levelNum) {
  // 2-mirror 4x4 verified reflection configs
  const configs = [
    { startRow: 0, m1: [0, 2], t1: '\\', m2: [3, 2], t2: '/', gem: [3, 3] },
    { startRow: 1, m1: [1, 3], t1: '\\', m2: [3, 3], t2: '/', gem: [3, 0] },
    { startRow: 3, m1: [3, 1], t1: '/', m2: [0, 1], t2: '\\', gem: [0, 3] },
    { startRow: 0, m1: [0, 1], t1: '\\', m2: [2, 1], t2: '/', gem: [2, 3] }
  ];
  const cfg = configs[(levelNum + chapterId) % configs.length];
  // Start both mirrors intentionally rotated wrong
  const init1 = cfg.t1 === '/' ? '\\' : '/';
  const init2 = cfg.t2 === '/' ? '\\' : '/';

  return {
    tag: 'Laser Bounce',
    title: `Mirror Beam #${levelNum}`,
    prompt: 'Tap the 2 mirror tiles to angle the Laser Beam right into the Crystal 💎!',
    hint: `Set mirror #1 (${cfg.m1[0] + 1},${cfg.m1[1] + 1}) to "${cfg.t1}" and mirror #2 (${cfg.m2[0] + 1},${cfg.m2[1] + 1}) to "${cfg.t2}".`,
    winLine: 'Beam aligned! Crystal charged at full power.',
    mount(ctx) {
      const { stage, sound, win } = ctx;
      const mState = { m1: init1, m2: init2 };

      stage.innerHTML = `
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:10px;">
          <div id="lz-grid" style="display:grid; grid-template-columns:repeat(4, 74px); gap:8px; background:#0f172a; border:4px solid #1e293b; border-radius:20px; padding:12px;"></div>
        </div>
      `;

      const el = stage.querySelector('#lz-grid');
      const trace = () => {
        const hit = new Set();
        let r = cfg.startRow;
        let c = 0;
        let dr = 0;
        let dc = 1;
        for (let step = 0; step < 20; step++) {
          if (r < 0 || r >= 4 || c < 0 || c >= 4) break;
          hit.add(`${r},${c}`);
          if (r === cfg.gem[0] && c === cfg.gem[1]) return { hit, won: true };
          let mirror = null;
          if (r === cfg.m1[0] && c === cfg.m1[1]) mirror = mState.m1;
          else if (r === cfg.m2[0] && c === cfg.m2[1]) mirror = mState.m2;
          if (mirror === '/') [dr, dc] = [-dc, -dr];
          else if (mirror === '\\') [dr, dc] = [dc, dr];
          r += dr;
          c += dc;
        }
        return { hit, won: false };
      };

      const render = () => {
        const { hit, won } = trace();
        el.innerHTML = '';
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            const isM1 = r === cfg.m1[0] && c === cfg.m1[1];
            const isM2 = r === cfg.m2[0] && c === cfg.m2[1];
            const isGem = r === cfg.gem[0] && c === cfg.gem[1];
            const isSrc = r === cfg.startRow && c === 0;
            const lit = hit.has(`${r},${c}`);
            const cell = document.createElement(isM1 || isM2 ? 'button' : 'div');
            cell.style.cssText = `height:70px; border-radius:14px; border:3px solid ${
              lit ? '#fde047' : '#334155'
            }; background:${
              isM1 || isM2 ? '#38bdf8' : lit ? 'rgba(250, 204, 21, 0.25)' : '#1e293b'
            }; display:flex; align-items:center; justify-content:center; font-size:1.7rem; font-weight:900; color:${
              isM1 || isM2 ? '#082f49' : '#fef08a'
            }; cursor:${isM1 || isM2 ? 'pointer' : 'default'};`;
            if (isM1) {
              cell.textContent = mState.m1;
              cell.onclick = () => {
                mState.m1 = mState.m1 === '/' ? '\\' : '/';
                sound.playTap();
                render();
              };
            } else if (isM2) {
              cell.textContent = mState.m2;
              cell.onclick = () => {
                mState.m2 = mState.m2 === '/' ? '\\' : '/';
                sound.playTap();
                render();
              };
            } else if (isGem) {
              cell.textContent = '💎';
            } else if (isSrc) {
              cell.textContent = '🔦';
            } else {
              cell.textContent = lit ? '⚡' : '';
            }
            el.appendChild(cell);
          }
        }
        if (won) win();
      };
      render();
    }
  };
}

/** 15. Logic Wire Cut Defusal (Read deductive rules and snip wires in exact order) */
export function makeWireCut(rng, chapterId, levelNum) {
  const palette = shuffle(rng, [
    { name: 'RED', hex: '#ef4444' },
    { name: 'BLUE', hex: '#0284c7' },
    { name: 'GOLD', hex: '#eab308' },
    { name: 'GREEN', hex: '#16a34a' }
  ]);
  const order = palette.map((w) => w.name);
  const clues = [
    `1. Cut ${order[0]} first (never last!).`,
    `2. ${order[1]} comes immediately after ${order[0]}.`,
    `3. Cut ${order[3]} only AFTER ${order[2]} is cut.`
  ];

  return {
    tag: 'Wire Defusal',
    title: `Snip the Wires #${levelNum}`,
    prompt: 'Follow every logic clue carefully and cut the 4 wires in exact order!',
    hint: `Exact safe sequence: ${order.join(' → ')}`,
    winLine: `Timer stopped cleanly! Cut order ${order.join(' → ')} worked.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let step = 0;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="background:#fef08a; border:3px solid #1e293b; border-radius:14px; padding:10px 14px; font-size:0.82rem; font-weight:800; color:#1e293b; width:100%; line-height:1.45;">
            ${clues.join('<br/>')}
          </div>
          <div id="wire-list" style="display:flex; flex-direction:column; gap:10px; width:100%; max-width:390px;"></div>
        </div>
      `;

      const listEl = stage.querySelector('#wire-list');
      const cutSet = new Set();

      const render = () => {
        listEl.innerHTML = '';
        shuffle(mulberry32(levelNum * 31 + chapterId), palette).forEach((w) => {
          const isCut = cutSet.has(w.name);
          const b = document.createElement('button');
          b.className = 'btn';
          b.style.height = '44px';
          b.style.justifyContent = 'space-between';
          b.style.background = isCut ? '#e2e8f0' : w.hex;
          b.style.color = isCut ? '#64748b' : '#ffffff';
          b.disabled = isCut;
          b.innerHTML = `<span>✂️ ${w.name} WIRE</span><span>${isCut ? '✓ CUT' : 'SNIP'}</span>`;
          b.onclick = () => {
            if (w.name === order[step]) {
              sound.playPop();
              cutSet.add(w.name);
              step++;
              render();
              if (step === order.length) win();
            } else {
              sound.playBuzz();
              step = 0;
              cutSet.clear();
              toast('⚡ Sparks! Wrong wire order — sequence reset!');
              render();
            }
          };
          listEl.appendChild(b);
        });
      };
      render();
    }
  };
}

/** 16. Operator Target Builder (Fill +, -, × slots to hit exact number) */
export function makeOperatorTarget(rng, chapterId, levelNum) {
  const a = randInt(rng, 2, 9);
  const b = randInt(rng, 2, 8);
  const c = randInt(rng, 1, 7);
  const ops = ['+', '-', '×'];
  const op1 = pick(rng, ['+', '×', ...(a > b ? ['-'] : ['+'])]);
  const evalFirst = op1 === '+' ? a + b : op1 === '-' ? a - b : a * b;
  const op2 = evalFirst - c >= 2 ? pick(rng, ['+', '-']) : '+';

  const evalLeftToRight = (x, o1, y, o2, z) => {
    const first = o1 === '+' ? x + y : o1 === '-' ? x - y : x * y;
    return o2 === '+' ? first + z : o2 === '-' ? first - z : first * z;
  };
  const target = evalLeftToRight(a, op1, b, op2, c);

  return {
    tag: 'Math Builder',
    title: `Hit Exact ${target} #${levelNum}`,
    prompt: `Tap the [?] boxes to choose +, -, or × (left to right) to make ${target}!`,
    hint: `Set operators to: (${a} ${op1} ${b}) ${op2} ${c} = ${target}`,
    winLine: `Calculated! (${a} ${op1} ${b}) ${op2} ${c} = ${target}.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let i1 = (ops.indexOf(op1) + 1) % 3;
      let i2 = (ops.indexOf(op2) + 1) % 3;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:20px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; justify-content:center; font-size:1.55rem; font-weight:900;">
            <span class="badge" style="font-size:1.35rem; padding:10px 16px;">${a}</span>
            <button id="op-1" class="btn btn-gold" style="width:58px; height:58px; font-size:1.45rem;">+</button>
            <span class="badge" style="font-size:1.35rem; padding:10px 16px;">${b}</span>
            <button id="op-2" class="btn btn-gold" style="width:58px; height:58px; font-size:1.45rem;">+</button>
            <span class="badge" style="font-size:1.35rem; padding:10px 16px;">${c}</span>
            <span style="color:var(--text);">=</span>
            <span class="badge" style="background:#bbf7d0; font-size:1.35rem; padding:10px 16px;">${target}</span>
          </div>
          <div id="op-cur" style="font-weight:900; color:#0284c7; font-size:1rem;"></div>
          <button id="op-go" class="btn btn-primary" style="width:200px;">✓ Check Equation</button>
        </div>
      `;

      const b1 = stage.querySelector('#op-1');
      const b2 = stage.querySelector('#op-2');
      const curEl = stage.querySelector('#op-cur');

      const sync = () => {
        b1.textContent = ops[i1];
        b2.textContent = ops[i2];
        const val = evalLeftToRight(a, ops[i1], b, ops[i2], c);
        curEl.textContent = `Current value (left → right): ${val}`;
      };

      b1.onclick = () => { i1 = (i1 + 1) % 3; sound.playTap(); sync(); };
      b2.onclick = () => { i2 = (i2 + 1) % 3; sound.playTap(); sync(); };
      stage.querySelector('#op-go').onclick = () => {
        const val = evalLeftToRight(a, ops[i1], b, ops[i2], c);
        if (val === target) win();
        else {
          sound.playBuzz();
          toast(`❌ Equals ${val}, not ${target}! Tap operators to adjust.`);
        }
      };
      sync();
    }
  };
}

/** 17. Memory Card Pairs (Flip & Match 3 or 4 pairs cleanly) */
export function makePairMatch(rng, chapterId, levelNum, tier) {
  const pairsCount = tier <= 2 ? 3 : 4;
  const themes = [
    ['🚀', '🪐', '🛸', '🌟'],
    ['🦊', '🦉', '🐸', '🦋'],
    ['💎', '👑', '🗝️', '🪙'],
    ['🍕', '🍩', '🍓', '🥑']
  ];
  const setIcons = themes[(levelNum + chapterId) % themes.length].slice(0, pairsCount);
  const deck = shuffle(rng, [...setIcons, ...setIcons]);

  return {
    tag: 'Card Memory',
    title: `Match ${pairsCount} Pairs #${levelNum}`,
    prompt: `Flip cards two at a time and match all ${pairsCount} identical pairs!`,
    hint: `Top-left card is ${deck[0]} — memorize positions as you flip!`,
    winLine: `Sharp recall! All ${pairsCount} pairs matched.`,
    mount(ctx) {
      const { stage, sound, win } = ctx;
      const matched = new Set();
      let open = [];
      let locked = false;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:16px;">
          <div id="pm-grid" style="display:grid; grid-template-columns:repeat(${pairsCount}, 96px); gap:12px;"></div>
        </div>
      `;

      const el = stage.querySelector('#pm-grid');
      const render = () => {
        el.innerHTML = '';
        deck.forEach((icon, idx) => {
          const isVis = matched.has(idx) || open.includes(idx);
          const b = document.createElement('button');
          b.className = `btn ${matched.has(idx) ? 'btn-primary' : isVis ? 'btn-gold' : 'btn-blue'}`;
          b.style.height = '106px';
          b.style.fontSize = isVis ? '2.1rem' : '1.4rem';
          b.textContent = isVis ? icon : '❓';
          b.onclick = () => {
            if (locked || isVis) return;
            sound.playTap();
            open.push(idx);
            render();
            if (open.length === 2) {
              const [i1, i2] = open;
              if (deck[i1] === deck[i2]) {
                matched.add(i1);
                matched.add(i2);
                open = [];
                sound.playPop();
                render();
                if (matched.size === deck.length) win();
              } else {
                locked = true;
                sound.playBuzz();
                setTimeout(() => {
                  open = [];
                  locked = false;
                  render();
                }, 480);
              }
            }
          };
          el.appendChild(b);
        });
      };
      render();
    }
  };
}

/** 18. Mini Maze Key & Exit (Guaranteed solvable randomized 5x5 grid maze) */
export function makeMiniMaze(rng, chapterId, levelNum) {
  const N = 5;
  // Carve spanning tree on 5x5 grid (wall bits: 1=N,2=E,4=S,8=W kept OPEN)
  const open = Array.from({ length: N }, () => Array(N).fill(0));
  const vis = Array.from({ length: N }, () => Array(N).fill(false));
  const dirs = [
    [-1, 0, 1, 4],
    [0, 1, 2, 8],
    [1, 0, 4, 1],
    [0, -1, 8, 2]
  ];

  const carve = (r, c) => {
    vis[r][c] = true;
    for (const [dr, dc, bA, bB] of shuffle(rng, dirs)) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < N && nc >= 0 && nc < N && !vis[nr][nc]) {
        open[r][c] |= bA;
        open[nr][nc] |= bB;
        carve(nr, nc);
      }
    }
  };
  carve(0, 0);

  const keyPos = [randInt(rng, 1, 3), randInt(rng, 1, 3)];
  const exitPos = [4, 4];

  return {
    tag: 'Maze Escape',
    title: `Key Labyrinth #${levelNum}`,
    prompt: 'Grab the Gold Key 🗝️ first, then guide your Explorer to the Exit Door 🚪!',
    hint: `Every cell is reachable in this maze — head toward row ${keyPos[0] + 1}, col ${keyPos[1] + 1} for 🗝️, then bottom-right (🚪).`,
    winLine: 'Maze escaped! Key unlocked the exit door.',
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let pr = 0;
      let pc = 0;
      let hasKey = false;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:14px; display:flex; align-items:center; justify-content:space-around;">
          <div id="mz-grid" style="display:grid; grid-template-columns:repeat(${N}, 54px); background:#f8fafc; border:4px solid #1e293b; border-radius:14px; overflow:hidden;"></div>
          <div style="display:flex; flex-direction:column; align-items:center; gap:8px;">
            <div id="mz-status" class="badge">Need 🗝️ Key</div>
            <button class="btn btn-sm mz-mv" data-d="N" style="width:52px; height:48px;">▲</button>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-sm mz-mv" data-d="W" style="width:52px; height:48px;">◀</button>
              <button class="btn btn-sm mz-mv" data-d="S" style="width:52px; height:48px;">▼</button>
              <button class="btn btn-sm mz-mv" data-d="E" style="width:52px; height:48px;">▶</button>
            </div>
          </div>
        </div>
      `;

      const gridEl = stage.querySelector('#mz-grid');
      const statusEl = stage.querySelector('#mz-status');

      const render = () => {
        gridEl.innerHTML = '';
        for (let r = 0; r < N; r++) {
          for (let c = 0; c < N; c++) {
            const m = open[r][c];
            const cell = document.createElement('div');
            cell.style.cssText = `width:54px; height:54px; display:flex; align-items:center; justify-content:center; font-size:1.35rem; background:${
              r === pr && c === pc ? '#bae6fd' : '#ffffff'
            }; border-top:${m & 1 ? '1px solid #e2e8f0' : '3px solid #1e293b'}; border-right:${
              m & 2 ? '1px solid #e2e8f0' : '3px solid #1e293b'
            }; border-bottom:${m & 4 ? '1px solid #e2e8f0' : '3px solid #1e293b'}; border-left:${
              m & 8 ? '1px solid #e2e8f0' : '3px solid #1e293b'
            };`;
            if (r === pr && c === pc) cell.textContent = '🧑';
            else if (!hasKey && r === keyPos[0] && c === keyPos[1]) cell.textContent = '🗝️';
            else if (r === exitPos[0] && c === exitPos[1]) cell.textContent = '🚪';
            gridEl.appendChild(cell);
          }
        }
      };

      const step = (d) => {
        const bit = d === 'N' ? 1 : d === 'E' ? 2 : d === 'S' ? 4 : 8;
        if (!(open[pr][pc] & bit)) {
          sound.playBuzz();
          return;
        }
        if (d === 'N') pr--;
        if (d === 'E') pc++;
        if (d === 'S') pr++;
        if (d === 'W') pc--;
        sound.playTap();
        if (!hasKey && pr === keyPos[0] && pc === keyPos[1]) {
          hasKey = true;
          sound.playPop();
          statusEl.textContent = '🗝️ Unlocked!';
          toast('🗝️ Got the key! Head to the Exit Door 🚪.');
        }
        render();
        if (pr === exitPos[0] && pc === exitPos[1]) {
          if (hasKey) win();
          else {
            sound.playBuzz();
            toast('🔒 Exit locked! Grab the Gold Key 🗝️ first.');
          }
        }
      };

      stage.querySelectorAll('.mz-mv').forEach((b) => (b.onclick = () => step(b.dataset.d)));
      render();
    }
  };
}

/** 19. Truth & Liar Suspects (Unique verified solution where exactly ONE tells the truth) */
export function makeLogicLiar(rng, chapterId, levelNum) {
  const sets = [
    ['Maya', 'Rohan', 'Zoya'],
    ['Neha', 'Vikram', 'Tina'],
    ['Arjun', 'Dia', 'Karan'],
    ['Sia', 'Dev', 'Tara']
  ];
  const names = sets[(levelNum + chapterId) % sets.length];
  const thiefIdx = randInt(rng, 0, 2);
  const otherA = (thiefIdx + 1) % 3;
  const truthTeller = (thiefIdx + 2) % 3;

  // Statements guarantee ONLY `truthTeller` tells the truth:
  // truthTeller: "I am innocent!" (TRUE), thief: "I am innocent!" (FALSE), otherA: "<truthTeller> did it!" (FALSE)
  const statements = names.map((nm, i) => {
    if (i === truthTeller) return `"I am completely innocent!"`;
    if (i === thiefIdx) return `"It wasn't me! I never touched it."`;
    return `"I saw ${names[truthTeller]} take it!"`;
  });

  return {
    tag: 'Truth & Lies',
    title: `Only 1 Honest #${levelNum}`,
    prompt: 'Exactly ONE suspect tells the truth and TWO are lying. Tap the real thief!',
    hint: `Check who agrees: if ${names[truthTeller]} is innocent, then ${names[otherA]} is lying — making ${names[thiefIdx]} the liar claiming innocence!`,
    winLine: `Logical catch! ${names[thiefIdx]} was the culprit.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      const icons = ['🕵️‍♀️', '🧑‍💻', '👩‍🎨'];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:18px; display:flex; align-items:center; justify-content:center; gap:14px;">
          ${names
            .map(
              (nm, i) => `
            <button class="btn liar-pick" data-i="${i}" style="width:152px; height:235px; flex-direction:column; gap:10px; padding:12px;">
              <span style="font-size:2.4rem;">${icons[i]}</span>
              <span style="font-size:1.05rem;">${nm}</span>
              <span style="font-size:0.74rem; line-height:1.3; color:#475569; font-weight:700;">${statements[i]}</span>
            </button>
          `
            )
            .join('')}
        </div>
      `;

      stage.querySelectorAll('.liar-pick').forEach((b) => {
        b.onclick = () => {
          if (Number(b.dataset.i) === thiefIdx) win();
          else {
            sound.playBuzz();
            toast(`🤔 Test what happens if only ONE statement is true!`);
          }
        };
      });
    }
  };
}

/** 20. Mirror & Offset Analog Clock Twist */
export function makeClockTwist(rng, chapterId, levelNum) {
  const isMirror = levelNum % 2 === 0;
  const startH = randInt(rng, 1, 11);
  const startM = pick(rng, [0, 15, 30, 45]);
  const addH = randInt(rng, 2, 5);
  const addM = pick(rng, [15, 30, 45]);

  let targetH = startH;
  let targetM = startM;
  let prompt = '';
  let hint = '';

  const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;

  if (isMirror) {
    // Mirror reflection: realTime = 12:00 - shownTime
    const totalShown = startH * 60 + startM;
    const totalReal = (720 - totalShown + 720) % 720 || 720;
    targetH = Math.floor(totalReal / 60) || 12;
    targetM = totalReal % 60;
    prompt = `Looking in a MIRROR, a clock reads ${fmt(startH, startM)}. Set the REAL time!`;
    hint = `Subtract ${fmt(startH, startM)} from 12:00 → real time is ${fmt(targetH, targetM)}.`;
  } else {
    const total = startH * 60 + startM + addH * 60 + addM;
    targetH = ((Math.floor(total / 60) - 1) % 12) + 1;
    targetM = total % 60;
    prompt = `The clock starts at ${fmt(startH, startM)}. Fast-forward +${addH}h ${addM}m!`;
    hint = `Add ${addH} hours and ${addM} minutes to ${fmt(startH, startM)} → ${fmt(targetH, targetM)}.`;
  }

  return {
    tag: 'Clockwork IQ',
    title: `${isMirror ? 'Mirror' : 'Time Jump'} Clock #${levelNum}`,
    prompt,
    hint,
    winLine: `Right on time! ${fmt(targetH, targetM)} locked in.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let h = startH;
      let m = startM;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:flex; align-items:center; justify-content:space-around;">
          <div style="width:180px; height:180px; border-radius:999px; background:#ffffff; border:6px solid #1e293b; box-shadow:0 6px 0 #1e293b; position:relative;">
            <div style="position:absolute; left:50%; top:8px; transform:translateX(-50%); font-weight:900;">12</div>
            <div style="position:absolute; right:10px; top:50%; transform:translateY(-50%); font-weight:900;">3</div>
            <div style="position:absolute; left:50%; bottom:8px; transform:translateX(-50%); font-weight:900;">6</div>
            <div style="position:absolute; left:10px; top:50%; transform:translateY(-50%); font-weight:900;">9</div>
            <div id="ck-h" style="position:absolute; left:86px; top:42px; width:8px; height:48px; background:#1e293b; border-radius:4px; transform-origin:50% 48px;"></div>
            <div id="ck-m" style="position:absolute; left:88px; top:24px; width:4px; height:66px; background:#dc2626; border-radius:4px; transform-origin:50% 66px;"></div>
            <div style="position:absolute; left:83px; top:83px; width:14px; height:14px; background:#fde047; border:3px solid #1e293b; border-radius:999px;"></div>
          </div>

          <div style="display:flex; flex-direction:column; align-items:center; gap:10px;">
            <div id="ck-read" class="badge" style="font-size:1.35rem; padding:8px 18px;">${fmt(h, m)}</div>
            <div style="display:flex; gap:8px;">
              <button id="ck-hp" class="btn btn-gold btn-sm">+1 Hour</button>
              <button id="ck-mp" class="btn btn-blue btn-sm">+15 Min</button>
            </div>
            <button id="ck-go" class="btn btn-primary" style="width:175px;">✓ Set Time</button>
          </div>
        </div>
      `;

      const sync = () => {
        stage.querySelector('#ck-read').textContent = fmt(h, m);
        const hAng = (h % 12) * 30 + m * 0.5;
        const mAng = m * 6;
        stage.querySelector('#ck-h').style.transform = `rotate(${hAng}deg)`;
        stage.querySelector('#ck-m').style.transform = `rotate(${mAng}deg)`;
      };

      stage.querySelector('#ck-hp').onclick = () => { h = (h % 12) + 1; sound.playTap(); sync(); };
      stage.querySelector('#ck-mp').onclick = () => { m = (m + 15) % 60; sound.playTap(); sync(); };
      stage.querySelector('#ck-go').onclick = () => {
        if (h === targetH && m === targetM) win();
        else {
          sound.playBuzz();
          toast(`⏰ Currently set to ${fmt(h, m)} — check the target!`);
        }
      };
      sync();
    }
  };
}

/** 21. Coupled Gear Alignment (Tap gears to align all arrows to North ↑) */
export function makeGearLock(rng, chapterId, levelNum) {
  const dirs = [0, 0, 0];
  // 3 linked rotations: Gear 0 steps (0,1), Gear 1 steps (1,2), Gear 2 steps (2)
  const scrambleMoves = [randInt(rng, 1, 3), randInt(rng, 1, 3), randInt(rng, 1, 3)];
  const applyRot = (arr, g, delta) => {
    if (g === 0) {
      arr[0] = (arr[0] + delta + 4) % 4;
      arr[1] = (arr[1] + delta + 4) % 4;
    } else if (g === 1) {
      arr[1] = (arr[1] + delta + 4) % 4;
      arr[2] = (arr[2] + delta + 4) % 4;
    } else {
      arr[2] = (arr[2] + delta + 4) % 4;
    }
  };
  scrambleMoves.forEach((steps, idx) => applyRot(dirs, idx, -steps));
  if (dirs.every((d) => d === 0)) applyRot(dirs, 0, -1);

  return {
    tag: 'Gear Mechanism',
    title: `Coupled Gears #${levelNum}`,
    prompt: 'Rotate the linked gears until all 3 arrows point straight UP (⬆️)!',
    hint: 'Gear 1 turns 1+2, Gear 2 turns 2+3, Gear 3 turns only itself. Fix Gear 1 first, then Gear 2, then Gear 3!',
    winLine: 'Gears meshed! Clockwork gate unlocked.',
    mount(ctx) {
      const { stage, sound, win } = ctx;
      const cur = [...dirs];
      const arrows = ['⬆️', '➡️', '⬇️', '⬅️'];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:20px; padding:16px;">
          <div id="gear-row" style="display:flex; gap:18px;"></div>
        </div>
      `;

      const row = stage.querySelector('#gear-row');
      const render = () => {
        row.innerHTML = '';
        cur.forEach((d, idx) => {
          const ok = d === 0;
          const b = document.createElement('button');
          b.className = `btn ${ok ? 'btn-primary' : 'btn-gold'}`;
          b.style.cssText = 'width:118px; height:128px; border-radius:999px; flex-direction:column; gap:6px;';
          b.innerHTML = `<span style="font-size:2.2rem;">${arrows[d]}</span><span style="font-size:0.78rem;">Gear ${idx + 1}</span>`;
          b.onclick = () => {
            sound.playClink();
            applyRot(cur, idx, 1);
            render();
            if (cur.every((x) => x === 0)) win();
          };
          row.appendChild(b);
        });
      };
      render();
    }
  };
}

/** 22. Fruit Weight Equivalence (Deduce item weights & load target tray) */
export function makeScaleAlgebra(rng, chapterId, levelNum) {
  const themes = [
    { a: '🍎', b: '🍍' },
    { a: '💎', b: '🪙' },
    { a: '🧁', b: '🍩' }
  ];
  const icons = themes[(levelNum + chapterId) % themes.length];
  const wA = randInt(rng, 3, 7);
  const wB = randInt(rng, 2, 6);
  const needA = randInt(rng, 1, 3);
  const needB = randInt(rng, 1, 3);
  const target = needA * wA + needB * wB;

  return {
    tag: 'Weight Logic',
    title: `Balance Tray #${levelNum}`,
    prompt: `Load the basket with ${icons.a} and ${icons.b} to reach EXACTLY ${target}kg!`,
    hint: `${icons.a} = ${wA}kg and ${icons.b} = ${wB}kg → try ${needA}×${icons.a} + ${needB}×${icons.b} = ${target}kg.`,
    winLine: `Balanced perfectly at ${target}kg!`,
    mount(ctx) {
      const { stage, sound, win } = ctx;
      let cA = 0;
      let cB = 0;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:flex; gap:14px; width:100%; justify-content:center;">
            <div class="badge" style="font-size:1rem; padding:8px 14px;">${icons.a}${icons.a} = ${wA * 2}kg</div>
            <div class="badge" style="font-size:1rem; padding:8px 14px;">${icons.a}+${icons.b} = ${wA + wB}kg</div>
          </div>

          <div style="background:#fef3c7; border:3.5px solid #1e293b; border-radius:18px; padding:14px 24px; text-align:center; width:340px; box-shadow:0 5px 0 #1e293b;">
            <div id="sa-tray" style="font-size:1.7rem; min-height:36px;">🧺 Empty</div>
            <div id="sa-kg" style="font-weight:900; color:#0284c7; margin-top:4px;">0kg / Target: ${target}kg</div>
          </div>

          <div style="display:flex; gap:10px;">
            <button id="sa-addA" class="btn btn-gold btn-sm">+ ${icons.a}</button>
            <button id="sa-addB" class="btn btn-blue btn-sm">+ ${icons.b}</button>
            <button id="sa-clr" class="btn btn-sm">Clear</button>
          </div>
        </div>
      `;

      const sync = () => {
        const kg = cA * wA + cB * wB;
        const items = `${icons.a.repeat(cA)}${icons.b.repeat(cB)}` || '🧺 Empty';
        stage.querySelector('#sa-tray').textContent = items;
        stage.querySelector('#sa-kg').textContent = `${kg}kg / Target: ${target}kg`;
        if (kg === target) win();
      };

      stage.querySelector('#sa-addA').onclick = () => { if (cA < 6) { cA++; sound.playPop(); sync(); } };
      stage.querySelector('#sa-addB').onclick = () => { if (cB < 6) { cB++; sound.playPop(); sync(); } };
      stage.querySelector('#sa-clr').onclick = () => { cA = 0; cB = 0; sound.playTap(); sync(); };
    }
  };
}

/** 23. Symbol Cryptex Dials (Deduce exact 3-symbol lock from logical clues) */
export function makeConcentricRings(rng, chapterId, levelNum) {
  const glyphs = ['☀️', '🌙', '⭐', '🔥'];
  const ans = shuffle(rng, [0, 1, 2, 3]).slice(0, 3);

  const clues = [
    `1. Left dial = ${glyphs[ans[0]]}.`,
    `2. Middle dial ≠ ${glyphs[ans[0]]} and comes right before ${glyphs[(ans[1] + 1) % 4]} in [☀️,🌙,⭐,🔥].`,
    `3. Right dial = ${glyphs[ans[2]]}.`
  ];

  return {
    tag: 'Cryptex Lock',
    title: `Symbol Dials #${levelNum}`,
    prompt: 'Rotate the 3 symbol wheels to match the Cryptex Clues!',
    hint: `Set wheels to: ${ans.map((i) => glyphs[i]).join(' • ')}`,
    winLine: `Cryptex opened! Symbols ${ans.map((i) => glyphs[i]).join(' ')} aligned.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      const cur = [(ans[0] + 1) % 4, (ans[1] + 2) % 4, (ans[2] + 3) % 4];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="background:#e0f2fe; border:3px solid #1e293b; border-radius:14px; padding:9px 14px; font-size:0.78rem; font-weight:800; color:#1e293b; width:100%; line-height:1.4;">
            ${clues.join('<br/>')}
          </div>
          <div style="display:flex; gap:18px;">
            ${cur
              .map(
                (v, i) => `
              <button class="btn btn-gold ring-btn" data-i="${i}" style="width:94px; height:102px; font-size:2.4rem;">${glyphs[v]}</button>
            `
              )
              .join('')}
          </div>
          <button id="cr-open" class="btn btn-primary" style="width:200px;">🔓 Unlock Cryptex</button>
        </div>
      `;

      stage.querySelectorAll('.ring-btn').forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.i);
          cur[i] = (cur[i] + 1) % glyphs.length;
          b.textContent = glyphs[cur[i]];
          sound.playTap();
        };
      });

      stage.querySelector('#cr-open').onclick = () => {
        if (cur[0] === ans[0] && cur[1] === ans[1] && cur[2] === ans[2]) win();
        else {
          sound.playBuzz();
          toast('❌ Cryptex jammed — verify all 3 clues!');
        }
      };
    }
  };
}

/** 24. Reflex Timing Vault (Stop moving needle inside Green Zone 3 times) */
export function makeReactionCatch(rng, chapterId, levelNum, tier) {
  const speed = 2.4 + Math.min(2.2, tier * 0.45);
  const zoneWidth = Math.max(18, 28 - tier * 2);

  return {
    tag: 'Timing Vault',
    title: `Laser Lock #${levelNum}`,
    prompt: 'Tap STOP BEAM when the pointer hits the bright Green Zone! (3 Locks)',
    hint: 'Watch the pointer rhythm once across the bar, then tap STOP right inside the green zone!',
    winLine: 'Ninja reflexes! All 3 vault pins locked.',
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let stageIdx = 1;
      let pos = 10;
      let dir = 1;
      let zoneStart = randInt(rng, 25, 58);
      let active = true;
      let rafId = 0;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:22px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:22px;">
          <div id="rc-lbl" class="badge" style="font-size:1rem; padding:8px 18px;">Lock Pin 1 / 3</div>
          <div style="position:relative; width:400px; height:44px; background:#e2e8f0; border:4px solid #1e293b; border-radius:999px; overflow:hidden; box-shadow:0 5px 0 #1e293b;">
            <div id="rc-zone" style="position:absolute; top:0; bottom:0; left:${zoneStart}%; width:${zoneWidth}%; background:#4ade80;"></div>
            <div id="rc-pin" style="position:absolute; top:0; bottom:0; left:10%; width:12px; background:#dc2626; border-radius:4px;"></div>
          </div>
          <button id="rc-stop" class="btn btn-primary" style="width:210px; height:58px; font-size:1.2rem;">🎯 STOP BEAM!</button>
        </div>
      `;

      const pinEl = stage.querySelector('#rc-pin');
      const zoneEl = stage.querySelector('#rc-zone');
      const lblEl = stage.querySelector('#rc-lbl');

      const tick = () => {
        if (!active) return;
        pos += dir * speed;
        if (pos >= 96) { pos = 96; dir = -1; }
        if (pos <= 1) { pos = 1; dir = 1; }
        pinEl.style.left = `${pos}%`;
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);

      stage.querySelector('#rc-stop').onclick = () => {
        if (!active) return;
        if (pos >= zoneStart - 2 && pos <= zoneStart + zoneWidth + 2) {
          sound.playPop();
          if (stageIdx >= 3) {
            active = false;
            cancelAnimationFrame(rafId);
            win();
            return;
          }
          stageIdx++;
          lblEl.textContent = `Lock Pin ${stageIdx} / 3`;
          zoneStart = (zoneStart + 31) % 62 + 12;
          zoneEl.style.left = `${zoneStart}%`;
        } else {
          sound.playBuzz();
          toast('⚡ Missed the green zone — watch the bounce!');
        }
      };

      return () => {
        active = false;
        cancelAnimationFrame(rafId);
      };
    }
  };
}

/** 25. Flashlight Search (Slide glowing spotlight beam across pitch-dark room to find & tap target!) */
export function makeFlashlightSearch(rng, chapterId, levelNum) {
  const targets = [
    { name: 'Blue Diamond', icon: SVG_DIAMOND, label: 'Diamond' },
    { name: 'Gold Coin', icon: SVG_COIN, label: 'Gold Coin' },
    { name: 'Red Cap', icon: SVG_CAP, label: 'Red Cap' },
    { name: 'Lost Book', icon: SVG_BOOK, label: 'Blue Book' }
  ];
  const pickIdx = (levelNum + chapterId) % targets.length;
  const chosen = targets[pickIdx];
  const items = shuffle(rng, targets);
  const spots = shuffle(rng, [
    [62, 52],
    [390, 56],
    [76, 265],
    [395, 260],
    [225, 160]
  ]);

  return {
    tag: 'Spotlight Hunt',
    title: `Night Search #${levelNum}`,
    prompt: `Move the Torch around the dark room to spot and tap the ${chosen.label}!`,
    hint: `Slide your finger or mouse across the dark room — the ${chosen.label} glows brightly under your beam!`,
    winLine: `Spotted in the dark! Found the ${chosen.label}.`,
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      let lx = 270;
      let ly = 200;

      stage.innerHTML = `
        <div id="fl-room" style="position:absolute; inset:0; background:radial-gradient(circle at 50% 50%,#1e293b,#0f172a); overflow:hidden; touch-action:none;">
          ${items
            .map((it, idx) => {
              const [x, y] = spots[idx];
              const isTarget = it.label === chosen.label;
              return `<button class="fl-item" data-ok="${isTarget}" style="position:absolute; left:${x}px; top:${y}px; background:transparent; border:none; padding:6px; cursor:pointer;">${it.icon}</button>`;
            })
            .join('')}
          <div id="fl-mask" style="position:absolute; inset:0; pointer-events:none; background:radial-gradient(circle 92px at ${lx}px ${ly}px, rgba(254,240,138,0.12) 0%, rgba(15,23,42,0.96) 92px);"></div>
          <div id="fl-hint-pill" class="badge" style="position:absolute; left:14px; top:12px; pointer-events:none;">🔦 Find: ${chosen.label}</div>
        </div>
      `;

      const room = stage.querySelector('#fl-room');
      const mask = stage.querySelector('#fl-mask');

      const updateBeam = (clientX, clientY) => {
        const rect = room.getBoundingClientRect();
        const s = Math.max(0.2, getScale());
        lx = Math.max(0, Math.min(540, (clientX - rect.left) / s));
        ly = Math.max(0, Math.min(400, (clientY - rect.top) / s));
        mask.style.background = `radial-gradient(circle 92px at ${lx}px ${ly}px, rgba(254,240,138,0.14) 0%, rgba(15,23,42,0.97) 92px)`;
      };

      const onPointerMove = (e) => updateBeam(e.clientX, e.clientY);
      room.addEventListener('pointermove', onPointerMove);
      room.addEventListener('pointerdown', onPointerMove);

      stage.querySelectorAll('.fl-item').forEach((btn) => {
        btn.onclick = () => {
          if (btn.dataset.ok === 'true') {
            mask.style.background = 'transparent';
            sound.playPop();
            win();
          } else {
            sound.playBuzz();
            toast(`🔦 Not that one — keep sweeping for the ${chosen.label}!`);
          }
        };
      });

      return () => {
        room.removeEventListener('pointermove', onPointerMove);
        room.removeEventListener('pointerdown', onPointerMove);
      };
    }
  };
}

/** 26. Scrub the Dust / Frost (Wipe away grime with Sponge to uncover hidden gem!) */
export function makeDustScrub(rng, chapterId, levelNum) {
  const secretIdx = randInt(rng, 0, 2);
  const slotX = [60, 210, 360];

  return {
    tag: 'Scrub & Find',
    title: `Wipe the Grime #${levelNum}`,
    prompt: 'One stone slab hides a real Diamond! Scrub the dust off with the Sponge and tap it.',
    hint: `Drag the Sponge back and forth over Slab #${secretIdx + 1} until the dust clears!`,
    winLine: `Sparkling find! Uncovered the buried gem under Slab #${secretIdx + 1}.`,
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      const opacities = [1, 1, 1];
      let lastScrub = 0;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; background:linear-gradient(180deg,#fef3c7,#fde68a);">
          ${slotX
            .map((x, idx) => {
              const isGem = idx === secretIdx;
              return `
              <div class="slab-box" data-i="${idx}" style="position:absolute; left:${x}px; top:66px; width:124px; height:150px; background:#f8fafc; border:4px solid #1e293b; border-radius:20px; box-shadow:0 5px 0 #1e293b; overflow:hidden; display:flex; align-items:center; justify-content:center;">
                <button class="slab-loot" data-gem="${isGem}" style="background:transparent; border:none; cursor:pointer; display:flex; align-items:center; justify-content:center;">
                  ${isGem ? SVG_DIAMOND : SVG_PEBBLE}
                </button>
                <div class="slab-dust" data-i="${idx}" style="position:absolute; inset:0; background:repeating-radial-gradient(circle,#94a3b8,#64748b 14px); display:flex; align-items:center; justify-content:center; color:#ffffff; font-weight:900; font-size:0.86rem; letter-spacing:0.06em;">
                  GRIME #${idx + 1}
                </div>
              </div>
            `;
            })
            .join('')}
          <div id="scrub-sponge" class="prop-item" style="left:222px; top:264px; width:96px; height:64px; background:#ffffff; border:3.5px solid #1e293b; border-radius:18px; box-shadow:0 5px 0 #1e293b; display:flex; align-items:center; justify-content:center; z-index:9;">${SVG_SPONGE}</div>
        </div>
      `;

      const slabs = [...stage.querySelectorAll('.slab-box')];
      const dusts = [...stage.querySelectorAll('.slab-dust')];
      const sponge = stage.querySelector('#scrub-sponge');

      makeDraggable(sponge, {
        stageEl: stage,
        getScale,
        onMove: (el) => {
          const now = Date.now();
          if (now - lastScrub < 45) return;
          slabs.forEach((box, idx) => {
            if (opacities[idx] > 0 && isOverlapping(el, box, 4)) {
              lastScrub = now;
              opacities[idx] = Math.max(0, opacities[idx] - 0.18);
              dusts[idx].style.opacity = String(opacities[idx]);
              if (opacities[idx] === 0) {
                dusts[idx].style.display = 'none';
                sound.playPop();
              } else {
                sound.playSpark();
              }
            }
          });
        }
      });

      stage.querySelectorAll('.slab-loot').forEach((b) => {
        b.onclick = () => {
          if (b.dataset.gem === 'true') win();
          else {
            sound.playBuzz();
            toast('🪨 Just an ordinary pebble! Check another dusty slab.');
          }
        };
      });
    }
  };
}

/** 27. Illustrated Room Hide & Seek (Peel layered vector props to grab hidden Diamond/Coin!) */
export function makeLayerPeel(rng, chapterId, levelNum) {
  const props = shuffle(rng, [SVG_BUSH, SVG_BOOK, SVG_CAP, SVG_GYM_BAG, SVG_COMB, SVG_HEADPHONES]);
  const lootIdx = randInt(rng, 0, props.length - 1);
  const useGem = (levelNum + chapterId) % 2 === 0;
  const slots = [
    [68, 56],
    [222, 46],
    [378, 60],
    [82, 210],
    [228, 204],
    [370, 216]
  ];

  return {
    tag: 'Room Search',
    title: `Desk Hide & Seek #${levelNum}`,
    prompt: `Find the hidden ${useGem ? 'Diamond' : 'Gold Coin'}! Drag room objects aside to peek underneath.`,
    hint: `Drag the item at spot #${lootIdx + 1} completely out of the way!`,
    winLine: `Found it! That ${useGem ? 'Diamond' : 'Gold Coin'} was tucked neatly underneath.`,
    mount(ctx) {
      const { stage, getScale, sound, win } = ctx;
      stage.innerHTML = `<div style="position:absolute; inset:0; background:linear-gradient(155deg,#fef9c3,#e0f2fe);"></div>`;

      const [lx, ly] = slots[lootIdx];
      const lootBtn = document.createElement('button');
      lootBtn.style.cssText = `position:absolute; left:${lx + 10}px; top:${ly + 8}px; background:#fef08a; border:3.5px solid #1e293b; border-radius:16px; padding:6px; cursor:pointer; z-index:2;`;
      lootBtn.innerHTML = useGem ? SVG_DIAMOND : SVG_COIN;
      lootBtn.onclick = () => {
        sound.playPop();
        win();
      };
      stage.appendChild(lootBtn);

      props.forEach((svgHtml, idx) => {
        const [x, y] = slots[idx];
        const card = document.createElement('div');
        card.className = 'prop-item anim-pop-bob';
        card.style.cssText = `left:${x}px; top:${y}px; background:#ffffff; border:3.5px solid #1e293b; border-radius:20px; padding:8px; box-shadow:0 5px 0 #1e293b; z-index:${8 + idx};`;
        card.innerHTML = svgHtml;
        stage.appendChild(card);

        makeDraggable(card, {
          stageEl: stage,
          getScale,
          onStart: () => {
            card.classList.remove('anim-pop-bob');
            sound.playTap();
          }
        });
      });
    }
  };
}

/** 28. Animated Potion Color Mixing Lab (2-pour in Easy, 3-drop ratio alchemy in Hard/Master) */
export function makeColorMixLab(rng, chapterId, levelNum, tier = 1) {
  const isAdvanced = tier >= 3;
  const flasks = [
    { id: 'RED', hex: '#ef4444' },
    { id: 'BLUE', hex: '#2563eb' },
    { id: 'YELLOW', hex: '#facc15' }
  ];

  if (isAdvanced) {
    const advRecipes = [
      { name: 'TEAL', targetHex: '#0d9488', counts: { BLUE: 2, YELLOW: 1, RED: 0 }, formula: '2x BLUE + 1x YELLOW' },
      { name: 'AMBER', targetHex: '#d97706', counts: { RED: 2, YELLOW: 1, BLUE: 0 }, formula: '2x RED + 1x YELLOW' },
      { name: 'VIOLET', targetHex: '#7e22ce', counts: { BLUE: 2, RED: 1, YELLOW: 0 }, formula: '2x BLUE + 1x RED' },
      { name: 'CRIMSON', targetHex: '#be123c', counts: { RED: 2, BLUE: 1, YELLOW: 0 }, formula: '2x RED + 1x BLUE' }
    ];
    const rec = advRecipes[(levelNum + chapterId) % advRecipes.length];
    return {
      tag: 'Master Alchemy',
      title: `Ratio Brew ${rec.name} #${levelNum}`,
      prompt: `Exact 3-drop formula for ${rec.name}: "${rec.formula}". Tap flasks in exact measure!`,
      hint: `Count carefully: add ${rec.formula} (3 pours total).`,
      winLine: `Precision brew! ${rec.formula} formed pure ${rec.name}.`,
      mount(ctx) {
        const { stage, sound, toast, win } = ctx;
        let drops = [];

        stage.innerHTML = `
          <div style="position:absolute; inset:0; padding:14px 16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; justify-content:center;">
              <span class="badge">TARGET (${rec.formula})</span>
              <span class="badge" style="background:${rec.targetHex}; color:#ffffff; padding:6px 14px;">${rec.name}</span>
            </div>

            <div style="width:136px; height:138px; border:5px solid #1e293b; border-top:none; border-radius:0 0 30px 30px; background:#f8fafc; position:relative; overflow:hidden; box-shadow:0 6px 0 #1e293b;">
              <div id="mix-liq" style="position:absolute; left:0; right:0; bottom:0; height:0%; background:#cbd5e1; transition:height 0.3s ease, background 0.3s ease;"></div>
              <div id="mix-lbl" style="position:relative; z-index:2; height:100%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:0.86rem;">0 / 3 Drops</div>
            </div>

            <div style="display:flex; gap:16px; align-items:center;">
              ${flasks
                .map(
                  (f) => `<button class="btn flask-pick" data-c="${f.id}" style="background:transparent; border:none; box-shadow:none; padding:4px;">${svgPotion(f.hex, f.id)}</button>`
                )
                .join('')}
            </div>
          </div>
        `;

        const liq = stage.querySelector('#mix-liq');
        const lbl = stage.querySelector('#mix-lbl');

        stage.querySelectorAll('.flask-pick').forEach((b) => {
          b.onclick = () => {
            if (drops.length >= 3) return;
            const col = b.dataset.c;
            sound.playPop();
            drops.push(col);
            liq.style.height = `${drops.length * 30}%`;
            liq.style.background = flasks.find((x) => x.id === col).hex;
            lbl.textContent = `${drops.length} / 3 Drops`;

            if (drops.length === 3) {
              const tallies = { RED: 0, BLUE: 0, YELLOW: 0 };
              drops.forEach((d) => tallies[d]++);
              const match = ['RED', 'BLUE', 'YELLOW'].every((k) => tallies[k] === rec.counts[k]);
              if (match) {
                liq.style.background = rec.targetHex;
                lbl.style.color = '#ffffff';
                lbl.textContent = `${rec.name}!`;
                sound.playSpark();
                setTimeout(() => win(), 420);
              } else {
                liq.style.background = '#64748b';
                lbl.textContent = 'Wrong Ratio';
                sound.playBuzz();
                toast(`🧪 Need exact ${rec.formula}! Beaker reset.`);
                setTimeout(() => {
                  drops = [];
                  liq.style.height = '0%';
                  lbl.style.color = '#1e293b';
                  lbl.textContent = '0 / 3 Drops';
                }, 520);
              }
            }
          };
        });
      }
    };
  }

  const recipes = [
    { name: 'PURPLE', targetHex: '#9333ea', need: ['RED', 'BLUE'] },
    { name: 'GREEN', targetHex: '#16a34a', need: ['BLUE', 'YELLOW'] },
    { name: 'ORANGE', targetHex: '#f97316', need: ['RED', 'YELLOW'] }
  ];
  const rec = recipes[(levelNum + chapterId) % recipes.length];

  return {
    tag: 'Alchemy Mix',
    title: `Brew ${rec.name} Potion #${levelNum}`,
    prompt: `Pour 2 primary color flasks into the beaker to brew pure ${rec.name}!`,
    hint: `Mix ${rec.need.join(' + ')} to create ${rec.name}!`,
    winLine: `Magic brew! ${rec.need.join(' + ')} mixed into ${rec.name}.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let picked = [];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:12px;">
            <span class="badge">TARGET COLOR:</span>
            <span class="badge" style="background:${rec.targetHex}; color:#ffffff; padding:6px 16px;">${rec.name}</span>
          </div>

          <div style="width:128px; height:142px; border:5px solid #1e293b; border-top:none; border-radius:0 0 30px 30px; background:#f8fafc; position:relative; overflow:hidden; box-shadow:0 6px 0 #1e293b;">
            <div id="mix-liq" style="position:absolute; left:0; right:0; bottom:0; height:0%; background:#cbd5e1; transition:height 0.35s ease, background 0.35s ease;"></div>
            <div id="mix-lbl" style="position:relative; z-index:2; height:100%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:0.86rem;">Empty</div>
          </div>

          <div style="display:flex; gap:18px; align-items:center;">
            ${flasks
              .map(
                (f) => `<button class="btn flask-pick" data-c="${f.id}" style="background:transparent; border:none; box-shadow:none; padding:4px;">${svgPotion(f.hex, f.id)}</button>`
              )
              .join('')}
          </div>
        </div>
      `;

      const liq = stage.querySelector('#mix-liq');
      const lbl = stage.querySelector('#mix-lbl');

      stage.querySelectorAll('.flask-pick').forEach((b) => {
        b.onclick = () => {
          const col = b.dataset.c;
          if (picked.includes(col)) return;
          sound.playPop();
          picked.push(col);

          if (picked.length === 1) {
            const fHex = flasks.find((x) => x.id === col).hex;
            liq.style.height = '45%';
            liq.style.background = fHex;
            lbl.textContent = `${col}...`;
            return;
          }

          const ok = rec.need.every((n) => picked.includes(n));
          liq.style.height = '85%';
          if (ok) {
            liq.style.background = rec.targetHex;
            lbl.style.color = '#ffffff';
            lbl.textContent = `${rec.name}!`;
            sound.playSpark();
            setTimeout(() => win(), 420);
          } else {
            const combo = picked.join(' + ');
            liq.style.background = '#64748b';
            lbl.textContent = 'Oops!';
            sound.playBuzz();
            toast(`🧪 ${combo} did not make ${rec.name} — beaker cleared!`);
            setTimeout(() => {
              picked = [];
              liq.style.height = '0%';
              lbl.style.color = '#1e293b';
              lbl.textContent = 'Empty';
            }, 460);
          }
        };
      });
    }
  };
}

/** 29. Mastermind Codebreaker (Bulls & Cows deductive vault lock with verified unique answer!) */
export function makeMasterCodebreaker(rng, chapterId, levelNum, tier = 3) {
  const len = tier >= 4 ? 4 : 3;
  const digitPool = shuffle(rng, ['1', '2', '3', '4', '5', '6', '7', '8', '9']).slice(0, len + 3);
  const secret = digitPool.slice(0, len);

  const scoreGuess = (guess, ans) => {
    let bulls = 0;
    let cows = 0;
    for (let i = 0; i < ans.length; i++) {
      if (guess[i] === ans[i]) bulls++;
      else if (ans.includes(guess[i])) cows++;
    }
    return { bulls, cows };
  };

  // Build clue probes that expose position/membership unambiguously without contradictions
  const clues = [];
  if (len === 3) {
    const decoyA = digitPool[3];
    const decoyB = digitPool[4];
    const g1 = [secret[0], decoyA, decoyB];
    const g2 = [decoyA, secret[2], decoyB];
    const g3 = [secret[2], secret[1], decoyB];
    const g4 = [decoyB, secret[0], secret[1]];
    [g1, g2, g3, g4].forEach((g) => clues.push({ guess: g, ...scoreGuess(g, secret) }));
  } else {
    const decoyA = digitPool[4];
    const decoyB = digitPool[5];
    const g1 = [secret[0], decoyA, decoyB, secret[3]];
    const g2 = [decoyA, secret[1], secret[2], decoyB];
    const g3 = [secret[2], secret[0], decoyB, secret[1]];
    const g4 = [decoyB, decoyA, secret[3], secret[2]];
    const g5 = [secret[3], secret[2], secret[1], secret[0]];
    [g1, g2, g3, g4, g5].forEach((g) => clues.push({ guess: g, ...scoreGuess(g, secret) }));
  }
  const secretStr = secret.join('');

  return {
    tag: 'Master Codebreaker',
    title: `Crack ${len}-Digit PIN #${levelNum}`,
    prompt: `Use the test-probe clues below to deduce the unique ${len}-digit Vault Code!`,
    hint: `Match the 🟢 Exact Spot and 🟡 Wrong Spot clues digit by digit → Code is ${secretStr}.`,
    winLine: `Master deduction! Cracked ${secretStr} from pure clue logic.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let code = '';

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:12px 14px; display:flex; gap:12px; align-items:stretch;">
          <div style="flex:1.15; display:flex; flex-direction:column; gap:6px; justify-content:center;">
            <div style="font-size:0.74rem; font-weight:900; color:#475569; text-align:center;">PROBE LOG (NO REPEATS)</div>
            ${clues
              .map(
                (cl) => `
              <div style="display:flex; align-items:center; justify-content:space-between; background:#ffffff; border:2.5px solid #1e293b; border-radius:12px; padding:6px 10px; box-shadow:0 2px 0 #1e293b;">
                <span style="font-weight:900; font-size:1rem; letter-spacing:4px; color:#0f172a;">${cl.guess.join('')}</span>
                <span style="font-size:0.74rem; font-weight:900; display:flex; gap:6px;">
                  <span style="background:#dcfce7; color:#166534; padding:2px 6px; border-radius:8px;">🟢 ${cl.bulls}</span>
                  <span style="background:#fef3c7; color:#92400e; padding:2px 6px; border-radius:8px;">🟡 ${cl.cows}</span>
                </span>
              </div>`
              )
              .join('')}
            <div style="font-size:0.68rem; font-weight:800; color:#64748b; text-align:center;">🟢 Right Spot • 🟡 Wrong Spot</div>
          </div>

          <div style="flex:0.95; background:#e2e8f0; border:3.5px solid #1e293b; border-radius:18px; padding:10px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 4px 0 #1e293b;">
            <div id="cb-disp" style="background:#0f172a; color:#38bdf8; border:2.5px solid #1e293b; border-radius:10px; padding:7px; text-align:center; font-weight:900; font-size:1.3rem; letter-spacing:5px;">${'-'.repeat(len)}</div>
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:5px; margin-top:6px;">
              ${[...digitPool.slice(0, 6)]
                .sort()
                .concat(['C', '✓'])
                .map(
                  (d) => `<button class="safe-key cb-key" data-k="${d}" style="padding:7px 2px; font-size:0.92rem; ${
                    d === '✓' ? 'grid-column:span 2; background:#4ade80;' : d === 'C' ? 'background:#fecaca;' : ''
                  }">${d}</button>`
                )
                .join('')}
            </div>
          </div>
        </div>
      `;

      const disp = stage.querySelector('#cb-disp');
      stage.querySelectorAll('.cb-key').forEach((btn) => {
        btn.onclick = () => {
          const k = btn.dataset.k;
          sound.playTap();
          if (k === 'C') code = '';
          else if (k === '✓') {
            if (code === secretStr) {
              win();
              return;
            }
            sound.playBuzz();
            toast('🔐 Check 🟢 Exact vs 🟡 Misplaced digits across every probe row!');
            code = '';
          } else if (code.length < len && !code.includes(k)) {
            code += k;
          }
          disp.textContent = code.padEnd(len, '-');
        };
      });
    }
  };
}

/** 30. 3x3 Magic Sum Matrix Deduction (Every row AND column must sum to Target!) */
export function makeMagicSumGrid(rng, chapterId, levelNum, tier = 3) {
  const offset = randInt(rng, 0, 5);
  const baseMagic = [
    [8, 1, 6],
    [3, 5, 7],
    [4, 9, 2]
  ];
  // Rotate/transpose randomly so layouts feel fresh
  const mirror = (levelNum + chapterId) % 2 === 1;
  const fullGrid = baseMagic.map((r) => (mirror ? [...r].reverse() : [...r]).map((v) => v + offset));
  const targetSum = 15 + offset * 3;
  const blankCount = tier <= 2 ? 3 : tier === 3 ? 4 : 5;
  const coords = shuffle(
    rng,
    [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => [r, c]))
  ).slice(0, blankCount);
  const blankSet = new Set(coords.map(([r, c]) => `${r}-${c}`));
  const bankTiles = shuffle(
    rng,
    coords.map(([r, c]) => fullGrid[r][c])
  );

  return {
    tag: 'Sum Matrix',
    title: `Target Sum ${targetSum} #${levelNum}`,
    prompt: `Place missing numbers so EVERY row and column adds up to exact ${targetSum}!`,
    hint: `Check incomplete rows/cols first: solve one line that has 2 numbers filled! (Missing tiles fit one exact arrangement.)`,
    winLine: `Balanced to perfection! Every row & column equals ${targetSum}.`,
    mount(ctx) {
      const { stage, sound, win } = ctx;
      const board = fullGrid.map((r, ri) => r.map((v, ci) => (blankSet.has(`${ri}-${ci}`) ? null : v)));
      let pool = [...bankTiles];
      let pickedTileIdx = null;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:12px 16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="badge">TARGET ROW &amp; COL SUM:</span>
            <span class="badge" style="background:#bae6fd;">${targetSum}</span>
          </div>
          <div id="ms-grid" style="display:grid; grid-template-columns:repeat(3,64px); gap:8px;"></div>
          <div id="ms-bank" style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;"></div>
        </div>
      `;

      const gridEl = stage.querySelector('#ms-grid');
      const bankEl = stage.querySelector('#ms-bank');

      const checkSolved = () => {
        for (let i = 0; i < 3; i++) {
          const rSum = board[i][0] + board[i][1] + board[i][2];
          const cSum = board[0][i] + board[1][i] + board[2][i];
          if (board[i].some((v) => v === null) || rSum !== targetSum || cSum !== targetSum) return false;
        }
        return true;
      };

      const render = () => {
        gridEl.innerHTML = '';
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const locked = !blankSet.has(`${r}-${c}`);
            const val = board[r][c];
            const rowReady = board[r].every((v) => v !== null) && board[r][0] + board[r][1] + board[r][2] === targetSum;
            const colReady =
              [0, 1, 2].every((rr) => board[rr][c] !== null) && board[0][c] + board[1][c] + board[2][c] === targetSum;
            const cell = document.createElement('button');
            cell.className = 'btn';
            cell.style.cssText = `height:58px; padding:0; font-size:1.25rem; font-weight:900; ${
              locked
                ? 'background:#e2e8f0; color:#0f172a; cursor:default;'
                : val !== null
                  ? `background:${rowReady || colReady ? '#bbf7d0' : '#fef08a'};`
                  : 'background:#ffffff; border-style:dashed;'
            }`;
            cell.textContent = val !== null ? String(val) : '?';
            if (!locked) {
              cell.onclick = () => {
                sound.playTap();
                if (val !== null) {
                  pool.push(val);
                  board[r][c] = null;
                  pickedTileIdx = null;
                } else if (pickedTileIdx !== null && pool[pickedTileIdx] !== undefined) {
                  board[r][c] = pool[pickedTileIdx];
                  pool.splice(pickedTileIdx, 1);
                  pickedTileIdx = null;
                } else if (pool.length === 1) {
                  board[r][c] = pool.pop();
                }
                render();
                if (checkSolved()) win();
              };
            }
            gridEl.appendChild(cell);
          }
        }

        bankEl.innerHTML = '';
        pool.forEach((v, idx) => {
          const b = document.createElement('button');
          b.className = `btn btn-sm ${pickedTileIdx === idx ? 'btn-blue' : 'btn-gold'}`;
          b.style.minWidth = '48px';
          b.textContent = String(v);
          b.onclick = () => {
            sound.playTap();
            pickedTileIdx = pickedTileIdx === idx ? null : idx;
            render();
          };
          bankEl.appendChild(b);
        });
      };

      render();
    }
  };
}

/** 31. Dual-Step Operator & Growth Rule Deduction (Find hidden rule from 3 examples!) */
export function makeNumberBridgeLogic(rng, chapterId, levelNum, tier = 2) {
  const rules = [
    {
      fn: (a, b) => a * b + a,
      explain: (a, b) => `(${a} × ${b}) + ${a}`,
      pairs: [
        [2, 3],
        [4, 5],
        [3, 7],
        [5, 6 + (levelNum % 3)]
      ]
    },
    {
      fn: (a, b) => (a + b) * 2 - a,
      explain: (a, b) => `(${a} + ${b}) × 2 − ${a}`,
      pairs: [
        [3, 4],
        [5, 2],
        [4, 6],
        [6, 3 + (levelNum % 4)]
      ]
    },
    {
      fn: (a, b) => a * a + b,
      explain: (a, b) => `${a}² + ${b}`,
      pairs: [
        [2, 5],
        [3, 4],
        [4, 2],
        [5, 3 + (tier % 3)]
      ]
    }
  ];
  const rule = rules[(levelNum + chapterId + tier) % rules.length];
  const examples = rule.pairs.slice(0, 3).map(([a, b]) => `${a} ★ ${b} = ${rule.fn(a, b)}`);
  const [qa, qb] = rule.pairs[3];
  const ans = rule.fn(qa, qb);
  const decoys = new Set([ans + 3, ans - 2, qa * qb, (qa + qb) * 2]);
  decoys.delete(ans);
  const opts = shuffle(rng, [ans, ...[...decoys].slice(0, 3)]);

  return {
    tag: 'Rule Deduction',
    title: `Crack the ★ Law #${levelNum}`,
    prompt: `Every line obeys one hidden mathematical rule for ★. Solve: ${qa} ★ ${qb} = ?`,
    hint: `Test two-step arithmetic: rule is ${rule.explain('A', 'B')} → ${qa} ★ ${qb} = ${ans}.`,
    winLine: `Genius pattern crack! ${rule.explain(qa, qb)} = ${ans}.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:14px 20px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="width:100%; max-width:340px; display:flex; flex-direction:column; gap:7px;">
            ${examples
              .map(
                (ex) => `<div style="background:#ffffff; border:3px solid #1e293b; border-radius:14px; padding:7px 14px; text-align:center; font-weight:900; font-size:1.05rem; box-shadow:0 3px 0 #1e293b;">${ex}</div>`
              )
              .join('')}
            <div style="background:#fef08a; border:3.5px solid #1e293b; border-radius:14px; padding:9px 14px; text-align:center; font-weight:900; font-size:1.18rem; box-shadow:0 4px 0 #1e293b;">
              ${qa} ★ ${qb} = ?
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; width:100%; max-width:360px;">
            ${opts
              .map((o) => `<button class="btn btn-blue rb-opt" data-v="${o}" style="height:54px; font-size:1.15rem;">${o}</button>`)
              .join('')}
          </div>
        </div>
      `;

      stage.querySelectorAll('.rb-opt').forEach((b) => {
        b.onclick = () => {
          if (Number(b.dataset.v) === ans) win();
          else {
            sound.playBuzz();
            toast('🧮 Check if all 3 examples above obey the formula you tested!');
          }
        };
      });
    }
  };
}

export const EXTRA_ARCHETYPES = [
  makeWordCipher,
  makeSlidePuzzle,
  makePipeConnect,
  makeLaserMirror,
  makeWireCut,
  makeOperatorTarget,
  makePairMatch,
  makeMiniMaze,
  makeLogicLiar,
  makeClockTwist,
  makeGearLock,
  makeScaleAlgebra,
  makeConcentricRings,
  makeReactionCatch,
  makeFlashlightSearch,
  makeDustScrub,
  makeLayerPeel,
  makeColorMixLab,
  makeMasterCodebreaker,
  makeMagicSumGrid,
  makeNumberBridgeLogic
];
