import type { CineShot } from "../cine/CineVideo";
import type { CamKey, CineActor } from "../cine/timeline";
import type { Set6 } from "../cine/sets6";
import type { Gfx3, Icon } from "../cine/gfx3";
import cams from "./cams.json";
import { autoPlaceLabels } from "../cine/autoplace";

// COCONUT-SHELL INVESTIGATION (9:40, 221 cues): one shell, five hands, who actually earns? Fast cut (a new visual every
// 3-5 s), a five-stage tracker that lights up as the case moves, worked sums on a ledger. Every number on screen is
// spoken in the narration; "உதாரண கணக்கு" sums stay labelled as examples; claims from companies stay "சொல்றாங்க".
// BEAT MAP
//   0-35     HOOK: ₹28/kg for the shell you bin (was ₹5) → factories struggling → who earns? → 5 stages, verdict at the end
//   35-75    RULES: shell not coir; coconut ₹58-60/kg so shell ≈ half; filter beads + gold; TN #1; 100+ makers; examples ≠ guarantee
//   75-139   1 COLLECTOR: van + space; hotels, tea shops, oil mills, halls; ₹28→30 = ₹2; speed: 5000 kg × ₹3 − 6000 = 9000; wet = less
//   139-214  2 CRAFT: under ₹5000 (said), 200 × ₹60, ₹3.5 cr (said), 40% export, 110+ items, ₹300 bowl gag, 1000 × 60, cracks, sets own price
//   214-275  3 POWDER: buyers; pause-and-think sum 30 + 6 ≈ 38; powder 20-50; 45 → 7, 50 → 12, 35 → loss; ₹1/kg = ₹1000/t; machine; ₹15 → ₹23
//   275-368  4 CHARCOAL: 1000 kg → 300-330 kg; price 28,000/t → 70,000 → 100-103/kg; 30,000 in, 30-34,000 out ≈ nothing; rules; units shut
//   368-449  5 ACTIVATED CARBON: steam > 1000°C, pores; filter, gold; ₹60-110 / 200-300 / export 200+; awards; 10% yield; ₹300 of shell; ₹2.75 cr
//   449-528  VERDICT: investment ladder, scorecard, price falls to ₹20?, price-takers vs price-setters → the craft maker wins
//   528-580  ACTION: three phone calls, three mistakes, the shell in your bin, comment question, subscribe, examples ≠ guarantee
type X = Partial<CineShot>;
const P = (t0: number, t1: number, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): CamKey[] => [{ at: t0, x: x0, y: y0, z: z0 }, { at: t1, x: x1, y: y1, z: z1 }];
const F = (t0: number, t1: number, on: string, z0: number, z1: number, dy = 90, dx0 = 0, dx1 = 0): CamKey[] => [{ at: t0, on, z: z0, dy, dx: dx0 }, { at: t1, on, z: z1, dy, dx: dx1 }];
const Z = (t0: number, t1: number, z0 = 1.0, z1 = 1.07, x0 = 392, x1 = 408) => P(t0, t1, x0, 215, z0, x1, 220, z1);
const S = (start: number, end: number, set: Set6, cam: CamKey[], x: X = {}): CineShot => ({ start, end, set, cam, ...x } as CineShot);
const a = (who: string, x: number, floor: number, scale: number, o: Partial<CineActor> = {}): CineActor => ({ who, x, floor, scale, ...o });
const tag = (at: number, until: number, x: number, y: number, text: string, color = "#F2C14E") => ({ kind: "label" as const, at, until, x, y, text, color, s: 0.85, pill: true });
const whip = { kind: "whip" as const, dur: 0.35 }, dis = (dur = 0.5) => ({ kind: "dissolve" as const, dur }), wipe = { kind: "wipe" as const, dur: 0.5 }, fade = { kind: "fade" as const, dur: 0.6 };
const chips = (at: number, x: number, y: number, items: [number, string, Icon, boolean?][], cols = 1, w = 290): Gfx3 => ({ kind: "chips", at, x, y, cols, w, items: items.map(([t, text, icon, bad]) => ({ at: t, text, icon, bad })) });
const section = (at: number, n: string, title: string): Gfx3 => ({ kind: "section", at, x: 400, y: 200, n, title });
const verdict = (at: number, left: string, right: string, lm: "check" | "cross" | undefined, rm: "check" | "cross" | undefined, markAt: number): Gfx3 => ({ kind: "verdict", at, x: 70, y: 150, w: 660, left, right, leftMark: lm, rightMark: rm, markAt });
const check = (at: number, x: number, y: number, w: number, title: string | undefined, rows: [number, string, ("check" | "warn" | "cross")?, Icon?][]): Gfx3 => ({ kind: "checklist", at, x, y, w, title, rows: rows.map(([t, text, mark, icon]) => ({ at: t, text, mark, icon })) });
const big = (at: number, to: number, label: string, o: Partial<{ prefix: string; suffix: string; dec: number; x: number; y: number; s: number; dur: number; until: number }> = {}): Gfx3 => ({ kind: "bigNum", at, x: o.x ?? 400, y: o.y ?? 200, to, label, prefix: o.prefix, suffix: o.suffix, dec: o.dec, s: o.s ?? 1.05, dur: o.dur ?? 1.0, until: o.until } as Gfx3);
const bars = (at: number, title: string, max: number, items: [number, string, number, string, string?][], y = 50): Gfx3 => ({ kind: "bars", at, x: 140, y, w: 520, title, max, items: items.map(([t, label, value, show, color]) => ({ at: t, label, value, show, color })) });
const ledger = (at: number, title: string, rows: [number, string, string, string?][], total?: [number, string, string, string?], x = 110, w = 580) => ({ kind: "ledger", at, x, y: 34, w, title, rows: rows.map(([t, label, amount, color]) => ({ at: t, label, amount, color })), total: total && { at: total[0], label: total[1], amount: total[2], color: total[3] } }) as never;
const STAGES: { label: string; icon: Icon }[] = [{ label: "சேகரிப்பு", icon: "truck" }, { label: "கைவினை", icon: "bowl" }, { label: "பொடி", icon: "powder" }, { label: "கரி", icon: "fire" }, { label: "Carbon", icon: "carbon" }];
const tracker = (at: number, active: [number, number][], o: Partial<Gfx3> = {}): Gfx3 => ({ kind: "stages", at, x: 60, y: 40, w: 680, items: STAGES, active, ...o } as Gfx3);

const st: Set6 = { name: "studio" }, desk: Set6 = { name: "notebookDesk" } as Set6, hall: Set6 = { name: "homeHall" } as Set6, street: Set6 = { name: "colonyStreet" } as Set6;
const yard = (wet = false): Set6 => ({ name: "shellYard", macro: wet ? "wet" : undefined }), craft: Set6 = { name: "craftShop" }, mill: Set6 = { name: "powderMill" };
const kiln = (shut = false): Set6 => ({ name: "kilnYard", shut }), carbon: Set6 = { name: "carbonPlant" }, board: Set6 = { name: "boardroom" } as Set6;
const macro = (m: Set6["macro"] = "shell"): Set6 => ({ name: "shellMacro", macro: m });
const tea: Set6 = { name: "teaStreet", sign: "டீக்கடை" } as Set6, shop: Set6 = { name: "kirana", sign: "கேரளா கடை" } as Set6;

const you = (x: number, o: Partial<CineActor> = {}) => a("you", x, 432, 1.25, o);
const col = (x: number, o: Partial<CineActor> = {}) => a("col", x, 440, 1.2, o);
const maker = (x = 160, o: Partial<CineActor> = {}) => a("maker", x, 372, 1.08, o);
const miller = (x = 20, o: Partial<CineActor> = {}) => a("miller", x, 440, 1.22, o);
const kman = (x = 470, o: Partial<CineActor> = {}) => a("kman", x, 440, 1.2, o);
const mgr = (x = 60, o: Partial<CineActor> = {}) => a("mgr", x, 440, 1.22, o);
const TRUCK = (x = 330, load = true) => ({ kind: "truck", x, floor: 446, s: 4.2, load }) as never;

export const SHELL_RAW: CineShot[] = [
  // ── HOOK ────────────────────────────────────────────────────────────────────────────────────────────
  S(0, 3.4, macro(), P(0, 3.4, 400, 230, 1.18, 400, 220, 1.02), { gfx: [big(0.8, 28, "ஒரு கிலோ தேங்காய் ஓடு", { prefix: "₹", x: 400, y: 110, s: 0.9 })], fx: [tag(0.3, 3.4, 600, 330, "கேரளா")] }),
  S(3.4, 7.3, street, P(3.4, 7.3, 360, 245, 1.12, 400, 240, 1.22), { props: [{ kind: "dustbin", x: 520, floor: 436, s: 3.2 } as never], actors: [you(250, { act: "point", acts: [[5.2, "shrug"]], mood: "happy", moods: [[5.4, "shock"]] })], fx: [tag(4.0, 7.3, 300, 112, "நீங்க குப்பையில போடுற அதே ஓடு!")] , out: whip }),
  S(7.3, 11.5, st, Z(7.3, 11.5), { gfx: [bars(7.4, "ஓடு விலை (ஒரு கிலோ)", 30, [[7.6, "கொஞ்ச மாசம் முன்னாடி", 5, "₹5", "#9AA5B1"], [9.7, "இப்போ கேரளாவில", 28, "₹28", "#F2C14E"]])] }),
  S(11.5, 14.6, kiln(), P(11.5, 14.6, 400, 220, 1.0, 420, 215, 1.1), { actors: [kman(500, { act: "facepalm", mood: "sad" })], fx: [tag(11.6, 14.6, 300, 112, "ஆனா Twist!", "#E05A47")] , out: whip }),
  S(14.6, 18.9, carbon, P(14.6, 18.9, 380, 230, 1.05, 400, 228, 1.14), { actors: [mgr(60, { act: "handsOnHead", mood: "shock" })], fx: [tag(14.7, 18.9, 480, 112, "கரி, கார்பன் ஃபேக்டரிகள் திணறுது", "#E05A47")] }),
  S(18.9, 24.9, st, Z(18.9, 24.9, 1.08, 1.0), { sprites: [{ model: "coin", x: 400, y: 230, size: 120, at: 19.0, anim: "pop", speed: 0.5 }] as never, fx: [tag(19.0, 22.4, 400, 90, "குப்பைக்கே காசு... லாபம் இல்ல?"), tag(22.5, 24.9, 400, 340, "யாருதான் சம்பாதிக்கிறாங்க?", "#E05A47"), { kind: "question", at: 21.4, x: 560, y: 180, s: 0.8 }] }),
  S(24.9, 31.3, st, Z(24.9, 31.3), { gfx: [tracker(25.0, [[25.4, 0], [26.0, 1], [26.6, 2], [27.2, 3], [27.8, 4]]), chips(27.0, 110, 210, [[27.0, "முதலீடு", "rupee"], [28.0, "வருமானம்", "sun"], [29.3, "கையில நிக்கிறது", "tasks"], [30.6, "Risk", "heart", true]], 2, 280)] }),
  S(31.3, 35.3, st, Z(31.3, 35.3, 1.0, 1.08), { gfx: [tracker(31.3, [[31.3, 4]], { winner: undefined })], fx: [tag(31.6, 35.3, 400, 250, "கடைசியில யார் ஜெயிக்கிறாங்க?", "#F2C14E"), { kind: "question", at: 32.6, x: 400, y: 330, s: 0.8 }], out: whip }),
  S(35.3, 39.0, st, Z(35.3, 39.0, 1.1, 1.0), { fx: [tag(35.4, 39.0, 400, 200, "நீங்க நினைக்கிற ஆள் இல்ல!", "#E05A47")] }),
  // ── RULES ───────────────────────────────────────────────────────────────────────────────────────────
  S(39.0, 42.7, macro(), P(39.0, 42.7, 400, 225, 1.0, 400, 222, 1.08), { gfx: [chips(39.1, 40, 40, [[39.2, "விதி 1", "test"], [40.4, "நார் இல்ல", "fiber", true], [41.2, "கெட்டியான ஓடு", "shell"]], 1, 250)] }),
  S(42.7, 49.7, st, Z(42.7, 49.7), { gfx: [bars(42.8, "ஒரு கிலோ விலை", 62, [[42.9, "தேங்காய்", 60, "₹58-60"], [45.8, "ஓடு", 28, "₹28 ≈ பாதி", "#F2C14E"]])] }),
  S(49.7, 53.5, st, Z(49.7, 53.5, 1.06, 1.0), { fx: [tag(49.8, 53.5, 400, 200, "ஏன் இவ்வளவு demand?", "#F2C14E"), { kind: "question", at: 50.4, x: 400, y: 300, s: 0.8 }] }),
  S(53.5, 58.0, macro("filter"), P(53.5, 58.0, 400, 220, 1.0, 400, 215, 1.1), { gfx: [chips(53.6, 40, 60, [[53.6, "Water filter கருப்பு மணிகள்", "filter"], [55.8, "தங்கச் சுரங்கம்", "gold"]], 1, 260)] }),
  S(58.0, 63.7, st, Z(58.0, 63.7), { gfx: [big(58.4, 1, "தேங்காய் உற்பத்தி: தமிழ்நாடு", { prefix: "#", dur: 0.6 })] }),
  S(63.7, 68.5, board, P(63.7, 68.5, 400, 235, 1.02, 410, 232, 1.1), { actors: [a("p1", 10, 372, 1.08, { act: "talkHand", mood: "happy" }), a("p2", 170, 372, 1.08, { act: "nod", mood: "happy" }), a("p3", 330, 372, 1.08, { act: "clap", mood: "laugh" })], gfx: [big(64.0, 100, "கோவை: கரி, கார்பன் makers", { suffix: "+", x: 630, y: 130, s: 0.6 })] }),
  S(68.5, 75.1, st, Z(68.5, 75.1), { gfx: [section(68.6, "2", "விதி: உதாரண கணக்கு"), chips(71.0, 150, 300, [[71.1, "புரிய வைக்க", "test"], [72.9, "Guarantee இல்ல", "rupee", true]], 2, 250)], out: wipe }),
  // ── 1. COLLECTOR ────────────────────────────────────────────────────────────────────────────────────
  S(75.1, 80.3, yard(), P(75.1, 80.3, 380, 230, 1.0, 420, 228, 1.1), { props: [TRUCK(360)], actors: [col(80, { act: "liftBag", mood: "happy" })], gfx: [tracker(75.2, [[75.3, 0]], { y: 20, w: 680 })], fx: [tag(77.4, 80.3, 220, 240, "முதலீடு: ஒரு வண்டி + இடம்")] }),
  S(80.3, 84.9, tea, P(80.3, 84.9, 400, 225, 1.05, 380, 228, 1.12), { actors: [a("towner", 330, 365, 1.05, { act: "givePacket", mood: "happy" }), col(40, { act: "take", mood: "happy" })], gfx: [chips(80.5, 560, 100, [[80.5, "ஹோட்டல்", "food"], [81.2, "டீக்கடை", "food"], [81.9, "எண்ணெய் ஆலை", "work"], [82.6, "கல்யாண மண்டபம்", "family"]], 1, 210)], out: whip }),
  S(84.9, 89.6, st, Z(84.9, 89.6), { gfx: [chips(85.0, 120, 110, [[85.2, "கோவை", "street"], [86.0, "பொள்ளாச்சி", "street"], [86.8, "காங்கேயம்", "street"], [87.4, "பேராவூரணி", "street"]], 2, 270)], fx: [tag(87.8, 89.6, 400, 320, "தேங்காய் அதிகம் = இன்னும் ஈஸி", "#4CAF7A")] }),
  S(89.6, 95.8, tea, P(89.6, 95.8, 380, 225, 1.05, 410, 225, 1.14), { actors: [you(-40, { act: "talkHand", speak: [[90, 95]], mood: "happy" }), a("towner", 340, 365, 1.05, { act: "shrug", acts: [[93.6, "point"]], mood: "happy", lookAt: [[89.7, "you"]] })], fx: [tag(90.0, 93.4, 400, 112, "\"ஓட்டை என்ன பண்றீங்க?\""), tag(93.6, 95.8, 400, 112, "முதல் customer இங்கேயே!", "#4CAF7A")] }),
  S(95.8, 98.6, hall, F(95.8, 98.6, "you", 1.6, 1.8, 85, 60, 60), { actors: [you(140, { act: "chin", mood: "think" })], fx: [tag(96.8, 98.6, 540, 112, "கையில எவ்வளவு நிக்கும்?")], out: whip }),
  S(98.6, 104.3, desk, P(98.6, 104.3, 400, 228, 1.04, 400, 224, 1.1), { gfx: [ledger(98.7, "கேரளா கடைக்காரர் (ஒரு கிலோ)", [[100.3, "வாங்குறது", "₹28"], [101.8, "விக்கிறது", "₹30", "#2E8B57"]], [104.3, "மிஞ்சுறது", "₹2", "#C1121F"])] }),
  S(104.3, 108.1, shop, P(104.3, 108.1, 400, 225, 1.05, 400, 222, 1.12), { actors: [a("kshop", 300, 365, 1.05, { act: "shrug", mood: "sad" })], fx: [tag(104.5, 106.8, 400, 330, "ஒன்னும் இல்ல!", "#E05A47"), tag(107.0, 108.1, 400, 330, "வெறும் ₹2")] , out: whip }),
  S(108.1, 110.1, tea, F(108.1, 110.1, "tw", 1.6, 1.8, 80, 50, 60), { actors: [a("tw", 330, 365, 1.05, { act: "serve", mood: "laugh" })], fx: [tag(108.2, 110.1, 560, 120, "ஒரு டீ கூட வராது!"), { kind: "cross", at: 108.8, x: 560, y: 200, s: 0.7 }] }),
  S(110.1, 113.4, yard(), P(110.1, 113.4, 360, 230, 1.06, 440, 228, 1.0), { props: [TRUCK(420)], actors: [col(-120, { moves: [{ at: 110.2, dur: 2.6, x: 300, run: true }], act: "liftBag", mood: "happy" })], fx: [tag(110.3, 113.4, 300, 112, "பலம்: SPEED ⚡", "#4CAF7A")] }),
  S(113.4, 122.0, desk, P(113.4, 122.0, 400, 228, 1.04, 400, 224, 1.1), { gfx: [ledger(113.5, "உதாரண கணக்கு", [[113.6, "நாளைக்கு 200 கிலோ → மாசம்", "5000 கிலோ"], [115.5, "கிலோவுக்கு ₹3", "₹15,000", "#2E8B57"], [118.2, "வண்டி, ஆள் செலவு", "−₹6,000"]], [120.4, "நிக்கிறது", "₹9,000", "#2E8B57"], 100, 600)] }),
  S(122.0, 128.2, hall, P(122.0, 128.2, 360, 240, 1.1, 380, 238, 1.2), { actors: [you(120, { phone: "look", mood: "think", moods: [[125.8, "confused"]] })], fx: [tag(123.1, 125.7, 540, 112, "\"5 வாங்கி 12-க்கு விக்கலாம்\""), tag(125.8, 128.2, 540, 112, "விலை ஏறுறதுக்கு முந்தின கதை!", "#E05A47")] }),
  S(128.2, 133.4, macro("wet"), P(128.2, 133.4, 400, 225, 1.0, 400, 220, 1.1), { fx: [tag(128.4, 133.4, 400, 112, "ஈரம் + நார் = விலை குறையும்", "#E05A47"), tag(131.6, 133.4, 400, 340, "உஷார்!")] , out: whip }),
  S(133.4, 139.7, st, Z(133.4, 139.7), { gfx: [verdict(133.5, "Safe பிசினஸ்", "சின்ன லாபம்", "check", "cross", 135.2)], fx: [tag(133.6, 135.0, 400, 100, "தீர்ப்பு")] , out: dis() }),
  // ── 2. CRAFT ────────────────────────────────────────────────────────────────────────────────────────
  S(139.7, 144.8, craft, P(139.7, 144.8, 390, 232, 1.0, 410, 230, 1.08), { actors: [maker(30, { act: "inspect", mood: "happy" })], gfx: [tracker(139.8, [[139.8, 0], [142.0, 1]], { x: 296, y: 268, w: 490 })], fx: [tag(139.9, 142.0, 280, 112, "கிலோ இல்ல, பீஸ் கணக்கு!")] }),
  S(144.8, 150.4, craft, F(144.8, 150.4, "maker", 1.5, 1.7, 80, 70, 80), { actors: [maker(170, { act: "wipe", mood: "proud" })], fx: [tag(144.9, 147.8, 560, 120, "ஓட்டுக்கு உயிர் கொடுக்கிறவர்"), tag(148.3, 150.4, 560, 120, "₹5000-க்கும் கம்மி முதலீடு (சொல்றாங்க)")] }),
  S(150.4, 154.3, craft, P(150.4, 154.3, 400, 230, 1.06, 400, 230, 1.0), { actors: [maker(140, { act: "pack", mood: "happy" })], gfx: [{ kind: "packStack", at: 150.6, x: 560, y: 340, n: 200, per: 20, label: "முதல் ஆர்டர்: 200 பீஸ் × ₹60" } as never] }),
  S(154.3, 160.6, st, Z(154.3, 160.6), { gfx: [big(155.0, 3.5, "வருஷ வருமானம் (நிறுவனம் சொல்றாங்க)", { prefix: "₹", suffix: " கோடி", dec: 1, dur: 1.2 })], fx: [tag(158.0, 160.6, 400, 330, "வாங்குறவங்க: ஹோட்டல்...")] }),
  S(160.6, 165.5, craft, P(160.6, 165.5, 390, 232, 1.0, 410, 230, 1.08), { actors: [maker(150, { act: "givePacket", mood: "happy" })], gfx: [chips(160.6, 470, 250, [[160.7, "மெழுகுவர்த்தி", "sun"], [161.7, "Ice cream கம்பெனிகள்", "bowl"]], 1, 290)] }),
  S(165.5, 172.8, st, Z(165.5, 172.8), { gfx: [{ kind: "donut", at: 165.6, x: 190, y: 230, r: 100, title: "வருமானம்", segs: [{ at: 163.5, v: 40, label: "~40% Export (சொல்றாங்க)", color: "#D6AE62" }] }, chips(168.4, 560, 210, [[168.5, "110+ பொருட்கள்", "bowl"]], 1, 200)], fx: [tag(170.0, 172.8, 400, 70, "ஒரே கடைய நம்பாம பல வழி", "#4CAF7A")] }),
  S(172.8, 181.1, craft, P(172.8, 181.1, 400, 232, 1.04, 400, 230, 1.12), { actors: [maker(20, { act: "showBook", mood: "happy" }), a("cust", 240, 372, 1.08, { facing: -1, act: "shrug", acts: [[178.6, "facepalm"]], mood: "shock", moods: [[178.6, "angry"]] })], fx: [tag(173.0, 176.0, 400, 112, "இதுல comedy!", "#F2C14E"), tag(176.0, 181.1, 400, 112, "\"₹300?! தேங்காயே இதைவிட மலிவு!\"", "#E05A47")] }),
  S(181.1, 186.7, st, Z(181.1, 186.7), { gfx: [{ kind: "splitBar", at: 181.2, x: 140, y: 200, w: 520, total: "₹300 கிண்ணம்", states: [{ at: 181.3, segs: [{ v: 6, label: "ஓடு: சில ₹", color: "#8B5A2B" }, { v: 64, label: "உழைப்பு", color: "#D6AE62" }, { v: 30, label: "டிசைன்", color: "#4CAF7A" }] }] } as never] }),
  S(186.7, 195.2, desk, P(186.7, 195.2, 400, 228, 1.04, 400, 224, 1.1), { gfx: [ledger(186.8, "உதாரண கணக்கு", [[186.9, "மாசம் 1000 பீஸ் × ₹60", "₹60,000", "#2E8B57"], [190.0, "பொருள், ஆள், டெலிவரி", "செலவு"]], [193.8, "நிக்கும்", "₹20,000", "#2E8B57"])] }),
  S(195.2, 202.5, macro("crack"), P(195.2, 202.5, 400, 225, 1.0, 400, 220, 1.1), { fx: [tag(195.3, 198.3, 400, 112, "சிக்கல்: வெயில்ல நேரா காய வச்சா?"), tag(198.4, 202.5, 400, 112, "ஓடு வெடிச்சுடும்!", "#E05A47"), tag(201.3, 202.5, 400, 340, "முதல் 2-3 மாசம் உடைச்சுதான் கத்துக்குவாங்க")] }),
  S(202.5, 208.6, st, Z(202.5, 208.6), { gfx: [verdict(202.6, "திறமை", "Market இல்லன்னா: காசு இல்ல", "check", "cross", 205.2)] }),
  S(208.6, 214.6, craft, F(208.6, 214.6, "maker", 1.5, 1.7, 80, 70, 80), { actors: [maker(170, { act: "cheer", acts: [[212, "point"]], mood: "laugh" })], fx: [tag(208.7, 211.8, 560, 120, "ஓடு விலைக்கு பயம் இல்ல"), tag(211.9, 214.6, 560, 120, "விலையை இவரே fix பண்றார்!", "#4CAF7A")], out: whip }),
  // ── 3. POWDER ───────────────────────────────────────────────────────────────────────────────────────
  S(214.6, 220.3, st, Z(214.6, 220.3), { gfx: [tracker(214.7, [[214.7, 1], [215.8, 2], [216.6, 3], [217.4, 4]], { y: 60 })], fx: [tag(214.7, 217.6, 400, 260, "பொறுங்க!", "#E05A47"), tag(217.8, 220.3, 400, 260, "அடுத்த 3 பேருக்கு ஓடு விலை தான் உயிர்")] }),
  S(220.3, 227.2, mill, P(220.3, 227.2, 380, 230, 1.0, 420, 228, 1.1), { actors: [miller(10, { act: "liftBag", mood: "happy" })], gfx: [chips(220.4, 520, 30, [[220.5, "பிளைவுட்", "work"], [221.6, "பசை", "test"], [223.5, "கொசுவர்த்தி", "fire"], [224.4, "ஊதுபத்தி", "sun"]], 1, 230)], fx: [tag(220.4, 227.2, 300, 112, "3. ஓட்டை அரைக்கிறவர்")] }),
  S(227.2, 232.3, st, Z(227.2, 232.3, 1.06, 1.0), { gfx: [{ kind: "wallClock", at: 227.3, x: 400, y: 180, from: 10, to: 10.1, dur: 4 } as never], fx: [tag(227.4, 232.3, 400, 330, "⏸ வீடியோவை நிறுத்தி யோசிங்க!", "#F2C14E")] }),
  S(232.3, 241.6, desk, P(232.3, 241.6, 400, 228, 1.04, 400, 224, 1.1), { gfx: [ledger(232.4, "பொடி: ஒரு கிலோ", [[232.5, "ஓடு", "₹30"], [234.0, "தூசி, கரண்ட், ஆள், பை", "₹6"]], [238.8, "செலவு கிட்டத்தட்ட", "₹38", "#C1121F"])] }),
  S(241.6, 254.6, st, Z(241.6, 254.6), { gfx: [check(241.7, 160, 40, 480, "பொடி விலை ₹20 – ₹50", [[245.2, "₹45-க்கு வித்தா → ₹7 நிக்கும்", "check", "rupee"], [247.4, "₹50-ன்னா → ₹12", "check", "rupee"], [248.7, "வாங்குறவர் ₹35 தான்னு பேரம் → நஷ்டம்", "cross", "rupee"]])] }),
  S(254.6, 260.9, st, Z(254.6, 260.9, 1.1, 1.0), { gfx: [big(255.0, 1000, "கிலோவுல ₹1 மாறினா → டன்னுக்கு", { prefix: "₹", dur: 1.0 })], out: whip }),
  S(260.9, 267.8, mill, P(260.9, 267.8, 380, 236, 1.02, 390, 238, 1.1), { actors: [miller(400, { act: "point", mood: "think", facing: -1 })], fx: [tag(261.0, 264.0, 270, 112, "Machine: ₹35,000 – ₹1,35,000"), tag(264.0, 267.8, 270, 112, "வாங்குறவர் confirm → அப்புறம் Machine", "#4CAF7A")] }),
  S(267.8, 271.7, desk, P(267.8, 271.7, 400, 228, 1.08, 400, 224, 1.02), { gfx: [ledger(267.9, "உதாரணம்", [[267.9, "ஓடு நேரடியா", "₹15"]], [268.3, "கிலோவுக்கு நிக்கும்", "₹23", "#2E8B57"])] }),
  S(271.7, 275.2, mill, F(271.7, 275.2, "miller", 1.6, 1.8, 85, 60, 70), { actors: [miller(60, { act: "facepalm", mood: "sad" })], fx: [tag(271.8, 275.2, 540, 112, "இவரே திணறறாரு...", "#E05A47")], out: wipe }),
  // ── 4. CHARCOAL ─────────────────────────────────────────────────────────────────────────────────────
  S(275.2, 281.1, kiln(), P(275.2, 281.1, 400, 220, 1.0, 420, 218, 1.1), { actors: [kman(480, { act: "lift", mood: "think" })], gfx: [tracker(275.3, [[275.3, 3]], { y: 20 })], fx: [tag(277.5, 281.1, 300, 250, "4. ஓட்டை எரிச்சு கரியாக்குறவர்", "#F2C14E")] }),
  S(281.1, 288.5, st, Z(281.1, 288.5), { gfx: [bars(281.2, "எரிச்சா என்ன நிக்கும்?", 1250, [[281.3, "ஓடு", 1000, "1000 கிலோ"], [284.3, "கரி", 330, "300-330 கிலோ", "#9AA5B1"]])] }),
  S(288.5, 294.8, kiln(), F(288.5, 294.8, "kman", 1.5, 1.7, 85, 60, 70), { actors: [kman(480, { act: "count", mood: "shock" })], fx: [tag(288.6, 294.8, 300, 112, "3 ஓடு → 1 கிலோ கரி தான்!", "#E05A47")] }),
  S(294.8, 307.0, st, Z(294.8, 307.0), { gfx: [bars(294.9, "கரி விலையும் ஏறியிருக்கு (ஒரு டன்)", 104000, [[297.6, "2024", 28000, "₹28,000"], [302.5, "2025 ஏப்ரல்", 70000, "₹70,000", "#F2C14E"], [307.0, "இப்போ", 103000, "₹100-103/கிலோ", "#E05A47"]])] }),
  S(307.0, 323.3, desk, P(307.0, 323.3, 400, 228, 1.02, 400, 224, 1.12), { gfx: [ledger(311.0, "1000 கிலோ ஓடு (உதாரணம்)", [[311.1, "ஓடு வாங்க", "−₹30,000"], [314.8, "கரி வித்தா", "₹30,000 – 34,000", "#2E8B57"]], [318.6, "கையில நிக்கிறது", "≈ ஒண்ணுமில்ல", "#C1121F"])] }),
  S(323.3, 332.1, kiln(), P(323.3, 332.1, 400, 220, 1.04, 420, 218, 1.12), { actors: [kman(480, { act: "handsOnHead", mood: "cry" })], fx: [tag(323.4, 327.2, 300, 112, "எரிபொருள், ஆள், Permission-க்கு முன்னாடி!"), tag(327.3, 332.1, 300, 112, "மிஞ்சுறது: புகையும் தலைவலியும் 😵", "#E05A47")] }),
  S(332.1, 336.3, st, Z(332.1, 336.3), { gfx: [big(332.4, 1000, "ஓடு +₹1/கிலோ → டன்னுக்கு போயிடும்", { prefix: "−₹", dur: 0.8 })] }),
  S(336.3, 345.3, desk, P(336.3, 345.3, 400, 228, 1.04, 400, 224, 1.1), { gfx: [ledger(336.4, "ஓடு ₹20 ஆனா (உதாரணம்)", [[336.5, "அதே 1000 கிலோ", "₹20,000"]], [340.6, "நின்னுச்சு", "₹10,000", "#2E8B57"])], out: dis() }),
  S(345.3, 350.4, kiln(true), P(345.3, 350.4, 400, 220, 1.0, 400, 218, 1.08), { fx: [tag(345.4, 350.4, 400, 112, "ஓடு கிடைக்காம சில யூனிட்டுகள் மூடல்", "#E05A47")] }),
  S(350.4, 360.0, kiln(), P(350.4, 360.0, 360, 225, 1.04, 300, 225, 1.12), { gfx: [check(350.5, 400, 40, 380, "வீட்டு பின்னாடி தொழில் இல்ல", [[352.1, "குடியிருப்பிலிருந்து 1 km", "warn", "street"], [354.6, "புகை சுத்தம் Machine", "warn", "fire"], [356.6, "பழைய குழி முறை ✗", "cross", "test"]])] }),
  S(360.0, 368.2, st, Z(360.0, 368.2), { gfx: [tracker(360.1, [[360.1, 3], [366.2, 4]], { y: 60 })], fx: [tag(360.2, 366.0, 400, 270, "கரி செய்றவருக்கே ஒன்னும் இல்லன்னா...?", "#E05A47"), tag(366.2, 368.2, 400, 270, "ஐந்தாவது ஆளு!")], out: whip }),
  // ── 5. ACTIVATED CARBON ─────────────────────────────────────────────────────────────────────────────
  S(368.2, 375.0, carbon, P(368.2, 375.0, 380, 228, 1.0, 420, 226, 1.1), { actors: [mgr(40, { act: "point", mood: "proud" })], fx: [tag(368.4, 371.0, 460, 112, "5. Activated Carbon", "#F2C14E"), tag(371.0, 375.0, 460, 112, "1000°C+ நீராவியில சூடாக்கினா...")] }),
  S(375.0, 384.9, st, Z(375.0, 384.9, 1.0, 1.1), { gfx: [{ kind: "pores", at: 375.1, x: 400, y: 200, r: 130, dur: 3 } as Gfx3], fx: [tag(375.4, 378.8, 400, 375, "Sponge மாதிரி கோடிக்கணக்கான நுண்துளைகள்"), tag(378.9, 384.9, 400, 375, "அழுக்கையும் நச்சையும் இழுத்துக்கும்", "#4CAF7A")] }),
  S(384.9, 388.2, macro("filter"), P(384.9, 388.2, 400, 220, 1.06, 400, 216, 1.0), { gfx: [chips(385.0, 40, 60, [[385.0, "Water filter", "filter"], [385.8, "தங்கச் சுரங்கம்", "gold"]], 1, 240)] }),
  S(388.2, 398.6, st, Z(388.2, 398.6), { gfx: [bars(388.3, "இவருக்கு ரேட் நல்லா இருக்கு (ஒரு கிலோ)", 300, [[391.2, "சாதாரண தரம்", 110, "₹60-110"], [393.6, "உயர் தரம்", 300, "₹200-300", "#F2C14E"], [394.6, "Export average", 200, "₹200+", "#4CAF7A"]])] }),
  S(398.6, 404.9, carbon, P(398.6, 404.9, 400, 228, 1.02, 400, 226, 1.1), { actors: [mgr(40, { act: "cheer", mood: "laugh" })], gfx: [chips(398.7, 450, 60, [[398.8, "திருப்பூர்", "work"], [399.8, "திருநெல்வேலி", "work"], [400.8, "கோவை", "work"], [401.9, "Export National Award", "gold"]], 1, 290)] }),
  S(404.9, 407.3, st, Z(404.9, 407.3, 1.1, 1.0), { fx: [tag(405.0, 407.3, 400, 200, "இவர்தான் ஜெயிக்கிறவரா?", "#F2C14E"), { kind: "question", at: 405.6, x: 400, y: 300, s: 0.8 }], out: whip }),
  S(407.3, 417.0, board, P(407.3, 417.0, 400, 235, 1.02, 410, 232, 1.1), { actors: [a("mgr", 300, 372, 1.08, { act: "talkHand", speak: [[407.4, 416.8]], mood: "think" })], fx: [tag(407.4, 411.8, 400, 112, "Jacobi கம்பெனி அதிகாரி (2023)"), tag(411.9, 417.0, 400, 112, "பாரம்பரிய முறை: 10% தான் கார்பன்", "#E05A47")] }),
  S(417.0, 422.8, st, Z(417.0, 422.8), { gfx: [bars(417.1, "ஒரு கிலோ கார்பனுக்கு", 13, [[417.2, "ஓடு", 10, "10 கிலோ", "#8B5A2B"], [419.0, "கார்பன்", 1, "1 கிலோ", "#F2C14E"]])] }),
  S(422.8, 428.3, st, Z(422.8, 428.3, 1.06, 1.0), { gfx: [chips(422.9, 160, 160, [[423.0, "கரும்பு → சர்க்கரை", "fiber"], [425.5, "சக்கை நிறைய, சாறு கொஞ்சம்", "water"]], 1, 480)] }),
  S(428.3, 436.0, desk, P(428.3, 436.0, 400, 228, 1.04, 400, 224, 1.1), { gfx: [ledger(428.4, "ஒரு கிலோ கார்பன்", [[428.5, "10 கிலோ ஓடு × ₹30", "₹300", "#C1121F"]], [432.5, "விலையை விட", "அதிகம்!", "#C1121F"])] }),
  S(436.0, 443.4, carbon, P(436.0, 443.4, 370, 236, 1.0, 385, 238, 1.06), { actors: [mgr(470, { act: "nod", mood: "think", facing: -1 })], gfx: [chips(436.1, 40, 60, [[436.2, "அதிக மகசூல் டெக்னாலஜி", "sun"], [437.8, "சொந்த ஓடு supply", "truck"]], 1, 300)], fx: [tag(439.0, 443.4, 220, 260, "இவங்க மட்டும் தாக்கு புடிக்கிறாங்க", "#4CAF7A")] }),
  S(443.4, 449.6, st, Z(443.4, 449.6), { gfx: [big(443.8, 2.75, "சின்ன ஆலை முதலீடு (திட்ட அறிக்கை)", { prefix: "≈ ₹", suffix: " கோடி", dec: 2, dur: 1.2 })], fx: [tag(446.5, 449.6, 400, 330, "Permission: மாதக்கணக்கு", "#E05A47")], out: fade }),
  // ── VERDICT ─────────────────────────────────────────────────────────────────────────────────────────
  S(449.6, 456.0, st, Z(449.6, 456.0), { gfx: [section(449.7, "!", "விசாரணை முடிஞ்சது")], fx: [tag(452.5, 456.0, 400, 320, "நீங்க மனசுல வச்ச ஆள் யாரு?", "#F2C14E")] }),
  S(456.0, 472.1, st, Z(456.0, 472.1, 1.0, 1.08), { gfx: [check(456.1, 160, 30, 480, "முதலீட்ட வரிசையா பாருங்க", [[456.8, "கைவினை: ₹5000-க்கும் கம்மி (சொல்றாங்க)", "check", "bowl"], [459.3, "சேகரிப்பு: ஒரு வண்டி", "check", "truck"], [461.8, "பொடி: Machine ₹35,000-ல இருந்து", "warn", "powder"], [466.3, "கரி: Permission, புகை Machine", "warn", "fire"], [469.6, "கார்பன்: ≈ ₹2.75 கோடி", "cross", "carbon"]])] }),
  S(472.1, 478.6, st, Z(472.1, 478.6, 1.1, 1.0), { fx: [tag(472.2, 478.6, 400, 200, "முதலீடு ↑  லாபம் ✗  Risk ↑", "#E05A47")] }),
  S(478.6, 495.4, st, Z(478.6, 495.4), { gfx: [tracker(478.7, [[478.7, 0], [481.6, 1], [485.2, 2], [488.3, 3], [490.9, 4]], { y: 30, notes: [{ at: 479.9, i: 0, text: "Safe", color: "#9AA5B1" }, { at: 481.6, i: 1, text: "லாபம் ✓", color: "#4CAF7A" }, { at: 485.3, i: 2, text: "Buyer?", color: "#E05A47" }, { at: 488.3, i: 3, text: "≈ ஜீரோ", color: "#E05A47" }, { at: 490.9, i: 4, text: "Risk ↑", color: "#E05A47" }] })], fx: [tag(478.7, 481.5, 400, 300, "மார்க் போடுறேன்!", "#F2C14E")] }),
  S(495.4, 508.1, st, Z(495.4, 508.1), { gfx: [verdict(495.5, "கரி: மறுபடியும் ₹10,000", "சேகரிப்பாளர்: அடி!", "check", "cross", 506.4)], fx: [tag(495.6, 500.7, 400, 100, "ஓடு விலை ₹20-க்கு இறங்கிட்டா?", "#F2C14E")] }),
  S(508.1, 516.7, yard(), P(508.1, 516.7, 400, 228, 1.0, 420, 226, 1.08), { props: [TRUCK(380)], actors: [col(60, { act: "handsOnHead", mood: "sad" })], fx: [tag(509.0, 515.0, 300, 112, "Life = கையில இல்லாத ஒரு நம்பர்", "#E05A47"), tag(515.0, 516.7, 300, 112, "அப்போ காசு யாருக்கு?", "#F2C14E")], out: whip }),
  S(516.7, 521.6, st, Z(516.7, 521.6), { gfx: [verdict(516.8, "விலையை ஏத்துக்கிறவங்க: நசுங்குறாங்க", "விலை சொல்றவங்க: ஜெயிக்கிறாங்க", "cross", "check", 519.0)] }),
  S(521.6, 528.8, craft, P(521.6, 528.8, 400, 232, 1.08, 400, 230, 1.0), { actors: [maker(30, { act: "cheer", mood: "laugh" })], gfx: [tracker(521.7, [[521.7, 1]], { x: 296, y: 268, w: 490, winner: { at: 524.2, i: 1 } })], fx: [tag(521.8, 528.8, 300, 112, "தானே விலை சொல்றவர் 🏆", "#4CAF7A")] }),
  // ── ACTION ──────────────────────────────────────────────────────────────────────────────────────────
  S(528.8, 534.7, macro("chain"), P(528.8, 534.7, 400, 225, 1.0, 400, 222, 1.06), { fx: [tag(528.9, 534.7, 400, 100, "ஒரே ஓடு, எந்த கையில இருக்குங்கிறதுல தான் மதிப்பு", "#F2C14E")] }),
  S(534.7, 547.5, hall, P(534.7, 547.5, 360, 240, 1.06, 390, 236, 1.16), { actors: [you(80, { phone: "call", mood: "think", moods: [[541.8, "happy"]] })], gfx: [check(534.8, 430, 40, 360, "முதலீட்டுக்கு முன்: 3 Phone calls", [[535.8, "ஒரு ஹோட்டல்", "check", "phone"], [536.6, "ஒரு கரி யூனிட்", "check", "phone"], [537.9, "ஒரு கார்பன் ஆலை", "check", "phone"]])], fx: [tag(539.5, 545.0, 640, 360, "விலை? எவ்வளவு? யாருக்கு?", "#F2C14E")] }),
  S(547.5, 557.3, st, Z(547.5, 557.3), { gfx: [check(547.6, 160, 60, 480, "ஆரம்பிக்கிறவங்க பண்ற 3 தப்பு", [[549.0, "Machine முதல்ல, வாங்குறவர் அப்புறம்", "cross", "work"], [552.0, "பழைய கணக்கை நம்பி இறங்குறது", "cross", "clock"], [553.0, "Permission, rules கடைசியில", "cross", "test"]])] }),
  S(557.3, 567.2, street, P(557.3, 567.2, 380, 245, 1.08, 400, 240, 1.18), { props: [{ kind: "dustbin", x: 520, floor: 436, s: 3.2 } as never], actors: [you(250, { act: "stop", acts: [[560.9, "chin"]], mood: "think", moods: [[564.7, "happy"]] })], gfx: [chips(560.9, 460, 40, [[561.0, "கிண்ணம்", "bowl"], [561.8, "பொடி", "powder"], [562.6, "கரி", "fire"], [564.7, "Water filter", "filter"]], 1, 200)] }),
  S(567.2, 574.7, st, Z(567.2, 574.7), { fx: [tag(567.3, 570.3, 400, 160, "உங்க ஊர்ல ஓடு இன்னைக்கு கிலோ என்ன விலை?", "#F2C14E"), tag(570.4, 574.7, 400, 240, "Comment-ல சொல்லுங்க 💬", "#4CAF7A")], sprites: [{ model: "coin", x: 400, y: 330, size: 80, at: 567.4, anim: "pop", speed: 0.5 }] as never }),
  S(574.7, 580.0, hall, P(574.7, 580.0, 400, 240, 1.04, 400, 236, 1.1), { actors: [you(80, { act: "wave", mood: "happy", lookAt: [[574.8, "cam"]] }), col(300, { act: "wave", mood: "laugh" })], gfx: [chips(574.8, 470, 50, [[574.8, "Subscribe", "heart"], [576.5, "கணக்குகள் உதாரணம் தான்", "test"], [577.3, "லாபம் Guarantee இல்ல", "rupee", true]], 1, 300)] }),
];

// Owner-review fixes on every shot: upright chairs for sitters (not behind desks), locked camera on text shots,
// listeners nod once in longer shots; then labels are auto-placed clear of faces, signs and graphics.
const DESKS = ["boardroom", "craftShop", "kirana", "teaStreet"];
const fixShot = (s: CineShot): CineShot => {
  const behindDesk = DESKS.includes(s.set.name);
  const seated = (s.actors ?? []).filter((x) => (x.seated || x.sit?.some(([, v]) => v === 1)) && !behindDesk);
  const chairs = s.props?.some((p) => p.kind === "chair") ? [] : seated.map((x) => ({ kind: "chair", x: x.x + 80 * (x.scale ?? 1.25), floor: x.floor ?? 432, s: x.scale ?? 1.25 }));
  const text = (s.gfx?.length ?? 0) > 0 || (s.fx ?? []).some((e) => e.kind === "label");
  const alive = (x: CineActor): CineActor => (!x.act && !x.acts && !x.moves && !x.speak && !x.seated && !x.phone && s.end - s.start > 3.5 ? { ...x, acts: [[s.start + (s.end - s.start) * 0.45, "nod"], [s.start + (s.end - s.start) * 0.45 + 1.3, undefined]] } : x);
  return { ...s, props: [...chairs, ...(s.props ?? [])] as CineShot["props"], actors: s.actors?.map((x) => alive({ ...x, seatLean: 0.15 })), handheld: text ? 0 : s.handheld };
};
export const SHELL_SHOTS: CineShot[] = SHELL_RAW.map((s, i) => autoPlaceLabels(fixShot({ ...s, cam: (cams as Record<string, CamKey[]>)[i] ?? s.cam }), 1.45, 60));
