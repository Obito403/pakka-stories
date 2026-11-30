import type { Overlay } from "./Overlays";
import type { Pose } from "../characters/Character";

export type Who = string;
export type Actor = {
  who: Who; x: number; scale?: number; floor?: number;
  mood?: Pose["mood"]; phone?: Pose["phone"]; cash?: boolean; cup?: boolean; facing?: 1 | -1; look?: number;
  speak?: [number, number][];                 // lip-sync from voice during these seconds
  moods?: [number, Pose["mood"]][];           // change mood at time
  act?: Pose["act"]; acts?: [number, Pose["act"] | undefined][]; // gesture, or gesture timeline (time, act)
  moveTo?: { x: number; at: number; dur: number }; // walk from x to moveTo.x
  walkIn?: { from: number; at: number; dur: number }; // walk from x=from to x between at..at+dur
};
export type SetName = "room" | "roomNight" | "tea" | "street" | "auto" | "studio" | "studioRed" | "studioGreen" | "teaStall" | "teaRain";
import type { Fx } from "./Fx";
export type Shot = { start: number; end: number; set: SetName; actors?: Actor[]; overlays?: Overlay[]; fx?: Fx[]; auto?: { x: number; s?: number }; zoom?: number };

const W = (n: number) => n; // readability helper

export const SHOTS: Shot[] = [
  // ---------- Hook ----------
  { start: 0, end: 3.52, set: "studioRed", actors: [{ who: "muthu", x: 330, scale: 1.6, floor: 540, mood: "shock" }],
    overlays: [{ type: "title", text: "அஞ்சு நாள்ல சம்பளம் காலி", at: 0.35 }, { type: "pops", items: [{ at: 2.46, text: "ஏன்?", x: 76, y: 62, size: 160, color: "#fff" }] }] },
  { start: 3.52, end: 6.46, set: "studio", overlays: [{ type: "title", text: "காசை நிறுத்தி வைக்க", sub: "5 வழி", color: "#2E8B57", at: 3.6 }],
    actors: [{ who: "selvam", x: 290, scale: 1.4, floor: 500, mood: "happy", cash: true }, { who: "muthu", x: 500, scale: 1.4, floor: 500, mood: "think" }] },

  // ---------- Salary day ----------
  { start: 6.46, end: 19.4, set: "room", actors: [{ who: "muthu", x: 250, scale: 1.5, floor: 420, moods: [[6.4, "think"], [9.6, "shock"], [16.5, "happy"]], phone: "look" }],
    overlays: [{ type: "pops", items: [{ at: 6.6, text: "1-ஆம் தேதி • 9:00 AM", x: 18, y: 12, size: 64, color: "#fff" }] },
      { type: "phone", items: [{ at: 9.7, text: "🔔 டிங்!", color: "#1E5AA8" }, { at: 12.5, text: "உங்க Account-ல ₹32,000 Credit ஆயிருக்கு ✅" }, { at: 14.5, text: "₹32,000", big: true, color: "#2E8B57" }] }] },
  { start: 19.4, end: 23.5, set: "studioGreen", actors: [{ who: "muthu", x: 330, scale: 1.7, floor: 540, mood: "happy", phone: "look" }],
    overlays: [{ type: "pops", items: [{ at: 19.6, text: "😎 பணக்காரன் Feel", x: 50, y: 18, size: 100 }, { at: 20.5, text: "₹ ₹ ₹", x: 78, y: 55, size: 120, color: "#FFD166" }] }] },

  // ---------- Day 6 at tea shop ----------
  { start: 23.5, end: 36.32, set: "tea", actors: [{ who: "muthu", x: 120, scale: 1.4, floor: 430, phone: "look", moods: [[23.5, "think"], [28.7, "shock"], [34.6, "sad"]] }],
    overlays: [{ type: "pops", items: [{ at: 23.6, text: "6-ஆம் தேதி", x: 18, y: 10, size: 64, color: "#fff" }] },
      { type: "phone", items: [{ at: 25.5, text: "Balance Check..." }, { at: 28.7, text: "₹11", big: true, color: "#C1121F" }, { at: 31.2, text: "🔄 Refresh ×3" }, { at: 34.6, text: "மாறவே இல்ல 😢" }] }] },

  // ---------- Call Selvam ----------
  { start: 36.32, end: 41.98, set: "auto", auto: { x: 470, s: 1.5 },
    actors: [{ who: "muthu", x: 40, scale: 1.3, floor: 440, phone: "call", mood: "sad" }, { who: "selvam", x: 300, scale: 1.3, floor: 440, mood: "happy", facing: -1, walkIn: { from: 900, at: 38.3, dur: 1.6 } }],
    overlays: [{ type: "pops", items: [{ at: 38.4, text: "செல்வம்", x: 75, y: 12, size: 90, color: "#FFD166" }, { at: 40, text: "🛺 Auto Driver", x: 75, y: 24, size: 60, color: "#fff" }] }] },
  { start: 41.98, end: 50.6, set: "studio", overlays: [{ type: "bars", items: [
      { at: 42.2, label: "செல்வம்", value: 18000, text: "₹18,000", color: "#F4A261" },
      { at: 45, label: "முத்து", value: 32000, text: "₹32,000", color: "#6FA8DC" }] },
      { type: "pops", items: [{ at: 46.5, text: "கிட்டத்தட்ட பாதி!", x: 50, y: 62, size: 80, color: "#fff" }, { at: 48.1, text: "ஆனா...", x: 50, y: 80, size: 90 }] }] },
  { start: 50.6, end: 56.58, set: "auto", auto: { x: 520, s: 1.5 },
    actors: [{ who: "selvam", x: 300, scale: 1.5, floor: 450, mood: "happy", speak: [[50.6, 54.64]], cash: true }, { who: "muthu", x: 40, scale: 1.4, floor: 450, moods: [[50.6, "sad"], [53.0, "happy"]] }],
    overlays: [{ type: "pops", items: [{ at: 52.1, text: "₹2,000?", x: 75, y: 15, size: 100, color: "#FFD166" }] }] },

  // ---------- The question ----------
  { start: 56.58, end: 63.38, set: "studio", overlays: [{ type: "bars", items: [
      { at: 56.8, label: "₹32,000", value: 32000, text: "கடன் வாங்குறான் 🙏", color: "#6FA8DC" },
      { at: 58.3, label: "₹18,000", value: 18000, text: "கடன் குடுக்குறாரு 💪", color: "#F4A261" }] },
      { type: "pops", items: [{ at: 61.5, text: "இது எப்படி சாத்தியம்?", x: 50, y: 80, size: 90, color: "#FFD166" }] }] },
  { start: 63.38, end: 79.02, set: "studioGreen", actors: [{ who: "selvam", x: 400, scale: 1.5, floor: 470, mood: "happy" }, { who: "muthu", x: 530, scale: 1.5, floor: 470, moods: [[63, "think"], [68.3, "sad"], [72.9, "think"]] }],
    overlays: [{ type: "steps", items: [{ at: 63.6, text: "❌ அதிர்ஷ்டம் இல்ல" }, { at: 66.1, text: "❌ Side Business இல்ல" }, { at: 68.4, text: "✅ 5 விஷயம் Correct-ஆ பண்றாரு", color: "#C9E4CA" }, { at: 76.1, text: "📅 அடுத்த சம்பள நாள்லயே ஆரம்பிக்கலாம்", color: "#FFF3B0" }] }] },

  // ---------- Where did the money go ----------
  { start: 79.02, end: 107.82, set: "roomNight", actors: [{ who: "muthu", x: 120, scale: 1.5, floor: 480, moods: [[79, "think"], [95.5, "shock"], [99.9, "sad"]] }],
    overlays: [{ type: "list", title: "1-ஆம் தேதி செலவு", items: [
      { at: 82.9, label: "🏠 வீட்டு வாடகை", amount: "₹9,000" }, { at: 86.2, label: "🏍️ Bike EMI", amount: "₹4,000" }, { at: 88.1, label: "📱 Phone EMI", amount: "₹3,500" },
      { at: 90.6, label: "💳 Credit Card", amount: "₹6,200" }, { at: 93.8, label: "👩 அம்மா", amount: "₹3,000", color: "#2E8B57" }],
      total: { at: 95.5, label: "மொத்தம்", amount: "₹25,700" } },
      { type: "pops", items: [{ at: 98.2, text: "ஒரே நாள்ல காலி!", x: 25, y: 12, size: 80, color: "#FF6B6B" }, { at: 103, text: "மீதி ₹6,300", x: 25, y: 88, size: 90, color: "#FFD166" }] }] },

  // ---------- Days 2-6 ----------
  { start: 107.82, end: 119.12, set: "street", actors: [{ who: "muthu", x: 280, scale: 1.3, floor: 440, mood: "happy" }, { who: "friend1", x: 100, scale: 1.3, floor: 440, mood: "happy" }, { who: "friend2", x: 460, scale: 1.3, floor: 440, mood: "happy", facing: -1 }],
    overlays: [{ type: "pops", items: [{ at: 107.9, text: "2-ஆம் நாள் • வெள்ளிக்கிழமை", x: 50, y: 10, size: 64, color: "#fff" }, { at: 110.8, text: "\"Treat டா!\" 🎉", x: 80, y: 50, size: 80 },
      { at: 114, text: "🍛 Dinner + 🎬 படம் + 🛺 Auto", x: 50, y: 85, size: 56, color: "#fff" }, { at: 116.5, text: "−₹1,800", x: 80, y: 66, size: 120, color: "#FF6B6B" }] }] },
  { start: 119.12, end: 127.88, set: "roomNight", actors: [{ who: "muthu", x: 200, scale: 1.4, floor: 430, mood: "sad", phone: "look" }],
    overlays: [{ type: "pops", items: [{ at: 119.2, text: "3-ஆம் நாள்", x: 50, y: 10, size: 70, color: "#fff" }, { at: 120, text: "😴 Tired... சமைக்க Mood இல்ல", x: 68, y: 30, size: 60, color: "#fff" },
      { at: 122.6, text: "🛵 Food Order ×2", x: 62, y: 50, size: 70 }, { at: 124.9, text: "−₹460", x: 62, y: 72, size: 120, color: "#FF6B6B" }] }] },
  { start: 127.88, end: 140.32, set: "roomNight", actors: [{ who: "muthu", x: 200, scale: 1.4, floor: 430, phone: "look", moods: [[127.9, "happy"], [134, "think"], [138.4, "happy"]] }],
    overlays: [{ type: "pops", items: [{ at: 127.9, text: "4-ஆம் நாள்", x: 50, y: 10, size: 70, color: "#fff" }] },
      { type: "phone", items: [{ at: 129, text: "👟 OFFER! ரொம்ப நாள் ஆசை Shoe" }, { at: 131.1, text: "₹1,999", big: true, color: "#C1121F" }, { at: 134.5, text: "\"நம்ம உழைப்புக்கு இது தேவை தான்\"" }, { at: 138.4, text: "✅ வாங்கியாச்சு" }] }] },
  { start: 140.32, end: 153.34, set: "street", actors: [{ who: "muthu", x: 120, scale: 1.4, floor: 440, phone: "look", moods: [[140, "think"], [151, "shock"]] }],
    overlays: [{ type: "pops", items: [{ at: 140.4, text: "5-ஆம் நாள்", x: 50, y: 10, size: 70, color: "#fff" }] },
      { type: "list", title: "சின்ன சின்ன செலவு", items: [{ at: 142.2, label: "📶 Recharge", amount: "−" }, { at: 143.6, label: "📺 மறந்த Subscription", amount: "−" }, { at: 145.3, label: "☕ Tea, Snacks", amount: "−" }, { at: 147.5, label: "📲 UPI Payments", amount: "−" }],
        total: { at: 151, label: "மொத்தம்", amount: "₹1,930" } }] },
  { start: 153.34, end: 174.38, set: "tea", actors: [{ who: "muthu", x: 150, scale: 1.4, floor: 430, phone: "look", moods: [[153.3, "sad"], [157.6, "think"]] }],
    overlays: [{ type: "pops", items: [{ at: 153.4, text: "6-ஆம் தேதி: ₹11", x: 62, y: 14, size: 90, color: "#FF6B6B" }] },
      { type: "steps", side: "right", items: [{ at: 161.3, text: "❌ சூதாட்டம் ஆடல" }, { at: 162.6, text: "❌ பெரிய தப்பு பண்ணல" }, { at: 164, text: "🙂 சின்ன சின்ன முடிவுகள்" }, { at: 166.5, text: "⚠️ Plan இல்ல = பிரச்சனை", color: "#FFB4A2" }] }] },

  // ---------- Way 1 ----------
  { start: 174.38, end: 180.88, set: "studioGreen", overlays: [{ type: "title", text: "வழி #1", sub: "Pay Yourself First", color: "#2E8B57", at: 174.5 }],
    actors: [{ who: "selvam", x: 320, scale: 1.4, floor: 520, mood: "happy", cash: true }] },
  { start: 180.88, end: 209.36, set: "auto", actors: [{ who: "selvam", x: 60, scale: 1.4, floor: 440, cash: true, mood: "happy" }],
    overlays: [{ type: "steps", side: "right", title: "செல்வம் Rule", items: [{ at: 184.3, text: "💰 காசு வந்தவுடனே → முதல்ல ஒதுக்கு" }, { at: 191.1, text: "❌ மாச கடைசியில பாத்துக்கலாம்" }, { at: 197.6, text: "🪙 தினமும் ₹100 → மாசம் ₹3,000" }, { at: 203.1, text: "🏦 Bank RD — தொடவே மாட்டாரு", color: "#C9E4CA" }] }] },
  { start: 209.36, end: 217, set: "studioRed", actors: [{ who: "muthu", x: 1100 / 2, scale: 1.4, floor: 470, mood: "sad" }],
    overlays: [{ type: "steps", title: "முத்து: உல்ட்டா 🙃", items: [{ at: 209.4, text: "1️⃣ முதல்ல செலவு" }, { at: 210.6, text: "2️⃣ மிச்சம் இருந்தா சேமிப்பு" }, { at: 211.8, text: "😢 மிச்சம் வரவே வராது", color: "#FFB4A2" }] }] },
  { start: 217, end: 237.4, set: "studioGreen", actors: [{ who: "muthu", x: 1100 / 2, scale: 1.4, floor: 470, mood: "happy", phone: "look" }],
    overlays: [{ type: "steps", title: "Order-ஐ மாத்துங்க 🔁", items: [{ at: 219.3, text: "📅 சம்பளம் வந்த அன்னைக்கே" }, { at: 224.1, text: "➡️ 10% தனி Account-க்கு", color: "#C9E4CA" }, { at: 227.8, text: "முத்துக்கு = ₹3,200" }, { at: 230.1, text: "⚙️ Auto Debit / Auto Transfer" }, { at: 234.2, text: "🙈 கண்ணுல படாத காசு = செலவாகாது", color: "#FFF3B0" }] }] },

  // ---------- Way 2 ----------
  { start: 237.4, end: 241.74, set: "studioGreen", overlays: [{ type: "title", text: "வழி #2", sub: "ஒவ்வொரு ரூபாக்கும் ஒரு வேலை", color: "#1E5AA8", at: 237.5 }] },
  { start: 241.74, end: 270.08, set: "roomNight", actors: [{ who: "wife", x: 40, scale: 1.3, floor: 560, mood: "happy" }, { who: "selvam", x: 560, scale: 1.3, floor: 560, mood: "happy", facing: -1 }],
    overlays: [{ type: "dabbas", at: 249.6, labels: ["வாடகை", "மளிகை", "School Fees", "Auto Repair", "பண்டிகை"] },
      { type: "pops", items: [{ at: 241.9, text: "5 Eversilver டப்பா", x: 50, y: 9, size: 70, color: "#fff" }, { at: 258.2, text: "டப்பா காலி = அந்த செலவு முடிஞ்சது", x: 50, y: 78, size: 54, color: "#FFD166" }] }] },
  { start: 270.08, end: 290.89, set: "studio", actors: [{ who: "muthu", x: 80, scale: 1.4, floor: 470, mood: "think" }],
    overlays: [{ type: "list", title: "வாரா வாரம் பிரிங்க (₹6,300)", items: [{ at: 278.6, label: "வாரம் 1", amount: "₹1,500", color: "#2E8B57" }, { at: 279.4, label: "வாரம் 2", amount: "₹1,500", color: "#2E8B57" }, { at: 280.2, label: "வாரம் 3", amount: "₹1,500", color: "#2E8B57" }, { at: 281, label: "வாரம் 4", amount: "₹1,500", color: "#2E8B57" }] },
      { type: "pops", items: [{ at: 283.1, text: "வெள்ளி Dinner-லேயே காலி? → சனிக்கிழமையே வலி", x: 50, y: 88, size: 48, color: "#FFD166" }] }] },

  // ---------- Way 3 ----------
  { start: 290.89, end: 293.87, set: "studioGreen", overlays: [{ type: "title", text: "வழி #3", sub: "ஓட்டையைக் கண்டுபிடிங்க 🔍", color: "#7B2D8E", at: 291 }] },
  { start: 293.87, end: 313.23, set: "auto", auto: { x: 560, s: 1.3 }, actors: [{ who: "selvam", x: 140, scale: 1.35, floor: 500, mood: "happy", cash: true }, { who: "muthu", x: 380, scale: 1.35, floor: 500, moods: [[293.8, "think"], [301, "shock"]] }],
    overlays: [{ type: "pops", items: [{ at: 294, text: "இந்த வாரம் எவ்வளவு செலவு?", x: 50, y: 10, size: 66, color: "#fff" }, { at: 298.6, text: "செல்வம்: ₹ Exact ✅", x: 25, y: 22, size: 60, color: "#C9E4CA" },
      { at: 303.1, text: "முத்து: \"தெரியலையே\" 🤷", x: 70, y: 22, size: 60, color: "#FFB4A2" }, { at: 306.5, text: "💵 Cash = மனசுக்கு உறைக்கும்", x: 50, y: 90, size: 56, color: "#FFD166" }] }] },
  { start: 313.23, end: 325.9, set: "roomNight", actors: [{ who: "muthu", x: 100, scale: 1.4, floor: 440, phone: "look", moods: [[313, "happy"], [321.6, "shock"]] }],
    overlays: [{ type: "pops", items: [{ at: 313.3, text: "📲 UPI Scan", x: 62, y: 10, size: 70, color: "#fff" }, { at: 316, text: "₹20", x: 50, y: 30, size: 100 }, { at: 317.2, text: "₹99", x: 64, y: 42, size: 100 }, { at: 318.4, text: "₹149", x: 78, y: 30, size: 100 }, { at: 321.7, text: "சேர்த்தா பெருசு!", x: 64, y: 66, size: 90, color: "#FF6B6B" }] }] },
  { start: 325.9, end: 336.81, set: "roomNight", actors: [{ who: "muthu", x: 100, scale: 1.4, floor: 440, phone: "look", moods: [[325.9, "shock"], [333.9, "sad"]] }],
    overlays: [{ type: "list", title: "Bank Statement 🔍", items: [{ at: 326, label: "🎵 Music App", amount: "/மாசம்" }, { at: 329.5, label: "🎬 Video App", amount: "/மாசம்" }, { at: 331, label: "🏋️ போகாத Gym", amount: "/மாசம்" }],
        total: { at: 333.9, label: "சும்மா போறது", amount: "≈₹1,000" } }] },
  { start: 336.81, end: 354.71, set: "studioGreen", actors: [{ who: "muthu", x: 520, scale: 1.4, floor: 470, mood: "happy", phone: "look" }],
    overlays: [{ type: "steps", title: "மாசம் ஒரு தடவை 15 நிமிஷம் ⏱️", items: [{ at: 340.7, text: "📄 Bank Statement Open பண்ணுங்க" }, { at: 343, text: "🔎 ஒவ்வொரு Payment-ம் பாருங்க" }, { at: 345.3, text: "✂️ Use பண்ணாதத Cancel" }, { at: 349.5, text: "👀 கண்காணிச்சாலே தானா திருந்திடுவீங்க", color: "#C9E4CA" }] }] },

  // ---------- Way 4 ----------
  { start: 354.71, end: 361.27, set: "studioGreen", overlays: [{ type: "title", text: "வழி #4", sub: "Emergency Backup 🛟", color: "#C1121F", at: 354.8 }] },
  { start: 361.27, end: 374.59, set: "auto", auto: { x: 480, s: 1.4 }, actors: [{ who: "selvam", x: 220, scale: 1.4, floor: 440, mood: "happy", cash: true }],
    overlays: [{ type: "pops", items: [{ at: 361.4, text: "🔧 Auto Repair: ₹7,000", x: 50, y: 10, size: 70, color: "#fff" }, { at: 366.4, text: "😌 பதறல", x: 20, y: 28, size: 70, color: "#C9E4CA" }, { at: 367.8, text: "🚫 கடன் வாங்கல", x: 20, y: 42, size: 70, color: "#C9E4CA" }, { at: 369.6, text: "Repair டப்பா + Emergency சேமிப்பு ✅", x: 50, y: 90, size: 52, color: "#FFD166" }] }] },
  { start: 374.59, end: 389.19, set: "street", actors: [{ who: "muthu", x: 200, scale: 1.4, floor: 440, moods: [[374.6, "sad"], [382.9, "shock"]], phone: "look" }],
    overlays: [{ type: "pops", items: [{ at: 374.7, text: "🏍️ Bike Repair: ₹4,000", x: 62, y: 10, size: 70, color: "#fff" }, { at: 378.6, text: "💳 Credit Card", x: 66, y: 28, size: 70 }, { at: 381.4, text: "Minimum Due மட்டும்", x: 66, y: 44, size: 60, color: "#fff" }, { at: 384.6, text: "📈 வட்டி ஏறிட்டே போச்சு", x: 66, y: 62, size: 64, color: "#FF6B6B" }] }] },
  { start: 389.19, end: 404.63, set: "studioRed", overlays: [{ type: "cycle", title: "சம்பள வலை • Salary Trap", items: [{ at: 392.9, text: "🚨 Emergency" }, { at: 395, text: "💸 கடன்" }, { at: 396.5, text: "📆 EMI" }, { at: 399, text: "😵 சம்பளம் காலி" }] }] },
  { start: 404.63, end: 427.31, set: "studioGreen", actors: [{ who: "muthu", x: 520, scale: 1.4, floor: 470, mood: "think" }],
    overlays: [{ type: "steps", title: "Emergency Fund 🛟", items: [{ at: 404.7, text: "🎯 முதல் Target: ₹10,000" }, { at: 407.3, text: "🏦 தனி Account-ல வைங்க" }, { at: 409.4, text: "✅ நிஜமான அவசரம் மட்டும்" }, { at: 412, text: "❌ Offer / Tour-க்கு கிடையாது", color: "#FFB4A2" }, { at: 414.8, text: "📈 மெதுவா 3 மாச செலவு வரை" }, { at: 418.8, text: "🚫 புது EMI சேர்க்காதீங்க", color: "#FFF3B0" }] }] },

  // ---------- Way 5 ----------
  { start: 427.31, end: 431.29, set: "studioGreen", overlays: [{ type: "title", text: "வழி #5", sub: "கொஞ்சம் காத்திருங்க ⏳", color: "#E76F51", at: 427.4 }] },
  { start: 431.29, end: 437.87, set: "roomNight", actors: [{ who: "muthu", x: 200, scale: 1.4, floor: 430, mood: "happy", phone: "look" }],
    overlays: [{ type: "pops", items: [{ at: 431.4, text: "👟 அந்த Shoe ஞாபகம் இருக்கா?", x: 70, y: 18, size: 64, color: "#fff" }, { at: 434.2, text: "🤩 Excite!", x: 66, y: 40, size: 90 }, { at: 436.2, text: "⏱️ 3 நிமிஷத்துல வாங்கிட்டான்", x: 62, y: 62, size: 60, color: "#FF6B6B" }] }] },
  { start: 437.87, end: 463.73, set: "auto", actors: [{ who: "selvam", x: 40, scale: 1.4, floor: 440, moods: [[437.9, "think"], [446.2, "happy"]] }],
    overlays: [{ type: "pops", items: [{ at: 438, text: "📱 புது Phone ஆசை", x: 22, y: 72, size: 66, color: "#fff" }] },
      { type: "steps", side: "right", items: [{ at: 446.2, text: "📏 Rule: ₹1,000-க்கு மேல → 7 நாள் Wait" }, { at: 450.5, text: "✅ நிஜமா தேவை + டப்பால காசு = வாங்கு" }, { at: 455, text: "🤷 இல்லனா மறந்துருவாரு", color: "#FFF3B0" }, { at: 460.5, text: "😊 வாங்குற சந்தோஷம் சீக்கிரம் போயிடும்", color: "#FFB4A2" }] }] },
  { start: 463.73, end: 478.51, set: "studioGreen", actors: [{ who: "muthu", x: 520, scale: 1.4, floor: 470, mood: "think", phone: "look" }],
    overlays: [{ type: "steps", items: [{ at: 465.4, text: "🛒 Add to Cart" }, { at: 467.3, text: "❌ App-ஐ Close பண்ணுங்க" }, { at: 469.4, text: "🤔 நிஜமா தேவையா?" }, { at: 471.5, text: "🙃 இல்ல மனசு Feel-க்கா?", color: "#FFF3B0" }] }] },

  // ---------- Recap ----------
  { start: 478.51, end: 494.89, set: "studio", overlays: [{ type: "steps", title: "Recap 📝", items: [
      { at: 478.6, text: "1️⃣ முதல்ல சேமிப்பை ஒதுக்குங்க", color: "#C9E4CA" }, { at: 482.1, text: "2️⃣ ஒவ்வொரு ரூபாக்கும் ஒரு வேலை", color: "#BDE3F5" },
      { at: 485.4, text: "3️⃣ செலவு ஓட்டையை கண்டுபிடிங்க", color: "#E6D3F0" }, { at: 488.3, text: "4️⃣ Emergency Fund", color: "#FFB4A2" }, { at: 490.9, text: "5️⃣ வாங்கும் முன் 7 நாள் Wait", color: "#FFE29A" }] }],
    actors: [{ who: "selvam", x: 540, scale: 1.4, floor: 470, mood: "happy" }] },

  // ---------- Ending ----------
  { start: 494.89, end: 513.65, set: "room", actors: [{ who: "muthu", x: 250, scale: 1.5, floor: 420, mood: "happy", phone: "look" }],
    overlays: [{ type: "pops", items: [{ at: 494.9, text: "3 மாசம் கழிச்சு...", x: 18, y: 12, size: 64, color: "#7A1F12" }] },
      { type: "phone", items: [{ at: 498.2, text: "🔔 சம்பளம் வந்துருச்சு" }, { at: 499.4, text: "➡️ ₹3,200 Auto சேமிப்பு ✅", color: "#2E8B57" }, { at: 505, text: "✂️ 2 Subscription Cancel" }, { at: 507.2, text: "💳 Credit Card ≈ Clear" }, { at: 509.6, text: "6-ஆம் தேதி: காசு மிச்சம் 😄", color: "#2E8B57" }] }] },
  { start: 513.65, end: 528.25, set: "auto", auto: { x: 540, s: 1.4 },
    actors: [{ who: "muthu", x: 100, scale: 1.4, floor: 445, mood: "happy", cash: true, walkIn: { from: -300, at: 513.7, dur: 2.5 } }, { who: "selvam", x: 330, scale: 1.4, floor: 445, mood: "happy", facing: -1, speak: [[520.8, 528.2]] }],
    overlays: [{ type: "pops", items: [{ at: 517.5, text: "₹2,000 திருப்பி 🤝", x: 30, y: 12, size: 72 }] }] },
  { start: 528.25, end: 549.6, set: "studioGreen", actors: [{ who: "selvam", x: 380, scale: 1.4, floor: 470, mood: "happy" }, { who: "muthu", x: 540, scale: 1.4, floor: 470, mood: "happy" }],
    overlays: [{ type: "steps", items: [{ at: 530.3, text: "🚫 செலவுல இருந்து ஆரம்பிக்காதீங்க" }, { at: 534.6, text: "✅ 5-ல ஒண்ணுல ஆரம்பிங்க", color: "#C9E4CA" }, { at: 537.6, text: "☝️ ஒண்ணே ஒண்ணு போதும்" }] },
      { type: "pops", items: [{ at: 541, text: "எவ்வளவு சம்பாதிக்கிறோம் ❌", x: 50, y: 66, size: 64, color: "#FFB4A2" }, { at: 545, text: "எவ்வளவு கையில நிக்குது ✅", x: 50, y: 80, size: 72, color: "#FFD166" }] }] },
];
export const _w = W;
