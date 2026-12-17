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

export const SVG_SUN = `
<svg viewBox="0 0 90 90" width="76" height="76" class="anim-spin-slow">
  <g stroke="#f59e0b" stroke-width="5" stroke-linecap="round">
    <line x1="45" y1="6" x2="45" y2="16"/><line x1="45" y1="74" x2="45" y2="84"/>
    <line x1="6" y1="45" x2="16" y2="45"/><line x1="74" y1="45" x2="84" y2="45"/>
    <line x1="17" y1="17" x2="24" y2="24"/><line x1="66" y1="66" x2="73" y2="73"/>
    <line x1="73" y1="17" x2="66" y2="24"/><line x1="24" y1="66" x2="17" y2="73"/>
  </g>
  <circle cx="45" cy="45" r="21" fill="#fde047" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="38" cy="42" r="2.5" fill="#1e293b"/><circle cx="52" cy="42" r="2.5" fill="#1e293b"/>
  <path d="M39 50q6 5 12 0" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;

export function svgCloud(dark = false) {
  const fill = dark ? '#475569' : '#ffffff';
  const shade = dark ? '#334155' : '#e2e8f0';
  return `
  <svg viewBox="0 0 120 75" width="112" height="70">
    <path d="M26 58h68c12 0 20-8 20-18s-8-18-19-18c-3-11-13-18-26-18-13 0-24 8-27 20-12 1-21 9-21 20 0 8 5 14 15 14z" fill="${fill}" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M26 52h68c7 0 12-3 15-8H14c2 5 6 8 12 8z" fill="${shade}"/>
    ${dark ? '<polygon points="56,56 48,71 58,71 52,82 70,63 59,63" fill="#fde047" stroke="#1e293b" stroke-width="2"/>' : ''}
  </svg>`;
}

export function svgFlower(bloom = false) {
  if (!bloom) {
    return `
    <svg viewBox="0 0 90 110" width="84" height="102">
      <ellipse cx="45" cy="100" rx="22" ry="6" fill="rgba(0,0,0,0.14)"/>
      <path d="M45 98V56q0-14 16-18" fill="none" stroke="#65a30d" stroke-width="6" stroke-linecap="round"/>
      <path d="M45 78q-14-6-16-14q12 0 16 14z" fill="#84cc16" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="62" cy="40" r="14" fill="#fb7185" stroke="#1e293b" stroke-width="3"/>
      <path d="M56 38l4 4 M64 38l-4 4" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;
  }
  return `
  <svg viewBox="0 0 100 115" width="92" height="106" class="anim-pop-bob">
    <ellipse cx="50" cy="105" rx="24" ry="6" fill="rgba(0,0,0,0.14)"/>
    <line x1="50" y1="103" x2="50" y2="48" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
    <path d="M50 82q16-10 22-4q-6 12-22 4z" fill="#4ade80" stroke="#1e293b" stroke-width="2.5"/>
    <path d="M50 74q-16-10-22-4q6 12 22 4z" fill="#4ade80" stroke="#1e293b" stroke-width="2.5"/>
    ${[0, 45, 90, 135, 180, 225, 270, 315]
      .map((deg) => `<ellipse cx="50" cy="18" rx="9" ry="15" transform="rotate(${deg} 50 38)" fill="#fde047" stroke="#1e293b" stroke-width="2.5"/>`)
      .join('')}
    <circle cx="50" cy="38" r="16" fill="#92400e" stroke="#1e293b" stroke-width="3"/>
    <circle cx="44" cy="36" r="2.5" fill="#fef08a"/><circle cx="56" cy="36" r="2.5" fill="#fef08a"/>
    <path d="M44 43q6 5 12 0" fill="none" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`;
}

export function svgDuck(baby = false) {
  const s = baby ? 48 : 74;
  return `
  <svg viewBox="0 0 80 75" width="${s}" height="${Math.round(s * 0.92)}">
    <ellipse cx="38" cy="50" rx="22" ry="15" fill="${baby ? '#fde047' : '#f8fafc'}" stroke="#1e293b" stroke-width="3.5"/>
    <circle cx="52" cy="26" r="14" fill="${baby ? '#fde047' : '#16a34a'}" stroke="#1e293b" stroke-width="3.5"/>
    <polygon points="64,24 76,28 64,32" fill="#f97316" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="56" cy="23" r="2.8" fill="#1e293b"/><circle cx="57" cy="22" r="1" fill="#ffffff"/>
    <path d="M26 48q10-6 18 2" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}

export const SVG_BUSH = `
<svg viewBox="0 0 130 90" width="122" height="84">
  <circle cx="38" cy="54" r="24" fill="#22c55e" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="92" cy="54" r="24" fill="#22c55e" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="65" cy="38" r="28" fill="#4ade80" stroke="#1e293b" stroke-width="3.5"/>
  <rect x="20" y="54" width="90" height="22" rx="10" fill="#16a34a" stroke="#1e293b" stroke-width="3"/>
</svg>`;

export const SVG_CAR = `
<svg viewBox="0 0 120 70" width="112" height="65">
  <path d="M16 42l10-18c3-6 9-10 16-10h34c8 0 14 4 18 10l12 18z" fill="#ef4444" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <rect x="10" y="34" width="100" height="20" rx="9" fill="#dc2626" stroke="#1e293b" stroke-width="3.5"/>
  <polygon points="34,20 56,20 56,34 26,34" fill="#bae6fd" stroke="#1e293b" stroke-width="2.5"/>
  <polygon points="62,20 82,20 90,34 62,34" fill="#bae6fd" stroke="#1e293b" stroke-width="2.5"/>
  <circle cx="34" cy="55" r="11" fill="#1e293b"/><circle cx="34" cy="55" r="5" fill="#cbd5e1"/>
  <circle cx="86" cy="55" r="11" fill="#1e293b"/><circle cx="86" cy="55" r="5" fill="#cbd5e1"/>
</svg>`;

export const SVG_CANDLE = `
<svg viewBox="0 0 70 95" width="64" height="86">
  <path class="anim-flicker" d="M35 6c8 10 11 18 6 24-3 4-9 4-12 0-5-6-2-14 6-24z" fill="#f97316" stroke="#1e293b" stroke-width="2.5"/>
  <path class="anim-flicker" d="M35 14c4 6 5 11 2 14-2 2-4 2-6 0-3-3-1-8 4-14z" fill="#fde047"/>
  <line x1="35" y1="30" x2="35" y2="36" stroke="#1e293b" stroke-width="3"/>
  <rect x="20" y="36" width="30" height="48" rx="7" fill="#fef3c7" stroke="#1e293b" stroke-width="3.5"/>
  <path d="M20 42c6 6 12-4 18 4c4 4 8 0 12-4" fill="none" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>
</svg>`;

export const SVG_DIAMOND = `
<svg viewBox="0 0 80 70" width="72" height="64">
  <polygon points="20,12 60,12 74,30 40,62 6,30" fill="#38bdf8" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <polygon points="20,12 40,30 60,12" fill="#bae6fd" stroke="#1e293b" stroke-width="2"/>
  <polygon points="6,30 40,30 40,62" fill="#0284c7" opacity="0.45"/>
</svg>`;

export const SVG_HAMMER = `
<svg viewBox="0 0 84 84" width="74" height="74">
  <rect x="38" y="32" width="12" height="44" rx="5" fill="#b45309" stroke="#1e293b" stroke-width="3.5" transform="rotate(-32 44 54)"/>
  <rect x="18" y="14" width="44" height="22" rx="7" fill="#94a3b8" stroke="#1e293b" stroke-width="3.5" transform="rotate(-32 40 25)"/>
</svg>`;

export function svgOwl(asleep = false) {
  return `
  <svg viewBox="0 0 100 105" width="94" height="98" class="${asleep ? '' : 'anim-pop-bob'}">
    <ellipse cx="50" cy="60" rx="30" ry="34" fill="#92400e" stroke="#1e293b" stroke-width="4"/>
    <ellipse cx="50" cy="68" rx="19" ry="22" fill="#fef3c7" stroke="#1e293b" stroke-width="2.5"/>
    <polygon points="26,32 22,16 40,26" fill="#78350f" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="74,32 78,16 60,26" fill="#78350f" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="38" cy="42" r="12" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
    <circle cx="62" cy="42" r="12" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
    ${
      asleep
        ? '<path d="M32 42q6 5 12 0 M56 42q6 5 12 0" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>'
        : '<circle cx="38" cy="42" r="5" fill="#1e293b"/><circle cx="62" cy="42" r="5" fill="#1e293b"/><circle cx="39" cy="40" r="1.8" fill="#ffffff"/><circle cx="63" cy="40" r="1.8" fill="#ffffff"/>'
    }
    <polygon points="50,48 45,56 55,56" fill="#f59e0b" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
  </svg>`;
}

export const SVG_ELEPHANT = `
<svg viewBox="0 0 110 90" width="98" height="80">
  <ellipse cx="52" cy="52" rx="32" ry="24" fill="#94a3b8" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="76" cy="38" r="18" fill="#cbd5e1" stroke="#1e293b" stroke-width="3.5"/>
  <ellipse cx="62" cy="38" rx="11" ry="15" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
  <path d="M92 40c8 2 10 16 4 22c-3 3-8 1-7-4" fill="none" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
  <path d="M92 40c8 2 10 16 4 22c-3 3-8 1-7-4" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
  <circle cx="81" cy="34" r="3" fill="#1e293b"/>
  <rect x="30" y="68" width="12" height="14" rx="4" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
  <rect x="58" y="68" width="12" height="14" rx="4" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
</svg>`;

export const SVG_MOUSE = `
<svg viewBox="0 0 70 55" width="58" height="46">
  <circle cx="24" cy="20" r="9" fill="#cbd5e1" stroke="#1e293b" stroke-width="3"/>
  <circle cx="36" cy="20" r="9" fill="#cbd5e1" stroke="#1e293b" stroke-width="3"/>
  <ellipse cx="38" cy="34" rx="18" ry="12" fill="#e2e8f0" stroke="#1e293b" stroke-width="3"/>
  <circle cx="48" cy="32" r="2.2" fill="#1e293b"/>
  <circle cx="56" cy="35" r="2.6" fill="#fb7185"/>
  <path d="M20 38c-10 4-14-4-10-10" fill="none" stroke="#fb7185" stroke-width="3" stroke-linecap="round"/>
</svg>`;

export function svgRobot(label, panelColor = '#38bdf8') {
  return `
  <svg viewBox="0 0 90 95" width="76" height="80">
    <line x1="45" y1="8" x2="45" y2="20" stroke="#1e293b" stroke-width="3.5"/>
    <circle cx="45" cy="7" r="5" fill="#fde047" stroke="#1e293b" stroke-width="2.5"/>
    <rect x="20" y="20" width="50" height="34" rx="10" fill="#cbd5e1" stroke="#1e293b" stroke-width="3.5"/>
    <rect x="28" y="28" width="34" height="14" rx="6" fill="#0f172a"/>
    <circle cx="37" cy="35" r="3.2" fill="${panelColor}"/><circle cx="53" cy="35" r="3.2" fill="${panelColor}"/>
    <rect x="24" y="56" width="42" height="32" rx="8" fill="#94a3b8" stroke="#1e293b" stroke-width="3.5"/>
    <text x="45" y="76" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">${label}</text>
  </svg>`;
}

export const SVG_GOLDFISH = `
<svg viewBox="0 0 80 60" width="72" height="54" class="anim-pop-bob">
  <polygon points="18,30 4,18 8,30 4,42" fill="#fb923c" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="42" cy="30" rx="24" ry="15" fill="#f97316" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="54" cy="26" r="3.5" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
  <circle cx="55" cy="26" r="1.5" fill="#1e293b"/>
  <path d="M56 35q4 3 8 0" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
</svg>`;

export function svgLedNode(on = false) {
  const fill = on ? '#22c55e' : '#ef4444';
  const hi = on ? '#bbf7d0' : '#fecaca';
  return `
  <svg viewBox="0 0 56 56" width="44" height="44">
    <circle cx="28" cy="28" r="22" fill="#0f172a" stroke="#1e293b" stroke-width="3"/>
    <circle cx="28" cy="28" r="16" fill="${fill}" stroke="#1e293b" stroke-width="2.5"/>
    <path d="M19 22a11 11 0 0 1 13-6" fill="none" stroke="${hi}" stroke-width="3.2" stroke-linecap="round"/>
  </svg>`;
}

export const SVG_BOULDER = `
<svg viewBox="0 0 120 100" width="110" height="92">
  <polygon points="22,82 14,50 32,20 74,14 104,42 98,82" fill="#94a3b8" stroke="#1e293b" stroke-width="4.5" stroke-linejoin="round"/>
  <polygon points="22,82 48,74 74,82 98,82 104,42 82,58" fill="#64748b" opacity="0.55"/>
  <path d="M46 24l8 18-10 14 10 16" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M76 34l-10 14" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
</svg>`;

export const SVG_EMERALD = `
<svg viewBox="0 0 80 80" width="72" height="72" class="anim-pop-bob">
  <polygon points="26,10 54,10 68,28 54,68 26,68 12,28" fill="#10b981" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
  <polygon points="28,22 52,22 58,34 40,56 22,34" fill="#6ee7b7" stroke="#1e293b" stroke-width="2.5"/>
</svg>`;

export const SVG_ANT = `
<svg viewBox="0 0 70 60" width="54" height="46">
  <ellipse cx="18" cy="34" rx="9" ry="7" fill="#dc2626" stroke="#1e293b" stroke-width="2.8"/>
  <circle cx="34" cy="30" r="7" fill="#b91c1c" stroke="#1e293b" stroke-width="2.8"/>
  <circle cx="48" cy="27" r="7" fill="#dc2626" stroke="#1e293b" stroke-width="2.8"/>
  <circle cx="51" cy="25" r="1.8" fill="#ffffff"/>
  <path d="M52 21l7-8M47 21l4-9M28 36l-6 11M35 37v11M42 36l6 11" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;

export const SVG_DOG = `
<svg viewBox="0 0 80 70" width="66" height="58">
  <ellipse cx="40" cy="40" rx="22" ry="18" fill="#fbbf24" stroke="#1e293b" stroke-width="3.5"/>
  <ellipse cx="18" cy="34" rx="7" ry="13" fill="#b45309" stroke="#1e293b" stroke-width="3" transform="rotate(12 18 34)"/>
  <ellipse cx="62" cy="34" rx="7" ry="13" fill="#b45309" stroke="#1e293b" stroke-width="3" transform="rotate(-12 62 34)"/>
  <circle cx="33" cy="35" r="3" fill="#1e293b"/><circle cx="47" cy="35" r="3" fill="#1e293b"/>
  <ellipse cx="40" cy="44" rx="5" ry="3.5" fill="#1e293b"/>
  <path d="M35 49q5 5 10 0" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;

export const SVG_YOUTUBE_LOGO = `
<svg viewBox="0 0 28 20" width="26" height="19" style="display:block; flex-shrink:0;" aria-hidden="true">
  <rect x="0.5" y="0.5" width="27" height="19" rx="5.5" fill="#FF0000"/>
  <polygon points="11,5.5 11,14.5 19,10" fill="#FFFFFF"/>
</svg>`;

export function svgGoldCoin(label, variant = 'default', size = 44) {
  const palette = {
    L: { outer: '#0ea5e9', inner: '#7dd3fc', rim: '#0369a1', ink: '#0f172a' },
    R: { outer: '#8b5cf6', inner: '#c4b5fd', rim: '#5b21b6', ink: '#0f172a' },
    pick: { outer: '#f43f5e', inner: '#fda4af', rim: '#be123c', ink: '#ffffff' },
    default: { outer: '#f59e0b', inner: '#fde047', rim: '#b45309', ink: '#78350f' }
  }[variant] || { outer: '#f59e0b', inner: '#fde047', rim: '#b45309', ink: '#78350f' };

  return `
  <svg viewBox="0 0 56 56" width="${size}" height="${size}" style="display:block; pointer-events:none;">
    <circle cx="28" cy="28" r="24" fill="${palette.outer}" stroke="#1e293b" stroke-width="3.5"/>
    <circle cx="28" cy="28" r="18.5" fill="${palette.inner}" stroke="${palette.rim}" stroke-width="2.2" stroke-dasharray="4 2"/>
    <path d="M16 20a14 14 0 0 1 18-6" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="2.6" stroke-linecap="round"/>
    <text x="28" y="33.5" text-anchor="middle" font-size="14" font-weight="900" font-family="Nunito, Segoe UI, sans-serif" fill="${palette.ink}">${label}</text>
  </svg>`;
}

export function svgBossCrown(size = 24) {
  return `
  <svg viewBox="0 0 36 30" width="${size}" height="${Math.round(size * 0.83)}" style="display:inline-block; vertical-align:middle; flex-shrink:0;" aria-hidden="true">
    <path d="M4 23L2 9l9 6 7-11 7 11 9-6-2 14z" fill="#fbbf24" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>
    <rect x="4" y="22" width="28" height="5" rx="2.2" fill="#f59e0b" stroke="#1e293b" stroke-width="2.4"/>
    <circle cx="18" cy="5" r="2.2" fill="#ef4444" stroke="#1e293b" stroke-width="1.4"/>
    <circle cx="9" cy="17" r="1.8" fill="#38bdf8"/>
    <circle cx="18" cy="16" r="2.1" fill="#ef4444"/>
    <circle cx="27" cy="17" r="1.8" fill="#10b981"/>
  </svg>`;
}

export const SVG_CRATE = `
<svg viewBox="0 0 80 80" width="66" height="66" style="pointer-events:none;">
  <rect x="10" y="10" width="60" height="60" rx="10" fill="#d97706" stroke="#1e293b" stroke-width="3.5"/>
  <rect x="18" y="18" width="44" height="44" rx="5" fill="#f59e0b" stroke="#1e293b" stroke-width="2.5"/>
  <line x1="18" y1="18" x2="62" y2="62" stroke="#92400e" stroke-width="4"/>
  <line x1="62" y1="18" x2="18" y2="62" stroke="#92400e" stroke-width="4"/>
</svg>`;

export const SVG_TV_PROP = `
<svg viewBox="0 0 80 76" width="68" height="64" style="pointer-events:none;">
  <line x1="30" y1="16" x2="20" y2="6" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
  <line x1="50" y1="16" x2="60" y2="6" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
  <rect x="10" y="16" width="60" height="46" rx="10" fill="#475569" stroke="#1e293b" stroke-width="3.5"/>
  <rect x="17" y="23" width="36" height="32" rx="6" fill="#bae6fd" stroke="#1e293b" stroke-width="2.5"/>
  <circle cx="61" cy="31" r="3.5" fill="#fbbf24" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="61" cy="43" r="3.5" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8"/>
</svg>`;

export const SVG_SUITCASE = `
<svg viewBox="0 0 80 72" width="66" height="60" style="pointer-events:none;">
  <path d="M29 20v-6c0-4 5-7 11-7s11 3 11 7v6" fill="none" stroke="#1e293b" stroke-width="4"/>
  <rect x="12" y="20" width="56" height="42" rx="10" fill="#0ea5e9" stroke="#1e293b" stroke-width="3.5"/>
  <line x1="25" y1="20" x2="25" y2="62" stroke="#1e293b" stroke-width="3"/>
  <line x1="55" y1="20" x2="55" y2="62" stroke="#1e293b" stroke-width="3"/>
  <rect x="22" y="34" width="6" height="10" rx="2" fill="#fde047" stroke="#1e293b" stroke-width="2"/>
  <rect x="52" y="34" width="6" height="10" rx="2" fill="#fde047" stroke="#1e293b" stroke-width="2"/>
</svg>`;

export const SVG_KEY_GOLD = `
<svg viewBox="0 0 70 46" width="52" height="36" style="pointer-events:none;">
  <circle cx="20" cy="23" r="13" fill="#fbbf24" stroke="#1e293b" stroke-width="3.5"/>
  <circle cx="20" cy="23" r="5" fill="#fef9c3" stroke="#1e293b" stroke-width="2.2"/>
  <path d="M32 23h28v8h-6v-4h-6v4h-6v-8z" fill="#fbbf24" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
</svg>`;

export function svgVoltageGlyph(on = false) {
  return on
    ? `<svg viewBox="0 0 32 32" width="26" height="26" style="pointer-events:none;"><polygon points="18,2 7,18 16,18 13,30 25,14 16,14" fill="#fde047" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/></svg>`
    : `<svg viewBox="0 0 32 32" width="24" height="24" style="pointer-events:none;"><circle cx="16" cy="16" r="10" fill="none" stroke="#64748b" stroke-width="3"/><circle cx="16" cy="16" r="3" fill="#64748b"/></svg>`;
}

export function svgMemPadIcon(kind) {
  if (kind === 0) {
    return `<svg viewBox="0 0 40 40" width="34" height="34" style="pointer-events:none;"><polygon points="20,4 36,20 20,36 4,20" fill="#e0f2fe" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/></svg>`;
  }
  if (kind === 1) {
    return `<svg viewBox="0 0 40 40" width="34" height="34" style="pointer-events:none;"><polygon points="20,4 25,14 36,15 28,23 30,35 20,29 10,35 12,23 4,15 15,14" fill="#fef9c3" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/></svg>`;
  }
  if (kind === 2) {
    return `<svg viewBox="0 0 40 40" width="34" height="34" style="pointer-events:none;"><polygon points="20,6 35,33 5,33" fill="#ffe4e6" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/></svg>`;
  }
  return `<svg viewBox="0 0 40 40" width="34" height="34" style="pointer-events:none;"><circle cx="20" cy="20" r="13" fill="#dcfce7" stroke="#1e293b" stroke-width="3"/></svg>`;
}

export const SVG_COOKIE_JAR = `
<svg viewBox="0 0 64 64" width="44" height="44" style="pointer-events:none; flex-shrink:0;">
  <rect x="20" y="6" width="24" height="10" rx="4" fill="#b45309" stroke="#1e293b" stroke-width="2.8"/>
  <rect x="14" y="15" width="36" height="43" rx="12" fill="#e0f2fe" stroke="#1e293b" stroke-width="3"/>
  <path d="M21 22v28" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
  <circle cx="26" cy="49" r="2.2" fill="#d97706"/>
  <circle cx="34" cy="51" r="1.8" fill="#92400e"/>
  <circle cx="39" cy="48" r="2" fill="#d97706"/>
</svg>`;

export function svgBatteryIcon(charged = false) {
  return charged
    ? `<svg viewBox="0 0 64 42" width="54" height="36" style="pointer-events:none;"><rect x="6" y="7" width="46" height="28" rx="7" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/><rect x="52" y="14" width="6" height="14" rx="2.5" fill="#94a3b8"/><rect x="11" y="12" width="11" height="18" rx="3" fill="#4ade80"/><rect x="24" y="12" width="11" height="18" rx="3" fill="#4ade80"/><rect x="37" y="12" width="10" height="18" rx="3" fill="#4ade80"/></svg>`
    : `<svg viewBox="0 0 64 42" width="54" height="36" style="pointer-events:none;"><rect x="6" y="7" width="46" height="28" rx="7" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/><rect x="52" y="14" width="6" height="14" rx="2.5" fill="#94a3b8"/><rect x="11" y="12" width="7" height="18" rx="2.5" fill="#f43f5e"/><polygon points="33,10 26,22 31,22 29,32 37,19 32,19" fill="#fde047"/></svg>`;
}

export const SVG_PLUG = `
<svg viewBox="0 0 56 44" width="42" height="34" style="pointer-events:none;">
  <rect x="6" y="10" width="28" height="24" rx="7" fill="#0284c7" stroke="#1e293b" stroke-width="3"/>
  <rect x="34" y="14" width="14" height="5" rx="2.2" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2"/>
  <rect x="34" y="25" width="14" height="5" rx="2.2" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2"/>
  <path d="M12 18h14" stroke="#bae6fd" stroke-width="2.8" stroke-linecap="round"/>
</svg>`;

export const SVG_SPONGE = `
<svg viewBox="0 0 84 56" width="72" height="48" style="pointer-events:none;">
  <rect x="6" y="10" width="72" height="36" rx="14" fill="#facc15" stroke="#1e293b" stroke-width="3.5"/>
  <rect x="10" y="34" width="64" height="10" rx="5" fill="#ea580c" opacity="0.85"/>
  <circle cx="24" cy="21" r="4" fill="#ca8a04" opacity="0.55"/>
  <circle cx="44" cy="25" r="5" fill="#ca8a04" opacity="0.5"/>
  <circle cx="62" cy="19" r="3.5" fill="#ca8a04" opacity="0.55"/>
  <circle cx="16" cy="8" r="5" fill="#ffffff" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="68" cy="7" r="4" fill="#ffffff" stroke="#38bdf8" stroke-width="2"/>
</svg>`;

export const SVG_PEBBLE = `
<svg viewBox="0 0 76 62" width="66" height="54" style="pointer-events:none;">
  <polygon points="16,48 10,30 24,14 52,12 66,30 60,48" fill="#94a3b8" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
  <polygon points="24,14 40,26 52,12" fill="#cbd5e1" opacity="0.8"/>
  <path d="M26 36l12-6 10 8" fill="none" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;

export function svgGrandma(mood = 'wise', size = 76) {
  const smile =
    mood === 'happy'
      ? 'M34 52q11 8 22 0'
      : mood === 'hmm'
        ? 'M38 53h14'
        : 'M36 52q9 5 18 0';
  return `
  <svg viewBox="0 0 90 98" width="${size}" height="${Math.round(size * 1.09)}" style="pointer-events:none; flex-shrink:0;">
    <circle cx="45" cy="15" r="11" fill="#e2e8f0" stroke="#1e293b" stroke-width="3"/>
    <path d="M16 94c0-20 12-30 29-30s29 10 29 30z" fill="#a855f7" stroke="#1e293b" stroke-width="3.5"/>
    <path d="M24 68l21 20 21-20" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <circle cx="45" cy="42" r="23" fill="#fde68a" stroke="#1e293b" stroke-width="3.5"/>
    <path d="M22 38c2-15 13-22 23-22s21 7 23 22c-7-5-14-7-23-7s-16 2-23 7z" fill="#f1f5f9" stroke="#1e293b" stroke-width="3"/>
    <circle cx="36" cy="42" r="7" fill="rgba(255,255,255,0.45)" stroke="#92400e" stroke-width="2.4"/>
    <circle cx="54" cy="42" r="7" fill="rgba(255,255,255,0.45)" stroke="#92400e" stroke-width="2.4"/>
    <line x1="43" y1="42" x2="47" y2="42" stroke="#92400e" stroke-width="2.4"/>
    <circle cx="36" cy="42" r="2.2" fill="#1e293b"/>
    <circle cx="54" cy="42" r="2.2" fill="#1e293b"/>
    <circle cx="45" cy="47" r="2.2" fill="#fb7185"/>
    <path d="${smile}" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`;
}

export const SVG_CAULDRON = `
<svg viewBox="0 0 110 100" width="96" height="88" style="pointer-events:none;">
  <path d="M36 18c0-6 6-8 4-13 M55 16c0-6 6-8 4-13 M74 18c0-6 6-8 4-13" fill="none" stroke="#a855f7" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
  <ellipse cx="55" cy="36" rx="34" ry="9" fill="#0d9488" stroke="#1e293b" stroke-width="3"/>
  <path d="M21 36c-3 28 8 46 34 46s37-18 34-46z" fill="#334155" stroke="#1e293b" stroke-width="3.5"/>
  <ellipse cx="55" cy="36" rx="37" ry="8" fill="none" stroke="#1e293b" stroke-width="3.5"/>
  <ellipse cx="55" cy="36" rx="28" ry="5" fill="#2dd4bf" opacity="0.8"/>
  <path d="M32 78l-6 12 M78 78l6 12" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
  <polygon points="55,48 58,55 66,56 60,61 62,68 55,64 48,68 50,61 44,56 52,55" fill="#fde047" stroke="#1e293b" stroke-width="2"/>
</svg>`;

export function svgHerbBadge(kind, size = 44) {
  const map = {
    tulsi: `<circle cx="28" cy="28" r="22" fill="#dcfce7" stroke="#1e293b" stroke-width="3"/><path d="M18 36c2-14 14-20 24-20 0 12-8 22-24 20z" fill="#22c55e" stroke="#1e293b" stroke-width="2.5"/><line x1="18" y1="36" x2="36" y2="20" stroke="#14532d" stroke-width="2"/>`,
    saffron: `<circle cx="28" cy="28" r="22" fill="#fef3c7" stroke="#1e293b" stroke-width="3"/><path d="M28 40v-18 M28 32c-7-6-10-12-8-18 M28 32c7-6 10-12 8-18" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>`,
    ginger: `<circle cx="28" cy="28" r="22" fill="#ffedd5" stroke="#1e293b" stroke-width="3"/><ellipse cx="26" cy="31" rx="11" ry="8" fill="#d97706" stroke="#1e293b" stroke-width="2.5"/><circle cx="37" cy="24" r="6" fill="#f59e0b" stroke="#1e293b" stroke-width="2.5"/>`,
    moon: `<circle cx="28" cy="28" r="22" fill="#e0e7ff" stroke="#1e293b" stroke-width="3"/><path d="M33 14a13 13 0 1 0 10 21 10 10 0 0 1-10-21z" fill="#fde047" stroke="#1e293b" stroke-width="2.4"/>`,
    lotus: `<circle cx="28" cy="28" r="22" fill="#fce7f3" stroke="#1e293b" stroke-width="3"/><ellipse cx="28" cy="27" rx="7" ry="13" fill="#ec4899" stroke="#1e293b" stroke-width="2.2"/><ellipse cx="20" cy="31" rx="6" ry="10" transform="rotate(-24 20 31)" fill="#f472b6" stroke="#1e293b" stroke-width="2"/><ellipse cx="36" cy="31" rx="6" ry="10" transform="rotate(24 36 31)" fill="#f472b6" stroke="#1e293b" stroke-width="2"/>`,
    ember: `<circle cx="28" cy="28" r="22" fill="#fee2e2" stroke="#1e293b" stroke-width="3"/><path d="M28 12c7 8 10 14 7 21a9 9 0 0 1-14 0c-3-7 0-13 7-21z" fill="#f97316" stroke="#1e293b" stroke-width="2.4"/><circle cx="28" cy="31" r="4" fill="#fde047"/>`
  };
  return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" style="pointer-events:none; display:block;">${map[kind] || map.tulsi}</svg>`;
}

export function svgOrnateChest(color = '#b45309', open = false) {
  return `
  <svg viewBox="0 0 90 76" width="78" height="66" style="pointer-events:none;">
    <rect x="12" y="${open ? 28 : 22}" width="66" height="42" rx="10" fill="${color}" stroke="#1e293b" stroke-width="3.5"/>
    <path d="M12 ${open ? 20 : 28}h66v10H12z" fill="#fbbf24" stroke="#1e293b" stroke-width="3"/>
    <rect x="38" y="34" width="14" height="16" rx="4" fill="#fde047" stroke="#1e293b" stroke-width="2.8"/>
    <circle cx="45" cy="41" r="2.5" fill="#1e293b"/>
    ${open ? '<circle cx="45" cy="18" r="9" fill="#fde047" stroke="#1e293b" stroke-width="2.5"/>' : ''}
  </svg>`;
}

export function svgGrandmaBell() {
  return `
  <svg viewBox="0 0 80 80" width="68" height="68" style="pointer-events:none;">
    <circle cx="40" cy="13" r="5" fill="#b45309" stroke="#1e293b" stroke-width="2.8"/>
    <path d="M40 16c-15 0-22 14-24 32l-6 10h60l-6-10c-2-18-9-32-24-32z" fill="#fbbf24" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="40" cy="64" r="7" fill="#d97706" stroke="#1e293b" stroke-width="3"/>
    <path d="M30 28c-3 6-4 14-4 18" fill="none" stroke="#fef9c3" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}

export function svgMandalaRune(rot = 0, accent = '#0ea5e9', matched = false) {
  return `
  <svg viewBox="0 0 64 64" width="54" height="54" style="pointer-events:none; transform:rotate(${rot}deg); transition:transform 0.2s ease;">
    <rect x="6" y="6" width="52" height="52" rx="12" fill="${matched ? '#dcfce7' : '#fef3c7'}" stroke="#1e293b" stroke-width="3"/>
    <path d="M32 10v44 M10 32h22" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="32" cy="32" r="8" fill="#fde047" stroke="#1e293b" stroke-width="2.5"/>
    <polygon points="32,8 37,17 27,17" fill="#ef4444" stroke="#1e293b" stroke-width="1.8"/>
  </svg>`;
}

export function svgSagaLandmark(chapterId, slot = 'top') {
  const idx = typeof slot === 'number' ? slot : slot === 'top' ? 0 : slot === 'mid' ? 1 : 2;
  if (chapterId === 1) {
    if (idx === 0) {
      // Cozy Ancient Grandma Lantern Cottage with smoke curl & warm glow window
      return `<svg viewBox="0 0 110 105" width="94" height="90" aria-hidden="true">
        <ellipse cx="55" cy="96" rx="40" ry="7" fill="rgba(21,128,61,0.22)"/>
        <path d="M68 18c2-6 8-7 6-12" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="4" stroke-linecap="round"/>
        <rect x="64" y="18" width="11" height="18" rx="3" fill="#b45309" stroke="#1e293b" stroke-width="2.6"/>
        <rect x="26" y="46" width="58" height="44" rx="10" fill="#fef3c7" stroke="#1e293b" stroke-width="3.2"/>
        <polygon points="18,48 55,18 92,48" fill="#ea580c" stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round"/>
        <polygon points="26,44 55,21 84,44" fill="#fb923c" opacity="0.55"/>
        <rect x="46" y="60" width="18" height="30" rx="6" fill="#78350f" stroke="#1e293b" stroke-width="2.6"/>
        <circle cx="60" cy="75" r="2.2" fill="#fde047"/>
        <circle cx="36" cy="65" r="6" fill="#fde047" stroke="#1e293b" stroke-width="2.4"/>
        <circle cx="74" cy="65" r="6" fill="#fde047" stroke="#1e293b" stroke-width="2.4"/>
        <circle cx="55" cy="36" r="5" fill="#fef08a" stroke="#1e293b" stroke-width="2"/>
        <circle cx="24" cy="87" r="7" fill="#22c55e" stroke="#1e293b" stroke-width="2.2"/>
        <circle cx="86" cy="87" r="7" fill="#4ade80" stroke="#1e293b" stroke-width="2.2"/>
        <circle cx="24" cy="84" r="2.5" fill="#fb7185"/>
        <circle cx="86" cy="84" r="2.5" fill="#facc15"/>
      </svg>`;
    }
    if (idx === 1) {
      // Glowing Detective Gazebo / Oak Grove
      return `<svg viewBox="0 0 110 105" width="90" height="86" aria-hidden="true">
        <ellipse cx="55" cy="94" rx="34" ry="7" fill="rgba(21,128,61,0.2)"/>
        <rect x="47" y="54" width="16" height="38" rx="5" fill="#92400e" stroke="#1e293b" stroke-width="3"/>
        <circle cx="55" cy="40" r="24" fill="#22c55e" stroke="#1e293b" stroke-width="3.2"/>
        <circle cx="38" cy="44" r="15" fill="#4ade80" stroke="#1e293b" stroke-width="2.8"/>
        <circle cx="72" cy="44" r="15" fill="#16a34a" stroke="#1e293b" stroke-width="2.8"/>
        <circle cx="46" cy="32" r="4" fill="#fde047"/>
        <circle cx="64" cy="38" r="3.5" fill="#fde047"/>
        <circle cx="54" cy="47" r="3.5" fill="#fb7185"/>
      </svg>`;
    }
    // Signpost + Glowing Meadow Lantern
    return `<svg viewBox="0 0 100 100" width="84" height="84" aria-hidden="true">
      <ellipse cx="50" cy="90" rx="28" ry="6" fill="rgba(21,128,61,0.22)"/>
      <rect x="46" y="24" width="8" height="64" rx="3" fill="#78350f" stroke="#1e293b" stroke-width="2.8"/>
      <polygon points="22,30 70,30 78,38 70,46 22,46" fill="#fde047" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/>
      <polygon points="78,52 32,52 24,60 32,68 78,68" fill="#38bdf8" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="50" cy="20" r="9" fill="#fef08a" stroke="#1e293b" stroke-width="2.6"/>
      <circle cx="50" cy="20" r="4" fill="#f59e0b"/>
    </svg>`;
  }
  if (chapterId === 2) {
    if (idx === 0) {
      // Brass Clockwork Lighthouse with radiant light beam
      return `<svg viewBox="0 0 110 105" width="90" height="86" aria-hidden="true">
        <polygon points="64,22 108,10 108,36" fill="#fef08a" opacity="0.55"/>
        <ellipse cx="48" cy="94" rx="32" ry="7" fill="rgba(15,23,42,0.18)"/>
        <polygon points="34,90 62,90 56,34 40,34" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>
        <polygon points="37,68 59,68 58,54 38,54" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
        <rect x="36" y="18" width="24" height="16" rx="4" fill="#fbbf24" stroke="#1e293b" stroke-width="3"/>
        <polygon points="33,18 48,7 63,18" fill="#0284c7" stroke="#1e293b" stroke-width="3"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 100 100" width="84" height="84" aria-hidden="true">
      <circle cx="50" cy="50" r="30" fill="#fbbf24" stroke="#1e293b" stroke-width="3.4" stroke-dasharray="11 5"/>
      <circle cx="50" cy="50" r="18" fill="#fef3c7" stroke="#1e293b" stroke-width="3"/>
      <circle cx="50" cy="50" r="6" fill="#0284c7" stroke="#1e293b" stroke-width="2.2"/>
    </svg>`;
  }
  if (chapterId === 3) {
    if (idx === 0) {
      // Crystal Observatory Dome + Telescope Spire
      return `<svg viewBox="0 0 110 105" width="90" height="86" aria-hidden="true">
        <ellipse cx="55" cy="93" rx="34" ry="7" fill="rgba(49,46,129,0.22)"/>
        <rect x="28" y="54" width="54" height="36" rx="8" fill="#e0e7ff" stroke="#1e293b" stroke-width="3.2"/>
        <path d="M28 54a27 27 0 0 1 54 0z" fill="#6366f1" stroke="#1e293b" stroke-width="3.2"/>
        <rect x="64" y="22" width="24" height="10" rx="4" transform="rotate(-32 64 22)" fill="#facc15" stroke="#1e293b" stroke-width="2.6"/>
        <circle cx="55" cy="72" r="9" fill="#38bdf8" stroke="#1e293b" stroke-width="2.6"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 96 96" width="82" height="82" aria-hidden="true">
      <polygon points="48,10 74,44 60,84 36,84 22,44" fill="#818cf8" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="48,10 60,44 48,84 36,44" fill="#c7d2fe" opacity="0.72"/>
      <polygon points="22,44 48,44 74,44" stroke="#ffffff" stroke-width="2" opacity="0.5"/>
    </svg>`;
  }
  // Chapter 4: Grandmaster Citadel Castle Spire
  return `<svg viewBox="0 0 110 105" width="92" height="88" aria-hidden="true">
    <ellipse cx="55" cy="95" rx="36" ry="7" fill="rgba(15,23,42,0.35)"/>
    <rect x="24" y="38" width="62" height="52" rx="8" fill="#fef08a" stroke="#1e293b" stroke-width="3.4"/>
    <polygon points="18,38 55,12 92,38" fill="#9333ea" stroke="#1e293b" stroke-width="3.4" stroke-linejoin="round"/>
    <rect x="44" y="58" width="22" height="32" rx="8" fill="#1e1b4b" stroke="#1e293b" stroke-width="2.8"/>
    <circle cx="55" cy="46" r="7" fill="#f43f5e" stroke="#1e293b" stroke-width="2.4"/>
    <polygon points="55,4 58,12 52,12" fill="#facc15"/>
  </svg>`;
}

export function svgSagaSkyDecor(chapterId) {
  const palettes = {
    1: { skyGlow: '#fde68a', mtnFar: '#5eead4', mtnMid: '#2dd4bf', hillBack: '#34d399', hillFront: '#10b981', spark: '#fef08a' },
    2: { skyGlow: '#fed7aa', mtnFar: '#38bdf8', mtnMid: '#0ea5e9', hillBack: '#14b8a6', hillFront: '#0f766e', spark: '#fde047' },
    3: { skyGlow: '#e9d5ff', mtnFar: '#818cf8', mtnMid: '#6366f1', hillBack: '#4f46e5', hillFront: '#312e81', spark: '#bae6fd' },
    4: { skyGlow: '#f5d0fe', mtnFar: '#6d28d9', mtnMid: '#5b21b6', hillBack: '#4c1d95', hillFront: '#2e1065', spark: '#fde047' }
  };
  const p = palettes[chapterId] || palettes[1];
  const cloudFill = chapterId >= 3 ? 'rgba(224,231,255,0.22)' : 'rgba(255,255,255,0.58)';
  return `
    <svg class="saga-sky-hills" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <circle cx="320" cy="48" r="46" fill="${p.skyGlow}" opacity="0.28"/>
      <circle cx="320" cy="48" r="24" fill="${p.skyGlow}" opacity="0.45"/>
      <path d="M36 42c0-10 9-18 21-18 8 0 15 4 18 11 9 1 16 7 16 15 0 8-7 15-16 15H41c-9 0-16-6-16-14 0-5 5-9 11-9z" fill="${cloudFill}"/>
      <path d="M242 64c0-9 8-15 18-15 7 0 13 4 16 10 8 1 14 6 14 13 0 7-6 13-14 13h-30c-8 0-14-5-14-12 0-4 4-8 10-9z" fill="${cloudFill}"/>
      <path d="M0 150 Q75 102 155 138 T315 118 T400 136 L400 320 L0 320 Z" fill="${p.mtnFar}" opacity="0.34"/>
      <path d="M0 184 Q115 134 230 176 T400 158 L400 320 L0 320 Z" fill="${p.mtnMid}" opacity="0.38"/>
      <path d="M0 226 Q105 184 215 216 T400 202 L400 320 L0 320 Z" fill="${p.hillBack}" opacity="0.44"/>
      <path d="M0 264 Q130 232 260 258 T400 246 L400 320 L0 320 Z" fill="${p.hillFront}" opacity="0.46"/>
      <circle cx="58" cy="112" r="2.2" fill="${p.spark}" opacity="0.85"/>
      <circle cx="145" cy="76" r="2.6" fill="${p.spark}" opacity="0.75"/>
      <circle cx="290" cy="148" r="2.4" fill="${p.spark}" opacity="0.8"/>
      <circle cx="352" cy="196" r="2.8" fill="${p.spark}" opacity="0.75"/>
      <circle cx="82" cy="242" r="2.5" fill="${p.spark}" opacity="0.8"/>
    </svg>
  `;
}



