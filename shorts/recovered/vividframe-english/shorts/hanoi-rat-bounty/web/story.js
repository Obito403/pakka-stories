// "The Hanoi Rat Bounty" — 31-shot timeline, timed to voice/voice.wav (55.72 s, 1672 frames @ 30 fps).
// Shot boundaries come from STORYBOARD.md (word onsets from work/words.json, cuts 2–3 frames early).
import { M, clamp, lerp, ramp, camFromKeys, idle, blinkAt, q } from './motion.js';
import { GRATE, TUN, LEDGE_B, NOTICE, STEPS, FARM, FENCE_Z, OFFICE, DESK_Y } from './layout.js';

export const FPS = 30, TOTAL = 1672;
const F = (s) => Math.round(s * 30);
const ox = OFFICE[0];                // office x offset
const O = (x, y, z) => [ox + x, y, z]; // office-local -> world
const LB = TUN.floor;                // sewer ledge top

// ---------- shots ----------
const B = [0, 1.25, 2.70, 3.80, 5.10, 6.75, 8.15, 9.15, 10.95, 12.55, 14.15, 15.35, 16.70, 18.20, 19.30, 21.45, 23.95, 25.35, 27.30, 28.10, 29.85, 31.95, 33.20, 35.50, 37.45, 38.95, 40.90, 42.75, 45.20, 47.40, 51.00, 55.74];
const LOC = ['office', 'office', 'sewer', 'street', 'street', 'street', 'street', 'cut', 'sewer', 'plague', 'office', 'office', 'shaft', 'sewer', 'office', 'sewer', 'street', 'office', 'office', 'office', 'office', 'street', 'street', 'street', 'alley', 'pov', 'sewer', 'farm', 'street', 'office', 'office'];
export const SHOTS = LOC.map((loc, i) => ({ id: `S${String(i + 1).padStart(2, '0')}`, n: i + 1, a: F(B[i]), b: F(B[i + 1]) - 1, loc }));
SHOTS[SHOTS.length - 1].b = TOTAL - 1;
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

// ---------- light ----------
const STREET = { az: 125, el: 38, sun: '#fff0d6', sunI: 2.3, sky: '#d6e6f6', ground: '#a8946a', hemi: 1.15, fog: '#f3e3c8', fogNear: 45, fogFar: 260, skyTop: '#4f98e0', skyHor: '#fbe3bc', sat: 1.24, vig: 0.22, cardTint: '#ffffff' };
const SEWER = { sunI: 0, sky: '#7aa8a2', ground: '#2c3a34', hemi: 0.95, fog: '#14211f', fogNear: 4, fogFar: 26, skyTop: '#000000', skyHor: '#000000', sat: 1.2, vig: 0.38, cardTint: '#eadcc4', beam: 0.15 };
export const LIGHTS = {
  office: { az: 180, el: 24, sun: '#ffe2b0', sunI: 1.6, sky: '#fff2dc', ground: '#8a6a4a', hemi: 1.08, fog: '#e8dcc0', fogNear: 30, fogFar: 140, skyTop: '#9fc8f0', skyHor: '#fbe8c8', sat: 1.22, vig: 0.26, cardTint: '#fff6ea' },
  street: STREET, cut: { ...STREET, hemi: 1.35, fogNear: 60 },
  alley: { ...STREET, az: 15, el: 9, sun: '#ffb070', sunI: 2.6, hemi: 0.7, sky: '#9fb0d8', cardTint: '#f2dcc8', vig: 0.34 },
  pov: { ...STREET, hemi: 1.2 },
  sewer: SEWER, shaft: { ...SEWER, beam: 0.24 },
  plague: { ...SEWER, sky: '#7acf6a', ground: '#1e3a1e', fog: '#16301a', cardTint: '#b9e6a6', gain: '#d0ffc8', beam: 0.03, waterDeep: '#2a4a20', waterShal: '#4f8a3a' },
  farm: { az: 200, el: 16, sun: '#ffc88a', sunI: 2.4, sky: '#c8b8e4', ground: '#9a7a54', hemi: 1.05, fog: '#f4c99a', fogNear: 30, fogFar: 220, skyTop: '#5b7fd0', skyHor: '#ffcf94', cardTint: '#ffeedd', sat: 1.26, vig: 0.24 },
};
export const lightFor = (S, f) => {
  const L = { ...LIGHTS[S.loc] };
  if (S.n === 10) { const k = M.smooth(ramp(f, S.a, S.a + 14)); if (k < 1) { L.cardTint = '#d6e2bc'; L.sky = k > 0.5 ? L.sky : '#7aa8a2'; } }
  return L;
};

// ---------- cameras (absolute frames) ----------
const C = {};
const keys = (n, arr) => { const S = SHOTS[n - 1]; C[n] = arr.map((k) => ({ ...k, f: S.a + k.f })); };
const PAN = O(0.15 - 0.24, DESK_Y + 0.112, -0.05); // left (tail) pan of the scale
keys(1, [{ f: 0, pos: [PAN[0] + 0.03, 1.62, PAN[2] + 0.1], look: PAN, fov: 42 }, { f: 16, pos: [PAN[0] + 0.02, 1.32, PAN[2] + 0.07], look: PAN, fov: 40, ease: 'easeOut' }, { f: 37, pos: [PAN[0] + 0.02, 1.27, PAN[2] + 0.065], look: PAN, fov: 39 }]);
keys(2, [{ f: 0, pos: [ox + 0.55, 1.12, 2.4], look: [ox + 0.05, 1.05, 0], fov: 40 }, { f: 44, pos: [ox + 0.2, 1.12, 2.25], look: [ox - 0.05, 1.05, 0], fov: 39 }]);
keys(3, [{ f: 0, pos: [-4.5, LB + 0.18, 1.15], look: [-3.35, LB + 0.75, -0.3], fov: 50 }, { f: 33, pos: [-4.35, LB + 0.2, 1.05], look: [-3.35, LB + 0.8, -0.3], fov: 48 }]);
keys(4, [{ f: 0, pos: [0.95, 0.14, 2.35], look: [0.05, 0.02, 1.0], fov: 44 }, { f: 39, pos: [0.62, 0.12, 1.95], look: [0.05, 0.02, 1.0], fov: 42 }]);
keys(5, [{ f: 0, pos: [3.4, 3.9, 5.6], look: [0.3, 0.3, 0.9], fov: 42 }, { f: 49, pos: [4.2, 4.6, 6.8], look: [0.3, 0.3, 0.9], fov: 42 }]);
keys(6, [{ f: 0, pos: [-3, 18, 24], look: [24, 18, -6], fov: 50 }, { f: 7, pos: [-4, 17, 25], look: [6, 11, -8], fov: 50, ease: 'easeOut' }, { f: 42, pos: [-5, 6.5, 22], look: [1, 3.2, -6], fov: 48 }]);
keys(7, [{ f: 0, pos: [5.0, 0.55, -1.6], look: [6.2, 2.0, -4.85], fov: 44 }, { f: 30, pos: [5.25, 0.6, -2.0], look: [6.25, 2.05, -4.85], fov: 42 }]);
keys(8, [{ f: 0, pos: [-3.4, -1.9, 14.5], look: [-3.4, -2.7, 0], fov: 40 }, { f: 54, pos: [1.2, -1.9, 14.5], look: [1.2, -2.7, 0], fov: 40 }]);
const RAT9 = [-4, LB, -0.25];
keys(9, [{ f: 0, pos: [RAT9[0] + 1.25, LB + 0.55, 1.35], look: [RAT9[0], LB + 0.28, RAT9[2]], fov: 40 }, { f: 48, pos: [RAT9[0] - 0.55, LB + 0.6, 1.55], look: [RAT9[0], LB + 0.28, RAT9[2]], fov: 40 }]);
keys(10, [{ f: 0, pos: [RAT9[0], LB + 0.27, RAT9[2] + 0.62], look: [RAT9[0], LB + 0.25, RAT9[2]], fov: 34 }, { f: 48, pos: [RAT9[0], LB + 0.265, RAT9[2] + 0.42], look: [RAT9[0], LB + 0.25, RAT9[2]], fov: 33 }]);
keys(11, [{ f: 0, pos: [ox + 0.35, 1.38, 1.0], look: [ox - 0.05, 1.28, -0.75], fov: 38, roll: -7 }, { f: 36, pos: [ox + 0.3, 1.36, 0.82], look: [ox - 0.05, 1.3, -0.75], fov: 36, roll: -8 }]);
keys(12, [{ f: 0, pos: [ox - 1.7, 1.5, 2.3], look: [ox + 0.15, 1.15, 0], fov: 40 }, { f: 40, pos: [ox - 1.55, 1.48, 2.15], look: [ox + 0.15, 1.15, 0], fov: 39 }]);
keys(13, [{ f: 0, pos: [0.42, LB + 0.35, 2.05], look: [0.0, -0.8, 0.95], fov: 52 }, { f: 30, pos: [0.55, LB + 0.6, 2.3], look: [0.0, LB + 1.4, 0.7], fov: 50 }, { f: 45, pos: [0.65, LB + 0.75, 2.5], look: [0.0, LB + 1.0, 0.6], fov: 48 }]);
keys(14, [{ f: 0, pos: [-5.2, LB + 0.95, 2.75], look: [-4.6, LB + 0.8, -0.2], fov: 46 }, { f: 33, pos: [-3.7, LB + 0.95, 2.75], look: [-3.1, LB + 0.8, -0.2], fov: 46 }]);
const BOARD = O(-1.5, 1.95, -3.18);
keys(15, [{ f: 0, pos: [BOARD[0] + 0.2, 1.9, 0.4], look: BOARD, fov: 38 }, { f: 30, pos: [BOARD[0] + 0.1, 1.95, -1.1], look: BOARD, fov: 36 }, { f: 46, pos: [ox + 0.4, 1.55, 1.6], look: [ox - 0.1, 1.25, -0.6], fov: 42, ease: 'smooth' }, { f: 65, pos: [ox + 0.35, 1.5, 1.4], look: [ox - 0.1, 1.25, -0.6], fov: 41 }]);
keys(16, [{ f: 0, pos: [1.4, LB + 0.65, 2.3], look: [-0.6, LB + 0.55, -0.2], fov: 44 }, { f: 74, pos: [2.9, LB + 0.95, 2.75], look: [-2.2, LB + 0.6, 0.0], fov: 46 }]);
keys(17, [{ f: 0, pos: [-3.7, 1.6, -0.5], look: [-6.05, 1.55, -3.3], fov: 44 }, { f: 42, pos: [-3.95, 1.6, -0.75], look: [-6.05, 1.55, -3.3], fov: 42 }]);
const COIN18 = O(0.4, DESK_Y, 0.15);
keys(18, [{ f: 0, pos: [COIN18[0] + 0.05, DESK_Y + 0.05, COIN18[2] + 0.36], look: [COIN18[0], DESK_Y + 0.035, COIN18[2]], fov: 32 }, { f: 59, pos: [COIN18[0] + 0.02, DESK_Y + 0.07, COIN18[2] + 0.26], look: [COIN18[0], DESK_Y + 0.02, COIN18[2]], fov: 30 }]);
keys(19, [{ f: 0, pos: [ox + 0.06, 1.6, 0.6], look: [ox - 0.05, 1.56, -0.75], fov: 46 }, { f: 4, pos: [ox + 0.03, 1.6, 0.05], look: [ox - 0.05, 1.56, -0.75], fov: 30, ease: 'easeOut' }, { f: 24, pos: [ox + 0.03, 1.6, 0.02], look: [ox - 0.05, 1.57, -0.75], fov: 29 }]);
keys(20, [{ f: 0, pos: [ox - 0.25, 1.95, -1.35], look: [ox - 0.02, 0.85, 0.25], fov: 46 }, { f: 52, pos: [ox - 0.2, 1.85, -1.2], look: [ox - 0.02, 0.85, 0.25], fov: 44 }]);
keys(21, [{ f: 0, pos: [ox + 0.6, 4.6, 2.6], look: [ox + 0.4, 0.4, -1.2], fov: 54 }, { f: 63, pos: [ox + 0.5, 3.9, 1.9], look: [ox + 0.35, 0.5, -1.0], fov: 50, ease: 'easeOut' }]);
keys(22, [{ f: 0, pos: [4.8, 1.5, 1.6], look: [2.6, 1.05, -1.8], fov: 42 }, { f: 37, pos: [4.6, 1.45, 1.35], look: [2.6, 1.0, -1.8], fov: 40 }]);
keys(23, [{ f: 0, pos: [-8.0, 0.16, -2.15], look: [-7.2, 0.1, -3.3], fov: 48 }, { f: 69, pos: [0.2, 0.15, -2.15], look: [1.0, 0.08, -3.3], fov: 48, ease: 'smooth' }]);
const RAT24 = [1.0, 0, -3.25];
keys(24, [{ f: 0, pos: [RAT24[0] + 0.05, 0.3, -1.75], look: [RAT24[0], 0.16, RAT24[2]], fov: 42 }, { f: 18, pos: [RAT24[0] + 0.03, 0.22, -2.35], look: [RAT24[0], 0.15, RAT24[2]], fov: 40, ease: 'smooth' }, { f: 59, pos: [RAT24[0] + 0.02, 0.21, -2.5], look: [RAT24[0], 0.16, RAT24[2]], fov: 39 }]);
keys(25, [{ f: 0, pos: [-10.3, 1.45, -1.3], look: [-10.6, 1.45, -5.1], fov: 46 }, { f: 45, pos: [-10.45, 1.45, -1.55], look: [-10.6, 1.45, -5.1], fov: 44 }]);
keys(26, [{ f: 0, pos: [0.04, -1.05, 0.98], look: [0.12, 2.2, 1.25], fov: 62 }, { f: 58, pos: [0.04, -0.95, 0.98], look: [0.12, 2.2, 1.27], fov: 60 }]);
const NEST = [-8, LB + 0.01, -0.25];
keys(27, [{ f: 0, pos: [NEST[0] + 0.2, LB + 1.35, NEST[2] + 1.05], look: [NEST[0], LB + 0.05, NEST[2]], fov: 44 }, { f: 56, pos: [NEST[0] + 0.12, LB + 1.15, NEST[2] + 0.9], look: [NEST[0], LB + 0.05, NEST[2]], fov: 42 }]);
keys(28, [{ f: 0, pos: [FARM.x0 + 1.6, 1.0, 1.9], look: [FARM.x0 + 1.9, 0.6, -0.6], fov: 46 }, { f: 40, pos: [FARM.x0 + 7.0, 1.0, 1.9], look: [FARM.x0 + 7.3, 0.6, -0.6], fov: 46 }, { f: 50, pos: [FARM.x0 + 9.4, 1.35, 1.3], look: [FARM.x0 + 10.4, 1.5, FENCE_Z + 0.6], fov: 42, ease: 'smooth' }, { f: 73, pos: [FARM.x0 + 9.5, 1.38, 1.5], look: [FARM.x0 + 10.4, 1.52, FENCE_Z + 0.6], fov: 40 }]);
keys(29, [{ f: 0, pos: [-6.0, 0.95, -0.4], look: [-6.0, 1.5, -3.3], fov: 50 }, { f: 66, pos: [-6.0, 0.95, -0.42], look: [-6.0, 1.5, -3.3], fov: 50 }]);
const DESKC = O(0, DESK_Y, 0.05);
C[30] = 'orbit';
keys(31, [{ f: 0, pos: [PAN[0] + 0.02, 1.3, PAN[2] + 0.07], look: PAN, fov: 40 }, { f: 82, pos: [PAN[0] + 0.02, 1.25, PAN[2] + 0.065], look: PAN, fov: 39 }, { f: 112, pos: [ox + 0.15, 1.32, 1.15], look: [ox - 0.32, 0.95, 0.05], fov: 44, ease: 'smooth' }, { f: 142, pos: [ox + 0.12, 1.3, 1.1], look: [ox - 0.32, 0.95, 0.05], fov: 43 }]);
const KICKS = { 1: [{ f: 5, a: 0.02 }, { f: 27, a: 0.03 }], 3: [{ f: 4, a: 0.03 }], 5: [{ f: 2, a: 0.05 }], 11: [{ f: 8, a: 0.03 }], 12: [{ f: 6, a: 0.025 }], 17: [{ f: 6, a: 0.02 }], 20: [{ f: 24, a: 0.02 }], 21: [{ f: 6, a: 0.012 }, { f: 22, a: 0.012 }, { f: 38, a: 0.012 }], 24: [{ f: 15, a: 0.02 }], 29: [{ f: 21, a: 0.02 }, { f: 36, a: 0.015 }] };
export const camAt = (f) => {
  const S = shotAt(f);
  let c;
  if (C[S.n] === 'orbit') {
    const t = (f - S.a) / 30, a = 0.6 + t * 0.32;
    c = { pos: [DESKC[0] + Math.cos(a) * 0.14, 1.78 - t * 0.04, DESKC[2] + Math.sin(a) * 0.14], look: DESKC, fov: 46 };
  } else c = camFromKeys(C[S.n], f, { creep: 0.0008, kicks: (KICKS[S.n] || []).map((k) => ({ f: S.a + k.f, a: k.a })) });
  // short white flash on the whip into Hanoi, dip on the plague turn
  c.flash = S.n === 6 && f - S.a < 4 ? 0.5 * (1 - (f - S.a) / 4) : S.n === 24 && f - S.a < 3 ? 0.25 * (1 - (f - S.a) / 3) : 0;
  return c;
};

// ---------- world state ----------
const VIS = {
  office: { office: true }, street: { street: true, city: true, sky: true, farm: true }, alley: { street: true, city: true, sky: true },
  sewer: { sewer: true }, plague: { sewer: true }, shaft: { sewer: true }, cut: { street: true, city: true, sky: true, sewer: true },
  pov: { street: true, city: true, sky: true, sewer: true }, farm: { street: true, city: true, sky: true, farm: true },
};
export const worldAt = (f) => {
  const S = shotAt(f), l = f - S.a, Wd = { vis: VIS[S.loc], coins: 8, sacks: 0, tally: 0 };
  if (S.loc === 'cut') Wd.cutaway = true;
  if (S.n === 4) { Wd.grateHop = (l % 6 < 2 && l > 6) ? 0.012 : 0; Wd.grateLift = 0.06 * M.smooth(ramp(l, 10, 39)) + (l % 5 < 2 ? 0.02 : 0); }
  if (S.n === 5) { Wd.grateLift = l < 3 ? 0.7 * l / 3 : 0.7 * Math.max(0, 1 - (l - 3) / 8) + 0.05 * M.settle((l - 11) / 30); }
  if (S.n === 6) Wd.cartX = -16 + l * 0.22;
  if (S.n === 3) Wd.lamp = { pos: [-2.85, LB + 0.8, 0.15], i: 12 };
  if (S.n === 9) Wd.lamp = { pos: [-3.4, LB + 1.2, 0.8], i: 9, col: '#ffd08a' };
  if (S.n === 10) Wd.lamp = { pos: [-3.6, LB + 0.8, 0.6], i: 5, col: '#9fe08a' };
  if (S.n === 13) { const y = l < 30 ? lerp(-0.9, LB + 0.95, M.smooth(l / 30)) : LB + 0.8; Wd.lamp = { pos: [0.25, y, 0.75], i: 12 }; }
  if (S.n === 14) Wd.lamp = { pos: [-4.5 + l * 0.045, LB + 0.85, 0.3], i: 14, d: 12 };
  if (S.n === 16) { Wd.lamp = { pos: [0.3, LB + 0.35, 0.1], i: 10 }; Wd.sewerSacks = 3; }
  if (S.n === 27) Wd.lamp = { pos: [-7.4, LB + 1.0, 0.6], i: 9, col: '#ffcf8a' };
  if (S.n === 14) Wd.sewerSacks = 0;
  if (S.n === 15) { Wd.sacks = Math.min(9, Math.floor(l / 4)); Wd.tally = Math.min(90, Math.floor(l * 2.2)); Wd.tallyLabel = l >= 41 ? '20,000+' : ''; }
  if (S.n >= 16 && S.loc === 'office') { Wd.sacks = 9; Wd.tally = 90; Wd.tallyLabel = '20,000+'; }
  if (S.n >= 17) Wd.coins = 10;
  if (S.n === 26) Wd.noBeam = true;
  return Wd;
};

// ---------- actor helpers ----------
const hu = (who, o, pos, extra = {}) => ({ human: true, key: who + JSON.stringify(o) + (extra.crop || ''), draw: (p) => T_.hFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], blob: true, ground: pos[1], ...extra });
const life = (f, seed, o = {}) => { const i = idle(f, seed); return { seed, blink: blinkAt(f, seed), bob: q(i.bob, 3), tilt: q(i.tilt, 1), headTilt: q(i.headTilt, 1), ...o }; };
const RF = (o, pos, h = 0.42, extra = {}) => ({ key: 'rf' + JSON.stringify(o), dw: 600, dh: 600, ay: 585, h, cw: extra.cw || 420, draw: (p) => T_.ratFront(p, o), x: pos[0], y: pos[1], z: pos[2], blob: true, blobW: h * 0.7, ground: pos[1], ...extra });
const RS = (o, pos, h = 0.15, extra = {}) => ({ key: 'rs' + JSON.stringify(o), dw: 600, dh: 360, ay: 350, h, cw: 300, draw: (p) => T_.ratSide(p, o), x: pos[0], y: pos[1], z: pos[2], blob: true, blobW: h * 1.4, ground: pos[1], ...extra });
const SP = (key, draw, pos, h, dw = 600, dh = 600, extra = {}) => ({ key, draw, dw, dh, h, x: pos[0], y: pos[1], z: pos[2], cw: extra.cw || 384, ...extra });
const eyes = (pos, h, b, k = 1) => SP('eyes' + q(b, 1) + q(k, 1), (p) => T_.glowEyes(p, k, b), pos, h, 600, 300, { cw: 192, bill: 'full', ay: 150, noNd: true, depthWrite: false, order: 3 });
const phase8 = (x) => Math.floor(((x % 1) + 1) % 1 * 8) / 8;
let T_ = null;
const coinSprite = (sq, refl = false) => (p) => { T_.coinFace(p, sq); if (refl) { const g = p.g; g.save(); g.globalAlpha = 0.28; g.translate(150, 120); g.scale(0.5, 0.5); T_.ratFront(p, { expr: 'smirk' }); g.restore(); } };

// ---------- actors per shot ----------
export const actorsAt = (f, T) => {
  T_ = T; const S = shotAt(f), l = f - S.a, t = l / 30, out = [];
  const OFF = O(-0.05, 0, -0.78), offL = (o) => life(f, 3, o);
  switch (S.n) {
    case 1: { // tail drops on the scale pan
      const dropY = PAN[1] + 0.006 + Math.max(0, 0.45 * (1 - M.easeIn(l / 5))) + (l > 5 && l < 12 ? 0.012 * Math.abs(Math.sin((l - 5) * 0.9)) : 0);
      out.push(SP('tail', (p) => T.tailSprite(p), [PAN[0] - 0.005, dropY, PAN[2]], 0.075, 600, 300, { flat: true, rz: 0.6, ay: 150 }));
      break;
    }
    case 2: { // coin across the desk
      out.push(hu('official', offL({ expr: l < 30 ? 'pleased' : 'beam', L: 'chest', propL: 'ledger', R: 'give' }), O(-0.55, 0, -0.75)));
      const nod = l > 26 && l < 36 ? 6 * Math.sin((l - 26) / 10 * Math.PI) : 0;
      out.push(hu('catcher', life(f, 11, { expr: 'focused', L: 'give', R: 'hang', headTilt: q(nod, 1), facing: -1 }), O(0.55, 0, 0.85)));
      const k = M.smooth(ramp(l, 4, 30)), cx = lerp(ox - 0.35, ox + 0.3, k);
      out.push(SP('coinFlat', coinSprite(1), [cx, DESK_Y + 0.003, lerp(-0.1, 0.38, k)], 0.07, 600, 600, { flat: true, ay: 300, cw: 128 }));
      break;
    }
    case 3: { // tongs snap, rat bagged
      const snap = l >= 4;
      out.push(hu('catcher', life(f, 11, { expr: snap ? 'sly' : 'focused', L: 'hold', propL: 'lantern', R: 'reach', propR: 'tongs', tongsOpen: snap ? 0 : 0.8, sack: true, sackWiggle: snap ? q(Math.sin(l * 1.3), 1) : 0, facing: -1 }), [-2.85, LB, -0.15]));
      if (!snap) out.push(RF({ expr: 'shock', lookX: 1, blink: 0 }, [-3.55, LB, -0.05], 0.3));
      for (let i = 0; i < 3; i++) out.push(eyes([-9 - i * 2.2, LB + 0.35 + (i % 2) * 0.2, -0.3 + i * 0.5], 0.09, (f + i * 13) % 50 < 3 ? 1 : 0, 0.8));
      break;
    }
    case 4: { // eyes under the grate
      for (let i = 0; i < 6; i++) out.push(eyes([-0.3 + (i % 3) * 0.3, -0.35 - Math.floor(i / 3) * 0.2, 0.75 + (i % 2) * 0.4], 0.07, (l + i * 7) % 26 < 2 ? 1 : 0, M.smooth(ramp(l, i * 4, i * 4 + 8))));
      break;
    }
    case 5: { // swarm
      const rec = l > 2;
      out.push(hu('official', life(f, 3, { expr: rec ? 'jaw' : 'proud', L: rec ? 'chest' : 'chest', propL: 'ledger', R: rec ? 'up' : 'hang', hop: rec ? q(0.5 + 0.5 * Math.sin(l * 0.6), 2) : 0, tilt: rec ? -6 : 0 }), [1.25, 0, 2.0]));
      for (let i = 0; i < 22; i++) {
        const a = i * 2.4 + 0.3, sp = 1.4 + (i % 4) * 0.35, st = i * 0.9, d = Math.max(0, (l - st) / 30) * sp;
        if (l < st) continue;
        const dx = Math.cos(a), dz = Math.sin(a) * 0.8, x = GRATE[0] + dx * (0.25 + d), z = GRATE[2] + dz * (0.25 + d);
        const right = dx - dz * 0.6 > 0;
        out.push(RS({ phase: phase8(l * 0.12 + i * 0.3), col: i % 3 }, [x, 0, z], 0.13, { flip: !right }));
      }
      if (l > 10) out.push(RF({ expr: l > 22 ? 'smirk' : 'neutral', blink: blinkAt(f, 5), tailWag: q(l * 0.2, 1) }, [0.35, 0, 2.25], 0.34));
      break;
    }
    case 6: { // establishing: pedestrians + cart driver + birds
      const cx = -16 + l * 0.22;
      out.push(hu('farmer', life(f, 21, { expr: 'content', step: q(phase8(l * 0.06), 3) }), [cx - 1.2, 0, 3.0], { s: 1 }));
      out.push(hu('aodai', life(f, 23, { expr: 'smile', step: q(phase8(l * 0.05), 3) }), [-1 + l * 0.03, 0.15, -4.3]));
      out.push(hu('ochre', life(f, 25, { expr: 'neutral', step: q(phase8(l * 0.05 + 0.5), 3) }), [3.5 - l * 0.03, 0.15, 5.2]));
      for (let i = 0; i < 6; i++) { const k = Math.max(0, l - 6 - i * 2) / 30; out.push(SP('bird' + (Math.floor(l / 3 + i) % 2), (p) => { const up = Math.floor(l / 3 + i) % 2; p.stroke([[150, 300 - (up ? 80 : 0)], [300, 330], [450, 300 - (up ? 80 : 0)]], 26); }, [-2 + i * 1.3 + k * 2, 8.2 + k * 3 + i * 0.2, -6 + i * 0.4], 0.35, 600, 600, { cw: 64, bill: 'full', ay: 300 })); }
      break;
    }
    case 7: { // proud official on the steps
      const adj = l > 6 && l < 20;
      out.push(hu('official', life(f, 3, { expr: 'proud', L: 'chest', propL: 'ledger', R: adj ? 'brow' : 'hip', bob: -0.01, glint: l > 18 && l < 24 ? 1 : 0 }), [STEPS[0], 0.66, -4.85]));
      break;
    }
    case 8: { // cutaway: rats tiny on the ledge, pipe gush
      for (let i = 0; i < 5; i++) out.push(RS({ phase: phase8(l * 0.1 + i * 0.27), col: i % 3 }, [-5 + i * 1.7 + ((l * 0.02 + i) % 1) * 0.6, LB, LEDGE_B.z0 + 0.6], 0.16));
      for (const px of [-6, 5.5]) out.push(SP('gush' + (l % 3), (p) => { for (let k = 0; k < 4; k++) p.stroke([[300 + k * 12 - 18, 0], [300 + k * 10 - 15 + ((l + k) % 3) * 6, 600]], 22, 'rgba(160,210,230,0.85)'); }, [px, TUN.cy + TUN.r - 0.02, TUN.cz + 0.12], 1.1, 600, 600, { fixed: [0, 0, 0], ay: 0, cw: 96, noNd: true }));
      break;
    }
    case 9: { // paradise
      out.push(SP('parasol', (p) => T.parasol(p), [RAT9[0] - 0.2, LB, RAT9[2] - 0.12], 0.62, 600, 600, { ay: 585 }));
      out.push(RF({ expr: 'content', pose: 'lounge', blink: blinkAt(f, 5), pawL: 'hang', pawR: 'sip', tailWag: q(l * 0.15, 1) }, RAT9, 0.46, { blob: false }));
      for (let i = 0; i < 2; i++) out.push(RS({ phase: phase8(l * 0.05 + i * 0.5), col: 1 + i }, [RAT9[0] + 1.1 - ((l * 0.015 + i * 0.5) % 1) * 2.4, TUN.water - 0.05, 1.2 + i * 0.35], 0.14, { blob: false, flip: true }));
      const dk = (l % 24) / 24; out.push(SP('drip', (p) => T.fxDrip(p), [RAT9[0] + 0.12, LB + 1.4 - dk * 0.95, RAT9[2] + 0.05], 0.05, 600, 1000, { cw: 48, ay: 500, noNd: true }));
      break;
    }
    case 10: { // plague close-up: smile fades, fleas
      const e = l < 12 ? 'content' : l < 30 ? 'neutral' : 'uneasy';
      out.push({ ...RF({ expr: e, blink: blinkAt(f, 5), lookX: l > 30 ? -0.6 : 0 }, RAT9, 0.42), dyn: true, ppu: 3.4, crop: [110, 60, 490, 420], key: 'rf10' + e + blinkAt(f, 5) + (l > 30) });
      out.push(SP('fleas' + (l % 12), (p) => T.fleas(p, l), [RAT9[0], LB + 0.18, RAT9[2] + 0.05], 0.32, 600, 600, { cw: 256, noNd: true, order: 4 }));
      break;
    }
    case 11: { // plague letter, teacup
      out.push(hu('official', life(f, 3, { expr: l < 6 ? 'worried' : 'shock', L: 'hang2', R: 'hold', propR: 'letter', sweat: l > 8 }), OFF, { s: 1 }));
      const k = l < 8 ? 0 : Math.min(1, (l - 8) / 8);
      out.push(SP('cup' + q(k, 1), (p) => T.teacup(p, k), O(-0.42, DESK_Y, -0.25), 0.16, 600, 600, { ay: 495 }));
      break;
    }
    case 12: { // stamp + hire
      const sY = l < 4 ? 0.1 : l < 7 ? 1 : l < 14 ? 0.85 : 0.5;
      const give = l > 16;
      out.push(hu('official', life(f, 3, { expr: l < 12 ? 'determined' : 'pleased', L: give ? 'give' : 'chest', propL: give ? 'paper' : 'ledger', R: give ? 'hip' : 'stamp', stampY: sY, propR: give ? null : 'stamp' }), O(-0.35, 0, -0.75)));
      const nod = l > 30 ? 5 * Math.sin((l - 30) / 8 * Math.PI) : 0;
      out.push(hu('catcher', life(f, 11, { expr: 'focused', R: l > 22 ? 'chest' : 'give', propR: l > 22 ? 'paper' : null, L: 'hang', headTilt: q(nod, 1), facing: -1 }), O(0.65, 0, 0.85)));
      break;
    }
    case 13: { // climbing down the shaft
      const k = M.smooth(clamp(l / 30)), y = lerp(-1.75, LB, k), landed = l >= 30;
      const step = landed ? 0 : q(phase8(l * 0.09), 3);
      out.push(hu('catcher', life(f, 11, { expr: landed ? 'determined' : 'focused', L: landed ? 'hold' : 'rung', propL: 'lantern', R: landed ? (l > 36 ? 'brow' : 'hang') : 'rung', step, crouch: landed && l < 34 ? 0.35 : 0, sack: true, look: landed ? -0.6 : 0 }), [0.0, y, 0.85], { bill: 'full', ground: LB, blob: landed }));
      break;
    }
    case 14: { // three catchers along the tunnel
      const base = -4.6 + l * 0.045;
      [['catcher', 11, 0], ['catcher2', 13, -0.95], ['catcher3', 15, -1.85]].forEach(([w, sd, dx], i) => out.push(hu(w, life(f, sd, { expr: 'determined', step: q(phase8(l * 0.045 + i * 0.33), 3), L: i === 0 ? 'hold' : 'hang', propL: i === 0 ? 'lantern' : null, R: 'hold', propR: 'tongs', sack: true, facing: 1 }), [base + dx, LB, -0.2 - i * 0.15])));
      for (let i = 0; i < 3; i++) out.push(RS({ phase: phase8(l * 0.15 + i * 0.4), col: i }, [base + 1.6 + i * 0.5 + l * 0.06, LB, 0.2 + i * 0.12], 0.13));
      break;
    }
    case 15: { // counting
      const clapK = q(0.5 + 0.5 * Math.cos(l * 0.9), 1);
      out.push(hu('official', life(f, 3, { expr: l > 40 ? 'beam' : 'pleased', L: l > 34 ? 'clap' : 'chest', R: l > 34 ? 'clap' : 'hip', clap: clapK, propL: l > 34 ? null : 'ledger' }), O(-0.1, 0, -0.78)));
      break;
    }
    case 16: { // rats kept coming
      const turn = l > 32;
      out.push(hu('catcher', life(f, 11, { expr: l < 30 ? 'tired' : turn ? 'shock' : 'tired', L: 'hang2', R: l < 28 ? 'brow' : 'hang2', crouch: 0.75, look: turn ? -1 : 0, sweat: !turn }), [-0.3, LB, -0.25]));
      for (let i = 0; i < 16; i++) { const on = 4 + i * 3.4; if (l < on) continue; const x = -2.5 - (i % 6) * 1.6 - Math.floor(i / 6) * 0.7, y = LB + 0.12 + ((i * 37) % 5) * 0.12, z = -0.6 + ((i * 53) % 7) * 0.45; out.push(eyes([x, y, z], 0.085, (l + i * 11) % 40 < 2 ? 1 : 0, M.smooth(ramp(l, on, on + 4)))); }
      break;
    }
    case 17: { // slap the poster up
      const up = l >= 5; const sm = l > 12;
      out.push(hu('official', life(f, 3, { expr: sm ? 'proud' : 'determined', R: sm ? 'slap' : (l < 5 ? 'up' : 'slap'), L: sm ? 'slap' : 'hang', facing: 1, look: 0.6 }), [-6.75, 0, -2.75]));
      if (up) { const s = 1 + 0.06 * M.settle((l - 5) / 30); out.push(SP('poster0', (p) => T.poster(p, 0), [-5.85, 1.2, -3.27], 1.15 * s, 600, 800, { fixed: [0, 0, 0], ay: 800, cw: 420 })); }
      break;
    }
    case 18: { // coin spins and settles
      const ang = l * 0.55 * Math.max(0.15, 1 - l / 40), settled = l > 34;
      if (!settled) out.push(SP('coinS' + q(Math.cos(ang), 1), coinSprite(Math.cos(ang)), [COIN18[0], DESK_Y, COIN18[2]], 0.07, 600, 600, { ay: 570, cw: 256, roll: q(0.25 * Math.sin(ang * 0.5), 2) }));
      else out.push(SP('coinR', coinSprite(1, true), [COIN18[0], DESK_Y + 0.002, COIN18[2]], 0.07, 600, 600, { flat: true, ay: 300, cw: 384, rz: 0.2 }));
      break;
    }
    case 19: { // "The proof?"
      out.push(hu('official', life(f, 3, { expr: 'raised', R: 'finger', L: 'hang2', glint: l > 3 && l < 12 ? q(1 - Math.abs(l - 7) / 5, 1) : 0 }), OFF, { crop: [130, 40, 470, 560], ppu: 4.5 }));
      break;
    }
    case 20: { // tail drop + coin back
      const drop = l >= 24, slide = M.smooth(ramp(l, 30, 40));
      out.push(hu('ochre', life(f, 25, { expr: drop ? 'pleased' : 'focused', R: 'give', propR: drop ? null : 'tail', L: l > 40 ? 'give' : 'hang' }), O(-0.1, 0, 0.85), { bill: 'full', ground: 0 }));
      if (drop) out.push(SP('tail', (p) => T.tailSprite(p), [PAN[0], PAN[1] + 0.006 + Math.max(0, 0.18 * (1 - (l - 24) / 4)), PAN[2]], 0.075, 600, 300, { flat: true, rz: 0.6, ay: 150 }));
      out.push(SP('coinFlat', coinSprite(1), [lerp(ox + 0.45, ox - 0.05, slide), DESK_Y + 0.003, lerp(-0.12, 0.4, slide)], 0.07, 600, 600, { flat: true, ay: 300, cw: 128 }));
      break;
    }
    case 21: { // queue, overflowing basket, frantic stamping
      out.push(hu('official', life(f, 3, { expr: 'beam', L: 'chest', propL: 'ledger', R: 'stamp', propR: 'stamp', stampY: q(0.5 + 0.5 * Math.sin(l * 0.75), 1) }), OFF, { bill: 'full', ground: 0 }));
      [['ochre', 25, O(0.0, 0, 0.95)], ['aodai', 23, O(1.3, 0, -0.9)], ['sweeper', 21, O(1.7, 0, -2.4)], ['catcher2', 13, O(1.75, 0, -4.0)], ['farmer', 27, O(1.8, 0, -5.2)]].forEach(([w, sd, pos], i) => out.push(hu(w, life(f, sd, { expr: i === 0 ? 'pleased' : 'neutral', R: i < 3 ? 'hold' : 'hang', propR: i < 3 ? 'tail' : null }), pos, { bill: 'full', ground: 0 })));
      const n = Math.min(9, 2 + Math.floor(l / 6));
      for (let i = 0; i < n; i++) out.push(SP('tail', (p) => T.tailSprite(p), O(1.25 + Math.cos(i * 2.3) * 0.18, 0.47 + (i % 3) * 0.02, 0.45 + Math.sin(i * 2.3) * 0.16), 0.07, 600, 300, { flat: true, rz: i * 1.3, ay: 150 }));
      break;
    }
    case 22: { // sweeper notices
      const stop = l > 14;
      out.push(hu('sweeper', life(f, 21, { expr: stop ? 'frown' : 'neutral', R: 'hold', propR: 'broom', tilt: stop ? 0 : q(4 * Math.sin(l * 0.5), 1), headTilt: stop ? 7 : 0, look: stop ? 0.5 : 0 }), [2.6, 0, -1.8]));
      break;
    }
    case 23: { // gutter run
      for (let i = 0; i < 6; i++) { const x = -8.6 + i * 0.55 + l * (0.12 - i * 0.004); out.push(RS({ phase: phase8(l * 0.16 + i * 0.37), col: i % 3, stump: i === 5 }, [x, 0, -3.32 + (i % 2) * 0.12], 0.15)); }
      out.push(hu('aodai', life(f, 23, { expr: 'neutral', step: q(phase8(l * 0.05), 3) }), [-4 + l * 0.04, 0.15, -4.4]));
      break;
    }
    case 24: { // the stump reveal
      const turn = M.smooth(ramp(l, 22, 30));
      out.push({ ...SP('rb' + q(turn, 1) + (l > 34 ? 'a' : 'n'), (p) => T.ratBack(p, { turn, expr: l > 34 ? 'awkward' : 'neutral', lookDown: l > 26 && l < 36 }), RAT24, 0.36, 600, 600, { ay: 585, cw: 640 }), blob: true, ground: 0, blobW: 0.24 });
      if (l >= 15 && l < 27) { const k = (l - 15) / 12; out.push(SP('bst' + q(k, 1), (p) => T.burstWord(p, k, ''), [RAT24[0], 0.03, RAT24[2] + 0.03], 0.22, 600, 600, { cw: 256, noNd: true, order: 4, alpha: 1 - k * 0.6 })); }
      break;
    }
    case 25: { // scissors shadow-play
      const open = l < 20 ? q(0.6 + 0.4 * Math.sin(l * 0.35), 1) : l < 23 ? 0 : 0.7;
      out.push(SP('ss' + open, (p) => T.scissorShadow(p, open), [-9.9, 1.1, -5.17], 1.5, 600, 600, { fixed: [0, 0, 0], ay: 600, cw: 384, noNd: true, depthWrite: false }));
      out.push(hu('catcher3', life(f, 15, { expr: 'sly', R: 'hold', propR: 'scissors', L: 'hip', facing: 1, look: 0.7 }), [-11.35, 0.15, -4.5]));
      break;
    }
    case 26: { // released through the grate
      const open = l >= 10, fall = M.easeIn(ramp(l, 14, 32));
      out.push(hu('catcher', life(f, 11, { expr: open ? 'sly' : 'focused', L: l > 32 ? 'wave' : 'cup', R: l > 32 ? 'wave' : 'cup', wv: q(l * 0.6, 1), crouch: 0.85 }), [0.3, 0, 1.55], { bill: 'full', blob: false }));
      if (l < 34) out.push(RF({ expr: fall > 0 ? 'grin' : 'neutral', stump: true, blink: 0 }, [0.15 - fall * 0.1, 0.38 - fall * 1.25, 1.2 - fall * 0.2], 0.22, { bill: 'full', blob: false, roll: q(fall * 1.5, 1) }));
      break;
    }
    case 27: { // nest + babies
      out.push(SP('nest', (p) => T.nest(p), NEST, 0.28, 600, 300, { flat: true, ay: 200 }));
      out.push(RF({ expr: l > 30 ? 'grin' : 'content', stump: true, blink: blinkAt(f, 5) }, [NEST[0] - 0.32, LB, NEST[2] - 0.1], 0.32, { bill: 'full' }));
      const n = l < 6 ? 0 : l < 18 ? 1 : l < 30 ? 3 : 9;
      for (let i = 0; i < n; i++) { const born = i === 0 ? 6 : i < 3 ? 18 : 30, s = M.back(ramp(l, born, born + 6)); const a = i * 2.39, r = i === 0 ? 0 : 0.07 + (i % 3) * 0.035; out.push(RF({ baby: true, expr: ['content', 'grin', 'happy'][i % 3], blink: blinkAt(f, 30 + i), col: i % 3 }, [NEST[0] + Math.cos(a) * r, LB + 0.02, NEST[2] + Math.sin(a) * r * 0.8], 0.12 * s, { bill: 'full', blob: false, cw: 192 })); }
      break;
    }
    case 28: { // rat farm
      for (let i = 0; i < 8; i++) for (let lv = 0; lv < 2; lv++) { const x = FARM.x0 + 2 + i * 1.05; out.push(RS({ phase: phase8(l * 0.04 + i * 0.3 + lv), col: (i + lv) % 3 }, [x - 0.15 + 0.1 * Math.sin(l * 0.1 + i), lv * 0.62 + 0.04, -0.55], 0.12, { blob: false, flip: (i + lv) % 2 === 0 })); }
      out.push(hu('farmer', life(f, 27, { expr: 'content', R: 'hold', propR: 'feed', L: 'hang' }), [FARM.x0 + 4.2, 0, 0.45]));
      const shock = l > 52;
      out.push(hu('official', life(f, 3, { expr: shock ? 'jaw' : 'raised', L: 'hang2', R: shock ? 'cheek' : 'hang2', hatOff: l > 60, glint: shock && l < 58 ? 1 : 0 }), [FARM.x0 + 10.4, 0, FENCE_Z + 0.55]));
      break;
    }
    case 29: { // ripped down, deadpan
      const rip = M.smooth(ramp(l, 12, 24));
      out.push(SP('poster' + q(rip, 1), (p) => T.poster(p, rip), [-6.25, 1.2 - rip * 0.2, -3.27 + rip * 0.05], 1.15, 600, 800, { fixed: [0, 0, 0], ay: 800, cw: 420 }));
      out.push(hu('official', life(f, 3, { expr: 'deadpan', L: 'rip', R: 'rip', rip: q(rip, 1), facing: -1, look: -0.4 }), [-5.15, 0, -2.75]));
      for (let i = 0; i < 4; i++) { const fl = M.easeIn(ramp(l, 33 + i * 2, 44 + i * 2)); out.push(SP('coinE', coinSprite(0.2), [-6.7 + i * 0.07 + fl * 0.15 * i, 1.11 - fl * 1.08, -3.1 + fl * 0.3], 0.07, 600, 600, { ay: 300, cw: 96, roll: q(fl * 4 + i, 1) })); }
      break;
    }
    case 30: { // incentive loop on the desk
      out.push(SP('loop', (p) => T.loopTrack(p), [DESKC[0], DESK_Y + 0.004, DESKC[2]], 0.7, 600, 600, { flat: true, ay: 300, cw: 512 }));
      const base = (t * t * 0.55 + t * 0.9);
      const toks = [['coinT', coinSprite(1), 0.1], ['tailT', (p) => T.tailSprite(p), 0.1], ['ratT', (p) => T.ratFront(p, { expr: 'smirk', stump: true }), 0.13], ['babyT', (p) => { for (let k = 0; k < 3; k++) { p.g.save(); p.g.translate(k * 190 - 190, 120 + (k % 2) * 60); T.ratFront(p, { baby: true, expr: 'grin' }); p.g.restore(); } }, 0.12]];
      toks.forEach(([k, dr, h], i) => { const a = base + i * Math.PI / 2; out.push(SP(k, dr, [DESKC[0] + Math.cos(a) * 0.29, DESK_Y + 0.008 + i * 0.001, DESKC[2] + Math.sin(a) * 0.29], h, 600, k === 'tailT' ? 300 : 600, { flat: true, ay: k === 'tailT' ? 150 : 300, rz: -a + Math.PI / 2, cw: 256 })); });
      break;
    }
    case 31: { // callback + reveal
      const snatched = l > 88;
      if (!snatched) out.push(SP('tail', (p) => T.tailSprite(p), [PAN[0] - 0.005, PAN[1] + 0.006, PAN[2]], 0.075, 600, 300, { flat: true, rz: 0.6, ay: 150 }));
      const hov = l < 80 ? M.smooth(ramp(l, 6, 40)) * (1 - M.smooth(ramp(l, 52, 76))) : 0;
      out.push(SP('coinFlat', coinSprite(1), [ox + 0.5 - hov * 0.3, DESK_Y + 0.004 + hov * 0.03, -0.05 + hov * 0.02], 0.07, 600, 600, { flat: true, ay: 300, cw: 128 }));
      if (l > 82) out.push(RF({ expr: l > 112 && l < 122 ? 'wink' : 'smirk', stump: true, pose: snatched ? 'hold' : 'stand', blink: l > 122 ? blinkAt(f, 5) : 0, tilt: q(Math.sin(l * 0.1) * 2, 1) }, O(-0.54, DESK_Y + 0.05, 0.1), 0.26, { bill: 'full', ground: DESK_Y + 0.05 }));
      break;
    }
  }
  return out;
};

// ---------- overlay: captions, stamp, pop text ----------
const CAPS = [
  [2, 1.62, 'PAID PEOPLE…'], [3, 2.75, '…TO KILL RATS'], [5, 5.2, 'MORE RATS.'], [6, 7.0, 'HANOI'], [7, 8.2, 'UNDER FRENCH RULE'],
  [8, 9.7, 'NEW FRENCH SEWERS'], [9, 11.0, 'A PARADISE FOR RATS'], [11, 14.15, 'PLAGUE'], [12, 15.8, 'HIRED'], [13, 16.75, 'VIETNAMESE RAT CATCHERS'],
  [15, 19.4, 'MORE THAN 20,000'], [16, 22.3, 'THE RATS KEPT COMING'], [17, 24.4, 'OFFICIALS OFFERED…'], [18, 25.4, '1¢ FOR EVERY RAT'], [19, 27.4, 'THE PROOF?'],
  [20, 28.4, 'JUST BRING THE TAIL'], [21, 29.9, 'TAILS POURED IN'], [23, 33.3, 'RUNNING THROUGH THE STREETS'], [24, 35.6, '…WITH NO TAILS'],
  [25, 37.9, 'CUTTING OFF THE TAILS'], [26, 39.4, 'LETTING THE RATS GO'], [27, 41.0, 'TO BREED MORE RATS'], [28, 43.5, 'FARMING THEM'], [29, 45.4, 'SCRAPPED.'],
  [30, 47.5, 'REWARD THE PROOF…'], [30, 48.5, '…MORE OF THE PROBLEM'], [31, 53.9, 'WHAT EXACTLY ARE THEY COUNTING?'],
];
const TOPBAND = new Set([2, 7, 11, 12, 15, 17, 19, 22, 25, 28, 29]); // faces sit low -> captions in the top band
const HILITE = ['RATS', '20,000', 'TAIL', 'TAILS', 'PLAGUE', '1¢', 'SCRAPPED.', 'COUNTING?', 'PROBLEM', 'PROOF?', 'PROOF…', 'SEWERS', 'PARADISE', 'FARMING', 'BREED'];
const wrap = (g, text, maxW) => { const w = text.split(' '), lines = []; let cur = ''; for (const x of w) { const tst = cur ? cur + ' ' + x : x; if (g.measureText(tst).width > maxW && cur) { lines.push(cur); cur = x; } else cur = tst; } if (cur) lines.push(cur); return lines; };
const caption = (g, text, W, H, y, k) => {
  const fs = Math.round(W * 0.078); g.font = `900 ${fs}px 'Noto Sans', 'Liberation Sans', sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const lines = wrap(g, text, W * 0.84), s = M.back(k, 2.2);
  g.save(); g.translate(W / 2, y); g.scale(s, s);
  lines.forEach((ln, i) => {
    const yy = (i - (lines.length - 1) / 2) * fs * 1.12, words = ln.split(' ');
    let x = -g.measureText(ln).width / 2;
    for (const wd of words) {
      const ww = g.measureText(wd).width, sp = g.measureText(' ').width;
      g.lineWidth = fs * 0.2; g.strokeStyle = '#241726'; g.strokeText(wd, x + ww / 2, yy);
      g.fillStyle = HILITE.includes(wd) ? '#ffd23f' : '#ffffff'; g.fillText(wd, x + ww / 2, yy); x += ww + sp;
    }
  });
  g.restore();
};
export const drawOverlay = (g, f, W, H, T) => {
  const S = shotAt(f), tsec = f / 30;
  // caption: latest cue in this shot that has started
  const cues = CAPS.filter((c) => c[0] === S.n && tsec >= c[1]);
  if (cues.length) { const c = cues[cues.length - 1], k = clamp((tsec - c[1]) * 30 / 5); caption(g, c[2], W, H, TOPBAND.has(S.n) ? H * 0.17 : H * 0.7, k); }
  // S01 rubber stamp "HANOI, 1902"
  if (S.n === 1 && f >= 26) {
    const k = clamp((f - 26) / 4), s = 1.6 - 0.6 * M.easeOut(k);
    g.save(); g.translate(W / 2, H * 0.24); g.rotate(-0.12); g.scale(s, s); g.globalAlpha = Math.min(1, k * 2) * 0.92;
    const fs = Math.round(W * 0.1); g.font = `900 ${fs}px 'Noto Sans', 'Liberation Sans', sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const w = g.measureText('HANOI, 1902').width + fs * 0.8;
    g.lineWidth = fs * 0.1; g.strokeStyle = '#c8282e'; g.strokeRect(-w / 2, -fs * 0.75, w, fs * 1.5); g.fillStyle = '#c8282e'; g.fillText('HANOI, 1902', 0, 4);
    g.restore();
  }
  // S27 "×9" pop
  if (S.n === 27 && f - S.a >= 30) { const k = clamp((f - S.a - 30) / 6), s = M.back(k, 2.5); g.save(); g.translate(W * 0.74, H * 0.38); g.rotate(0.15); g.scale(s, s); const fs = Math.round(W * 0.14); g.font = `900 ${fs}px 'Noto Sans', sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = fs * 0.18; g.strokeStyle = '#241726'; g.strokeText('×9', 0, 0); g.fillStyle = '#ffd23f'; g.fillText('×9', 0, 0); g.restore(); }
  // S25 "snip!"
  if (S.n === 25 && f - S.a >= 20 && f - S.a < 34) { const k = clamp((f - S.a - 20) / 4); g.save(); g.translate(W * 0.3, H * 0.42); g.rotate(-0.2); g.scale(M.back(k, 2), M.back(k, 2)); const fs = Math.round(W * 0.09); g.font = `900 ${fs}px 'Noto Sans', sans-serif`; g.textAlign = 'center'; g.lineWidth = fs * 0.18; g.strokeStyle = '#241726'; g.strokeText('SNIP!', 0, 0); g.fillStyle = '#ffffff'; g.fillText('SNIP!', 0, 0); g.restore(); }
  // whip-pan streaks into S06
  if (S.n === 6 && f - S.a < 6) { const k = 1 - (f - S.a) / 6; g.save(); g.globalAlpha = 0.5 * k; g.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) g.fillRect(0, (i * 0.11 + 0.03) * H, W, H * 0.012); g.restore(); }
};
