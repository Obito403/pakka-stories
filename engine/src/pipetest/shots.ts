import type { CineShot } from "../cine/CineVideo";
import type { CamKey, CineActor } from "../cine/timeline";
import type { Set3 } from "../cine/sets3";
import cams from "./cams.json";

// Pipeline test (41 s, "buy one get one free" VO): the VO + SRT -> 1080p workflow end to end.
// Every number on screen is spoken in the narration (MRP 100, cost 40, 80, 100, profit 20, four extra items).
type X = Partial<CineShot>;
const P = (t0: number, t1: number, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): CamKey[] => [{ at: t0, x: x0, y: y0, z: z0 }, { at: t1, x: x1, y: y1, z: z1 }];
const F = (t0: number, t1: number, on: string, z0: number, z1: number, dy = 90, dx0 = 0, dx1 = 0): CamKey[] => [{ at: t0, on, z: z0, dy, dx: dx0 }, { at: t1, on, z: z1, dy, dx: dx1 }];
const S = (start: number, end: number, set: Set3, cam: CamKey[], x: X = {}): CineShot => ({ start, end, set, cam, ...x });
const a = (who: string, x: number, floor: number, scale: number, o: Partial<CineActor> = {}): CineActor => ({ who, x, floor, scale, ...o });
const shop = (o: Partial<Set3> = {}): Set3 => ({ name: "kirana", ...o });
const desk: Set3 = { name: "notebookDesk" };
const st = (o: Partial<Set3> = {}): Set3 => ({ name: "colonyStreet", ...o });
const tag = (at: number, until: number, x: number, y: number, text: string, color?: string) => ({ kind: "label" as const, at, until, x, y, text, color, s: 0.85 });
const kannan = (o: Partial<CineActor> = {}) => a("kannan", 300, 365, 1.05, o);
const meena = (x: number, o: Partial<CineActor> = {}) => a("meena", x, 432, 1.25, o);
const whip = { kind: "whip" as const, dur: 0.45 }, dis = { kind: "dissolve" as const, dur: 0.6 };

export const PIPE_RAW: CineShot[] = [
  // HOOK: "buy one, get one free... won't the shop lose?"
  S(0, 4.4, shop(), P(0, 4.4, 400, 225, 1.05, 380, 235, 1.2), { actors: [kannan({ act: "point", mood: "happy" }), meena(-120, { moves: [{ at: 0.3, dur: 2.2, x: 520 }], facing: -1, mood: "think", moods: [[2.8, "shock"]], acts: [[2.9, "shrug"]] })], fx: [tag(1.9, 4.4, 130, 150, "1 + 1 FREE", "#D6AE62"), { kind: "question", at: 3, x: 700, y: 95, s: 0.8 }] }),
  S(4.4, 7.2, shop(), F(4.4, 7.2, "kannan", 1.6, 1.95, 70, 30, 50), { actors: [kannan({ speak: [[4.5, 6.4]], act: "talkHand", acts: [[5.7, "point"]], mood: "laugh" })], out: whip }),
  // FIRST: the arithmetic
  S(7.2, 11.5, desk, P(7.2, 11.5, 400, 230, 1.1, 400, 225, 1.25), { gfx: [{ kind: "ledger", at: 7.3, x: 220, y: 50, w: 360, title: "முதல் கணக்கு", rows: [{ at: 8.7, label: "MRP", amount: "₹100" }, { at: 10.0, label: "கடைக்கு வர்ற விலை", amount: "₹40", color: "#2E8B57" }] }] }),
  S(11.5, 17.2, shop(), P(11.5, 17.2, 400, 225, 1.05, 420, 230, 1.15), { actors: [kannan({ x: 200, act: "calc", acts: [[14.9, "cheer"]], mood: "think", moods: [[14.9, "laugh"]] })], gfx: [{ kind: "ledger", at: 11.5, x: 400, y: 108, w: 380, title: "1 + 1 ஆஃபர்", rows: [{ at: 11.7, label: "2 × ₹40 செலவு", amount: "₹80" }, { at: 13.5, label: "நீங்க தர்றது", amount: "₹100", color: "#2E8B57" }], total: { at: 14.9, label: "கடை லாபம்", amount: "₹20", color: "#2E8B57" } }], out: dis }),
  // SECOND: the company pays to launch a new product
  S(17.2, 21.6, shop(), F(17.2, 21.6, "kannan", 1.5, 1.8, 80, 60, 80), { actors: [kannan({ act: "lift", acts: [[19.4, "talkHand"]], mood: "happy", speak: [[19.5, 21.4]] })], fx: [tag(17.6, 21.6, 650, 200, "புது பொருள்", "#D6AE62"), tag(19.6, 21.6, 650, 255, "செலவு: கம்பெனி")], out: whip }),
  // THIRD: near-expiry stock moves instead of rotting in the godown
  S(21.6, 28.8, shop({ time: "dusk" }), P(21.6, 28.8, 330, 235, 1.1, 400, 230, 1.3), { actors: [kannan({ act: "inspect", acts: [[24.6, "lift"], [26.4, "point"]], mood: "think", moods: [[26.4, "happy"]] })], fx: [{ kind: "calendar", at: 22, x: 700, y: 130, s: 0.85 }, tag(22.6, 26.2, 650, 215, "எக்ஸ்பயரி நெருங்குது", "#FFD166"), tag(26.4, 28.8, 650, 215, "ஆஃபர்ல விற்பனை", "#D6AE62")], out: dis }),
  // MOST IMPORTANT: the extra items you buy
  S(28.8, 30.3, shop(), F(28.8, 30.3, "kannan", 1.9, 2.3, 70, 20, 30), { actors: [kannan({ act: "point", mood: "proud", lookAt: [[28.9, "cam"]] })], out: whip }),
  S(30.3, 36.9, shop(), P(30.3, 36.9, 380, 230, 1.1, 420, 235, 1.3), { actors: [kannan({ act: "givePacket", acts: [[33.4, "givePacket"], [35.2, "take"]], mood: "happy" }), meena(520, { facing: -1, act: "take", acts: [[33.6, "take"], [34.9, "give"]], mood: "happy", lookAt: [[30.4, "kannan"]] })], gfx: [{ kind: "packStack", at: 32.6, x: 150, y: 260, n: 4, per: 0.4, label: "+4" }], fx: [tag(35.1, 36.9, 150, 130, "நிஜ லாபம்", "#D6AE62")] }),
  // NEXT ACTION: think before buying
  S(36.9, 41.04, st({ time: "dusk" }), F(36.9, 41.04, "meena", 1.4, 1.75, 92, 40, 10), { actors: [meena(330, { act: "chin", acts: [[39.4, "nod"]], mood: "think", moods: [[39.6, "happy"]] })], fx: [tag(38.6, 41.04, 560, 120, "தேவையா?", "#D6AE62")] }),
];

export const PIPE_SHOTS: CineShot[] = PIPE_RAW.map((s, i) => ({ ...s, cam: (cams as Record<string, CamKey[]>)[i] ?? s.cam }));
