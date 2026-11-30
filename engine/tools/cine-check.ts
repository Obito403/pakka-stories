// Layout and direction check for cinematic videos, measured in screen space with the camera applied.
// Add each new video to VIDEOS. Usage: npx esbuild tools/cine-check.ts --bundle --platform=node | node - <name>
import type { CineShot } from "../src/cine/CineVideo";
import { camera, depth, headPos, place, toScreen } from "../src/cine/timeline";
import { signBoxes } from "../src/cine/sets2";
import { elements, allSigns } from "../src/cine/frame";
import { TEA3_SHOTS } from "../src/tea3/shots";
import { IDLI_SHOTS } from "../src/idli/shots";
import { PIPE_SHOTS } from "../src/pipetest/shots";
import { HEALTH_SHOTS } from "../src/health/shots";
import { SAM2_SHOTS } from "../src/sam2/shots";
import { SHELL_SHOTS } from "../src/shell/shots";
import { UPI_SHOTS } from "../src/upi/shots";
import { CINE_TEST } from "../src/cine/test/shots";

const VIDEOS: Record<string, CineShot[]> = { test: CINE_TEST, tea3: TEA3_SHOTS, idli: IDLI_SHOTS, pipetest: PIPE_SHOTS, health: HEALTH_SHOTS, sam2: SAM2_SHOTS, shell: SHELL_SHOTS, upi: UPI_SHOTS }
// Videos with burned-in brand subtitles: scene units kept clear at the bottom (196 px at 1080p)
const SUBBAND: Record<string, number> = { pipetest: 82, health: 82, sam2: 60, shell: 60, upi: 82 };
const PX: Record<string, number> = { tea3: 1.45, idli: 1.45, pipetest: 1.45, health: 1.45, sam2: 1.45, shell: 1.45, upi: 1.45 };
const name = process.argv[2] ?? "test";
const SHOTS = VIDEOS[name], VP = PX[name] ?? 1;

// Topic-bound assets: each was drawn for one topic (labels, objects) and must not leak into another video.
const TOPIC: Record<string, string> = { tea3: "tea", idli: "idli", pipetest: "retail", health: "health", sam2: "tea", shell: "tea", upi: "upi" };
const OWNER: Record<string, string> = {
  serve: "tea", sip: "tea", kettle: "tea", flask: "tea", carry: "tea", cup: "tea", glass: "tea", vada: "tea", aathu: "tea", pourMacro: "tea", cupStack: "tea",
  teaStreet: "tea", storeRoom: "tea", stallMacro: "tea", stallInside: "tea", snackStall: "tea", boardWall: "tea", deskTop: "tea", flaskStand: "tea", crate: "tea", items: "tea", pots: "tea",
  packet: "idli", grinder: "idli", idli: "idli", grind: "idli", kitchenMacro: "idli", smallUnit: "idli", idliWall: "idli", maavuBoard: "idli", soakPot: "idli", idliCooker: "idli", sackRow: "idli", kitchen: "idli",
};
// Narrated exceptions: another topic's assets are allowed only inside these time windows, where the narration itself is
// about them (UPI video: the opening is at a tea stall, "டீ கடையில ஒரு டீ குடிச்சிட்டு", 0-15 s).
const ALLOW: Record<string, [number, number, string][]> = { upi: [[0, 15.04, "tea"]] };
const allowed = (s: CineShot, owner: string) => (ALLOW[name] ?? []).some(([a, b, o]) => o === owner && s.start >= a && s.end <= b);
if (TOPIC[name]) for (const s of SHOTS) {
  const j = JSON.stringify(s), used = new Set<string>();
  for (const m of j.matchAll(/"(?:act|kind|model|name)":"(\w+)"/g)) used.add(m[1]);
  for (const m of j.matchAll(/,"(\w+)"\]/g)) used.add(m[1]);
  if (/"cup":true/.test(j)) used.add("cup");
  for (const u of used) if (OWNER[u] && OWNER[u] !== TOPIC[name] && !allowed(s, OWNER[u])) console.log(`[${s.start}-${s.end}] TOPIC LEFTOVER: ${u} belongs to the ${OWNER[u]} video`);
}
if (!SHOTS) throw new Error(`Unknown video ${name}`);
type Box = { l: number; t: number; r: number; b: number };
const hit = (a: Box, b: Box) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;

let problems = 0, graphics = 0, total = 0;
const report = new Set<string>();
const say = (s: CineShot, msg: string) => report.add(`[${s.start}-${s.end}] ${msg}`);

SHOTS.forEach((s, idx) => {
  const actors = s.actors ?? [];
  const met: Record<string, number> = {};
  let moved = false, first: ReturnType<typeof camera> | undefined;
  for (let t = s.start; t < s.end; t += 0.2) {
    const cam = camera(s.cam, t, actors, 0);
    first ??= cam;
    const next = camera(s.cam, t + 0.2, actors, 0), panning = Math.abs(next.x - cam.x) * cam.z > 3;
    if (Math.abs(cam.x - first.x) + Math.abs(cam.y - first.y) > 8 || Math.abs(cam.z - first.z) > 0.04) moved = true;
    const heads = actors.map((a) => {
      const d = depth(a.plane ?? 1, s.parallax ?? VP), h = headPos(a, t), p = place(a, t), c = toScreen(cam, d, h.x, h.y), R = 32 * p.scale * c.Z;
      return { a, p, box: { l: c.x - R, r: c.x + R, t: c.y - R, b: c.y + R } };
    });
    for (const { a, p, box } of heads) {
      if (p.moving) moved = true;
      const partly = (box.l < 0 && box.r > 0) || (box.r > 800 && box.l < 800) || (box.t < 0 && box.b > 0) || (box.b > 450 && box.t < 450);
      if (partly && !p.moving && !panning) say(s, `HEAD CROPPED ${a.who} at ${t.toFixed(1)}s`);
    }
    // Safe frame: bodies, signs and furniture are either fully in frame or fully out, once the camera has settled
    if (!panning) for (const { a, p, box } of heads) if (!p.moving && cam.z < 1.7) {
      const q = toScreen(cam, 1, p.x + 28 * p.scale, 0), w = toScreen(cam, 1, p.x + 132 * p.scale, 0);
      if ((q.x < 0 && w.x > 0) || (w.x > 800 && q.x < 800)) say(s, `BODY CROPPED ${a.who} at ${t.toFixed(1)}s`);
      void box;
    }
    if (!panning) for (const b of allSigns(s.set)) {
      const p0 = toScreen(cam, 1, b.x0, b.y0), p1 = toScreen(cam, 1, b.x1, b.y1);
      const visible = p0.x < 800 && p1.x > 0 && p0.y < 450 && p1.y > 0, full = p0.x >= 4 && p1.x <= 796 && p0.y >= 4 && p1.y <= 446;
      if (visible && !full && (Math.min(p1.y, 450) - Math.max(p0.y, 0)) > 3 && (Math.min(p1.x, 800) - Math.max(p0.x, 0)) > 3) say(s, `SIGN CROPPED at ${t.toFixed(1)}s`);
      if (visible) for (const h of heads) if (hit(h.box, { l: p0.x, r: p1.x, t: p0.y, b: p1.y })) say(s, `SIGN behind face ${h.a.who} at ${t.toFixed(1)}s`);
    }
    heads.forEach((h, i) => heads.slice(i + 1).forEach((o) => {
      const key = h.a.who + "/" + o.a.who;
      if (hit(h.box, o.box)) { met[key] = (met[key] ?? 0) + 1; if (met[key] >= 5) say(s, `FACES OVERLAP ${key} for over 1s`); }
    }));
    const el = elements(s, t, cam, VP), shown: { n: string; box: Box }[] = el.things;
    shown.forEach((m, i) => {
      for (const g of el.signs ?? []) if (hit(m.box, g.box)) say(s, `SIGN covered by ${m.n} at ${t.toFixed(1)}s`);
      if (SUBBAND[name] && m.box.b > 450 - SUBBAND[name]) say(s, `SUBTITLE BAND: ${m.n} reaches the subtitle area at ${t.toFixed(1)}s`);
      if (m.box.l < 0 || m.box.t < 0 || m.box.r > 800 || m.box.b > 450) say(s, `OFF FRAME ${m.n} at ${t.toFixed(1)}s`);
      for (const h of heads) if (hit(m.box, h.box)) say(s, `FACE ${h.a.who} covered by ${m.n} at ${t.toFixed(1)}s`);
      shown.slice(i + 1).forEach((o) => { if (hit(m.box, o.box)) say(s, `OVERLAP ${m.n} / ${o.n} at ${t.toFixed(1)}s`); });
    });
    total++; if (shown.length >= 3 || s.overlays?.length) graphics++;
  }
  if (!moved && s.end - s.start > 4) say(s, "STATIC: no camera or character travel");
  if (idx > 1 && SHOTS.slice(idx - 2, idx + 1).every((o) => (o.cam?.[0]?.z ?? 1) < 1.15 && (o.cam?.[o.cam.length - 1]?.z ?? 1) < 1.15)) say(s, "WIDE RUN: three wide shots in a row");
  const prev = SHOTS[idx - 1];
  if (prev && prev.set.name === s.set.name && (prev.cam?.[0]?.on ?? "") === (s.cam?.[0]?.on ?? "") && prev.set.time === s.set.time && Math.abs((prev.cam?.[0]?.z ?? 1) - (s.cam?.[0]?.z ?? 1)) < 0.25 && Math.abs((prev.cam?.[0]?.x ?? 400) - (s.cam?.[0]?.x ?? 400)) < 120 && s.end - s.start > 1.5) say(s, "REPEATED COMPOSITION: same set and framing as previous shot");
});
for (const line of report) { console.log(line); problems++; }
console.log(`${SHOTS.length} shots, ${problems} issues, infographic-heavy time ${Math.round((graphics / Math.max(1, total)) * 100)}%`);
