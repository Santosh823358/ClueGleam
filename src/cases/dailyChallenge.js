function hashDate(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getTodayDateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

const DAILY_BANK = [
  {
    tag: 'Daily IQ',
    title: 'Missing Number Vault',
    prompt: 'What number replaces "?" to unlock today’s Daily Safe?',
    questionBox: '2 → 6 → 12 → 20 → 30 → ?',
    options: ['38', '40', '42', '44'],
    answer: '42',
    hint: 'Notice the gaps: +4, +6, +8, +10... so add +12 to 30!',
    winLine: 'Sharp! +4, +6, +8, +10, +12 gives 42!'
  },
  {
    tag: 'Daily IQ',
    title: 'Clockwork Riddle',
    prompt: 'If 3 cats catch 3 mice in 3 minutes, how many minutes does 1 cat need for 1 mouse?',
    questionBox: '3 Cats : 3 Mice = 3 Mins  |  1 Cat : 1 Mouse = ?',
    options: ['1 min', '3 mins', '6 mins', '9 mins'],
    answer: '3 mins',
    hint: 'Each cat works in parallel on its own mouse at the exact same time!',
    winLine: 'Classic trap avoided! All cats work simultaneously: 3 minutes.'
  },
  {
    tag: 'Daily IQ',
    title: 'Odd Symbol Out',
    prompt: 'Tap the ONE clock equation that follows the hidden pattern!',
    questionBox: '1+4=5  |  2+5=12  |  3+6=21  |  5+8=?',
    options: ['13', '34', '45', '53'],
    answer: '45',
    hint: 'Multiply the two numbers and add the first: A + B = (A × B) + A → (5 × 8) + 5!',
    winLine: 'Genius! (5 × 8) + 5 = 45!'
  },
  {
    tag: 'Daily IQ',
    title: 'Word Switch Trap',
    prompt: 'A farmer has 17 sheep. All but 9 run away. How many sheep are left?',
    questionBox: '17 Sheep • "All but 9" ran away → Remaining = ?',
    options: ['8', '9', '17', '0'],
    answer: '9',
    hint: 'Read carefully: "All BUT 9" means 9 stayed behind!',
    winLine: 'Gotcha! "All but 9" means 9 sheep stayed.'
  }
];

export function buildDailyPuzzle(dateKey = getTodayDateKey(), extraBank = []) {
  const bank = Array.isArray(extraBank) && extraBank.length > 0 ? [...DAILY_BANK, ...extraBank] : DAILY_BANK;
  const idx = hashDate(`CLUEGLEAM-DAILY-${dateKey}`) % bank.length;
  const tpl = bank[idx];

  return {
    id: `daily-${dateKey}`,
    isDaily: true,
    dateKey,
    tag: tpl.tag,
    title: tpl.title,
    prompt: tpl.prompt,
    hint: tpl.hint,
    winLine: tpl.winLine,
    mount(ctx) {
      const { stage, sound, toast, win } = ctx;

      stage.innerHTML = `
        <div style="position:absolute; inset:0; padding:22px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px;">
          <div style="background:#fef08a; border:3.5px solid #1e293b; border-radius:18px; padding:18px 22px; font-size:1.25rem; font-weight:900; text-align:center; box-shadow:0 5px 0 #1e293b; width:100%; max-width:440px;">
            ${tpl.questionBox}
          </div>

          <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:14px; width:100%; max-width:360px;">
            ${tpl.options
              .map(
                (opt) => `<button class="btn btn-blue daily-opt" data-val="${opt}" style="height:58px; font-size:1.1rem;">${opt}</button>`
              )
              .join('')}
          </div>
        </div>
      `;

      stage.querySelectorAll('.daily-opt').forEach((btn) => {
        btn.onclick = () => {
          if (btn.dataset.val === tpl.answer) {
            win();
          } else {
            sound.playBuzz();
            btn.classList.remove('shake');
            void btn.offsetWidth;
            btn.classList.add('shake');
            toast('❌ Not quite! Think carefully before tapping.');
          }
        };
      });
    }
  };
}
