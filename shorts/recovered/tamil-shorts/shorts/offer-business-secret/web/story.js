// Short 1 v2 — "ஒண்ணு வாங்குனா ஒண்ணு ஃப்ரீ". Timed to voice/tamil_offer_business_secret.wav (41.04 s, 30 fps) via the SRT cue times.
// Audio + SRT are authoritative and untouched. Figures on screen (MRP 100, shop cost 40/80, pay 100, 20, +4) are the narration's
// own numbers, labelled "மாதிரி கணக்கு"; the ₹20 is shown as a margin BEFORE shop expenses, not net profit.
// Rules: see <PROJECTS>/SHORTS_PRODUCTION_RULES.md (faces never covered, no cropping, action every 1-2 s, sequential graphics).
import { M, camFromKeys, idle, blinkAt, q, clamp, ramp, lerp } from './motion.js';
import * as G from './graphics.js';
export const FPS = 30, TOTAL = Math.round(41.04 * 30); // 1231
const X0 = { shop: 100, godown: 300 };
const t2f = (s) => Math.round(s * 30);
const sm = M.smooth, bk = M.back;
const K = (p, l, fov) => [p, l, fov];

// ---------- shots: [id, start s, scene, light, camA, camB] (cuts at SRT cue starts / phrase beats) ----------
const DEF = [
  ['hookA', 0, 'shop', 'shop', K([1.6, 1.5, 5.4], [1.4, 1.95, 0.9], 40), K([0.2, 1.5, 5.4], [0.0, 1.95, 0.9], 40)],            // tracking: customer walks in with 2 packs
  ['hookB', 1.5, 'shop', 'shop', K([-0.1, 1.5, 4.2], [-0.7, 1.9, 1.0], 34), K([-0.5, 1.5, 3.7], [-0.85, 1.95, 1.0], 32)],
  ['doubtA', 2.8, 'shop', 'shop', K([-0.4, 1.5, 5.0], [-0.2, 1.95, 0.4], 38), K([-0.5, 1.5, 4.6], [-0.3, 1.95, 0.4], 38)],     // she sets the packs down
  ['doubtB', 3.6, 'shop', 'shop', K([-1.3, 1.5, 3.6], [-0.9, 1.95, 1.0], 32), K([-1.15, 1.5, 3.2], [-0.9, 1.95, 1.0], 30)],   // close-up, scratching head
  ['yes', 4.5, 'shop', 'shop', K([0.9, 1.0, 3.2], [0.4, 1.8, -0.5], 36), K([0.7, 1.1, 2.8], [0.4, 1.85, -0.5], 32)],         // low angle, shopkeeper laughs
  ['secretA', 5.7, 'shop', 'shop', K([2.8, 1.5, 3.0], [0.3, 1.7, 0.1], 36), K([2.4, 1.5, 3.3], [0.2, 1.7, 0.1], 36)],         // side angle
  ['secretB', 6.6, 'shop', 'shop', K([0.3, 1.7, 1.6], [0.2, 1.1, 0.4], 36), K([0.25, 1.55, 1.3], [0.2, 1.08, 0.45], 30)],     // product shot: ledger
  ['first', 7.4, 'shop', 'shop', K([0.5, 1.5, 4.2], [0.1, 1.95, 0.0], 36), K([0.2, 1.5, 3.8], [0.1, 1.95, 0.0], 36)],
  ['mrp', 8.7, 'shop', 'shop', K([-0.25, 1.5, 1.7], [-0.26, 1.5, -0.38], 30), K([-0.2, 1.55, 1.2], [-0.26, 1.5, -0.38], 28)], // product macro: pack in hand
  ['mrp2', 10.0, 'shop', 'shop', K([0.7, 1.5, 3.0], [0.3, 1.9, -0.3], 34), K([0.55, 1.5, 2.6], [0.3, 1.95, -0.3], 30)],
  ['cost2', 11.7, 'shop', 'shop', K([-0.25, 1.45, 2.0], [-0.25, 1.2, 0.45], 34), K([-0.25, 1.35, 1.5], [-0.25, 1.2, 0.45], 30)], // product shot: two packs
  ['pay', 13.5, 'shop', 'shop', K([-0.3, 1.5, 4.2], [-0.3, 1.9, 0.4], 36), K([0, 1.5, 3.6], [0, 1.9, 0.4], 36)],
  ['gainA', 14.9, 'shop', 'shop', K([0.5, 1.45, 3.6], [0.6, 1.7, 0.2], 36), K([0.9, 1.4, 3.0], [0.9, 1.5, 0.4], 32)],
  ['gainB', 16.0, 'shop', 'shop', K([1.3, 1.4, 2.2], [1.35, 1.3, 0.5], 30), K([1.35, 1.5, 1.7], [1.35, 1.35, 0.5], 26)],     // coin stack close-up
  ['companyA', 17.3, 'shop', 'shop', K([-0.8, 1.7, 6.8], [0.1, 2.0, 0], 40), K([0.3, 1.7, 6.0], [0.2, 2.0, 0], 40)],
  ['companyB', 19.5, 'shop', 'shop', K([0.9, 1.5, 3.8], [0.4, 1.95, -0.3], 34), K([0.6, 1.5, 3.4], [0.4, 1.95, -0.3], 34)],
  ['exp1a', 21.8, 'godown', 'godown', K([0.0, 1.6, 7.2], [0, 1.7, -2.0], 42), K([0.0, 1.55, 5.8], [0, 1.7, -2.0], 42)],        // wide aisle, keeper walks in
  ['exp1b', 23.2, 'godown', 'godown', K([-1.6, 1.4, 0.5], [-3.0, 1.2, -2.0], 34), K([-1.9, 1.4, 0.2], [-3.0, 1.2, -2.2], 32)], // dusty cartons
  ['exp2', 24.4, 'godown', 'godown', K([0.9, 1.5, 3.6], [0.3, 1.95, 0.2], 34), K([0.7, 1.5, 3.2], [0.3, 2.0, 0.2], 30)],
  ['exp3a', 26.3, 'godown', 'godown', K([3.2, 1.2, 4.2], [1.5, 1.0, -0.5], 38), K([1.5, 1.3, 5.0], [0.8, 1.0, 0.8], 38)],      // tracking: trolley rolls out
  ['exp3b', 27.4, 'godown', 'godown', K([0.5, 1.5, 3.8], [0.3, 1.95, 0.2], 34), K([0.4, 1.5, 3.2], [0.3, 2.0, 0.2], 30)],
  ['impt', 28.5, 'shop', 'golden', K([0.9, 1.4, 3.0], [0.4, 1.95, -0.5], 28), K([0.55, 1.4, 2.4], [0.4, 2.0, -0.5], 24)],
  ['extraA', 30.4, 'shop', 'shop', K([-2.4, 1.5, 5.4], [-2.6, 1.95, 1.0], 40), K([-0.9, 1.5, 5.0], [-1.0, 1.95, 0.9], 38)],    // tracking: customer walks in
  ['extraB', 32.4, 'shop', 'shop', K([-0.3, 1.7, 2.8], [-0.3, 1.35, 0.55], 34), K([-0.5, 1.6, 3.6], [-0.5, 1.6, 0.6], 36)],     // basket close-up -> medium
  ['realA', 35.0, 'shop', 'shop', K([0.9, 1.4, 3.6], [0.4, 1.95, -0.5], 34), K([0.6, 1.4, 3.0], [0.4, 2.0, -0.5], 30)],
  ['realB', 36.3, 'shop', 'shop', K([-0.1, 1.6, 6.0], [0, 1.9, 0.3], 40), K([-0.1, 1.6, 5.4], [0, 1.9, 0.3], 40)],
  ['thinkA', 37.4, 'shop', 'shop', K([-1.3, 1.5, 3.8], [-1.0, 1.95, 1.0], 32), K([-1.15, 1.5, 3.4], [-0.95, 1.95, 1.0], 30)],
  ['thinkB', 39.0, 'shop', 'shop', K([-0.5, 1.5, 4.2], [-0.6, 1.9, 0.6], 34), K([-0.1, 1.5, 6.0], [-0.2, 1.9, 0.3], 40)],      // pull-back for the CTA
];
export const SHOTS = DEF.map((d, i) => ({ id: d[0], a: t2f(d[1]), b: (DEF[i + 1] ? t2f(DEF[i + 1][1]) : TOTAL) - 1, scene: d[2], light: d[3], cam: [d[4], d[5]] }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

// ---------- lights ----------
const BASE = { fogNear: 30, fogFar: 200, sat: 1.1, vig: 0.26, shadowExt: 7 };
export const LIGHTS = {
  shop: { ...BASE, az: 70, el: 52, sky: '#ffe9c8', ground: '#8a6a4a', hemi: 1.45, sun: '#ffd9a0', sunI: 1.5, fog: '#f3dcb8', skyTop: '#f5d9a8', skyHor: '#f8e6c4', gain: '#fff4e4' },
  golden: { ...BASE, az: 20, el: 20, sky: '#b9a8d0', ground: '#7a5a46', hemi: 1.05, sun: '#ffb877', sunI: 2.7, fog: '#f2c79c', skyTop: '#7c7cc0', skyHor: '#ffcf94', gain: '#fff2e2', vig: 0.34 },
  // warehouse: low side sun through the racks, cool fill, depth haze toward the far door
  godown: { ...BASE, az: 100, el: 28, sky: '#b8c4d8', ground: '#6a5a46', hemi: 0.85, sun: '#ffd09a', sunI: 2.4, fog: '#a9b2c0', fogNear: 9, fogFar: 46, skyTop: '#a9b2c0', skyHor: '#c8ccd4', sat: 1.08, vig: 0.34, shadowExt: 13, gain: '#fff1de' },
};
export const lightFor = (S) => ({ ...LIGHTS[S.light] });

// ---------- cameras / lens ----------
export const camAt = (f) => {
  const S = shotAt(f), lf = f - S.a, len = S.b - S.a, [A, B] = S.cam, x0 = X0[S.scene];
  const c = camFromKeys([{ f: 0, pos: A[0], look: A[1], fov: A[2] }, { f: len, pos: B[0], look: B[1], fov: B[2] }], lf, { creep: 0 });
  const pos = [c.pos[0] + x0, c.pos[1], c.pos[2]], look = [c.look[0] + x0, c.look[1], c.look[2]];
  return { pos, look, fov: c.fov, roll: 0, shadowAt: [look[0], 0.5, look[2]], flash: 0 };
};
export const dofAt = (f) => { const C = camAt(f); return { focus: Math.hypot(C.pos[0] - C.look[0], C.pos[1] - C.look[1], C.pos[2] - C.look[2]), cinf: 6 }; };

// ---------- choreography ----------
const KX = 0.4, KZ = -0.5, CZ = 1.0;                       // shopkeeper behind the counter, customer in front
const mv = (a, b, t0, t1, t, arc = 0) => { const k = sm(ramp(t, t0, t1)); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + Math.sin(k * Math.PI) * arc, lerp(a[2], b[2], k)]; };
const merge = (t, arr) => { const o = { expr: 'neutral', L: 'hang', R: 'hang', facing: 0, look: 0, tilt: 0, lift: 0, fw: 0, lw: 0 }; for (const [a, p] of arr) if (t >= a) Object.assign(o, p); return o; };
const CS = [ // customer (womanCustomer)
  [0, { expr: 'smile', L: 'belly', R: 'belly', facing: -1, look: -0.5 }], [2.4, { facing: 1, look: 0.6 }],
  [2.8, { expr: 'nervous', L: 'hang', R: 'hang' }], [3.6, { L: 'temple', look: 0.5, fw: 1 }],
  [4.5, { expr: 'shock', L: 'cheek', R: 'cheek', look: 0, fw: 0 }], [5.1, { expr: 'relief', L: 'hang', R: 'hang' }],
  [5.7, { expr: 'smile', L: 'belly', facing: 1, look: 0.8 }], [7.4, { expr: 'neutral', L: 'hang', look: 0.2 }],
  [8.9, { R: 'point', look: 0.5 }], [10.0, { R: 'hang', expr: 'smile' }], [11.7, { R: 'up', expr: 'neutral' }],
  [13.5, { R: 'reach', expr: 'smile' }], [14.9, { expr: 'shock', L: 'cheek', R: 'cheek' }],
  [17.3, { expr: 'neutral', L: 'hip', R: 'hang', fw: 0.8 }], [19.5, { expr: 'smile' }],
  [30.4, { expr: 'smile', L: 'hang', R: 'hang', fw: 0, facing: 1, look: 0.5 }],
  [35.0, { expr: 'shock', L: 'up', R: 'up' }], [36.3, { expr: 'smile', L: 'hang', R: 'hang' }],
  [37.4, { expr: 'neutral', L: 'temple', look: 0.5, fw: 1 }], [39.0, { expr: 'smile', L: 'hang', R: 'thumb', fw: 0 }], [40.2, { R: 'wave' }],
];
const KS = [ // shopkeeper (elderShopkeeper)
  [0, { expr: 'smile', facing: -1, look: -0.5 }], [0.6, { L: 'wave' }], [1.7, { L: 'hang', facing: -0.3 }],
  [2.8, { expr: 'nervous', L: 'hip', R: 'hip', facing: 1, look: 0.6 }], [4.2, { expr: 'grin' }],
  [4.5, { expr: 'laugh', L: 'belly', R: 'thumb', lw: 1 }],
  [5.7, { expr: 'smile', lw: 0, L: 'point', R: 'hang', tilt: 7, facing: 1, look: 0.8 }], [6.6, { expr: 'smile_closed', L: 'hang', R: 'hip', tilt: 3 }],
  [7.4, { expr: 'smile', tilt: 0, L: 'reach', lift: 0.1, R: 'hang', facing: -1, look: -0.4 }],
  [8.7, { lift: 0.3, R: 'point' }], [10.0, { expr: 'grin', R: 'hang', lift: 0.2 }],
  [11.7, { L: 'hip', R: 'up', lift: 0 }], [13.5, { expr: 'smile', R: 'hang', L: 'reach' }],
  [14.9, { expr: 'laugh', L: 'hang', R: 'up', lw: 1 }], [16.0, { L: 'up' }],
  [17.3, { expr: 'smile', lw: 0, L: 'hip', R: 'hip', fw: 0.9 }], [19.5, { L: 'hip', R: 'point', fw: 0, facing: 1 }],
  [21.8, { expr: 'neutral', L: 'hang', R: 'hang', look: 0, facing: 0 }], [23.4, { expr: 'nervous', L: 'cheek', R: 'hip' }],
  [24.4, { expr: 'pained', fw: 1 }], [26.3, { expr: 'grin', fw: 0, L: 'reach', R: 'reach', lift: 0 }], [27.4, { R: 'up', L: 'hip' }],
  [28.5, { expr: 'stern', look: 0, facing: 0, L: 'hang', R: 'hang' }], [29.2, { L: 'point' }],
  [30.4, { expr: 'smile', L: 'hang', R: 'wave' }], [32.0, { R: 'hang' }], [34.3, { L: 'thumb' }],
  [35.0, { expr: 'laugh', L: 'up', R: 'up', lw: 1 }], [37.4, { expr: 'smile', lw: 0, L: 'hang', R: 'thumb' }], [39.6, { R: 'wave' }],
];
const IT = [32.9, 33.4, 33.9, 34.35];                                // the four extra items land in the basket
const custX = (t) => (t < 2.4 ? lerp(2.2, -0.9, sm(ramp(t, 0, 2.4))) : t < 30.4 ? -0.9 : t < 32.3 ? lerp(-3.6, -1.0, sm(ramp(t, 30.4, 32.3))) : -1.0);
const custWalk = (t) => (t < 2.4 ? { step: ((2.2 - custX(t)) / 1.6) % 1, yaw: -0.45 } : t >= 30.4 && t < 32.3 ? { step: ((custX(t) + 3.6) / 1.6) % 1, yaw: 0.45 } : null);
const keeperPos = (t) => { if (t >= 21.8 && t < 23.4) { const k = sm(ramp(t, 21.8, 23.4)); return { x: lerp(2.3, 0.3, k), z: lerp(-2.6, 0.2, k), walk: { step: (((1 - k) * 2.0) / 0.8) % 1, yaw: -0.4 } }; } if (t >= 23.4 && t < 28.5) return { x: 0.3, z: 0.2, walk: null }; return { x: KX, z: KZ, walk: null }; };
const inItemReach = (t) => IT.some((ti) => t >= ti - 0.25 && t < ti + 0.12);
const cast = (f) => {
  const t = f / 30, S = shotAt(f), out = [], x0 = X0[S.scene];
  const mk = (seed, st, walk) => { const i = idle(f, seed); const o = { seed, expr: st.expr, L: st.L, R: st.R, lift: q(st.lift, 2), facing: q(clamp(st.facing + st.fw * Math.sin(t * 3.2), -1, 1), 2), look: q(st.look, 2), blink: blinkAt(f, seed), bob: q(i.bob + (st.lw ? Math.abs(Math.sin(f * 0.5)) * 0.02 : 0), 3), tilt: q(i.tilt + st.tilt, 1), headTilt: q(i.headTilt + (st.fw ? 4 * Math.sin(t * 6) : 0), 1) };
    if (st.L === 'temple' || st.R === 'temple') o.swirl = q((f * 0.35) % 6.283, 1); if (st.L === 'wave' || st.R === 'wave') o.wv = q(f * 0.4, 1); if (walk) o.step = q(walk.step, 2); return o; };
  if (S.scene === 'godown' || !(t >= 28.5 && t < 30.4)) {
    const kp = keeperPos(t), ks = merge(t, KS); out.push({ who: 'elderShopkeeper', o: mk(6, ks, kp.walk), x: x0 + kp.x, z: kp.z, yaw: kp.walk ? kp.walk.yaw : 0, order: 2 });
  } else { const kp = keeperPos(t); out.push({ who: 'elderShopkeeper', o: mk(6, merge(t, KS), null), x: x0 + kp.x, z: kp.z, yaw: 0, order: 2 }); }
  if (S.scene === 'shop' && !(t >= 28.5 && t < 30.4)) {
    const cs = merge(t, CS), w = custWalk(t);
    if (t >= 32.5 && t < 35.0) cs.R = inItemReach(t) ? 'reach' : 'hang';
    out.push({ who: 'womanCustomer', o: mk(12, cs, w), x: x0 + custX(t), z: CZ, yaw: w ? w.yaw : 0, order: 3 });
  }
  return out;
};
export const actorsAt = (f, T) => { window.__T = T; return cast(f).map((a) => ({ key: a.who + JSON.stringify(a.o) + a.yaw, draw: (p) => window.__T.characterFront(p, a.who, a.o), x: a.x, y: 0, z: a.z, yaw: a.yaw, order: a.order, tint: '#fff3e2' })); };

// ---------- props (3D) ----------
const CA = [-0.40, 1.25, 0.45], CB = [-0.14, 1.25, 0.45], KH = [KX - 0.66, 1.5, KZ + 0.1];
const packPos = (i, t) => {
  const belly = [custX(t) + (i ? 0.13 : -0.13), 0.95, CZ + 0.14, 0.08 * Math.sin(t * 9) * (t < 2.4 ? 1 : 0)], home = i ? CB : CA, d = 0.2 * i;
  if (t < 2.8 + d) return belly;
  if (t < 3.6 + d) return [...mv(belly, home, 2.8 + d, 3.6 + d, t, 0.2), 0];
  if (i === 0) { if (t < 7.6) return [...home, 0]; if (t < 8.5) return [...mv(home, KH, 7.6, 8.5, t, 0.1), 0]; if (t < 11.5) return [...KH, 0]; if (t < 12.1) return [...mv(KH, home, 11.5, 12.1, t, 0.1), 0]; return [...home, 0]; }
  const b = t > 12.2 && t < 12.7 ? Math.sin((t - 12.2) / 0.5 * Math.PI) * 0.1 : 0; return [home[0], home[1] + b, home[2], 0];
};
const SLOT = [[-0.40, 1.24, 0.50], [-0.20, 1.24, 0.50], [-0.40, 1.24, 0.64], [-0.20, 1.24, 0.64]];
const itemPos = (i, t) => { if (t < IT[i]) return { x: 0, y: 0, z: 0, s: 0, ry: 0 }; const p = ramp(t, IT[i], IT[i] + 0.4), k = sm(p), h = [-0.34, 1.42, 1.0]; return { x: lerp(h[0], SLOT[i][0], k), y: lerp(h[1], SLOT[i][1], k) + Math.sin(k * Math.PI) * 0.25, z: lerp(h[2], SLOT[i][2], k), s: lerp(0.4, 1, k), ry: p * 6 }; };
const noteAt = (t) => { const nt = sm(ramp(t, 13.6, 14.4)), np = [lerp(custX(t) + 0.66, KX - 0.66, nt), lerp(1.42, 1.38, nt) + Math.sin(nt * Math.PI) * 0.1, lerp(CZ, KZ + 0.05, nt)]; return { vis: t >= 13.55 && t < 14.7, x: np[0], y: np[1], z: np[2], rz: (1 - nt) * 0.3 }; };
export const worldAt = (f) => {
  const S = shotAt(f), t = f / 30;
  if (S.scene === 'godown') { const k = sm(ramp(t, 26.4, 27.9)); return { scene: 'godown', t, o: { tx: lerp(1.7, 1.0, k), tz: lerp(-1.5, 1.2, k) } }; }
  return { scene: 'shop', t, o: {
    drawer: t > 13.9 && t < 37.4 ? sm(ramp(t, 13.9, 14.7)) : 0, coins: Math.round(sm(ramp(t, 15.1, 16.1)) * 36), tag: 0,
    packs: t < 28.5, packA: packPos(0, t), packB: packPos(1, t), basketVis: t >= 30.4, itemPos: [0, 1, 2, 3].map((i) => itemPos(i, t)), note: noteAt(t),
  } };
};

// ---------- 2D burst effects (3D cards, placed beside faces, never on them) ----------
const FX = (key, draw, pos, s) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5 });
const BURSTS = [[4.55, [KX + 0.85, 1.7, -0.2], 0.5], [16.05, [1.35, 1.55, 0.5], 0.45], [35.2, [KX + 0.85, 1.7, -0.2], 0.5]];
export const fxAt = (f, T) => { const t = f / 30, out = []; for (const [t0, p, s] of BURSTS) if (t >= t0 && t < t0 + 0.6) { const k = q((t - t0) / 0.6, 2); out.push(FX('b' + t0 + k, (pen) => T.fxBurst(pen, k, '#fff3b0', 12, 40, 230), [100 + p[0], p[1] - 1.63 * s, p[2]], s)); } return out; };

// ---------- sound cues (-> work/cues.json -> audio.py) ----------
const steps = (a, b, d) => { const o = []; for (let t = a; t < b; t += d) o.push([+t.toFixed(2), 'step']); return o; };
export const SFX = [
  [0.0, 'pop'], [0.15, 'sparkle'], [2.8, 'whoosh'], [4.5, 'whoosh'], [4.55, 'ding'], [5.7, 'pop'], [7.4, 'pop'], [8.8, 'pop'], [10.0, 'pop'], [11.8, 'pop'], [12.5, 'pop'],
  [13.55, 'rustle'], [13.7, 'pop'], [15.2, 'coin'], [15.35, 'coin'], [15.5, 'coin'], [15.65, 'coin'], [15.8, 'coin'], [15.95, 'coin'], [16.05, 'ding'], [16.1, 'pop'],
  [17.4, 'pop'], [18.6, 'pop'], [21.9, 'pop'], [23.0, 'thud'], [24.5, 'pop'], [25.0, 'thud'], [26.4, 'whoosh'], [26.7, 'pop'], [28.6, 'thud'],
  [32.9, 'pop'], [33.4, 'pop'], [33.9, 'pop'], [34.35, 'pop'], [35.2, 'kaching'], [37.5, 'pop'], [39.0, 'pop'],
  ...steps(0.3, 2.3, 0.38), ...steps(21.9, 23.3, 0.32), ...steps(30.5, 32.2, 0.38),
];

// ---------- on-screen position of faces (for the face-safe overlay layout and for qa.mjs) ----------
const proj = (C, p) => {
  const fw = C.look.map((v, i) => v - C.pos[i]), n = Math.hypot(...fw), z0 = fw.map((v) => v / n);
  let r = [z0[2], 0, -z0[0]]; const rn = Math.hypot(...r); r = r.map((v) => v / rn);
  const u = [z0[1] * r[2] - z0[2] * r[1], z0[2] * r[0] - z0[0] * r[2], z0[0] * r[1] - z0[1] * r[0]];
  const d = p.map((v, i) => v - C.pos[i]), x = d[0] * r[0] + d[1] * r[1] + d[2] * r[2], y = d[0] * u[0] + d[1] * u[1] + d[2] * u[2], z = d[0] * z0[0] + d[1] * z0[1] + d[2] * z0[2];
  if (z < 0.1) return null; const th = Math.tan(C.fov * Math.PI / 360);
  return { x: 540 * (1 + x / (z * th * 0.5625)), y: 960 * (1 - y / (z * th)), z, k: 960 / (z * th) };
};
export const faces = (f) => { const C = camAt(f), out = []; for (const a of cast(f)) { const p = proj(C, [a.x + a.o.tilt * 0.01, 1.5 + a.o.bob * 1.5, a.z]); if (!p) continue; const r = 0.36 * p.k; if (p.x + r > 0 && p.x - r < 1080 && p.y + r > 0 && p.y - r < 1920) out.push({ who: a.who, x: p.x, y: p.y, r }); } return out; };

// ---------- infographic overlay (design units 1080x1920; laid out in the free band above/below faces) ----------
const OV = [];
const show = (a, b, fn, o = {}) => OV.push({ a, b, fn, h: o.h || 520, cy: o.cy || 550, nopop: !!o.nopop });
const num = (g, x, y, r, s) => G.at(g, x, y, 1, 0, () => { g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = G.YEL; g.fill(); g.lineWidth = 12; g.strokeStyle = G.INK; g.stroke(); G.txt(g, s, 0, 6, r * 1.45, G.RED, r * 1.2); });
show(0, 2.8, (g, t, d, e) => { const s = 1 + 0.06 * Math.sin(t * 8); G.at(g, 540, 480, s, 0, () => { G.burst(g, 190, 270, 12, G.YEL, t * 0.4); G.txt(g, '1+1', 0, -8, 230, G.RED, 420); }); G.at(g, 540, 770, s, -0.06, () => { G.panel(g, 620, 170, G.RED); G.txt(g, 'ஃப்ரீ!', 0, 4, 130, '#fff', 540); }); }, { nopop: true, h: 660, cy: 520 });
show(2.8, 4.5, (g, t, d, e) => { G.at(g, 540, 420, e.s, Math.sin(t * 10) * 0.05, () => G.txt(g, '?', 0, 0, 380, G.YEL, 400)); G.at(g, 540, 730, e.s, 0, () => { G.panel(g, 700, 190, '#2a2250'); G.txt(g, 'நஷ்டம்?', 0, 4, 140, '#fff', 600); }); }, { h: 600, cy: 530 });
show(4.5, 5.9, (g, t, d, e) => G.at(g, 540, 520, e.s, 0.05, () => { G.panel(g, 760, 230, G.GRN); G.txt(g, 'வராது!', 0, 6, 170, '#fff', 660); }), { h: 260, cy: 520 });
show(5.7, 7.4, (g, t, d, e) => { G.at(g, 540, 520, e.s, -0.04, () => { G.panel(g, 700, 210, '#2a2250'); G.txt(g, 'சீக்ரெட்', 0, 6, 150, G.YEL, 600); }); G.at(g, 250, 400, 1, t * 2, () => G.sparkle(g, 36, G.YEL)); G.at(g, 840, 650, 1, -t * 2, () => G.sparkle(g, 30, '#fff')); }, { h: 320, cy: 530 });
show(7.4, 8.7, (g, t, d, e) => { G.at(g, 210, 520, e.s, 0, () => { g.beginPath(); g.arc(0, 0, 105, 0, 7); g.fillStyle = G.YEL; g.fill(); g.lineWidth = 12; g.strokeStyle = G.INK; g.stroke(); G.txt(g, '1', 0, 6, 150, G.RED, 120); }); G.at(g, 640, 520, e.s, 0, () => { G.panel(g, 700, 190, '#2a2250'); G.txt(g, 'முதல் கணக்கு', 0, 6, 100, '#fff', 620); }); }, { h: 260, cy: 520 });
show(8.7, 10.0, (g, t, d, e) => { G.at(g, 230, 520, e.s, -0.08, () => G.pack(g, 250)); G.at(g, 690, 520, e.s, 0, () => { G.panel(g, 600, 170, '#fff6dd'); G.txt(g, 'MRP ₹100', 0, 4, 105, G.RED, 520); }); }, { h: 280, cy: 520 });
show(10.0, 11.7, (g, t, d, e) => { G.at(g, 230, 440, 1, 0, () => G.pack(g, 190)); G.at(g, 690, 440, 1, 0, () => { G.panel(g, 600, 130, '#fff6dd'); G.txt(g, 'MRP ₹100', 0, 4, 82, G.RED, 520); }); G.at(g, 230, 575, e.s, 0, () => G.arrow(g, 0, -40, 0, 50, G.TEAL, 24)); G.at(g, 560, 720, e.s, 0, () => { G.panel(g, 800, 180, G.TEAL); G.txt(g, 'கடைக்கு ₹40', 0, 4, 115, '#fff', 720); }); }, { h: 520, cy: 560 });
show(11.7, 13.5, (g, t, d, e) => { G.at(g, 200, 470, e.s, -0.06, () => G.pack(g, 190)); G.at(g, 200, 615, e.s, 0, () => G.txt(g, '₹40', 0, 0, 100, G.YEL, 220)); const e2 = G.env(t - 0.4, d - 0.4); G.at(g, 370, 490, e2.s, 0, () => G.txt(g, '+', 0, 0, 120, '#fff', 120)); G.at(g, 540, 470, e2.s, 0.06, () => G.pack(g, 190)); G.at(g, 540, 615, e2.s, 0, () => G.txt(g, '₹40', 0, 0, 100, G.YEL, 220)); if (t > 0.9) { const e3 = G.env(t - 0.9, d - 0.9); G.at(g, 830, 545, e3.s, 0.05, () => { G.panel(g, 340, 200, G.RED); G.txt(g, '= ₹80', 0, 4, 112, '#fff', 300); }); } }, { h: 340, cy: 535 });
show(13.5, 14.9, (g, t, d, e) => { G.at(g, 540, 520, e.s, -0.03, () => { G.panel(g, 780, 210, G.GRN); G.txt(g, 'நீங்க ₹100', 0, 6, 120, '#fff', 700); }); }, { h: 240, cy: 520 });
show(14.9, 17.3, (g, t, d, e) => {
  const h1 = 200 * sm(clamp(t / 0.5)), h2 = 160 * sm(clamp((t - 0.45) / 0.5)), base = 640;
  g.save(); g.lineWidth = 12; g.strokeStyle = G.INK; g.fillStyle = G.GRN; G.rr(g, 120, base - h1, 170, h1, 18); g.fill(); g.stroke(); g.fillStyle = G.RED; G.rr(g, 330, base - h2, 170, h2, 18); g.fill(); g.stroke();
  if (t > 1.15) { const k = sm(clamp((t - 1.15) / 0.3)); g.fillStyle = G.YEL; G.rr(g, 120, base - 200, 170, 40 * k, 10); g.fill(); g.stroke(); } g.restore();
  G.txt(g, '₹100', 205, base - h1 - 48, 70, '#fff', 190); if (t > 0.45) G.txt(g, '₹80', 415, base - h2 - 48, 70, '#fff', 190);
  if (t > 1.0) { const e2 = G.env(t - 1.0, d - 1.0); G.at(g, 770, 470, e2.s, 0, () => { G.panel(g, 420, 120, '#2a2250'); G.txt(g, '₹100 − ₹80', 0, 4, 66, '#fff', 380); }); }
  if (t > 1.45) { const e3 = G.env(t - 1.45, d - 1.45); G.at(g, 770, 620, e3.s, 0.05, () => { G.burst(g, 100, 150, 10, G.YEL, t); G.txt(g, '₹20', 0, 4, 110, G.RED, 200); }); }
  if (t > 1.9) { const e4 = G.env(t - 1.9, d - 1.9); G.at(g, 540, 800, e4.s, 0, () => { G.panel(g, 800, 190, '#fff6dd'); G.txt(g, 'கடை செலவுகளுக்கு', 0, -40, 74, G.INK, 740, '#fff6dd00'); G.txt(g, 'முன்', 0, 40, 74, G.INK, 740, '#fff6dd00'); }); }
}, { h: 600, cy: 620 });
show(17.3, 21.8, (g, t, d, e) => { num(g, 170, 470, 90, '2'); G.at(g, 410, 480, e.s, 0, () => G.factory(g, 220)); G.at(g, 410, 690, e.s, 0, () => G.txt(g, 'கம்பெனி', 0, 0, 90, '#fff', 330)); if (t > 0.6) { const e2 = G.env(t - 0.6, d - 0.6); G.at(g, 650, 520, e2.s, 0, () => G.arrow(g, -60, 0, 80, 0, G.YEL, 26)); G.at(g, 860, 500 + Math.sin(t * 4) * 12, e2.s, 0, () => G.moneyBag(g, 200)); } }, { h: 400, cy: 560 });
show(21.8, 24.4, (g, t, d, e) => { num(g, 170, 470, 90, '3'); G.at(g, 500, 470, e.s, 0, () => G.calendar(g, 280, clamp((t - 1.2) / 0.7))); G.at(g, 540, 760, e.s, 0, () => { G.panel(g, 880, 170, '#2a2250'); G.txt(g, 'எக்ஸ்பயரி டேட்', 0, 4, 100, '#fff', 800); }); }, { h: 520, cy: 590 });
show(24.4, 26.2, (g, t, d, e) => { G.at(g, 440, 500, e.s, -0.05, () => G.carton(g, 300)); G.at(g, 440, 500, 1, 0, () => G.bigX(g, 220, clamp((t - 0.5) / 0.5))); }, { h: 320, cy: 500 });
show(26.3, 28.5, (g, t, d, e) => { G.at(g, 540, 520, e.s, 0.04, () => { G.panel(g, 760, 230, G.YEL); G.txt(g, 'செம பிசினஸ்', 0, 6, 140, G.RED, 680); }); G.at(g, 150, 450 + Math.sin(t * 6) * 14, 1, 0, () => G.coin(g, 0, 0, 55)); G.at(g, 930, 450 + Math.cos(t * 6) * 14, 1, 0, () => G.coin(g, 0, 0, 55)); }, { h: 280, cy: 520 });
show(28.6, 30.4, (g, t, d, e) => G.at(g, 540, 500, e.s * (1 + 0.05 * Math.sin(t * 14)), 0, () => { g.beginPath(); g.arc(0, 0, 175, 0, 7); g.fillStyle = G.RED; g.fill(); g.lineWidth = 14; g.strokeStyle = G.INK; g.stroke(); G.txt(g, '!', 0, 8, 280, '#fff', 200); }), { h: 380, cy: 500 });
IT.forEach((ti, i) => show(ti, i < 3 ? IT[i + 1] : 35.0, (g, t, d, e) => G.at(g, 540, 470, e.s, -0.03, () => { G.burst(g, 150, 215, 12, G.YEL, t * 0.3); G.txt(g, '+' + (i + 1), 0, -6, 210, G.RED, 300); }), { h: 440, cy: 470 }));
show(35.0, 37.3, (g, t, d, e) => { G.at(g, 540, 520, e.s, 0.03, () => { G.panel(g, 800, 240, G.YEL); G.txt(g, 'நிஜ லாபமே!', 0, 6, 135, G.RED, 720); }); G.at(g, 150, 450 + Math.sin(t * 6) * 14, 1, 0, () => G.coin(g, 0, 0, 55)); G.at(g, 930, 450 + Math.cos(t * 6) * 14, 1, 0, () => G.coin(g, 0, 0, 55)); }, { h: 280, cy: 520 });
show(37.5, 38.7, (g, t, d, e) => G.at(g, 700, 450, e.s, Math.sin(t * 9) * 0.06, () => G.txt(g, '?', 0, 0, 300, G.YEL, 300)), { h: 340, cy: 450 });
show(39.0, 41.04, (g, t, d, e) => G.at(g, 540, 540, e.s, 0, () => { G.panel(g, 900, 340, G.TEAL); G.txt(g, 'யோசிச்சு', 0, -70, 135, '#fff', 800); G.txt(g, 'வாங்குங்க!', 0, 80, 135, G.YEL, 800); }), { h: 380, cy: 540 });
const DISC = { a: 8.7, b: 17.3 };
export const layoutAt = (f) => { // band chosen in the free space above or below all faces
  const fc = faces(f); const top = fc.length ? Math.min(...fc.map((c) => c.y - c.r)) - 24 : 1500, bot = fc.length ? Math.max(...fc.map((c) => c.y + c.r)) + 24 : 150;
  const hT = top - 150, hB = 1500 - bot; return hT >= hB ? { y0: 150, y1: Math.min(top, 1500), top: true, faces: fc } : { y0: Math.max(bot, 150), y1: 1500, top: false, faces: fc };
};
export const overlayAt = (f, g) => {
  const t = f / 30, L = layoutAt(f);
  for (const o of OV) if (t >= o.a && t < o.b) {
    const k = Math.min(1, (L.y1 - L.y0) / o.h), cyS = L.top ? L.y0 + (o.h * k) / 2 : L.y1 - (o.h * k) / 2, d = o.b - o.a, e = G.env(t - o.a, d); if (o.nopop) e.s = 1;
    g.save(); g.globalAlpha = e.a; g.translate(540, cyS); g.scale(k, k); g.translate(-540, -o.cy); o.fn(g, t - o.a, d, e); g.restore();
  }
  if (t >= DISC.a && t < DISC.b) { g.save(); g.globalAlpha = G.env(t - DISC.a, DISC.b - DISC.a).a; g.translate(540, 1450); G.panel(g, 760, 140, '#2a2250', 36); G.txt(g, 'மாதிரி கணக்கு', 0, 6, 88, G.YEL, 700); g.restore(); }
};
export const overlayInfo = (f) => { const t = f / 30, L = layoutAt(f); return OV.filter((o) => t >= o.a && t < o.b).map((o) => ({ a: o.a, k: Math.min(1, (L.y1 - L.y0) / o.h) })); };
