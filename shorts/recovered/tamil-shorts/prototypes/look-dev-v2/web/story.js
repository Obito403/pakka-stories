// LOOK-DEV v2 — character + FX pass. Tamil Nadu temple street, golden hour. Look test only (no narration, no figures).
// Shows: reference-style faces (dot/ring eyes, rage, worry, smug, joy), TN cast + accessories, 2D FX (sweat, shock lines, steam, anger vein, sparkles), whip-pan transitions, side-view walk.
import { M, camFromKeys, idle, blinkAt, q, clamp, ramp, lerp } from './motion.js';
import { drawAccessories } from './accessories.js';
import { steamPuffs, sweat, sparkles, shockLines, angerVein, fxCard } from './fx2d.js';
export const FPS = 30, TOTAL = 360;
const X0 = 500, sm = M.smooth;
const K = (p, l, fov, cinf) => ({ p, l, fov, cinf });
const DEF = [
  ['crane', 0.0, K([-1, 17, 14], [0, 9, -40], 44, 4), K([0.5, 2.5, 11], [0, 4.5, -30], 40, 6)],
  ['macro', 2.0, K([3.0, 0.9, 8.0], [4.2, 1.45, 3.3], 36, 12), K([3.6, 1.55, 5.6], [4.2, 1.45, 3.2], 30, 12)],
  ['orbit', 3.5, K([1.4, 1.6, 7.0], [3.7, 1.5, 3.2], 38, 7), K([6.0, 1.8, 6.0], [3.7, 1.5, 3.2], 38, 7)],
  ['street', 5.5, K([-4.8, 1.4, 7.6], [-2.0, 1.55, 2.6], 40, 6), K([-3.6, 1.5, 6.2], [-1.6, 1.6, 3.1], 36, 6)],
  ['rage', 7.5, K([-1.9, 1.65, 5.3], [-1.45, 1.65, 3.2], 26, 14), K([-1.6, 1.65, 4.5], [-1.45, 1.65, 3.2], 21, 14)],
  ['pull', 9.0, K([-0.6, 1.7, 6.8], [-1.0, 1.6, 3.2], 34, 7), K([0.6, 2.4, 9.5], [0.6, 1.6, 3.2], 42, 6)],
  ['lineA', 9.8, K([-0.5, 1.5, 9.0], [-0.5, 1.5, 6.0], 34, 8), K([-0.5, 1.5, 8.2], [-0.5, 1.5, 6.0], 32, 8)],
  ['lineB', 10.9, K([0.0, 1.5, 9.0], [0.0, 1.5, 6.0], 34, 8), K([0.0, 1.5, 8.2], [0.0, 1.5, 6.0], 32, 8)],
];
const CUTS = [5.5, 9.0, 9.8, 10.9];
export const SHOTS = DEF.map((d, i) => ({ id: d[0], a: Math.round(d[1] * 30), b: (DEF[i + 1] ? Math.round(DEF[i + 1][1] * 30) : TOTAL) - 1, A: d[2], B: d[3], scene: 'tn', light: 'tn' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { tn: { az: -90, el: 12, sky: '#c4d4ff', ground: '#e8a860', hemi: 2.0, sun: '#ffa440', sunI: 4.4, fill: '#ffe0bc', fillI: 1.6, fog: '#ffd2a2', fogNear: 45, fogFar: 260, skyTop: '#4f78e8', skyHor: '#ffb866',
  sunDisc: '#fff0c0', sunSize: 0.0009, sat: 1.2, gain: '#fff4e4', vig: 0.2, shadowExt: 26, bloom: 0.32, ink: 0 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
export const camAt = (f) => {
  const S = shotAt(f), lf = f - S.a, len = S.b - S.a;
  const c = camFromKeys([{ f: 0, pos: S.A.p, look: S.A.l, fov: S.A.fov }, { f: len, pos: S.B.p, look: S.B.l, fov: S.B.fov }], lf, { creep: 0 });
  const whip = Math.max(0, ...CUTS.map((t) => 1 - Math.abs(f - t * 30) / 5));
  return { pos: [c.pos[0] + X0, c.pos[1], c.pos[2]], look: [c.look[0] + X0, c.look[1], c.look[2]], fov: c.fov, roll: 0, shadowAt: [X0 + 1, 0.5, 4], flash: 0, whip };
};
export const dofAt = (f) => { const C = camAt(f), S = shotAt(f), t = sm(ramp(f - S.a, 0, S.b - S.a)); return { focus: Math.hypot(C.pos[0] - C.look[0], C.pos[1] - C.look[1], C.pos[2] - C.look[2]), cinf: lerp(S.A.cinf, S.B.cinf, t) }; };
export const worldAt = (f) => ({ scene: 'tn', t: f / 30, o: {} });

// ---------- cast ----------
const SIDE = { jacket: '#b9a84a', pants: '#2a2d3a', boots: '#2a1a10', hat: 'cap', cap: '#2d2d33', moustache: '#14100e', skin: '#b8805a' };
const PURPLE = '#a56bdc';
const person = (who, seed, f, ex, x, z, extra = {}) => { const i = idle(f, seed); return { who, x: X0 + x, z, o: { seed, noodle: true, blink: blinkAt(f, seed), bob: q(i.bob, 3), tilt: q(i.tilt, 1), headTilt: q(i.headTilt, 1), facing: 0, look: 0, L: 'hang', R: 'hang', ...ex }, ...extra }; };
const cast = (f) => {
  const t = f / 30, out = [];
  const stallT = t < 9.0;
  if (stallT) {
    const pour = t > 2.0 && t < 3.6;
    out.push(person('teaOwner', 5, f, { expr: t < 4.6 ? 'smile' : 'smug', L: pour ? 'reach' : (t < 2.0 ? 'wave' : 'hang'), lift: pour ? 0.25 : 0, wv: q(f * 0.4, 1), facing: -1, look: -0.5 }, 4.6, 2.25));
    out.push(person('womanCustomer', 12, f, { expr: t < 4.2 ? 'neutral' : t < 4.4 ? 'wide' : 'worry', R: t > 4.6 && t < 5.4 ? 'cheek' : 'hang', facing: 1, look: 0.5 }, 3.0, 4.3));
  }
  // auto driver: side-view walk in, then front-view rage
  if (t >= 5.5 && t < 9.0) {
    const tw = sm(ramp(t, 5.5, 6.7)), x = lerp(-4.4, -1.4, tw);
    if (t < 6.75) out.push({ who: 'autoDriver', side: { phase: ((x + 4.4) / 1.665) % 1, dir: 1 }, x: X0 + x, z: 3.2, o: { seed: 31, expr: 'smile', blink: 0 } });
    else { const rage = t > 7.1; out.push(person('autoDriver', 31, f, { expr: rage ? 'rage' : 'smug', skin: rage ? PURPLE : undefined, L: rage ? 'up' : 'hang', R: rage ? 'up' : 'hang', facing: 1, look: 0.4, headTilt: rage ? q(5 * Math.sin(t * 28), 1) : 0 }, -1.4, 3.2)); }
  }
  if (t >= 9.0 && t < 9.8) {
    out.push(person('autoDriver', 31, f, { expr: 'joy', L: 'up', facing: 1 }, -1.0, 3.2)); out.push(person('teaOwner', 5, f, { expr: 'joy', R: 'up', facing: -1 }, 0.4, 3.0)); out.push(person('womanCustomer', 12, f, { expr: 'smile', facing: 1 }, 1.7, 3.4));
  }
  const lw = t >= 9.8 && t < 10.9 ? [['autoDriver', 31, 'rage', -1.3], ['teaOwner', 5, 'smile', -0.5], ['womanCustomer', 12, 'worry', 0.3]] : t >= 10.9 ? [['itWorker', 41, 'smug', -1.3], ['schoolKid', 43, 'joy', -0.45], ['priest', 47, 'smile', 0.4], ['farmer', 49, 'wide', 1.2]] : [];
  lw.forEach(([w, sd, ex, x], i) => out.push(person(w, sd, f, { expr: ex, skin: ex === 'rage' ? PURPLE : undefined, facing: i % 2 ? -1 : 1, blush: w === 'schoolKid', L: i === 1 ? 'wave' : 'hang', wv: q(f * 0.4, 1) }, x, 6.0, { scale: w === 'schoolKid' ? 0.72 : 1 })));
  return out;
};
export const actorsAt = (f, T) => { window.__T = T; return cast(f).map((a) => a.side
  ? { key: 'S' + a.who + q(a.side.phase, 3), draw: (p) => window.__T.bodySide(p, SIDE, { phase: a.side.phase, expr: a.o.expr, mode: 'march', blink: 0, seed: a.o.seed }), x: a.x, y: 0.18, z: a.z, flip: a.side.dir < 0, order: 3, tint: '#fff2e0' }
  : { key: a.who + JSON.stringify(a.o), draw: (p) => { window.__T.characterFront(p, a.who, a.o); drawAccessories(p, window.__T, a.who, a.o); }, x: a.x, y: 0.18, z: a.z, s: a.scale || 1, order: 3, tint: '#fff2e0' }); };

// ---------- 2D FX (placed beside faces) ----------
export const fxAt = (f) => {
  const t = f / 30, out = [], k = (a, b) => q(clamp((t - a) / (b - a)), 2), HY = 0.18 + 1.52;
  if (t >= 4.2 && t < 5.5) { const u = k(4.2, 5.5); out.push(fxCard('sw' + u, (p) => sweat(p, u), X0 + 3.0, HY + 0.05, 4.5, 0.6, 430)); }
  if (t >= 4.2 && t < 4.9) { const u = k(4.2, 4.9); out.push(fxCard('sh' + u, (p) => shockLines(p, u), X0 + 3.0, HY, 4.45, 0.7, 500)); }
  if (t >= 4.6 && t < 5.5) { const u = k(4.6, 5.5); out.push(fxCard('sp' + u, (p) => sparkles(p, u), X0 + 4.6, HY, 2.4, 0.7, 500)); }
  if (t >= 7.1 && t < 9.0) { const u = q((t * 0.9) % 1, 2); out.push(fxCard('st' + u, (p) => steamPuffs(p, u), X0 - 1.4, HY, 3.35, 0.62, 560)); out.push(fxCard('av' + u, (p) => angerVein(p, u), X0 - 1.4, HY, 3.35, 0.62, 560)); }
  if (t >= 9.0 && t < 9.8) { const u = k(9.0, 9.8); for (const x of [-1.0, 0.4, 1.7]) out.push(fxCard('sq' + x + u, (p) => sparkles(p, u), X0 + x, HY, 3.2, 0.7, 500)); }
  return out;
};
export const overlayAt = () => {};
