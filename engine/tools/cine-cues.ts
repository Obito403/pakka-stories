// Sound-effect cue list for a CineShot video: every visible event gets a soft, synchronised sound, plus quiet location ambience.
// Usage: node build/cu.js <name>   writes build/<name>-cues.json as [time, sfxName, gainDb]
import { writeFileSync } from "fs";
import type { CineShot } from "../src/cine/CineVideo";
import { TEA3_SHOTS } from "../src/tea3/shots";
import { IDLI_SHOTS } from "../src/idli/shots";
import { PIPE_SHOTS } from "../src/pipetest/shots";
import { HEALTH_SHOTS } from "../src/health/shots";
import { SAM2_SHOTS } from "../src/sam2/shots";
import { SHELL_SHOTS } from "../src/shell/shots";
import { UPI_SHOTS } from "../src/upi/shots";
const VIDEOS: Record<string, CineShot[]> = { tea3: TEA3_SHOTS, idli: IDLI_SHOTS, pipetest: PIPE_SHOTS, health: HEALTH_SHOTS, sam2: SAM2_SHOTS, shell: SHELL_SHOTS, upi: UPI_SHOTS };
const name = process.argv[2] ?? "tea3", cues: [number, string, number][] = [];
const add = (t: number, n: string, g: number) => cues.push([Math.round(t * 100) / 100, n, g]);
const OUTDOOR = ["shellYard", "kilnYard", "biryani", "japanStreet", "parkTrack", "colonyStreet", "kirana", "teaStreet", "sideStreet", "junction", "busStand", "autoStand", "townHall"];
let amb = 0;
for (const s of VIDEOS[name]) {
  if (s.out?.kind === "whip") add(s.end - 0.2, "whoosh", -18); else if (s.out?.kind === "wipe") add(s.end - 0.25, "swish", -20);
  const kind = s.set.rain ? "rain" : OUTDOOR.includes(s.set.name) ? (s.set.name === "junction" || s.set.name === "busStand" ? "murmur" : "city") : s.set.name === "craftShop" || s.set.name === "powderMill" || s.set.name === "carbonPlant" || s.set.name === "podcast" || s.set.name === "perfumeLab" || s.set.name === "packRoom" || s.set.name === "boardroom" || s.set.name === "warehouse" || s.set.name === "tailorShop" || s.set.name === "homeHall" || s.set.name === "clinic" || s.set.name === "stairHall" || s.set.name === "exerciseRoom" || s.set.name === "home" || s.set.name === "storeRoom" || s.set.name === "office" || s.set.name === "kitchen" ? "roomtone" : "";
  if (kind) for (let t = Math.max(s.start, amb); t < s.end; t += 5.5) { add(t, kind, kind === "rain" ? -24 : -32); amb = t + 5.5; }
  for (const a of s.actors ?? []) for (const m of a.moves ?? []) if (m.at < s.end) { const steps = Math.max(2, Math.round(Math.abs(m.x - a.x) / (70 * (a.scale ?? 1.3)))); for (let i = 0; i < steps; i++) { const t = m.at + (m.dur * (i + 0.5)) / steps; if (t < s.end && t >= s.start) add(t, "footstep", -28); } }
  for (const sp of s.sprites ?? []) if (sp.at >= s.start && sp.at < s.end) { if (sp.anim === "drop") add(sp.at + 0.3, sp.model === "gas" ? "kick" : "blip", sp.model === "gas" ? -18 : -20); else if (sp.anim === "pop") add(sp.at, "pop", -22); }
  for (const e of s.fx ?? []) { if (e.at < s.start || e.at >= s.end) continue; if (e.kind === "counter" || e.kind === "cupStack") add(e.at, "counter", -22); else if (e.kind === "cross") add(e.at, "hit", -20); else if (e.kind === "check") add(e.at, "ding", -18); else if (e.kind !== "label" || e.color) add(e.at, "pop", -24); }
  for (const g of s.gfx ?? []) {
    if (g.kind === "notebook") { for (const l of g.lines) add(l.at, "tick", -26); if (g.tally) for (let t = 0; t < g.tally.dur; t += 0.5) add(g.tally.at + t, "tick", -28); }
    else if (g.kind === "stamp") add(g.markAt, "hit", -16);
    else if (g.kind === "priceBoard") g.rows.forEach((r) => { add(r.at, "swish", -22); add(r.at + 0.45, "pop", -20); });
    else if (g.kind === "pin") add(g.at, "pop", -24);
    else if (g.kind === "coinRow") g.leaves.forEach((l) => add(l.at, "counter", -22));
    else if (g.kind === "noteTower") g.steps.forEach((x) => add(x.at, "counter", -22));
    else if (g.kind === "qr") add(g.scanAt + 0.8, "ding", -18);
    else if (g.kind === "wallClock") for (let t = 0; t < g.dur; t += 0.5) add(g.at + t, "tick", -28);
    else if (g.kind === "items") g.list.forEach((x) => add(x.at, "pop", -22));
    else if (g.kind === "pots") add(g.at, "pop", -26);
    else if (g.kind === "chat") g.msgs.forEach((m) => add(m.at, m.pay ? "ding" : "blip", m.pay ? -18 : -22));
    else if (g.kind === "splitBar") g.states.forEach((x) => add(x.at, "counter", -22));
    else if (g.kind === "ledger") { g.rows.forEach((r) => add(r.at, "tick", -24)); if (g.total) add(g.total.at, "ding", -20); }
    else if (g.kind === "packStack") add(g.at, "counter", -22);
    else if (g.kind === "week") add(g.onAt, "pop", -20);
    else if (g.kind === "swell") { add(g.at + g.dur * 0.6, "pop", -24); if (g.stinkAt) add(g.stinkAt, "buzz", -26); }
    else if (g.kind === "balance") add(g.tiltAt, "swish", -20);
    else if (g.kind === "leak") for (let t = 0.5; t < (g.dur ?? 3); t += 0.6) add(g.at + t, "blip", -28);
    // gfx3 (health video): brand graphics
    else if (g.kind === "chips") g.items.forEach((x: { at: number; bad?: boolean }) => add(x.at, x.bad ? "buzz" : "pop", x.bad ? -28 : -22));
    else if (g.kind === "section") { add(g.at, "swish", -20); add(g.at + 0.35, "impact", -22); }
    else if (g.kind === "bars") g.items.forEach((x: { at: number }) => { add(x.at, "swish", -24); add(x.at + 1.1, "ding", -22); });
    else if (g.kind === "bigNum") { for (let t = 0; t < (g.dur ?? 1.4); t += 0.12) add(g.at + t, "tick", -30); add(g.at + (g.dur ?? 1.4), "ding", -20); }
    else if (g.kind === "donut") g.segs.forEach((x: { at: number }) => add(x.at, "swish", -22));
    else if (g.kind === "ring") { add(g.at + 0.2, "riser", -26); add(g.at + 0.2 + (g.dur ?? 1.6), "ding", -20); }
    else if (g.kind === "checklist") g.rows.forEach((x: { at: number; mark?: string }) => add(x.at, x.mark === "warn" ? "blip" : "tick", -22));
    else if (g.kind === "verdict") { add(g.at, "swish", -24); add(g.markAt, "hit", -20); }
    else if (g.kind === "thali") g.items.forEach((x: { at: number }) => add(x.at, "pop", -24));
    else if (g.kind === "ageLine") g.marks.forEach((x: { at: number }) => add(x.at, "pop", -22));
    else if (g.kind === "curve") add(g.at + 0.3, "swish", -24);
    else if (g.kind === "stages") { g.active.forEach(([t0]: [number, number]) => add(t0, "whoosh", -22)); (g.notes ?? []).forEach((n: { at: number }) => add(n.at, "pop", -22)); if (g.winner) add(g.winner.at, "ding", -16); }
    else if (g.kind === "pores") add(g.at + 0.2, "riser", -24);
    else if (g.kind === "lifeBar") { add(g.at + 0.2, "swish", -24); add(g.splitAt, "swish", -22); }
  }
}
writeFileSync(`build/${name}-cues.json`, JSON.stringify(cues));
console.log(cues.length, "cues");
