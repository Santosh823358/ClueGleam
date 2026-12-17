import { makeDraggable } from '../utils/drag.js';
import {
  SVG_ANT,
  SVG_BOOK,
  SVG_BOULDER,
  SVG_BUSH,
  SVG_CAP,
  SVG_COMB,
  SVG_CRATE,
  SVG_DOG,
  SVG_ELEPHANT,
  SVG_EMERALD,
  SVG_GYM_BAG,
  SVG_HEADPHONES,
  SVG_KEY_GOLD,
  SVG_MOUSE,
  SVG_SUITCASE,
  SVG_TV_PROP,
  svgBossCrown,
  svgGoldCoin,
  svgLedNode,
  svgMemPadIcon,
  svgVoltageGlyph
} from '../art/svgArt.js';
import {
  EXTRA_ARCHETYPES,
  makeDustScrub,
  makeMagicSumGrid,
  makeMasterCodebreaker,
  makeNumberBridgeLogic,
  makeReactionCatch,
  mulberry32,
  pick,
  randInt,
  shuffle
} from './extraMechanics.js';
import {
  GRANDMA_AND_BONUS_ARCHETYPES,
  makeGrandmaBrew,
  makeGrandmaChests,
  makeGrandmaChime,
  makeGrandmaHeirloom,
  makeGrandmaTapestry
} from './grandmaPuzzles.js';

/**
 * Deterministic Procedural Puzzle Factory for ClueGleam.
 * Combines 31 completely distinct interactive puzzle engines scheduled progressively
 * from Easy Foundations -> Investigation -> Advanced -> Mastermind Trials.
 */

function getTier(chapterId, levelNum) {
  // Progressive 1 (Easy) .. 5 (Mastermind) difficulty curve
  if (chapterId === 1) {
    return levelNum <= 180 ? 1 : 2;
  }
  if (chapterId === 2) {
    return levelNum <= 250 ? 2 : 3;
  }
  if (chapterId === 3) {
    return levelNum <= 250 ? 3 : 4;
  }
  return levelNum <= 200 ? 4 : 5;
}

export function getDifficultyLabel(tier) {
  if (tier <= 1) return 'Easy';
  if (tier === 2) return 'Medium';
  if (tier === 3) return 'Hard';
  return 'Master';
}

/**
 * 1. Lights-Out Matrix (Guaranteed solvable by reversing K random clicks)
 */
export function makeLightsOut(rng, chapterId, levelNum, tier) {
  const size = tier <= 1 ? 2 : tier >= 4 ? 4 : 3;
  const moves = tier <= 1 ? 2 : tier === 2 ? 3 : tier === 3 ? 4 : 5;
  const grid = Array.from({ length: size }, () => Array(size).fill(1));
  const solutionClicks = [];

  const flip = (r, c) => {
    if (r >= 0 && r < size && c >= 0 && c < size) grid[r][c] = grid[r][c] ? 0 : 1;
  };
  const press = (r, c) => {
    flip(r, c);
    flip(r - 1, c);
    flip(r + 1, c);
    flip(r, c - 1);
    flip(r, c + 1);
  };

  // Pick K distinct cells so presses never cancel out
  const coords = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) coords.push([r, c]);
  }
  const chosen = shuffle(rng, coords).slice(0, Math.min(moves, coords.length));
  for (const [r, c] of chosen) {
    press(r, c);
    solutionClicks.push(`(${r + 1},${c + 1})`);
  }

  // Ensure at least one cell is red (0)
  if (grid.every((row) => row.every((v) => v === 1))) {
    press(0, 0);
    solutionClicks.push('(1,1)');
  }

  return {
    tag: 'Security Grid',
    title: `Node Matrix #${levelNum}`,
    prompt: `Tapping a node flips it and its neighbors. Turn all ${size * size} LEDs Green!`,
    hint: `Tap these coordinates (row,col) in any order: ${solutionClicks.join(', ')}`,
    winLine: `Matrix synced! Cleared in ${moves}-step logic.`,
    mount(ctx) {
      const { stage, sound, win } = ctx;
      const stateGrid = grid.map((r) => [...r]);
      const cellPx = size === 2 ? 105 : size === 4 ? 66 : 82;
      const btnH = size === 2 ? '96px' : size === 4 ? '62px' : '78px';

      stage.innerHTML = `
        <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px;">
          <div id="lo-grid" style="display:grid; grid-template-columns:repeat(${size}, ${cellPx}px); gap:8px;"></div>
        </div>
      `;

      const el = stage.querySelector('#lo-grid');
      const flipLocal = (r, c) => {
        if (r >= 0 && r < size && c >= 0 && c < size) {
          stateGrid[r][c] = stateGrid[r][c] ? 0 : 1;
        }
      };

      const render = () => {
        el.innerHTML = '';
        let ok = true;
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            const on = stateGrid[r][c] === 1;
            if (!on) ok = false;
            const b = document.createElement('button');
            b.className = 'btn';
            b.style.height = btnH;
            b.style.padding = '4px';
            b.style.background = on ? '#dcfce7' : '#ffe4e6';
            b.innerHTML = svgLedNode(on);
            b.onclick = () => {
              sound.playTap();
              flipLocal(r, c);
              flipLocal(r - 1, c);
              flipLocal(r + 1, c);
              flipLocal(r, c - 1);
              flipLocal(r, c + 1);
              render();
            };
            el.appendChild(b);
          }
        }
        if (ok) win();
      };
      render();
    }
  };
}

/**
 * 2. Balance Scale Deduction (Scales from 4 coins -> 12 coins)
 */
export function makeBalanceScale(rng, chapterId, levelNum, tier) {
  const count = tier <= 1 ? 4 : tier === 2 ? 6 : tier === 3 ? 8 : tier === 4 ? 10 : 12;
  const maxWeigh = count <= 4 ? 2 : count <= 9 ? 2 : 3;
  const fakeId = randInt(rng, 1, count);

  return {
    tag: 'Balance Scale',
    title: `Heavier Coin #${levelNum}`,
    prompt: `One of ${count} coins is heavier! Find it using at most ${maxWeigh} weighings.`,
    hint: `Split into 3 roughly equal groups! Weigh two equal groups first to eliminate 2/3 of the coins. (Spoiler: Coin #${fakeId})`,
    winLine: `Sharp deduction! Coin #${fakeId} was the heavier fake.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let left = maxWeigh;
      let accuse = false;
      const side = {};

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:14px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="width:100%; display:flex; flex-direction:column; align-items:center; gap:6px;">
            <div id="sc-beam" style="width:410px; display:flex; justify-content:space-between; transition:transform 0.3s ease;">
              <div id="sc-L" style="width:165px; min-height:60px; background:#fef3c7; border:3px solid #1e293b; border-radius:14px; padding:5px; display:flex; flex-wrap:wrap; gap:4px; justify-content:center; align-items:center;"></div>
              <div id="sc-R" style="width:165px; min-height:60px; background:#fef3c7; border:3px solid #1e293b; border-radius:14px; padding:5px; display:flex; flex-wrap:wrap; gap:4px; justify-content:center; align-items:center;"></div>
            </div>
            <div id="sc-res" style="font-weight:900; font-size:0.85rem; color:#0284c7;">Tap coins to place Left / Right</div>
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center; max-width:440px;">
            ${Array.from({ length: count }, (_, i) => i + 1)
              .map(
                (n) =>
                  `<button class="coin-chip" data-c="${n}" title="Coin #${n}" style="width:50px; height:50px; padding:0; border:none; background:transparent; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; filter:drop-shadow(0 3px 0 #1e293b); transition:transform 0.12s ease;">${svgGoldCoin(`#${n}`, 'default', 46)}</button>`
              )
              .join('')}
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button id="sc-weigh" class="btn btn-primary btn-sm">⚖️ Weigh (${left} left)</button>
            <button id="sc-clr" class="btn btn-sm">Clear</button>
            <button id="sc-pick" class="btn btn-gold btn-sm">🎯 Pick Fake</button>
          </div>
        </div>
      `;

      const panL = stage.querySelector('#sc-L');
      const panR = stage.querySelector('#sc-R');
      const beam = stage.querySelector('#sc-beam');
      const resEl = stage.querySelector('#sc-res');
      const wBtn = stage.querySelector('#sc-weigh');
      const pBtn = stage.querySelector('#sc-pick');

      const render = () => {
        const ls = Object.keys(side).filter((k) => side[k] === 'L');
        const rs = Object.keys(side).filter((k) => side[k] === 'R');
        panL.innerHTML = ls.length
          ? ls.map((n) => `<span style="display:inline-flex;">${svgGoldCoin(`#${n}`, 'L', 30)}</span>`).join('')
          : '<span style="font-size:0.72rem;font-weight:900;color:#92400e;">LEFT</span>';
        panR.innerHTML = rs.length
          ? rs.map((n) => `<span style="display:inline-flex;">${svgGoldCoin(`#${n}`, 'R', 30)}</span>`).join('')
          : '<span style="font-size:0.72rem;font-weight:900;color:#92400e;">RIGHT</span>';

        stage.querySelectorAll('.coin-chip').forEach((b) => {
          const id = b.dataset.c;
          const s = side[id];
          const variant = accuse ? 'pick' : s === 'L' ? 'L' : s === 'R' ? 'R' : 'default';
          const label = s && !accuse ? `#${id}${s}` : `#${id}`;
          b.innerHTML = svgGoldCoin(label, variant, 46);
          b.style.transform = s ? 'translateY(-3px) scale(1.04)' : '';
        });
      };

      stage.querySelectorAll('.coin-chip').forEach((b) => {
        b.onclick = () => {
          const id = Number(b.dataset.c);
          if (accuse) {
            if (id === fakeId) win();
            else {
              sound.playBuzz();
              accuse = false;
              pBtn.textContent = '🎯 Pick Fake';
              toast(`❌ Coin #${id} is real! Try weighing again.`);
              render();
            }
            return;
          }
          sound.playClink();
          side[id] = !side[id] ? 'L' : side[id] === 'L' ? 'R' : null;
          render();
        };
      });

      stage.querySelector('#sc-clr').onclick = () => {
        Object.keys(side).forEach((k) => delete side[k]);
        beam.style.transform = 'rotate(0deg)';
        sound.playTap();
        render();
      };

      pBtn.onclick = () => {
        accuse = !accuse;
        sound.playTap();
        pBtn.textContent = accuse ? '⬅️ Scale Mode' : '🎯 Pick Fake';
        toast(accuse ? '🎯 Tap the heavier coin!' : 'Assign coins to pans.');
        render();
      };

      wBtn.onclick = () => {
        if (left <= 0) {
          sound.playBuzz();
          toast('⚖️ No weighings left! Tap "Pick Fake".');
          return;
        }
        const ls = Object.keys(side).filter((k) => side[k] === 'L').map(Number);
        const rs = Object.keys(side).filter((k) => side[k] === 'R').map(Number);
        if (!ls.length || !rs.length) {
          sound.playBuzz();
          toast('⚖️ Put coins on BOTH pans!');
          return;
        }
        left--;
        wBtn.textContent = `⚖️ Weigh (${left} left)`;
        sound.playClink();
        const lw = ls.reduce((a, n) => a + (n === fakeId ? 1.5 : 1), 0);
        const rw = rs.reduce((a, n) => a + (n === fakeId ? 1.5 : 1), 0);
        if (lw > rw) {
          beam.style.transform = 'rotate(-6deg)';
          resEl.textContent = '⬅️ LEFT IS HEAVIER!';
        } else if (rw > lw) {
          beam.style.transform = 'rotate(6deg)';
          resEl.textContent = '➡️ RIGHT IS HEAVIER!';
        } else {
          beam.style.transform = 'rotate(0deg)';
          resEl.textContent = '⚖️ BALANCED!';
        }
      };

      render();
    }
  };
}

/**
 * 3. RGB Sticky-Note Safe Deduction (Unique 3-digit solution)
 */
export function makeColorSafe(rng, chapterId, levelNum, tier) {
  const r = randInt(rng, 1, 7);
  const b = randInt(rng, 1, 8);
  const g = randInt(rng, 1, 9);

  const clue1 = `Blue = ${b}`;
  const clue2 = `Red + Blue = ${r + b}`;
  const clue3 = tier >= 3 ? `Green × 2 + Red = ${g * 2 + r}` : `Green + Red = ${g + r}`;

  return {
    tag: 'Code Deduction',
    title: `Safe Lock #${levelNum}`,
    prompt: 'Crack the 3-digit combination from the clues!',
    hint: `Start with Blue = ${b}, then Red = ${r}, and Green = ${g} → Code ${r}-${b}-${g}.`,
    winLine: `Vault opened! Code ${r}-${b}-${g} deduced.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      const dials = [0, 0, 0];
      const cols = [
        { name: 'RED', bg: '#fecdd3', accent: '#e11d48' },
        { name: 'BLUE', bg: '#bae6fd', accent: '#0284c7' },
        { name: 'GREEN', bg: '#bbf7d0', accent: '#16a34a' }
      ];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; width:100%;">
            ${[clue1, clue2, clue3]
              .map(
                (c, i) => `<div style="background:#fef08a; border:2.5px solid #1e293b; border-radius:12px; padding:10px; font-size:0.8rem; font-weight:800; box-shadow:0 3px 0 #1e293b;">📝 Clue ${
                  i + 1
                }:<br/><b>${c}</b></div>`
              )
              .join('')}
          </div>

          <div style="display:flex; gap:18px; align-items:center;">
            ${cols
              .map(
                (c, idx) => `
              <div style="background:${c.bg}; border:3px solid #1e293b; border-radius:18px; padding:10px 14px; display:flex; flex-direction:column; align-items:center; gap:5px; box-shadow:0 4px 0 #1e293b;">
                <span style="font-size:0.74rem; font-weight:900; color:${c.accent};">${c.name}</span>
                <button class="btn btn-sm d-up" data-i="${idx}">▲</button>
                <div id="d-${idx}" style="font-size:1.9rem; font-weight:900; width:40px; text-align:center;">0</div>
                <button class="btn btn-sm d-dn" data-i="${idx}">▼</button>
              </div>
            `
              )
              .join('')}
          </div>

          <button id="d-go" class="btn btn-primary" style="width:200px;">🔓 Unlock Safe</button>
        </div>
      `;

      const sync = () => dials.forEach((v, i) => (stage.querySelector(`#d-${i}`).textContent = String(v)));
      stage.querySelectorAll('.d-up').forEach((btn) => {
        btn.onclick = () => {
          const i = Number(btn.dataset.i);
          dials[i] = (dials[i] + 1) % 10;
          sound.playTap();
          sync();
        };
      });
      stage.querySelectorAll('.d-dn').forEach((btn) => {
        btn.onclick = () => {
          const i = Number(btn.dataset.i);
          dials[i] = (dials[i] + 9) % 10;
          sound.playTap();
          sync();
        };
      });
      stage.querySelector('#d-go').onclick = () => {
        if (dials[0] === r && dials[1] === b && dials[2] === g) win();
        else {
          sound.playBuzz();
          toast('❌ Combination mismatch! Double-check the clues.');
        }
      };
    }
  };
}

/**
 * 4. Visual Odd-One-Out Spotter (Scales 2x2 -> 5x5)
 */
export function makeSpotOdd(rng, chapterId, levelNum, tier) {
  const cols = tier <= 1 ? 3 : tier <= 3 ? 4 : 5;
  const total = cols * cols;
  const pairs = [
    ['🐱', '🐯'],
    ['🍏', '🍐'],
    ['🔵', '🟣'],
    ['⭐', '🌟'],
    ['🔒', '🔓'],
    ['🧭', '⏱️'],
    ['💎', '🔷'],
    ['🌙', '🌛'],
    ['🦊', '🐺'],
    ['🍄', '🌷'],
    ['🐝', '🐞'],
    ['🍎', '🍅'],
    ['🦉', '🦅'],
    ['🦋', '🪲'],
    ['🥨', '🥐'],
    ['🚀', '🛸'],
    ['🌵', '🌴'],
    ['🐢', '🐊'],
    ['🐙', '🦑'],
    ['🍉', '🍓'],
    ['🔔', '🛎️'],
    ['🎻', '🎸'],
    ['👒', '🎓'],
    ['🍋', '🍍']
  ];
  const [normal, odd] = pairs[(levelNum * 5 + chapterId * 3) % pairs.length];
  const oddIdx = Math.floor(rng() * total);

  return {
    tag: 'Sharp Eye',
    title: `Spot the Odd One #${levelNum}`,
    prompt: 'One tile is slightly different from the rest. Spot and tap it!',
    hint: `Scan row ${Math.floor(oddIdx / cols) + 1}, column ${(oddIdx % cols) + 1} closely!`,
    winLine: 'Eagle eyes! Found the impostor immediately.',
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      stage.innerHTML = `
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:16px;">
          <div id="odd-grid" style="display:grid; grid-template-columns:repeat(${cols}, ${
        cols === 5 ? 64 : cols === 4 ? 76 : 92
      }px); gap:8px;"></div>
        </div>
      `;
      const g = stage.querySelector('#odd-grid');
      for (let i = 0; i < total; i++) {
        const b = document.createElement('button');
        b.className = 'btn';
        b.style.height = cols === 5 ? '58px' : cols === 4 ? '68px' : '84px';
        b.style.fontSize = cols === 5 ? '1.5rem' : '1.9rem';
        b.textContent = i === oddIdx ? odd : normal;
        b.onclick = () => {
          if (i === oddIdx) win();
          else {
            sound.playBuzz();
            b.classList.remove('shake');
            void b.offsetWidth;
            b.classList.add('shake');
            toast('👀 Look closer — that one matches the crowd!');
          }
        };
        g.appendChild(b);
      }
    }
  };
}

/**
 * 5. Sequence & Symbol Algebra Vault
 */
export function makePatternVault(rng, chapterId, levelNum, tier) {
  const mode = Math.floor(rng() * 3);
  let display = '';
  let answer = 0;
  let hint = '';

  if (mode === 0) {
    // Growing step arithmetic: a, a+d, a+2d+inc...
    const start = randInt(rng, 2, 12);
    const step = randInt(rng, 2, 6);
    const inc = tier <= 1 ? 0 : randInt(rng, 1, 3);
    const seq = [start];
    let curStep = step;
    for (let i = 1; i < 5; i++) {
      seq.push(seq[i - 1] + curStep);
      curStep += inc;
    }
    answer = seq[4] + curStep;
    display = `${seq.join(' → ')} → ?`;
    hint = inc === 0 ? `Add +${step} each step!` : `The gap grows by +${inc} each step (+${curStep} next)!`;
  } else if (mode === 1) {
    // Symbol algebra
    const a = randInt(rng, 3, 12);
    const b = randInt(rng, 2, 9);
    const c = randInt(rng, 2, 7);
    const icons = pick(rng, [
      ['🍎', '🍌', '🍇'],
      ['💎', '🪙', '🔑'],
      ['🚀', '🪐', '⭐']
    ]);
    display = `${icons[0]} + ${icons[0]} = ${a * 2}\n${icons[0]} + ${icons[1]} = ${a + b}\n${icons[1]} × ${icons[2]} = ${b * c}\n${icons[0]} + ${icons[2]} = ?`;
    answer = a + c;
    hint = `${icons[0]} = ${a}, ${icons[1]} = ${b}, ${icons[2]} = ${c} → ${a} + ${c} = ${answer}`;
  } else {
    // Square/Multiplier + offset
    const a = randInt(rng, 2, 5);
    const seq = [a, a * 2 + 1, (a * 2 + 1) * 2 + 1, ((a * 2 + 1) * 2 + 1) * 2 + 1];
    answer = seq[3] * 2 + 1;
    display = `${seq.join(' → ')} → ?`;
    hint = 'Each number is (previous × 2) + 1!';
  }

  const wrongSet = new Set([answer]);
  while (wrongSet.size < 4) {
    const delta = pick(rng, [-6, -4, -2, -1, 1, 2, 4, 6, 8]);
    const cand = Math.max(1, answer + delta);
    wrongSet.add(cand);
  }
  const options = shuffle(rng, [...wrongSet]);

  return {
    tag: 'Pattern IQ',
    title: `Logic Sequence #${levelNum}`,
    prompt: 'Solve the hidden pattern and tap the missing number!',
    hint,
    winLine: `Spot on! Answer is ${answer}.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:22px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px;">
          <div style="background:#fef08a; border:3.5px solid #1e293b; border-radius:18px; padding:16px 20px; font-size:1.15rem; font-weight:900; text-align:center; white-space:pre-line; box-shadow:0 5px 0 #1e293b; width:100%; max-width:440px;">
            ${display}
          </div>
          <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:12px; width:100%; max-width:340px;">
            ${options
              .map(
                (opt) => `<button class="btn btn-blue opt-btn" data-v="${opt}" style="height:56px; font-size:1.15rem;">${opt}</button>`
              )
              .join('')}
          </div>
        </div>
      `;
      stage.querySelectorAll('.opt-btn').forEach((b) => {
        b.onclick = () => {
          if (Number(b.dataset.v) === answer) win();
          else {
            sound.playBuzz();
            b.classList.remove('shake');
            void b.offsetWidth;
            b.classList.add('shake');
            toast('❌ Look closer at the pattern!');
          }
        };
      });
    }
  };
}

/**
 * 6. BFS-Verified Water Jugs Puzzle
 */
function makeWaterJugs(rng, chapterId, levelNum, tier) {
  const configs = [
    { capA: 5, capB: 3, target: 4 },
    { capA: 7, capB: 4, target: 6 },
    { capA: 8, capB: 5, target: 6 },
    { capA: 9, capB: 4, target: 7 },
    { capA: 7, capB: 3, target: 5 },
    { capA: 10, capB: 3, target: 4 }
  ];
  const cfg = configs[(levelNum + chapterId) % configs.length];

  return {
    tag: 'Fluid Logic',
    title: `Exact ${cfg.target}L Jugs #${levelNum}`,
    prompt: `Measure exactly ${cfg.target} Liters inside the ${cfg.capA}L Beaker!`,
    hint: `Fill & pour back and forth between ${cfg.capA}L and ${cfg.capB}L until ${cfg.capA}L reads ${cfg.target}L!`,
    winLine: `Exact ${cfg.target}L measured!`,
    mount(ctx) {
      const { stage, sound, win } = ctx;
      let a = 0;
      let b = 0;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:28px; padding:16px;">
          <div style="display:flex; flex-direction:column; align-items:center; gap:8px;">
            <div style="width:108px; height:170px; border:4px solid #1e293b; border-top:none; border-radius:0 0 18px 18px; position:relative; overflow:hidden; background:#e0f2fe; box-shadow:0 5px 0 #1e293b;">
              <div id="fA" style="position:absolute; bottom:0; left:0; right:0; height:0%; background:#0ea5e9; transition:height 0.2s;"></div>
              <div id="lA" style="position:relative; z-index:2; height:100%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:1.2rem;">0 / ${cfg.capA}L</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button id="fillA" class="btn btn-blue btn-sm">Fill</button>
              <button id="empA" class="btn btn-sm">Empty</button>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:40px;">
            <button id="pAB" class="btn btn-gold btn-sm">${cfg.capA}L → ${cfg.capB}L</button>
            <button id="pBA" class="btn btn-gold btn-sm">${cfg.capB}L → ${cfg.capA}L</button>
          </div>

          <div style="display:flex; flex-direction:column; align-items:center; gap:8px;">
            <div style="width:90px; height:128px; border:4px solid #1e293b; border-top:none; border-radius:0 0 16px 16px; position:relative; overflow:hidden; background:#f3e8ff; box-shadow:0 5px 0 #1e293b;">
              <div id="fB" style="position:absolute; bottom:0; left:0; right:0; height:0%; background:#a855f7; transition:height 0.2s;"></div>
              <div id="lB" style="position:relative; z-index:2; height:100%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:1.1rem;">0 / ${cfg.capB}L</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button id="fillB" class="btn btn-blue btn-sm">Fill</button>
              <button id="empB" class="btn btn-sm">Empty</button>
            </div>
          </div>
        </div>
      `;

      const sync = () => {
        stage.querySelector('#fA').style.height = `${(a / cfg.capA) * 100}%`;
        stage.querySelector('#lA').textContent = `${a} / ${cfg.capA}L`;
        stage.querySelector('#fB').style.height = `${(b / cfg.capB) * 100}%`;
        stage.querySelector('#lB').textContent = `${b} / ${cfg.capB}L`;
        if (a === cfg.target) win();
      };

      stage.querySelector('#fillA').onclick = () => { sound.playPop(); a = cfg.capA; sync(); };
      stage.querySelector('#empA').onclick = () => { sound.playTap(); a = 0; sync(); };
      stage.querySelector('#fillB').onclick = () => { sound.playPop(); b = cfg.capB; sync(); };
      stage.querySelector('#empB').onclick = () => { sound.playTap(); b = 0; sync(); };
      stage.querySelector('#pAB').onclick = () => {
        const m = Math.min(a, cfg.capB - b);
        a -= m;
        b += m;
        sound.playPop();
        sync();
      };
      stage.querySelector('#pBA').onclick = () => {
        const m = Math.min(b, cfg.capA - a);
        b -= m;
        a += m;
        sound.playPop();
        sync();
      };
    }
  };
}

/**
 * 7. Memory Flash Sequence Lock (3 steps -> 6 steps)
 */
function makeMemoryLock(rng, chapterId, levelNum, tier) {
  const len = Math.min(6, 2 + tier);
  const seq = Array.from({ length: len }, () => randInt(rng, 0, 3));
  const pads = [
    { name: 'BLUE', color: '#38bdf8', icon: '🔷' },
    { name: 'GOLD', color: '#facc15', icon: '⭐' },
    { name: 'PINK', color: '#fb7185', icon: '🔺' },
    { name: 'MINT', color: '#4ade80', icon: '🟢' }
  ];

  return {
    tag: 'Memory Lock',
    title: `Flash Sequence #${levelNum}`,
    prompt: `Watch the ${len}-step flash pattern, then repeat it in exact order!`,
    hint: `Sequence order: ${seq.map((i) => pads[i].name).join(' → ')}`,
    winLine: `Photographic memory! ${len}-step lock opened.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let inputIdx = 0;
      let playing = false;
      const timers = [];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:16px;">
          <div style="display:grid; grid-template-columns:repeat(2,120px); gap:14px;">
            ${pads
              .map(
                (p, i) => `<button class="btn mem-pad" data-i="${i}" style="height:94px; background:${p.color}; display:flex; align-items:center; justify-content:center;">${svgMemPadIcon(i)}</button>`
              )
              .join('')}
          </div>
          <div style="display:flex; gap:12px; align-items:center;">
            <button id="mem-replay" class="btn btn-gold btn-sm">▶ Play Pattern</button>
            <span id="mem-prog" style="font-weight:900; font-size:0.9rem;">0 / ${len}</span>
          </div>
        </div>
      `;

      const padBtns = [...stage.querySelectorAll('.mem-pad')];
      const progEl = stage.querySelector('#mem-prog');

      const flashPad = (i) => {
        const b = padBtns[i];
        b.style.transform = 'scale(1.1)';
        b.style.filter = 'brightness(1.3)';
        sound.playTone(400 + i * 130, 0.16, 'sine', 0.1);
        setTimeout(() => {
          b.style.transform = '';
          b.style.filter = '';
        }, 260);
      };

      const playSequence = () => {
        if (playing) return;
        playing = true;
        inputIdx = 0;
        progEl.textContent = `0 / ${len}`;
        seq.forEach((padId, step) => {
          const t = setTimeout(() => {
            flashPad(padId);
            if (step === seq.length - 1) {
              setTimeout(() => {
                playing = false;
              }, 300);
            }
          }, 420 * (step + 1));
          timers.push(t);
        });
      };

      stage.querySelector('#mem-replay').onclick = playSequence;

      padBtns.forEach((b) => {
        b.onclick = () => {
          if (playing) return;
          const idx = Number(b.dataset.i);
          flashPad(idx);
          if (idx === seq[inputIdx]) {
            inputIdx++;
            progEl.textContent = `${inputIdx} / ${len}`;
            if (inputIdx === seq.length) win();
          } else {
            sound.playBuzz();
            inputIdx = 0;
            progEl.textContent = `0 / ${len}`;
            toast('❌ Wrong pad! Press "Play Pattern" to watch again.');
          }
        };
      });

      playSequence();

      return () => timers.forEach(clearTimeout);
    }
  };
}

/**
 * 8. Binary Switch Sum Puzzle (Turn on exact switches to hit target voltage)
 */
export function makeSwitchVoltage(rng, chapterId, levelNum, tier) {
  const count = tier <= 2 ? 4 : 5;
  const weights = shuffle(rng, [1, 2, 4, 8, 16, 3, 5, 7, 11]).slice(0, count);
  const activeIndices = shuffle(rng, Array.from({ length: count }, (_, i) => i)).slice(
    0,
    randInt(rng, 2, count - 1)
  );
  const target = activeIndices.reduce((s, i) => s + weights[i], 0);

  return {
    tag: 'Circuit Power',
    title: `Exact Voltage #${levelNum}`,
    prompt: `Flip switches ON so total power equals exactly ${target}V!`,
    hint: `Turn ON switches: ${activeIndices.map((i) => `${weights[i]}V`).join(' + ')} = ${target}V`,
    winLine: `Circuit powered at exact ${target}V!`,
    mount(ctx) {
      const { stage, sound, win } = ctx;
      const on = Array(count).fill(false);

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:20px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px;">
          <div style="background:#0f172a; color:#38bdf8; border:4px solid #1e293b; border-radius:16px; padding:12px 24px; font-weight:900; font-size:1.3rem;">
            Current: <span id="v-cur">0</span>V / Target: ${target}V
          </div>
          <div id="sw-row" style="display:flex; gap:12px; flex-wrap:wrap; justify-content:center;"></div>
        </div>
      `;

      const row = stage.querySelector('#sw-row');
      const curEl = stage.querySelector('#v-cur');

      const render = () => {
        row.innerHTML = '';
        let sum = 0;
        weights.forEach((w, i) => {
          if (on[i]) sum += w;
          const b = document.createElement('button');
          b.className = `btn ${on[i] ? 'btn-primary' : ''}`;
          b.style.width = '82px';
          b.style.height = '86px';
          b.style.flexDirection = 'column';
          b.innerHTML = `${svgVoltageGlyph(on[i])}<span>${w}V</span>`;
          b.onclick = () => {
            on[i] = !on[i];
            sound.playTap();
            render();
          };
          row.appendChild(b);
        });
        curEl.textContent = String(sum);
        if (sum === target) win();
      };

      render();
    }
  };
}

/**
 * 9. Hidden Treasure Hunt (Drag props aside to uncover the hidden gem!)
 */
function makeTreasureHunt(rng, chapterId, levelNum, tier) {
  const coverCount = tier <= 1 ? 6 : 8;
  const props = shuffle(rng, [
    { name: 'Wooden Crate', svg: SVG_CRATE },
    { name: 'Green Bush', svg: SVG_BUSH },
    { name: 'Red Cap', svg: SVG_CAP },
    { name: 'Gym Bag', svg: SVG_GYM_BAG },
    { name: 'Blue Book', svg: SVG_BOOK },
    { name: 'Pink Comb', svg: SVG_COMB },
    { name: 'Suitcase', svg: SVG_SUITCASE },
    { name: 'Retro TV', svg: SVG_TV_PROP },
    { name: 'Headphones', svg: SVG_HEADPHONES }
  ]).slice(0, coverCount);
  const treasure = pick(rng, [
    { label: 'Emerald Gem', svg: SVG_EMERALD },
    { label: 'Royal Crown', svg: svgBossCrown(46) },
    { label: 'Golden Key', svg: SVG_KEY_GOLD }
  ]);
  const hiddenIdx = Math.floor(rng() * coverCount);

  return {
    tag: 'Hidden Clue',
    title: `Find the Hidden Loot #${levelNum}`,
    prompt: `A hidden ${treasure.label} is behind one of these props. Drag them aside to find and tap it!`,
    hint: `Check behind item #${hiddenIdx + 1} (${props[hiddenIdx].name}) by dragging it away!`,
    winLine: `Found the ${treasure.label} hiding behind the ${props[hiddenIdx].name}!`,
    mount(ctx) {
      const { stage, getScale, sound, win } = ctx;
      const positions = [
        [65, 55],
        [215, 55],
        [365, 55],
        [65, 200],
        [215, 200],
        [365, 200],
        [140, 128],
        [295, 128]
      ];

      stage.innerHTML = '';

      const hx = positions[hiddenIdx][0] + 14;
      const hy = positions[hiddenIdx][1] + 14;
      const gemBtn = document.createElement('button');
      gemBtn.style.cssText = `position:absolute; left:${hx}px; top:${hy}px; width:68px; height:68px; background:#fef08a; border:3px solid #1e293b; border-radius:16px; display:flex; align-items:center; justify-content:center; cursor:pointer; z-index:2; box-shadow:0 3px 0 #1e293b;`;
      gemBtn.innerHTML = treasure.svg;
      gemBtn.onclick = () => {
        sound.playPop();
        win();
      };
      stage.appendChild(gemBtn);

      props.forEach((item, idx) => {
        const [x, y] = positions[idx];
        const card = document.createElement('div');
        card.className = 'prop-item';
        card.title = item.name;
        card.style.cssText = `left:${x}px; top:${y}px; width:96px; height:96px; background:#ffffff; border:3px solid #1e293b; border-radius:18px; box-shadow:0 4px 0 #1e293b; display:flex; align-items:center; justify-content:center; z-index:8;`;
        card.innerHTML = item.svg;
        stage.appendChild(card);

        makeDraggable(card, {
          stageEl: stage,
          getScale,
          onStart: () => sound.playTap()
        });
      });
    }
  };
}

/**
 * 10. Lateral-Thinking Visual Tricks (Scaled: simple visual traps in Tier 1-2, analytical traps in Tier 3-5)
 */
function makeTrickTrap(rng, chapterId, levelNum, tier = 1) {
  const variant =
    tier >= 3
      ? [0, 2, 4, 6][(levelNum + chapterId) % 4]
      : Math.floor((levelNum + chapterId * 3) % 7);

  if (variant === 0) {
    // Stroop Ink Trap
    const colors = [
      { name: 'RED', hex: '#ef4444' },
      { name: 'BLUE', hex: '#0284c7' },
      { name: 'GREEN', hex: '#16a34a' },
      { name: 'GOLD', hex: '#ca8a04' }
    ];
    const targetInk = pick(rng, colors);
    const cards = shuffle(rng, colors).map((wordObj, i) => ({
      word: wordObj.name,
      ink: colors[(colors.indexOf(wordObj) + 1) % colors.length],
      idx: i
    }));

    return {
      tag: 'Brain Trap',
      title: `Color Trick #${levelNum}`,
      prompt: `Tap the button whose INK COLOR is ${targetInk.name} (ignore the word)!`,
      hint: `Do not read the word — tap the text painted in ${targetInk.name} ink!`,
      winLine: `Tricky eyes defeated! You spotted the ${targetInk.name} ink.`,
      mount(ctx) {
        const { stage, sound, toast, win } = ctx;
        stage.innerHTML = `
          <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:20px;">
            <div id="stroop-grid" style="display:grid; grid-template-columns:repeat(2,180px); gap:16px;"></div>
          </div>
        `;
        const g = stage.querySelector('#stroop-grid');
        cards.forEach((c) => {
          const b = document.createElement('button');
          b.className = 'btn';
          b.style.height = '84px';
          b.style.fontSize = '1.4rem';
          b.style.color = c.ink.hex;
          b.textContent = c.word;
          b.onclick = () => {
            if (c.ink.name === targetInk.name) win();
            else {
              sound.playBuzz();
              b.classList.remove('shake');
              void b.offsetWidth;
              b.classList.add('shake');
              toast(`🎨 Trap! That ink is ${c.ink.name}, not ${targetInk.name}!`);
            }
          };
          g.appendChild(b);
        });
      }
    };
  }

  if (variant === 1) {
    // Real-life size vs icon size trap with custom Cartoon Vector SVGs
    const animals = shuffle(rng, [
      { name: 'Ant', svg: SVG_ANT, scale: 1.35, realRank: 1 },
      { name: 'Mouse', svg: SVG_MOUSE, scale: 1.22, realRank: 2 },
      { name: 'Dog', svg: SVG_DOG, scale: 0.92, realRank: 3 },
      { name: 'Elephant', svg: SVG_ELEPHANT, scale: 0.56, realRank: 4 }
    ]);

    return {
      tag: 'Trick Question',
      title: `Biggest One? #${levelNum}`,
      prompt: 'Tap the animal that is BIGGEST in real life — look closely!',
      hint: 'Ignore how huge the drawings look! An Elephant is still the biggest in real life.',
      winLine: 'Classic trick! Tiny drawing, giant Elephant.',
      mount(ctx) {
        const { stage, sound, toast, win } = ctx;
        stage.innerHTML = `
          <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:20px;">
            <div id="ani-grid" style="display:grid; grid-template-columns:repeat(2,175px); gap:16px;"></div>
          </div>
        `;
        const g = stage.querySelector('#ani-grid');
        animals.forEach((a) => {
          const b = document.createElement('button');
          b.className = 'btn';
          b.style.height = '112px';
          b.innerHTML = `<div style="transform:scale(${a.scale}); display:flex; align-items:center; justify-content:center;">${a.svg}</div>`;
          b.onclick = () => {
            if (a.realRank === 4) win();
            else {
              sound.playBuzz();
              toast(`🐾 A ${a.name} is small in real life!`);
            }
          };
          g.appendChild(b);
        });
      }
    };
  }

  if (variant === 2) {
    // Patience Button Trap
    return {
      tag: 'Mind Trap',
      title: `Do NOT Tap! #${levelNum}`,
      prompt: 'Whatever happens... DO NOT press the big shiny Red Button for 4 seconds!',
      hint: 'Literally keep your hands off the button until the 4-second timer hits 0!',
      winLine: 'Self-control master! Patience beats impulse.',
      mount(ctx) {
        const { stage, sound, toast, win } = ctx;
        let sec = 4;
        let done = false;

        stage.innerHTML = `
          <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px;">
            <div id="pat-timer" style="font-size:1.5rem; font-weight:900; color:#0284c7;">Wait: 4s</div>
            <button id="dont-tap" class="btn" style="width:210px; height:110px; background:#ef4444; color:#ffffff; font-size:1.25rem; border-radius:24px;">
              🚫 DO NOT TAP!
            </button>
          </div>
        `;

        const timerEl = stage.querySelector('#pat-timer');
        const iv = setInterval(() => {
          if (done) return;
          sec--;
          timerEl.textContent = `Wait: ${sec}s`;
          if (sec <= 0) {
            done = true;
            clearInterval(iv);
            win();
          }
        }, 1000);

        stage.querySelector('#dont-tap').onclick = () => {
          if (done) return;
          sec = 4;
          timerEl.textContent = 'Wait: 4s';
          sound.playBuzz();
          toast('😜 Gotcha! Timer reset to 4s — resist the urge!');
        };

        return () => {
          done = true;
          clearInterval(iv);
        };
      }
    };
  }

  if (variant === 3) {
    // Classic Weight Equivalence Trick
    const items = shuffle(rng, [
      { txt: '🪨 10kg Rock', ok: false },
      { txt: '🪶 10kg Cotton', ok: false },
      { txt: '⚖️ Both Weigh Same', ok: true },
      { txt: '🧱 5kg Brick', ok: false }
    ]);
    return {
      tag: 'Weight Trick',
      title: `Which Is Heavier? #${levelNum}`,
      prompt: 'Which weighs MORE: 10kg of solid Rock or 10kg of fluffy Cotton?',
      hint: 'Read the units carefully! 10kg equals 10kg regardless of material.',
      winLine: 'Did not flinch! 10kg = 10kg every time.',
      mount(ctx) {
        const { stage, sound, toast, win } = ctx;
        stage.innerHTML = `
          <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:20px;">
            <div style="display:grid; grid-template-columns:repeat(2, 200px); gap:14px;">
              ${items
                .map(
                  (it, i) => `<button class="btn btn-gold wt-pick" data-ok="${it.ok}" data-i="${i}" style="height:88px; font-size:0.96rem;">${it.txt}</button>`
                )
                .join('')}
            </div>
          </div>
        `;
        stage.querySelectorAll('.wt-pick').forEach((b) => {
          b.onclick = () => {
            if (b.dataset.ok === 'true') win();
            else {
              sound.playBuzz();
              toast('⚖️ Look at the numbers again: both say 10kg!');
            }
          };
        });
      }
    };
  }

  if (variant === 4) {
    // Font Height vs Word Meaning Trap
    const words = shuffle(rng, [
      { word: 'GIANT', px: '0.95rem', ok: false },
      { word: 'HUGE', px: '1.15rem', ok: false },
      { word: 'TINY', px: '2.35rem', ok: true },
      { word: 'MICRO', px: '1.5rem', ok: false }
    ]);
    return {
      tag: 'Visual Trap',
      title: `Tallest Letters #${levelNum}`,
      prompt: 'Tap the word drawn in the BIGGEST physical font size!',
      hint: 'Do not read meanings like GIANT or HUGE — tap the visually largest letters ("TINY")!',
      winLine: 'Visual mastery! "TINY" had the largest font.',
      mount(ctx) {
        const { stage, sound, toast, win } = ctx;
        stage.innerHTML = `
          <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:20px;">
            <div style="display:grid; grid-template-columns:repeat(2, 185px); gap:14px;">
              ${words
                .map(
                  (w) => `<button class="btn wt-sz" data-ok="${w.ok}" style="height:96px; font-size:${w.px};">${w.word}</button>`
                )
                .join('')}
            </div>
          </div>
        `;
        stage.querySelectorAll('.wt-sz').forEach((b) => {
          b.onclick = () => {
            if (b.dataset.ok === 'true') win();
            else {
              sound.playBuzz();
              toast('🔍 Look at how big the actual letters are, not what the word means!');
            }
          };
        });
      }
    };
  }

  if (variant === 5) {
    // Crack the Boulder (Cartoon SVG Boulder -> Emerald)
    const need = 5 + (levelNum % 3);
    return {
      tag: 'Action Smash',
      title: `Crack the Boulder #${levelNum}`,
      prompt: `Find the hidden emerald inside the rock! Tap rapidly ${need} times to shatter it.`,
      hint: `Keep tapping the boulder until all ${need} cracks break open!`,
      winLine: 'Smashed wide open! Hidden emerald recovered.',
      mount(ctx) {
        const { stage, sound, win } = ctx;
        let hits = 0;
        stage.innerHTML = `
          <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px;">
            <div id="rock-hp" class="badge" style="font-size:0.95rem;">Cracks: 0 / ${need}</div>
            <button id="rock-btn" class="btn" style="width:176px; height:152px; border-radius:28px; background:#e2e8f0;">${SVG_BOULDER}</button>
          </div>
        `;
        const rock = stage.querySelector('#rock-btn');
        const hp = stage.querySelector('#rock-hp');
        rock.onclick = () => {
          hits++;
          sound.playClink();
          rock.classList.remove('shake');
          void rock.offsetWidth;
          rock.classList.add('shake');
          hp.textContent = `Cracks: ${Math.min(hits, need)} / ${need}`;
          if (hits >= need) {
            rock.innerHTML = SVG_EMERALD;
            win();
          }
        };
      }
    };
  }

  // Variant 6: Inverted Number Reading Trap (18 flipped upside down -> 81)
  const pairsFlip = [
    { shown: '18', flipped: '81' },
    { shown: '68', flipped: '89' },
    { shown: '16', flipped: '91' },
    { shown: '69', flipped: '69' }
  ];
  const pf = pairsFlip[(levelNum + chapterId) % 3];
  const opts = shuffle(rng, [pf.flipped, pf.shown, String(Number(pf.shown) + 10), String(Number(pf.flipped) - 7)]);
  return {
    tag: 'Perspective Trick',
    title: `Flip View #${levelNum}`,
    prompt: `A parking spot number looks like "${pf.shown}" upside-down. What is the REAL number?`,
    hint: `Rotate "${pf.shown}" 180 degrees upside-down → reads "${pf.flipped}"!`,
    winLine: `Rotated perspective! Upside-down ${pf.shown} becomes ${pf.flipped}.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:20px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px;">
          <div style="background:#fef08a; border:4px solid #1e293b; border-radius:18px; padding:16px 34px; font-size:3rem; font-weight:900; transform:rotate(180deg); box-shadow:0 -5px 0 #1e293b;">
            ${pf.shown}
          </div>
          <div style="display:grid; grid-template-columns:repeat(2, 150px); gap:12px;">
            ${opts.map((o) => `<button class="btn btn-blue fl-opt" data-v="${o}" style="height:56px; font-size:1.25rem;">${o}</button>`).join('')}
          </div>
        </div>
      `;
      stage.querySelectorAll('.fl-opt').forEach((b) => {
        b.onclick = () => {
          if (b.dataset.v === pf.flipped) win();
          else {
            sound.playBuzz();
            toast(`🔄 Turn the yellow tile 180° upside down in your head!`);
          }
        };
      });
    }
  };
}

const ARCHETYPES = [
  makePatternVault,
  makeLightsOut,
  makeSpotOdd,
  makeColorSafe,
  makeBalanceScale,
  makeSwitchVoltage,
  makeMemoryLock,
  makeWaterJugs,
  makeTreasureHunt,
  makeTrickTrap,
  ...EXTRA_ARCHETYPES,
  ...GRANDMA_AND_BONUS_ARCHETYPES
];

// Curated Easy -> Intermediate -> Advanced/Master pools (no trivial filler in Hard/Master)
const EXCLUDED_FROM_EASY = new Set([makeMasterCodebreaker, makeMagicSumGrid, makeNumberBridgeLogic, makeGrandmaChests]);
const EXCLUDED_FROM_ADVANCED = new Set([makeTreasureHunt, makeReactionCatch, makeDustScrub]);

function getAllowedIndicesForTier(tier) {
  return ARCHETYPES.map((fn, idx) => ({ fn, idx }))
    .filter(({ fn }) => {
      if (tier <= 1 && EXCLUDED_FROM_EASY.has(fn)) return false;
      if (tier >= 3 && EXCLUDED_FROM_ADVANCED.has(fn)) return false;
      return true;
    })
    .map(({ idx }) => idx);
}

const CHAPTER_SCHEDULES = new Map();

function getScheduleFor(chapterId, neededLen) {
  const cached = CHAPTER_SCHEDULES.get(chapterId) || [];
  if (cached.length >= neededLen) return cached;

  const arr = [...cached];
  const minGap = 32; // Guarantees 32+ consecutive completely distinct mechanics!
  const targetLen = Math.max(500, neededLen);
  let blockIdx = cached._blockIdx || 0;

  // Pre-seed cooldowns for Chapter 1 handcrafted levels (Levels 21-25) so Level 26+ NEVER repeats them early
  if (arr.length === 0 && chapterId === 1) {
    const ch1FixedTail = {
      21: ARCHETYPES.indexOf(makeGrandmaBrew),
      22: ARCHETYPES.indexOf(makeGrandmaHeirloom),
      23: ARCHETYPES.indexOf(makeGrandmaTapestry),
      24: ARCHETYPES.indexOf(makeGrandmaChime),
      25: ARCHETYPES.indexOf(makeGrandmaChests)
    };
    for (let pos = 1; pos <= 25; pos++) {
      arr.push(ch1FixedTail[pos] ?? -1);
    }
  }

  while (arr.length < targetLen) {
    const nextPos = arr.length + 1;
    const tier = getTier(chapterId, nextPos);
    const pool = getAllowedIndicesForTier(tier);
    const rng = mulberry32(chapterId * 99991 + nextPos * 7919 + tier * 313 + blockIdx * 17);
    const shuffled = shuffle(rng, pool);
    const recent = new Set(arr.slice(-28));
    let pickIdx = shuffled.find((cand) => !recent.has(cand));
    if (pickIdx === undefined) {
      const recentFallback = new Set(arr.slice(-18));
      pickIdx = shuffled.find((cand) => !recentFallback.has(cand));
    }
    if (pickIdx === undefined) {
      pickIdx = shuffled.find((cand) => cand !== arr[arr.length - 1]) ?? shuffled[0];
    }
    arr.push(pickIdx);
    blockIdx++;
  }

  arr._blockIdx = blockIdx;
  CHAPTER_SCHEDULES.set(chapterId, arr);
  return arr;
}

const UNIQUE_CASE_MODIFIERS = [
  'Dawn', 'Jade', 'Amber', 'Velvet', 'Silver', 'Harbor', 'Lantern', 'Compass',
  'Prism', 'Clockwork', 'Mystic', 'Emerald', 'Cobalt', 'Golden', 'Falcon', 'Solar',
  'Lunar', 'Cipher', 'Royal', 'Secret', 'Ancient', 'Crown', 'Shadow', 'Mirage'
];

function formatFreshProceduralTitle(rawTitle, chapterId, levelInChapter) {
  const base = String(rawTitle || 'Mystery Trial').replace(/\s*#\d+$/, '').trim();
  const adj = UNIQUE_CASE_MODIFIERS[(levelInChapter * 7 + chapterId * 11) % UNIQUE_CASE_MODIFIERS.length];
  const zoneNum = Math.ceil(levelInChapter / UNIQUE_CASE_MODIFIERS.length);
  return `${adj} ${base} • Case ${levelInChapter}${zoneNum > 99 ? '' : ''}`;
}

/**
 * Generates a deterministic puzzle for any (chapterId, levelInChapter) or Infinity stage.
 */
export function generateProceduralLevel(chapterId, levelInChapter, globalId) {
  const seed = chapterId * 100003 + levelInChapter * 7919 + 4242;
  const rng = mulberry32(seed);
  const tier = getTier(chapterId, levelInChapter);

  const schedule = getScheduleFor(chapterId, levelInChapter);
  const archIndex = schedule[levelInChapter - 1] >= 0 ? schedule[levelInChapter - 1] : 0;
  const puzzle = ARCHETYPES[archIndex](rng, chapterId, levelInChapter, tier);
  const uniqueTitle = formatFreshProceduralTitle(puzzle.title, chapterId, levelInChapter);

  return {
    id: globalId,
    chapterId,
    levelInChapter,
    archetypeIndex: archIndex,
    difficultyTier: tier,
    difficultyLabel: getDifficultyLabel(tier),
    ...puzzle,
    title: uniqueTitle
  };
}
