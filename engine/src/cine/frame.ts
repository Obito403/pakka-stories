// Safe-frame measurements shared by the framing solver and the layout check. Pure maths; camera space is the 800 x 450 screen.
import type { CineShot } from "./CineVideo";
import { Cam, depth, headPos, place, toScreen } from "./timeline";
import { AnySet, signBoxes } from "./sets2";
import { Set3, signBoxes3 } from "./sets3";
import { Gfx2, gfx2Box } from "./gfx2";
import { Gfx3, gfx3Box } from "./gfx3";
import { Set4, signBoxes4 } from "./sets4";
import { Set5, signBoxes5 } from "./sets5";
import { Set6, signBoxes6 } from "./sets6";
import { Set7, signBoxes7 } from "./sets7";
export const allSigns = (s: AnySet | Set3 | Set4 | Set5 | Set6 | Set7) => [...signBoxes(s as AnySet), ...signBoxes3(s as Set3), ...signBoxes4(s as Set4), ...signBoxes5(s as Set5), ...signBoxes6(s as Set6), ...signBoxes7(s as Set7)];

export type Box = { l: number; t: number; r: number; b: number };
export type Item = { n: string; box: Box; must: boolean };
const W = 800, H = 450;

export const labelHalf = (text: string, size: number) => Math.max(20, text.length * size * 0.36);
export const elements = (s: CineShot, t: number, cam: Cam, px: number): { heads: Item[]; bodies: Item[]; signs: Item[]; things: Item[] } => {
  const actors = s.actors ?? [], P = s.parallax ?? px;
  const heads: Item[] = [], bodies: Item[] = [], signs: Item[] = [], things: Item[] = [];
  for (const a of actors) {
    const p = place(a, t);
    if (p.moving) continue;
    const h = headPos(a, t), d = depth(a.plane ?? 1, P), c = toScreen(cam, d, h.x, h.y), R = 32 * p.scale * c.Z;
    heads.push({ n: a.who, must: false, box: { l: c.x - R, r: c.x + R, t: c.y - R, b: c.y + R } });
    const q = toScreen(cam, d, p.x + 28 * p.scale, 0), w = toScreen(cam, d, p.x + 132 * p.scale, 0);
    bodies.push({ n: a.who, must: false, box: { l: q.x, r: w.x, t: 0, b: 1 } });
  }
  for (const b of allSigns(s.set)) { const a = toScreen(cam, 1, b.x0, b.y0), c = toScreen(cam, 1, b.x1, b.y1); signs.push({ n: "sign", must: false, box: { l: a.x, t: a.y, r: c.x, b: c.y } }); }
  const add = (n: string, x0: number, y0: number, x1: number, y1: number) => { const a = toScreen(cam, 1, x0, y0), b = toScreen(cam, 1, x1, y1); things.push({ n, must: true, box: { l: a.x, t: a.y, r: b.x, b: b.y } }); };
  for (const sp of s.sprites ?? []) if (t >= sp.at && (sp.until === undefined || t < sp.until)) add(`sprite ${sp.model}`, sp.x - sp.size * 0.45, sp.y - sp.size * 0.45, sp.x + sp.size * 0.45, sp.y + sp.size * 0.45);
  for (const e of s.fx ?? []) if (t >= e.at && (e.until === undefined || t < e.until)) {
    const k = e.s ?? 1;
    if (e.kind === "label") { const hw = labelHalf(e.text ?? "", 36 * k); add(`label ${e.text}`, e.x - hw, e.y - 26 * k, e.x + hw, e.y + 14 * k); }
    else if (e.kind === "counter") add("counter", e.x - 95, e.y - 34, e.x + 95, e.y + 12);
    else if (e.kind === "cupStack") { const n = Math.max(1, Math.round((e.n ?? 400) / 50)); add("cupStack", e.x - 30, e.y - n * 22 - 44, e.x + 30, e.y + 14); }
    else add(`fx ${e.kind}`, e.x - 44 * k, e.y - 44 * k, e.x + 44 * k, e.y + 44 * k);
  }
  for (const g of s.gfx ?? []) if (t >= g.at && (g.until === undefined || t < g.until)) {
    const b2 = gfx2Box(g as Gfx2); if (b2) { add(g.kind, ...b2); continue; }
    const b3 = gfx3Box(g as Gfx3); if (b3) { add(g.kind, ...b3); continue; }
    if (g.kind === "notebook") add("notebook", g.x, g.y, g.x + (g.w ?? 460), g.y + (g.h ?? 340));
    else if (g.kind === "priceBoard") add("priceBoard", g.x, g.y, g.x + 330, g.y + g.rows.length * 74 + 34);
    else if (g.kind === "stamp") add("stamp", g.x, g.y, g.x + 300, g.y + 210);
    else if (g.kind === "noteTower") add("noteTower", g.x - 56, g.y - (g.h ?? 200) - 44, g.x + 56, g.y + 44);
    else if (g.kind === "wallClock") add("clock", g.x - 80, g.y - 80, g.x + 80, g.y + 80);
    else if (g.kind === "pin") add("pin", g.x - 40, g.y - 96, g.x + 40, g.y + 8);
    else if (g.kind === "qr") add("qr", g.x - 80, g.y - 112, g.x + 300, g.y + 136);
  }
  return { heads, bodies, signs, things };
};
// How far a box sticks out of the frame (0 = fully inside), and how far it would need to go to be fully outside
const out = (b: Box, m: number) => Math.max(0, m - b.l) + Math.max(0, b.r - (W - m)) + Math.max(0, m - b.t) + Math.max(0, b.b - (H - m));
const gone = (b: Box) => Math.min(Math.max(0, b.r), Math.max(0, W - b.l), Math.max(0, b.b), Math.max(0, H - b.t));
export const eitherOr = (b: Box, m = 2) => Math.min(out(b, m), gone(b));
export const inside = (b: Box, m = 2) => out(b, m);
