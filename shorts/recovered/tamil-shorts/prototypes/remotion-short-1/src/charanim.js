// Reusable acting system: smooth keyed tracks, walking with planted feet, saccades, voice-driven talking.
import { M, clamp, ramp, lerp } from './motion.js';
const NUM = { facing: [0, 0.3, 'over'], look: [0, 0.14, 'sm'], tilt: [0, 0.3, 'sm'], lift: [0, 0.25, 'sm'], fw: [0, 0.3, 'sm'], lw: [0, 0.2, 'sm'] };
const E = { sm: M.smooth, over: (k) => M.back(k, 1.1) };
/** Evaluate a key list [[t, {expr, L, R, facing, look, tilt, lift, fw, lw, snap}], ...] with blends instead of pose snaps. */
export const evalTrack = (keys, t) => {
  const o = { expr: 'neutral', L: 'hang', R: 'hang', exprT: -9, snapT: -9 }, ch = {}, arm = { L: { from: 'hang', to: 'hang', t: -9 }, R: { from: 'hang', to: 'hang', t: -9 } };
  for (const c in NUM) ch[c] = { from: NUM[c][0], to: NUM[c][0], t: -9 };
  for (const [a, p] of keys) { if (a > t) break;
    if (p.snap) o.snapT = a;
    for (const c in NUM) if (p[c] !== undefined) { const v = lerp(ch[c].from, ch[c].to, E[NUM[c][2]](ramp(a, ch[c].t, ch[c].t + NUM[c][1]))); if (p.snap) { ch[c] = { from: p[c], to: p[c], t: a }; } else ch[c] = { from: v, to: p[c], t: a }; }
    for (const s of ['L', 'R']) if (p[s] !== undefined && p[s] !== arm[s].to) arm[s] = { from: p.snap ? 'hang' : arm[s].to, to: p[s], t: a };
    if (p.expr !== undefined && p.expr !== o.expr) { o.expr = p.expr; o.exprT = a; } }
  for (const c in NUM) o[c] = lerp(ch[c].from, ch[c].to, E[NUM[c][2]](ramp(t, ch[c].t, ch[c].t + NUM[c][1])));
  o.L = arm.L.to; o.R = arm.R.to;
  const blend = (A) => { const k = M.back(ramp(t, A.t, A.t + 0.26), 0.9); return k < 1 ? { from: A.from, k: Math.round(k * 50) / 50 } : null; };
  o.blendL = blend(arm.L); o.blendR = blend(arm.R);
  const dt = t - o.exprT; o.accent = dt >= 0 && dt < 1 ? Math.exp(-dt * 8) : 0;
  o.forceBlink = (dt >= 0 && dt < 0.07) || (t - o.snapT >= 0 && t - o.snapT < 0.1) ? 1 : 0;
  return o;
};
/** Deterministic eye darts. */
const hash = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
export const saccade = (f, seed) => { const n = Math.floor((f + seed * 19) / (26 + seed)); return { x: (hash(n + seed) - 0.5) * 0.45, y: (hash(n * 3 + seed) - 0.5) * 1.0 }; };
/** Walk table with planted feet: stride follows speed and closes to zero at the stop, so the walker ends with feet together. */
export const walkTable = (f0, f1, posFn, cycle = 1.665, vRef = 1.25) => {
  const T = new Map(); let ph = 0, prev = posFn(f0 / 30);
  for (let f = f0; f <= f1; f++) { const p = posFn(f / 30), ds = Math.hypot(p[0] - prev[0], p[1] - prev[1]); prev = p;
    const stop = clamp((f1 - f) / 9), start = clamp((f - f0 + 4) / 8), sv = clamp((ds * 30) / vRef, 0.3, 1), stride = sv * M.smooth(stop) * M.smooth(start);
    ph = (ph + ds / (cycle * Math.max(0.3, sv))) % 1; T.set(f, { phase: Math.round(ph * 1000) / 1000, stride: Math.round(stride * 100) / 100 }); }
  return T;
};
