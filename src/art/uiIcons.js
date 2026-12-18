/**
 * ClueGleam Studio UI Icon Library
 * Hand-crafted glossy 3D vector game icons replacing flat system emojis
 * across navigation docks, menus, HUD pills, settings, and rewards.
 */

const wrap = (size, viewBox, body) =>
  `<span class="ui-ico" aria-hidden="true" style="width:${size}px;height:${size}px;"><svg viewBox="${viewBox}" width="${size}" height="${size}" fill="none" xmlns="http://www.w3.org/2000/svg">${body}</svg></span>`;

export function gameIcon(name, size = 20) {
  switch (name) {
    case 'home':
      return wrap(
        size,
        '0 0 32 32',
        `<defs><linearGradient id="cg-hm-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fb7185"/><stop offset="100%" stop-color="#e11d48"/></linearGradient></defs>
         <path d="M5 15L16 5L27 15V26.5C27 27.6 26.1 28.5 25 28.5H7C5.9 28.5 5 27.6 5 26.5V15Z" fill="#fef3c7" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
         <path d="M2.8 15.5L16 3.5L29.2 15.5" stroke="#1e293b" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
         <path d="M2.8 15.5L16 3.5L29.2 15.5" stroke="url(#cg-hm-r)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
         <rect x="12.5" y="18" width="7" height="10.5" rx="2.5" fill="#d97706" stroke="#1e293b" stroke-width="2"/>
         <circle cx="17.5" cy="23.5" r="0.9" fill="#fef08a"/>`
      );

    case 'map':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M4 7.5L11.5 4.5L20.5 8L28 5V24.5L20.5 27.5L11.5 24L4 27V7.5Z" fill="#bae6fd" stroke="#1e293b" stroke-width="2.3" stroke-linejoin="round"/>
         <path d="M11.5 4.5V24L20.5 27.5V8L11.5 4.5Z" fill="#86efac" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
         <path d="M8 17C10.5 13 13.5 18 16 15C18.5 12 22 14 24 11" stroke="#b45309" stroke-width="2.2" stroke-dasharray="2.5 2" stroke-linecap="round"/>
         <circle cx="23.5" cy="11" r="2.8" fill="#ef4444" stroke="#1e293b" stroke-width="1.8"/>`
      );

    case 'flask':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M12.5 4H19.5M13.5 4V11.5L6.5 23.8C5.4 25.8 6.8 28.2 9.1 28.2H22.9C25.2 28.2 26.6 25.8 25.5 23.8L18.5 11.5V4" fill="#e0f2fe" stroke="#1e293b" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
         <path d="M8.8 21.5H23.2L24.8 24.3C25.4 25.4 24.6 26.8 23.3 26.8H8.7C7.4 26.8 6.6 25.4 7.2 24.3L8.8 21.5Z" fill="#22c55e" stroke="#1e293b" stroke-width="1.6"/>
         <circle cx="14" cy="19" r="1.4" fill="#4ade80"/>
         <circle cx="17.8" cy="16" r="1.1" fill="#38bdf8"/>`
      );

    case 'book':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M4.5 7.5C4.5 6.4 5.4 5.5 6.5 5.5H13.5C15 5.5 16 6.7 16 8.2V26.5C16 25.2 14.8 24.5 13.5 24.5H6.5C5.4 24.5 4.5 23.6 4.5 22.5V7.5Z" fill="#93c5fd" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
         <path d="M27.5 7.5C27.5 6.4 26.6 5.5 25.5 5.5H18.5C17 5.5 16 6.7 16 8.2V26.5C16 25.2 17.2 24.5 18.5 24.5H25.5C26.6 24.5 27.5 23.6 27.5 22.5V7.5Z" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
         <path d="M19.5 11H24M19.5 15H24M8 11H12.5" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
         <path d="M21 5.5V11L22.8 9.6L24.5 11V5.5" fill="#facc15" stroke="#1e293b" stroke-width="1.4"/>`
      );

    case 'gear':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M13.6 3.5H18.4L19.2 6.8C20.2 7.1 21.1 7.6 21.9 8.3L25 7.1L27.4 11.3L24.8 13.5C25 14.4 25 15.6 24.8 16.5L27.4 18.7L25 22.9L21.9 21.7C21.1 22.4 20.2 22.9 19.2 23.2L18.4 26.5H13.6L12.8 23.2C11.8 22.9 10.9 22.4 10.1 21.7L7 22.9L4.6 18.7L7.2 16.5C7 15.6 7 14.4 7.2 13.5L4.6 11.3L7 7.1L10.1 8.3C10.9 7.6 11.8 7.1 12.8 6.8L13.6 3.5Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
         <circle cx="16" cy="15" r="4.5" fill="#38bdf8" stroke="#1e293b" stroke-width="2.2"/>`
      );

    case 'coin':
      return wrap(
        size,
        '0 0 32 32',
        `<defs><linearGradient id="cg-cn-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="55%" stop-color="#facc15"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs>
         <circle cx="16" cy="16" r="12.5" fill="url(#cg-cn-g)" stroke="#1e293b" stroke-width="2.4"/>
         <circle cx="16" cy="16" r="8.5" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>
         <path d="M16 11V21M13.5 13.5H18M14 18.5H18" stroke="#92400e" stroke-width="2.1" stroke-linecap="round"/>`
      );

    case 'brain':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M16 7C12.5 5.2 7.5 6.8 6.8 11C4.5 12.2 4.5 16.2 6.5 17.8C5.8 21.5 8.8 25 12.8 24.5C14 25.5 15.3 25.5 16 25C16.7 25.5 18 25.5 19.2 24.5C23.2 25 26.2 21.5 25.5 17.8C27.5 16.2 27.5 12.2 25.2 11C24.5 6.8 19.5 5.2 16 7Z" fill="#f9a8d4" stroke="#1e293b" stroke-width="2.3" stroke-linejoin="round"/>
         <path d="M16 7V24.5M10.5 11.5C12.2 11.5 13 13 12 14.5M21.5 11.5C19.8 11.5 19 13 20 14.5M10.5 19.2C12 18.5 13 19.5 12.8 20.8M21.5 19.2C20 18.5 19 19.5 19.2 20.8" stroke="#9d174d" stroke-width="1.8" stroke-linecap="round"/>`
      );

    case 'trophy':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M9 6H23V14C23 18.5 19.9 21.5 16 21.5C12.1 21.5 9 18.5 9 14V6Z" fill="#facc15" stroke="#1e293b" stroke-width="2.3" stroke-linejoin="round"/>
         <path d="M9 8.5H5.5C4.7 8.5 4 9.2 4 10V12.5C4 14.5 6 16 8.8 16M23 8.5H26.5C27.3 8.5 28 9.2 28 10V12.5C28 14.5 26 16 23.2 16" stroke="#1e293b" stroke-width="2.3" stroke-linecap="round"/>
         <path d="M16 21.5V25.5M11.5 26.5H20.5" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
         <path d="M13 10.5L16 14.5L19 10.5" stroke="#fef08a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
      );

    case 'flame':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M16.5 3.5C19.5 8 25 11.5 24.5 19C24.2 24.2 20.5 27.8 16 27.8C11.2 27.8 7.5 24 7.8 18.8C8 15 10.4 12.2 11.8 10.8C12 12.6 13.2 13.6 13.8 13.6C13 9.8 14.2 6.2 16.5 3.5Z" fill="#fb923c" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
         <path d="M16 15.5C18.2 17.8 19.6 20.2 19.2 22.8C18.8 24.8 17.4 25.8 15.8 25.8C13.8 25.8 12.6 24.3 12.8 22.2C13 20 14.5 18 16 15.5Z" fill="#fef08a"/>`
      );

    case 'key':
      return wrap(
        size,
        '0 0 32 32',
        `<circle cx="11" cy="15.5" r="6.5" fill="#fde047" stroke="#1e293b" stroke-width="2.3"/>
         <circle cx="10.2" cy="15.5" r="2.1" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
         <path d="M17.5 15.5H27.5M23 15.5V20.5M26.5 15.5V19.5" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
         <path d="M17.5 15.5H27.5M23 15.5V20.5M26.5 15.5V19.5" stroke="#facc15" stroke-width="1.2" stroke-linecap="round"/>`
      );

    case 'target':
      return wrap(
        size,
        '0 0 32 32',
        `<circle cx="16" cy="16" r="12" fill="#ef4444" stroke="#1e293b" stroke-width="2.3"/>
         <circle cx="16" cy="16" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>
         <circle cx="16" cy="16" r="4" fill="#ef4444"/>
         <path d="M26 6L17 15" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
         <path d="M22.5 5.5H26.5V9.5" stroke="#facc15" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
      );

    case 'gift':
      return wrap(
        size,
        '0 0 32 32',
        `<rect x="5.5" y="13.5" width="21" height="14" rx="2.5" fill="#fb7185" stroke="#1e293b" stroke-width="2.2"/>
         <rect x="4" y="9" width="24" height="5.5" rx="2" fill="#f43f5e" stroke="#1e293b" stroke-width="2.2"/>
         <rect x="13.8" y="9" width="4.4" height="18.5" fill="#fde047" stroke="#1e293b" stroke-width="1.8"/>
         <path d="M16 9C13 4.5 8.5 5.5 10.5 9M16 9C19 4.5 23.5 5.5 21.5 9" stroke="#1e293b" stroke-width="2.1" fill="#fde047" stroke-linecap="round"/>`
      );

    case 'wheel':
      return wrap(
        size,
        '0 0 32 32',
        `<circle cx="16" cy="16" r="12" fill="#fef08a" stroke="#1e293b" stroke-width="2.3"/>
         <path d="M16 4V28M4 16H28M7.5 7.5L24.5 24.5M24.5 7.5L7.5 24.5" stroke="#1e293b" stroke-width="1.8"/>
         <circle cx="16" cy="16" r="11" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="5 5"/>
         <circle cx="16" cy="16" r="4" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>`
      );

    case 'store':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M4.5 11.5L6.5 5.5H25.5L27.5 11.5C27.5 13.7 25.7 15.2 23.8 15.2C21.9 15.2 20.5 13.8 20.5 12C20.5 13.8 18.8 15.2 16 15.2C13.2 15.2 11.5 13.8 11.5 12C11.5 13.8 10.1 15.2 8.2 15.2C6.3 15.2 4.5 13.7 4.5 11.5Z" fill="#f97316" stroke="#1e293b" stroke-width="2.1" stroke-linejoin="round"/>
         <rect x="6.5" y="14.5" width="19" height="12.5" rx="2" fill="#fef3c7" stroke="#1e293b" stroke-width="2.2"/>
         <rect x="13" y="18.5" width="6" height="8.5" rx="1" fill="#38bdf8" stroke="#1e293b" stroke-width="1.8"/>`
      );

    case 'cloud':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M9.5 24.5H23.2C26.2 24.5 28.5 22.3 28.5 19.4C28.5 16.8 26.6 14.7 24 14.3C23.2 9.8 19.3 6.5 14.6 6.5C9.5 6.5 5.4 10.4 5.2 15.4C3.6 16.3 2.5 18 2.5 20C2.5 22.6 4.7 24.5 7.5 24.5H9.5Z" fill="#bae6fd" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
         <path d="M16 12.5V20.5M12.8 15.5L16 12.2L19.2 15.5" stroke="#0369a1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
      );

    case 'rocket':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M24.5 7.5C18.5 7.5 13.5 11.2 11 16.5L15.5 21C20.8 18.5 24.5 13.5 24.5 7.5Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
         <path d="M11 16.5L6.5 17.5L9.5 12.8L13.2 13.2M15.5 21L14.5 25.5L19.2 22.5L18.8 18.8" fill="#ef4444" stroke="#1e293b" stroke-width="1.9" stroke-linejoin="round"/>
         <circle cx="18.8" cy="13.2" r="2.3" fill="#38bdf8" stroke="#1e293b" stroke-width="1.7"/>
         <path d="M7.5 24.5L10.5 21.5" stroke="#f97316" stroke-width="2.6" stroke-linecap="round"/>`
      );

    case 'share':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M10.5 15L21 9.5M10.5 17L21 22.5" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
         <circle cx="22.5" cy="8.5" r="3.6" fill="#4ade80" stroke="#1e293b" stroke-width="2.1"/>
         <circle cx="8.5" cy="16" r="3.6" fill="#38bdf8" stroke="#1e293b" stroke-width="2.1"/>
         <circle cx="22.5" cy="23.5" r="3.6" fill="#facc15" stroke="#1e293b" stroke-width="2.1"/>`
      );

    case 'daily':
      return wrap(
        size,
        '0 0 32 32',
        `<rect x="5" y="6.5" width="22" height="20.5" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="2.2"/>
         <path d="M5 12H27V9.5C27 7.8 25.7 6.5 24 6.5H8C6.3 6.5 5 7.8 5 9.5V12Z" fill="#0ea5e9" stroke="#1e293b" stroke-width="2"/>
         <path d="M11 4V8M21 4V8" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
         <path d="M16 14.5L17.4 17.5L20.7 17.9L18.2 20.1L18.9 23.4L16 21.8L13.1 23.4L13.8 20.1L11.3 17.9L14.6 17.5L16 14.5Z" fill="#facc15" stroke="#1e293b" stroke-width="1.5"/>`
      );

    case 'duel':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M7 25L23 6.5L25.5 6.5L25.5 9L9 23M25 25L9 6.5L6.5 6.5L6.5 9L23 23" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
         <path d="M6.5 20.5L11.5 25.5M25.5 20.5L20.5 25.5" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round"/>
         <circle cx="16" cy="14" r="3" fill="#fb7185" stroke="#1e293b" stroke-width="1.8"/>`
      );

    case 'infinity':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M11 20.5C7.8 20.5 5.5 18.5 5.5 16C5.5 13.5 7.8 11.5 11 11.5C14.8 11.5 17.2 20.5 21 20.5C24.2 20.5 26.5 18.5 26.5 16C26.5 13.5 24.2 11.5 21 11.5C17.2 11.5 14.8 20.5 11 20.5Z" stroke="#1e293b" stroke-width="4.4" stroke-linecap="round"/>
         <path d="M11 20.5C7.8 20.5 5.5 18.5 5.5 16C5.5 13.5 7.8 11.5 11 11.5C14.8 11.5 17.2 20.5 21 20.5C24.2 20.5 26.5 18.5 26.5 16C26.5 13.5 24.2 11.5 21 11.5C17.2 11.5 14.8 20.5 11 20.5Z" stroke="#facc15" stroke-width="2.2" stroke-linecap="round"/>`
      );

    case 'globe':
      return wrap(
        size,
        '0 0 32 32',
        `<circle cx="16" cy="16" r="11.5" fill="#38bdf8" stroke="#1e293b" stroke-width="2.2"/>
         <ellipse cx="16" cy="16" rx="5.5" ry="11.5" fill="#4ade80" fill-opacity="0.45" stroke="#1e293b" stroke-width="1.8"/>
         <path d="M5 12.5H27M5 19.5H27" stroke="#1e293b" stroke-width="1.8"/>`
      );

    case 'soundOn':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M6 12.5H11L18 6.5V25.5L11 19.5H6V12.5Z" fill="#38bdf8" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
         <path d="M21.5 11.5C23.2 13 23.2 19 21.5 20.5M24.8 8.5C27.5 11.5 27.5 20.5 24.8 23.5" stroke="#0284c7" stroke-width="2.3" stroke-linecap="round"/>`
      );

    case 'soundOff':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M6 12.5H11L18 6.5V25.5L11 19.5H6V12.5Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
         <path d="M21.5 12.5L27 19.5M27 12.5L21.5 19.5" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>`
      );

    case 'musicOn':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M12.5 22.5V8.5L25 5.8V19.5" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
         <path d="M12.5 11.5L25 8.8" stroke="#8b5cf6" stroke-width="2.4"/>
         <circle cx="9.8" cy="23.2" r="3.4" fill="#a855f7" stroke="#1e293b" stroke-width="2"/>
         <circle cx="22.3" cy="20.2" r="3.4" fill="#38bdf8" stroke="#1e293b" stroke-width="2"/>`
      );

    case 'musicOff':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M12.5 22.5V8.5L25 5.8V19.5" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
         <circle cx="9.8" cy="23.2" r="3.2" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
         <path d="M6 6L26 26" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>`
      );

    case 'hapticsOn':
      return wrap(
        size,
        '0 0 32 32',
        `<rect x="10.5" y="5" width="11" height="22" rx="2.5" fill="#bae6fd" stroke="#1e293b" stroke-width="2.2"/>
         <path d="M6.5 10.5V21.5M4 13V19M25.5 10.5V21.5M28 13V19" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
         <circle cx="16" cy="23" r="1" fill="#1e293b"/>`
      );

    case 'hapticsOff':
      return wrap(
        size,
        '0 0 32 32',
        `<rect x="10.5" y="5" width="11" height="22" rx="2.5" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2"/>
         <path d="M6 7L26 25" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>`
      );

    case 'modeSky':
      return wrap(
        size,
        '0 0 32 32',
        `<circle cx="12.5" cy="12" r="5" fill="#facc15" stroke="#1e293b" stroke-width="2"/>
         <path d="M10.5 24H23.5C25.7 24 27.5 22.3 27.5 20.2C27.5 18.2 26 16.7 24 16.4C23.4 13.4 20.7 11.2 17.5 11.2C14.1 11.2 11.3 13.8 11 17.1C9.5 17.7 8.5 19.1 8.5 20.8C8.5 22.6 9.8 24 11.5 24H10.5Z" fill="#e0f2fe" stroke="#1e293b" stroke-width="2"/>`
      );

    case 'modeLight':
      return wrap(
        size,
        '0 0 32 32',
        `<circle cx="16" cy="16" r="6" fill="#fde047" stroke="#1e293b" stroke-width="2.2"/>
         <path d="M16 4V7.5M16 24.5V28M4 16H7.5M24.5 16H28M7.5 7.5L10 10M22 22L24.5 24.5M24.5 7.5L22 10M10 22L7.5 24.5" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round"/>`
      );

    case 'modeDark':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M22.5 20.2C16.8 20.2 12.5 15.8 12.5 10.2C12.5 8.1 13.1 6.2 14.2 4.6C8.8 5.5 4.8 10.1 4.8 15.8C4.8 22 9.8 27 16 27C21.2 27 25.6 23.4 26.8 18.6C25.5 19.6 24.1 20.2 22.5 20.2Z" fill="#facc15" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
         <circle cx="23.5" cy="9" r="1.4" fill="#38bdf8"/>`
      );

    case 'profile':
      return wrap(
        size,
        '0 0 32 32',
        `<circle cx="16" cy="11.5" r="5" fill="#fde047" stroke="#1e293b" stroke-width="2.2"/>
         <path d="M6.5 26.5C7.2 21.5 11.2 18.5 16 18.5C20.8 18.5 24.8 21.5 25.5 26.5" fill="#38bdf8" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>`
      );

    case 'shield':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M16 4L26 8V15.5C26 21.8 21.7 26.5 16 28C10.3 26.5 6 21.8 6 15.5V8L16 4Z" fill="#4ade80" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
         <path d="M11.5 16.2L14.5 19.2L20.8 12.8" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`
      );

    case 'info':
      return wrap(
        size,
        '0 0 32 32',
        `<circle cx="16" cy="16" r="11.5" fill="#38bdf8" stroke="#1e293b" stroke-width="2.2"/>
         <circle cx="16" cy="10.5" r="1.6" fill="#ffffff"/>
         <path d="M16 14.5V22" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>`
      );

    case 'trash':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M6.5 9.5H25.5M12.5 5.5H19.5M8.5 9.5L9.8 26.5H22.2L23.5 9.5" fill="#fecaca" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
         <path d="M13.5 14V22M18.5 14V22" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/>`
      );

    case 'lock':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M10.5 14V10.5C10.5 7.4 13 5 16 5C19 5 21.5 7.4 21.5 10.5V14" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
         <rect x="7" y="13.5" width="18" height="13.5" rx="3.5" fill="#facc15" stroke="#1e293b" stroke-width="2.2"/>
         <circle cx="16" cy="19.5" r="2" fill="#1e293b"/>`
      );

    case 'check':
      return wrap(
        size,
        '0 0 32 32',
        `<circle cx="16" cy="16" r="11.5" fill="#22c55e" stroke="#1e293b" stroke-width="2.2"/>
         <path d="M10.5 16.5L14.2 20.2L21.8 12.2" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`
      );

    case 'crown':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M4.5 23.5L6.5 10.5L12.5 16L16 8L19.5 16L25.5 10.5L27.5 23.5H4.5Z" fill="#facc15" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
         <circle cx="16" cy="18.5" r="1.8" fill="#ef4444"/>`
      );

    case 'medal1':
    case 'medal2':
    case 'medal3': {
      const fill = name === 'medal1' ? '#facc15' : name === 'medal2' ? '#e2e8f0' : '#f59e0b';
      const num = name === 'medal1' ? '1' : name === 'medal2' ? '2' : '3';
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M10 4L14 13H18L22 4" fill="#ef4444" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
         <circle cx="16" cy="20" r="8.5" fill="${fill}" stroke="#1e293b" stroke-width="2.2"/>
         <text x="16" y="23.5" text-anchor="middle" font-size="11" font-weight="900" fill="#1e293b">${num}</text>`
      );
    }

    case 'touch':
      return wrap(
        size,
        '0 0 32 32',
        `<circle cx="16" cy="10" r="6" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="3 2"/>
         <path d="M14 11V24.5L18.5 21L21 26L23.5 24.8L21 19.8L25.5 19L14 11Z" fill="#fde047" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>`
      );

    case 'hand':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M9 17V9.5C9 8.4 9.9 7.5 11 7.5C12.1 7.5 13 8.4 13 9.5V15V7.5C13 6.4 13.9 5.5 15 5.5C16.1 5.5 17 6.4 17 7.5V15V8.5C17 7.4 17.9 6.5 19 6.5C20.1 6.5 21 7.4 21 8.5V15.5V11C21 9.9 21.9 9 23 9C24.1 9 25 9.9 25 11V20.5C25 24.6 21.6 27.5 17.2 27.5H15C11.4 27.5 9 24.8 9 21V17Z" fill="#fef08a" stroke="#1e293b" stroke-width="2.1" stroke-linejoin="round"/>`
      );

    case 'torch':
      return wrap(
        size,
        '0 0 32 32',
        `<path d="M7 22L18 11L21 14L10 25L7 22Z" fill="#38bdf8" stroke="#1e293b" stroke-width="2.1" stroke-linejoin="round"/>
         <path d="M17.5 10.5L22.5 5.5L26.5 9.5L21.5 14.5" fill="#facc15" stroke="#1e293b" stroke-width="2.1" stroke-linejoin="round"/>
         <path d="M24 5L27 4M27.5 8L30 7.5" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>`
      );

    default:
      return wrap(size, '0 0 32 32', `<circle cx="16" cy="16" r="10" fill="#38bdf8" stroke="#1e293b" stroke-width="2.2"/>`);
  }
}
