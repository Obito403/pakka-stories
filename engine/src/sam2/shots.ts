import type { CineShot } from "../cine/CineVideo";
import type { CamKey, CineActor } from "../cine/timeline";
import type { Set5 } from "../cine/sets5";
import type { Gfx3, Icon } from "../cine/gfx3";
import cams from "./cams.json";
import { autoPlaceLabels } from "../cine/autoplace";

// SAMANTHA'S BUSINESS PATTERN (20:53, 497 cues). Real people (Samantha, Ankita Thadani, Harshita, Pravishta) are plain Style 1
// characters with no likeness; illustrative examples (tea shop, a shop's month, tailor Karthik) are invented, as narrated.
// Every number on screen is spoken in the narration, and every claim keeps the narration's source label
// (brand said / filed accounts / still unclear). Nothing is added about the SustainKart dispute beyond what is narrated.
//
// BEAT MAP (time · anchor · feeling · visual · graphics)
//   0-40     HOOK: a crore offer to "you" → 15 refusals → Samantha, podcast → ₹120 cr perfume claim → luck or pattern?
//   40-81    PROMISE: three parts + three takeaways; how numbers are labelled (brand / filed / unclear)
//   81-150   2022 TURN: career peak → myositis → break; active income; tea-shop worker vs owner (invented example)
//   150-259  NEW CHOICES: 15 offers refused, 3 doctors; business from her own problem → LESSON 1 (irritation = idea)
//   259-343  SECRET ALCHEMIST: Ankita's mother's aromatherapy → Oct 2024 seed → ₹1.8 cr FY25 → perfume pivot, why perfume
//   343-445  CO-FOUNDER FORMULA: reach + formulation; ambassador vs co-founder; one-job risk; time → ownership
//   445-583  MONEY: $3M / ₹26 cr (part secondary) → own lab, contract makers → ₹120 cr (brand claim) → revenue vs profit
//            (invented shop month) → what "clean" means → read the label
//   583-780  LESSON 2 + MORE BETS: Mile Collective (51% repeat, founders' figure), biryani shop, Urban Kisaan (filed accounts),
//            Nourish You (target, not result), ~12 startups and the common thread
//   780-880  SURVIVORSHIP + SUSTAINKART: allegations and denial shown side by side, no verdict
//   880-981  CINEMA + LESSON 3: Tralala, Subham, Maa Inti Bangaaram (~₹90-100 cr gross); salary vs ownership; fair rebuttal
//   981-1062 TAILOR KARTHIK (invented): WhatsApp check, 20 shirts, ₹10,000 before rent/labour, 40% return; four questions
//   1062-1253 RECAP (sure / claimed / unclear), biggest mistake, 30-day test, three questions, comment question, ending
type X = Partial<CineShot>;
const P = (t0: number, t1: number, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): CamKey[] => [{ at: t0, x: x0, y: y0, z: z0 }, { at: t1, x: x1, y: y1, z: z1 }];
const F = (t0: number, t1: number, on: string, z0: number, z1: number, dy = 90, dx0 = 0, dx1 = 0): CamKey[] => [{ at: t0, on, z: z0, dy, dx: dx0 }, { at: t1, on, z: z1, dy, dx: dx1 }];
const Z = (t0: number, t1: number, z0 = 1.0, z1 = 1.06, x0 = 395, x1 = 405) => P(t0, t1, x0, 215, z0, x1, 220, z1);
const S = (start: number, end: number, set: Set5, cam: CamKey[], x: X = {}): CineShot => ({ start, end, set, cam, ...x } as CineShot);
const a = (who: string, x: number, floor: number, scale: number, o: Partial<CineActor> = {}): CineActor => ({ who, x, floor, scale, ...o });
const tag = (at: number, until: number, x: number, y: number, text: string, color = "#D6AE62") => ({ kind: "label" as const, at, until, x, y, text, color, s: 0.8 });
const dis = (dur = 0.6) => ({ kind: "dissolve" as const, dur }), whip = { kind: "whip" as const, dur: 0.45 }, wipe = { kind: "wipe" as const, dur: 0.6 }, fade = { kind: "fade" as const, dur: 0.7 };

const st: Set5 = { name: "studio" }, pod: Set5 = { name: "podcast" }, lab: Set5 = { name: "perfumeLab" }, pack: Set5 = { name: "packRoom" }, board: Set5 = { name: "boardroom" };
const farm: Set5 = { name: "vfarm" }, tailor: Set5 = { name: "tailorShop" }, biry: Set5 = { name: "biryani" }, macro: Set5 = { name: "bottleMacro" }, clinic: Set5 = { name: "clinic" };
const film = (night = false): Set5 => ({ name: "filmSet", time: night ? "night" : "day" });
const ware = (closed = false): Set5 => ({ name: "warehouse", closed });
const cine = (full = false): Set5 => ({ name: "cinema", full });
const hall = (time?: "day" | "dusk" | "night"): Set5 => ({ name: "homeHall", time });
const tea = (time?: "day" | "dusk"): Set5 => ({ name: "teaStreet", sign: "டீக்கடை", time } as Set5);
const shopS: Set5 = { name: "kirana", sign: "நம்ம கடை" } as Set5;
const street: Set5 = { name: "colonyStreet" } as Set5, park: Set5 = { name: "parkTrack" } as Set5, desk: Set5 = { name: "notebookDesk" } as Set5;

const chips = (at: number, x: number, y: number, items: [number, string, Icon, boolean?][], cols = 1, w = 300): Gfx3 => ({ kind: "chips", at, x, y, cols, w, items: items.map(([t, text, icon, bad]) => ({ at: t, text, icon, bad })) });
const section = (at: number, n: string, title: string): Gfx3 => ({ kind: "section", at, x: 400, y: 200, n, title });
const verdict = (at: number, left: string, right: string, lm: "check" | "cross" | undefined, rm: "check" | "cross" | undefined, markAt: number): Gfx3 => ({ kind: "verdict", at, x: 70, y: 150, w: 660, left, right, leftMark: lm, rightMark: rm, markAt });
const check = (at: number, x: number, y: number, w: number, title: string | undefined, rows: [number, string, ("check" | "warn" | "cross")?, Icon?][]): Gfx3 => ({ kind: "checklist", at, x, y, w, title, rows: rows.map(([t, text, mark, icon]) => ({ at: t, text, mark, icon })) });
const big = (at: number, to: number, label: string, o: Partial<{ prefix: string; suffix: string; dec: number; x: number; y: number; s: number; dur: number; until: number }> = {}): Gfx3 => ({ kind: "bigNum", at, x: o.x ?? 400, y: o.y ?? 200, to, label, prefix: o.prefix, suffix: o.suffix, dec: o.dec, s: o.s ?? 1.1, dur: o.dur ?? 1.6, until: o.until } as Gfx3);
const G = (g: Gfx3) => g;
// AI illustrations supplied by the owner (labelled on screen): 16:9 fill the frame, 4:5 sit in a brand card
const ph = (id: string, card?: "left" | "right"): Set5 => ({ name: "photo", src: `sam2img/${id}.jpg`, card, credit: "AI illustration" });
const KC = (t0: number, t1: number, z1 = 1.03) => P(t0, t1, 400, 215, 1.0, 400, 215, z1);
const KB = (t0: number, t1: number, z0 = 1.0, z1 = 1.08, x0 = 395, x1 = 405, y0 = 225, y1 = 222) => P(t0, t1, x0, y0, z0, x1, y1, z1);

// people (behind desks/benches: floor 372, scale 1.08; standing in rooms: floor 432, scale 1.25)
const samPod = (o: Partial<CineActor> = {}) => a("sam", 430, 372, 1.08, { seated: true, ...o });
const host = (o: Partial<CineActor> = {}) => a("host", 150, 372, 1.08, { seated: true, ...o });
const sam = (x: number, o: Partial<CineActor> = {}) => a("sam", x, 432, 1.25, o);
const you = (x: number, o: Partial<CineActor> = {}) => a("you", x, 432, 1.25, o);
const ank = (x = 230, o: Partial<CineActor> = {}) => a("ankita", x, 372, 1.08, o);
const tw = (x: number, o: Partial<CineActor> = {}) => a("tw", x, 365, 1.05, o), towner = (x: number, o: Partial<CineActor> = {}) => a("towner", x, 365, 1.05, o);
const kshop = (o: Partial<CineActor> = {}) => a("shop", 300, 365, 1.05, o);
const tk = (o: Partial<CineActor> = {}) => a("tailor", 200, 372, 1.08, { seated: true, ...o });

export const SAM2_RAW: CineShot[] = [
  // ── HOOK ────────────────────────────────────────────────────────────────────────────────────────────
  S(0, 3.9, hall(), P(0, 3.9, 360, 240, 1.12, 380, 236, 1.22), { actors: [you(120, { phone: "look", mood: "happy", moods: [[2.3, "shock"]] })], gfx: [{ kind: "chat", at: 0.3, x: 450, y: 20, s: 0.82, title: "MNC Brand", msgs: [{ at: 0.6, text: "Hi! ஒரு offer 👋" }, { at: 2.3, text: "MNC brand" }] } as never] }),
  S(3.9, 7.7, st, Z(3.9, 7.7, 1.0, 1.1), { sprites: [{ model: "notes", x: 300, y: 200, size: 170, at: 4.0, anim: "drop", fromY: -80, speed: 0.6 }, { model: "coin", x: 520, y: 230, size: 110, at: 4.6, anim: "drop", fromY: -80, speed: 0.6 }] as never, fx: [tag(4.1, 5.4, 400, 90, "ஒரே ஒரு விளம்பரம்"), tag(5.5, 7.7, 400, 90, "பல கோடி ரூபாய்!", "#F2C14E")] }),
  S(7.7, 12.6, hall(), F(7.7, 12.6, "you", 1.55, 1.8, 85, 60, 70), { actors: [you(150, { mood: "happy", act: "cheer", acts: [[10, "chin"]], moods: [[10, "think"]] })], gfx: [chips(7.8, 470, 60, [[7.9, "பெருசா வேலை இல்ல", "work"], [8.8, "Risk இல்ல", "heart"]], 1, 280)], fx: [{ kind: "question", at: 11.4, x: 690, y: 250, s: 0.8 }], out: whip }),
  S(12.6, 17.8, st, Z(12.6, 17.8, 1.04, 1.12), { gfx: [big(12.8, 15, "தடவை வேண்டாம்னு சொன்னாங்க", { dur: 2.0 })], fx: [tag(15.8, 17.8, 400, 330, "ஒரே வருஷத்துல!")] }),
  S(17.8, 20.1, ph("sam01a", "right"), KC(17.8, 20.1), { fx: [tag(17.9, 20.1, 230, 210, "சமந்தா", "#F2C14E")] }),
  S(20.1, 25.0, ph("sam02a"), KB(20.1, 25.0, 1.02, 1.12, 380, 420, 220, 215), { fx: [tag(20.4, 22.2, 400, 345, "Podcast-ல அவங்களே சொன்னது"), tag(22.4, 25.0, 400, 345, "பெரிய வருமான இழப்பு", "#E05A47")], out: dis() }),
  S(25.0, 32.6, macro, P(25.0, 32.6, 400, 220, 1.0, 400, 210, 1.12), { gfx: [big(28.0, 120, "8 மாசத்துல revenue", { prefix: "₹", suffix: " கோடி", y: 110, s: 0.95, dur: 1.6 }), chips(30.2, 560, 280, [[30.4, "Brand அறிவிப்பு", "test"]], 1, 220)], fx: [tag(25.2, 27.9, 400, 112, "Co-founder: ஒரு perfume brand")] }),
  S(32.6, 40.2, st, Z(32.6, 40.2), { gfx: [verdict(33.0, "அதிர்ஷ்டமா?", "ஒரு Pattern-ஆ?", undefined, undefined, 99999)], fx: [tag(33.2, 36.4, 400, 100, "கோடிகளை வேண்டாம்னு சொல்லிட்டு... எப்படி?"), { kind: "question", at: 37.8, x: 400, y: 340, s: 0.8 }], out: fade }),
  // ── PROMISE ─────────────────────────────────────────────────────────────────────────────────────────
  S(40.2, 48.2, film(), P(40.2, 48.2, 300, 235, 1.05, 330, 232, 1.15), { actors: [sam(150, { act: "talkHand", mood: "happy", acts: [[44, "point"]] }), a("crew", 0, 300, 0.75, { plane: 0.8, act: "wave" })], gfx: [check(40.4, 420, 50, 360, "இந்த video-ல", [[42.8, "1. வாழ்க்கை திருப்பம்"], [45.8, "→ Business திசை"]])] }),
  S(48.2, 55.4, lab, P(48.2, 55.4, 380, 230, 1.08, 400, 228, 1.18), { actors: [ank(150, { act: "inspect", mood: "think" }), a("sam", 330, 372, 1.08, { mood: "happy", lookAt: [[48.3, "ankita"]] })], gfx: [chips(48.6, 520, 40, [[48.6, "2. Perfume brand-க்குள்ள", "test"], [52.1, "தெரிஞ்ச numbers", "tasks"], [53.8, "இன்னும் தெரியாதது?", "clock", true]], 1, 260)] }),
  S(55.4, 60.5, ware(true), P(55.4, 60.5, 420, 230, 1.1, 380, 235, 1.2), { fx: [tag(55.8, 60.5, 400, 160, "3. எல்லாமே ஜெயிக்கல", "#E05A47"), tag(58.9, 60.5, 400, 220, "ஒரு பெரிய தோல்வி")], out: whip }),
  S(60.5, 67.3, st, Z(60.5, 67.3), { gfx: [chips(61.0, 100, 140, [[61.2, "உங்க வாழ்க்கைக்கு", "family"], [64.4, "3 பாடங்கள்", "tasks"]], 2, 290)] }),
  S(67.3, 74.6, desk, P(67.3, 74.6, 400, 230, 1.05, 400, 225, 1.15), { gfx: [chips(69.4, 150, 120, [[69.6, "News reports", "phone"], [72.0, "Company filings", "test"]], 2, 250)] }),
  S(74.6, 80.6, st, Z(74.6, 80.6, 1.06, 1.0), { gfx: [chips(74.8, 40, 150, [[74.9, "Brand சொன்னது", "test"], [76.1, "பதிவான கணக்கு", "tasks"], [77.5, "இன்னும் சந்தேகம்", "clock", true]], 3, 236)], fx: [tag(78.3, 80.6, 400, 300, "அந்தந்த இடத்துலயே சொல்றேன்")], out: fade }),
  // ── 2022: THE TURN ──────────────────────────────────────────────────────────────────────────────────
  S(80.6, 84.6, st, Z(80.6, 84.6), { gfx: [section(80.9, "1", "2022: ஒரு திருப்பம்")] }),
  S(84.6, 88.9, ph("sam04a"), KB(84.6, 88.9, 1.0, 1.1, 410, 390), { fx: [tag(85.0, 87.3, 400, 345, "Career உச்சம்", "#F2C14E"), tag(87.4, 88.9, 400, 345, "அடுத்தடுத்து பெரிய படங்கள்")] }),
  S(88.9, 95.0, ph("sam06a", "right"), KC(88.9, 95.0), { gfx: [chips(89.2, 40, 70, [[89.3, "October 2022", "clock"], [90.6, "Myositis", "heart", true], [92.4, "Autoimmune நோய்", "doctor", true]], 1, 330)], fx: [tag(93.0, 95.0, 210, 330, "அவங்களே public-ஆ சொன்னாங்க")] }),
  S(95.0, 97.4, clinic, P(95.0, 97.4, 420, 240, 1.1, 430, 238, 1.16), { actors: [a("doc", 330, 372, 1.08, { seated: true, act: "talkHand", mood: "think" })], fx: [tag(95.2, 97.4, 200, 112, "தசைகளைப் பாதிக்கும்")] }),
  S(97.4, 101.4, ph("sam07a", "right"), KC(97.4, 101.4), { fx: [tag(98.4, 101.4, 220, 200, "படங்கள்ல இருந்து பெரிய இடைவெளி", "#D9DEE5")], out: dis() }),
  S(101.4, 105.6, clinic, P(101.4, 105.6, 430, 240, 1.05, 420, 240, 1.12), { actors: [a("doc", 330, 372, 1.08, { seated: true, act: "write", mood: "think" })], fx: [tag(101.6, 105.6, 200, 112, "மருத்துவ விவரம் = Doctors பேசணும்")] }),
  S(105.6, 108.6, st, Z(105.6, 108.6), { gfx: [chips(105.8, 230, 160, [[105.9, "இதுல ஒரு Business பாடம்", "work"]], 1, 340)] }),
  S(108.6, 113.0, ph("sam07b", "left"), KC(108.6, 113.0), { fx: [tag(108.9, 111.6, 600, 170, "படம் இல்லாத நேரம்?"), tag(111.8, 113.0, 600, 240, "வருமானம் நிக்கும்", "#E05A47")] }),
  S(113.0, 124.0, st, Z(113.0, 124.0), { gfx: [check(113.2, 190, 70, 420, "Active Income", [[117.6, "வேலைக்குப் போனா → வருமானம்", "check", "work"], [119.8, "வேலை செஞ்சா → பணம்", "check", "rupee"], [121.8, "வேலை நின்னா → பணம் நிக்கும்", "cross", "clock"]])], out: wipe }),
  // tea shop (invented example)
  S(124.0, 128.6, tea(), P(124.0, 128.6, 400, 225, 1.05, 380, 230, 1.12), { actors: [tw(330, { act: "aathu", mood: "happy" }), a("c1", 580, 430, 1.2, { facing: -1, act: "take", mood: "happy" })], fx: [tag(126.1, 128.6, 150, 112, "கற்பனை உதாரணம்", "#D9DEE5")] }),
  S(128.6, 134.0, tea(), F(128.6, 134.0, "tw", 1.6, 1.85, 80, 50, 70), { actors: [tw(330, { act: "serve", mood: "happy" })], fx: [tag(129.0, 134.0, 560, 120, "டீக்கடை ஊழியர்"), tag(131.2, 134.0, 560, 180, "மாசம் ₹20,000", "#F2C14E")], out: whip }),
  S(134.0, 137.0, hall("dusk"), P(134.0, 137.0, 330, 245, 1.15, 330, 245, 1.24), { actors: [a("tw", 160, 432, 1.25, { seated: true, mood: "sad", act: "slump" })], fx: [tag(134.3, 137.0, 520, 120, "Leave எடுத்தா..."), { kind: "cross", at: 135.2, x: 520, y: 200, s: 0.8 }] }),
  S(137.0, 142.3, tea(), P(137.0, 142.3, 380, 225, 1.05, 420, 228, 1.12), { actors: [a("helper", 330, 365, 1.05, { act: "serve", mood: "happy" }), a("c1", 560, 430, 1.2, { facing: -1, act: "take", mood: "happy" }), a("c2", 40, 430, 1.2, { act: "give", mood: "happy" })], fx: [tag(137.3, 142.3, 400, 112, "முதலாளி இல்லாமலும் கடை ஓடுது", "#F2C14E")] }),
  S(142.3, 149.8, st, Z(142.3, 149.8), { gfx: [verdict(142.4, "நேரத்தை விக்கிறார்", "அமைப்பை வச்சிருக்கார்", undefined, "check", 144.8)], fx: [tag(147.0, 149.8, 400, 320, "இந்த வித்தியாசம் தான் முக்கியம்")], out: fade }),
  // ── NEW CHOICES ─────────────────────────────────────────────────────────────────────────────────────
  S(149.8, 152.0, ph("sam03a", "right"), KC(149.8, 152.0), { fx: [tag(150.0, 152.0, 220, 200, "சமந்தா பக்கம் திரும்பலாம்", "#F2C14E")] }),
  S(152.0, 161.6, ph("sam08a", "right"), KC(152.0, 161.6), { gfx: [chips(152.3, 40, 60, [[152.6, "உடம்பு", "heart"], [154.3, "சாப்பாடு", "food"], [156.5, "பயன்படுத்துற பொருட்கள்", "test"]], 1, 340)], fx: [tag(159.6, 161.6, 210, 330, "பல interview-ல சொல்லியிருக்காங்க", "#D9DEE5")] }),
  S(161.6, 171.8, board, P(161.6, 171.8, 390, 235, 1.05, 420, 232, 1.18), { actors: [a("agent", 150, 372, 1.08, { act: "givePaper", acts: [[166, "shrug"]], mood: "happy" }), a("sam", 430, 372, 1.08, { facing: -1, act: "stop", acts: [[168.5, "shake"]], mood: "think", lookAt: [[161.7, "agent"]] })], fx: [tag(162.0, 164.6, 400, 112, "வேலைக்குத் திரும்பினப்போ ஒரு முடிவு"), tag(164.8, 171.8, 400, 112, "Health-க்குப் பொருந்தாத brands", "#E05A47")] }),
  S(171.8, 175.7, st, Z(171.8, 175.7, 1.06, 1.12), { gfx: [big(172.0, 15, "Offers: வேண்டாம் (ஒரு வருஷம்)", { dur: 1.6 })] }),
  S(175.7, 181.6, clinic, P(175.7, 181.6, 420, 240, 1.05, 440, 238, 1.15), { actors: [a("doc", 330, 372, 1.08, { seated: true, act: "showBook", mood: "think" }), a("sam", 560, 436, 1.25, { facing: -1, act: "nod", mood: "happy", lookAt: [[175.8, "doc"]] })], gfx: [chips(176.0, 30, 50, [[176.2, "Doctor 1", "doctor"], [177.0, "Doctor 2", "doctor"], [177.8, "Doctor 3", "doctor"]], 1, 190)], fx: [tag(179.3, 181.6, 330, 112, "Check பண்ணின பிறகுதான்")] }),
  S(181.6, 185.4, ph("sam03b", "left"), KC(181.6, 185.4), { fx: [tag(181.9, 185.4, 590, 200, "இது அவங்க சொன்னது", "#D9DEE5")], out: whip }),
  S(185.4, 193.4, hall(), F(185.4, 193.4, "you", 1.5, 1.7, 85, 60, 70), { actors: [you(150, { act: "chin", mood: "think", acts: [[190.9, "shrug"]], moods: [[190.9, "confused"]] })], fx: [tag(186.0, 190.8, 520, 112, "அடுத்து என்ன?"), { kind: "question", at: 188.5, x: 640, y: 220, s: 0.8 }] }),
  S(193.4, 197.8, street, P(193.4, 197.8, 330, 245, 1.08, 430, 240, 1.15), { actors: [you(-60, { moves: [{ at: 193.5, dur: 4, x: 200 }], mood: "think" })], gfx: [chips(193.7, 470, 50, [[193.8, "Market-ல என்ன ஓடுது?", "city"], [195.2, "அடுத்தவன் என்ன பண்றான்?", "family"]], 1, 300)] }),
  S(197.8, 200.5, st, Z(197.8, 200.5, 1.1, 1.0), { fx: [tag(198.0, 200.5, 400, 220, "ஆனா இங்க கதை தலைகீழ்!", "#F2C14E")], out: whip }),
  S(200.5, 209.9, ph("sam11a"), KB(200.5, 209.9, 1.0, 1.12, 420, 380), { gfx: [chips(200.8, 30, 30, [[201.0, "Magazine interview", "test"], [203.5, "சொந்தப் போராட்டம்", "heart"], [205.3, "→ ஒரு Brand", "work"]], 1, 260)], fx: [tag(206.4, 209.9, 400, 330, "சொந்தப் பிரச்சனை → Business", "#F2C14E")], out: fade }),
  // ── LESSON 1 ────────────────────────────────────────────────────────────────────────────────────────
  S(209.9, 213.6, st, Z(209.9, 213.6), { gfx: [section(210.0, "1", "பாடம்: எரிச்சல் = Idea")] }),
  S(213.6, 219.4, hall(), F(213.6, 219.4, "you", 1.5, 1.75, 85, 60, 60), { actors: [you(150, { act: "facepalm", mood: "angry", acts: [[217.4, "chin"]], moods: [[217.4, "think"]] })], fx: [tag(214.0, 219.4, 520, 112, "Quality இல்ல!", "#E05A47"), { kind: "bulb", at: 217.4, x: 640, y: 210, s: 0.8 }] }),
  S(219.4, 224.7, hall(), P(219.4, 224.7, 400, 240, 1.0, 400, 236, 1.08), { actors: [you(20, { act: "shrug", mood: "think" }), a("c1", 180, 432, 1.25, { act: "facepalm", mood: "angry" }), a("c2", 340, 432, 1.25, { act: "shrug", mood: "think" }), a("c3", 500, 432, 1.25, { act: "handsOnHead", mood: "confused" })], fx: [tag(219.6, 224.7, 400, 112, "பலருக்கும் இதே பிரச்சனை")] }),
  S(224.7, 232.3, st, Z(224.7, 232.3), { gfx: [check(224.8, 180, 90, 440, "உங்க Advantage", [[224.9, "நீங்களே தினமும் அனுபவிக்கிறீங்க", "check", "clock"], [228.3, "எது சரி, எது தப்பு தெரியும்", "check", "test"]])] }),
  S(232.3, 241.9, hall(), P(232.3, 241.9, 350, 240, 1.12, 400, 236, 1.22), { actors: [you(120, { act: "chin", mood: "think", acts: [[238.5, "shrug"]], moods: [[238.5, "confused"]] })], fx: [tag(232.6, 235.0, 520, 112, "ஒரு நிமிஷம் சோதிங்க"), tag(235.2, 241.9, 520, 112, "\"இது ஏன் இப்படி இருக்கு?\""), { kind: "question", at: 239.5, x: 520, y: 200, s: 0.8 }] }),
  S(241.9, 247.2, st, Z(241.9, 247.2, 1.0, 1.08), { gfx: [chips(242.0, 110, 130, [[242.1, "Bus ticket", "street"], [243.2, "ஒரு App", "phone"], [244.2, "ஒரு உடை", "tasks"], [245.3, "ஒரு உணவு", "food"]], 2, 280)] }),
  S(247.2, 254.1, hall(), P(247.2, 254.1, 360, 240, 1.12, 380, 236, 1.2), { actors: [you(120, { act: "write", mood: "think", moods: [[250.6, "happy"]] })], fx: [{ kind: "bulb", at: 250.6, x: 330, y: 120, s: 0.8 }, tag(247.6, 254.1, 560, 112, "முணுமுணுப்பு →"), tag(250.6, 254.1, 560, 170, "முதல் குறிப்பு", "#F2C14E")] }),
  S(254.1, 259.2, st, Z(254.1, 259.2), { gfx: [verdict(254.2, "எல்லா முணுமுணுப்பும் business", "எல்லா business-உம் முணுமுணுப்புல", "cross", "check", 256.2)], out: fade }),
  // ── SECRET ALCHEMIST ────────────────────────────────────────────────────────────────────────────────
  S(259.2, 262.1, macro, P(259.2, 262.1, 400, 225, 1.12, 400, 220, 1.02), { fx: [tag(259.4, 262.1, 400, 112, "Secret Alchemist", "#F2C14E")] }),
  S(262.1, 265.1, lab, P(262.1, 265.1, 420, 230, 1.0, 400, 230, 1.08), { fx: [tag(262.3, 265.1, 400, 112, "கதை சமந்தாவோட ஆரம்பிக்கல")] }),
  S(265.1, 277.2, lab, P(265.1, 277.2, 330, 232, 1.1, 360, 230, 1.22), { actors: [ank(170, { act: "inspect", acts: [[270.5, "showBook"], [274, "nod"]], mood: "happy" })], gfx: [chips(265.3, 470, 40, [[265.4, "அங்கிதா ததானி, மும்பை", "family"], [268.0, "அம்மா: ~35 வருஷம் aromatherapy", "heart"], [271.0, "Essential oils", "water"], [273.9, "→ Wellness products", "test"]], 1, 310)] }),
  S(277.2, 279.4, st, Z(277.2, 279.4), { gfx: [chips(277.3, 220, 170, [[277.4, "ஆகாஷ் வாலியா: co-founder", "family"]], 1, 360)] }),
  S(279.4, 288.2, board, P(279.4, 288.2, 390, 235, 1.05, 410, 232, 1.15), { actors: [a("sam", 150, 372, 1.08, { act: "handshake", mood: "happy" }), a("ankita", 420, 372, 1.08, { facing: -1, act: "handshake", mood: "laugh" })], fx: [tag(279.6, 284.6, 400, 112, "October 2024: முதலீடு + co-founder")], gfx: [big(284.9, 5, "Seed round (சுமார்)", { suffix: " லட்சம் $", y: 300, s: 0.75, dur: 1.2 })] }),
  S(288.2, 298.6, st, Z(288.2, 298.6), { gfx: [big(292.8, 1.8, "FY 2024-25 revenue (சுமார்)", { prefix: "₹", suffix: " கோடி", dec: 1, dur: 1.4 }), chips(290.1, 230, 40, [[290.2, "Registrar கணக்கு → செய்திகள்", "test"]], 1, 340)], fx: [tag(288.4, 290.0, 400, 112, "அப்போ இது பெரிய நிறுவனம் இல்ல")] }),
  S(298.6, 305.3, pack, P(298.6, 305.3, 390, 235, 1.05, 420, 232, 1.15), { actors: [a("packer", 160, 372, 1.08, { act: "pack", mood: "happy" })], gfx: [chips(298.8, 470, 40, [[298.9, "சின்ன D2C brand", "work"], [300.9, "Direct to Consumer", "family"], [303.3, "இடைத்தரகர் இல்ல", "street", true]], 1, 290)], out: dis() }),
  // pivot
  S(305.3, 308.3, st, Z(305.3, 308.3, 1.1, 1.02), { fx: [tag(305.5, 308.3, 400, 220, "Product வகை மாறிச்சு", "#F2C14E")] }),
  S(308.3, 318.6, ph("sam12a", "right"), KC(308.3, 318.6), { gfx: [chips(308.5, 40, 50, [[308.6, "2025 நடுப்பகுதி", "clock"], [310.6, "Aromatherapy", "water"], [312.6, "→ Perfume", "sun"]], 1, 330)], fx: [tag(315.3, 318.6, 210, 330, "\"Clean perfume\" promise", "#F2C14E")] }),
  S(318.6, 322.6, st, Z(318.6, 322.6), { fx: [tag(318.7, 322.6, 400, 140, "ஏன் perfume?", "#F2C14E")], gfx: [chips(320.0, 130, 220, [[320.1, "Brand சொன்ன காரணம் இல்ல: என் புரிதல்", "test"]], 1, 540)] }),
  S(322.6, 335.8, hall(), P(322.6, 335.8, 380, 240, 1.05, 400, 236, 1.15), { actors: [a("c1", 80, 432, 1.25, { act: "givePacket", acts: [[329.6, "pack"]], mood: "happy" }), a("c3", 280, 432, 1.25, { facing: -1, act: "take", acts: [[328, "cheer"]], mood: "laugh" })], gfx: [chips(322.8, 470, 30, [[322.9, "Oil: மாசக்கணக்கா", "water"], [325.0, "Perfume: பரிசு", "heart"], [327.9, "புது வாசனை", "sun"], [329.6, "தீர்ந்ததும் அடுத்தது", "tasks"], [332.2, "Repeat purchase", "rupee"]], 1, 300)] }),
  S(335.8, 343.7, st, Z(335.8, 343.7), { gfx: [{ kind: "curve", at: 335.9, x: 190, y: 90, w: 420, h: 190, pts: [0.2, 0.32, 0.45, 0.55, 0.68, 0.8], xl: "மாசங்கள் →", yl: "திரும்ப வாங்குறது", dur: 3 }], fx: [tag(339.8, 343.7, 400, 366, "இது என் யூகம் தான்", "#D9DEE5")], out: fade }),
  // ── CO-FOUNDER FORMULA ──────────────────────────────────────────────────────────────────────────────
  S(343.7, 346.3, st, Z(343.7, 346.3), { gfx: [section(343.8, "+", "Co-founder formula")] }),
  S(346.3, 355.7, ph("sam15b", "right"), KC(346.3, 355.7), { fx: [tag(346.6, 352.8, 220, 120, "கோடிக்கணக்கான மக்கள் Reach", "#F2C14E"), tag(351.0, 352.8, 220, 190, "= Distribution"), tag(353.0, 355.7, 220, 260, "Perfume செய்யத் தெரியாது", "#E05A47")] }),
  S(355.7, 361.5, lab, P(355.7, 361.5, 360, 232, 1.1, 380, 230, 1.2), { actors: [ank(170, { act: "inspect", mood: "proud" })], gfx: [chips(356.0, 470, 50, [[357.6, "Formulation அனுபவம்", "test"], [358.8, "Lab", "hospital"], [359.8, "Ingredients புரிதல்", "fiber"]], 1, 300)] }),
  S(361.5, 366.1, lab, P(361.5, 366.1, 385, 230, 1.05, 415, 228, 1.12), { actors: [ank(150, { act: "handshake", mood: "laugh" }), a("sam", 400, 372, 1.08, { facing: -1, act: "handshake", mood: "happy" })], fx: [tag(361.7, 366.1, 400, 112, "ஒருத்தர்கிட்ட இருக்கிறது, இன்னொருத்தர்கிட்ட இல்ல"), tag(364.1, 366.1, 400, 170, "= கூட்டணியோட பலம்", "#F2C14E")] }),
  S(366.1, 374.6, st, Z(366.1, 374.6), { gfx: [verdict(366.2, "நல்ல product, யாருக்கும் தெரியாது", "பெரிய விளம்பரம், product நிக்காது", "cross", "cross", 372.8)], out: fade }),
  // ambassador vs co-founder
  S(374.6, 383.0, st, Z(374.6, 383.0), { gfx: [verdict(374.8, "Brand ambassador", "Co-founder", undefined, "check", 380.6)], fx: [tag(374.8, 377.6, 400, 112, "முக்கியமான வித்தியாசம்")] }),
  S(383.0, 391.6, board, P(383.0, 391.6, 390, 235, 1.05, 420, 232, 1.15), { actors: [a("agent", 40, 372, 1.08, { act: "give", mood: "happy" }), a("c1", 240, 372, 1.08, { facing: -1, act: "take", mood: "happy" })], gfx: [chips(385.2, 470, 40, [[385.3, "Brand ambassador", "test"], [386.4, "ஒப்பந்தக் கட்டணம்", "rupee"], [388.4, "கட்டணம் மாறாது", "clock"]], 1, 310)] }),
  S(391.6, 404.9, st, Z(391.6, 404.9), { gfx: [{ kind: "curve", at: 391.7, x: 190, y: 50, w: 420, h: 190, pts: [0.3, 0.38, 0.33, 0.5, 0.62, 0.78], xl: "Company வளர்ச்சி →", yl: "Co-founder பங்கு மதிப்பு", dur: 4, note: "ஆபத்தும் வளர்ச்சியும்", noteAt: 401.5 }], out: dis() }),
  S(404.9, 412.6, hall("dusk"), F(404.9, 412.6, "you", 1.5, 1.75, 85, 60, 70), { actors: [you(150, { act: "chin", mood: "think", moods: [[409.5, "sad"]] })], fx: [tag(405.2, 409.3, 520, 112, "ஒரே வேலை = முழு வருமானம்"), tag(409.5, 412.6, 520, 112, "வேலை நின்னா? என்ன மிஞ்சும்?", "#E05A47")] }),
  S(412.6, 418.1, film(true), P(412.6, 418.1, 400, 235, 1.12, 380, 235, 1.02), { fx: [tag(412.8, 418.1, 400, 112, "2022: திடீர் நிறுத்தம்", "#D9DEE5")] }),
  S(418.1, 424.9, street, P(418.1, 424.9, 330, 245, 1.05, 430, 240, 1.12), { actors: [a("office", -100, 432, 1.25, { moves: [{ at: 418.2, dur: 6, x: 260 }], mood: "think" }), a("c1", -300, 432, 1.25, { moves: [{ at: 418.4, dur: 6, x: 40 }], mood: "think" })], gfx: [chips(419.6, 500, 40, [[419.6, "ஒரு வேலை", "work"], [420.6, "ஒரு வாடிக்கையாளர்", "family"], [421.6, "ஒரு சம்பளம்", "rupee"]], 1, 260)] }),
  S(424.9, 435.6, st, Z(424.9, 435.6), { gfx: [verdict(425.0, "15 offers: ஒரு தடவை கட்டணம்", "இரண்டாவது வகை: பங்கு", "cross", "check", 433.0)] }),
  S(435.6, 444.7, st, Z(435.6, 444.7, 1.06, 1.0), { gfx: [chips(436.0, 160, 110, [[436.0, "எல்லாருக்கும் சரின்னு சொல்லல", "test"], [438.6, "நேரத்தை விக்கிறது", "clock"], [441.5, "→ அமைப்புல பங்கு", "work"]], 1, 480)], out: whip }),
  // ── MONEY ───────────────────────────────────────────────────────────────────────────────────────────
  S(444.7, 446.6, st, Z(444.7, 446.6), { sprites: [{ model: "notes", x: 400, y: 220, size: 160, at: 444.8, anim: "drop", fromY: -80, speed: 0.6 }] as never, fx: [tag(444.9, 446.6, 400, 90, "அப்புறம் பணம் வருது", "#F2C14E")] }),
  S(446.6, 457.8, board, P(446.6, 457.8, 400, 235, 1.02, 420, 232, 1.12), { actors: [a("inv", 120, 372, 1.08, { act: "talkHand", mood: "happy" }), a("inv2", 300, 372, 1.08, { act: "nod", mood: "happy" }), a("sam", 480, 372, 1.08, { facing: -1, act: "handshake", mood: "happy", lookAt: [[446.7, "inv"]] })], gfx: [chips(447.0, 30, 30, [[447.0, "January 2026", "clock"]], 1, 220), big(449.9, 3, "≈ ₹26 கோடி", { prefix: "$", suffix: " million", y: 300, s: 0.75, dur: 1.2, until: 452.3 }), chips(452.4, 440, 245, [[452.5, "Unilever Ventures", "work"], [455.0, "DSG Consumer Partners", "family"]], 1, 330)] }),
  S(457.8, 461.9, st, Z(457.8, 461.9), { gfx: [chips(457.9, 170, 170, [[458.0, "Unilever-ஓட முதலீட்டுப் பிரிவு", "work"]], 1, 460)] }),
  S(461.9, 472.6, st, Z(461.9, 472.6), { gfx: [check(462.0, 170, 70, 460, "₹26 கோடி = ?", [[462.1, "ஒரு பகுதி: company-க்கு புது முதலீடு", "check", "work"], [465.0, "இன்னொரு பகுதி: பழைய investors விற்றது", "warn", "rupee"]])], fx: [tag(470.0, 472.6, 400, 330, "எல்லாமே வளர்ச்சிக்கு இல்ல", "#E05A47")] }),
  S(472.6, 480.2, lab, P(472.6, 480.2, 360, 232, 1.08, 390, 230, 1.18), { actors: [ank(160, { act: "inspect", mood: "happy" })], gfx: [chips(473.4, 470, 40, [[475.8, "புது வாசனைகள்", "sun"], [476.9, "Formulation ஆராய்ச்சி", "test"], [478.2, "Distribution விரிவாக்கம்", "street"]], 1, 300)] }),
  S(480.2, 485.8, lab, F(480.2, 485.8, "ankita", 1.5, 1.7, 75, 60, 70), { actors: [ank(200, { act: "inspect", acts: [[483, "nod"]], mood: "proud" })], fx: [tag(482.2, 485.8, 560, 120, "மும்பை: சொந்த ஆய்வகம்")] }),
  S(485.8, 490.8, ware(), P(485.8, 490.8, 380, 230, 1.05, 420, 230, 1.15), { actors: [a("worker", 120, 432, 1.25, { act: "liftBag", mood: "happy" })], fx: [tag(486.0, 490.8, 420, 112, "உற்பத்தி: Contract manufacturing partners")] }),
  S(490.8, 502.2, st, Z(490.8, 502.2), { gfx: [verdict(491.0, "சொந்த factory கட்டாம", "Formulation மட்டும் கையில", undefined, "check", 495.0)], fx: [tag(498.8, 502.2, 400, 320, "சின்ன company வேகமா வளர ஒரு வழி")], out: fade }),
  S(502.2, 511.0, macro, P(502.2, 511.0, 400, 220, 1.0, 400, 214, 1.1), { gfx: [chips(502.4, 40, 30, [[502.4, "October 2026: Brand சொல்றது", "test"]], 1, 330), { kind: "curve", at: 505.6, x: 430, y: 120, w: 320, h: 150, pts: [0.08, 0.12, 0.2, 0.32, 0.5, 0.75, 1], xl: "8 மாசம்", yl: "8× வளர்ச்சி", dur: 2.4 } as Gfx3, big(508.7, 120, "Revenue", { prefix: "₹", suffix: " கோடி", x: 230, y: 250, s: 0.75, dur: 1.2 })] }),
  S(511.0, 522.9, st, Z(511.0, 522.9), { gfx: [check(511.2, 170, 50, 460, "⚠ எச்சரிக்கை", [[514.3, "இது Brand-ஓட அறிவிப்பு", "warn", "test"], [516.1, "இது லாபம் இல்ல, Revenue", "warn", "rupee"], [517.4, "Audited கணக்கு public-ஆ இல்ல", "warn", "tasks"]])], out: wipe }),
  // revenue vs profit (invented shop)
  S(522.9, 527.2, st, Z(522.9, 527.2), { gfx: [verdict(523.0, "Revenue", "லாபம்", undefined, undefined, 99999)], fx: [tag(525.6, 527.2, 400, 330, "இன்னொரு கற்பனை உதாரணம்", "#D9DEE5")] }),
  S(527.2, 542.3, desk, P(527.2, 542.3, 390, 225, 1.0, 410, 222, 1.04), { gfx: [{ kind: "ledger", at: 527.3, x: 150, y: 30, w: 500, title: "ஒரு மாசம்", rows: [{ at: 527.5, label: "விற்பனை", amount: "₹10 லட்சம்", color: "#2E8B57" }, { at: 531.0, label: "பொருட்கள்", amount: "−₹6 லட்சம்" }, { at: 532.8, label: "வாடகை+சம்பளம்", amount: "−₹3 லட்சம்" }, { at: 534.9, label: "விளம்பரம்", amount: "−₹1.5 லட்சம்" }], total: { at: 538.9, label: "நஷ்டம்", amount: "−₹0.5 லட்சம்", color: "#C1121F" } } as never] }),
  S(542.3, 551.7, st, Z(542.3, 551.7), { gfx: [chips(542.5, 170, 120, [[542.5, "வேகமா வளர்ற brands: விளம்பரச் செலவு அதிகம்", "rupee", true], [546.8, "₹120 கோடி = வேகமான வளர்ச்சியோட அறிகுறி", "sun"]], 1, 470)] }),
  S(551.7, 554.8, st, Z(551.7, 554.8, 1.08, 1.0), { gfx: [verdict(551.8, "₹120 கோடி சம்பாதிச்சாங்க", "₹120 கோடி revenue", "cross", "check", 553.0)] }),
  // clean
  S(554.8, 560.1, macro, P(554.8, 560.1, 400, 220, 1.0, 400, 214, 1.12), { fx: [tag(555.0, 560.1, 400, 112, "\"Clean\"-னா என்ன?", "#F2C14E"), tag(557.4, 560.1, 400, 170, "ஒரே சட்ட வரையறை இல்ல")] }),
  S(560.1, 572.5, st, Z(560.1, 572.5), { gfx: [check(560.2, 160, 50, 480, "Brand சொல்றது", [[561.5, "Therapeutic-grade essential oils", "check", "water"], [564.0, "பாதுகாப்பான synthetic (அவங்க கருத்து)", "check", "test"], [566.9, "குறைவான பாதிப்புள்ள alcohol மாற்று", "check", "pill"], [569.7, "முழுக்க இயற்கை இல்ல", "warn", "fiber"]])] }),
  S(572.5, 583.0, ph("sam10a", "right"), KC(572.5, 583.0), { fx: [tag(573.2, 578.8, 220, 160, "Label-ல என்ன இருக்கு?"), tag(579.2, 583.0, 220, 240, "Label = ஆதாரம்", "#F2C14E")], out: fade }),
  // ── LESSON 2 + MORE BETS ────────────────────────────────────────────────────────────────────────────
  S(583.0, 590.4, st, Z(583.0, 590.4), { gfx: [section(583.2, "2", "தனியா முடிக்கணும்னு இல்ல"), chips(586.8, 170, 300, [[586.9, "உங்ககிட்ட இல்லாதது உள்ளவங்களோட சேருங்க", "family"]], 1, 460)] }),
  S(590.4, 601.6, park, P(590.4, 601.6, 340, 245, 1.05, 440, 240, 1.15), { actors: [a("harshita", -80, 436, 1.2, { moves: [{ at: 590.5, dur: 5, x: 200, run: true }], mood: "happy" })], gfx: [chips(592.6, 480, 30, [[592.6, "Mile Collective", "run"], [594.2, "ஹர்ஷிதா: 2023", "family"], [597.1, "Mile Active: activewear", "tasks"], [599.2, "வெறும் 4 products", "test"]], 1, 290)] }),
  S(601.6, 607.9, park, F(601.6, 607.9, "harshita", 1.5, 1.7, 85, 60, 70), { actors: [a("harshita", 200, 436, 1.2, { act: "stretch", mood: "think", moods: [[605, "happy"]] })], fx: [tag(601.9, 607.9, 540, 112, "Indian உடல் + நம்ம வெப்பம்")] }),
  S(607.9, 619.6, board, P(607.9, 619.6, 380, 235, 1.05, 400, 232, 1.15), { actors: [a("prav", 20, 372, 1.08, { phone: "look", mood: "think", moods: [[612.6, "shock"]] })], gfx: [{ kind: "donut", at: 609.0, x: 360, y: 215, r: 90, title: "ஒரு தடவை வாங்கினவங்கள்ல", segs: [{ at: 614.8, v: 51, label: "~51% திரும்ப வாங்கினாங்க", color: "#D6AE62" }] }], fx: [tag(616.4, 619.6, 520, 366, "12 மாசத்துக்குள்ள")] }),
  S(619.6, 626.2, pod, P(619.6, 626.2, 400, 235, 1.05, 420, 232, 1.12), { actors: [a("harshita", 150, 372, 1.08, { seated: true, speak: [[619.8, 625]], mood: "happy" }), a("prav", 430, 372, 1.08, { seated: true, act: "nod", mood: "happy" })], fx: [tag(620.0, 622.1, 230, 112, "Podcast-ல சொன்னது"), tag(622.2, 626.2, 230, 112, "Founders சொன்னது, audit இல்ல", "#D9DEE5")] }),
  S(626.2, 633.4, st, Z(626.2, 633.4), { gfx: [verdict(626.3, "ஒரு தடவை வாங்குறது", "திரும்பத் திரும்ப வாங்குறது", undefined, "check", 631.0)], fx: [tag(626.4, 628.4, 400, 112, "ஏன் முக்கியம்?")] }),
  S(633.4, 639.0, st, Z(633.4, 639.0, 1.06, 1.0), { gfx: [chips(633.5, 170, 140, [[633.6, "ஒரு தடவை: ஆர்வம்?", "clock"], [636.0, "திரும்ப: Product பிடிச்சிருக்கு", "heart"]], 1, 460)], out: whip }),
  S(639.0, 643.6, biry, P(639.0, 643.6, 400, 230, 1.0, 400, 230, 1.08), { actors: [a("c1", 60, 440, 1.2, { act: "wave", mood: "happy" }), a("c2", 220, 440, 1.2, { mood: "happy", act: "cheer" }), a("c3", 400, 440, 1.2, { mood: "happy" }), a("you", 560, 440, 1.2, { facing: -1, mood: "laugh" })], fx: [tag(642.1, 643.6, 400, 200, "முதல் நாள் கூட்டம்!", "#F2C14E")] }),
  S(643.6, 649.5, biry, P(643.6, 649.5, 400, 230, 1.06, 400, 228, 1.14), { actors: [a("c1", 120, 440, 1.2, { act: "take", mood: "happy" }), a("c2", 420, 440, 1.2, { act: "give", mood: "laugh" })], fx: [tag(643.8, 646.5, 400, 200, "3 மாசம் கழிச்சும் அதே ஆட்கள்"), tag(647.0, 649.5, 400, 200, "அதுதான் நல்ல கடை ✓", "#4CAF7A")], out: dis() }),
  S(649.5, 659.6, pod, P(649.5, 659.6, 400, 235, 1.05, 420, 232, 1.12), { actors: [a("harshita", 450, 372, 1.08, { seated: true, phone: "look", facing: -1, mood: "happy" })], gfx: [{ kind: "chat", at: 652.4, x: 40, y: 20, s: 0.7, title: "ஹர்ஷிதா → சமந்தா", msgs: [{ at: 653.2, text: "Deck ready இல்ல...", me: true }, { at: 655.9, text: "Message போச்சு ✉️", me: true }] } as never], fx: [tag(649.7, 652.0, 300, 112, "ஏன் சேர்ந்தாங்க? உறுதியா தெரியாது", "#D9DEE5")] }),
  S(659.6, 666.6, ph("sam14a"), KB(659.6, 666.6, 1.0, 1.1, 380, 420), { fx: [tag(659.9, 664.0, 400, 345, "January 2026: Mile Collective"), tag(664.1, 666.6, 400, 345, "சமந்தா: இன்னொரு co-founder", "#F2C14E")] }),
  S(666.6, 676.8, st, Z(666.6, 676.8), { gfx: [check(666.8, 180, 70, 440, "இது ஒரு பாடம்", [[668.1, "பெரிய பேர் ≠ வெற்றி", "cross", "family"], [671.5, "முதல்ல உண்மையான தேவை", "check", "heart"], [674.8, "அப்புறம் Reach பெரிசாக்கும்", "check", "sun"]])], out: fade }),
  // Urban Kisaan
  S(676.8, 681.9, farm, P(676.8, 681.9, 380, 230, 1.0, 420, 228, 1.12), { actors: [a("worker", 200, 432, 1.25, { act: "inspect", mood: "happy" })], fx: [tag(676.9, 681.9, 420, 112, "Urban Kisaan, ஹைதராபாத்", "#F2C14E"), tag(678.7, 681.9, 420, 170, "விவசாயத் தொழில்நுட்பம்")] }),
  S(681.9, 690.0, desk, P(681.9, 690.0, 400, 230, 1.05, 400, 225, 1.12), { gfx: [{ kind: "ledger", at: 682.0, x: 170, y: 40, w: 460, title: "2022-23 (Company filings)", rows: [{ at: 685.6, label: "Revenue", amount: "₹14.65 கோடி", color: "#2E8B57" }], total: { at: 687.8, label: "நஷ்டம்", amount: "−₹14.44 கோடி", color: "#C1121F" } } as never] }),
  S(690.0, 699.8, desk, P(690.0, 699.8, 400, 225, 1.12, 400, 230, 1.04), { gfx: [{ kind: "ledger", at: 690.1, x: 170, y: 40, w: 460, title: "2023-24", rows: [{ at: 690.5, label: "Revenue", amount: "₹18.79 கோடி", color: "#2E8B57" }, { at: 693.4, label: "வளர்ச்சி", amount: "~28%", color: "#2E8B57" }], total: { at: 695.6, label: "லாபம்", amount: "₹2.29 கோடி", color: "#2E8B57" } } as never] }),
  S(699.8, 702.0, farm, P(699.8, 702.0, 400, 230, 1.12, 400, 230, 1.04), { fx: [tag(699.9, 702.0, 400, 160, "நஷ்டம் → லாபம் (ஒரு வருஷம்)", "#4CAF7A")] }),
  S(702.0, 716.8, st, Z(702.0, 716.8), { gfx: [{ kind: "bars", at: 702.2, x: 150, y: 50, w: 500, title: "ஒரு சுவாரஸ்யமான விஷயம்", max: 30, items: [{ at: 704.0, label: "Revenue கூடினது", value: 4, show: "~₹4 கோடி", color: "#4CAF7A" }, { at: 706.4, label: "செலவு 2022-23", value: 29, show: "~₹29 கோடி", color: "#E05A47" }, { at: 709.0, label: "செலவு 2023-24", value: 16.5, show: "~₹16.5 கோடி" }] }], fx: [tag(711.4, 716.8, 400, 362, "செலவைக் கட்டுப்படுத்தினதும் தான்", "#F2C14E")] }),
  S(716.8, 718.9, st, Z(716.8, 718.9), { gfx: [chips(716.9, 230, 170, [[717.0, "இது பதிவு பண்ணின கணக்கு ✓", "tasks"]], 1, 340)], out: dis() }),
  // Nourish You and more
  S(718.9, 728.6, pack, P(718.9, 728.6, 390, 235, 1.05, 410, 232, 1.15), { actors: [a("packer", 150, 372, 1.08, { act: "pack", mood: "happy" })], gfx: [chips(719.0, 470, 40, [[719.1, "Nourish You: superfood brand", "food"], [721.6, "2023: சமந்தா முதலீடு", "rupee"], [723.4, "Millet Milk அறிமுகம்", "grain"]], 1, 300)] }),
  S(728.6, 737.3, board, P(728.6, 737.3, 385, 235, 1.05, 425, 232, 1.12), { actors: [a("inv", 150, 372, 1.08, { act: "talkHand", mood: "happy" })], gfx: [chips(728.8, 470, 30, [[728.8, "March 2025", "clock"], [729.2, "SIDBI Venture Capital", "work"]], 1, 300), big(730.0, 16, "திரட்டியது", { prefix: "₹", suffix: " கோடி", x: 610, y: 245, s: 0.66, dur: 1.2 })], fx: [tag(732.0, 737.3, 300, 330, "Target: ₹100 கோடி revenue", "#F2C14E")] }),
  S(737.3, 740.7, st, Z(737.3, 740.7), { gfx: [verdict(737.4, "இலக்கு", "நடந்தது", "check", "cross", 738.4)] }),
  S(740.7, 749.5, st, Z(740.7, 749.5), { gfx: [big(743.6, 12, "Startups (ஏறக்குறைய)", { prefix: "~", dur: 1.4 })], fx: [tag(740.9, 743.4, 400, 112, "இது தவிர பல இடங்கள்ல"), tag(746.0, 749.5, 400, 330, "முதலீட்டாளர் / co-founder", "#D9DEE5")] }),
  S(749.5, 765.0, st, Z(749.5, 765.0), { gfx: [chips(749.6, 100, 90, [[749.7, "Sep 2025: ZOY", "heart"], [751.4, "Menstrual care: co-founder", "family"], [755.8, "Saaki: ethnic fashion", "tasks"], [760.0, "Ekam: pre-school", "family"], [761.4, "Chennai pickleball அணி", "run"]], 2, 290)] }),
  S(765.0, 780.0, st, Z(765.0, 780.0), { gfx: [chips(765.2, 110, 100, [[768.6, "உணவு", "food"], [769.6, "Wellness", "heart"], [770.6, "பெண்களின் ஆரோக்கியம்", "doctor"], [771.6, "குழந்தைகள் கல்வி", "family"]], 2, 290)], fx: [tag(765.3, 768.4, 400, 70, "ஒரு பொதுவான நூல்", "#F2C14E"), tag(773.2, 780.0, 400, 340, "புரிஞ்ச துறைகள்: கண்மூடித்தனமா இல்ல")], out: fade }),
  // ── SURVIVORSHIP + SUSTAINKART ──────────────────────────────────────────────────────────────────────
  S(780.0, 784.7, st, Z(780.0, 784.7), { fx: [tag(780.2, 784.7, 400, 160, "எல்லாமே ஜெயிச்ச மாதிரி?", "#F2C14E"), { kind: "question", at: 782.2, x: 400, y: 260, s: 0.8 }] }),
  S(784.7, 798.0, st, Z(784.7, 798.0), { gfx: [verdict(784.8, "வெளியில தெரியுற வெற்றிகள்", "தெரியாத முயற்சிகள்: ?", "check", undefined, 786)], fx: [tag(793.5, 798.0, 400, 330, "12 startups = எல்லாம் ஜெயிக்கும்? இல்ல", "#E05A47")] }),
  S(798.0, 802.6, ware(true), P(798.0, 802.6, 400, 230, 1.0, 400, 230, 1.08), { fx: [tag(798.2, 802.6, 400, 220, "Startup உலகம்: தோல்வி தான் இயல்பு", "#D9DEE5")] }),
  S(802.6, 805.2, st, Z(802.6, 805.2), { gfx: [section(802.7, "!", "அந்த ஒரு தோல்வி")] }),
  S(805.2, 812.5, ware(), P(805.2, 812.5, 360, 230, 1.0, 420, 230, 1.1), { actors: [a("worker", 100, 432, 1.25, { act: "liftBag", mood: "happy" }), a("worker2", 480, 432, 1.25, { facing: -1, act: "pack", mood: "happy" })], fx: [tag(805.4, 812.5, 400, 112, "March 2022: SustainKart, ஹைதராபாத்"), tag(808.5, 812.5, 400, 170, "Eco-friendly e-commerce marketplace", "#F2C14E")] }),
  S(812.5, 821.2, ware(), P(812.5, 821.2, 400, 225, 1.05, 400, 225, 1.12), { gfx: [big(812.7, 1100, "Brands (அவங்க சொன்னது)", { suffix: "+", until: 815.6, dur: 1.2 }), big(815.7, 93000, "Products (அவங்க சொன்னது)", { suffix: "+", dur: 1.4 })], fx: [tag(818.4, 821.2, 400, 330, "வெளியில இருந்து பெரிசா தெரிஞ்சது")] }),
  S(821.2, 824.1, ware(true), P(821.2, 824.1, 400, 230, 1.06, 400, 232, 1.0), { fx: [tag(821.4, 824.1, 400, 200, "2023: மூடப்பட்டது", "#E05A47")] }),
  S(824.1, 835.3, st, Z(824.1, 835.3), { gfx: [check(824.2, 170, 60, 460, "சில investors-ஓட குற்றச்சாட்டு", [[824.5, "Financial விவரம் தவறா காட்டினார்?", "warn", "test"], [829.6, "~8 லட்சம் $ திருப்பிக் கேட்டதா செய்திகள்", "warn", "rupee"]])] }),
  S(835.3, 846.8, st, Z(835.3, 846.8), { gfx: [verdict(835.4, "குற்றச்சாட்டு (investors)", "மறுப்பு: நிதி திரட்ட முடியல (founder)", undefined, undefined, 99999)], fx: [tag(841.2, 846.8, 400, 330, "தீர்ப்பு: சட்டத்தோட வேலை", "#D9DEE5")] }),
  S(846.8, 855.0, shopS, P(846.8, 855.0, 400, 225, 1.0, 420, 222, 1.08), { actors: [kshop({ act: "point", mood: "think" })], fx: [tag(847.0, 855.0, 400, 112, "நிறைய brands, products ≠ ஆரோக்கியம்", "#F2C14E")] }),
  S(855.0, 863.3, shopS, F(855.0, 863.3, "shop", 1.5, 1.7, 80, 60, 70), { actors: [kshop({ act: "count", mood: "think", moods: [[860.2, "happy"]] })], fx: [tag(855.2, 860.0, 560, 112, "அலமாரி எண்ணிக்கை?"), tag(860.2, 863.3, 560, 112, "விக்குதா?", "#F2C14E")] }),
  S(863.3, 869.3, st, Z(863.3, 869.3), { gfx: [chips(863.4, 160, 130, [[863.5, "ஒவ்வொரு விற்பனையிலும் மிச்சம் எவ்வளவு?", "rupee"], [866.0, "வாடிக்கையாளர் திரும்ப வர்றாங்களா?", "family"]], 1, 480)] }),
  S(869.3, 881.0, ph("sam02b"), KB(869.3, 881.0, 1.0, 1.12, 420, 380), { fx: [tag(870.5, 874.9, 400, 345, "முதல் partnership தோல்வி"), tag(875.4, 881.0, 400, 345, "எந்தத் தொழில்? சொல்லல", "#D9DEE5")], out: fade }),
  // ── CINEMA + LESSON 3 ───────────────────────────────────────────────────────────────────────────────
  S(881.0, 888.6, ph("sam05a", "right"), KC(881.0, 888.6), { fx: [tag(882.7, 888.6, 220, 200, "கதையைத் தானே தேர்ந்தெடுக்க முடியாது")] }),
  S(888.6, 895.9, ph("sam13b", "left"), KC(888.6, 895.9), { fx: [tag(888.8, 890.6, 590, 150, "யாராவது எழுதினதை ஏத்துக்கணும்?"), tag(890.9, 895.9, 590, 150, "Tralala Moving Pictures", "#F2C14E"), tag(893.7, 895.9, 590, 220, "சொந்த production company")] }),
  S(895.9, 905.0, ph("sam17a"), KB(895.9, 905.0, 1.0, 1.1, 400, 400, 220, 210), { gfx: [chips(896.0, 60, 290, [[896.1, "முதல் படம்: சுபம்", "tv"], [898.7, "June 2026: மா இன்டி பங்காரம்", "tv"]], 2, 330)] }),
  S(905.0, 913.9, st, Z(905.0, 913.9), { gfx: [chips(905.2, 160, 100, [[905.3, "ராஜ் நிதிமோரு", "family"], [906.2, "ஹிமாங்க் துவ்வூரு", "family"]], 2, 230)], fx: [tag(907.6, 913.9, 400, 300, "உலக வசூல் எவ்வளவு?", "#F2C14E")] }),
  S(913.9, 927.7, st, Z(913.9, 927.7), { gfx: [{ kind: "bars", at: 914.0, x: 150, y: 60, w: 500, title: "உலக வசூல் (gross)", max: 110, items: [{ at: 914.5, label: "ஒரு box office அறிக்கை", value: 92, show: "~₹92 கோடி" }, { at: 918.9, label: "சமந்தா பதிவு", value: 100, show: "₹100 கோடி+" }] }], fx: [tag(922.2, 927.7, 400, 330, "~₹90-100 கோடி (gross)", "#F2C14E")] }),
  S(927.7, 930.7, st, Z(927.7, 930.7, 1.06, 1.0), { gfx: [verdict(927.8, "Gross வசூல்", "தயாரிப்பாளர் லாபம்", undefined, undefined, 99999)], fx: [tag(928.0, 930.7, 400, 320, "வேற வேற கணக்கு")] }),
  S(930.7, 941.6, cine(true), P(930.7, 941.6, 400, 225, 1.05, 400, 215, 1.14), { fx: [tag(931.0, 938.8, 400, 320, "\"பெண் மையப் படத்துக்கு யார் வருவாங்க?\"", "#D9DEE5"), tag(939.4, 941.6, 400, 320, "அந்தச் சந்தேகம் உடைஞ்சது ✓", "#4CAF7A")], out: fade }),
  S(941.6, 945.8, st, Z(941.6, 945.8), { gfx: [section(941.7, "3", "சம்பளம் vs உடைமை")] }),
  S(945.8, 953.9, st, Z(945.8, 953.9), { gfx: [verdict(945.9, "சம்பளம்: ஒரு வழி", "உடைமை: இன்னொரு வழி", "check", "check", 952.6)], fx: [tag(946.0, 951.0, 400, 330, "வேலை செய்யாத நேரத்துலயும் வருமானம்")] }),
  S(953.9, 956.5, tea(), P(953.9, 956.5, 400, 225, 1.1, 400, 225, 1.02), { actors: [towner(330, { act: "count", mood: "proud" })], fx: [tag(954.1, 956.5, 400, 112, "நம்ம டீக்கடை உதாரணம்", "#F2C14E")], out: whip }),
  S(956.5, 963.6, ph("sam01b", "left"), KC(956.5, 963.6), { gfx: [chips(958.9, 440, 90, [[959.0, "பிரபல நடிகை", "tv"], [960.4, "பணம், Reach", "rupee"]], 1, 300)], fx: [tag(962.3, 963.6, 590, 280, "நமக்கு?", "#E05A47")] }),
  S(963.6, 966.4, hall(), F(963.6, 966.4, "you", 1.6, 1.8, 85, 60, 60), { actors: [you(120, { act: "nod", mood: "think" })], fx: [tag(963.8, 966.4, 520, 112, "உண்மைதான்!")] }),
  S(966.4, 978.4, st, Z(966.4, 978.4), { gfx: [check(966.5, 180, 50, 440, "எடுத்துக்க வேண்டியது: செயல்முறை", [[969.6, "சொந்தப் பிரச்சனை → Idea", "check", "heart"], [972.4, "சரியான Partner", "check", "family"], [974.4, "Data முதல்ல", "check", "test"], [976.4, "தோல்வியிலிருந்து கத்துக்கணும்", "check", "fall"]])] }),
  S(978.4, 982.9, st, Z(978.4, 982.9, 1.08, 1.0), { fx: [tag(978.6, 982.9, 400, 200, "பிரபலமாகத் தேவையில்ல", "#F2C14E")], out: wipe }),
  // ── TAILOR KARTHIK (invented) ───────────────────────────────────────────────────────────────────────
  S(982.9, 991.6, tailor, P(982.9, 991.6, 390, 235, 1.05, 410, 232, 1.15), { actors: [tk({ act: "type", mood: "think", moods: [[985.9, "angry"]] })], fx: [tag(983.1, 985.6, 480, 112, "கார்த்திக்: சென்னை tailor"), tag(985.9, 988.8, 480, 112, "Fit ஆகாத சட்டைகள்!", "#E05A47"), tag(989.0, 991.6, 480, 112, "கற்பனை உதாரணம்", "#D9DEE5")] }),
  S(991.6, 998.0, tailor, P(991.6, 998.0, 400, 235, 1.05, 420, 232, 1.12), { actors: [tk({ phone: "look", mood: "happy" })], gfx: [{ kind: "chat", at: 991.8, x: 470, y: 20, s: 0.72, title: "Fit பிரச்சனை group", msgs: [{ at: 992.4, text: "Fit பிரச்சனையா?", me: true }, { at: 996.0, text: "ஆமா!" }, { at: 996.6, text: "எனக்கும் 🙋" }] } as never] }),
  S(998.0, 1007.0, tailor, F(998.0, 1007.0, "tailor", 1.5, 1.7, 75, 60, 80), { actors: [tk({ act: "type", mood: "happy" })], fx: [tag(998.2, 1001.6, 560, 120, "ஒரு சின்ன batch: 20 சட்டை"), tag(1001.8, 1004.6, 560, 120, "செலவு ₹400 / சட்டை"), tag(1004.7, 1007.0, 560, 120, "விலை ₹900 / சட்டை", "#F2C14E")] }),
  S(1007.0, 1017.2, desk, P(1007.0, 1017.2, 400, 230, 1.05, 400, 225, 1.12), { gfx: [{ kind: "ledger", at: 1007.1, x: 150, y: 40, w: 500, title: "20 சட்டை", rows: [{ at: 1007.3, label: "20 × ₹900", amount: "₹18,000", color: "#2E8B57" }, { at: 1009.9, label: "20 × ₹400", amount: "−₹8,000" }], total: { at: 1011.0, label: "மிச்சம்", amount: "₹10,000", color: "#2E8B57" } } as never], fx: [tag(1012.6, 1017.2, 400, 340, "வாடகை, உழைப்புக்கு முன்: லாபம் இல்ல", "#E05A47")] }),
  S(1017.2, 1028.5, st, Z(1017.2, 1028.5), { gfx: [{ kind: "ring", at: 1018.9, x: 400, y: 180, to: 8, max: 20, dur: 1.8, text: "8 / 20", label: "திரும்ப வந்தவங்க", sub: "= 40%", r: 95 }], fx: [tag(1017.3, 1018.8, 400, 70, "முக்கியமான கேள்வி", "#F2C14E"), tag(1025.1, 1028.5, 400, 366, "உண்மையா இருந்தா → விரிவாக்கலாம்", "#4CAF7A")] }),
  S(1028.5, 1035.4, tailor, P(1028.5, 1035.4, 400, 235, 1.05, 420, 232, 1.12), { actors: [a("tailor", 150, 372, 1.08, { act: "handshake", mood: "laugh" }), a("c2", 420, 372, 1.08, { facing: -1, act: "handshake", mood: "happy" })], fx: [tag(1028.7, 1033.6, 400, 112, "தெரியாதது → நல்ல partner"), tag(1031.6, 1035.4, 400, 170, "அதே pattern, சின்ன அளவுல", "#F2C14E")], out: fade }),
  // four questions
  S(1035.4, 1049.0, st, Z(1035.4, 1049.0), { gfx: [check(1035.6, 170, 50, 460, "Startup கதை கேட்டா: 4 கேள்விகள்", [[1041.1, "1. Revenue-ஆ? லாபமா?", undefined, "rupee"], [1044.1, "2. யார் சொல்றாங்க? Company-ஆ, சுதந்திரக் கணக்கா?", undefined, "test"]])] }),
  S(1049.0, 1062.4, st, Z(1049.0, 1062.4, 1.06, 1.0), { gfx: [check(1049.1, 170, 50, 460, "Startup கதை கேட்டா: 4 கேள்விகள்", [[1049.2, "3. வாடிக்கையாளர் திரும்ப வர்றாங்களா?", undefined, "family"], [1053.5, "4. பிரச்சனையை யார் அனுபவிக்கிறாங்க?", undefined, "heart"]])], fx: [tag(1057.6, 1062.4, 400, 320, "விளம்பரத்துல மயங்க மாட்டீங்க ✓", "#4CAF7A")], out: fade }),
  // ── RECAP ───────────────────────────────────────────────────────────────────────────────────────────
  S(1062.4, 1076.9, st, Z(1062.4, 1076.9), { gfx: [check(1062.6, 170, 40, 460, "உறுதியா தெரிஞ்சது", [[1067.3, "15 endorsements வேண்டாம்", "check", "test"], [1071.8, "Myositis: public-ஆ சொன்னது", "check", "heart"], [1074.9, "Secret Alchemist co-founder", "check", "work"]])] }),
  S(1076.9, 1084.6, st, Z(1076.9, 1084.6, 1.06, 1.0), { gfx: [check(1077.0, 170, 70, 460, "உறுதியா தெரிஞ்சது", [[1077.4, "Jan 2026: $3 million முதலீடு", "check", "rupee"], [1080.6, "Urban Kisaan: பதிவு கணக்கு", "check", "tasks"]])] }),
  S(1084.6, 1092.2, st, Z(1084.6, 1092.2), { gfx: [check(1084.7, 170, 90, 460, "Brand / founders சொன்னது", [[1085.0, "₹120 கோடி revenue", "warn", "test"], [1088.5, "Mile Collective: 51%", "warn", "family"]])] }),
  S(1092.2, 1103.0, st, Z(1092.2, 1103.0), { gfx: [check(1092.3, 170, 60, 460, "இன்னும் தெளிவில்லாதது", [[1092.6, "₹120 கோடியில லாபம் எவ்வளவு?", "cross", "rupee"], [1095.9, "மா இன்டி பங்காரம்: சரியான வசூல்?", "cross", "tv"], [1100.0, "SustainKart: உண்மையில என்ன?", "cross", "work"]])] }),
  S(1103.0, 1108.6, st, Z(1103.0, 1108.6, 1.08, 1.0), { gfx: [chips(1103.2, 140, 160, [[1103.3, "3-ஐயும் பிரிச்சுப் பாருங்க → ஏமாற மாட்டீங்க", "tasks"]], 1, 520)], out: whip }),
  S(1108.6, 1117.9, ph("sam15a", "right"), KC(1108.6, 1117.9), { fx: [tag(1109.2, 1113.2, 220, 160, "மிகப்பெரிய தவறு என்ன?", "#F2C14E"), tag(1113.4, 1117.9, 220, 240, "\"Reach தான் ஜெயிக்க வச்சது\"", "#E05A47")] }),
  S(1117.9, 1127.6, biry, P(1117.9, 1127.6, 400, 230, 1.0, 400, 228, 1.1), { actors: [a("c1", -80, 440, 1.2, { moves: [{ at: 1118, dur: 2.2, x: 160 }], mood: "happy" }), a("c2", 400, 440, 1.2, { act: "take", acts: [[1121, "cheer"]], mood: "laugh" })], fx: [tag(1118.4, 1120.5, 400, 200, "Reach → வாசல் வரை"), tag(1120.7, 1127.6, 400, 200, "திரும்ப வர்றது → Product", "#4CAF7A")] }),
  S(1127.6, 1132.6, st, Z(1127.6, 1132.6), { gfx: [verdict(1127.7, "பிரபலம்", "எண்கள் + தேவை", undefined, "check", 1129.5)], out: fade }),
  // 30-day test
  S(1132.6, 1137.6, st, Z(1132.6, 1137.6), { gfx: [section(1132.7, "30", "நாள் சோதனை")] }),
  S(1137.6, 1148.6, hall(), P(1137.6, 1148.6, 360, 240, 1.08, 390, 238, 1.18), { actors: [you(100, { act: "write", acts: [[1141, "chin"]], mood: "think" })], gfx: [check(1137.7, 430, 60, 360, undefined, [[1137.8, "1. பிரச்சனை: ஒரே வரி", "check", "test"], [1140.9, "2. அதே பிரச்சனை: 10 பேர்", "check", "family"]])] }),
  S(1148.6, 1161.6, hall(), P(1148.6, 1161.6, 380, 240, 1.05, 400, 238, 1.14), { actors: [you(60, { act: "givePacket", acts: [[1155.2, "chin"]], mood: "happy" }), a("c1", 250, 432, 1.25, { facing: -1, act: "take", acts: [[1158.4, "cheer"]], mood: "happy" })], gfx: [check(1148.7, 430, 60, 360, undefined, [[1148.8, "3. சின்ன மாதிரி (பெரிய முதலீடு இல்ல)", "check", "tasks"], [1155.2, "4. திரும்பக் கேக்குறாங்களா?", "check", "family"]])], fx: [tag(1158.4, 1161.6, 600, 320, "= உண்மையான தேவை", "#4CAF7A")] }),
  S(1161.6, 1169.2, st, Z(1161.6, 1169.2), { gfx: [verdict(1161.7, "இப்போ தெரிஞ்சா: இழப்பு குறைவு", "பெரிய முதலீட்டுக்கு அப்புறம்: இழப்பு பெரிசு", "check", "cross", 1164.4)], out: fade }),
  S(1169.2, 1177.4, hall(), P(1169.2, 1177.4, 360, 240, 1.1, 380, 238, 1.18), { actors: [you(120, { act: "chin", mood: "think" })], fx: [tag(1172.6, 1177.4, 520, 112, "முதலீட்டு ஆலோசனை இல்ல", "#D9DEE5"), tag(1174.6, 1177.4, 520, 170, "3 கேள்விகள்", "#F2C14E")] }),
  S(1177.4, 1190.0, st, Z(1177.4, 1190.0), { gfx: [check(1177.5, 160, 60, 480, "உங்களுக்கு 3 கேள்விகள்", [[1177.6, "1. தினமும் தொல்லை எது? யாருக்கு உதவும்?", undefined, "heart"], [1183.8, "2. தெரியாத பகுதி? யார்கிட்ட கத்துக்கலாம்?", undefined, "family"]])] }),
  S(1190.0, 1196.4, st, Z(1190.0, 1196.4, 1.06, 1.0), { gfx: [check(1190.1, 160, 110, 480, "உங்களுக்கு 3 கேள்விகள்", [[1190.2, "3. வேலை செய்யாதப்பவும் வளருதா?", undefined, "clock"]])] }),
  S(1196.4, 1211.5, st, Z(1196.4, 1211.5), { gfx: [chips(1199.0, 100, 70, [[1200.1, "Secret Alchemist", "sun"], [1201.4, "Mile Collective", "run"], [1203.0, "Urban Kisaan", "fiber"], [1204.0, "Nourish You", "food"], [1205.0, "Tralala", "tv"]], 2, 290)], fx: [tag(1207.3, 1211.5, 400, 340, "5 வருஷத்துல எது நிக்கும்?", "#F2C14E")] }),
  S(1211.5, 1217.8, st, Z(1211.5, 1217.8, 1.04, 1.12), { gfx: [big(1211.7, 10, "உங்ககிட்ட இருந்தா எதுல போடுவீங்க?", { prefix: "₹", suffix: " லட்சம்", dur: 1.2 })], fx: [tag(1215.3, 1217.8, 400, 330, "Comment-ல சொல்லுங்க 💬", "#4CAF7A")], out: fade }),
  // ending
  S(1217.8, 1223.8, hall(), P(1217.8, 1223.8, 360, 240, 1.12, 380, 236, 1.2), { actors: [you(120, { phone: "look", mood: "think" })], gfx: [{ kind: "chat", at: 1218.2, x: 450, y: 20, s: 0.82, title: "MNC Brand", msgs: [{ at: 1219.4, text: "பல கோடி offer!" }, { at: 1221.2, text: "வேண்டாம்?", me: true }] } as never] }),
  S(1223.8, 1227.0, ph("sam20a", "right"), KC(1223.8, 1227.0), { fx: [tag(1224.0, 1227.0, 220, 200, "சமந்தா சொன்னாங்க", "#F2C14E")] }),
  S(1227.0, 1235.0, st, Z(1227.0, 1235.0), { gfx: [check(1227.1, 170, 70, 460, "தைரியம் மட்டும் இல்ல", [[1227.2, "சொந்தப் பிரச்சனை → பாதை", "check", "heart"], [1230.2, "தெரியாததை அறிஞ்சவங்களோட", "check", "family"], [1232.6, "சம்பளம் → உடைமை", "check", "rupee"]])] }),
  S(1235.0, 1243.2, ph("sam19a", "left"), KC(1235.0, 1243.2), { gfx: [chips(1235.2, 440, 90, [[1235.3, "வெற்றியும் இருந்துச்சு", "sun"], [1237.3, "சந்தேகமும் இருந்துச்சு", "clock", true]], 1, 320)], fx: [tag(1238.5, 1243.2, 590, 300, "ரெண்டையும் பாக்கணும்", "#F2C14E")], out: dis() }),
  S(1243.2, 1253.24, hall(), P(1243.2, 1253.24, 400, 240, 1.05, 400, 236, 1.12), { actors: [you(0, { act: "wave", mood: "happy", lookAt: [[1243.3, "cam"]] }), a("c1", 140, 432, 1.25, { act: "wave", mood: "laugh" }), a("c3", 280, 432, 1.25, { act: "cheer", mood: "happy" })], gfx: [chips(1243.4, 470, 50, [[1244.3, "Share பண்ணுங்க", "family"], [1249.8, "Subscribe: Pakka Stories", "heart"], [1250.9, "நன்றி, வணக்கம் 🙏", "sun"]], 1, 300)] }),
];

// Fixes from the owner's reviews, applied to every shot: seated people get an ordinary chair (not behind desks, where the
// desk hides the seat), stay upright; shots that carry text lock the camera; still listeners nod once in long shots.
const DESKS = ["podcast", "perfumeLab", "packRoom", "boardroom", "tailorShop", "clinic", "kirana", "teaStreet"];
const fixShot = (s: CineShot): CineShot => {
  const behindDesk = DESKS.includes(s.set.name);
  const seated = (s.actors ?? []).filter((x) => (x.seated || x.sit?.some(([, v]) => v === 1)) && !behindDesk);
  const chairs = s.props?.some((p) => p.kind === "chair") ? [] : seated.map((x) => ({ kind: "chair", x: x.x + 80 * (x.scale ?? 1.25), floor: x.floor ?? 432, s: x.scale ?? 1.25 }));
  const text = (s.gfx?.length ?? 0) > 0 || (s.fx ?? []).some((e) => e.kind === "label");
  const alive = (x: CineActor): CineActor => (!x.act && !x.acts && !x.moves && !x.speak && !x.seated && !x.phone && s.end - s.start > 3.5 ? { ...x, acts: [[s.start + (s.end - s.start) * 0.45, "nod"], [s.start + (s.end - s.start) * 0.45 + 1.3, undefined]] } : x);
  return { ...s, props: [...chairs, ...(s.props ?? [])] as CineShot["props"], actors: s.actors?.map((x) => alive({ ...x, seatLean: 0.15 })), handheld: text ? 0 : s.handheld };
};
export const SAM2_SHOTS: CineShot[] = SAM2_RAW.map((s, i) => autoPlaceLabels(fixShot({ ...s, cam: (cams as Record<string, CamKey[]>)[i] ?? s.cam }), 1.45, 60));
