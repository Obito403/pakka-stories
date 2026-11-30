// ---------------- Hanoi 1902 cast, rats and props (original designs) ----------------
// Concatenated after toonbase.js + roman.js into toon.js, so the Pen / blob / face helpers are in scope.
// Human cards use the 600x1000 design space (sole at y=975). Sprites declare their own design size.

FACE.proud = { eye: ["lid", "lid"], brow: [2, -4], mouth: "smirk" };
FACE.pleased = { eye: ["happy", "happy"], brow: [-2, -3], mouth: "smile" };
FACE.beam = { eye: ["happy", "happy"], brow: [-4, -4], mouth: "smileWide" };
FACE.worried = { eye: ["small", "small"], brow: [-4, 3], mouth: "wave" };
FACE.deadpan = { eye: ["slit", "slit"], brow: [1, 1], mouth: "dash" };
FACE.sly = { eye: ["lid", "lid"], brow: [4, -4], mouth: "smirk" };
FACE.determined = { eye: ["lid", "lid"], brow: [5, -2], mouth: "dash" };
FACE.tired = { eye: ["slit", "slit"], brow: [-3, 3], mouth: "wave" };
FACE.focused = { eye: ["dot", "dot"], brow: [3, -1], mouth: "dash" };
FACE.frown = { eye: ["dot", "dot"], brow: [4, -2], mouth: "frown" };
FACE.content = { eye: ["happy", "happy"], brow: [-1, -2], mouth: "smile" };
FACE.raised = { eye: ["dot", "dot"], brow: [-8, -7], mouth: "smirk" };
FACE.jaw = { eye: ["shock", "shock"], brow: [-8, -7], mouth: "O" };

const NONLA = "#e8cf86", PITH = "#efe2bf", BRASS2 = "#d9a845", GOLD = "#f2c14e";

export const HOUT = {
  official: { shirt: "#f4efe2", pants: "#e9e2d0", shoes: "#4a2f22", skin: SKIN, stout: true, hat: "pith", glasses: true, coat: true, tie: "#2c3a5c", handlebar: "#1c1416" },
  catcher: { shirt: "#3d4f96", pants: "#6b4a2f", shoes: "#4a3426", skin: "#e8b388", hat: "nonla", rolled: true },
  catcher2: { shirt: "#4f8a4c", pants: "#5a4632", shoes: "#4a3426", skin: "#dca57c", hat: "nonla", rolled: true },
  catcher3: { shirt: "#8a5a3c", pants: "#3f3a48", shoes: "#4a3426", skin: "#e8b388", hat: "scarf", scarf: "#9c3a46", rolled: true },
  sweeper: { shirt: "#2f8f8c", pants: "#4a4038", shoes: "#3a2a20", skin: "#e8b388", hat: "hair", hair: "#1e1714", rolled: true },
  ochre: { shirt: "#d6992c", pants: "#4a4038", shoes: "#3a2a20", skin: "#dca57c", hat: "hair", hair: "#241a16" },
  aodai: { shirt: "#a8324f", pants: "#f3ecdc", shoes: "#3a2a20", skin: "#f0c39a", hat: "bun", hair: "#1a1412", dress: "#a8324f" },
  farmer: { shirt: "#7a5a3a", pants: "#4a4038", shoes: "#3a2a20", skin: "#d9a27a", hat: "straw", rolled: true },
};

/** front-facing Hanoi human. opts: expr, blink, look, facing, seed, L/R arm poses, tilt, headTilt, bob, step, hop, crouch,
 *  propL/propR, glint, noGlasses, sweat, stampY (0 up .. 1 down), clap (0 apart .. 1 together), tongsOpen, sackWiggle, hatOff */
export const hFront = (p, key, opts = {}) => {
  const O = typeof key === "string" ? HOUT[key] : key;
  const { expr = "neutral", blink = 0, look = 0, facing = 0, seed = 3, L = "hang", R = "hang", tilt = 0, headTilt = 0,
    bob = 0, light = rad(-120), step = 0, hop = 0, crouch = 0 } = opts;
  const lid = lidOf(blink), skin = O.skin ?? SKIN;
  const H = headBlob(seed, 118, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const torsoL = O.stout ? 1.12 : 1.08, legsL = 1.38 * (1 - 0.42 * crouch), sole = 975;
  const torsoBot = sole - legsL * HH - bob * HH, chin = torsoBot - torsoL * HH, hc = chin - H.b, hipY = torsoBot - 0.12 * HH;
  const thick = thickAngle(light), ow = 5 * u, cx = 300;
  const legCol = mix(O.pants, INK, 0.35), sleeve = mix(O.shirt, INK, 0.28);
  const hands = {};
  p.rot = null;
  // ---- legs ----
  for (const side of [-1, 1]) {
    const cyc = step ? Math.max(0, Math.sin(Math.PI * 2 * (step + (side > 0 ? 0.5 : 0)))) * 30 : 0;
    const up = cyc + (side < 0 ? hop * 120 : 0);
    const hx = cx + side * 16 * u, fx = cx + side * (22 + crouch * 10) * u, fy = sole - 4 * u - up;
    const knee = [(hx + fx) / 2 + side * (2 + crouch * 26) * u, (hipY + fy) / 2 - (side < 0 ? hop * 30 : 0)];
    p.stroke(curve([hx, hipY], knee, [fx, fy]), 8.5 * u + 4, INK);
    p.stroke(curve([hx, hipY], knee, [fx, fy]), 8.5 * u, legCol);
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]], 8 * u + 4, INK);
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]], 8 * u, O.shoes);
  }
  // ---- upper body ----
  p.rot = tilt ? [rad(tilt), cx, hipY] : null;
  const T = { a: (0.4 * W) / 1.06 * (O.stout ? 1.12 : 1), b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.6, egg: O.stout ? 0.17 : 0.12, asym: 0.04 * facing, rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = cx + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const S = (side) => [tcx + side * 0.85 * T.a, chin + 0.12 * HH];
  const arm = (side, pose) => {
    const s = S(side), X = (k) => tcx + side * (T.a * 1.1 + k * u);
    switch (pose) {
      case "point": return { pts: [s, [X(28), s[1] - 0.02 * HH], [X(62), s[1] - 0.1 * HH]], finger: true };
      case "up": return { pts: [s, [X(14), s[1] - 0.3 * HH], [X(22), s[1] - 0.75 * HH]] };
      case "wave": return { pts: [s, [X(16), s[1] - 0.2 * HH], [X(30 + 10 * Math.sin(opts.wv || 0)), s[1] - 0.62 * HH]] };
      case "hip": return { pts: [s, [X(22), s[1] + 0.3 * HH], [tcx + side * T.a * 0.95, torsoBot - 0.3 * HH]] };
      case "belly": return { pts: [s, [X(8), s[1] + 0.45 * HH], [tcx + side * 0.25 * T.a, torsoBot - 0.35 * HH]], front: true };
      case "reach": return { pts: [s, [X(42), s[1] - 0.05 * HH], [X(82), s[1] - 0.25 * HH]] };
      case "cheek": return { pts: [s, [X(16), s[1] + 0.05 * HH], [cx + side * (H.a + 2 * u), hc + 0.25 * H.b]], over: true };
      case "brow": return { pts: [s, [X(22), s[1] - 0.05 * HH], [cx + side * 0.35 * H.a, hc - 0.5 * H.b]], over: true };
      case "finger": return { pts: [s, [X(26), s[1] + 0.02 * HH], [X(10), s[1] - 0.6 * HH]], up: true, over: true };
      case "hold": return { pts: [s, [X(12), s[1] + 0.35 * HH], [X(26), s[1] + 0.55 * HH]] };
      case "hang2": return { pts: [s, [X(8), s[1] + 0.42 * HH], [X(10), chin + 1.0 * HH]] };
      case "chest": return { pts: [s, [X(6), s[1] + 0.4 * HH], [tcx + side * 0.18 * T.a, chin + 0.42 * HH]], front: true };
      case "give": return { pts: [s, [X(20), s[1] + 0.22 * HH], [X(36), s[1] + 0.2 * HH]], front: true };
      case "slap": return { pts: [s, [X(26), s[1] - 0.12 * HH], [X(36), s[1] - 0.48 * HH]] };
      case "stamp": { const y = s[1] + (-0.55 + 1.05 * (opts.stampY ?? 0.5)) * HH; return { pts: [s, [X(30), (s[1] + y) / 2 - 0.08 * HH], [X(34), y]], front: true }; }
      case "clap": { const k = opts.clap ?? 1; return { pts: [s, [X(10), s[1] + 0.3 * HH], [tcx + side * (0.05 + 0.5 * (1 - k)) * T.a, chin + 0.38 * HH]], front: true }; }
      case "cup": return { pts: [s, [X(6), s[1] + 0.42 * HH], [tcx + side * 0.2 * T.a, torsoBot - 0.1 * HH]], front: true };
      case "rung": return { pts: [s, [X(10), s[1] - 0.3 * HH], [X(6), s[1] - 0.7 * HH]] };
      case "rip": { const k = opts.rip ?? 0; return { pts: [s, [X(20), s[1] - 0.25 * HH + k * 0.3 * HH], [X(26 + 20 * k), s[1] - 0.62 * HH + k * 0.75 * HH]] }; }
      case "shrug": return { pts: [s, [X(26), s[1] + 0.2 * HH], [X(44), s[1] - 0.05 * HH]] };
      default: return { pts: [s, [X(4), s[1] + 0.48 * HH], [X(3), chin + 1.04 * HH]] };
    }
  };
  const arms = [{ ...arm(-1, L), side: -1, prop: opts.propL }, { ...arm(1, R), side: 1, prop: opts.propR }];
  const drawArm = (a) => {
    const c = curve(a.pts[0], a.pts[1], a.pts[2]);
    p.stroke(c, 7.5 * u + 4, INK); p.stroke(c, 7.5 * u, sleeve);
    if (O.rolled) p.stroke(c.slice(6), 6.2 * u, skin);
    if (O.coat) p.stroke(c.slice(8, 10), 8.2 * u, "#ffffff");
    const [hx, hy] = a.pts[2];
    p.ell(hx, hy, 7 * u, 7 * u, skin, 2.2 * u);
    if (a.finger) { const dx = a.pts[2][0] - a.pts[1][0], dy = a.pts[2][1] - a.pts[1][1], l = Math.hypot(dx, dy); p.stroke([[hx, hy], [hx + dx / l * 15 * u, hy + dy / l * 15 * u]], 4 * u, INK); p.stroke([[hx, hy], [hx + dx / l * 14 * u, hy + dy / l * 14 * u]], 2.4 * u, skin); }
    if (a.up) { p.stroke([[hx, hy], [hx, hy - 18 * u]], 4.6 * u, INK); p.stroke([[hx, hy], [hx, hy - 17 * u]], 2.8 * u, skin); }
    hands[a.side < 0 ? "L" : "R"] = [hx, hy];
    if (a.prop) heldProp(p, a.prop, hx, hy, a.side, u, opts, light);
  };
  // sack slung on the shoulder (behind)
  if (opts.sack) {
    const w = opts.sackWiggle || 0, sx = tcx + 0.95 * T.a, sy = chin + 0.05 * HH;
    const sp = blobPts(sx + 10 * u, sy + 0.35 * HH, { a: 26 * u, b: 0.42 * HH, nTop: 2.2, nBot: 2.2, egg: 0.25, asym: 0, rot: rad(-12 + 6 * w), noise: 0.03 + 0.03 * Math.abs(w), seed: seed + 3 });
    p.gradFill(sp, "#b58a55", "#7a5530", light); p.inkRing(sp, ow * 0.8, thick);
    p.stroke([[sx - 6 * u, sy - 0.05 * HH], [sx + 12 * u, sy + 0.02 * HH]], 3 * u, "#5a3b22");
  }
  for (const a of arms) if (!a.front && !a.over) drawArm(a);
  // long áo dài panel
  if (O.dress) {
    const D = [[tcx - 0.86 * T.a, chin + 0.1 * HH], [tcx + 0.86 * T.a, chin + 0.1 * HH], [tcx + 0.72 * T.a, sole - 0.42 * HH], [tcx - 0.72 * T.a, sole - 0.42 * HH]];
    p.gradFill(D, O.dress, mul(O.dress, SH_CLOTH), light); p.inkRing(D, ow * 0.8, thick);
  }
  // shirt hem / coat skirt
  const hem = [[tcx - 0.95 * T.a, torsoBot - 0.2 * HH], [tcx + 0.95 * T.a, torsoBot - 0.2 * HH], [tcx + 1.0 * T.a, torsoBot + (O.coat ? 0.22 : 0.08) * HH], [tcx - 1.0 * T.a, torsoBot + (O.coat ? 0.22 : 0.08) * HH]];
  p.gradFill(hem, O.shirt, mul(O.shirt, SH_CLOTH), light); p.poly(hem, null, ow * 0.8);
  p.gradFill(tp, O.shirt, mul(O.shirt, SH_CLOTH), light);
  p.clip(tp, () => {
    if (O.coat) {
      p.poly([[tcx - 0.28 * T.a, chin], [tcx, chin + 0.42 * HH], [tcx + 0.28 * T.a, chin]], "#ffffff", 1.6 * u);
      p.band([[tcx, chin + 0.02 * HH], [tcx, chin + 0.36 * HH]], O.tie, 7 * u, 1.2 * u);
      for (const s of [-1, 1]) p.stroke([[tcx + s * 0.3 * T.a, chin], [tcx + s * 0.05 * T.a, chin + 0.46 * HH]], 2.4 * u);
      for (let i = 0; i < 3; i++) p.ell(tcx + 0.12 * T.a, chin + (0.55 + i * 0.17) * HH, 3.2 * u, 3.2 * u, BRASS2, 1.2 * u);
      p.band([[tcx - 1.4 * T.a, torsoBot - 0.18 * HH], [tcx + 1.4 * T.a, torsoBot - 0.18 * HH]], "#e6dcc6", 0.04 * HH, 1 * u);
    } else {
      p.stroke([[tcx - 0.22 * T.a, chin + 0.02 * HH], [tcx, chin + 0.2 * HH], [tcx + 0.22 * T.a, chin + 0.02 * HH]], 2.4 * u);
      p.band([[tcx - 1.4 * T.a, torsoBot - 0.22 * HH], [tcx + 1.4 * T.a, torsoBot - 0.22 * HH]], mul(O.pants, [0.8, 0.8, 0.8]), 0.05 * HH, 1.2 * u);
      if (O.dress) for (const s of [-1, 1]) p.stroke([[tcx + s * 0.1 * T.a, chin + 0.05 * HH], [tcx + s * 0.55 * T.a, chin + 0.25 * HH]], 1.6 * u, mul(O.dress, [0.7, 0.7, 0.7]));
    }
  });
  p.inkRing(tp, ow, thick);
  for (const a of arms) if (a.front && !a.over) drawArm(a);
  // ---- head ----
  const [cpx, cpy] = rotAbout([cx, chin], rad(tilt), [cx, hipY]);
  const Ah = tilt + headTilt;
  p.rot = Ah ? [rad(Ah), cx, chin, cpx - cx, cpy - chin] : null;
  const hp = blobPts(cx, hc, H);
  if (O.hat === "hair" || O.hat === "bun") { const hb = blobPts(cx, hc - 0.03 * HH, { ...H, a: H.a * 1.04, b: H.b * 1.05 }); p.poly(hb, O.hair, 0); }
  if (O.hat === "bun") { p.ell(cx + 18 * u, hc - 1.02 * H.b, 0.34 * H.a, 0.3 * H.b, O.hair, ow * 0.8); }
  if (O.hat === "nonla" || O.hat === "straw") p.stroke([[cx - 0.62 * H.a, hc - 0.2 * H.b], [cx - 0.5 * H.a, hc + 0.9 * H.b], [cx + 0.5 * H.a, hc + 0.9 * H.b], [cx + 0.62 * H.a, hc - 0.2 * H.b]], 1.4 * u, "#6a4a2a");
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow, thick);
  if (O.hat === "hair" || O.hat === "bun") hatOn(p, { hat: "hair", hair: O.hair, jacket: O.shirt }, hp, H, cx, hc, light, seed, facing, false);
  const brim = O.hat === "pith" || O.hat === "nonla" || O.hat === "straw";
  faceFront(p, cx, hc, W, expr, facing, look, lid, brim && !opts.hatOff, skin, null, !!O.stout);
  if (O.handlebar) { // upturned handlebar moustache
    const mx = cx + 8 * u * facing, my = hc + 13 * u;
    for (const s of [-1, 1]) { taper(p, [mx + s * 1.5 * u, my], [mx + s * 16 * u, my + 1 * u], 6 * u, 4 * u, O.handlebar); taper(p, [mx + s * 16 * u, my + 1 * u], [mx + s * 22 * u, my - 6 * u], 4 * u, 1.6 * u, O.handlebar); }
  }
  if (O.glasses && !opts.noGlasses) {
    const fx = cx + 7 * u * facing;
    for (const s of [-1, 1]) { p.ell(fx + s * 13 * u, hc, 9.5 * u, 9.5 * u, "rgba(220,240,255,0.18)", 1.8 * u); }
    p.stroke([[fx - 4 * u, hc - 2 * u], [fx, hc - 4 * u], [fx + 4 * u, hc - 2 * u]], 1.6 * u);
    p.stroke(ellPts(fx + 13 * u, hc, 6.5 * u, 6.5 * u, 200, 250, 0, 8), 1.8 * u, "#ffffff");
    if (opts.glint) { const k = opts.glint, gx = fx + 19 * u, gy = hc - 7 * u, r = 16 * u * k; p.poly([[gx, gy - r], [gx + r * 0.25, gy - r * 0.25], [gx + r, gy], [gx + r * 0.25, gy + r * 0.25], [gx, gy + r], [gx - r * 0.25, gy + r * 0.25], [gx - r, gy], [gx - r * 0.25, gy - r * 0.25]], "#ffffff", 1.2 * u); }
  }
  if (opts.sweat) p.ell(cx + 46 * u * (facing || 1), hc - 26 * u, 3.5 * u, 6 * u, "#9fd4ff", 2 * u);
  if (!opts.hatOff) {
    if (O.hat === "pith") pithHelmet(p, H, cx, hc, light, thick, ow, u);
    if (O.hat === "nonla" || O.hat === "straw") nonLa(p, H, cx, hc, light, thick, ow, u, O.hat === "straw" ? "#c9a25e" : NONLA);
    if (O.hat === "scarf") headScarf(p, H, cx, hc, light, thick, ow, u, O.scarf);
  }
  for (const a of arms) if (a.over) drawArm(a);
  p.rot = null;
  return hands;
};

const pithHelmet = (p, H, cx, hc, light, thick, ow, u) => {
  const by = hc - 0.48 * H.b;
  const brim = ellPts(cx, by, 1.42 * H.a, 0.2 * H.b, 0, 360, 0, 40);
  p.shadedFill(brim, PITH, mul(PITH, [0.78, 0.76, 0.7]), light, 1.4 * H.a, 0.3); p.inkRing(brim, ow * 0.8, thick);
  const dome = ellPts(cx, by, 1.05 * H.a, 0.95 * H.b, 180, 360, 0, 40);
  p.shadedFill(dome, PITH, mul(PITH, [0.72, 0.7, 0.66]), light, 1.05 * H.a, 0.4); p.inkRing(dome, ow * 0.9, thick);
  p.band([[cx - 1.03 * H.a, by - 0.06 * H.b], [cx + 1.03 * H.a, by - 0.06 * H.b]], "#c8b88e", 8 * u, 1.6 * u);
  p.ell(cx, by - 0.95 * H.b, 7 * u, 4 * u, "#c8b88e", 1.6 * u);
  p.stroke(ellPts(cx - 0.35 * H.a, by - 0.5 * H.b, 0.3 * H.a, 0.25 * H.b, 200, 290, 0, 10), 4 * u, "#ffffff88");
};
const nonLa = (p, H, cx, hc, light, thick, ow, u, col) => {
  const by = hc - 0.42 * H.b, ap = [cx, hc - 1.95 * H.b], w = 1.8 * H.a;
  const cone = [ap, ...ellPts(cx, by, w, 0.16 * H.b, 0, 180, 0, 30).reverse()];
  p.gradFill(cone, col, mul(col, [0.72, 0.66, 0.56]), light, 0.3);
  p.clip(cone, () => { for (let i = 1; i <= 5; i++) { const t = i / 6; p.stroke([[ap[0] - w * t, ap[1] + (by - ap[1]) * t], [ap[0], ap[1] + (by - ap[1]) * t + 0.05 * H.b * t], [ap[0] + w * t, ap[1] + (by - ap[1]) * t]], 1.6 * u, mul(col, [0.75, 0.68, 0.55])); } });
  p.inkRing(cone, ow * 0.85, thick);
  p.clip(blobPts(cx, hc, H), () => p.ell(cx, by + 0.12 * H.b, 1.3 * H.a, 0.42 * H.b, "rgba(60,30,10,0.18)", 0));
};
const headScarf = (p, H, cx, hc, light, thick, ow, u, col) => {
  const sp = [...ellPts(cx, hc - 0.25 * H.b, 1.08 * H.a, 0.95 * H.b, 180, 360, 0, 30), [cx + 1.06 * H.a, hc - 0.1 * H.b], [cx - 1.06 * H.a, hc - 0.1 * H.b]];
  p.shadedFill(sp, col, mul(col, SH_CLOTH), light, H.a); p.inkRing(sp, ow * 0.85, thick);
  p.ell(cx + 1.0 * H.a, hc - 0.4 * H.b, 0.18 * H.a, 0.14 * H.b, col, ow * 0.6);
  p.stroke([[cx - 0.9 * H.a, hc - 0.55 * H.b], [cx + 0.9 * H.a, hc - 0.6 * H.b]], 1.8 * u, mul(col, [0.7, 0.7, 0.7]));
};

/** small props drawn at a hand point */
const heldProp = (p, kind, hx, hy, side, u, o, light) => {
  switch (kind) {
    case "lantern": {
      const y = hy + 4 * u; p.stroke([[hx, hy], [hx, y + 8 * u]], 1.6 * u);
      const g = p.g, [gx, gy] = p.P(hx, y + 34 * u); const gr = g.createRadialGradient(gx, gy, 0, gx, gy, 90 * u);
      gr.addColorStop(0, "rgba(255,214,120,0.55)"); gr.addColorStop(1, "rgba(255,180,80,0)"); g.fillStyle = gr; g.beginPath(); g.arc(gx, gy, 90 * u, 0, 7); g.fill();
      p.poly(rrect(hx - 13 * u, y + 14 * u, hx + 13 * u, y + 52 * u, 3 * u), "#ffd877", 2 * u);
      p.poly(rrect(hx - 16 * u, y + 8 * u, hx + 16 * u, y + 15 * u, 2 * u), BRASS2, 1.8 * u);
      p.poly(rrect(hx - 16 * u, y + 51 * u, hx + 16 * u, y + 58 * u, 2 * u), BRASS2, 1.8 * u);
      p.ell(hx, y + 33 * u, 5 * u, 8 * u, "#fff4c8", 0);
      break;
    }
    case "tongs": {
      const op = o.tongsOpen ?? 0.3, d = side, a = [hx, hy], b = [hx + d * 70 * u, hy + 46 * u];
      for (const s of [-1, 1]) p.line([a, [b[0] + s * 6 * op * u, b[1] - s * 10 * op * u]], "#8a6a40", 3.2 * u);
      break;
    }
    case "ledger": p.poly(rrect(hx - 26 * u, hy - 34 * u, hx + 26 * u, hy + 30 * u, 3 * u), "#b32f2c", 2.4 * u); p.stroke([[hx - 20 * u, hy - 34 * u], [hx - 20 * u, hy + 30 * u]], 2.4 * u, GOLD); break;
    case "coin": p.ell(hx, hy - 6 * u, 8 * u, 8 * u, GOLD, 1.8 * u); p.stroke([[hx - 3 * u, hy - 9 * u], [hx + 3 * u, hy - 9 * u]], 1.4 * u, "#ffffff"); break;
    case "letter": p.poly([[hx - 28 * u, hy - 46 * u], [hx + 28 * u, hy - 50 * u], [hx + 30 * u, hy + 18 * u], [hx - 26 * u, hy + 22 * u]], "#fbf6e8", 2 * u); plagueIcon(p, hx + 1 * u, hy - 14 * u, 16 * u); break;
    case "paper": p.poly([[hx - 22 * u, hy - 34 * u], [hx + 22 * u, hy - 36 * u], [hx + 24 * u, hy + 14 * u], [hx - 20 * u, hy + 16 * u]], "#fbf6e8", 2 * u); for (let i = 0; i < 4; i++) p.stroke([[hx - 14 * u, hy - 24 * u + i * 9 * u], [hx + 14 * u, hy - 25 * u + i * 9 * u]], 1.4 * u, "#8a8070"); break;
    case "stamp": p.poly(rrect(hx - 6 * u, hy - 26 * u, hx + 6 * u, hy, 3 * u), "#7a5434", 1.6 * u); p.poly(rrect(hx - 14 * u, hy, hx + 14 * u, hy + 9 * u, 2 * u), "#3a2a20", 1.6 * u); break;
    case "broom": p.line([[hx, hy - 60 * u], [hx + side * 10 * u, hy + 150 * u]], "#9a7444", 3.2 * u); p.poly([[hx + side * 2 * u, hy + 140 * u], [hx + side * 26 * u, hy + 140 * u], [hx + side * 34 * u, hy + 190 * u], [hx - side * 10 * u, hy + 190 * u]], "#d8b45a", 2 * u); break;
    case "scissors": p.line([[hx, hy], [hx + side * 34 * u, hy - 18 * u]], "#b8c0c8", 3 * u); p.line([[hx, hy], [hx + side * 34 * u, hy - 4 * u]], "#b8c0c8", 3 * u); p.ell(hx - side * 5 * u, hy + 3 * u, 6 * u, 5 * u, null, 2.2 * u); break;
    case "feed": p.poly([[hx - 26 * u, hy - 4 * u], [hx + 26 * u, hy - 4 * u], [hx + 18 * u, hy + 16 * u], [hx - 18 * u, hy + 16 * u]], "#9a6a3a", 2 * u); for (let i = 0; i < 7; i++) p.dot(hx - 15 * u + i * 5 * u, hy - 6 * u - (i % 2) * 3 * u, 2.2 * u, "#f0d878"); break;
    case "tail": tailPath(p, hx, hy, 0.5 * u, side); break;
    case "cup": p.poly([[hx - 12 * u, hy - 16 * u], [hx + 12 * u, hy - 16 * u], [hx + 9 * u, hy + 2 * u], [hx - 9 * u, hy + 2 * u]], "#f4f6fa", 1.8 * u); p.stroke([[hx - 10 * u, hy - 13 * u], [hx + 10 * u, hy - 13 * u]], 2 * u, "#3f7fbf"); break;
  }
};
export const plagueIcon = (p, x, y, r) => {
  ratSilhouette(p, x - 0.15 * r, y + 0.25 * r, r * 0.9, "#3a2a30");
  p.ell(x + 0.55 * r, y - 0.55 * r, 0.42 * r, 0.42 * r, "#d8323a", 0.12 * r);
  p.stroke([[x + 0.55 * r, y - 0.8 * r], [x + 0.55 * r, y - 0.3 * r]], 0.16 * r, "#ffffff"); p.stroke([[x + 0.3 * r, y - 0.55 * r], [x + 0.8 * r, y - 0.55 * r]], 0.16 * r, "#ffffff");
};
const ratSilhouette = (p, x, y, r, col) => {
  p.ell(x, y, 0.75 * r, 0.42 * r, col, 0); p.ell(x + 0.7 * r, y - 0.12 * r, 0.36 * r, 0.27 * r, col, 0);
  p.poly([[x + 0.95 * r, y - 0.2 * r], [x + 1.28 * r, y - 0.05 * r], [x + 0.95 * r, y + 0.04 * r]], col, 0);
  p.ell(x + 0.6 * r, y - 0.42 * r, 0.14 * r, 0.14 * r, col, 0);
  p.stroke(curve([x - 0.7 * r, y + 0.1 * r], [x - 1.2 * r, y - 0.2 * r], [x - 1.5 * r, y + 0.05 * r]), 0.09 * r, col);
};
const tailPath = (p, x, y, k, side = 1, len = 1) => {
  const pts = curve([x, y], [x + side * 60 * k * len, y + 110 * k * len], [x - side * 20 * k * len, y + 220 * k * len], 16);
  p.stroke(pts, 15 * k + 5, INK); p.stroke(pts, 15 * k, "#f0a3ad");
  for (let i = 3; i < 15; i += 3) { const [a, b] = [pts[i], pts[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; p.stroke([[a[0] - dy / l * 6 * k, a[1] + dx / l * 6 * k], [a[0] + dy / l * 6 * k, a[1] - dx / l * 6 * k]], 1.6 * k + 1, "#c0707c"); }
};

// ---------------- RATS ----------------
const RATC = [["#8d7f74", "#cbbdb0"], ["#766860", "#b8a99c"], ["#9c8b77", "#d6c6b2"]];
/** lead rat facing the camera. Design 600x600, feet at y=578.
 *  o: expr (neutral|smirk|sly|content|uneasy|awkward|grin|shock|wink|happy), blink, lookX, lookY, pose (stand|sip|hold|wave|lounge|sit),
 *  stump, tailWag, bob, tilt, baby, col, sack */
export const ratFront = (p, o = {}) => {
  const [fur, belly] = RATC[o.col || 0], baby = !!o.baby;
  const g = p.g; g.save();
  const tilt = o.tilt || 0, bob = (o.bob || 0) * 40;
  if (o.pose === "lounge") { // matchbox sun-lounger under the rat
    p.poly([[380, 300], [470, 280], [520, 520], [430, 540]], "#d64a3a", 6); // backrest
    p.poly([[60, 500], [520, 500], [530, 560], [50, 560]], "#d64a3a", 6);
    p.poly([[60, 500], [520, 500], [514, 516], [66, 516]], "#f4e3b0", 4);
    for (const x of [80, 500]) p.poly([[x - 8, 560], [x + 8, 560], [x + 8, 595], [x - 8, 595]], "#7a5434", 4);
    g.translate(300, 520); g.rotate(rad(-16)); g.scale(0.86, 0.86); g.translate(-300, -560);
  } else if (o.pose === "sit") { g.translate(0, 30); }
  g.translate(300, 578); g.rotate(rad(tilt)); g.translate(-300, -578 - bob);
  const hs = baby ? 1.25 : 1;
  // tail behind
  if (o.stump) {
    p.stroke([[372, 540], [408, 552]], 26, INK); p.stroke([[372, 540], [404, 551]], 18, "#f0a3ad");
    p.g.save(); p.g.translate(398, 549); p.g.rotate(rad(20)); p.poly(rrect(-15, -11, 15, 11, 4), "#f3d9a8", 3); p.dot(-5, -3, 2, "#c9a26a"); p.dot(5, 3, 2, "#c9a26a"); p.g.restore();
  } else {
    const w = Math.sin(o.tailWag || 0) * 30;
    const pts = curve([372, 540], [560 + w * 0.4, 590], [575 + w, 420], 20);
    p.stroke(pts, 24, INK); p.stroke(pts, 16, "#f0a3ad");
    for (let i = 4; i < 19; i += 4) { const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; p.stroke([[a[0] - dy / l * 7, a[1] + dx / l * 7], [a[0] + dy / l * 7, a[1] - dx / l * 7]], 3, "#c0707c"); }
  }
  // feet
  for (const s of [-1, 1]) p.ell(300 + s * 52, 572, 38, 17, "#f0a3ad", 6);
  // body
  const bp = blobPts(300, 455, { a: 112, b: 118, nTop: 2.1, nBot: 2.5, egg: 0.22, asym: 0, rot: 0, noise: 0.01, seed: 5 });
  p.shadedFill(bp, fur, mul(fur, [0.7, 0.7, 0.78]), rad(-120), 112); p.inkRing(bp, 12, thickAngle(rad(-120)));
  p.ell(300, 478, 66, 78, belly, 0);
  // arms / paws
  const sh = (s) => [300 + s * 82, 395];
  const paw = (s, pose) => {
    let pts;
    switch (pose) {
      case "up": pts = [sh(s), [300 + s * 140, 330], [300 + s * 125, 250]]; break;
      case "sip": pts = [sh(s), [300 + s * 120, 400], [300 + s * 40, 330]]; break;
      case "wave": pts = [sh(s), [300 + s * 150, 360], [300 + s * 160 + 20 * Math.sin(o.wv || 0), 270]]; break;
      case "point": pts = [sh(s), [300 + s * 150, 400], [300 + s * 200, 380]]; break;
      case "chest": pts = [sh(s), [300 + s * 70, 450], [300 + s * 20, 430]]; break;
      default: pts = [sh(s), [300 + s * 110, 450], [300 + s * 95, 495]];
    }
    const c = curve(pts[0], pts[1], pts[2]); p.stroke(c, 22, INK); p.stroke(c, 14, fur);
    p.ell(pts[2][0], pts[2][1], 15, 13, "#f0a3ad", 5);
    return pts[2];
  };
  const pl = paw(-1, o.pawL || (o.pose === "wave" ? "wave" : "hang"));
  const pr = paw(1, o.pawR || (o.pose === "sip" ? "sip" : o.pose === "hold" ? "up" : "hang"));
  if (o.pose === "sip") { p.ell(pr[0], pr[1] - 22, 11, 16, "#9fd4ff", 4); }
  // head
  g.save(); g.translate(300, 330); g.rotate(rad(o.headTilt || 0)); g.scale(hs, hs); g.translate(-300, -330);
  for (const s of [-1, 1]) { p.ell(300 + s * 108, 168, 72, 70, fur, 12); p.ell(300 + s * 108, 172, 46, 44, "#f2a7b4", 0); }
  const hp = blobPts(300, 255, { a: 128, b: 108, nTop: 2.0, nBot: 1.7, egg: -0.18, asym: 0, rot: 0, noise: 0.01, seed: 9 });
  p.shadedFill(hp, fur, mul(fur, [0.7, 0.7, 0.78]), rad(-120), 128); p.inkRing(hp, 12, thickAngle(rad(-120)));
  p.ell(300, 300, 70, 46, belly, 0); // muzzle
  // eyes
  const ex = (s) => 300 + s * 50 + (o.lookX || 0) * 9, ey = 238 + (o.lookY || 0) * 7;
  const e = o.expr || "neutral", bl = lidOf(o.blink);
  const bead = (s, r = 1) => { p.ell(ex(s), ey, 17 * r, 21 * r, INK, 0); p.dot(ex(s) - 5, ey - 8, 6 * r, "#ffffff"); };
  const arcEye = (s) => p.arc(ex(s), ey + 6, 18, 12, 200, 340, 7);
  for (const s of [-1, 1]) {
    if (bl >= 1) { p.stroke([[ex(s) - 16, ey], [ex(s) + 16, ey]], 7); continue; }
    if (e === "content" || e === "happy" || e === "grin" || (e === "wink" && s > 0)) { arcEye(s); continue; }
    if (e === "shock") { p.ell(ex(s), ey, 26, 30, "#ffffff", 7); p.dot(ex(s) + (o.lookX || 0) * 6, ey + (o.lookY || 0) * 6, 9); continue; }
    bead(s, e === "uneasy" ? 0.8 : 1);
    if (e === "smirk" && s < 0 || e === "sly" || bl > 0) p.poly([[ex(s) - 22, ey - 26], [ex(s) + 22, ey - 26], [ex(s) + 22, ey - 2], [ex(s) - 22, ey - 2]], fur, 0), p.stroke([[ex(s) - 20, ey - 2], [ex(s) + 20, ey - 2]], 6);
  }
  // brows
  const brow = { smirk: [6, -8], sly: [8, -6], uneasy: [-10, 6], awkward: [-8, 6], shock: [-14, -12], grin: [-6, -6], content: [-4, -4], wink: [-4, -8], happy: [-4, -4], neutral: [0, -2] }[e] || [0, -2];
  for (const s of [-1, 1]) taper(p, [ex(s) - s * 16, ey - 40 + brow[0]], [ex(s) + s * 16, ey - 40 + brow[1]], 8, 5);
  // nose, teeth, mouth
  p.ell(300, 282, 20, 14, "#e96f86", 5); p.dot(294, 278, 4, "#ffffff");
  const mouthY = 306;
  if (e === "grin" || e === "awkward") {
    p.poly([[262, mouthY - 2], [338, mouthY - 2], [322, mouthY + 26], [278, mouthY + 26]], "#5a1e28", 5);
    p.poly([[288, mouthY - 2], [312, mouthY - 2], [311, mouthY + 15], [289, mouthY + 15]], "#ffffff", 3);
    if (e === "awkward") p.stroke([[266, mouthY + 6], [280, mouthY + 2], [296, mouthY + 8], [312, mouthY + 2], [330, mouthY + 7]], 4);
  } else if (e === "shock") { p.ell(300, mouthY + 14, 16, 20, "#5a1e28", 5); }
  else {
    const curl = e === "smirk" || e === "sly" ? 1 : 0;
    p.stroke([[276, mouthY + 2 - curl * 2], [288, mouthY + 9], [300, mouthY + 2], [312, mouthY + 9], [326 + curl * 6, mouthY - curl * 8]], 5);
    p.poly([[290, mouthY + 6], [310, mouthY + 6], [309, mouthY + 22], [291, mouthY + 22]], "#ffffff", 3);
    p.stroke([[300, mouthY + 7], [300, mouthY + 21]], 2);
  }
  for (const s of [-1, 1]) for (let i = -1; i <= 1; i++) p.stroke([[300 + s * 40, 292 + i * 10], [300 + s * 110, 284 + i * 18]], 2.4);
  if (e === "uneasy" || e === "awkward") p.ell(390, 175, 9, 14, "#9fd4ff", 3);
  g.restore();
  if (o.pose === "hold") { // dangling tail held up like a ticket, in front of everything
    const pts = curve([pr[0], pr[1] - 6], [pr[0] + 60, pr[1] + 70], [pr[0] + 20, pr[1] + 170], 16);
    p.stroke(pts, 18, INK); p.stroke(pts, 11, "#f0a3ad");
    p.ell(pr[0], pr[1], 15, 13, "#f0a3ad", 5);
  }
  g.restore();
};

/** lead rat seen from behind, glancing over its shoulder at its stump. Design 600x600. o: turn 0..1 (head turn), expr awkward|uneasy|neutral */
export const ratBack = (p, o = {}) => {
  const [fur, belly] = RATC[0], k = o.turn || 0;
  for (const s of [-1, 1]) p.ell(300 + s * 52, 574, 36, 15, "#f0a3ad", 6);
  const bp = blobPts(300, 455, { a: 112, b: 118, nTop: 2.1, nBot: 2.5, egg: 0.22, asym: 0, rot: 0, noise: 0.01, seed: 5 });
  p.shadedFill(bp, fur, mul(fur, [0.7, 0.7, 0.78]), rad(-120), 112); p.inkRing(bp, 12, thickAngle(rad(-120)));
  p.stroke([[300, 360], [300, 520]], 3, mul(fur, [0.8, 0.8, 0.85]));
  // the stump, centre-bottom, with a little plaster
  p.ell(300, 548, 20, 20, "#f0a3ad", 7);
  p.g.save(); p.g.translate(300, 548); p.g.rotate(rad(-25)); p.poly(rrect(-24, -12, 24, 12, 5), "#f3d9a8", 4); p.dot(-8, -3, 2.5, "#c9a26a"); p.dot(8, 3, 2.5, "#c9a26a"); p.g.restore();
  // head: back of head turning to show a profile eye + snout
  const hx = 300 + k * 40;
  for (const s of [-1, 1]) p.ell(hx + s * 104 - k * 30, 178, 70, 68, fur, 12);
  p.ell(hx + 104 - k * 30, 182, 40 * (1 - k * 0.5), 42, "#f2a7b4", 0);
  const hp = blobPts(hx, 265, { a: 124, b: 104, nTop: 2.0, nBot: 1.8, egg: -0.1, asym: 0, rot: 0, noise: 0.01, seed: 9 });
  p.shadedFill(hp, fur, mul(fur, [0.7, 0.7, 0.78]), rad(-120), 124); p.inkRing(hp, 12, thickAngle(rad(-120)));
  if (k > 0.2) {
    const sx = hx + 70 + 50 * k;
    p.poly([[sx - 30, 262], [sx + 70 * k, 300], [sx - 24, 318]], fur, 9); p.ell(sx + 70 * k, 300, 13, 11, "#e96f86", 4);
    const ey = 250 + (o.lookDown ? 8 : 0);
    if (o.expr === "awkward") { p.ell(sx - 4, ey, 14, 18, INK, 0); p.dot(sx - 8, ey - 6, 5, "#ffffff"); p.stroke([[sx - 18, 296], [sx + 6, 306], [sx + 28, 298]], 5); p.poly([[sx - 6, 300], [sx + 8, 302], [sx + 7, 314], [sx - 5, 312]], "#ffffff", 3); p.ell(sx - 70, 175, 9, 14, "#9fd4ff", 3); }
    else { p.ell(sx - 4, ey, 15, 19, INK, 0); p.dot(sx - 8, ey - 7, 5, "#ffffff"); }
    taper(p, [sx - 22, ey - 36], [sx + 12, ey - 30], 8, 5);
  }
};

/** side-view running rat. Design 600x360, feet on y=345. o: phase 0..1, stump, col, look (eye kind), tailUp */
export const ratSide = (p, o = {}) => {
  const [fur, belly] = RATC[o.col || 0], ph = (o.phase || 0) * Math.PI * 2, b = Math.sin(ph * 2) * 8;
  const g = p.g; g.save(); g.translate(0, -b);
  if (o.stump) { p.stroke([[150, 250], [118, 262]], 24, INK); p.stroke([[150, 250], [122, 261]], 16, "#f0a3ad"); }
  else { const w = Math.sin(ph) * 25; const pts = curve([150, 250], [60, 210 + w], [8, 250 - w], 18); p.stroke(pts, 18, INK); p.stroke(pts, 11, "#f0a3ad"); }
  // far legs
  const leg = (x, k, near) => { const a = ph + k, fx = x + Math.cos(a) * 34, fy = 338 - Math.max(0, Math.sin(a)) * 30; p.stroke([[x, 270], [fx, fy]], near ? 20 : 18, INK); p.stroke([[x, 270], [fx, fy]], near ? 13 : 11, near ? fur : mul(fur, [0.75, 0.75, 0.8])); p.ell(fx + 8, fy + 3, 16, 8, "#f0a3ad", 4); };
  leg(200, Math.PI, false); leg(380, 0, false);
  const bp = blobPts(285, 235, { a: 150, b: 80, nTop: 2.2, nBot: 2.2, egg: 0, asym: 0.08, rot: rad(-4), noise: 0.01, seed: 4 });
  p.shadedFill(bp, fur, mul(fur, [0.7, 0.7, 0.78]), rad(-120), 150); p.inkRing(bp, 11, thickAngle(rad(-120)));
  p.ell(300, 268, 100, 34, belly, 0);
  leg(215, 0, true); leg(395, Math.PI, true);
  const hp = [...ellPts(440, 195, 88, 66, 0, 360, -8, 40)];
  p.shadedFill(hp, fur, mul(fur, [0.7, 0.7, 0.78]), rad(-120), 90); p.inkRing(hp, 11, thickAngle(rad(-120)));
  p.poly([[500, 168], [592, 210], [505, 238]], fur, 9);
  p.ell(586, 208, 13, 11, "#e96f86", 4);
  p.ell(408, 128, 46, 50, fur, 10); p.ell(410, 132, 29, 32, "#f2a7b4", 0);
  if (o.look === "shock") { p.ell(472, 180, 20, 24, "#ffffff", 6); p.dot(478, 182, 8); }
  else { p.ell(474, 180, 13, 16, INK, 0); p.dot(470, 174, 5, "#ffffff"); }
  for (let i = -1; i <= 1; i++) p.stroke([[560, 214 + i * 6], [600, 206 + i * 14]], 2.2);
  p.poly([[548, 232], [560, 232], [559, 248], [549, 248]], "#ffffff", 3);
  g.restore();
};

/** pair of glowing eyes in the dark. Design 600x300 */
export const glowEyes = (p, k = 1, blink = 0) => {
  const g = p.g;
  for (const x of [220, 380]) {
    const gr = g.createRadialGradient(x, 150, 0, x, 150, 110); gr.addColorStop(0, `rgba(230,255,120,${0.55 * k})`); gr.addColorStop(1, "rgba(200,255,90,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, 150, 110, 0, 7); g.fill();
    if (blink < 1) { p.ell(x, 150, 36, 46 * (1 - blink * 0.9), `rgba(245,255,170,${k})`, 0); p.ell(x + 4, 150, 10, 30 * (1 - blink * 0.9), `rgba(40,50,10,${k})`, 0); }
  }
};

// ---------------- PROPS / FX SPRITES ----------------
/** 1¢ coin face (design 600x600). spin 0..1 squashes width */
export const coinFace = (p, sq = 1) => {
  const g = p.g; g.save(); g.translate(300, 300); g.scale(Math.max(0.06, Math.abs(sq)), 1); g.translate(-300, -300);
  p.ell(300, 300, 270, 270, "#c9922e", 14); p.ell(300, 300, 228, 228, GOLD, 8);
  p.stroke(ellPts(300, 300, 200, 200, 200, 300, 0, 20), 18, "#fff1b8");
  g.font = "900 230px 'Noto Sans', 'Liberation Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineWidth = 16; g.strokeStyle = "#8a5a18"; g.strokeText("1¢", 300, 312); g.fillStyle = "#ffe9a0"; g.fillText("1¢", 300, 312);
  g.restore();
};
/** loose rat tail (design 600x300) */
export const tailSprite = (p) => { tailPath(p, 80, 60, 1.05, 1, 1); };
/** bounty poster (design 600x800): coin icon + rat icon, no words. rip 0..1 */
export const poster = (p, rip = 0) => {
  const g = p.g;
  const half = (s) => {
    g.save(); g.translate(300 + s * rip * 90, 400 + rip * 260); g.rotate(s * rip * 0.5); g.translate(-300, -400);
    p.clip(s < 0 ? [[0, 0], [300, 0], [280, 230], [320, 420], [285, 620], [300, 800], [0, 800]] : [[600, 0], [300, 0], [280, 230], [320, 420], [285, 620], [300, 800], [600, 800]], () => {
      p.poly([[40, 30], [565, 22], [575, 770], [32, 780]], "#f6ecd2", 12);
      p.poly([[70, 60], [535, 54], [545, 740], [62, 748]], null, 5);
      g.save(); g.translate(300, 245); g.scale(0.62, 0.62); g.translate(-300, -300); coinFace(p); g.restore();
      p.stroke([[170, 455], [430, 455]], 18, "#b8322f"); p.stroke([[170, 495], [430, 495]], 18, "#b8322f");
      ratSilhouette(p, 285, 640, 120, "#3a2a30");
    });
    g.restore();
  };
  half(-1); half(1);
  if (rip === 0) for (const [x, y] of [[70, 50], [530, 46]]) p.ell(x, y, 14, 14, "#c0392b", 4);
};
export const letterSprite = (p) => {
  p.poly([[60, 40], [540, 30], [560, 760], [50, 770]], "#fbf6e8", 12);
  plagueIcon(p, 300, 300, 170);
  for (let i = 0; i < 5; i++) p.stroke([[120, 520 + i * 48], [480 - (i % 2) * 60, 516 + i * 48]], 10, "#a89c86");
};
/** chalk tally board (design 600x450). n tally marks, label text */
export const tallyBoard = (p, n = 0, label = "") => {
  p.poly(rrect(10, 10, 590, 440, 12), "#7a5434", 10);
  p.poly(rrect(40, 40, 560, 410, 6), "#2f4a3c", 6);
  const g = p.g; g.save(); g.globalAlpha = 0.9;
  const per = 18, cols = 6;
  for (let i = 0; i < Math.min(n, 5 * cols * 3); i++) {
    const grp = Math.floor(i / 5), k = i % 5, gx = 70 + (grp % cols) * 80, gy = 70 + Math.floor(grp / cols) * 95;
    if (k < 4) p.stroke([[gx + k * per, gy], [gx + k * per + 3, gy + 70]], 7, "#eef2ea");
    else p.stroke([[gx - 8, gy + 55], [gx + 70, gy + 12]], 7, "#eef2ea");
  }
  if (label) { g.font = "900 120px 'Noto Sans', 'Liberation Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff6c8"; g.fillText(label, 300, 352); }
  g.restore();
};
/** scissors + hand silhouette shadow on a wall (design 600x600). open 0..1 */
export const scissorShadow = (p, open = 0) => {
  const c = "rgba(20,12,28,0.78)", a = rad(14 * open);
  const g = p.g; g.save(); g.translate(300, 330);
  for (const s of [-1, 1]) { g.save(); g.rotate(s * a); p.poly([[0, -12], [250, -6 * s - 4], [250, 6], [0, 12]], c, 0); g.restore(); }
  p.ell(-60, -26, 52, 34, c, 0); p.ell(-60, 30, 52, 34, c, 0); p.ell(-60, -26, 26, 14, "rgba(0,0,0,0)", 0);
  p.ell(-150, 0, 95, 70, c, 0); p.poly([[-230, -40], [-560, -10], [-560, 90], [-230, 50]], c, 0);
  g.restore();
};
/** straw nest (design 600x300) */
export const nest = (p) => {
  p.ell(300, 200, 280, 90, "#b88a46", 10);
  for (let i = 0; i < 26; i++) { const a = i * 0.9, r = 200 + (i % 3) * 25; p.stroke([[300 + Math.cos(a) * r, 210 + Math.sin(a) * 60], [300 + Math.cos(a + 0.7) * (r + 40), 200 + Math.sin(a + 0.7) * 70]], 7, i % 2 ? "#e2be6e" : "#9c6f34"); }
  p.ell(300, 175, 220, 52, "#6a4a26", 0);
};
/** leaf parasol (design 600x600) */
export const parasol = (p) => {
  p.stroke([[300, 580], [300, 230]], 12, "#7a5434");
  const lf = [[300, 90], [470, 170], [560, 260], [400, 250], [300, 290], [200, 250], [40, 260], [130, 170]];
  p.poly(lf, "#4fae4a", 10); p.stroke([[300, 100], [300, 280]], 6, "#2f7a34");
  for (const s of [-1, 1]) for (let i = 1; i <= 3; i++) p.stroke([[300, 140 + i * 35], [300 + s * (60 + i * 50), 170 + i * 25]], 4, "#2f7a34");
};
export const teacup = (p, broken = 0) => {
  if (!broken) {
    p.poly([[190, 330], [410, 330], [380, 470], [220, 470]], "#f6f7fb", 10); p.stroke([[200, 360], [400, 360]], 14, "#3f7fbf");
    p.arc(425, 395, 40, 40, -80, 90, 12); p.ell(300, 490, 150, 24, "#f6f7fb", 8); p.ell(300, 332, 110, 16, "#b8682c", 4);
  } else {
    const k = broken; for (let i = 0; i < 7; i++) { const a = -0.3 - i * 0.42, x = 300 + Math.cos(a) * 170 * k, y = 470 + Math.sin(a) * 120 * k + 60 * k * k; p.poly([[x - 26, y - 14], [x + 22, y - 20], [x + 14, y + 16], [x - 18, y + 12]], i % 3 ? "#f6f7fb" : "#3f7fbf", 6); }
    p.ell(300, 520, 160 * Math.min(1, k * 1.5), 26, "rgba(184,104,44,0.8)", 0);
  }
};
/** flea specks bouncing (design 600x600). t in frames */
export const fleas = (p, t) => {
  for (let i = 0; i < 9; i++) { const ph = (t * 0.09 + i * 0.37) % 1, x = 80 + ((i * 97) % 440), y = 420 - Math.sin(ph * Math.PI) * (120 + (i % 3) * 60); p.ell(x + ph * 30, y, 7, 5, "#1a1418", 0); }
};
/** loop diagram track for the desk (design 600x600) */
export const loopTrack = (p) => {
  const g = p.g; g.save(); g.globalAlpha = 0.95;
  p.ell(300, 300, 250, 250, null, 26); p.ell(300, 300, 250, 250, null, 0);
  g.lineWidth = 18; g.strokeStyle = "#f2c14e"; g.beginPath(); g.arc(300, 300, 250, 0, 7); g.stroke();
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.7, x = 300 + Math.cos(a) * 250, y = 300 + Math.sin(a) * 250, d = a + Math.PI / 2;
    p.poly([[x + Math.cos(d) * 40, y + Math.sin(d) * 40], [x + Math.cos(d + 2.5) * 30, y + Math.sin(d + 2.5) * 30], [x + Math.cos(d - 2.5) * 30, y + Math.sin(d - 2.5) * 30]], "#d8323a", 6); }
  g.restore();
};
/** comic impact burst with word (design 600x600) */
export const burstWord = (p, t, word, col = "#fff3b0") => {
  fxBurst(p, t, col, 12, 60, 260);
  if (word) { const g = p.g, s = 0.6 + 0.6 * Math.min(1, t * 3); g.save(); g.translate(300, 300); g.scale(s, s); g.rotate(-0.12); g.font = "900 120px 'Noto Sans', 'Liberation Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 22; g.strokeStyle = INK; g.strokeText(word, 0, 0); g.fillStyle = "#ffffff"; g.fillText(word, 0, 0); g.restore(); }
};
/** speed / motion lines (design 600x300) */
export const speedLines = (p, t) => { for (let i = 0; i < 6; i++) { const y = 40 + i * 45, x = ((t * 40 + i * 77) % 300); p.stroke([[x, y], [x + 160 + (i % 2) * 80, y]], 8, "rgba(255,255,255,0.75)"); } };
