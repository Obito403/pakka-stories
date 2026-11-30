// Prints SFX cue times for a visual-first video: every fx appearance, plus cupMeter drain steps.
import { TEA2_SHOTS } from "../src/tea2/shots";
const pops: number[] = [], drains: number[] = [], counters: number[] = [], whooshes: number[] = [];
for (const sh of TEA2_SHOTS) {
  whooshes.push(sh.start);
  for (const e of sh.fx ?? []) {
    if (e.kind === "cupMeter") { for (const st of e.steps ?? []) if (st.icon && st.at >= sh.start && st.at < sh.end) drains.push(st.at); continue; }
    if (e.kind === "counter") counters.push(e.at); else if (e.kind !== "path") pops.push(e.at);
  }
}
const uniq = (a: number[]) => [...new Set(a.map((v) => Math.round(v * 100) / 100))].sort((x, y) => x - y);
console.log(JSON.stringify({ pops: uniq(pops), drains: uniq(drains), counters: uniq(counters), whooshes: uniq(whooshes).slice(1) }));
