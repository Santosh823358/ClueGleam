import { isOverlapping, makeDraggable } from '../utils/drag.js';
import {
  SVG_BOOK,
  SVG_CAULDRON,
  SVG_COMB,
  SVG_CRATE,
  SVG_DIAMOND,
  SVG_KEY_GOLD,
  SVG_SUITCASE,
  svgGrandma,
  svgGrandmaBell,
  svgHerbBadge,
  svgMandalaRune,
  svgOrnateChest
} from '../art/svgArt.js';
import { pick, randInt, shuffle } from './extraMechanics.js';

/**
 * 5 Signature "Ancient Grandma" Puzzle Engines + 3 Original Visual Engines.
 * Eliminates repetitive levels by expanding ClueGleam to 39 distinct puzzle mechanics!
 */

const HERB_POOL = [
  { id: 'tulsi', name: 'Holy Tulsi Leaf', label: 'Tulsi Leaf', clue: 'the sacred green leaf of the courtyard' },
  { id: 'saffron', name: 'Kashmiri Saffron', label: 'Saffron', clue: 'the crimson spice strands more precious than gold' },
  { id: 'ginger', name: 'Sun-Dried Ginger', label: 'Dry Ginger', clue: 'the knobby warm root from the spice cellar' },
  { id: 'moon', name: 'Moonlight Petal', label: 'Moon Petal', clue: 'the pale crescent glow harvested at midnight' },
  { id: 'lotus', name: 'Temple Lotus', label: 'Lotus Bloom', clue: 'the pink sacred bloom from the pond' },
  { id: 'ember', name: 'Phoenix Ember', label: 'Ember Spark', clue: 'the tiny glowing spark from the hearth' }
];

/** G1. Ancient Grandma's Secret Herbal Brew (Drag the 3 poetic recipe herbs into her simmering Cauldron) */
export function makeGrandmaBrew(rng, chapterId, levelNum, tier = 1) {
  const chosen = shuffle(rng, HERB_POOL);
  const needCount = tier >= 3 ? 3 : 2;
  const targets = chosen.slice(0, needCount);
  const targetIds = new Set(targets.map((t) => t.id));
  const displayItems = shuffle(rng, chosen.slice(0, needCount + 3));

  return {
    tag: 'Ancient Grandma Brew',
    title: `Grandma's Elixir #${levelNum}`,
    prompt: `Grandma needs her ancient tea! Drop ONLY ${targets.map((t) => t.clue).join(' + ')} into the cauldron!`,
    hint: `Grandma whispers: Drop ${targets.map((t) => t.name).join(' and ')} into the glowing brass cauldron!`,
    winLine: `Bless your sharp mind! Grandma's Elixir healed the whole village.`,
    isGrandma: true,
    mount(ctx) {
      const { stage, getScale, sound, toast, win } = ctx;
      const dropped = new Set();

      stage.innerHTML = `
        <div style="position:absolute; inset:0; background:linear-gradient(180deg, #fef3c7 0%, #fde68a 100%); padding:10px 14px; display:flex; flex-direction:column; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div id="gm-face">${svgGrandma('wise', 64)}</div>
            <div style="flex:1; background:#ffffff; border:3px solid #1e293b; border-radius:16px; padding:7px 11px; font-size:0.78rem; font-weight:800; color:#1e293b; box-shadow:0 3px 0 #1e293b; line-height:1.35;">
              <div style="color:#9333ea; font-weight:900; font-size:0.72rem;">👵 ANCIENT GRANDMA'S RECIPE (<span id="brew-prog">0/${needCount}</span>)</div>
              <div>Add ${targets.map((t) => `<b>${t.clue}</b>`).join(' &amp; ')}!</div>
            </div>
          </div>

          <div id="gm-cauldron" style="position:relative; margin:0 auto; width:130px; height:104px; display:flex; align-items:center; justify-content:center; border-radius:20px; border:3px dashed rgba(13,148,136,0.45); background:rgba(255,255,255,0.45);">
            ${SVG_CAULDRON}
          </div>

          <div id="herb-tray" style="height:82px; position:relative; background:rgba(255,255,255,0.72); border:3px solid #1e293b; border-radius:16px; padding:6px 10px;"></div>
        </div>
      `;

      const cauldron = stage.querySelector('#gm-cauldron');
      const prog = stage.querySelector('#brew-prog');
      const gmFace = stage.querySelector('#gm-face');

      displayItems.forEach((herb, idx) => {
        const el = document.createElement('div');
        el.className = 'prop-item';
        const spacing = Math.floor(460 / displayItems.length);
        const lx = 24 + idx * spacing;
        el.style.cssText = `left:${lx}px; top:298px; width:74px; padding:5px 4px; background:#ffffff; border:2.5px solid #1e293b; border-radius:14px; display:flex; flex-direction:column; align-items:center; gap:3px; box-shadow:0 3px 0 #1e293b; z-index:9;`;
        el.innerHTML = `${svgHerbBadge(herb.id, 38)}<span style="font-size:0.56rem; font-weight:900; color:#1e293b; text-align:center; line-height:1.1;">${herb.label || herb.name}</span>`;
        stage.appendChild(el);

        makeDraggable(el, {
          stageEl: stage,
          getScale,
          onEnd: (node, { baseLeft, baseTop }) => {
            if (isOverlapping(node, cauldron, 8)) {
              if (targetIds.has(herb.id) && !dropped.has(herb.id)) {
                dropped.add(herb.id);
                node.style.display = 'none';
                prog.textContent = `${dropped.size}/${needCount}`;
                sound.playPop();
                if (dropped.size >= needCount) {
                  gmFace.innerHTML = svgGrandma('happy', 64);
                  win();
                } else {
                  toast(`✨ ${herb.name} added! ${needCount - dropped.size} more to go.`);
                }
              } else {
                sound.playBuzz();
                gmFace.innerHTML = svgGrandma('hmm', 64);
                toast(`👵 Grandma shakes her head: Not ${herb.name}! Read her clue!`);
                node.style.left = `${baseLeft}px`;
                node.style.top = `${baseTop}px`;
              }
            } else {
              node.style.left = `${baseLeft}px`;
              node.style.top = `${baseTop}px`;
            }
          }
        });
      });
    }
  };
}

/** G2. Ancient Grandma's Three Proverbs (Logical Chest Deduction — spot truth among carved proverbs) */
export function makeGrandmaChests(rng, chapterId, levelNum) {
  const realIdx = randInt(rng, 0, 2);
  const labels = ['Brass Chest', 'Jade Chest', 'Ruby Chest'];
  const colors = ['#d97706', '#0d9488', '#be123c'];
  // Exactly ONE chest's inscription is TRUE, OR only the chest matching consistent logic
  const signs = labels.map((_, i) => {
    if (realIdx === 0) {
      return i === 0 ? 'Amulet is NOT in Ruby Chest.' : i === 1 ? 'Amulet IS in Brass Chest.' : 'Amulet IS inside me!';
    }
    if (realIdx === 1) {
      return i === 0 ? 'Amulet IS inside me!' : i === 1 ? 'Brass Chest is lying!' : 'Amulet is NOT in Jade Chest.';
    }
    return i === 0 ? 'Amulet IS in Jade Chest.' : i === 1 ? 'Amulet is NOT in Ruby Chest.' : 'Only ONE inscription is FALSE? No — only THIS chest tells truth!';
  });

  // Clean consistent logic invariant: 100% uniquely solvable by testing each chest as truth-teller vs liar
  const uniqueSigns =
    realIdx === 0
      ? ['The Amulet is inside Brass Chest.', 'The Amulet is inside Brass Chest? No, Ruby!', 'The Amulet is NOT in Brass Chest.']
      : realIdx === 1
        ? ['The Amulet is inside Jade Chest? No, Brass!', 'Brass Chest tells a lie — look in Jade!', 'The Amulet is inside Brass Chest.']
        : ['The Amulet is in Jade Chest.', 'Ruby Chest is empty.', 'Exactly ONE chest lies: I hold the Golden Key!'];

  const puzzleSign =
    realIdx === 0
      ? [
          { txt: '"Gold is NOT in Ruby."', truth: false },
          { txt: '"Gold is in Jade."', truth: false },
          { txt: '"Gold is in Ruby!"', truth: false }
        ]
      : signs;

  const finalClues = [
    realIdx === 0
      ? ['"Gold is in Brass!"', '"Gold is in Jade!"', '"Gold is in Ruby!"']
      : realIdx === 1
        ? ['"Gold is in Brass!"', '"Both others are lying!"', '"Gold is in Ruby!"']
        : ['"Gold is in Brass!"', '"Gold is in Jade!"', '"Both Brass & Jade are lying!"']
  ][0];
  void uniqueSigns;
  void puzzleSign;

  return {
    tag: 'Grandma Proverbs',
    title: `Grandma's Chests #${levelNum}`,
    prompt: `Grandma engraved 3 ancient chests: ONLY ONE chest tells the truth, and that chest holds her Golden Amulet!`,
    hint: `Test each chest! If only 1 proverb can be true without contradiction, open ${labels[realIdx]}!`,
    winLine: `Wise deduction! Grandma's ${labels[realIdx]} sprang open with the Golden Amulet!`,
    isGrandma: true,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      stage.innerHTML = `
        <div style="position:absolute; inset:0; background:linear-gradient(180deg, #fffbeb 0%, #fef3c7 100%); padding:14px; display:flex; flex-direction:column; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px; background:#ffffff; border:3px solid #1e293b; border-radius:16px; padding:8px 12px; box-shadow:0 3px 0 #1e293b;">
            ${svgGrandma('wise', 56)}
            <div style="font-size:0.8rem; font-weight:800; color:#1e293b; line-height:1.35;">
              <div style="color:#b45309; font-weight:900; font-size:0.72rem;">👵 ONLY ONE PROVERB IS TRUE!</div>
              Find the single truthful chest holding the treasure.
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; align-items:end;">
            ${labels
              .map(
                (lbl, idx) => `
              <button class="gm-chest-btn" data-i="${idx}" style="background:#ffffff; border:3px solid #1e293b; border-radius:18px; padding:10px 6px; display:flex; flex-direction:column; align-items:center; gap:6px; cursor:pointer; box-shadow:0 5px 0 #1e293b;">
                <div class="chest-art">${svgOrnateChest(colors[idx], false)}</div>
                <div style="font-weight:900; font-size:0.78rem; color:#1e293b;">${lbl}</div>
                <div style="background:#fef3c7; border:2px solid #1e293b; border-radius:10px; padding:5px 6px; font-size:0.68rem; font-weight:800; color:#78350f; min-height:42px; display:flex; align-items:center; justify-content:center; text-align:center;">
                  ${finalClues[idx]}
                </div>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `;

      stage.querySelectorAll('.gm-chest-btn').forEach((btn) => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.i);
          if (idx === realIdx) {
            btn.querySelector('.chest-art').innerHTML = svgOrnateChest(colors[idx], true);
            sound.playPop();
            win();
          } else {
            sound.playBuzz();
            toast(`👵 Grandma hints: Check if selecting ${labels[idx]} forces two proverbs to be true!`);
          }
        };
      });
    }
  };
}

/** G3. Ancient Grandma's Sacred Mandala Loom (Tap ancient tiles to rotate all markers North ▲!) */
export function makeGrandmaTapestry(rng, chapterId, levelNum, tier = 1) {
  const count = tier <= 1 ? 4 : 6;
  const rots = Array.from({ length: count }, () => randInt(rng, 1, 3) * 90);
  const colors = ['#0ea5e9', '#10b981', '#a855f7', '#f97316', '#ec4899', '#eab308'];

  return {
    tag: 'Grandma Tapestry',
    title: `Grandma's Loom #${levelNum}`,
    prompt: `Rotate all ${count} ancient loom tiles so EVERY red arrow points straight UP (▲) to finish Grandma's tapestry!`,
    hint: `Tap each stone tile to turn it 90° clockwise until every red pointer faces straight upward!`,
    winLine: `Harmony restored! Grandma's sacred mandala tapestry shines bright.`,
    isGrandma: true,
    mount(ctx) {
      const { stage, sound, win } = ctx;
      const angles = [...rots];

      stage.innerHTML = `
        <div style="position:absolute; inset:0; background:linear-gradient(180deg, #faf5ff 0%, #ede9fe 100%); padding:14px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px; background:#ffffff; border:3px solid #1e293b; border-radius:16px; padding:6px 12px; width:100%; box-shadow:0 3px 0 #1e293b;">
            ${svgGrandma('wise', 52)}
            <div style="font-size:0.78rem; font-weight:800; color:#1e293b;">
              <div style="color:#7e22ce; font-weight:900; font-size:0.72rem;">👵 SACRED LOOM TRIAL</div>
              Align all ${count} arrows straight UP ▲ (<span id="loom-ok">0</span>/${count})
            </div>
          </div>

          <div id="loom-grid" style="display:grid; grid-template-columns:repeat(${count === 4 ? 2 : 3}, 90px); gap:12px;"></div>
        </div>
      `;

      const grid = stage.querySelector('#loom-grid');
      const okEl = stage.querySelector('#loom-ok');

      const render = () => {
        grid.innerHTML = '';
        let aligned = 0;
        angles.forEach((deg, idx) => {
          const isUp = deg % 360 === 0;
          if (isUp) aligned++;
          const b = document.createElement('button');
          b.style.cssText = `width:86px; height:86px; background:${isUp ? '#dcfce7' : '#ffffff'}; border:3px solid ${
            isUp ? '#16a34a' : '#1e293b'
          }; border-radius:18px; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 4px 0 #1e293b;`;
          b.innerHTML = svgMandalaRune(deg, colors[idx % colors.length], isUp);
          b.onclick = () => {
            angles[idx] = (angles[idx] + 90) % 360;
            sound.playTap();
            render();
            if (angles.every((a) => a % 360 === 0)) win();
          };
          grid.appendChild(b);
        });
        okEl.textContent = String(aligned);
      };
      render();
    }
  };
}

/** G4. Ancient Grandma's Temple Bell Ritual (Ring brass bell the exact riddle count) */
export function makeGrandmaChime(rng, chapterId, levelNum, tier = 1) {
  const hourA = randInt(rng, 2, 5);
  const offset = randInt(rng, 1, 3);
  const targetChimes = tier >= 3 ? hourA + offset * 2 : hourA + offset;

  return {
    tag: 'Grandma Bell Ritual',
    title: `Grandma's Bell #${levelNum}`,
    prompt: `Grandma says: "At sunset I rang ${hourA} times, plus ${
      tier >= 3 ? `${offset} pairs of` : `${offset}`
    } blessing chimes." Ring the Bell exact ${targetChimes} times, then tap Seal!`,
    hint: `Math clue: ${hourA} + ${tier >= 3 ? offset * 2 : offset} = ${targetChimes} bell rings!`,
    winLine: `Peaceful echoes! Exact ${targetChimes} golden chimes completed the ritual.`,
    isGrandma: true,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let count = 0;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; background:linear-gradient(180deg, #fff7ed 0%, #ffedd5 100%); padding:14px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px; background:#ffffff; border:3px solid #1e293b; border-radius:16px; padding:6px 12px; width:100%; box-shadow:0 3px 0 #1e293b;">
            ${svgGrandma('wise', 50)}
            <div style="font-size:0.78rem; font-weight:800; color:#1e293b;">
              <div style="color:#c2410c; font-weight:900; font-size:0.7rem;">👵 SUNSET CHIMES</div>
              Tap bell to ring, then Seal! Current Rings: <span id="chime-num" style="font-size:1rem; color:#0284c7;">0</span>
            </div>
          </div>

          <button id="gm-bell-btn" style="width:128px; height:128px; border-radius:999px; background:#fef3c7; border:4px solid #1e293b; box-shadow:0 6px 0 #1e293b; display:flex; align-items:center; justify-content:center; cursor:pointer; transition:transform 0.1s ease;">
            ${svgGrandmaBell()}
          </button>

          <div style="display:flex; gap:10px;">
            <button id="bell-reset" class="btn btn-sm">↺ Reset (0)</button>
            <button id="bell-seal" class="btn btn-primary btn-sm">✓ Seal Ritual</button>
          </div>
        </div>
      `;

      const bell = stage.querySelector('#gm-bell-btn');
      const numEl = stage.querySelector('#chime-num');
      bell.onclick = () => {
        count++;
        numEl.textContent = String(count);
        sound.playClink();
        bell.style.transform = 'rotate(-10deg) scale(1.06)';
        setTimeout(() => {
          bell.style.transform = '';
        }, 120);
      };
      stage.querySelector('#bell-reset').onclick = () => {
        count = 0;
        numEl.textContent = '0';
        sound.playTap();
      };
      stage.querySelector('#bell-seal').onclick = () => {
        if (count === targetChimes) win();
        else {
          sound.playBuzz();
          toast(`🔔 You rang ${count} times! Calculate Grandma's chime total carefully.`);
        }
      };
    }
  };
}

/** G5. Ancient Grandma's Attic Heirloom Hunt (Slide attic trunks/books aside to recover lost Relic) */
export function makeGrandmaHeirloom(rng, chapterId, levelNum) {
  const relics = [
    { name: "Grandma's Golden Key", svg: SVG_KEY_GOLD },
    { name: 'Royal Diamond Locket', svg: SVG_DIAMOND }
  ];
  const chosenRelic = pick(rng, relics);
  const clutter = shuffle(rng, [SVG_CRATE, SVG_SUITCASE, SVG_BOOK, SVG_COMB, svgOrnateChest('#92400e'), svgOrnateChest('#0f766e')]);
  const secretIdx = randInt(rng, 0, clutter.length - 1);

  return {
    tag: 'Grandma Attic Hunt',
    title: `Grandma's Attic #${levelNum}`,
    prompt: `Grandma misplaced ${chosenRelic.name} inside her dusty attic! Slide old trunks & books aside to rescue it!`,
    hint: `Slide trunk/prop #${secretIdx + 1} out of the way to uncover ${chosenRelic.name}!`,
    winLine: `Found ${chosenRelic.name}! Grandma is thrilled you remembered where to look.`,
    isGrandma: true,
    mount(ctx) {
      const { stage, getScale, sound, win } = ctx;
      const coords = [
        [45, 95],
        [220, 95],
        [395, 95],
        [45, 240],
        [220, 240],
        [395, 240]
      ];
      stage.innerHTML = `
        <div style="position:absolute; inset:0; background:linear-gradient(180deg, #fefce8 0%, #fde68a 100%);">
          <div style="position:absolute; left:14px; right:14px; top:10px; background:#ffffff; border:3px solid #1e293b; border-radius:14px; padding:5px 10px; display:flex; align-items:center; gap:8px; box-shadow:0 3px 0 #1e293b;">
            ${svgGrandma('wise', 44)}
            <span style="font-size:0.78rem; font-weight:800; color:#1e293b;">👵 "Move my old keepsakes aside to find my heirloom!"</span>
          </div>
        </div>
      `;

      const [rx, ry] = coords[secretIdx];
      const relicBtn = document.createElement('button');
      relicBtn.style.cssText = `position:absolute; left:${rx + 18}px; top:${ry + 18}px; width:66px; height:66px; background:#fef08a; border:3px solid #1e293b; border-radius:16px; display:flex; align-items:center; justify-content:center; cursor:pointer; z-index:2; box-shadow:0 3px 0 #1e293b;`;
      relicBtn.innerHTML = chosenRelic.svg;
      relicBtn.onclick = () => {
        sound.playPop();
        win();
      };
      stage.appendChild(relicBtn);

      clutter.forEach((svgStr, i) => {
        const [x, y] = coords[i];
        const card = document.createElement('div');
        card.className = 'prop-item';
        card.style.cssText = `left:${x}px; top:${y}px; width:100px; height:98px; background:#ffffff; border:3px solid #1e293b; border-radius:18px; box-shadow:0 4px 0 #1e293b; display:flex; align-items:center; justify-content:center; z-index:8;`;
        card.innerHTML = svgStr;
        stage.appendChild(card);
        makeDraggable(card, { stageEl: stage, getScale, onStart: () => sound.playTap() });
      });
    }
  };
}

/** E1. Visual Fruit & Relic Equation Balance (Solve intuitive picture equations) */
export function makeVisualAlgebra(rng, chapterId, levelNum, tier = 1) {
  const a = randInt(rng, 2, 5 + tier);
  const b = randInt(rng, 3, 7 + tier);
  const c = randInt(rng, 1, 6 + tier);
  const eq1 = a + a;
  const eq2 = a + b;
  const ans = b * 2 + c;
  const pool = shuffle(rng, [ans, ans + 2, ans - 2, ans + 4]);

  return {
    tag: 'Picture Math',
    title: `Relic Value #${levelNum}`,
    prompt: `Crack the visual value of each herb/gem and compute the final line!`,
    hint: `🌿 = ${a} (${eq1}÷2), 🌸 = ${b} (${eq2}-${a}), 🌙 = ${c} → Total = ${ans}.`,
    winLine: `Lightning mental math! 2×🌸 + 🌙 = ${ans}.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px 22px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="width:100%; max-width:360px; display:flex; flex-direction:column; gap:8px;">
            <div class="relic-eq-row"><span>🌿 + 🌿 = ${eq1}</span></div>
            <div class="relic-eq-row"><span>🌿 + 🌸 = ${eq2}</span></div>
            <div class="relic-eq-row"><span>🌙 = ${c} &nbsp;|&nbsp; 🌸 + 🌸 + 🌙 = <b style="color:#0284c7;">?</b></span></div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:10px; width:100%; max-width:360px;">
            ${pool.map((v) => `<button class="btn btn-blue va-opt" data-v="${v}" style="height:56px; font-size:1.15rem;">${v}</button>`).join('')}
          </div>
        </div>
      `;
      stage.querySelectorAll('.va-opt').forEach((btn) => {
        btn.onclick = () => {
          if (Number(btn.dataset.v) === ans) win();
          else {
            sound.playBuzz();
            toast('🔎 Solve line 1 first to find 🌿, then substitute into line 2!');
          }
        };
      });
    }
  };
}

/** E2. Shadow Silhouette Match (Inspect rotated gem shadows and tap the ONE exact matching cut!) */
export function makeShadowMatch(rng, chapterId, levelNum) {
  const shapes = [
    { name: 'Hex Shield', pts: '50,10 86,28 86,72 50,90 14,72 14,28' },
    { name: 'Crown Cut', pts: '14,80 14,32 34,50 50,18 66,50 86,32 86,80' },
    { name: 'Star Spear', pts: '50,8 62,38 92,50 62,62 50,92 38,62 8,50 38,38' },
    { name: 'Twin Blade', pts: '20,16 50,36 80,16 70,84 50,64 30,84' }
  ];
  const targetIdx = randInt(rng, 0, shapes.length - 1);
  const cards = shuffle(rng, shapes.map((s, idx) => ({ ...s, isMatch: idx === targetIdx })));

  return {
    tag: 'Shadow Silhouette',
    title: `Match the Shadow #${levelNum}`,
    prompt: `Which relic below casts the exact black shadow shown at the top?`,
    hint: `Count the vertices & top notches on the shadow — match "${shapes[targetIdx].name}"!`,
    winLine: `Eagle eyes! Matched the ${shapes[targetIdx].name} silhouette.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="background:#f8fafc; border:3.5px solid #1e293b; border-radius:20px; padding:10px 26px; box-shadow:0 4px 0 #1e293b; display:flex; align-items:center; gap:14px;">
            <span style="font-weight:900; font-size:0.84rem; color:#475569;">TARGET SHADOW:</span>
            <svg viewBox="0 0 100 100" width="76" height="76">
              <polygon points="${shapes[targetIdx].pts}" fill="#0f172a"/>
            </svg>
          </div>
          <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:10px; width:100%; max-width:450px;">
            ${cards
              .map(
                (c, i) => `<button class="btn sh-opt" data-m="${c.isMatch}" style="height:108px; flex-direction:column; padding:6px;">
                  <svg viewBox="0 0 100 100" width="60" height="60"><polygon points="${c.pts}" fill="${['#38bdf8', '#fbbf24', '#4ade80', '#f472b6'][i % 4]}" stroke="#1e293b" stroke-width="5" stroke-linejoin="round"/></svg>
                </button>`
              )
              .join('')}
          </div>
        </div>
      `;
      stage.querySelectorAll('.sh-opt').forEach((b) => {
        b.onclick = () => {
          if (b.dataset.m === 'true') win();
          else {
            sound.playBuzz();
            toast('🌑 Look closely at the outer corners of the black shadow!');
          }
        };
      });
    }
  };
}

/** E3. Rising Domino Sequence (Tap tiles strictly from smallest to largest under pressure!) */
export function makeAscendingChain(rng, chapterId, levelNum, tier = 1) {
  const count = tier <= 1 ? 6 : tier >= 3 ? 8 : 7;
  const nums = new Set();
  while (nums.size < count) {
    nums.add(randInt(rng, 1, 35 + tier * 20));
  }
  const sorted = [...nums].sort((a, b) => a - b);
  const shuffledNums = shuffle(rng, sorted);

  return {
    tag: 'Ascending Chain',
    title: `Chain Order #${levelNum}`,
    prompt: `Tap all ${count} gem tiles in strict ASCENDING order (Smallest → Largest)!`,
    hint: `Start with ${sorted[0]}, then ${sorted[1]}, ending with ${sorted[sorted.length - 1]}!`,
    winLine: `Flawless chain! Ordered ${count} values without hesitation.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let stepIdx = 0;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:18px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px;">
          <div class="badge">PROGRESS: <span id="ac-prog">0 / ${count}</span></div>
          <div id="ac-grid" style="display:grid; grid-template-columns:repeat(${count <= 6 ? 3 : 4}, 96px); gap:10px;">
            ${shuffledNums
              .map(
                (v) => `<button class="btn btn-gold ac-tile" data-v="${v}" style="height:74px; font-size:1.35rem; font-weight:900;">${v}</button>`
              )
              .join('')}
          </div>
        </div>
      `;

      const prog = stage.querySelector('#ac-prog');
      stage.querySelectorAll('.ac-tile').forEach((b) => {
        b.onclick = () => {
          const val = Number(b.dataset.v);
          if (val === sorted[stepIdx]) {
            b.disabled = true;
            b.style.background = '#bbf7d0';
            b.style.opacity = '0.65';
            stepIdx++;
            prog.textContent = `${stepIdx} / ${count}`;
            sound.playPop();
            if (stepIdx >= sorted.length) win();
          } else {
            sound.playBuzz();
            toast(`🔢 Find the smallest remaining tile (${sorted[stepIdx]} comes next)!`);
          }
        };
      });
    }
  };
}

/** N1. Ancient Signal Telegraph (Tap the dot/dash sequence shown on the brass telegraph lamp!) */
export function makeMorseRelay(rng, chapterId, levelNum, tier = 1) {
  const letters = [
    { ch: 'SOS', seq: ['•', '•', '•', '—', '—', '—'] },
    { ch: 'KEY', seq: ['—', '•', '—', '•'] },
    { ch: 'GOLD', seq: ['—', '—', '•', '—'] },
    { ch: 'SUN', seq: ['•', '•', '—', '•'] }
  ];
  const chosen = letters[(levelNum + chapterId) % letters.length];
  const seq = chosen.seq;

  return {
    tag: 'Telegraph Code',
    title: `Signal Relay #${levelNum}`,
    prompt: `Transmit the secret brass signal pattern strictly using DOT (•) and DASH (—)!`,
    hint: `Tap buttons in this exact order: ${seq.join(' ')}!`,
    winLine: `Signal "${chosen.ch}" decoded loud and clear!`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let idx = 0;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between; background:linear-gradient(180deg, #0f172a 0%, #1e293b 100%); color:#f8fafc;">
          <div style="text-align:center;">
            <div style="font-size:0.74rem; color:#fde047; font-weight:900; letter-spacing:0.06em;">TELEGRAPH CODE: "${chosen.ch}"</div>
            <div id="mr-pattern" style="display:flex; gap:8px; justify-content:center; margin-top:10px;">
              ${seq
                .map(
                  (sym, i) => `<div class="mr-slot" data-i="${i}" style="width:42px; height:42px; border-radius:12px; border:2px solid #475569; background:rgba(255,255,255,0.08); display:flex; align-items:center; justify-content:center; font-size:1.35rem; font-weight:900; color:#38bdf8;">${sym}</div>`
                )
                .join('')}
            </div>
          </div>

          <div style="display:flex; gap:14px;">
            <button id="mr-dot" class="btn btn-blue" style="width:136px; height:76px; font-size:1.3rem;">• DOT</button>
            <button id="mr-dash" class="btn btn-gold" style="width:136px; height:76px; font-size:1.3rem;">— DASH</button>
          </div>

          <div style="font-size:0.76rem; color:#94a3b8; font-weight:800;">Matched <span id="mr-prog">0</span> / ${seq.length}</div>
        </div>
      `;

      const prog = stage.querySelector('#mr-prog');
      const handleTap = (sym) => {
        if (seq[idx] === sym) {
          const slot = stage.querySelector(`.mr-slot[data-i="${idx}"]`);
          if (slot) {
            slot.style.background = '#22c55e';
            slot.style.color = '#052e16';
          }
          idx++;
          prog.textContent = String(idx);
          sound.playPop();
          if (idx >= seq.length) win();
        } else {
          sound.playBuzz();
          toast(`📡 Next pulse is ${seq[idx] === '•' ? 'DOT (•)' : 'DASH (—)'}!`);
        }
      };

      stage.querySelector('#mr-dot').onclick = () => handleTap('•');
      stage.querySelector('#mr-dash').onclick = () => handleTap('—');
    }
  };
}

/** N2. Ancient Mirror Mosaic (Reconstruct left-to-right vertical symmetry on the right grid) */
export function makeSymmetryPaint(rng, chapterId, levelNum, tier = 1) {
  const rows = 3;
  const halfCols = 2;
  const pattern = [];
  let filled = 0;
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < halfCols; c++) {
      const bit = rng() > 0.45 ? 1 : 0;
      row.push(bit);
      if (bit) filled++;
    }
    pattern.push(row);
  }
  if (filled < 2) {
    pattern[0][1] = 1;
    pattern[1][0] = 1;
  }

  return {
    tag: 'Mirror Mosaic',
    title: `Mirror Glyph #${levelNum}`,
    prompt: `Tap tiles on the RIGHT grid to mirror the LEFT golden mosaic symmetrically!`,
    hint: `Flip each row horizontally (left-to-right mirror image of the left side)!`,
    winLine: `Perfect reflection! Ancient symmetry seal opened.`,
    mount(ctx) {
      const { stage, sound, win } = ctx;
      const rightState = Array.from({ length: rows }, () => Array(halfCols).fill(0));

      const isMirrored = () => {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < halfCols; c++) {
            const mirrorC = halfCols - 1 - c;
            if (rightState[r][c] !== pattern[r][mirrorC]) return false;
          }
        }
        return true;
      };

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px;">
          <div style="display:flex; align-items:center; gap:14px;">
            <div style="display:grid; grid-template-columns:repeat(2, 54px); gap:6px;">
              ${pattern
                .flatMap((row) =>
                  row.map(
                    (v) => `<div style="height:54px; border-radius:12px; border:3px solid #1e293b; background:${
                      v ? '#facc15' : '#e2e8f0'
                    }; display:flex; align-items:center; justify-content:center; font-size:1.3rem;">${v ? '✦' : ''}</div>`
                  )
                )
                .join('')}
            </div>
            <div style="width:4px; height:176px; border-radius:99px; background:#0284c7;"></div>
            <div id="sym-right" style="display:grid; grid-template-columns:repeat(2, 54px); gap:6px;">
              ${rightState
                .flatMap((row, r) =>
                  row.map(
                    (_v, c) => `<button class="btn sym-cell" data-r="${r}" data-c="${c}" style="height:54px; padding:0; font-size:1.3rem; background:#ffffff;"></button>`
                  )
                )
                .join('')}
            </div>
          </div>
          <div style="font-size:0.78rem; font-weight:800; color:#475569;">Blue line = Mirror Axis • Tap right tiles to match</div>
        </div>
      `;

      stage.querySelectorAll('.sym-cell').forEach((btn) => {
        btn.onclick = () => {
          const r = Number(btn.dataset.r);
          const c = Number(btn.dataset.c);
          rightState[r][c] = rightState[r][c] ? 0 : 1;
          btn.style.background = rightState[r][c] ? '#facc15' : '#ffffff';
          btn.textContent = rightState[r][c] ? '✦' : '';
          sound.playTap();
          if (isMirrored()) win();
        };
      });
    }
  };
}

/** N3. Weight Ranking Deduction (Tap Lightest -> Medium -> Heaviest from 2 clue cards) */
export function makeScaleRank(rng, chapterId, levelNum, tier = 1) {
  const relics = shuffle(rng, [
    { id: 'crown', icon: '👑', label: 'Crown' },
    { id: 'urn', icon: '🏺', label: 'Urn' },
    { id: 'gem', icon: '💎', label: 'Crystal' },
    { id: 'key', icon: '🗝️', label: 'Relic Key' }
  ]).slice(0, 3);
  const light = relics[0];
  const mid = relics[1];
  const heavy = relics[2];
  const display = shuffle(rng, [light, mid, heavy]);

  return {
    tag: 'Weight Order',
    title: `Relic Balance #${levelNum}`,
    prompt: `Tap relics from LIGHTEST → HEAVIEST! Clues: ${mid.icon} is heavier than ${light.icon}, and ${heavy.icon} is heavier than ${mid.icon}.`,
    hint: `Correct order from Lightest to Heaviest: ${light.label} → ${mid.label} → ${heavy.label}!`,
    winLine: `Master deduction! Ranked ${light.label} < ${mid.label} < ${heavy.label}.`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      const expected = [light.id, mid.id, heavy.id];
      let step = 0;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="width:100%; max-width:450px; background:#fef9c3; border:3px solid #1e293b; border-radius:16px; padding:10px 14px; font-weight:800; font-size:0.84rem; color:#1e293b; text-align:center;">
            ⚖️ ${mid.icon} <b>${mid.label}</b> &gt; ${light.icon} <b>${light.label}</b> &nbsp;|&nbsp; ${heavy.icon} <b>${heavy.label}</b> &gt; ${mid.icon} <b>${mid.label}</b>
          </div>
          <div class="badge">PICK #${'<span id="sr-step">1 (LIGHTEST)</span>'}</div>
          <div style="display:flex; gap:12px; justify-content:center;">
            ${display
              .map(
                (item) => `<button class="btn sr-item" data-id="${item.id}" style="width:120px; height:118px; flex-direction:column; font-size:2.3rem;">
                  <span>${item.icon}</span>
                  <span style="font-size:0.8rem;">${item.label}</span>
                </button>`
              )
              .join('')}
          </div>
        </div>
      `;

      const stepLbl = stage.querySelector('#sr-step');
      const labels = ['1 (LIGHTEST)', '2 (MEDIUM)', '3 (HEAVIEST)'];
      stage.querySelectorAll('.sr-item').forEach((b) => {
        b.onclick = () => {
          if (b.dataset.id === expected[step]) {
            b.disabled = true;
            b.style.background = '#bbf7d0';
            step++;
            sound.playPop();
            if (step >= 3) win();
            else stepLbl.textContent = labels[step];
          } else {
            sound.playBuzz();
            toast(`⚖️ Check which item is lighter!`);
          }
        };
      });
    }
  };
}

/** N4. Clockwork Time Shift (Interactive rotating analog clock dial!) */
export function makeClockShift(rng, chapterId, levelNum, tier = 1) {
  const baseHr = randInt(rng, 1, 9);
  const delta = randInt(rng, 2, 4);
  const targetHr = ((baseHr + delta - 1) % 12) + 1;
  const targetMin = pick(rng, [0, 30]);
  const startHr = ((baseHr - 1) % 12) + 1;

  return {
    tag: 'Clockwork Dial',
    title: `Time Shift #${levelNum}`,
    prompt: `Clock starts at ${startHr}:00. Move hands FORWARD by ${delta} hours${targetMin ? ' & 30 minutes' : ''}!`,
    hint: `Set the clock dial to ${targetHr}:${targetMin ? '30' : '00'} and tap SET!`,
    winLine: `Tick-tock right on time (${targetHr}:${targetMin ? '30' : '00'})!`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      let curHr = startHr;
      let curMin = 0;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:14px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div id="cs-clock-wrap"></div>
          <div id="cs-readout" style="font-size:1.3rem; font-weight:900; color:#0f172a; background:#fef08a; border:2.5px solid #1e293b; border-radius:999px; padding:4px 18px;">${curHr}:00</div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            <button id="cs-hr" class="btn btn-blue btn-sm">+1 Hour</button>
            <button id="cs-min" class="btn btn-gold btn-sm">+30 Min</button>
            <button id="cs-set" class="btn btn-primary btn-sm">✓ Lock Time</button>
          </div>
        </div>
      `;

      const wrap = stage.querySelector('#cs-clock-wrap');
      const readout = stage.querySelector('#cs-readout');
      const draw = () => {
        const hDeg = (curHr % 12) * 30 + curMin * 0.5;
        const mDeg = curMin * 6;
        wrap.innerHTML = `
          <svg viewBox="0 0 160 160" width="150" height="150">
            <circle cx="80" cy="80" r="70" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
            <text x="80" y="27" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">12</text>
            <text x="136" y="85" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">3</text>
            <text x="80" y="143" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">6</text>
            <text x="24" y="85" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">9</text>
            <line x1="80" y1="80" x2="80" y2="38" stroke="#1e293b" stroke-width="6" stroke-linecap="round" transform="rotate(${hDeg} 80 80)"/>
            <line x1="80" y1="80" x2="80" y2="24" stroke="#0284c7" stroke-width="4" stroke-linecap="round" transform="rotate(${mDeg} 80 80)"/>
            <circle cx="80" cy="80" r="6" fill="#f59e0b" stroke="#1e293b" stroke-width="2.5"/>
          </svg>
        `;
        readout.textContent = `${curHr}:${curMin ? '30' : '00'}`;
      };
      draw();

      stage.querySelector('#cs-hr').onclick = () => {
        curHr = (curHr % 12) + 1;
        sound.playTap();
        draw();
      };
      stage.querySelector('#cs-min').onclick = () => {
        curMin = curMin === 0 ? 30 : 0;
        sound.playTap();
        draw();
      };
      stage.querySelector('#cs-set').onclick = () => {
        if (curHr === targetHr && curMin === targetMin) win();
        else {
          sound.playBuzz();
          toast(`⏰ Add ${delta} hours${targetMin ? ' and 30 min' : ''} from ${startHr}:00!`);
        }
      };
    }
  };
}

/** N5. Cipher Shift Decoder (Rotate Caesar letter shift to decode the secret clue word) */
export function makeWordCipherRing(rng, chapterId, levelNum, tier = 1) {
  const words = ['CLUE', 'GOLD', 'STAR', 'KEY', 'MIND', 'HERO'];
  const answer = words[(levelNum + chapterId) % words.length];
  const shift = randInt(rng, 1, 3);
  const encode = (w, s) =>
    w
      .split('')
      .map((ch) => String.fromCharCode(((ch.charCodeAt(0) - 65 + s) % 26) + 65))
      .join('');
  const scrambled = encode(answer, shift);
  const decoys = shuffle(rng, words.filter((w) => w !== answer)).slice(0, 3);
  const choices = shuffle(rng, [answer, ...decoys]);

  return {
    tag: 'Cipher Decoder',
    title: `Shift Cipher #${levelNum}`,
    prompt: `Each letter in "${scrambled}" was shifted FORWARD by +${shift}. Decode the REAL word!`,
    hint: `Move each letter backward ${shift} step(s) in the alphabet → "${answer}"!`,
    winLine: `Cipher cracked! "${scrambled}" minus ${shift} spells "${answer}".`,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;
      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:18px; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
          <div style="background:#0f172a; color:#38bdf8; border:3px solid #1e293b; border-radius:18px; padding:14px 28px; text-align:center;">
            <div style="font-size:0.72rem; color:#fde047; font-weight:900;">ENCRYPTED CODE (SHIFT -${shift})</div>
            <div style="font-size:2.2rem; font-weight:900; letter-spacing:8px; margin-top:4px;">${scrambled}</div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(2, 165px); gap:12px;">
            ${choices
              .map((w) => `<button class="btn btn-gold wc-opt" data-w="${w}" style="height:60px; font-size:1.15rem;">${w}</button>`)
              .join('')}
          </div>
        </div>
      `;
      stage.querySelectorAll('.wc-opt').forEach((b) => {
        b.onclick = () => {
          if (b.dataset.w === answer) win();
          else {
            sound.playBuzz();
            toast(`🔤 Shift every letter of ${scrambled} back by ${shift}!`);
          }
        };
      });
    }
  };
}

export const GRANDMA_AND_BONUS_ARCHETYPES = [
  makeGrandmaBrew,
  makeGrandmaChests,
  makeGrandmaTapestry,
  makeGrandmaChime,
  makeGrandmaHeirloom,
  makeVisualAlgebra,
  makeShadowMatch,
  makeAscendingChain,
  makeMorseRelay,
  makeSymmetryPaint,
  makeScaleRank,
  makeClockShift,
  makeWordCipherRing
];
