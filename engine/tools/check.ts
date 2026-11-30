// Rough layout check: estimates overlay boxes and character head/body boxes (1920x1080 px)
import { SHOTS as V1 } from "../src/story/shots";
import { TEA_SHOTS } from "../src/tea/shots";
import { TEA2_SHOTS } from "../src/tea2/shots";
const SHOTS = process.argv[2] === "money" ? V1 : process.argv[2] === "tea" ? TEA_SHOTS : TEA2_SHOTS;
const K = 0.87, S = 2.4;
type B = [number, number, number, number, string];
const tw = (t: string, size: number) => [...t].length * size * 0.56;
const hit = (a: B, b: B) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
for (const sh of SHOTS) {
  const heads: B[] = [], probs: string[] = [];
  for (const a of sh.actors ?? []) {
    const s = a.scale ?? 1.3, top = (a.floor ?? 440) - 276 * s;
    heads.push([(a.x + 50 * s) * S, (top + 22 * s) * S, (a.x + 110 * s) * S, (top + 95 * s) * S, a.who]);
    const l = a.x * S, r = (a.x + 160 * s) * S;
    if (l < 40 || r > 1880) probs.push(`OFFSCREEN ${a.who} x ${Math.round(l)}..${Math.round(r)}`);
  }
  const boxes: B[] = [];
  for (const o of sh.overlays ?? []) {
    if (o.type === "pops") for (const it of o.items) {
      const sz = (it.size ?? 110) * K, w = tw(it.text, sz) + 20, h = sz * 1.4;
      const cx = (it.x ?? 50) / 100 * 1920, cy = Math.min(it.y ?? 22, 76) / 100 * 1080;
      boxes.push([cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, `pop "${it.text}"`]);
      if (cx - w / 2 < 0 || cx + w / 2 > 1920) probs.push(`TEXT OFF EDGE pop "${it.text}"`);
    }
    if (o.type === "title") { const w = Math.max(tw(o.text, 73), tw(o.sub ?? "", 40)) + 110; boxes.push([960 - w / 2, 90, 960 + w / 2, 90 + 130 + (o.sub ? 60 : 0), `title "${o.text}"`]); }
    if (o.type === "phone") boxes.push([o.side === "left" ? 150 : 1920 - 150 - 420, 120, o.side === "left" ? 570 : 1770, 900, "phone"]);
    if (o.type === "list") boxes.push([1920 - 110 - 760, 80, 1810, 80 + 130 + o.items.length * 66 + (o.total ? 80 : 0), `list "${o.title}"`]);
    if (o.type === "steps") {
      const w = Math.max(...o.items.map((i) => tw(i.text, 42) + 80), o.title ? tw(o.title, 56) : 0);
      const h = (o.title ? 90 : 0) + o.items.length * 92;
      boxes.push(o.side === "right" ? [1800 - w, 90, 1800, 90 + h, "steps"] : [120, 90, 120 + w, 90 + h, "steps"]);
    }
    if (o.type === "meter") boxes.push([1440, 40, 1860, 290, "meter"]);
    if (o.type === "dabbas") boxes.push([960 - 640, 150, 960 + 640, 420, "dabbas"]);
    if (o.type === "bars") boxes.push([160, 120, 1760, 120 + o.items.length * 130, "bars"]);
  }
  for (const e of sh.fx ?? []) {
    const s = e.s ?? 1; let hw = 40 * s, top = 40 * s, bot = 40 * s;
    const len = [...(e.text ?? "")].length;
    if (e.kind === "cupMeter") { hw = 70 * s; top = 130 * s; bot = 80 * s; }
    if (e.kind === "counter") { hw = (String(Math.abs(e.value ?? 0)).length + 3) * 12 * s; top = bot = 22 * s; }
    if (e.kind === "label") { hw = len * 11 * s; top = bot = 22 * s; }
    if (e.kind === "tag") { hw = (len * 15 + 40) / 2 * s; top = bot = 24 * s; }
    if (e.kind === "cupStack") { hw = 40 * s; top = (Math.round((e.n ?? 400) / 50) * 22 + 30) * s; bot = 12 * s; }
    if (e.kind === "coinsGrid") { hw = top = bot = 90 * s; }
    if (e.kind === "shopsRow") { hw = 200 * s; top = bot = 25 * s; }
    if (e.kind === "path" || (e.s ?? 1) === 0) continue;
    const x = e.anim === "fly" && e.to ? e.to[0] : e.x, y = e.anim === "fly" && e.to ? e.to[1] : e.y;
    if (e.anim === "fly") continue;
    boxes.push([(x - hw) * S, (y - top) * S, (x + hw) * S, (y + bot) * S, `fx ${e.kind}${e.text ? ` "${e.text}"` : ""} @${e.at}`]);
    if ((y + bot) * S > 1000 && e.kind !== "cupStack") probs.push(`NEAR SUBTITLES fx ${e.kind} @${e.at}`);
    if ((x - hw) * S < 0 || (x + hw) * S > 1920) probs.push(`FX OFF EDGE ${e.kind} @${e.at}`);
  }
  for (const b of boxes) for (const h of heads) if (hit(b, h)) probs.push(`FACE ${h[4]} covered by ${b[4]}`);
  if (probs.length) console.log(`[${sh.start}-${sh.end}] ${sh.set}\n  ` + probs.join("\n  "));
}
