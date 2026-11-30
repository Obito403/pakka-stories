// Pure timeline maths for the cinematic engine: actor placement, poses and camera. No React here, so tools can import it.
import type { Act, Mood, Pose } from "../characters/Character";

export type Move = { at: number; dur: number; x: number; floor?: number; scale?: number; run?: boolean }; // run: longer stride, forward lean
export type CineActor = {
  who: string; x: number; floor?: number; scale?: number;
  plane?: number;                       // depth layer: 1 = action plane, below 1 = further away
  facing?: 1 | -1; seated?: boolean;
  moves?: Move[];                       // walk: x, and optionally floor/scale to walk towards or away from camera
  sit?: [number, 0 | 1][];              // sit down (1) or stand up (0) at time
  mood?: Mood; moods?: [number, Mood | undefined][];
  act?: Act; acts?: [number, Act | undefined][];
  speak?: [number, number][];           // lip-sync during these seconds
  lookAt?: [number, string][];          // turn head and eyes to another actor, or "cam"
  phone?: Pose["phone"]; cash?: boolean; cup?: boolean;
  ride?: "cycle";
  seatLean?: number;                    // when seated, scale the sideways body lean (front view): 0.2 keeps a seated body upright (opt-in)
  floorSit?: [number, 0 | 1][];         // sit down on the floor (1) or get up from it (0) at time; eases over 1.2 s (opt-in)                       // rides a bicycle: pedals turn with distance travelled (opt-in)
};
export type CamKey = { at: number; x?: number; y?: number; z?: number; rot?: number; on?: string; dx?: number; dy?: number };
export type Cam = { x: number; y: number; z: number; rot: number };
export type VoiceData = { mouth: number[]; visemes?: number[] };

const clamp01 = (k: number) => Math.max(0, Math.min(1, k));
const smooth = (k: number) => { const c = clamp01(k); return c * c * (3 - 2 * c); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const rnd = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const at = <T,>(list: [number, T][] | undefined, t: number, base: T): T => { let v = base; for (const [s, x] of list ?? []) if (t >= s) v = x; return v; };

export const place = (a: CineActor, t: number) => {
  let x = a.x, floor = a.floor ?? 420, scale = a.scale ?? 1.3, dist = 0, dir = 0, moving = false, run = false;
  for (const m of a.moves ?? []) {
    if (t <= m.at) break;
    const k = smooth((t - m.at) / m.dur);
    const nx = lerp(x, m.x, k), nf = lerp(floor, m.floor ?? floor, k), ns = lerp(scale, m.scale ?? scale, k);
    dist += Math.abs(nx - x) + Math.abs(nf - floor) * 2;
    if (t < m.at + m.dur) { moving = true; dir = Math.sign(m.x - x); run = !!m.run; }
    x = nx; floor = nf; scale = ns;
  }
  return { x, floor, scale, y: floor - 276 * scale, moving, dir, dist, run };
};
export const sitAt = (a: CineActor, t: number) => {
  let v = a.seated ? 1 : 0;
  for (const [s, to] of a.sit ?? []) if (t >= s) v = lerp(v, to, smooth((t - s) / 0.5));
  return v;
};
export const floorSitAt = (a: CineActor, t: number) => { let v = 0, last = -99, from = 0; for (const [s0, x] of a.floorSit ?? []) if (t >= s0) { from = v; v = x; last = s0; } return from + (v - from) * smooth((t - last) / 1.2); };
export const headPos = (a: CineActor, t: number) => {
  const p = place(a, t);
  if (a.floorSit) { const fs = floorSitAt(a, t), sit = Math.max(sitAt(a, t), Math.min(1, fs * 2)); return { x: p.x + 80 * p.scale, y: p.y + (66 + 44 * sit + (fs > 0.5 ? (fs - 0.5) * 100 : 0)) * p.scale }; }
  return { x: p.x + 80 * p.scale, y: p.y + (66 + 44 * sitAt(a, t)) * p.scale };
};

const FRAME = 1 / 30;
// Whole-body language for each action: how far the torso leans and the knees bend. Applied on top of mood and sitting.
const BODY: Partial<Record<Act, { lean?: number; sit?: number }>> = {
  grind: { lean: 18, sit: 0.2 }, pack: { lean: 8 }, kolam: { lean: 30, sit: 0.55 }, cover: { lean: 22, sit: 0.25 }, showBook: { lean: 4 }, givePacket: { lean: 10 }, givePaper: { lean: 10 },
  aathu: { lean: -3, sit: 0.12 }, lift: { lean: 34, sit: 0.42 }, inspect: { lean: 26, sit: 0.5 }, sweep: { lean: 15, sit: 0.14 }, fry: { lean: 9, sit: 0.06 },
  namaste: { lean: 13 }, slump: { lean: 15, sit: 0.14 }, stretch: { lean: -7 }, handshake: { lean: 6 }, pat: { lean: 5 }, carry: { lean: -5, sit: 0.08 },
  wallPush: { lean: 24 }, curl: { lean: -2 }, grip: { lean: 3 }, kneePush: { lean: 8, sit: 0.3 }, type: { lean: 8 }, tumbler: { lean: 6 }, slip: { lean: -16 }, rail: { lean: 4 }, ride: { lean: 10 }, liftBag: { lean: 10, sit: 0.35 },
  wipe: { lean: 12, sit: 0.05 }, serve: { lean: 9 }, give: { lean: 10 }, take: { lean: 9 }, write: { lean: 5 }, stir: { lean: 7 }, chin: { lean: 4 }, point: { lean: 6 },
  cheer: { lean: -6 }, shrug: { lean: -3 }, facepalm: { lean: 7, sit: 0.06 }, count: { lean: 6 }, handsOnHead: { lean: -4 }, sip: { lean: -6 }, calc: { lean: 6 }, pour: { lean: 8 },
};
const WALK_ACTS: Act[] = ["carry", "kettle", "flask"]; // these keep going while the character walks
const walkable = (a: Act | undefined) => (a && WALK_ACTS.includes(a) ? a : undefined);
const blinkAt = (t: number, seed: number) => {
  const B = 3.2, i = Math.floor(t / B);
  for (const j of [i - 1, i]) {
    const s = j * B + rnd(j + seed) * (B - 0.5);
    for (const off of rnd(j * 3 + seed) > 0.72 ? [0, 0.27] : [0]) {
      const d = t - (s + off);
      if (d >= 0 && d < 0.17) return 1 - Math.abs(d - 0.085) / 0.085;
    }
  }
  return 0;
};

export const pose = (a: CineActor, t: number, frame: number, all: CineActor[], v: VoiceData): { pose: Pose; x: number; y: number; scale: number; floor: number } => {
  const seed = hash(a.who) % 997;
  const p = place(a, t), sit = sitAt(a, t);
  const speaking = a.speak?.some(([s, e]) => t >= s && t < e) ?? false;

  // Current action; talking characters gesture on their own unless told otherwise
  const actAt = (u: number): Act | undefined => {
    const set = at(a.acts, u, a.act);
    if (set) return set;
    const talkingNow = a.speak?.some(([s, e]) => u >= s && u < e);
    return talkingNow && sitAt(a, u) < 0.5 && !place(a, u).moving && !a.phone && !a.cup && !a.cash && rnd(Math.floor(u / 1.7) + seed) > 0.45 ? "talkHand" : undefined;
  };
  const act = p.moving ? walkable(actAt(t)) : actAt(t);
  const wasAct = (u: number) => (place(a, u).moving ? walkable(actAt(u)) : actAt(u));
  let n = 0; while (n < 9 && wasAct(t - (n + 1) * FRAME) === act) n++;
  const blend = n < 9 ? { from: wasAct(t - (n + 1) * FRAME), k: smooth((n + 1) / 9) } : undefined;

  const bodyK = blend?.k ?? 1, bA = (act && BODY[act]) || {}, bF = (blend?.from && BODY[blend.from]) || {};
  const seatedNow = sit > 0.5;
  const bodyLean = (bA.lean ?? 0) * bodyK + (bF.lean ?? 0) * (1 - bodyK);
  const bodySit = seatedNow ? 0 : (bA.sit ?? 0) * bodyK + (bF.sit ?? 0) * (1 - bodyK);
  const rhythm = act === "aathu" ? Math.sin(frame * 0.2) : act === "sweep" ? Math.sin(frame * 0.5) * 0.7 : 0;

  const mood = at(a.moods, t, a.mood);
  let since = 99; for (let i = 1; i <= 12; i++) if (at(a.moods, t - i * FRAME, a.mood) !== mood) { since = i * FRAME; break; }
  const react = since < 0.4 ? Math.sin((since / 0.4) * Math.PI) : 0;

  const focus = at<string | undefined>(a.lookAt, t, undefined);
  const other = focus && focus !== "cam" ? all.find((o) => o.who === focus) : undefined;
  let turn = 0, facing = a.facing ?? 1;
  if (other) {
    const d = headPos(other, t).x - headPos(a, t).x;
    if (a.facing === undefined) facing = d >= 0 ? 1 : -1;
    turn = Math.max(-1, Math.min(1, (d * facing) / 240));
  }
  if (p.moving && p.dir) { facing = p.dir > 0 ? 1 : -1; turn = 0.5; }

  // Small eye movements: holds, then darts, like real eyes
  const S = 1.5, i = Math.floor((t + rnd(seed) * S) / S);
  const baseLook = other ? 1.6 * Math.sign(turn || 1) : p.moving ? 1.4 : 0;
  const talk = speaking ? v.mouth[frame] ?? 0 : 0;

  return {
    x: p.x, y: p.y + (p.moving || sit > 0 ? 0 : Math.sin((frame + seed) / 22) * 1.1), scale: p.scale, floor: p.floor,
    pose: {
      natural: true, f: frame + seed, facing, mood, act, blend, sit: Math.max(sit, bodySit + Math.abs(rhythm) * 0.06),
      walk: p.moving ? (p.dist / ((p.run ? 190 : 134) * p.scale)) * Math.PI * 2 : undefined, stride: p.moving && p.run ? 1.7 : undefined,
      talk, shape: talk > 0.05 ? v.visemes?.[frame] || 3 : undefined,
      blink: Math.max(blinkAt(t, seed), react > 0.5 ? 1 : 0),
      look: baseLook + (rnd(i + seed) - 0.5) * (focus ? 0.8 : 2.2),
      gazeY: (rnd(i * 7 + seed) - 0.5) * 1.2,
      turn: mood === "shock" ? 0 : turn,
      eyeWide: mood === "shock" ? 1.4 : 0,
      lean: ((p.moving ? (p.run ? 11 : 3) : Math.sin(t * 0.7 + seed) * 0.9) + (mood === "sad" ? 2.5 : mood === "proud" ? -2 : 0) + bodyLean + rhythm * 3) * (a.seatLean !== undefined && sit > 0.5 ? a.seatLean : 1),
      headTilt: speaking ? Math.sin(t * 2.1 + seed) * 2.4 : Math.sin(t * 0.5 + seed) * 0.8,
      headDy: (speaking ? talk * 1.4 : 0) - react * 3 + (mood === "sad" ? 2 : 0),
      phone: a.phone, cash: a.cash, cup: a.cup,
      ...(a.floorSit ? { floorSit: floorSitAt(a, t) } : {}),
      ...(a.ride ? { walk: undefined, stride: undefined, pedal: (p.dist / (70 * p.scale)) * Math.PI * 2 + t * (p.moving ? 0 : 0), sit: 0.3, act: act ?? "ride", lean: 9 } : {}),
    },
  };
};

// Camera: keyframes in world space. `on` follows an actor's head, gently, so tracking never feels robotic.
const resolve = (k: CamKey, t: number, actors: CineActor[]) => {
  let x = k.x, y = k.y;
  if (k.on) {
    const a = actors.find((o) => o.who === k.on);
    if (a) {
      let sx = 0, sy = 0; const N = 7;
      for (let i = 0; i < N; i++) { const h = headPos(a, t + (i - 3) * 0.12); sx += h.x; sy += h.y; }
      x = sx / N + (k.dx ?? 0); y = sy / N + (k.dy ?? 0);
    }
  }
  return { x: x ?? 400, y: y ?? 225, z: k.z ?? 1, rot: k.rot ?? 0 };
};
export const WORLD = { l: -300, r: 1100, t: -130, b: 560 };
export const camera = (keys: CamKey[] | undefined, t: number, actors: CineActor[], handheld = 0): Cam => {
  let c: Cam = { x: 400, y: 225, z: 1, rot: 0 };
  if (keys?.length) {
    let i = 0; while (i < keys.length - 1 && t >= keys[i + 1].at) i++;
    const a = resolve(keys[i], t, actors);
    if (i === keys.length - 1 || t < keys[i].at) c = a;
    else {
      const b = resolve(keys[i + 1], t, actors);
      const u = (t - keys[i].at) / (keys[i + 1].at - keys[i].at);
      const k = u * u * u * (u * (6 * u - 15) + 10);
      c = { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: lerp(a.z, b.z, k), rot: lerp(a.rot, b.rot, k) };
    }
  }
  if (handheld) {
    c.x += (Math.sin(t * 1.3) + Math.sin(t * 2.9 + 1) * 0.5) * handheld / c.z;
    c.y += (Math.sin(t * 1.7 + 2) + Math.sin(t * 3.3) * 0.5) * handheld * 0.7 / c.z;
  }
  const hw = 400 / c.z, hh = 225 / c.z;
  c.x = Math.max(WORLD.l + hw, Math.min(WORLD.r - hw, c.x));
  c.y = Math.max(WORLD.t + hh, Math.min(WORLD.b - hh, c.y));
  return c;
};
// Exaggerates separation between depth layers; the action plane (d = 1) never moves.
export const depth = (d: number, px = 1) => (d === 1 ? 1 : Math.max(0.02, 1 + (d - 1) * px));
export const layerTransform = (c: Cam, d: number) =>
  `translate(400 225) scale(${1 + (c.z - 1) * d}) translate(${-(400 + (c.x - 400) * d)} ${-(225 + (c.y - 225) * d)})`;
export const toScreen = (c: Cam, d: number, x: number, y: number) => {
  const Z = 1 + (c.z - 1) * d;
  return { x: 400 + (x - (400 + (c.x - 400) * d)) * Z, y: 225 + (y - (225 + (c.y - 225) * d)) * Z, Z };
};
