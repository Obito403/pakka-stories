import type { CineShot } from "../cine/CineVideo";
import type { CamKey, CineActor } from "../cine/timeline";
import type { Set7 } from "../cine/sets7";
import type { Gfx3, Icon } from "../cine/gfx3";
import { autoPlaceLabels } from "../cine/autoplace";
import cams from "./cams.json";

// UPI: "What really happens if UPI stops across India for just 24 hours?" (1:39, 39 cues, owner's script timed to the
// owner's voice-over). Cast: Vijay (office-goer, our viewer), the tea-stall owner, a neighbour, people at the petrol bunk,
// a kirana shopkeeper and a customer, an ATM queue. The only number on screen is narrated: 24 hours, 2 hours, ₹100.
// No figures for transaction counts or cash are invented ("கோடிக்கணக்கான" stays words, never a number).
// Tea items (stall, glass) appear only in the opening, where the narration itself is at a tea shop.
//
// BEAT MAP (time · narration anchor · viewer feeling · visual · camera · graphics · transition · sound)
//   0-5.2      HOOK: 8 a.m. rush, tea at the stall          relatable    street wide → run → stall   wall clock      cut, whip   street bed, clock tick
//   5.2-13.7   QR scan fails, retry, "same error"           frustration  QR close-ups, Vijay close  QR fail ✗ ×2    whip         error buzz ×2
//   13.7-20.1  neighbour + petrol bunk have the same issue  unease       two-shot, petrol bunk wide cross marks     cut          murmurs
//   20.1-26.3  QUESTION: UPI off for 24 h across India?     curiosity    studio 24 count-up, office frozen        dissolve     riser
//   26.3-37.9  life stalls in 2 hours; no cash in pockets;   recognition  auto stand clock, three people shrug, studio chips   whip
//              bus, auto, grocery, vegetables all run on one scan
//   37.9-51.5  small traders first: ready buyer, ready seller, no way to pay; crores of small sales stop  kirana, city map ✗   fade
//   51.5-68    ATM: hope → queue → no cash → shut                                  pattern interrupt: new set              tension build
//   68-73.3    online shopping, food delivery, cab booking freeze                   studio chips (red)
//   73.3-84.6  REFLECTION: free convenience became the backbone; one day shows how fragile           home, studio chips, frozen street at dusk
//   84.6-97.8  TAKEAWAY: keep some emergency cash; tech is fast but a small backup matters; when did you last pay cash?
//   97.8-99.2  ENDING: comment below (connects back to Vijay from the opening)
type X = Partial<CineShot>;
const P = (t0: number, t1: number, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): CamKey[] => [{ at: t0, x: x0, y: y0, z: z0 }, { at: t1, x: x1, y: y1, z: z1 }];
const F = (t0: number, t1: number, on: string, z0: number, z1: number, dy = 90, dx0 = 0, dx1 = 0): CamKey[] => [{ at: t0, on, z: z0, dy, dx: dx0 }, { at: t1, on, z: z1, dy, dx: dx1 }];
const S = (start: number, end: number, set: Set7, cam: CamKey[], x: X = {}): CineShot => ({ start, end, set, cam, ...x } as CineShot);
const a = (who: string, x: number, floor: number, scale: number, o: Partial<CineActor> = {}): CineActor => ({ who, x, floor, scale, ...o });
const tag = (at: number, until: number, x: number, y: number, text: string, color?: string) => ({ kind: "label" as const, at, until, x, y, text, color, s: 0.85, pill: true });
const fx = (kind: "cross" | "question" | "comment" | "check", at: number, x: number, y: number, s = 0.7) => ({ kind, at, x, y, s });
const dis = (dur = 0.6) => ({ kind: "dissolve" as const, dur }), whip = { kind: "whip" as const, dur: 0.45 }, fade = { kind: "fade" as const, dur: 0.6 };
const G = (g: Gfx3) => g;
const chips = (at: number, x: number, y: number, items: [number, string, Icon, boolean?][], cols = 2, w = 220): Gfx3 => ({ kind: "chips", at, x, y, cols, w, items: items.map(([t, text, icon, bad]) => ({ at: t, text, icon, bad })) });

const tea: Set7 = { name: "teaStreet", sign: "முருகன் டீ ஸ்டால்" } as Set7;
const office: Set7 = { name: "office" } as Set7, autos: Set7 = { name: "autoStand" } as Set7, studio: Set7 = { name: "studio" } as Set7, map: Set7 = { name: "cityMap" } as Set7;
const street = (time?: "day" | "dusk"): Set7 => ({ name: "colonyStreet", time } as Set7);
const shop: Set7 = { name: "kirana", sign: "செல்வி மளிகை" } as Set7, bunk: Set7 = { name: "petrolBunk" };
const hall = (time?: "day" | "dusk"): Set7 => ({ name: "homeHall", time } as Set7);
const atm = (state: "ok" | "empty" | "shut"): Set7 => ({ name: "atmBooth", atm: state });

const vij = (x = 300, o: Partial<CineActor> = {}) => a("vijay", x, 432, 1.25, o);
const owner = (o: Partial<CineActor> = {}) => a("owner", 470, 365, 1.05, { facing: -1, ...o });
const keeper = (o: Partial<CineActor> = {}) => a("keeper", 330, 365, 1.05, o);
const cust = (x = 520, o: Partial<CineActor> = {}) => a("cust", x, 432, 1.25, { facing: -1, ...o });
const q = (who: string, x: number, o: Partial<CineActor> = {}) => a(who, x, 400, 1.0, { plane: 0.95, facing: -1, ...o });

export const UPI_RAW: CineShot[] = [
  // ── HOOK: 8 a.m., the usual tea and scan ──────────────────────────────────────────────────────────────
  S(0, 1.5, tea, P(0, 1.5, 380, 230, 1.0, 400, 228, 1.08), { actors: [owner({ act: "aathu", mood: "happy" }), vij(-150, { moves: [{ at: 0.1, dur: 1.4, x: 120, run: true }], mood: "think" })], gfx: [{ kind: "wallClock", at: 0.15, x: 690, y: 120, s: 0.55, from: 7.9, to: 8, dur: 0.8 } as never] }),
  S(1.5, 3.1, tea, F(1.5, 3.1, "vijay", 1.6, 1.7, 90, 40, 60), { actors: [vij(60, { moves: [{ at: 1.5, dur: 1.5, x: 250, run: true }], mood: "think" })], out: whip }),
  S(3.1, 5.18, tea, P(3.1, 5.18, 400, 240, 1.25, 410, 238, 1.35), { actors: [owner({ act: "aathu", mood: "happy" }), vij(250, { act: "sip", cup: true, mood: "happy" })] }),
  // ── the scan fails, again ─────────────────────────────────────────────────────────────────────────────
  S(5.18, 9.11, tea, P(5.18, 9.11, 400, 225, 1.0, 400, 225, 1.06), { gfx: [{ kind: "qr", at: 5.2, x: 280, y: 178, s: 0.85, scanAt: 5.6, fail: true } as never], fx: [tag(7.7, 9.11, 640, 120, "Payment போகல!", "#FF6B5E")] }),
  S(9.11, 12.35, tea, F(9.11, 12.35, "vijay", 1.7, 1.95, 85, 30, 40), { actors: [vij(250, { phone: "look", mood: "confused", moods: [[11.2, "think"]], acts: [[10.4, "shake"], [11.4, undefined]] })], fx: [tag(9.5, 12.35, 620, 110, "Network issue?", "#FFD166")] }),
  S(12.35, 13.69, tea, P(12.35, 13.69, 400, 225, 1.05, 400, 225, 1.1), { gfx: [{ kind: "qr", at: 12.35, x: 280, y: 178, s: 0.85, scanAt: 12.35, fail: true } as never], fx: [tag(12.9, 13.69, 640, 120, "அதே error", "#FF6B5E")], out: whip }),
  // ── everyone has the same problem ─────────────────────────────────────────────────────────────────────
  S(13.69, 15.04, tea, P(13.69, 15.04, 380, 240, 1.15, 400, 238, 1.22), { actors: [vij(180, { phone: "look", mood: "confused", lookAt: [[13.7, "nb"]] }), a("nb", 470, 432, 1.25, { facing: -1, phone: "look", mood: "angry", acts: [[14.1, "shrug"]] })] }),
  S(15.04, 18.63, bunk, P(15.04, 18.63, 360, 235, 1.05, 440, 232, 1.15), { actors: [a("pb1", 60, 432, 1.25, { phone: "look", mood: "confused" }), a("att", 300, 432, 1.25, { facing: -1, act: "shrug", acts: [[16.8, "stop"]], mood: "sad" }), a("pb2", 500, 432, 1.25, { facing: -1, phone: "look", mood: "angry", moods: [[17, "confused"]] })], fx: [tag(15.8, 18.63, 400, 300, "இங்கேயும் அதே error", "#FF6B5E")] }),
  S(18.63, 20.1, street(), F(18.63, 20.1, "vijay", 1.8, 2.0, 80, 20, 30), { actors: [vij(300, { act: "chin", mood: "think", lookAt: [[18.7, "cam"]] })], out: dis() }),
  // ── the question ──────────────────────────────────────────────────────────────────────────────────────
  S(20.1, 24.68, studio, P(20.1, 24.68, 400, 220, 1.0, 400, 222, 1.06), { gfx: [G({ kind: "chips", at: 20.2, x: 255, y: 52, cols: 1, w: 290, items: [{ at: 20.3, text: "இந்தியா முழுக்க UPI", icon: "qr", bad: true }] }), G({ kind: "bigNum", at: 22.0, x: 400, y: 230, to: 24, suffix: " மணி நேரம்", label: "வேலை செய்யலைன்னா?", dur: 1.0 })] }),
  S(24.68, 26.28, office, P(24.68, 26.28, 400, 230, 1.0, 400, 232, 1.08), { actors: [a("nb", 150, 432, 1.25, { phone: "look", mood: "confused" }), a("pb2", 560, 432, 1.25, { facing: -1, act: "shrug", mood: "confused" })], fx: [fx("question", 24.9, 420, 250, 0.8)], out: dis() }),
  // ── daily life stalls ─────────────────────────────────────────────────────────────────────────────────
  S(26.28, 30.25, autos, P(26.28, 30.25, 340, 235, 1.05, 420, 232, 1.15), { actors: [a("q1", 160, 432, 1.25, { phone: "look", mood: "sad" }), a("q3", 560, 432, 1.25, { facing: -1, act: "handsOnHead", mood: "shock" })], gfx: [{ kind: "wallClock", at: 26.4, x: 420, y: 250, s: 0.5, from: 8, to: 10, dur: 2.6 } as never], mood: "cool" }),
  S(30.25, 34.32, street(), P(30.25, 34.32, 380, 240, 1.05, 420, 236, 1.12), { actors: [vij(60, { act: "shrug", mood: "confused" }), a("cust", 300, 432, 1.25, { act: "shrug", acts: [[31.6, "shrug"]], mood: "sad" }), a("nb", 540, 432, 1.25, { facing: -1, acts: [[31.2, "shrug"]], mood: "confused" })], fx: [tag(31.6, 34.32, 400, 108, "பாக்கெட்ல ₹100 கூட இல்ல", "#FFD166")] }),
  S(34.32, 37.88, studio, P(34.32, 37.88, 400, 225, 1.0, 400, 225, 1.05), { gfx: [chips(34.32, 160, 60, [[34.4, "Bus டிக்கெட்", "bus"], [35.0, "ஆட்டோ", "auto"], [35.5, "மளிகைக் கடை", "cart"], [35.9, "காய்கறி கடை", "veg"]], 2, 230), chips(36.4, 275, 210, [[36.5, "எல்லாமே ஒரு scan", "qr"]], 1, 250)], out: whip }),
  // ── small traders are hit first ───────────────────────────────────────────────────────────────────────
  S(37.88, 40.06, shop, P(37.88, 40.06, 400, 230, 1.15, 400, 232, 1.25), { actors: [keeper({ act: "slump", mood: "sad" })], fx: [tag(38.4, 40.06, 640, 200, "சின்ன வியாபாரிகள்", "#FFD166")] }),
  S(40.06, 44.25, shop, P(40.06, 44.25, 400, 235, 1.1, 420, 232, 1.18), { actors: [keeper({ acts: [[41.8, "givePacket"], [43.4, "shrug"]], mood: "happy", moods: [[43.4, "sad"]], lookAt: [[40.1, "cust"]] }), cust(560, { act: "take", acts: [[41.0, undefined], [43.4, "shrug"]], mood: "happy", moods: [[43.4, "confused"]], lookAt: [[40.1, "keeper"]] })], fx: [tag(40.3, 41.76, 160, 130, "வாங்க ரெடி", "#4CAF7A"), tag(41.9, 44.25, 160, 130, "விக்க ரெடி", "#4CAF7A")] }),
  S(44.25, 46.22, shop, F(44.25, 46.22, "cust", 1.7, 1.9, 85, -40, -30), { actors: [cust(500, { phone: "look", mood: "confused", moods: [[45.2, "sad"]] })], fx: [fx("cross", 45.0, 300, 140, 0.8)], out: fade }),
  S(46.22, 51.54, map, P(46.22, 51.54, 400, 225, 1.0, 400, 225, 1.1), { fx: [...[[120, 120], [300, 90], [520, 150], [680, 100], [210, 260], [430, 300], [620, 270], [90, 320]].map(([x, y], i) => fx("cross", 46.6 + i * 0.45, x, y, 0.55)), tag(49.6, 51.54, 400, 200, "சின்ன transactions நின்னுடும்", "#FF6B5E")], mood: "cool", out: dis() }),
  // ── ATM: hope, queue, no cash ─────────────────────────────────────────────────────────────────────────
  S(51.54, 54.77, atm("ok"), P(51.54, 54.77, 330, 235, 1.0, 400, 232, 1.1), { actors: [vij(-120, { moves: [{ at: 51.6, dur: 2.6, x: 150 }], mood: "happy" })] }),
  S(54.77, 57.02, atm("ok"), F(54.77, 57.02, "vijay", 1.6, 1.95, 85, 30, 40), { actors: [vij(150, { mood: "think", moods: [[55.8, "shock"]], lookAt: [[55.6, "cam"]] })], mood: "tense", out: whip }),
  S(57.02, 60.86, atm("ok"), P(57.02, 60.86, 540, 235, 1.0, 480, 232, 1.06), { actors: [a("q1", 420, 432, 1.15, { facing: -1, act: "chin" }), a("q2", 500, 432, 1.15, { facing: -1, phone: "look" }), a("q3", 580, 432, 1.15, { facing: -1, mood: "angry" }), vij(860, { facing: -1, moves: [{ at: 57.2, dur: 2.2, x: 670 }], mood: "shock" })] }),
  S(60.86, 63.49, atm("empty"), F(60.86, 63.49, "q1", 1.45, 1.6, 70, -110, -90), { actors: [a("q1", 450, 432, 1.25, { facing: -1, act: "handsOnHead", mood: "shock" })] }),
  S(63.49, 68.02, atm("shut"), P(63.49, 68.02, 440, 240, 1.15, 450, 238, 1.22), { actors: [q("q2", 120, { facing: 1, act: "facepalm", mood: "sad" }), q("q3", 300, { act: "shrug", mood: "angry" }), vij(470, { facing: -1, act: "facepalm", acts: [[66, "shrug"]], mood: "sad" })], fx: [tag(64.6, 68.02, 150, 260, "ஒரே நாள்ல எல்லாருக்குமா?", "#FFD166")], out: dis() }),
  // ── apps freeze ───────────────────────────────────────────────────────────────────────────────────────
  S(68.02, 73.28, studio, P(68.02, 73.28, 400, 220, 1.0, 400, 222, 1.06), { gfx: [chips(68.1, 180, 50, [[68.6, "Online shopping", "cart", true], [69.4, "Food delivery", "delivery", true], [70.4, "Cab booking", "car", true]], 1, 440), chips(71.4, 230, 270, [[71.5, "பெரிய அளவுல முடங்கிடும்", "wifi", true]], 1, 340)] }),
  // ── reflection ────────────────────────────────────────────────────────────────────────────────────────
  S(73.28, 75.12, hall("dusk"), F(73.28, 75.12, "vijay", 1.5, 1.7, 85, 30, 40), { actors: [vij(300, { seated: true, act: "chin", mood: "think" })] }),
  S(75.12, 80.22, studio, P(75.12, 80.22, 400, 220, 1.0, 400, 222, 1.05), { gfx: [chips(75.2, 180, 90, [[75.3, "Convenience-க்காக free tech", "qr"], [77.6, "பொருளாதாரத்தோட முதுகெலும்பு", "backbone"]], 1, 440)], out: dis() }),
  S(80.22, 84.65, street("dusk"), P(80.22, 84.65, 380, 235, 1.0, 420, 232, 1.12), { actors: [a("q4", 120, 432, 1.25, { phone: "look", mood: "sad" }), a("pb1", 330, 400, 1.05, { plane: 0.95, act: "handsOnHead", mood: "shock" }), a("q2", 560, 432, 1.25, { facing: -1, act: "shrug", mood: "confused" })], fx: [tag(82.0, 84.65, 400, 110, "எவ்வளவு fragile!", "#FF6B5E")], mood: "tense", out: fade }),
  // ── takeaway ──────────────────────────────────────────────────────────────────────────────────────────
  S(84.65, 90.24, hall(), F(84.65, 90.24, "vijay", 1.45, 1.65, 85, -30, -20), { actors: [vij(250, { cash: true, act: "count", acts: [[88.6, "nod"]], mood: "think", moods: [[88.0, "happy"]] })], fx: [tag(87.2, 90.24, 600, 130, "Emergency cash", "#4CAF7A")] }),
  S(90.24, 94.97, street(), P(90.24, 94.97, 330, 240, 1.05, 420, 238, 1.12), { actors: [vij(40, { moves: [{ at: 90.3, dur: 4.4, x: 300 }], phone: "look", mood: "happy" })], gfx: [{ kind: "checklist", at: 90.4, x: 480, y: 60, w: 270, rows: [{ at: 90.8, text: "வேகமான tech", icon: "qr", mark: "check" }, { at: 92.6, text: "சின்ன backup", icon: "cash", mark: "check" }] } as never] }),
  S(94.97, 98.03, street(), F(94.97, 98.03, "vijay", 1.6, 1.85, 85, 30, 40), { actors: [vij(300, { act: "talkHand", acts: [[96.6, "point"]], mood: "happy", lookAt: [[95, "cam"]] })], fx: [fx("question", 95.4, 640, 120, 0.85)] }),
  S(98.03, 99.2, street(), P(98.03, 99.2, 380, 240, 1.15, 390, 240, 1.2), { actors: [vij(250, { act: "wave", mood: "laugh", lookAt: [[98.1, "cam"]] })], fx: [fx("comment", 98.2, 620, 140, 0.9)] }),
];

// Fixes from the owner's reviews, applied to every shot (same rules as the health and shell videos):
// anyone sitting gets a plain chair under the hips and stays upright; shots with text use a locked camera;
// a standing listener with nothing to do nods once in a longer shot.
const fixShot = (s: CineShot): CineShot => {
  const seated = (s.actors ?? []).filter((x) => x.seated || x.sit?.some(([, v]) => v === 1));
  const chairs = seated.map((x) => ({ kind: "chair", x: x.x + 80 * (x.scale ?? 1.25), floor: x.floor ?? 432, s: x.scale ?? 1.25, color: "#5D7A8C" }));
  const text = (s.gfx?.length ?? 0) > 0 || (s.fx ?? []).some((e) => e.kind === "label");
  const alive = (x: CineActor): CineActor => (!x.act && !x.acts && !x.moves && !x.speak && !x.seated && s.end - s.start > 3.5 ? { ...x, acts: [[s.start + (s.end - s.start) * 0.45, "nod"], [s.start + (s.end - s.start) * 0.45 + 1.3, undefined]] } : x);
  return { ...s, props: [...chairs, ...(s.props ?? [])] as CineShot["props"], actors: s.actors?.map((x) => alive({ ...x, seatLean: 0.15 })), handheld: text ? 0 : s.handheld };
};
export const UPI_SHOTS: CineShot[] = UPI_RAW.map((s, i) => autoPlaceLabels(fixShot({ ...s, cam: (cams as Record<string, CamKey[]>)[i] ?? s.cam }), 1.45, 82));
