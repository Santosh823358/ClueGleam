import { sanitizePlayerAvatar } from '../services/platform.js';

export const PRESET_AVATARS = [
  {
    id: 'preset:sleuth',
    label: 'Detective',
    bg: 'linear-gradient(135deg, #38bdf8, #1d4ed8)',
    svg: `<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#2563eb"/>
      <circle cx="40" cy="43" r="20" fill="#fde68a" stroke="#1e293b" stroke-width="3"/>
      <path d="M22 30 Q40 16 58 30 Z" fill="#92400e" stroke="#1e293b" stroke-width="3"/>
      <rect x="18" y="28" width="44" height="6" rx="3" fill="#78350f" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="33" cy="43" r="3" fill="#1e293b"/>
      <circle cx="47" cy="43" r="3" fill="#1e293b"/>
      <path d="M35 52 Q40 56 45 52" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="58" cy="54" r="9" fill="#e0f2fe" stroke="#1e293b" stroke-width="3"/>
      <line x1="65" y1="61" x2="72" y2="68" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'preset:spark',
    label: 'Brainiac',
    bg: 'linear-gradient(135deg, #fde047, #f59e0b)',
    svg: `<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#f59e0b"/>
      <path d="M40 14 C26 14 19 25 19 36 C19 45 26 51 29 57 L51 57 C54 51 61 45 61 36 C61 25 54 14 40 14Z" fill="#fef08a" stroke="#1e293b" stroke-width="3"/>
      <rect x="31" y="57" width="18" height="9" rx="3" fill="#94a3b8" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="33" cy="36" r="3.2" fill="#1e293b"/>
      <circle cx="47" cy="36" r="3.2" fill="#1e293b"/>
      <path d="M34 45 Q40 50 46 45" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      <line x1="40" y1="5" x2="40" y2="10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <line x1="14" y1="22" x2="19" y2="25" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <line x1="66" y1="22" x2="61" y2="25" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'preset:fox',
    label: 'Clever Fox',
    bg: 'linear-gradient(135deg, #fb923c, #ea580c)',
    svg: `<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#ea580c"/>
      <polygon points="18,16 32,28 20,40" fill="#fb923c" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="62,16 48,28 60,40" fill="#fb923c" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
      <path d="M18 36 Q40 22 62 36 Q60 62 40 65 Q20 62 18 36Z" fill="#fdba74" stroke="#1e293b" stroke-width="3"/>
      <path d="M21 44 Q32 60 40 64 Q48 60 59 44 Q40 52 21 44Z" fill="#fff7ed"/>
      <circle cx="32" cy="41" r="3.2" fill="#1e293b"/>
      <circle cx="48" cy="41" r="3.2" fill="#1e293b"/>
      <polygon points="36,52 44,52 40,57" fill="#1e293b"/>
    </svg>`
  },
  {
    id: 'preset:owl',
    label: 'Night Owl',
    bg: 'linear-gradient(135deg, #6366f1, #312e81)',
    svg: `<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#4338ca"/>
      <ellipse cx="40" cy="45" rx="22" ry="21" fill="#a78bfa" stroke="#1e293b" stroke-width="3"/>
      <circle cx="31" cy="39" r="9.5" fill="#fff" stroke="#1e293b" stroke-width="3"/>
      <circle cx="49" cy="39" r="9.5" fill="#fff" stroke="#1e293b" stroke-width="3"/>
      <circle cx="31" cy="39" r="4" fill="#1e293b"/>
      <circle cx="49" cy="39" r="4" fill="#1e293b"/>
      <polygon points="36,47 44,47 40,54" fill="#facc15" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <path d="M20 26 L29 30" stroke="#c4b5fd" stroke-width="4" stroke-linecap="round"/>
      <path d="M60 26 L51 30" stroke="#c4b5fd" stroke-width="4" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'preset:bot',
    label: 'Logic Bot',
    bg: 'linear-gradient(135deg, #34d399, #059669)',
    svg: `<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#059669"/>
      <line x1="40" y1="12" x2="40" y2="23" stroke="#1e293b" stroke-width="4"/>
      <circle cx="40" cy="11" r="4.5" fill="#facc15" stroke="#1e293b" stroke-width="2.5"/>
      <rect x="20" y="23" width="40" height="36" rx="11" fill="#e2e8f0" stroke="#1e293b" stroke-width="3"/>
      <rect x="26" y="31" width="28" height="14" rx="6" fill="#0f172a"/>
      <circle cx="34" cy="38" r="3.2" fill="#38bdf8"/>
      <circle cx="46" cy="38" r="3.2" fill="#38bdf8"/>
      <line x1="32" y1="51" x2="48" y2="51" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'preset:crown',
    label: 'Mastermind',
    bg: 'linear-gradient(135deg, #facc15, #ca8a04)',
    svg: `<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#ca8a04"/>
      <polygon points="16,54 20,25 32,39 40,21 48,39 60,25 64,54" fill="#fef08a" stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="16" y="54" width="48" height="9" rx="4" fill="#f59e0b" stroke="#1e293b" stroke-width="3"/>
      <circle cx="40" cy="43" r="4" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
      <circle cx="27" cy="47" r="3" fill="#38bdf8" stroke="#1e293b" stroke-width="2"/>
      <circle cx="53" cy="47" r="3" fill="#38bdf8" stroke="#1e293b" stroke-width="2"/>
    </svg>`
  },
  {
    id: 'preset:ninja',
    label: 'Shadow',
    bg: 'linear-gradient(135deg, #a855f7, #581c87)',
    svg: `<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#6b21a8"/>
      <circle cx="40" cy="43" r="22" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
      <rect x="21" y="33" width="38" height="14" rx="7" fill="#fde68a" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="33" cy="40" r="3.2" fill="#1e293b"/>
      <circle cx="47" cy="40" r="3.2" fill="#1e293b"/>
      <rect x="18" y="25" width="44" height="7" rx="3.5" fill="#ec4899" stroke="#0f172a" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: 'preset:star',
    label: 'Superstar',
    bg: 'linear-gradient(135deg, #ec4899, #be185d)',
    svg: `<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="#db2777"/>
      <polygon points="40,12 48,30 67,32 52,45 56,64 40,54 24,64 28,45 13,32 32,30" fill="#fde047" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="34" cy="39" r="2.8" fill="#1e293b"/>
      <path d="M43 39 Q46 36 49 39" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M35 46 Q40 50 45 46" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  }
];

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderAvatarHtml(rawAvatar, sizePx = 36, extraClass = '') {
  const safe = sanitizePlayerAvatar(rawAvatar);
  const preset = PRESET_AVATARS.find((p) => p.id === safe);
  const style = `width:${sizePx}px; height:${sizePx}px;`;
  if (preset) {
    return `<span class="cg-avatar ${extraClass}" style="${style}">${preset.svg}</span>`;
  }
  return `<span class="cg-avatar ${extraClass}" style="${style}"><img src="${safe}" alt="Player Avatar" /></span>`;
}

export function resizeImageFileToAvatarDataUrl(file, maxSize = 160) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected photo.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Selected file could not be decoded as an image.'));
      img.onload = () => {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const side = Math.min(w, h);
        const sx = Math.max(0, Math.floor((w - side) / 2));
        const sy = Math.max(0, Math.floor((h - side) / 2));
        const canvas = document.createElement('canvas');
        canvas.width = maxSize;
        canvas.height = maxSize;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, sx, sy, side, side, 0, 0, maxSize, maxSize);
        let dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        if (dataUrl.length > 120000) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.65);
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
