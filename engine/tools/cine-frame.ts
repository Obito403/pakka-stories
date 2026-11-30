// Nudges each shot's camera keys by the smallest amount that keeps faces, bodies, signs and objects inside the safe frame.
// Shots that already fit are left exactly as directed. Usage: node build/cf.js <name>  (writes src/<name>/cams.json)
import { writeFileSync } from "fs";
import type { CineShot } from "../src/cine/CineVideo";
import { camera, CamKey, depth, headPos, toScreen } from "../src/cine/timeline";
import { elements, eitherOr, inside } from "../src/cine/frame";
import { TEA3_RAW } from "../src/tea3/shots";
import { IDLI_RAW } from "../src/idli/shots";
import { PIPE_RAW } from "../src/pipetest/shots";
import { HEALTH_RAW } from "../src/health/shots";
import { SAM2_RAW } from "../src/sam2/shots";
import { SHELL_RAW } from "../src/shell/shots";
import { UPI_RAW } from "../src/upi/shots";

const VIDEOS: Record<string, { shots: CineShot[]; px: number; out: string }> = { tea3: { shots: TEA3_RAW, px: 1.45, out: "src/tea3/cams.json" }, idli: { shots: IDLI_RAW, px: 1.45, out: "src/idli/cams.json" }, pipetest: { shots: PIPE_RAW, px: 1.45, out: "src/pipetest/cams.json" }, health: { shots: HEALTH_RAW, px: 1.45, out: "src/health/cams.json" }, sam2: { shots: SAM2_RAW, px: 1.45, out: "src/sam2/cams.json" }, shell: { shots: SHELL_RAW, px: 1.45, out: "src/shell/cams.json" }, upi: { shots: UPI_RAW, px: 1.45, out: "src/upi/cams.json" } };
const v = VIDEOS[process.argv[2] ?? "tea3"];
// Videos with burned-in brand subtitles keep story objects out of the bottom band (scene units at z = 1)
const BAND: Record<string, number> = { pipetest: 82, health: 82, sam2: 60, shell: 60, upi: 82 };
const band = BAND[process.argv[2] ?? ""] ?? 0;
const times = (s: CineShot) => Array.from({ length: 9 }, (_, i) => s.start + 0.04 + ((s.end - s.start - 0.08) * i) / 8);

// Whoever the director framed at a given moment has to stay fully visible at that moment
const onScreen = (s: CineShot, t: number) => {
  const out = new Set<string>(), actors = s.actors ?? [], c = camera(s.cam, t, actors, 0);
  for (const a of actors) { const h = headPos(a, t), sc = toScreen(c, depth(a.plane ?? 1, s.parallax ?? v.px), h.x, h.y); if (sc.x > 40 && sc.x < 760) out.add(a.who); }
  return out;
};
const cost = (s: CineShot, keys: CamKey[]) => {
  let c = 0; const actors = s.actors ?? [];
  for (const t of times(s)) {
    const cam = camera(keys, t, actors, 0), e = elements(s, t, cam, v.px), subj = onScreen(s, t);
    for (const h of e.heads) c += subj.has(h.n) ? inside(h.box) * 2 : eitherOr(h.box);
    if (cam.z < 1.7) for (const b of e.bodies) c += eitherOr({ ...b.box, t: 10, b: 20 });
    for (const b of e.signs) c += eitherOr(b.box, 14) * 2;
    for (const b of e.things) c += inside(b.box, 4) * 2 + (band && b.box.b > 450 - band ? (b.box.b - (450 - band)) * 0.3 : 0);
  }
  return c;
};
const OFF = [0, 12, -12, 30, -30, 60, -60, 100, -100, 150, -150, 210, -210], OY = [0, 12, -12, 25, -25, 45, -45, 70, -70, 100, -100], ZS = [1, 0.95, 0.9, 0.84, 0.78, 0.72, 0.66, 1.08];
const res: Record<string, CamKey[]> = {};
let changed = 0, left = 0;
v.shots.forEach((s, idx) => {
  if (!s.cam?.length) return;
  let best = s.cam.map((k) => ({ ...k })), bc = cost(s, best);
  if (bc < 0.5) return;
  const base = best.map((k) => ({ ...k }));
  for (let round = 0; round < 4 && bc > 0.5; round++) for (let i = 0; i < best.length; i++) {
    let top = best[i], tc = bc;
    for (const ox of OFF) for (const oy of OY) for (const zm of ZS) {
      const k0 = base[i]; const cand: CamKey = k0.on ? { ...k0, dx: (k0.dx ?? 0) + ox, dy: (k0.dy ?? 0) + oy, z: Math.max(1, (k0.z ?? 1) * zm) } : { ...k0, x: (k0.x ?? 400) + ox, y: (k0.y ?? 225) + oy, z: Math.max(1, (k0.z ?? 1) * zm) };
      const keys = best.map((k, j) => (j === i ? cand : k));
      const c = cost(s, keys) + (Math.abs(ox) + Math.abs(oy)) * 0.012 + (1 - zm) * 6 * (zm < 1 ? 1 : -1) ;
      if (c < tc - 1e-6) { tc = c; top = cand; }
    }
    best[i] = top; bc = Math.min(bc, cost(s, best));
  }
  res[idx] = best; changed++; if (cost(s, best) > 2) { left++; console.log(`[${s.start}] still ${cost(s, best).toFixed(0)}`); }
});
writeFileSync(v.out, JSON.stringify(res));
console.log(`${v.shots.length} shots, ${changed} reframed, ${left} not fully solved`);
