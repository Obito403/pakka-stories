// Reusable hand-drawn 2D FX for Pakka Stories (drawn on a 600x1000 card, centre ≈ (300, 500); t = 0..1 loop/progress).
// Place with fxCard(): the card's design point (300, cy) is put at a world position, so FX sit next to faces, never on them.
const INK = '#241726';
const lump = (p, x, y, r, a) => { p.ell(x, y, r, r * 0.9, `rgba(255,255,255,${a})`, 9); };
/** angry steam puffs from both ears (rising, growing, fading) */
export const steamPuffs = (p, t) => {
  for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) {
    const tt = (t * 1.6 + k / 3) % 1, x = 300 + sd * (205 + 38 * k + 20 * Math.sin(tt * 6)), y = 560 - tt * 260 - k * 12, r = 22 + 46 * tt, a = 1 - tt * tt;
    if (a > 0.05) { lump(p, x - r * 0.5, y, r * 0.75, a); lump(p, x + r * 0.5, y + 4, r * 0.7, a); lump(p, x, y - r * 0.35, r * 0.85, a); }
  }
};
/** sweat drops flying off the forehead */
export const sweat = (p, t) => {
  for (let k = 0; k < 3; k++) {
    const tt = (t * 1.3 + k * 0.33) % 1, ang = -Math.PI * (0.25 + 0.5 * (k / 2)), d = 40 + tt * 150, x = 300 + Math.cos(ang) * d * (k === 1 ? 0.2 : (k === 0 ? 1.1 : -1.1)), y = 430 + Math.sin(ang) * d + tt * tt * 70, a = Math.min(1, (1 - tt) * 2.5);
    if (a > 0.05) p.poly([[x, y - 28], [x + 15, y + 6], [x, y + 20], [x - 15, y + 6]], `rgba(159,212,255,${a})`, 7);
  }
};
/** four-point sparkles popping around */
export const sparkles = (p, t) => {
  const pts = [[130, 380, 0], [470, 340, 0.25], [420, 600, 0.5], [170, 640, 0.75]];
  for (const [x, y, ph] of pts) { const k = (t * 1.5 + ph) % 1, s = Math.sin(Math.PI * k), r = 14 + 38 * s; if (s > 0.05) { const q = []; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + k * 1.2, rr = i % 2 ? r * 0.28 : r; q.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } p.poly(q, '#fff6b0', 7); } }
};
/** radial shock / impact lines around the head */
export const shockLines = (p, t) => {
  const k = Math.min(1, t * 2.4), a = 1 - Math.max(0, t - 0.6) / 0.4;
  if (a <= 0.02) return; for (let i = 0; i < 12; i++) { const ang = (i / 12) * Math.PI * 2 + 0.12 * (i % 2), r0 = 200 + 30 * k, r1 = r0 + 70 + 50 * k * (i % 2); p.stroke([[300 + Math.cos(ang) * r0, 500 + Math.sin(ang) * r0 * 1.15], [300 + Math.cos(ang) * r1, 500 + Math.sin(ang) * r1 * 1.15]], 9 * a, INK); }
};
/** anger vein (red cross) pulsing at the temple */
export const angerVein = (p, t) => {
  const s = 1 + 0.18 * Math.sin(t * 22), cx = 300 + 150, cy = 400;
  for (const rot of [0.6, -0.6]) p.stroke([[cx - 34 * s * Math.cos(rot), cy - 34 * s * Math.sin(rot)], [cx + 34 * s * Math.cos(rot), cy + 34 * s * Math.sin(rot)]], 14 * s, '#e0262e');
  for (const rot of [0.6, -0.6]) p.stroke([[cx - 40 * s * Math.cos(rot), cy - 40 * s * Math.sin(rot)], [cx + 40 * s * Math.cos(rot), cy + 40 * s * Math.sin(rot)]], 4, INK);
};
/** place an FX card so that design point (300, cy) sits at world (x, y, z) */
export const fxCard = (key, draw, x, y, z, s = 0.5, cy = 500) => ({ key, draw, x, y: y - (975 - cy) * 0.00225 * s, z, s, blob: false, shadow: false, order: 6 });
