// "Project Pigeon" — 30-shot timeline, timed to voice/voice.wav (53.26 s, 1598 frames @ 30 fps).
import { M, clamp, lerp, ramp, camFromKeys, idle, blinkAt, q } from './motion.js';
import { LAB, MAPT, BENCH, RIG_Z, EYE_X, EYE_Y, WIN, COMM, SKY, RANGE, STAGE } from './layout.js';

export const FPS = 30, TOTAL = 1598;
const F = (s) => Math.round(s * 30);
const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const Sk = (x, y, z) => add3(SKY, [x, y, z]), Rg = (x, y, z) => add3(RANGE, [x, y, z]), Cm = (x, y, z) => add3(COMM, [x, y, z]), St = (x, y, z) => add3(STAGE, [x, y, z]);

// ---------- shots ----------
const B = [0, 1.38, 2.40, 3.48, 5.40, 6.30, 7.95, 9.05, 11.45, 13.40, 14.75, 16.45, 17.85, 19.40, 20.50, 22.95, 24.40, 25.40, 26.60, 28.45, 30.40, 32.45, 35.00, 37.25, 39.95, 42.85, 45.55, 47.30, 49.60, 52.05, 53.30];
const LOC = ['sky', 'lab', 'sky', 'sky', 'lab', 'lab', 'lab', 'lab', 'lab', 'lab', 'sky', 'sky', 'sky', 'sky', 'sky', 'lab', 'lab', 'lab', 'sky', 'sky', 'range', 'range', 'range', 'window', 'comm', 'lab', 'stage', 'stage', 'lab', 'sky'];
export const SHOTS = LOC.map((loc, i) => ({ id: `S${String(i + 1).padStart(2, '0')}`, n: i + 1, a: F(B[i]), b: F(B[i + 1]) - 1, loc }));
SHOTS[SHOTS.length - 1].b = TOTAL - 1;
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

// ---------- light ----------
const LIGHTS = {
  lab: { az: 180, el: 22, sun: '#ffe6b8', sunI: 1.5, sky: '#f2f6ff', ground: '#8a7a64', hemi: 1.15, fog: '#e8eef2', fogNear: 30, fogFar: 160, skyTop: '#5aa0e6', skyHor: '#dcecf8', sat: 1.1, vig: 0.24, cardTint: '#fffaf2' },
  window: { az: 180, el: 22, sun: '#ffe6b8', sunI: 1.5, sky: '#f2f6ff', ground: '#8a7a64', hemi: 1.0, fog: '#dcecf8', fogNear: 30, fogFar: 160, skyTop: '#5aa0e6', skyHor: '#dcecf8', sat: 1.08, vig: 0.3, cardTint: '#e8ecf4' },
  sky: { az: 120, el: 35, sun: '#fff4e0', sunI: 2.2, sky: '#d6e8fa', ground: '#9ab0c0', hemi: 1.2, fog: '#dcecf8', fogNear: 60, fogFar: 700, skyTop: '#3f86d8', skyHor: '#d4e8f8', sat: 1.12, vig: 0.2, cardTint: '#ffffff' },
  range: { az: 140, el: 40, sun: '#fff0d0', sunI: 2.4, sky: '#d6e4f6', ground: '#c8a878', hemi: 1.15, fog: '#f2e2c8', fogNear: 60, fogFar: 380, skyTop: '#4a90dc', skyHor: '#f6e6c8', sat: 1.1, vig: 0.22, cardTint: '#ffffff' },
  comm: { az: 180, el: 24, sun: '#ffe2b0', sunI: 1.3, sky: '#fff2dc', ground: '#8a6a4a', hemi: 1.0, fog: '#e8dcc0', fogNear: 30, fogFar: 140, skyTop: '#9fc8f0', skyHor: '#fbe8c8', sat: 1.02, vig: 0.3, cardTint: '#fff0dc' },
  stage: { az: 90, el: 60, sun: '#fff0d0', sunI: 0.5, sky: '#6a5a9a', ground: '#2a2030', hemi: 0.7, fog: '#1a1428', fogNear: 20, fogFar: 90, skyTop: '#000000', skyHor: '#000000', sat: 1.15, vig: 0.4, cardTint: '#fff4e0' },
};
export const lightFor = (S) => ({ ...LIGHTS[S.loc] });

// ---------- missile poses ----------
const MS_SKY = (f, extra = {}) => ({ pos: Sk(0, Math.sin(f * 0.05) * 0.05, 0), rot: [Math.sin(f * 0.07) * 0.04, 0, 0], s: 1, flame: true, ...extra });
const MS_BIG = (extra = {}) => ({ pos: Sk(0, 0, 0), rot: [0, 0, 0], s: 3, cut: true, flame: false, ...extra });
const comp = (i) => Sk(1.5 * 3, ((i - 1) * 0.2 - 0.088) * 3, 0.0); // compartment floor centre (missile scale 3)

// ---------- cameras ----------
const C = {};
const keys = (n, arr) => { const S = SHOTS[n - 1]; C[n] = arr.map((k) => ({ ...k, f: S.a + k.f })); };
keys(1, [{ f: 0, pos: Sk(2.0, 2.2, 9), look: Sk(1.2, 0, 0), fov: 46 }, { f: 30, pos: Sk(4.7, 0.6, 2.2), look: Sk(4.75, 0, 0), fov: 42, ease: 'easeOut' }, { f: 41, pos: Sk(4.7, 0.55, 2.05), look: Sk(4.75, 0, 0), fov: 41 }]);
keys(2, [{ f: 0, pos: [-0.45, 1.62, -0.55], look: [-0.62, 1.56, -1.6], fov: 42 }, { f: 30, pos: [-0.5, 1.6, -0.75], look: [-0.62, 1.56, -1.6], fov: 40 }]);
keys(3, [{ f: 0, pos: Sk(-4, 1.2, 6.5), look: Sk(0, 0, 0), fov: 46 }, { f: 32, pos: Sk(3, 1.0, 6.2), look: Sk(1.2, 0, 0), fov: 44 }]);
keys(4, [{ f: 0, pos: Sk(4.4, 0.25, 2.6), look: Sk(4.75, -0.05, 0), fov: 40 }, { f: 5, pos: Sk(4.75, 0.05, 1.45), look: Sk(4.75, -0.05, 0), fov: 38, ease: 'easeOut' }, { f: 57, pos: Sk(4.75, 0.04, 1.3), look: Sk(4.75, -0.04, 0), fov: 37 }]);
keys(5, [{ f: 0, pos: [2.9, 2.9, 2.9], look: [-0.8, 1.0, -2.0], fov: 54 }, { f: 27, pos: [2.9, 2.3, 2.9], look: [-0.8, 0.95, -2.0], fov: 52 }]);
keys(6, [{ f: 0, pos: [-1.0, 1.35, 2.7], look: [-1.55, 1.1, 0.35], fov: 42 }, { f: 49, pos: [-1.1, 1.3, 2.45], look: [-1.55, 1.1, 0.35], fov: 41 }]);
keys(7, [{ f: 0, pos: [-2.4, 0.55, 3.05], look: [-2.5, 0.95, RIG_Z], fov: 50 }, { f: 33, pos: [-1.4, 0.55, 3.05], look: [-1.5, 0.95, RIG_Z], fov: 50, ease: 'linear' }]);
keys(8, [{ f: 0, pos: [-1.2, 1.38, RIG_Z], look: [EYE_X, EYE_Y, RIG_Z], fov: 50 }, { f: 40, pos: [2.85, 1.25, RIG_Z], look: [EYE_X, EYE_Y, RIG_Z], fov: 46, ease: 'easeIn' }, { f: 41, pos: [2.5, 1.35, 3.0], look: [3.15, 1.22, RIG_Z], fov: 40 }, { f: 72, pos: [2.55, 1.33, 2.85], look: [3.15, 1.22, RIG_Z], fov: 39 }]);
keys(9, [{ f: 0, pos: [2.9, 2.05, 0.4], look: [1.55, 1.15, -2.0], fov: 46 }, { f: 58, pos: [2.75, 1.9, 0.15], look: [1.6, 1.15, -2.05], fov: 44 }]);
keys(10, [{ f: 0, pos: [2.75, 1.45, -1.05], look: [1.85, 1.2, -2.3], fov: 40 }, { f: 40, pos: [2.65, 1.42, -1.25], look: [1.88, 1.2, -2.3], fov: 39 }]);
keys(11, [{ f: 0, pos: Sk(4.2, 0.9, 7.0), look: Sk(5.4, 0, 0), fov: 44 }, { f: 51, pos: Sk(5.6, 0.7, 6.6), look: Sk(5.9, 0, 0), fov: 44 }]);
keys(12, [{ f: 0, pos: Sk(4.45, 0.12, 0.35), look: Sk(5.24, 0.0, 0), fov: 36 }, { f: 42, pos: Sk(4.65, 0.06, 0.18), look: Sk(5.24, 0.0, 0), fov: 33 }]);
keys(13, [{ f: 0, pos: Sk(4.75, 0.1, 1.65), look: Sk(4.85, -0.05, 0), fov: 40 }, { f: 46, pos: Sk(4.8, 0.08, 1.5), look: Sk(4.85, -0.05, 0), fov: 39 }]);
keys(14, [{ f: 0, pos: Sk(4.4, 0.2, 0.32), look: Sk(5.24, -0.02, 0), fov: 42 }, { f: 33, pos: Sk(4.45, 0.18, 0.28), look: Sk(5.24, -0.02, 0), fov: 41 }]);
keys(15, [{ f: 0, pos: Sk(-5.5, 0.9, 1.6), look: Sk(1.5, 0, 0), fov: 46 }, { f: 73, pos: Sk(-4.8, 0.7, -0.8), look: Sk(1.5, 0, 0), fov: 46 }]);
keys(16, [{ f: 0, pos: [0.65, 1.95, 2.55], look: [MAPT[0], MAPT[1] + 0.1, MAPT[2]], fov: 42 }, { f: 43, pos: [0.45, 1.85, 2.35], look: [MAPT[0], MAPT[1] + 0.1, MAPT[2]], fov: 41 }]);
C[17] = 'mapTop';
keys(18, [{ f: 0, pos: [0.3, 1.6, 0.75], look: [0.2, 1.55, -0.45], fov: 42 }, { f: 36, pos: [0.28, 1.6, 0.6], look: [0.2, 1.55, -0.45], fov: 40 }]);
keys(19, [{ f: 0, pos: Sk(4.6, 0.3, 3.4), look: Sk(4.65, -0.05, 0), fov: 46 }, { f: 55, pos: Sk(4.65, 0.2, 2.7), look: Sk(4.65, -0.05, 0), fov: 44 }]);
keys(20, [{ f: 0, pos: Sk(4.75, 0.1, 2.6), look: Sk(4.75, -0.05, 0), fov: 44 }, { f: 59, pos: Sk(4.75, 0.08, 2.45), look: Sk(4.75, -0.05, 0), fov: 43 }]);
keys(21, [{ f: 0, pos: Rg(1.6, 0.55, 6.2), look: Rg(0.2, 1.45, 0), fov: 50 }, { f: 61, pos: Rg(0.9, 0.6, 5.6), look: Rg(0.2, 1.45, 0), fov: 48 }]);
keys(22, [{ f: 0, pos: Rg(-0.9, 1.65, 2.9), look: Rg(-0.7, 1.6, 0), fov: 46 }, { f: 76, pos: Rg(1.0, 1.65, 2.9), look: Rg(1.0, 1.6, 0), fov: 46 }]);
keys(23, [{ f: 0, pos: Rg(1.75, 2.45, 1.35), look: Rg(1.28, 1.95, 0), fov: 42 }, { f: 67, pos: Rg(1.7, 2.4, 1.2), look: Rg(1.28, 1.95, 0), fov: 41 }]);
keys(24, [{ f: 0, pos: [-1.5, 1.45, -0.5], look: [-5.0, 2.0, -0.6], fov: 48 }, { f: 81, pos: [-1.8, 1.42, -0.55], look: [-5.0, 2.0, -0.6], fov: 46 }]);
keys(25, [{ f: 0, pos: Cm(0.25, 1.45, 2.7), look: Cm(0, 1.1, -0.45), fov: 42 }, { f: 30, pos: Cm(0.2, 1.4, 2.4), look: Cm(0, 1.0, -0.4), fov: 41 }, { f: 37, pos: Cm(0.05, 1.45, 0.75), look: Cm(-0.3, 0.8, 0.1), fov: 40, ease: 'easeOut' }, { f: 87, pos: Cm(0.05, 1.42, 0.7), look: Cm(-0.3, 0.8, 0.1), fov: 39 }]);
keys(26, [{ f: 0, pos: [-2.1, 1.58, 0.45], look: [-2.6, 1.52, -0.6], fov: 42 }, { f: 81, pos: [-2.2, 1.56, 0.3], look: [-2.6, 1.52, -0.6], fov: 40 }]);
keys(27, [{ f: 0, pos: St(0, 2.6, 9.5), look: St(0, 2.4, 0), fov: 44 }, { f: 52, pos: St(0, 2.5, 7.0), look: St(0, 2.3, 0), fov: 42, ease: 'easeIn' }]);
keys(28, [{ f: 0, pos: St(0, 2.5, 6.0), look: St(0, 2.2, -0.35), fov: 40 }, { f: 69, pos: St(0, 2.4, 4.3), look: St(0, 2.2, -0.35), fov: 38 }]);
keys(29, [{ f: 0, pos: [1.7, 1.24, -0.45], look: [1.7, 1.08, -2.1], fov: 42 }, { f: 73, pos: [1.7, 1.22, -0.65], look: [1.7, 1.08, -2.1], fov: 40 }]);
keys(30, [{ f: 0, pos: Sk(4.75, 0.1, 1.6), look: Sk(4.8, -0.05, 0), fov: 40 }, { f: 37, pos: Sk(3.5, 1.4, 8), look: Sk(2.2, 0, 0), fov: 44, ease: 'smooth' }]);
const KICKS = { 1: [{ f: 30, a: 0.01 }], 4: [{ f: 5, a: 0.02 }], 10: [{ f: 9, a: 0.03 }], 13: [{ f: 13, a: 0.01 }, { f: 17, a: 0.01 }, { f: 21, a: 0.01 }], 15: [{ f: 45, a: 0.01 }], 20: [{ f: 35, a: 0.015 }], 23: [{ f: 36, a: 0.025 }], 25: [{ f: 38, a: 0.035 }], 28: [{ f: 9, a: 0.02 }] };
export const camAt = (f) => {
  const S = shotAt(f); let c;
  if (C[S.n] === 'mapTop') { const t = (f - S.a) / 30, a = 0.4 + t * 0.35; c = { pos: [MAPT[0] + Math.cos(a) * 0.12, 2.25 - t * 0.12, MAPT[2] + Math.sin(a) * 0.12], look: [MAPT[0], MAPT[1], MAPT[2]], fov: 40 }; }
  else c = camFromKeys(C[S.n], f, { creep: 0.0008, kicks: (KICKS[S.n] || []).map((k) => ({ f: S.a + k.f, a: k.a })) });
  c.flash = S.n === 27 && f - S.a < 4 ? 0.4 * (1 - (f - S.a) / 4) : 0;
  return c;
};

// ---------- world state ----------
const VIS = { lab: { lab: true, sky: true }, window: { lab: true, sky: true }, sky: { sky: true }, range: { range: true, sky: true }, comm: { comm: true }, stage: { stage: true } };
export const worldAt = (f) => {
  const S = shotAt(f), l = f - S.a, Wd = { vis: VIS[S.loc] };
  if ([4, 11, 12, 13, 14, 19, 20].includes(S.n)) Wd.missile = MS_BIG({ rays: S.n === 11, rayK: M.smooth(ramp(l, 6, 24)) });
  if (S.n === 1 || S.n === 30) Wd.missile = { ...MS_BIG(), flame: true };
  if (S.n === 3) Wd.missile = MS_SKY(f, { rot: [Math.sin(l * 0.12) * 0.25, 0, 0.06] });
  if (S.n === 15) { const k = M.smooth(ramp(l, 6, 30)) * (1 - M.smooth(ramp(l, 40, 66))); Wd.missile = MS_SKY(f, { rot: [-0.6 * k, 0.12 * k, 0] }); }
  if (S.n >= 21 && S.n <= 23) Wd.missile = { pos: Rg(0, 1.59, 0), rot: [0, 0, 0], s: 1, xray: S.n === 22, hatch: S.n === 23 ? 1.2 : 0 };
  if (S.n === 7) Wd.rigX = -2.6 + l * 0.032;
  if (S.n === 8) Wd.rigX = l < 40 ? lerp(-1.55, 2.8, M.easeIn(l / 40)) : 2.85;
  if (S.n === 9) Wd.benchHatch = -1.7;
  if (S.n === 10) Wd.benchHatch = l < 9 ? -1.7 * (1 - M.easeIn(l / 9)) : 0;
  if (S.n === 27) Wd.curtain = l < 34 ? 0 : M.smooth(ramp(l, 34, 52));
  if (S.n === 28) { Wd.curtain = 1; Wd.lamp = { pos: St(0, 4.5, 1.2), i: 22, col: '#fff0c8', d: 9 }; }
  return Wd;
};

// ---------- actor helpers ----------
let T_ = null;
const hu = (who, o, pos, extra = {}) => ({ human: true, key: who + JSON.stringify(o) + (extra.crop || ''), draw: (p) => T_.hFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], blob: true, ground: pos[1], ...extra });
const life = (f, seed, o = {}) => { const i = idle(f, seed); return { seed, blink: blinkAt(f, seed), bob: q(i.bob, 3), tilt: q(i.tilt, 1), headTilt: q(i.headTilt, 1), ...o }; };
const SP = (key, draw, pos, h, dw = 600, dh = 600, extra = {}) => ({ key, draw, dw, dh, h, x: pos[0], y: pos[1], z: pos[2], cw: extra.cw || 384, ...extra });
const PS = (o, pos, h = 0.4, extra = {}) => SP('ps' + JSON.stringify(o), (p) => T_.pigeonSide(p, o), pos, h, 600, 600, { ay: 560, cw: extra.cw || 420, blob: true, ground: pos[1], blobW: h * 0.6, ...extra });
const PF = (o, pos, h = 0.4, extra = {}) => SP('pf' + JSON.stringify(o), (p) => T_.pigeonFront(p, o), pos, h, 600, 600, { ay: 560, cw: extra.cw || 420, blob: true, ground: pos[1], blobW: h * 0.5, ...extra });
const cloud = (i, pos, h) => SP('cloud' + (i % 5), (p) => { p.ol = 0; p.g.translate(300, 200); p.g.scale(1.4, 1.2); p.g.translate(-300, -200); T_.fxCloud(p, (i % 5) + 1); }, pos, h, 600, 400, { cw: 300, ay: 200, noNd: true, depthWrite: false, order: 1, bill: 'full' });
const clouds = (f, speed = 0.35) => { const out = []; for (let i = 0; i < 16; i++) { const span = 80, x = ((i * 23 - f * speed) % span + span) % span - 40; out.push(cloud(i, Sk(x, -6 - (i % 4) * 4 + (i % 3) * 7, -14 - (i % 5) * 9), 6 + (i % 3) * 3)); } return out; };
const peckK = (l, period = 9) => { const ph = (l % period) / period; return q(ph < 0.35 ? M.easeIn(ph / 0.35) : 1 - M.smooth((ph - 0.35) / 0.65), 1); };
const scr = (o, pos, h = 0.46) => SP('scr' + JSON.stringify(o), (p) => T_.targetScreen(p, o), pos, h, 600, 600, { fixed: [0, -Math.PI / 2, 0], ay: 300, cw: 384, order: 3 });

// ---------- actors per shot ----------
export const actorsAt = (f, T) => {
  T_ = T; const S = shotAt(f), l = f - S.a, out = [];
  const sk = (o, pos, extra) => out.push(hu('skinner', life(f, 7, o), pos, extra));
  const inNose = (i, o, h = 0.5) => PS(o, add3(comp(i), [-0.42, 0, 0]), h, { blob: false });
  switch (S.n) {
    case 1: case 30: {
      out.push(...clouds(f, 0.9));
      if (S.n === 1) out.push(inNose(1, { expr: 'focus', peck: peckK(l, 10) }));
      else out.push(PF({ expr: l > 14 && l < 26 ? 'wink' : 'proud', wing: l > 8 ? 1 : 0, blink: 0 }, add3(comp(1), [-0.35, 0, 0]), 0.5, { blob: false }));
      out.push(SP('trail', (p) => T.contrail(p), Sk(-9, 0, 0), 2.2, 600, 300, { cw: 256, ay: 150, noNd: true, depthWrite: false, order: 1 }));
      break;
    }
    case 2: sk({ expr: l < 10 ? 'neutral' : 'pleased', glint: l > 6 && l < 14 ? q(1 - Math.abs(l - 10) / 4, 1) : 0, L: 'hang', R: 'chest' }, [-0.62, 0, -1.6], { crop: [140, 60, 460, 520], ppu: 3.5 }); break;
    case 3: { out.push(...clouds(f, 1.6)); out.push(SP('trail', (p) => T.contrail(p), Sk(-5.5, 0, 0), 0.8, 600, 300, { cw: 256, ay: 150, noNd: true, depthWrite: false })); break; }
    case 4: {
      out.push(...clouds(f, 0.6));
      const turn = l > 8;
      out.push(turn ? PF({ expr: l > 30 ? 'proud' : 'neutral', coo: l > 22 && l < 40 ? q(Math.sin((l - 22) / 18 * Math.PI), 1) : 0, blink: blinkAt(f, 9) }, add3(comp(1), [-0.38, 0, 0.02]), 0.5, { blob: false }) : inNose(1, { expr: 'focus', peck: peckK(l, 8) }));
      out.push(inNose(0, { v: 'speck', expr: 'focus', peck: peckK(l + 3, 10) })); out.push(inNose(2, { v: 'brown', expr: 'focus', peck: peckK(l + 6, 9) }));
      break;
    }
    case 5: {
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { if ((r * 5 + c) % 3 === 2) continue; const v = ['hero', 'speck', 'brown'][(r + c) % 3]; out.push(PF({ v, expr: (r + c) % 4 === 0 ? 'happy' : 'neutral', coo: (f + r * 7 + c * 5) % 40 < 6 ? 0.6 : 0, blink: blinkAt(f, 20 + r * 5 + c) }, [-3.4 + c * 0.72 + 0.33, 0.37 + r * 0.62, -2.95], 0.36, { blob: false, cw: 256 })); }
      sk({ expr: 'pleased', step: q((l * 0.04) % 1, 2) }, [0.9 - l * 0.012, 0, -1.2]);
      break;
    }
    case 6: {
      const peck = l > 14 && l < 30 ? peckK(l - 14, 8) : 0;
      sk({ expr: 'pleased', L: 'hang', R: 'give', look: -0.5, facing: -1 }, [-1.95, 0, 0.15]);
      out.push(PS({ expr: 'happy', peck }, [-1.45, MAPT[1], 0.42], 0.34, { flip: true }));
      out.push(SP('grain', (p) => T.grainDots(p), [-1.6, MAPT[1] + 0.003, 0.42], 0.18, 600, 600, { flat: true, ay: 300, cw: 128 }));
      break;
    }
    case 7: case 8: {
      const rx = S.n === 7 ? -2.6 + l * 0.032 : (l < 40 ? lerp(-1.55, 2.8, M.easeIn(l / 40)) : 2.85);
      const atEye = S.n === 8 && l >= 40;
      out.push(PS({ harness: true, expr: atEye ? 'happy' : 'focus', bob: atEye ? 0 : q(Math.sin(l * 0.5) * 0.3, 1), peck: atEye ? peckK(l, 8) : 0 }, [rx, 1.28, RIG_Z], 0.42, { blob: false }));
      if (atEye) out.push(SP('grain', (p) => T.grainDots(p), [3.42, 0.95, RIG_Z], 0.18, 600, 600, { fixed: [0, -Math.PI / 2, 0], ay: 300, cw: 128 }));
      if (S.n === 7) sk({ expr: 'focused', L: 'hold', R: 'hang', look: 0.6, facing: 1, step: q((l * 0.05) % 1, 2) }, [rx - 0.9, 0, 1.2]);
      break;
    }
    case 9: {
      const k = M.smooth(ramp(l, 14, 44));
      sk({ expr: l < 30 ? 'pleased' : 'focused', L: 'cup', R: 'cup', look: 0.4 }, [1.25, 0, -1.6]);
      out.push(PS({ expr: l > 36 ? 'shock' : 'neutral', look: 0.6 }, [lerp(1.3, 1.62, k), lerp(1.08, 1.25, k), lerp(-1.42, -2.2, k)], 0.3, { blob: false }));
      break;
    }
    case 10: { if (l > 14) { const pk = M.back(ramp(l, 14, 22)); out.push(PF({ expr: l > 26 ? 'proud' : 'shock', blink: 0 }, [BENCH[0] + 0.4, BENCH[1] + 0.1 + pk * 0.12, BENCH[2] + 0.08], 0.26, { blob: false })); } break; }
    case 11: { out.push(...clouds(f, 0.5)); for (let i = 0; i < 3; i++) out.push(inNose(i, { v: ['speck', 'hero', 'brown'][i], expr: 'focus', peck: peckK(l + i * 3, 10) })); out.push(SP('ship', (p) => T.targetScreen(p, {}), Sk(9, 0, 0), 1.6, 600, 600, { ay: 300, cw: 256, noNd: true })); break; }
    case 12: { out.push(scr({ marks: l > 30 ? [[300, 330]] : [] }, Sk(5.225, 0.0, 0))); out.push(PS({ expr: 'focus', look: 1 }, add3(comp(1), [-0.6, 0, 0.12]), 0.5, { blob: false })); break; }
    case 13: {
      const pk = l > 8 && l < 34 ? peckK(l - 8, 8) : 0, n = Math.min(3, Math.max(0, Math.floor((l - 8) / 8)));
      out.push(scr({ marks: [[300, 330], [312, 324], [294, 338]].slice(0, n) }, Sk(5.225, 0.0, 0)));
      out.push(PS({ expr: l > 34 ? 'proud' : 'focus', peck: pk }, add3(comp(1), [-0.33, 0, 0.02]), 0.5, { blob: false }));
      break;
    }
    case 14: { const dx = -Math.min(1, l / 18) * 110; out.push(scr({ dx, arrow: l > 12 ? -1 : 0, marks: [[300 + dx, 330]] }, Sk(5.225, 0.0, 0))); out.push(PS({ expr: 'focus', peck: l > 16 ? peckK(l - 16, 7) : 0, look: -0.5 }, add3(comp(1), [-0.33, 0, 0.02]), 0.5, { blob: false })); break; }
    case 15: { out.push(...clouds(f, 1.4)); out.push(SP('trail', (p) => T.contrail(p), Sk(-5.5, 0, 0), 0.8, 600, 300, { cw: 256, ay: 150, noNd: true, depthWrite: false })); break; }
    case 16: {
      out.push(PS({ harness: true, expr: 'focus', peck: peckK(l, 9) }, [MAPT[0] - 0.15, MAPT[1], MAPT[2] + 0.05], 0.36, { blob: false }));
      sk({ expr: 'focused', L: 'hold', R: 'chest', look: -0.5 }, [MAPT[0] + 1.0, 0, MAPT[2] - 0.6]);
      break;
    }
    case 17: { const k = M.smooth(ramp(l, 2, 14)); out.push(SP('lock' + q(k, 1), (p) => { const g = p.g; g.strokeStyle = '#d8323a'; g.lineWidth = 16; g.beginPath(); g.arc(300, 300, 200 - 90 * k, 0, 7); g.stroke(); g.lineWidth = 10; g.beginPath(); g.moveTo(300, 40); g.lineTo(300, 560); g.moveTo(40, 300); g.lineTo(560, 300); g.stroke(); }, [MAPT[0], MAPT[1] + 0.006, MAPT[2]], 0.4, 600, 600, { flat: true, ay: 300, cw: 256, noNd: true })); break; }
    case 18: sk({ expr: l < 14 ? 'focused' : 'raised', L: 'hold', R: 'chest', glint: l > 16 && l < 22 ? 1 : 0 }, [0.2, 0, -0.45], { crop: [120, 60, 480, 620], ppu: 3.2 }); break;
    case 19: {
      out.push(...clouds(f, 0.4));
      for (let i = 0; i < 3; i++) { const born = 6 + i * 10, s = M.back(ramp(l, born, born + 7)); if (s > 0.02) out.push(PS({ v: ['brown', 'hero', 'speck'][i], expr: l > born + 10 ? 'proud' : 'happy' }, add3(comp(i), [-0.33, 0, 0.02]), 0.5 * s, { blob: false })); }
      break;
    }
    case 20: {
      out.push(...clouds(f, 0.4));
      const flip = l > 34;
      out.push(PS({ v: 'brown', expr: 'focus', peck: peckK(l, 9), look: -1 }, add3(comp(0), [-0.33, 0, 0.02]), 0.5, { blob: false }));
      out.push(PS({ v: 'hero', expr: 'focus', peck: peckK(l + 4, 9), look: -1 }, add3(comp(1), [-0.33, 0, 0.02]), 0.5, { blob: false }));
      out.push(PS({ v: 'speck', expr: l < 20 ? 'focus' : l < 34 ? 'sheepish' : 'focus', look: flip ? -1 : 1, peck: l < 18 || flip ? peckK(l + 2, 9) : 0 }, add3(comp(2), [-0.33, 0, 0.02]), 0.5, { blob: false }));
      break;
    }
    case 21: {
      const x = lerp(3.2, 0.9, M.smooth(ramp(l, 0, 40))), turn = l > 44, w = Math.floor(l / 4) % 2;
      out.push(SP('pel' + (turn ? 't' : 'w' + w), (p) => T.pelicanSprite(p, { turn: turn ? 1 : 0, step: turn ? 0 : w * 0.25 }), Rg(x, 0, 1.3), 1.15, 600, 600, { ay: 570, cw: 420, blob: true, ground: RANGE[1], blobW: 0.7, flip: true }));
      out.push(hu('engineer', life(f, 31, { expr: turn ? 'raised' : 'pleased', L: 'hang', R: turn ? 'point' : 'hip', facing: 1 }), Rg(-2.6, 0, 0.9)));
      break;
    }
    case 22: break;
    case 23: {
      const sq = l < 26 ? M.smooth(ramp(l, 10, 26)) : 0, pp = l >= 30 ? M.easeOut(ramp(l, 30, 48)) : 0;
      const y = l < 10 ? lerp(2.9, 2.18, M.easeIn(l / 10)) : l < 30 ? 2.18 : 2.18 + pp * 1.4;
      out.push(SP('bomb' + q(sq, 1) + (sq > 0.5 ? 's' : ''), (p) => T.bombSprite(p, sq, sq > 0.5 ? 'squish' : 'neutral'), Rg(1.27 + pp * 0.6, y, 0.02), 0.32, 600, 600, { ay: 500, cw: 300, roll: q(pp * 3, 1) }));
      if (l > 40) out.push(PF({ expr: 'happy', blink: 0 }, Rg(1.18, 1.93, 0.0), 0.22, { blob: false }));
      break;
    }
    case 24: {
      for (let i = 0; i < 3; i++) out.push(PS({ v: ['brown', 'hero', 'speck'][i], expr: 'sheepish', look: -1 }, [-3.45, WIN.y0, -1.25 + i * 0.55], 0.34, { flip: true, blob: false }));
      for (let i = 0; i < 2; i++) { const k = ((l / 81) + i * 0.5) % 1; out.push(SP('plane', (p) => T.planeSprite(p), [-18, 6.5 + i * 1.6, -9 + k * 22], 2.2, 600, 600, { cw: 256, ay: 300, noNd: true, bill: 'full', flip: true })); }
      break;
    }
    case 25: { const st = l < 36 ? 0.1 : l < 40 ? 1 : 0.6; out.push(hu('usofficial', life(f, 41, { expr: 'deadpan', L: 'hang2', R: 'stamp', propR: 'stamp', stampY: st }), Cm(0.1, 0, -0.78))); break; }
    case 26: {
      const tap = q(Math.abs(Math.sin(l * 0.3)) * 2, 1);
      sk({ expr: l < 20 ? 'neutral' : 'pleased', R: l > 24 ? 'brow' : 'hang', L: 'hang2', headTilt: tap }, [-2.6, 0, -0.6], { crop: [100, 40, 500, 640], ppu: 3.2 });
      out.push(PS({ expr: 'happy', coo: l > 40 && l < 56 ? 0.7 : 0, look: 0.5 }, [-2.33, 1.31, -0.55], 0.26, { blob: false }));
      break;
    }
    case 27: break;
    case 28: {
      const bow = l > 18 && l < 40 ? Math.sin((l - 18) / 22 * Math.PI) : 0;
      out.push(PF({ expr: 'happy', bow: q(bow, 2), wing: l > 46 ? 1 : 0, blink: 0 }, St(0, 1.98, -0.35), 0.62, { blob: false }));
      out.push(SP('trophy', (p) => T.trophy(p), St(0.55, 1.98, -0.3), 0.42, 600, 600, { ay: 480, cw: 256 }));
      if (l > 6) for (let i = 0; i < 3; i++) out.push(SP('conf' + (l % 8) + i, (p) => T.confetti(p, l + i * 40), St(-1.6 + i * 1.6, 3.2 - (i % 2) * 0.4, 0.4), 2.6, 600, 600, { ay: 300, cw: 256, noNd: true, depthWrite: false, order: 5 }));
      break;
    }
    case 29: { ['brown', 'hero', 'speck'].forEach((v, i) => out.push(PF({ v, expr: i === 1 ? 'proud' : 'happy', blink: blinkAt(f, 50 + i), coo: i === 1 && l > 30 && l < 44 ? 0.6 : 0 }, [1.42 + i * 0.28, BENCH[1], -2.15], 0.27))); break; }
  }
  return out;
};

// ---------- overlay ----------
const CAPS = [
  [1, 0.1, 'WORLD WAR TWO'], [2, 1.42, 'AN AMERICAN SCIENTIST'], [3, 2.45, 'STEER A MISSILE'], [4, 3.9, 'WITH PIGEONS'], [6, 6.34, 'B.F. SKINNER'],
  [8, 9.1, 'STEER TOWARD A TARGET'], [9, 11.5, 'NEXT…'], [10, 13.45, '…INSIDE A MISSILE'], [11, 14.8, 'A LENS…'], [12, 16.5, 'A TINY SCREEN'],
  [13, 17.9, 'PECKED IT'], [14, 19.45, 'OFF-CENTER'], [15, 20.55, 'CORRECT COURSE'], [17, 24.45, 'ON A STREET MAP'], [18, 25.1, 'FIVE MINUTES'],
  [19, 26.65, 'THREE PIGEONS'], [20, 29.2, 'MAJORITY VOTE'], [21, 32.2, 'THE PELICAN'], [22, 33.6, 'NO ROOM…'], [23, 35.75, '…FOR EXPLOSIVES'],
  [24, 37.4, 'NEVER FLEW IN COMBAT'], [26, 43.0, 'A CRACKPOT IDEA'], [27, 45.7, 'DECADES LATER'], [28, 47.45, 'IG NOBEL PRIZE'], [29, 50.7, 'IDEA CRAZY?'], [30, 52.1, 'REMEMBER THE PIGEONS'],
];
const TOPBAND = new Set([2, 5, 6, 9, 16, 18, 21, 24, 25, 26, 28, 29]);
const HILITE = ['PIGEONS', 'MISSILE', 'SKINNER', 'TARGET', 'SCREEN', 'PECKED', 'OFF-CENTER', 'COURSE', 'FIVE', 'THREE', 'MAJORITY', 'PELICAN', 'EXPLOSIVES', 'COMBAT', 'CRACKPOT', 'IG', 'NOBEL', 'CRAZY?'];
const wrap = (g, text, maxW) => { const w = text.split(' '), lines = []; let cur = ''; for (const x of w) { const t = cur ? cur + ' ' + x : x; if (g.measureText(t).width > maxW && cur) { lines.push(cur); cur = x; } else cur = t; } if (cur) lines.push(cur); return lines; };
const caption = (g, text, W, y, k) => {
  const fs = Math.round(W * 0.078); g.font = `900 ${fs}px 'Noto Sans', 'Liberation Sans', sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const lines = wrap(g, text, W * 0.84), s = M.back(k, 2.2);
  g.save(); g.translate(W / 2, y); g.scale(s, s);
  lines.forEach((ln, i) => { const yy = (i - (lines.length - 1) / 2) * fs * 1.12; let x = -g.measureText(ln).width / 2;
    for (const wd of ln.split(' ')) { const ww = g.measureText(wd).width; g.lineWidth = fs * 0.2; g.strokeStyle = '#241726'; g.strokeText(wd, x + ww / 2, yy); g.fillStyle = HILITE.includes(wd.replace(/…/g, '')) ? '#ffd23f' : '#ffffff'; g.fillText(wd, x + ww / 2, yy); x += ww + g.measureText(' ').width; } });
  g.restore();
};
const pop = (g, W, H, x, y, text, k, col = '#ffd23f', size = 0.12, rot = 0.12) => { const s = M.back(clamp(k), 2.4); g.save(); g.translate(W * x, H * y); g.rotate(rot); g.scale(s, s); const fs = Math.round(W * size); g.font = `900 ${fs}px 'Noto Sans', sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = fs * 0.18; g.strokeStyle = '#241726'; g.strokeText(text, 0, 0); g.fillStyle = col; g.fillText(text, 0, 0); g.restore(); };
export const drawOverlay = (g, f, W, H, T) => {
  const S = shotAt(f), l = f - S.a, ts = f / 30;
  const cues = CAPS.filter((c) => c[0] === S.n && ts >= c[1]);
  if (cues.length) { const c = cues[cues.length - 1]; caption(g, c[2], W, TOPBAND.has(S.n) ? H * 0.17 : H * 0.7, clamp((ts - c[1]) * 30 / 5)); }
  if (S.n === 6 && l > 4) { const k = M.easeOut(clamp((l - 4) / 8)); g.save(); g.translate(-W * (1 - k), 0); g.fillStyle = '#241726'; g.fillRect(W * 0.06, H * 0.62, W * 0.62, H * 0.075); g.fillStyle = '#ffd23f'; g.fillRect(W * 0.06, H * 0.62, W * 0.02, H * 0.075); g.font = `900 ${Math.round(W * 0.052)}px 'Noto Sans', sans-serif`; g.fillStyle = '#ffffff'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('B.F. SKINNER', W * 0.11, H * 0.645); g.font = `700 ${Math.round(W * 0.032)}px 'Noto Sans', sans-serif`; g.fillStyle = '#c8d0e0'; g.fillText('PSYCHOLOGIST', W * 0.11, H * 0.678); g.restore(); }
  if (S.n === 15 && l > 10) { const k = M.smooth(clamp((l - 20) / 30)), r = W * (0.28 - 0.12 * k), cx = W * (0.5 + 0.18 * (1 - k)), cy = H * 0.45; g.save(); g.strokeStyle = k > 0.95 ? '#4fe08a' : '#ff4a4a'; g.lineWidth = W * 0.008; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); g.beginPath(); g.moveTo(cx - r * 1.3, cy); g.lineTo(cx - r * 0.5, cy); g.moveTo(cx + r * 0.5, cy); g.lineTo(cx + r * 1.3, cy); g.moveTo(cx, cy - r * 1.3); g.lineTo(cx, cy - r * 0.5); g.moveTo(cx, cy + r * 0.5); g.lineTo(cx, cy + r * 1.3); g.stroke(); g.restore(); if (k > 0.95) pop(g, W, H, 0.5, 0.3, 'LOCKED', (l - 50) / 5, '#4fe08a', 0.07, 0); }
  if (S.n === 18) { const k = clamp(l / 18), cx = W * 0.27, cy = H * 0.62, r = W * 0.19; g.save(); g.fillStyle = '#d8dce2'; g.strokeStyle = '#241726'; g.lineWidth = W * 0.012; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.stroke(); g.fillRect(cx - W * 0.025, cy - r - W * 0.06, W * 0.05, W * 0.05); g.strokeRect(cx - W * 0.025, cy - r - W * 0.06, W * 0.05, W * 0.05); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82); g.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92); g.stroke(); } const a = -Math.PI / 2 + k * Math.PI * 2 * 5; g.strokeStyle = '#d8323a'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * r * 0.75, cy + Math.sin(a) * r * 0.75); g.stroke(); g.font = `900 ${Math.round(W * 0.06)}px 'Noto Sans', sans-serif`; g.fillStyle = '#241726'; g.textAlign = 'center'; g.textBaseline = 'middle'; const sec = Math.round(k * 300); g.fillText(`${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`, cx, cy + r * 0.4); g.restore(); }
  if (S.n === 20 && l > 36) pop(g, W, H, 0.78, 0.35, '2–1', (l - 36) / 5, '#ffd23f', 0.13, 0.1);
  if (S.n === 25 && l > 37) { const k = clamp((l - 37) / 4), s = 1.8 - 0.8 * M.easeOut(k); g.save(); g.translate(W / 2, H * 0.5); g.rotate(-0.18); g.scale(s, s); g.globalAlpha = Math.min(1, k * 2); const fs = Math.round(W * 0.1); g.font = `900 ${fs}px 'Noto Sans', sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText('CANCELLED').width + fs * 0.6; g.lineWidth = fs * 0.12; g.strokeStyle = '#c8282e'; g.strokeRect(-w / 2, -fs * 0.72, w, fs * 1.44); g.fillStyle = '#c8282e'; g.fillText('CANCELLED', 0, 4); g.restore(); }
  if (S.n === 25 && l > 50) pop(g, W, H, 0.5, 0.68, '1944', (l - 50) / 5, '#ffffff', 0.12, 0);
  if (S.n === 27 && l < 36) { for (let i = 0; i < 6; i++) { const k = clamp((l - i * 5) / 10); if (k <= 0) continue; const P = new T.Pen(g); g.save(); g.translate(W * (0.2 + (i % 3) * 0.3) + k * W * 0.6 * (i % 2 ? 1 : -1), H * (0.35 + (i % 2) * 0.2) - k * H * 0.4); g.rotate(k * 2 * (i % 2 ? 1 : -1)); g.scale(W / 1500, W / 1500); g.translate(-300, -300); T.calendarPage(P, String(1950 + i * 12)); g.restore(); } }
  if (S.n === 23 && l > 18 && l < 30) pop(g, W, H, 0.3, 0.42, 'SQUISH!', (l - 18) / 4, '#ffffff', 0.08, -0.2);
  if (S.n === 13 && l > 8 && l < 34) pop(g, W, H, 0.78, 0.4, 'TOK!', ((l - 8) % 8) / 3, '#ffffff', 0.07, 0.15);
};
