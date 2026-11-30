// Finds motion-graphics elements (fx) that overlap each other while both are on screen, in scene units (800x450).
import { TEA2_SHOTS } from "../src/tea2/shots";
import type { Fx } from "../src/story/Fx";
type Box = { x0: number; y0: number; x1: number; y1: number; name: string; t0: number; t1: number };

const fmtLen = (e: Fx) => {
  if (e.kind === "counter") { const v = Math.abs(e.value ?? 0); const s = v.toLocaleString("en-IN", { maximumFractionDigits: 2 }); return s.length + (e.text ?? "₹").length + (e.value! < 0 ? 1 : 0); }
  return [...(e.text ?? "")].length;
};
export const boxOf = (e: Fx, end: number): Box | null => {
  const s = e.s ?? 1; let l = 40, r = 40, t = 40, b = 40;
  const tamil = /[\u0B80-\u0BFF]/.test(e.text ?? "") ? 1.4 : 1;
  const len = fmtLen(e);
  switch (e.kind) {
    case "path": case "sparkle": return null;
    case "tag": { const w = Math.max(70, len * 15 * tamil + 34); l = w / 2 + 8; r = w / 2 + 14; t = b = 26; break; }
    case "label": { const w = len * 36 * 0.62 * tamil; l = r = w / 2 + 6; t = b = 22; break; }
    case "counter": { const w = len * 40 * 0.64; l = r = w / 2 + 6; t = b = 24; break; }
    case "cupMeter": l = r = 62; t = 128; b = 80; break;
    case "notePile": { const n = e.n ?? 6; l = r = 37; t = -(30 - (n - 1) * 7 - 19); b = 48; break; }
    case "coinPile": { const n = e.n ?? 10; let rows = 0, c = 0; while (c < n) { c += Math.max(1, 5 - rows); rows++; } l = r = 55; t = -(30 - (rows - 1) * 16 - 12); b = 42; break; }
    case "cupStack": { const cnt = Math.max(1, Math.round((e.n ?? 400) / 50)); const w = Math.max(24, [...(e.text ?? String(e.n))].length * 26 * 0.56); l = r = w / 2; t = (cnt - 1) * 22 + 11 + 30; b = 12; break; }
    case "coinsGrid": l = r = t = b = 86; break;
    case "shopsRow": l = r = ((e.total ?? 10) * 40) / 2; t = 30; b = 20; break;
    case "glass": l = r = 22; t = 32; b = 30; break;
    case "minus": case "equals": case "plus": l = r = 20; t = b = 18; break;
    case "question": l = r = 24; t = b = 34; break;
    case "clock": if (e.text) b = 64; break;
  }
  if (e.anim === "fly") return null;
  return { x0: e.x - l * s, x1: e.x + r * s, y0: e.y - t * s, y1: e.y + b * s, name: `${e.kind}${e.text ? `"${e.text}"` : ""}@${e.at}`, t0: e.at, t1: e.until ?? end };
};
let n = 0;
for (const sh of TEA2_SHOTS) {
  const boxes = (sh.fx ?? []).map((e) => boxOf(e, sh.end)).filter(Boolean) as Box[];
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    if (a.t1 <= b.t0 || b.t1 <= a.t0) continue;
    const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
    if (ox > 3 && oy > 3) { console.log(`[${sh.start}] ${a.name}  ×  ${b.name}  (${Math.round(ox)}x${Math.round(oy)})`); n++; }
  }
  // characters (body) and the tea-stall name board count as obstacles too
  for (const a of sh.actors ?? []) {
    const sc = a.scale ?? 1.3, top = (a.floor ?? 440) - 276 * sc, x = a.moveTo ? a.moveTo.x : a.x;
    const body = { x0: x + 48 * sc, x1: x + 112 * sc, y0: top + 36 * sc, y1: top + 270 * sc };
    for (const b of boxes) {
      const ox = Math.min(b.x1, body.x1) - Math.max(b.x0, body.x0), oy = Math.min(b.y1, body.y1) - Math.max(b.y0, body.y0);
      if (ox > 3 && oy > 3) { console.log(`[${sh.start}] ${b.name} over ${a.who} (${Math.round(ox)}x${Math.round(oy)})`); n++; }
    }
  }
  if (sh.set === "teaStall" || sh.set === "teaRain") for (const b of boxes) {
    if (b.x1 > 378 && b.x0 < 612 && b.y1 > 56 && b.y0 < 96) { console.log(`[${sh.start}] ${b.name} over shop sign`); n++; }
  }
  for (const b of boxes) if (b.x0 < 4 || b.x1 > 796 || b.y0 < 4 || b.y1 > 370) { console.log(`[${sh.start}] EDGE ${b.name} ${Math.round(b.x0)},${Math.round(b.y0)}..${Math.round(b.x1)},${Math.round(b.y1)}`); n++; }
}
console.log(n, "issues");
