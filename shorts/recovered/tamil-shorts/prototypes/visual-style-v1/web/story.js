// PROTOTYPE visual-style-v1 — three self-contained test scenes, each 90 frames (3 s @ 30 fps).
// Not a Short: no voice-over, no script, no real figures. Amounts shown are placeholders.
//   tea    : roadside tea stall   — handing over a note, pouring tea, handing back the glass
//   shop   : kirana counter       — drawer opens, coin stack grows, price tag pops (money-reveal beat)
//   street : market street        — rider walks toward camera through stalls and bunting
import { M, camFromKeys, idle, blinkAt, walk, q, clamp, ramp, lerp } from './motion.js';
export const FPS = 30, TOTAL = 270;
const X0 = { tea: 0, shop: 100, street: 200 };
export const SHOTS = [
  { id: 'tea', a: 0, b: 89, light: 'day', scene: 'tea' },
  { id: 'shop', a: 90, b: 179, light: 'shop', scene: 'shop' },
  { id: 'street', a: 180, b: 269, light: 'golden', scene: 'street' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const sm = M.smooth, bk = M.back;
const pulse = (f, a, b, c, d) => sm(ramp(f, a, b)) - sm(ramp(f, c, d)); // rise a..b, hold, fall c..d
const L3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

// ---------- lights ----------
export const LIGHTS = {
  day: { az: 130, el: 48, sky: '#cfe0f4', ground: '#9a8a64', hemi: 1.2, sun: '#fff0d6', sunI: 2.4, fog: '#e6e2cf', fogNear: 45, fogFar: 420,
    skyTop: '#4a96e0', skyHor: '#dcecf5', sat: 1.12, vig: 0.2, shadowExt: 9 },
  shop: { az: 70, el: 52, sky: '#ffe9c8', ground: '#8a6a4a', hemi: 1.45, sun: '#ffd9a0', sunI: 1.5, fog: '#f3dcb8', fogNear: 30, fogFar: 200,
    skyTop: '#f5d9a8', skyHor: '#f8e6c4', sat: 1.1, gain: '#fff4e4', vig: 0.26, shadowExt: 7 },
  golden: { az: 20, el: 20, sky: '#b9a8d0', ground: '#7a5a46', hemi: 1.05, sun: '#ffb877', sunI: 2.7, fog: '#f2c79c', fogNear: 22, fogFar: 140,
    skyTop: '#7c7cc0', skyHor: '#ffcf94', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.14, gain: '#fff2e2', vig: 0.26, shadowExt: 14 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

// ---------- scene geometry shared by actors / world / camera ----------
const TEA = { ox: 0.55, oz: -0.3, cx: -1.0, cz: 1.0, hx: -0.133, gx: -0.30, gz: 0.05 };
const SHOP = { cx: 0.45, cz: -0.5, px: -1.0, pz: 1.0 };
const hand = (cardX, side = 1, lift = 0) => cardX + side * 0.66 + 0 * lift;

// ---------- cameras (keys: f, pos, look, fov; local frame inside each scene) ----------
const CAMS = {
  tea: [
    { f: 0, pos: [3.4, 1.75, 7.6], look: [-0.2, 1.3, 0.2], fov: 40 },
    { f: 40, pos: [1.9, 1.6, 6.0], look: [-0.15, 1.3, 0.1], fov: 38 },
    { f: 89, pos: [0.7, 1.5, 4.7], look: [-0.25, 1.28, 0.05], fov: 36 },
  ],
  shop: [
    { f: 0, pos: [-1.8, 1.65, 5.6], look: [-0.1, 1.3, 0.1], fov: 40 },
    { f: 45, pos: [-0.3, 1.5, 4.6], look: [0.2, 1.3, 0.2], fov: 38, path: [[-1.2, 1.55, 5.2]] },
    { f: 89, pos: [1.1, 1.35, 3.3], look: [0.75, 1.2, 0.3], fov: 34 },
  ],
  street: [
    { f: 0, pos: [1.6, 1.45, 7.8], look: [0, 1.25, -3], fov: 38 },
    { f: 89, pos: [0.5, 1.45, 6.4], look: [0, 1.25, 0.2], fov: 38 },
  ],
};
export const camAt = (f) => {
  const S = shotAt(f), lf = f - S.a, x0 = X0[S.scene];
  const c = camFromKeys(CAMS[S.id], lf, { creep: 0.0004 });
  const pos = [c.pos[0] + x0, c.pos[1], c.pos[2]], look = [c.look[0] + x0, c.look[1], c.look[2]];
  return { pos, look, fov: c.fov, roll: c.roll || 0, shadowAt: [look[0], 0.5, look[2]], flash: 0 };
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => {
  const S = shotAt(f), C = camAt(f), lf = f - S.a, x0 = X0[S.scene];
  if (S.id === 'tea') return { focus: dist(C.pos, [x0 - 0.15, 1.3, 0.05]), cinf: 7 };
  if (S.id === 'shop') return { focus: dist(C.pos, [x0 + lerp(0.1, 0.8, sm(ramp(lf, 20, 80))), 1.25, 0.2]), cinf: 8 };
  const rz = streetRider(f).z; return { focus: dist(C.pos, [x0, 1.2, rz]), cinf: 7 };
};

// ---------- scene timelines ----------
const streetRider = (f) => {
  const lf = f - 180, w = walk(lf, 0, 1.55, 0.9);
  return { z: -3.6 + w.dist, x: 0.15 * Math.sin(lf * 0.045), phase: w.phase };
};
const teaState = (lf) => {
  const e = pulse(lf, 18, 32, 62, 76);                 // jug travels stove <-> hand
  const pour = pulse(lf, 34, 44, 56, 62);
  const lift = 0.15 + 0.55 * pour;
  const handY = 1.42 + 0.31 * lift;
  const jugRest = [-0.85, 0.98, -1.3], jugHand = [TEA.hx, handY, TEA.gz];
  const jp = L3(jugRest, jugHand, e);
  const fill = sm(ramp(lf, 40, 58)) * 0.9 + 0.05;
  const gp0 = [TEA.gx, 1.07, TEA.gz], gp1 = [hand(TEA.cx, 1) + 0.0, 1.3, TEA.cz - 0.05];
  const gp = L3(gp0, gp1, sm(ramp(lf, 64, 82)));
  const nt = sm(ramp(lf, 16, 34)), nS = [hand(TEA.cx, 1), 1.42, TEA.cz], nE = [0.05, 1.09, 0.35];
  const np = L3(nS, nE, nt);
  return { e, pour, handY, o: {
    jug: { vis: true, x: jp[0], y: jp[1], z: jp[2], tilt: pour * 0.75 },
    stream: { vis: pour > 0.55, x: TEA.gx, z: TEA.gz, y0: jp[1] - 0.04, y1: 1.07 + 0.11 * fill },
    glass: { x: gp[0], y: gp[1], z: gp[2], fill },
    note: { vis: lf >= 6 && lf < 44, x: np[0], y: np[1] + Math.sin(nt * Math.PI) * 0.12, z: np[2], rz: (1 - nt) * 0.35 },
  } };
};
const shopState = (lf) => {
  const nt = sm(ramp(lf, 8, 28));
  const nS = [hand(SHOP.px, 1), 1.42, SHOP.pz], nE = [hand(SHOP.cx, -1) + 0.0, 1.38, SHOP.cz + 0.05];
  const np = L3(nS, nE, nt);
  return { nt, o: {
    drawer: sm(ramp(lf, 26, 36)) - sm(ramp(lf, 74, 84)) * 0.0,
    coins: Math.round(sm(ramp(lf, 38, 72)) * 36),
    tag: lf < 46 ? 0 : bk(ramp(lf, 46, 58)),
    note: { vis: lf >= 6 && lf < 36, x: np[0], y: np[1] + Math.sin(nt * Math.PI) * 0.1, z: np[2], rz: (1 - nt) * 0.3 },
  } };
};
export const worldAt = (f) => {
  const S = shotAt(f), lf = f - S.a, t = f;
  if (S.scene === 'tea') return { scene: 'tea', t, o: teaState(lf).o };
  if (S.scene === 'shop') return { scene: 'shop', t, o: shopState(lf).o };
  const r = streetRider(f); const bob = Math.abs(Math.sin(r.phase * Math.PI * 2)) * 0.03;
  return { scene: 'street', t, o: { bag: { x: r.x, y: 1.18 + bob, z: r.z - 0.2 } } };
};

// ---------- actors (2D cards) ----------
const ACT = (who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => window.__T.characterFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
export const actorsAt = (f, T) => {
  window.__T = T;
  const S = shotAt(f), lf = f - S.a, out = [], x0 = X0[S.scene];
  const id = (seed) => { const i = idle(f, seed); return { bob: q(i.bob, 3), tilt: q(i.tilt, 1), headTilt: q(i.headTilt, 1) }; };
  const tint = S.id === 'street' ? '#ffe3c8' : S.id === 'shop' ? '#fff0dc' : '#ffffff';
  if (S.id === 'tea') {
    const st = teaState(lf), reachC = pulse(lf, 6, 14, 26, 34) + pulse(lf, 60, 68, 90, 91);
    out.push(ACT('teaOwner', { seed: 5, expr: lf < 40 ? 'smile' : 'grin', facing: -1, L: st.e > 0.5 ? 'reach' : 'hang', lift: q(0.15 + 0.55 * st.pour, 2), R: 'hang', look: -0.5, blink: blinkAt(f, 5), ...id(5) }, [x0 + TEA.ox, 0, TEA.oz], { tint, order: 2 }));
    out.push(ACT('shopCustomer', { seed: 9, expr: lf < 70 ? 'neutral' : 'grin', facing: 1, L: 'hang', R: reachC > 0.5 ? 'reach' : 'hang', lift: 0, look: 0.5, blink: blinkAt(f, 9), ...id(9) }, [x0 + TEA.cx, 0, TEA.cz], { tint, order: 3 }));
  } else if (S.id === 'shop') {
    const sh = shopState(lf);
    const point = pulse(lf, 46, 54, 68, 76);
    const takeNote = pulse(lf, 8, 16, 30, 38);
    out.push(ACT('cashier', { seed: 7, expr: lf < 46 ? 'neutral' : lf < 66 ? 'smile' : 'grin', facing: -1, L: point > 0.5 ? 'point' : takeNote > 0.5 ? 'reach' : 'hang', lift: 0, R: 'hang', look: -0.4, blink: blinkAt(f, 7), ...id(7) }, [x0 + SHOP.cx, 0, SHOP.cz], { tint, order: 2 }));
    out.push(ACT('womanCustomer', { seed: 12, expr: lf < 46 ? 'neutral' : lf < 76 ? 'shock' : 'relief', facing: 1, L: 'hang', R: takeNote > 0.5 ? 'reach' : 'hang', look: 0.5, blink: lf >= 46 && lf < 76 ? 0 : blinkAt(f, 12), ...id(12) }, [x0 + SHOP.px, 0, SHOP.pz], { tint, order: 3 }));
  } else {
    const r = streetRider(f), x = x0 + r.x;
    out.push(ACT('deliveryRider', { seed: 15, expr: lf < 60 ? 'smile' : 'grin', facing: 1, step: q(r.phase, 2), L: 'hang', R: lf > 62 ? 'thumb' : 'hang', look: 0.3, blink: blinkAt(f, 15), bob: q(Math.abs(Math.sin(r.phase * 6.283)) * 0.012, 3) }, [x, 0, r.z], { tint, order: 3 }));
    out.push(ACT('marketVendor', { seed: 18, expr: 'grin', facing: 1, L: 'hang', R: 'wave', wv: q(lf * 0.4, 1), look: 0.4, blink: blinkAt(f, 18), ...id(18) }, [x0 - 3.05, 0, -4.4], { tint, order: 2 }));
    out.push(ACT('womanVendor', { seed: 21, expr: 'smile', facing: -1, L: 'hip', R: 'hang', look: -0.3, blink: blinkAt(f, 21), ...id(21) }, [x0 + 3.0, 0, -5.8], { tint, order: 2 }));
  }
  return out;
};

// ---------- 2D effects ----------
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
export const fxAt = (f, T) => {
  const S = shotAt(f), lf = f - S.a, out = [], x0 = X0[S.scene];
  if (S.id === 'shop' && lf >= 52 && lf < 70) { // "ka-ching" burst at the price tag
    const t = q((lf - 52) / 18, 2), s = 0.55;
    out.push(FX('burst' + t, (p) => T.fxBurst(p, t, '#fff3b0', 12, 40, 230), [x0 - 0.25, 1.38 - 1.63 * s, 0.45], s));
  }
  if (S.id === 'tea' && lf >= 82) { // tiny sparkle when the customer gets the tea
    const t = q((lf - 82) / 7, 2);
    out.push(FX('spark' + t, (p) => T.fxBurst(p, t, '#ffffff', 8, 22, 120), [x0 + hand(TEA.cx, 1), 1.38 - 1.63 * 0.3, 0.9], 0.3));
  }
  return out;
};
