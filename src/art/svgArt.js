/**
 * Custom cartoon SVG vector art library for OUTSMART.
 * Consistent #1e293b ink outlines, highlights, and expressive styling.
 */

export const SVG_CAT = `
<svg viewBox="0 0 90 90" width="76" height="76">
  <ellipse cx="45" cy="82" rx="22" ry="5" fill="rgba(0,0,0,0.16)"/>
  <path d="M62 66c12 0 18-10 14-20" fill="none" stroke="#ea580c" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="45" cy="60" rx="22" ry="20" fill="#fb923c" stroke="#1e293b" stroke-width="3.5"/>
  <polygon points="24,36 22,14 38,26" fill="#fb923c" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <polygon points="66,36 68,14 52,26" fill="#fb923c" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <circle cx="45" cy="38" r="19" fill="#fdba74" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="38" cy="36" r="3.4" fill="#1e293b"/>
  <circle cx="52" cy="36" r="3.4" fill="#1e293b"/>
  <circle cx="39" cy="35" r="1.1" fill="#ffffff"/>
  <circle cx="53" cy="35" r="1.1" fill="#ffffff"/>
  <polygon points="45,42 42,39 48,39" fill="#f43f5e"/>
  <path d="M40 45q5 4 10 0" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
  <line x1="20" y1="38" x2="31" y2="40" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
  <line x1="20" y1="43" x2="31" y2="43" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
  <line x1="70" y1="38" x2="59" y2="40" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
  <line x1="70" y1="43" x2="59" y2="43" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
</svg>`;

export function svgSuspect(variant) {
  const configs = {
    riya: { hair: '#1e293b', skin: '#f1c27d', shirt: '#ec4899', brow: 'M32 34h10 M48 34h10', mouth: 'M38 50q7 4 14 0' },
    aarav: { hair: '#0f172a', skin: '#ffdbac', shirt: '#3b82f6', brow: 'M31 32l10 3 M59 32l-10 3', mouth: 'M39 51q6-3 12 0' },
    kabir: { hair: '#292524', skin: '#c68642', shirt: '#10b981', brow: 'M32 34h10 M48 34h10', mouth: 'M39 50h12' }
  }[variant];

  return `
  <svg viewBox="0 0 90 100" width="76" height="84">
    <path d="M18 96c0-18 12-28 27-28s27 10 27 28z" fill="${configs.shirt}" stroke="#1e293b" stroke-width="3.5"/>
    <circle cx="45" cy="40" r="22" fill="${configs.skin}" stroke="#1e293b" stroke-width="3.5"/>
    <path d="M23 36c2-15 14-22 22-22s20 7 22 22c-6-6-13-8-22-8s-16 2-22 8z" fill="${configs.hair}" stroke="#1e293b" stroke-width="3"/>
    <path d="${configs.brow}" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="37" cy="41" r="3.2" fill="#1e293b"/>
    <circle cx="53" cy="41" r="3.2" fill="#1e293b"/>
    <path d="${configs.mouth}" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
  </svg>`;
}

export const SVG_CAP = `
<svg viewBox="0 0 80 50" width="70" height="44">
  <path d="M14 34c0-16 12-26 26-26s24 10 24 26z" fill="#ef4444" stroke="#1e293b" stroke-width="3.5"/>
  <path d="M10 34h62c4 0 5 6-2 7H14c-6 0-7-7-4-7z" fill="#dc2626" stroke="#1e293b" stroke-width="3"/>
  <circle cx="40" cy="8" r="4" fill="#fef08a" stroke="#1e293b" stroke-width="2.5"/>
</svg>`;

export const SVG_GYM_BAG = `
<svg viewBox="0 0 80 60" width="68" height="52">
  <path d="M26 20v-6c0-5 6-8 14-8s14 3 14 8v6" fill="none" stroke="#1e293b" stroke-width="4"/>
  <rect x="12" y="20" width="56" height="32" rx="12" fill="#8b5cf6" stroke="#1e293b" stroke-width="3.5"/>
  <line x1="22" y1="34" x2="58" y2="34" stroke="#ddd6fe" stroke-width="3" stroke-linecap="round"/>
</svg>`;

export const SVG_BOOK = `
<svg viewBox="0 0 70 70" width="58" height="58">
  <rect x="14" y="10" width="44" height="52" rx="6" fill="#0ea5e9" stroke="#1e293b" stroke-width="3.5"/>
  <rect x="14" y="10" width="11" height="52" rx="3" fill="#0284c7" stroke="#1e293b" stroke-width="3"/>
  <rect x="31" y="20" width="20" height="10" rx="2" fill="#fef08a" stroke="#1e293b" stroke-width="2"/>
</svg>`;

export const SVG_COIN = `
<svg viewBox="0 0 60 60" width="52" height="52">
  <circle cx="30" cy="30" r="24" fill="#f59e0b" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="30" cy="30" r="17" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>
  <text x="30" y="36" text-anchor="middle" font-size="20" font-weight="900" fill="#78350f">$</text>
</svg>`;

export const SVG_BANANA = `
<svg viewBox="0 0 70 60" width="58" height="50">
  <path d="M14 42c16 10 38 2 44-24 2-6-5-8-8-2-6 18-20 24-32 18-6-2-9 4-4 8z" fill="#fde047" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <rect x="49" y="10" width="6" height="8" rx="2" fill="#78350f" stroke="#1e293b" stroke-width="2"/>
</svg>`;

export const SVG_COMB = `
<svg viewBox="0 0 80 46" width="68" height="40">
  <rect x="8" y="8" width="64" height="12" rx="6" fill="#ec4899" stroke="#1e293b" stroke-width="3"/>
  ${[14, 22, 30, 38, 46, 54, 62]
    .map((x) => `<rect x="${x}" y="19" width="4" height="18" rx="2" fill="#f472b6" stroke="#1e293b" stroke-width="2"/>`)
    .join('')}
</svg>`;

export const SVG_HEADPHONES = `
<svg viewBox="0 0 90 70" width="84" height="64">
  <path d="M18 44v-8c0-15 12-26 27-26s27 11 27 26v8" fill="none" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>
  <path d="M18 44v-8c0-15 12-26 27-26s27 11 27 26v8" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
  <rect x="8" y="34" width="16" height="26" rx="7" fill="#0284c7" stroke="#1e293b" stroke-width="3"/>
  <rect x="66" y="34" width="16" height="26" rx="7" fill="#0284c7" stroke="#1e293b" stroke-width="3"/>
</svg>`;

export const SVG_SLEEPER = `
<svg viewBox="0 0 120 90" width="108" height="80">
  <circle cx="60" cy="46" r="30" fill="#ffdbac" stroke="#1e293b" stroke-width="3.5"/>
  <path d="M31 40c4-16 16-24 29-24s25 8 29 24c-8-6-18-8-29-8s-21 2-29 8z" fill="#334155" stroke="#1e293b" stroke-width="3"/>
  <path d="M40 46q6 5 12 0 M68 46q6 5 12 0" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="60" cy="60" rx="6" ry="5" fill="#fb7185" stroke="#1e293b" stroke-width="2.5"/>
</svg>`;

export const SVG_GHOST = `
<svg viewBox="0 0 90 105" width="84" height="98">
  <path d="M18 86V46c0-18 12-32 27-32s27 14 27 32v40l-9-8-9 8-9-8-9 8-9-8-9 8z" fill="#f8fafc" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <ellipse cx="36" cy="46" rx="4.5" ry="6" fill="#1e293b"/>
  <ellipse cx="54" cy="46" rx="4.5" ry="6" fill="#1e293b"/>
  <ellipse cx="45" cy="59" rx="5" ry="6" fill="#1e293b"/>
</svg>`;

export const SVG_TORTOISE = `
<svg viewBox="0 0 90 65" width="76" height="55">
  <ellipse cx="44" cy="42" rx="26" ry="18" fill="#16a34a" stroke="#1e293b" stroke-width="3.5"/>
  <path d="M24 42c6-12 34-12 40 0" fill="none" stroke="#14532d" stroke-width="2.5"/>
  <circle cx="72" cy="36" r="10" fill="#86efac" stroke="#1e293b" stroke-width="3"/>
  <circle cx="75" cy="34" r="2.2" fill="#1e293b"/>
  <rect x="24" y="52" width="10" height="8" rx="3" fill="#86efac" stroke="#1e293b" stroke-width="2.5"/>
  <rect x="52" y="52" width="10" height="8" rx="3" fill="#86efac" stroke="#1e293b" stroke-width="2.5"/>
</svg>`;

export const SVG_HARE = `
<svg viewBox="0 0 90 75" width="76" height="64">
  <ellipse cx="42" cy="50" rx="22" ry="14" fill="#e2e8f0" stroke="#1e293b" stroke-width="3.5"/>
  <ellipse cx="52" cy="18" rx="6" ry="15" transform="rotate(-12 52 18)" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>
  <ellipse cx="62" cy="18" rx="6" ry="15" transform="rotate(8 62 18)" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>
  <circle cx="62" cy="38" r="13" fill="#f8fafc" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="67" cy="36" r="2.6" fill="#1e293b"/>
  <circle cx="74" cy="40" r="2.5" fill="#fb7185"/>
  <circle cx="19" cy="48" r="6" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
</svg>`;

export const SVG_VAULT = `
<svg viewBox="0 0 220 240" width="210" height="230">
  <rect x="10" y="10" width="200" height="220" rx="28" fill="#475569" stroke="#1e293b" stroke-width="5"/>
  <rect x="26" y="26" width="168" height="188" rx="20" fill="#64748b" stroke="#1e293b" stroke-width="4"/>
  <circle cx="110" cy="120" r="56" fill="#94a3b8" stroke="#1e293b" stroke-width="4"/>
  <circle cx="110" cy="120" r="42" fill="#fbbf24" stroke="#1e293b" stroke-width="4"/>
  <line x1="110" y1="78" x2="110" y2="162" stroke="#1e293b" stroke-width="5"/>
  <line x1="68" y1="120" x2="152" y2="120" stroke="#1e293b" stroke-width="5"/>
  <circle cx="110" cy="120" r="18" fill="#1e293b"/>
</svg>`;

export const SVG_MAGNIFIER = `
<svg viewBox="0 0 70 70" width="56" height="56">
  <line x1="42" y1="42" x2="60" y2="60" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
  <circle cx="28" cy="28" r="18" fill="rgba(186,230,253,0.45)" stroke="#1e293b" stroke-width="4"/>
  <path d="M18 20a11 11 0 0 1 12-6" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
</svg>`;

export function svgPotion(color, label) {
  return `
  <svg viewBox="0 0 64 80" width="54" height="68">
    <rect x="24" y="6" width="16" height="10" rx="3" fill="#b45309" stroke="#1e293b" stroke-width="2.5"/>
    <path d="M22 16h20v12l12 22c4 8-2 20-12 20H22c-10 0-16-12-12-20l12-22z" fill="#e2e8f0" stroke="#1e293b" stroke-width="3"/>
    <path d="M14 48h36l4 6c2 6-3 13-11 13H21c-8 0-13-7-11-13z" fill="${color}"/>
    <text x="32" y="59" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">${label}</text>
  </svg>`;
}
