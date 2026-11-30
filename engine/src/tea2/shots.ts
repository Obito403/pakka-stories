// Video 2 (take 2): "₹15 டீ கணக்கு" — visual-first version (characters + motion graphics, minimal text).
// Times are seconds in tea2-voice.wav, taken from the SRT. Scene space is 800 x 450; keep elements above y≈390 (subtitles).
import type { Shot, Actor } from "../story/shots";
import type { Fx, Step, Kind } from "../story/Fx";

const m = (x: number, extra: Partial<Actor> = {}): Actor => ({ who: "murugesan", x, scale: 1.3, floor: 440, ...extra });
const fx = (kind: Kind, at: number, x: number, y: number, extra: Partial<Fx> = {}): Fx => ({ kind, at, x, y, ...extra });
const tag = (text: string, at: number, x: number, y: number, extra: Partial<Fx> = {}) => fx("tag", at, x, y, { text, ...extra });
const lab = (text: string, at: number, x: number, y: number, extra: Partial<Fx> = {}) => fx("label", at, x, y, { text, ...extra });
const ctr = (value: number, at: number, x: number, y: number, extra: Partial<Fx> = {}) => fx("counter", at, x, y, { value, ...extra });

// The ₹15 glass that drains as each cost is taken out
const COSTS: Step[] = [
  { at: 68.0, value: 15 },
  { at: 95.7, value: 10.4, icon: "milk", label: "−₹4.60" },
  { at: 110.6, value: 8.8, icon: "teaPowder", label: "−₹1.60" },
  { at: 113.6, value: 8.4, icon: "sugar", label: "−₹0.40" },
  { at: 154.6, value: 7.4, icon: "gas", label: "−₹1.00" },
  { at: 181.0, value: 7.0, icon: "brokenCup", label: "−₹0.40" },
  { at: 208.6, value: 5.5, icon: "note", label: "−₹1.50" },
  { at: 238.6, value: 0.5, icon: "angryShop", label: "−₹5.00" },
];
const meter = (at: number, x = 615, y = 245): Fx => ({ kind: "cupMeter", at, x, y, steps: COSTS, max: 15, anim: at > 68.5 ? "none" : "pop" });

const RECAP: Step[] = [
  { at: 516.4, value: 15 },
  { at: 521.0, value: 10.4, icon: "milk", label: "−₹4.60" },
  { at: 523.6, value: 8.8, icon: "teaPowder", label: "−₹1.60" },
  { at: 525.2, value: 8.4, icon: "sugar", label: "−₹0.40" },
  { at: 526.4, value: 7.4, icon: "gas", label: "−₹1.00" },
  { at: 527.6, value: 7.0, icon: "brokenCup", label: "−₹0.40" },
  { at: 530.4, value: 5.5, icon: "note", label: "−₹1.50" },
  { at: 532.2, value: 0.5, icon: "angryShop", label: "−₹5.00" },
];

export const TEA2_SHOTS: Shot[] = [
  // ---------- Hook: ₹15 × 400 = ₹6,000 … but only ₹200 left ----------
  { start: 0, end: 4.95, set: "teaStall", actors: [m(300, { act: "pour", mood: "happy" })],
    fx: [tag("₹15", 0.2, 150, 110, { s: 1.3 }), lab("☕ × 400", 1.7, 150, 180), ctr(6000, 2.9, 150, 250, { s: 1.2 }), fx("notePile", 3.2, 150, 320, { n: 6 })] },
  { start: 4.95, end: 15.88, set: "studio", actors: [m(570, { moods: [[4.95, "think"], [12.2, "shock"], [14.7, "confused"]], acts: [[12.2, "handsOnHead"], [14.7, "shrug"]] })],
    fx: [
      fx("shop", 5.6, 120, 90, { s: 0.7 }), fx("note", 6.6, 230, 90, { s: 0.7 }), fx("milk", 7.6, 340, 90, { s: 0.6 }), fx("gas", 8.6, 450, 90, { s: 0.6 }),
      fx("minus", 9.3, 60, 90),
      ctr(6000, 4.95, 290, 240, { s: 2, dur: 0.1, until: 10.2, anim: "none" }),
      ctr(200, 10.2, 290, 240, { s: 2, from: 6000, dur: 3 }),
      fx("coinPile", 13.2, 290, 315, { n: 3 })] },
  // Follow one cup: milk packet → kettle → glass → your hand
  { start: 15.88, end: 23.42, set: "studio",
    fx: [fx("milk", 16.2, 110, 210, { s: 1.1 }), fx("path", 17.2, 160, 210, { to: [290, 210], dur: 1 }), fx("kettle", 18.3, 350, 210, { s: 1.1 }),
      fx("path", 19.3, 410, 210, { to: [530, 210], dur: 1 }), fx("glass", 20.3, 590, 210, { s: 1.8 }), fx("magnifier", 21.7, 630, 180, { s: 1.4, loop: "float" })] },
  // Real news vs example numbers
  { start: 23.42, end: 37.92, set: "studio", actors: [m(570, { moods: [[23.4, "think"], [30.8, "happy"]], acts: [[25.4, "point"], [29, undefined], [34, "chin"]], facing: -1 })],
    fx: [fx("newspaper", 25.5, 200, 130, { s: 1.3 }),
      fx("milk", 26.0, 70, 270, { s: 0.55 }), fx("teaPowder", 26.8, 140, 270, { s: 0.55 }), fx("gas", 27.6, 210, 270, { s: 0.55 }), fx("arrowUp", 28.4, 280, 270, { s: 0.5 }), fx("shop", 29.4, 350, 270, { s: 0.55 }),
      fx("check", 31.0, 290, 110, { s: 0.8 }),
      fx("calc", 34.2, 470, 140, { s: 1.2 }), fx("question", 35.2, 470, 270, { s: 0.6, loop: "float" })] },

  // ---------- Meet Murugesan ----------
  { start: 37.92, end: 46.89, set: "teaStall",
    actors: [{ who: "cust1", x: 20, scale: 1.25, floor: 470, cup: true, mood: "happy" }, { who: "cust3", x: 130, scale: 1.25, floor: 470, cup: true, mood: "happy" },
      m(380, { walkIn: { from: 820, at: 38.0, dur: 2.2 }, facing: -1, mood: "happy", acts: [[40.4, "wave"], [43.5, undefined]] })],
    fx: [lab("முருகேசன் அண்ணன்", 39.6, 230, 38, { s: 0.7 }), fx("sparkle", 40.2, 690, 60, { s: 0.8 })] },
  { start: 46.89, end: 52.76, set: "teaStall",
    actors: [{ who: "cust2", x: 30, scale: 1.25, floor: 470, cup: true, mood: "happy" }, { who: "helper", x: 150, scale: 1.1, floor: 465, mood: "happy", cup: true }, m(400, { act: "pour", mood: "happy" })],
    fx: [ctr(400, 50.0, 150, 70, { text: "☕ ", dur: 2 }), fx("clock", 50.2, 280, 70, { s: 0.6, text: "/ நாள்" })] },
  { start: 52.76, end: 63.46, set: "studio",
    fx: [tag("₹15", 52.9, 120, 140, { s: 1.2 }), lab("×", 53.6, 210, 140), fx("cupStack", 54.4, 290, 300, { n: 400, dur: 1.2 }),
      fx("equals", 56.4, 370, 160), ctr(6000, 56.7, 520, 160, { s: 1.4 }), fx("notePile", 57.0, 500, 260, { n: 5 }),
      fx("calendar", 58.0, 670, 110, { s: 0.8, text: "30" }), ctr(180000, 58.4, 670, 220, { s: 1 }), fx("notePile", 58.8, 670, 320, { n: 12 })] },
  { start: 63.46, end: 70.19, set: "studioGreen", actors: [m(40, { mood: "laugh", acts: [[63.5, "cheer"], [65.2, "count"]] })],
    fx: [fx("coin", 64.2, 330, 200, { s: 1.6, loop: "pulse" }), tag("₹15", 64.8, 330, 100), fx("minus", 67.6, 440, 200), meter(68.0)] },

  // ---------- Milk ----------
  { start: 70.19, end: 100.99, set: "studio",
    actors: [m(20, { moods: [[70.2, "think"], [85, "happy"], [95.7, "shock"], [98, "sad"]], acts: [[70.3, "point"], [74, undefined], [92.5, "chin"], [95.7, "facepalm"], [97.5, undefined]] })],
    fx: [meter(70.19),
      fx("milk", 70.4, 290, 190, { s: 1.3, until: 85, loop: "float" }),
      fx("newspaper", 73.9, 430, 110, { s: 0.8, until: 85 }), tag("₹65 / L", 77.5, 440, 200, { until: 85 }),
      fx("arrowUp", 80.8, 360, 100, { s: 0.6, until: 85, loop: "pulse" }),
      fx("litre", 85.3, 268, 200, { s: 1.3 }), lab("→", 86.3, 342, 200),
      ...Array.from({ length: 14 }).map((_, i) => fx("glass", 87 + i * 0.15, 370 + (i % 7) * 25, i < 7 ? 175 : 225, { s: 0.45 })),
      lab("14", 89.5, 445, 280),
      tag("₹4.60 / ☕", 92.8, 445, 340)] },

  // ---------- Tea powder + sugar ----------
  { start: 100.99, end: 121.0, set: "studio",
    actors: [m(20, { moods: [[101, "think"], [113.6, "sad"], [117.4, "shock"]], acts: [[101, "point"], [104, undefined], [117.4, "facepalm"], [119.5, undefined]] })],
    fx: [meter(100.99),
      fx("teaPowder", 101.1, 290, 190, { s: 1.2, until: 107 }), fx("newspaper", 102.4, 430, 110, { s: 0.8, until: 107 }), tag("₹640 / Kg", 104.4, 440, 200, { until: 107 }),
      fx("spoon", 107.2, 300, 180, { s: 1.2 }), tag("2.5 g", 107.8, 300, 90), tag("₹1.60", 109.2, 440, 180),
      fx("sugar", 112.2, 300, 300, { s: 0.9 }), tag("₹0.40", 112.6, 440, 300)] },

  // ---------- Guess what's left ----------
  { start: 121.0, end: 134.05, set: "studio",
    actors: [m(20, { moods: [[121, "think"], [124.4, "confused"]], acts: [[124.4, "chin"]] })],
    fx: [meter(121.0),
      fx("gas", 121.2, 280, 130, { s: 0.8 }), fx("note", 121.7, 390, 130, { s: 0.8 }), fx("shop", 122.2, 500, 130, { s: 0.8 }),
      tag("₹5 ?", 128.1, 265, 280), tag("₹3 ?", 129.2, 400, 280), fx("question", 130.3, 525, 280, { s: 0.8, loop: "float" })] },

  // ---------- Gas ----------
  { start: 134.05, end: 171.3, set: "studio",
    actors: [m(20, { moods: [[134, "think"], [137, "shock"], [154.6, "sad"], [165.6, "sad"]], acts: [[134.2, "point"], [137, undefined], [165.6, "facepalm"], [168, undefined]] })],
    fx: [meter(134.05),
      fx("gas", 134.2, 280, 190, { s: 1.3, until: 157 }),
      fx("newspaper", 135.2, 440, 100, { s: 0.8, until: 142.5 }), fx("arrowUp", 137.2, 362, 160, { s: 0.6, loop: "pulse", until: 142.5 }), tag("+₹993", 140.0, 470, 190, { until: 142.5 }),
      tag("₹3,237", 142.7, 440, 160, { until: 146.8 }),
      fx("calendar", 147.0, 420, 120, { s: 0.8, text: "8 நாள்", until: 154.3 }), ctr(3200, 149.2, 430, 240, { text: "☕ ", until: 154.3 }),
      tag("₹1 / ☕", 154.4, 430, 190, { until: 157 }),
      fx("drum", 157.2, 420, 200, { s: 1.3 }), fx("fire", 157.4, 420, 300, { s: 0.6 })] },

  // ---------- Wastage ----------
  { start: 171.3, end: 186.2, set: "studio",
    actors: [m(20, { moods: [[171.3, "think"], [173.6, "sad"]], acts: [[176.8, "shrug"], [180, undefined]] })],
    fx: [meter(171.3),
      fx("milk", 173.6, 290, 150, { s: 0.9, loop: "shake" }), fx("puddle", 175.4, 420, 250, { s: 1.1 }), fx("brokenCup", 176.9, 300, 290, { s: 1 }),
      tag("₹0.40 / ☕", 180.5, 440, 120)] },

  // ---------- Notice: ₹8 gone, ₹7 left — "not bad?" — wait ----------
  { start: 186.2, end: 196.6, set: "studioGreen",
    actors: [m(330, { moods: [[186.2, "think"], [193.6, "proud"], [195.3, "think"]], acts: [[186.3, "point"], [189, undefined], [193.6, "nod"], [195.3, "stop"]] })],
    fx: [meter(186.2), fx("milk", 187.6, 80, 110, { s: 0.5 }), fx("teaPowder", 187.9, 150, 110, { s: 0.5 }), fx("sugar", 188.2, 220, 110, { s: 0.5 }), fx("gas", 188.5, 290, 110, { s: 0.5 }),
      ctr(-8, 189.0, 180, 200, { s: 1.4, from: 0 })] },

  // ---------- Helper's salary ----------
  { start: 196.6, end: 215.48, set: "teaStall",
    actors: [m(30, { moods: [[196.6, "think"], [208.6, "sad"]], acts: [[200.2, "point"], [203, undefined]] }),
      { who: "helper", x: 290, scale: 1.15, floor: 450, mood: "happy", cup: true, facing: -1, walkIn: { from: 820, at: 197.5, dur: 2.4 } }],
    fx: [meter(196.6, 640, 245), tag("₹600 / நாள்", 205.0, 215, 36), lab("÷ 400 ☕", 207.0, 255, 95, { s: 0.8 })] },

  // ---------- The villain: rent ----------
  { start: 215.48, end: 219.4, set: "studioRed", actors: [m(40, { mood: "shock", act: "handsOnHead" })],
    fx: [fx("angryShop", 215.6, 470, 210, { s: 2.2, loop: "shake" })] },
  { start: 219.4, end: 245.06, set: "studioRed",
    actors: [m(20, { moods: [[219.4, "think"], [229.5, "shock"], [238.6, "shock"], [241.1, "sad"]], acts: [[229.5, "handsOnHead"], [232, undefined]] })],
    fx: [meter(219.4), fx("angryShop", 219.5, 300, 300, { s: 0.9, loop: "shake" }),
      fx("newspaper", 219.8, 440, 100, { s: 0.8, until: 226 }), tag("₹200 / sq.ft", 222.5, 400, 190, { until: 228.8 }),
      tag("₹60,000 / மாசம்", 229.0, 360, 150, { until: 231.5 }),
      fx("calendar", 231.7, 380, 110, { s: 0.7, text: "÷ 30", until: 236.1 }), ctr(2000, 233.4, 400, 200, { until: 236.1 }),
      lab("÷ 400 ☕", 236.3, 420, 150, { until: 241 })] },
  { start: 245.06, end: 249.83, set: "studioRed", actors: [m(40, { mood: "cry" })],
    fx: [fx("coin", 245.2, 430, 200, { s: 0.7, loop: "pulse" }), lab("50 பைசா", 246.0, 430, 290, { color: "#FF6B6B" })] },

  // ---------- ₹6,000 in, ₹200 left ----------
  { start: 249.83, end: 259.91, set: "studio", actors: [m(570, { mood: "cry" })],
    fx: [fx("coinPile", 250.0, 420, 320, { n: 3 }), ctr(200, 250.4, 420, 220),
      fx("notePile", 255.2, 160, 300, { n: 12 }), ctr(6000, 255.3, 160, 150), fx("arrowDown", 256.8, 290, 230, { s: 0.6, rot: -90, color: "#E63946" })] },
  { start: 259.91, end: 265.88, set: "studio", actors: [m(570, { mood: "sad", act: "shrug" })],
    fx: [fx("plus", 260.0, 120, 200), fx("bill", 260.6, 210, 200, { s: 1 }), fx("broom", 262.0, 330, 200, { s: 1 }), fx("note", 263.6, 460, 200, { s: 1 }), fx("cross", 264.0, 460, 270, { s: 0.6 })] },
  { start: 265.88, end: 277.27, set: "studio",
    fx: [ctr(180000, 266.0, 230, 110, { until: 272.5 }), fx("notePile", 266.2, 230, 260, { n: 14, until: 272.5 }),
      ctr(6000, 268.6, 560, 110, { until: 272.5, color: "#FF6B6B" }), fx("coinPile", 268.8, 560, 290, { n: 4, until: 272.5 }),
      fx("coinsGrid", 272.7, 400, 220, { s: 1.4, total: 100, n: 3 }), tag("₹100", 273.0, 170, 220), lab("→ ₹3", 275.2, 640, 220, { color: "#FF6B6B" })] },

  // ---------- Vada, bajji ----------
  { start: 277.27, end: 286.69, set: "teaStall",
    actors: [{ who: "cust1", x: 20, scale: 1.2, floor: 470, cup: true, mood: "happy" }, m(240, { mood: "happy", acts: [[280.2, "point"], [284, undefined]] })],
    fx: [fx("plate", 280.4, 450, 236, { s: 0.85 }), fx("plate", 281.8, 530, 236, { s: 0.85 }), fx("sparkle", 282.5, 490, 200, { s: 0.6 })] },

  // ---------- So how do shops survive? Prices went up ----------
  { start: 286.69, end: 303.51, set: "studio",
    actors: [m(570, { moods: [[286.7, "confused"], [289.4, "happy"]], acts: [[289.4, "point"], [291.5, undefined]], facing: -1 })],
    fx: [fx("bulb", 289.4, 400, 90, { s: 0.8, until: 292.4 }),
      fx("newspaper", 292.7, 400, 80, { s: 0.7 }),
      fx("glass", 294.5, 110, 200, { s: 0.9 }), tag("₹12", 295.0, 220, 200), fx("arrowUp", 297.0, 310, 200, { s: 0.45, rot: 90 }), tag("₹15", 297.6, 400, 200, { color: "#FF9F80" }),
      fx("glass", 298.6, 110, 310, { s: 0.9, value: 0.6 }), tag("₹15", 299.2, 220, 310), fx("arrowUp", 300.6, 310, 310, { s: 0.45, rot: 90 }), tag("₹20", 301.2, 400, 310, { color: "#FF9F80" })] },
  { start: 303.51, end: 310.07, set: "studio", actors: [m(570, { mood: "sad", acts: [[303.6, "shake"], [307.5, "shrug"]], facing: -1 })],
    fx: [fx("calendar", 303.6, 200, 170, { text: "3 வருஷம்" }), fx("milk", 305.6, 340, 120, { s: 0.6 }), fx("gas", 306.0, 430, 120, { s: 0.6 }), fx("shop", 306.4, 520, 120, { s: 0.6 }),
      fx("arrowUp", 306.8, 430, 240, { s: 0.8, loop: "pulse" })] },

  // ---------- The same math at ₹12 ----------
  { start: 310.07, end: 335.84, set: "studio",
    actors: [m(20, { moods: [[310, "think"], [317.8, "happy"], [323.3, "shock"], [328, "cry"]], acts: [[328.1, "handsOnHead"]] })],
    fx: [tag("₹12", 310.2, 300, 90, { until: 320.4 }), fx("minus", 314.7, 380, 90, { until: 320.4 }), tag("₹8", 315.0, 450, 90, { color: "#FFB4A2", until: 320.4 }),
      fx("equals", 317.6, 520, 90, { until: 320.4 }), tag("₹4", 317.8, 600, 90, { color: "#C9E4CA", until: 320.4 }),
      fx("cupStack", 320.6, 300, 330, { n: 400, dur: 1, until: 327.9 }), lab("× ₹4", 321.4, 420, 200, { until: 327.9 }), ctr(1600, 321.8, 590, 200, { color: "#9BE89B", until: 327.9 }),
      fx("shop", 323.4, 400, 300, { s: 0.6, until: 327.9 }), fx("note", 323.8, 480, 300, { s: 0.6, until: 327.9 }), ctr(-2600, 324.6, 620, 300, { until: 327.9 }),
      ctr(-1000, 328.1, 450, 160, { s: 1.6 }), fx("calendar", 333.2, 330, 300, { s: 0.7, text: "30" }), ctr(-30000, 333.4, 520, 300, { s: 1.1 })] },

  // ---------- Just ₹3 difference ----------
  { start: 335.84, end: 351.99, set: "studioGreen",
    actors: [m(570, { moods: [[335.8, "think"], [342.6, "shock"], [347.9, "laugh"]], acts: [[339.9, "shrug"], [342.6, undefined], [347.9, "cheer"]] })],
    fx: [tag("₹12", 336.4, 160, 100), tag("₹15", 337.0, 400, 100), lab("+₹3", 338.0, 280, 50, { color: "#C9E4CA", s: 0.9 }),
      fx("coin", 340.0, 280, 190, { s: 0.45, until: 342.5 }),
      fx("notePile", 343.0, 180, 240, { n: 12 }), ctr(36000, 343.6, 380, 210, { s: 1.3, color: "#9BE89B" }),
      lab("நஷ்டம்", 348.1, 150, 340, { color: "#FF6B6B", s: 0.9 }), fx("arrowUp", 349.0, 290, 340, { s: 0.45, rot: 90 }), lab("லாபம்", 349.6, 420, 340, { color: "#9BE89B", s: 0.9 })] },

  // ---------- Slow days ----------
  { start: 351.99, end: 367.68, set: "teaRain", actors: [m(240, { mood: "sad", acts: [[357.7, "shake"], [361, undefined]] })],
    fx: [fx("cloud", 357.8, 150, 90, { s: 1 }), fx("shop", 361.0, 720, 110, { s: 0.7 }), fx("sparkle", 361.3, 720, 60, { s: 0.6 }),
      fx("cupStack", 362.2, 120, 330, { n: 250, dur: 1 }), fx("cupStack", 362.4, 60, 330, { n: 400, dur: 1, color: "#999" })] },
  { start: 367.68, end: 383.36, set: "studio", actors: [m(570, { moods: [[367.7, "think"], [380, "cry"]], acts: [[380.1, "facepalm"]] })],
    fx: [tag("₹7 / ☕", 368.0, 150, 90), fx("cupStack", 371.2, 140, 330, { n: 250, dur: 1 }), ctr(1750, 371.8, 290, 200, { color: "#9BE89B" }),
      fx("note", 375.3, 450, 110, { s: 0.6 }), fx("shop", 375.6, 520, 110, { s: 0.6 }), ctr(-2600, 376.6, 485, 200),
      ctr(-850, 380.1, 360, 310, { s: 1.5 })] },
  { start: 383.36, end: 394.25, set: "studio", actors: [m(570, { mood: "sad", acts: [[383.4, "shake"], [389.2, "facepalm"]] })],
    fx: [fx("clock", 383.5, 300, 180, { s: 1.4 }), fx("shop", 384.6, 140, 330, { s: 0.6, loop: "float" }), fx("note", 385.2, 460, 330, { s: 0.6, loop: "float" }),
      fx("cloud", 389.3, 140, 110, { s: 0.6 }), fx("sparkle", 390.0, 460, 110, { s: 0.6 })] },

  // ---------- Target ₹20,000 / month: how many cups? ----------
  { start: 394.25, end: 417.83, set: "studio", actors: [m(570, { moods: [[394.3, "think"], [405.9, "happy"]], acts: [[394.3, "chin"], [405.9, undefined], [414.6, "point"]], facing: -1 })],
    fx: [fx("target", 394.4, 250, 170, { s: 1.4, until: 405.7 }), tag("₹20,000 / மாசம்", 396.6, 250, 310, { until: 400.8 }), tag("₹667 / நாள்", 401.0, 250, 310, { until: 405.7 }),
      fx("cupStack", 406.0, 230, 350, { n: 400, dur: 1, color: "#ccc", text: "இப்போ 400" }), fx("cupStack", 408.6, 400, 350, { n: 470, dur: 1.2, text: "470" }),
      lab("+70", 414.6, 400, 100, { color: "#9BE89B" })] },
  { start: 417.83, end: 431.23, set: "studio", actors: [m(570, { moods: [[417.8, "think"], [422, "shock"]], acts: [[425.7, "handsOnHead"], [428.7, "nod"]] })],
    fx: [fx("cupStack", 417.9, 90, 358, { s: 0.8, n: 470, dur: 0.8, text: "₹15 → 470" }), fx("cupStack", 418.3, 230, 358, { s: 0.8, n: 800, dur: 1.4, text: "₹12 → 800" }),
      fx("cupStack", 422.0, 370, 358, { s: 0.8, n: 1600, dur: 2.6, color: "#FF6B6B", text: "" }), lab("₹10 → 1,600!", 424.4, 520, 60, { color: "#FF6B6B", loop: "shake" })] },

  // ---------- If milk goes up ₹5 / litre ----------
  { start: 431.23, end: 463.67, set: "studio",
    actors: [m(570, { moods: [[431.2, "think"], [443.8, "happy"], [445.8, "shock"], [453.4, "sad"], [457.8, "cry"]], acts: [[443.9, "shrug"], [445.8, undefined]], facing: -1 })],
    fx: [fx("milk", 431.4, 160, 160, { s: 1.1, until: 437.9 }), tag("+₹5 / L", 433.6, 300, 120, { color: "#FF9F80", until: 453.3 }),
      tag("+36 பைசா / ☕", 438.0, 330, 220, { until: 443.7 }),
      fx("cupStack", 446.0, 150, 350, { n: 400, dur: 1, until: 453.3 }), ctr(143, 448.0, 360, 200, { text: "+₹", until: 453.3 }), fx("calendar", 451.0, 260, 300, { s: 0.6, text: "30", until: 453.3 }), ctr(4300, 451.2, 400, 300, { text: "+₹", until: 453.3 }),
      fx("notePile", 453.6, 230, 300, { n: 10, until: 457.7 }), ctr(6000, 453.8, 230, 150, { until: 457.7 }),
      fx("notePile", 457.8, 230, 300, { n: 3, anim: "none" }), ctr(1700, 457.8, 230, 150, { from: 6000, dur: 2, color: "#FF6B6B" }), fx("milk", 458.0, 400, 220, { s: 0.6, anim: "fly", to: [400, 60], dur: 1.6 })] },

  // ---------- Gas hike too ----------
  { start: 463.67, end: 498.02, set: "studio",
    actors: [m(570, { moods: [[463.7, "think"], [474.9, "happy"], [479.6, "shock"], [488.4, "sad"], [494.7, "think"]], acts: [[474.9, "nod"], [477, undefined], [494.8, "shrug"]], facing: -1 })],
    fx: [fx("gas", 463.8, 150, 170, { s: 1.1, loop: "shake", until: 479.5 }), tag("+₹993", 466.0, 300, 110, { until: 479.5 }), lab("÷ 3,200 ☕", 469.8, 320, 190, { s: 0.8, until: 479.5 }),
      tag("≈ 31 பைசா / ☕", 473.0, 320, 270, { until: 479.5 }), fx("check", 476.6, 540, 270, { s: 0.6, until: 479.5 }),
      fx("cupStack", 479.8, 140, 350, { n: 400, dur: 1, until: 488.3 }), ctr(124, 481.6, 330, 200, { text: "+₹", until: 488.3 }), fx("calendar", 483.6, 220, 300, { s: 0.6, text: "30", until: 488.3 }), ctr(3700, 484.2, 370, 300, { text: "+₹", until: 488.3 }),
      fx("notePile", 488.5, 150, 310, { n: 5 }), ctr(6000, 488.6, 150, 170, { color: "#FF6B6B" }),
      fx("notePile", 490.4, 400, 310, { n: 9 }), ctr(9700, 490.5, 400, 170, { color: "#9BE89B" }), fx("arrowUp", 495.0, 275, 80, { s: 0.6, loop: "pulse" })] },

  // ---------- Not greed: 20% of shops closed ----------
  { start: 498.02, end: 516.3, set: "studioGreen",
    actors: [m(570, { moods: [[498, "think"], [500.3, "proud"], [504.4, "sad"]], acts: [[500.3, "nod"], [503, undefined], [510.2, "shake"]], facing: -1 })],
    fx: [fx("glass", 500.4, 200, 170, { s: 1.2, until: 504.2 }), fx("arrowUp", 500.8, 290, 160, { s: 0.6, until: 504.2 }), fx("cross", 501.6, 380, 160, { s: 0.7, until: 504.2 }),
      fx("newspaper", 504.5, 150, 90, { s: 0.7 }), fx("shopsRow", 505.0, 300, 230, { s: 1.2, total: 10, n: 2 }), lab("≈ 20%", 507.8, 470, 100, { color: "#FF6B6B" })] },

  // ---------- Recap ----------
  { start: 516.3, end: 540.04, set: "studio",
    actors: [m(20, { moods: [[516.3, "think"], [532.2, "sad"]], acts: [[516.4, "chin"], [521, undefined], [533.8, "shake"], [536.2, "nod"]] })],
    fx: [{ kind: "cupMeter", at: 516.4, x: 440, y: 250, s: 1.1, steps: RECAP, max: 15 }] },

  // ---------- Three lessons ----------
  { start: 540.04, end: 550.93, set: "studioGreen", actors: [m(570, { mood: "proud", act: "nod", facing: -1 })],
    fx: [lab("1", 540.2, 60, 60, { s: 1.4 }), fx("glass", 543.5, 190, 180, { s: 1.2 }), fx("arrowUp", 544.0, 280, 170, { s: 0.6 }), fx("cross", 545.0, 380, 170, { s: 0.7 }),
      fx("milk", 547.0, 180, 320, { s: 0.55 }), fx("gas", 547.6, 280, 320, { s: 0.55 }), fx("shop", 548.2, 380, 320, { s: 0.55 })] },
  { start: 550.93, end: 559.84, set: "studioGreen", actors: [m(570, { mood: "think", act: "chin", facing: -1 })],
    fx: [lab("2", 551.0, 60, 60, { s: 1.4 }), fx("notePile", 553.3, 200, 300, { n: 14 }), ctr(180000, 553.4, 200, 140),
      fx("coinPile", 556.5, 430, 320, { n: 3 }), lab("₹100 → ₹3", 556.8, 430, 200, { color: "#FFD166", s: 0.8 })] },
  { start: 559.84, end: 569.42, set: "studioGreen", actors: [m(570, { mood: "happy", acts: [[559.9, "point"], [564, "nod"]], facing: -1 })],
    fx: [lab("3", 559.9, 60, 60, { s: 1.4 }), fx("cross", 561.0, 150, 130, { s: 0.6 }), fx("notePile", 561.0, 150, 280, { n: 8 }),
      fx("glass", 563.0, 360, 220, { s: 1.8 }), fx("magnifier", 564.0, 390, 190, { s: 1.4, loop: "float" }), fx("coin", 565.5, 460, 290, { s: 0.6 })] },

  // ---------- Your cup holds all of it ----------
  { start: 569.42, end: 585.7, set: "teaStall",
    actors: [{ who: "cust2", x: 40, scale: 1.25, floor: 470, cup: true, mood: "happy" }, { who: "cust1", x: 180, scale: 1.2, floor: 470, cup: true, mood: "happy" }, m(420, { act: "pour", mood: "proud" })],
    fx: [fx("milk", 569.5, 300, 40, { s: 0.6, anim: "fly", to: [157, 282], dur: 1.3 }), fx("teaPowder", 570.9, 360, 40, { s: 0.6, anim: "fly", to: [157, 282], dur: 1.3 }),
      fx("gas", 572.3, 420, 40, { s: 0.6, anim: "fly", to: [157, 282], dur: 1.3 }), fx("shop", 573.6, 480, 40, { s: 0.6, anim: "fly", to: [157, 282], dur: 1.3 }),
      fx("clock", 575.0, 540, 40, { s: 0.5, anim: "fly", to: [157, 282], dur: 1.3, text: "4 AM" }),
      fx("sparkle", 577.2, 200, 320, { s: 0.8 }), fx("coin", 581.6, 690, 120, { s: 0.9, loop: "pulse" }), tag("₹15", 582.2, 690, 45)] },

  // ---------- CTA ----------
  { start: 585.7, end: 600.2, set: "studio", actors: [m(30, { mood: "happy", acts: [[585.8, "point"], [589, undefined], [597.7, "wave"]] })],
    fx: [fx("comment", 585.9, 360, 150, { s: 1.4, loop: "float" }), tag("₹ ?", 588.0, 360, 270),
      fx("like", 593.5, 500, 180, { s: 1.2 }), fx("bell", 595.0, 650, 180, { s: 1.2 })] },
];
