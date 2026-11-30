// Label auto-placement (opt-in, from the celebrity-business video). For every `label` fx in a shot it tries the authored
// position first, then a grid of alternatives, and keeps the first one that, at several moments while it is shown, stays
// inside the frame, clear of the subtitle band, and does not cover a face, a shop sign, another label or a graphic.
// Pure maths on the same boxes the layout check uses, so what the check sees is what renders.
import type { CineShot } from "./CineVideo";
import { camera, toScreen } from "./timeline";
import { Box, elements, labelHalf } from "./frame";

const hit = (a: Box, b: Box) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
const XS = [400, 250, 550, 180, 620, 120, 680], YS = [112, 70, 160, 210, 260, 300, 340, 362];

export const autoPlaceLabels = (s: CineShot, px: number, band = 60): CineShot => {
  const fx = s.fx ?? [];
  if (!fx.some((e) => e.kind === "label")) return s;
  const out = fx.map((e) => ({ ...e }));
  out.forEach((e, idx) => {
    if (e.kind !== "label") return;
    // a label wider than 700 units is shrunk to fit the frame before placing it
    const k0 = e.s ?? 1, w0 = labelHalf(e.text ?? "", 36 * k0) * 2, kFit = w0 > 700 ? (k0 * 700) / w0 : k0;
    const until = e.until ?? s.end, ts = [e.at + 0.05, (e.at + until) / 2, until - 0.05].filter((t) => t >= s.start && t <= s.end);
    const cost = (x: number, y: number, k: number) => {
      const hw = labelHalf(e.text ?? "", 36 * k);
      let c = 0;
      for (const t of ts) {
        const shot = { ...s, fx: out.filter((o, j) => j !== idx) };
        const cam = camera(s.cam, t, s.actors ?? [], 0), el = elements(shot, t, cam, px);
        const a = toScreen(cam, 1, x - hw, y - 32 * k), b = toScreen(cam, 1, x + hw, y + 16 * k), box = { l: a.x, t: a.y, r: b.x, b: b.y };
        if (box.l < 6 || box.r > 794 || box.t < 22 || box.b > 450 - band) c += 5; // Tamil vowel signs rise above the box, so keep 22 units at the top
        for (const h of el.heads) if (hit(box, h.box)) c += 6;
        // the body under each face: text over a character's chest reads badly, so it costs a little
        for (const h of el.heads) { const w = h.box.r - h.box.l; if (hit(box, { l: h.box.l - w * 0.3, r: h.box.r + w * 0.3, t: h.box.b, b: 450 })) c += 1; }
        for (const g of el.signs) if (hit(box, g.box)) c += 6;
        for (const o of el.things) if (hit(box, o.box)) c += 3;
      }
      return c;
    };
    // try the authored size first; if no clean spot exists, step the label down in size (never below 60%)
    let best = { x: e.x, y: e.y, k: kFit, c: cost(e.x, e.y, kFit) };
    for (const kk of [kFit, kFit * 0.85, kFit * 0.72, kFit * 0.6]) {
      if (best.c < 0.01) break;
      for (const y of [e.y, ...YS]) for (const x of [e.x, ...XS]) {
        const c = cost(x, y, kk) + (Math.abs(x - e.x) + Math.abs(y - e.y)) * 0.002 + (kFit - kk) * 0.5;
        if (c < best.c) best = { x, y, k: kk, c };
        if (best.c < 0.01) break;
      }
    }
    const k = best.k;
    out[idx] = { ...e, s: k, x: best.x, y: best.y };
  });
  return { ...s, fx: out };
};
