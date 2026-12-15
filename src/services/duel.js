import {
  mulberry32,
  shuffle,
  makeWordCipher,
  makeWireCut,
  makeOperatorTarget,
  makePairMatch,
  makeLogicLiar,
  makeClockTwist,
  makeGearLock,
  makeScaleAlgebra,
  makeConcentricRings,
  makeFlashlightSearch,
  makeDustScrub,
  makeLayerPeel,
  makeColorMixLab,
  makeMasterCodebreaker,
  makeMagicSumGrid,
  makeNumberBridgeLogic
} from '../cases/extraMechanics.js';
import {
  makeLightsOut,
  makeColorSafe,
  makeSpotOdd,
  makePatternVault,
  makeSwitchVoltage
} from '../cases/proceduralFactory.js';

export const DUEL_PUZZLE_COUNT = 3;
export const DUEL_MISTAKE_PENALTY_MS = 3000;
export const DUEL_SKIP_PENALTY_MS = 15000;
const DUEL_SALT = 'CLUEGLEAM-DUEL-2026';

const DUEL_ENGINES = [
  makeMasterCodebreaker,
  makeMagicSumGrid,
  makeNumberBridgeLogic,
  makeFlashlightSearch,
  makeDustScrub,
  makeLayerPeel,
  makeColorMixLab,
  makeSpotOdd,
  makeColorSafe,
  makePatternVault,
  makeWordCipher,
  makeWireCut,
  makeOperatorTarget,
  makeLogicLiar,
  makeClockTwist,
  makeGearLock,
  makeScaleAlgebra,
  makeConcentricRings,
  makePairMatch,
  makeSwitchVoltage,
  makeLightsOut
];

function duelHash(str) {
  let h = 2166136261 >>> 0;
  const input = `${DUEL_SALT}:${str}`;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

export function createRandomDuelSeed() {
  return Math.floor(100000 + Math.random() * 899999);
}

export function formatDuelTime(ms) {
  const safe = Math.max(0, Number(ms) || 0);
  return `${(safe / 1000).toFixed(1)}s`;
}

/**
 * Generates 3 fair, distinct, deterministic duel puzzles shared identically by both players.
 */
export function generateDuelDeck(seed, difficulty = 'mixed') {
  const cleanSeed = Math.max(1, Math.floor(Number(seed) || 100001));
  const rng = mulberry32(cleanSeed);
  const picked = shuffle(rng, DUEL_ENGINES).slice(0, DUEL_PUZZLE_COUNT);

  return picked.map((factory, idx) => {
    const tier =
      difficulty === 'easy'
        ? 1
        : difficulty === 'medium'
          ? 2
          : difficulty === 'hard'
            ? 4
            : Math.min(4, idx + 2);
    const roundSeed = mulberry32(cleanSeed * 7919 + (idx + 1) * 3571);
    const chapterNum = Math.min(4, tier);
    const puzzle = factory(roundSeed, chapterNum, idx + 1, tier);
    return {
      ...puzzle,
      id: `duel-${cleanSeed}-${idx + 1}`,
      isDuel: true,
      duelRound: idx + 1,
      duelTotal: DUEL_PUZZLE_COUNT
    };
  });
}

function toUrlSafeBase64(str) {
  const b64 = btoa(unescape(encodeURIComponent(str)));
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromUrlSafeBase64(b64u) {
  let b64 = b64u.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4) b64 += '=';
  return decodeURIComponent(escape(atob(b64)));
}

export function encodeDuelChallenge({ seed, diff = 'mixed', hostName = 'Player', hostAvatar = 'preset:sleuth', rawMs = 0, mistakes = 0 }) {
  const cleanPayload = {
    v: 1,
    s: Math.max(1, Math.floor(Number(seed) || 100001)),
    d: ['easy', 'medium', 'hard', 'mixed'].includes(diff) ? diff : 'mixed',
    n: String(hostName || 'Player').trim().slice(0, 16) || 'Player',
    a: String(hostAvatar || 'preset:sleuth').slice(0, 64),
    t: Math.max(100, Math.round(Number(rawMs) || 100)),
    m: Math.max(0, Math.floor(Number(mistakes) || 0))
  };
  const json = JSON.stringify(cleanPayload);
  const env = JSON.stringify({ p: cleanPayload, g: duelHash(json) });
  const code = `CGD1-${toUrlSafeBase64(env)}`;
  const url = `https://santosh823358.github.io/ClueGleam/?duel=${encodeURIComponent(code)}`;
  const scoreMs = cleanPayload.t + cleanPayload.m * DUEL_MISTAKE_PENALTY_MS;
  return { code, url, scoreMs };
}

export function decodeDuelChallenge(rawInput) {
  try {
    let token = String(rawInput || '').trim();
    if (!token) return { ok: false, error: 'Paste a valid Challenge Code or Link first.' };
    if (token.includes('duel=')) {
      const m = /[?&]duel=([^&\s]+)/.exec(token);
      if (m) token = decodeURIComponent(m[1]);
    }
    if (!token.startsWith('CGD1-')) {
      return { ok: false, error: 'Invalid Challenge format (must start with CGD1-).' };
    }
    const env = JSON.parse(fromUrlSafeBase64(token.slice(5)));
    if (!env || !env.p || typeof env.g !== 'string') {
      return { ok: false, error: 'Corrupted challenge payload.' };
    }
    const json = JSON.stringify(env.p);
    if (duelHash(json) !== env.g) {
      return { ok: false, error: 'Challenge signature verification failed.' };
    }
    const p = env.p;
    const rawMs = Math.max(100, Math.round(Number(p.t) || 100));
    const mistakes = Math.max(0, Math.floor(Number(p.m) || 0));
    return {
      ok: true,
      code: token,
      challenge: {
        seed: Math.max(1, Math.floor(Number(p.s) || 100001)),
        diff: ['easy', 'medium', 'hard', 'mixed'].includes(p.d) ? p.d : 'mixed',
        hostName: String(p.n || 'Friend').slice(0, 16),
        hostAvatar: String(p.a || 'preset:sleuth'),
        rawMs,
        mistakes,
        scoreMs: rawMs + mistakes * DUEL_MISTAKE_PENALTY_MS
      }
    };
  } catch {
    return { ok: false, error: 'Could not read that challenge code.' };
  }
}
