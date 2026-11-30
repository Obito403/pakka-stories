// World surfaces of each set. A surface is one real plane (N.P = D) with its world rectangle; plates of a moving camera are
// baked per surface and warped with the homography of THAT plane, so counters, floors and walls stay locked in world space.
// Painter order = array order. slot 'bg' sits behind every actor; 'ctr' sits between the actors behind and in front of the counter.
const rectY = (y, x0, x1, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
const rectZ = (z, x0, x1, y0, y1) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
const rectX = (x, z0, z1, y0, y1) => [[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]];
const Y = [0, 1, 0], Z = [0, 0, 1], X = [1, 0, 0];
export const SURFACES = {
  shop: [
    { name: 'floor', slot: 'bg', N: Y, D: 0.007, rect: rectY(0.007, -4, 4, -3, 4.5) },
    { name: 'back', slot: 'bg', N: Z, D: -2.56, rect: rectZ(-2.56, -30, 30, -8, 30), opaque: true },
    { name: 'sideL', slot: 'bg', N: X, D: -2.95, rect: rectX(-2.95, -3, 3.45, 0, 3.4) },
    { name: 'sideR', slot: 'bg', N: X, D: 2.95, rect: rectX(2.95, -3, 3.45, 0, 3.4) },
    { name: 'ctrSideL', slot: 'ctr', N: X, D: -1.6, rect: rectX(-1.6, -0.25, 0.65, 0, 1.1) },
    { name: 'ctrSideR', slot: 'ctr', N: X, D: 1.6, rect: rectX(1.6, -0.25, 0.65, 0, 1.1) },
    { name: 'ctrTop', slot: 'ctr', N: Y, D: 1.1, rect: rectY(1.1, -1.66, 1.66, -0.3, 0.69) },
    { name: 'ctrFront', slot: 'ctr', N: Z, D: 0.66, rect: rectZ(0.66, -1.66, 1.66, 0, 1.1) },
    { name: 'qr', slot: 'ctr', N: Z, D: 0.34, rect: rectZ(0.34, -1.28, -0.92, 1.07, 1.42) },
    { name: 'bulb', slot: 'ctr', N: Z, D: 0.5, rect: rectZ(0.5, 0, 0.4, 2.3, 3.5) },
    { name: 'basketBack', slot: 'item', z: 1.02, N: Y, D: 0.05, rect: rectY(0.05, -1.4, 0.1, 1.0, 1.9) },
    { name: 'basketFront', slot: 'item', z: 1.9, N: Z, D: 1.9, rect: rectZ(1.9, -1.4, 0.1, 0, 0.36) },
  ],
  godown: [
    { name: 'floor', slot: 'bg', N: Y, D: 0.006, rect: rectY(0.006, -6, 6, -19, 7) },
    { name: 'back', slot: 'bg', N: Z, D: -14.8, rect: rectZ(-14.8, -60, 60, -10, 60), opaque: true },
    { name: 'ceil', slot: 'bg', N: Y, D: 3.6, rect: rectY(3.6, -2.2, 2.2, -19, 7) },
    { name: 'rackL', slot: 'bg', N: X, D: -2.55, rect: rectX(-2.55, -16, 3, 0, 4.2) },
    { name: 'rackR', slot: 'bg', N: X, D: 2.55, rect: rectX(2.55, -16, 3, 0, 4.2) },
    { name: 'propsC', slot: 'bg', N: Z, D: -5.0, rect: rectZ(-5.0, -2.5, 2.5, 0, 2.4) },
    { name: 'propsB', slot: 'bg', N: Z, D: -2.0, rect: rectZ(-2.0, -2.5, 2.5, 0, 2.4) },
    { name: 'propsA', slot: 'bg', N: Z, D: -0.75, rect: rectZ(-0.75, -2.5, 2.5, 0, 1.4) },
  ],
};
/** Which surface a mesh belongs to (c = centre, s = size, both set-local). */
export const surfaceOf = (scene, c, s, flags = {}) => {
  if (flags.tag) return flags.tag;
  if (flags.additive) return 'back';
  if (scene === 'shop') {
    if (c.x < -20) return 'back';                                   // street seen through the doorway
    if (flags.basket) return flags.basketFront ? 'basketFront' : 'basketBack';
    if (c.y < 0.06 && s.y < 0.2) return 'floor';
    if (Math.abs(c.x) > 2.7) return c.x < 0 ? 'sideL' : 'sideR';
    if (c.z < -2) return 'back';
    if (c.y > 2 && Math.abs(c.x - 0.2) < 0.3) return 'bulb';
    if (Math.abs(c.x + 1.1) < 0.05 && Math.abs(c.z - 0.32) < 0.05) return 'qr';
    if (c.y > 1.0 && c.y < 1.2) return 'ctrTop';
    if (c.z >= 0.55 && c.y <= 1.05) return 'ctrFront';
    return 'back';
  }
  if (c.y < 0.06 && s.y < 0.2) return 'floor';
  if (c.z < -14.2) return 'back';
  if (Math.abs(c.x) > 2.35) return c.x < 0 ? 'rackL' : 'rackR';
  if (c.y > 3.0) return 'ceil';
  return c.z < -4 ? 'propsC' : c.z < -1.5 ? 'propsB' : 'propsA';
};
/** Which layers a shot needs. Nodal shots flatten by slot because a pure rotation is exact at any depth. */
export const layersFor = (scene, kind) => {
  const all = SURFACES[scene];
  if (kind === 'track') return all.map((s) => ({ name: s.name, slot: s.slot, z: s.z, surfs: [s.name], N: s.N, D: s.D }));
  const out = [], bg = all.filter((s) => s.slot === 'bg'), ctr = all.filter((s) => s.slot === 'ctr'), item = all.filter((s) => s.slot === 'item');
  out.push({ name: 'bg', slot: 'bg', surfs: bg.map((s) => s.name), N: Z, D: 0 });
  if (ctr.length) out.push({ name: 'ctr', slot: 'ctr', surfs: ctr.map((s) => s.name), N: Z, D: 0 });
  for (const s of item) out.push({ name: s.name, slot: 'item', z: s.z, surfs: [s.name], N: s.N, D: s.D });
  return out;
};
