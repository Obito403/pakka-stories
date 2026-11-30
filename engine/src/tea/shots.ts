// Video 2: "₹10 டீ கணக்கு" — Murugesan Annan's tea stall. Times are seconds in tea-voice.wav (from the SRT).
import type { Shot, Actor } from "../story/shots";
import type { Overlay } from "../story/Overlays";

const m = (x: number, extra: Partial<Actor> = {}): Actor => ({ who: "murugesan", x, scale: 1.3, floor: 470, ...extra });

// "₹10 → மிச்சம்" running meter shown through the cost breakdown
const METER: Overlay = { type: "meter", steps: [
  { at: 48.1, value: 10, label: "ஒரு Cup = ₹10" },
  { at: 78.0, value: 5.4, label: "− பால் ₹4.60" },
  { at: 89.5, value: 3.8, label: "− டீ தூள் ₹1.60" },
  { at: 92.4, value: 3.4, label: "− சர்க்கரை ₹0.40" },
  { at: 129.9, value: 2.4, label: "− Gas ₹1.00" },
  { at: 154.0, value: 2.0, label: "− வீணா போறது ₹0.40" },
  { at: 176.7, value: 0.5, label: "− ஆள் சம்பளம் ₹1.50" },
  { at: 198.6, value: -0.75, label: "− வாடகை ₹1.25" },
] };

export const TEA_SHOTS: Shot[] = [
  // ---------- Hook ----------
  { start: 0, end: 9.5, set: "teaStall", actors: [m(90, { scale: 1.5, floor: 470, moods: [[0, "sad"], [6.9, "shock"]] })],
    overlays: [{ type: "pops", items: [
      { at: 0.4, text: "₹10 டீ = நஷ்டம்?!", x: 62, y: 14, size: 90 },
      { at: 4.4, text: "நம்பறீங்களா? 🤔", x: 62, y: 32, size: 64, color: "#fff" },
      { at: 5.5, text: "☕ 400 டீ வித்தோம்", x: 62, y: 50, size: 70 },
      { at: 6.9, text: "கையில ₹0 😟", x: 62, y: 68, size: 80, color: "#FF6B6B" }] }] },
  { start: 9.5, end: 16, set: "studio",
    overlays: [{ type: "pops", items: [
      { at: 9.6, text: "🥛 பால் Packet", x: 20, y: 40, size: 64, color: "#fff" },
      { at: 11.4, text: "➡️ ☕ டீ", x: 50, y: 40, size: 64 },
      { at: 13.6, text: "➡️ ✋ உங்க கை", x: 79, y: 40, size: 64, color: "#C9E4CA" },
      { at: 14.2, text: "ஒரு Cup-ஐ பின்தொடர்வோம் 🔍", x: 50, y: 64, size: 56, color: "#fff" }] }] },
  { start: 16, end: 26.1, set: "studioGreen", actors: [m(540, { floor: 470, mood: "think" })],
    overlays: [{ type: "steps", title: "இது ஒரு உதாரண கணக்கு 🧮", items: [
      { at: 17.6, text: "📰 உண்மை: பால், டீ தூள், Gas விலை" },
      { at: 20.0, text: "📰 உண்மை: டீ விலை உயர்வு" },
      { at: 22.9, text: "🏘️ மற்ற எண்கள்: சின்ன Town உதாரணம்", color: "#FFF3B0" }] }] },

  // ---------- Meet Murugesan ----------
  { start: 26.1, end: 38, set: "teaStall",
    actors: [{ who: "cust1", x: 30, scale: 1.25, floor: 510, cup: true, mood: "happy" }, { who: "cust3", x: 170, scale: 1.25, floor: 510, cup: true, mood: "happy" },
      m(400, { scale: 1.35, floor: 460, mood: "happy" }), { who: "helper", x: 570, scale: 1.1, floor: 460, mood: "happy", facing: -1 }],
    overlays: [{ type: "pops", items: [
      { at: 27.5, text: "முருகேசன் அண்ணன்", x: 26, y: 10, size: 76 },
      { at: 28.9, text: "(கற்பனை கதாபாத்திரம்)", x: 26, y: 20, size: 40, color: "#fff" },
      { at: 33.3, text: "🏘️ சின்ன Town டீ கடை", x: 26, y: 28, size: 44, color: "#fff" },
      { at: 34.9, text: "≈ 400 டீ / நாள்", x: 26, y: 37, size: 50 }] }] },
  { start: 38, end: 48.1, set: "studio", actors: [m(40, { scale: 1.4, floor: 480, moods: [[38, "think"], [45.6, "happy"]], cash: true })],
    overlays: [{ type: "list", title: "முருகேசன் வசூல் 💰", items: [
      { at: 38.1, label: "☕ ஒரு Cup", amount: "₹10", color: "#2E8B57" },
      { at: 41.6, label: "📦 ஒரு நாள் (400 Cup)", amount: "₹4,000", color: "#2E8B57" },
      { at: 42.9, label: "📅 மாசம்", amount: "₹1,20,000", color: "#2E8B57" }] },
      { type: "pops", items: [{ at: 45.6, text: "நல்ல காசு மாதிரி தெரியுது! 🤑", x: 62, y: 62, size: 60 }] }] },
  { start: 48.1, end: 52.9, set: "studioGreen", actors: [m(60, { scale: 1.4, floor: 480, mood: "think", cash: true })],
    overlays: [METER, { type: "pops", items: [
      { at: 48.3, text: "✋ ₹10", x: 50, y: 42, size: 180 },
      { at: 51.4, text: "ஒவ்வொன்னா கழிப்போம் ➖", x: 52, y: 70, size: 60, color: "#fff" }] }] },

  // ---------- Milk ----------
  { start: 52.9, end: 82.2, set: "teaStall", actors: [m(560, { moods: [[52.9, "think"], [73.1, "shock"], [78, "sad"]] })],
    overlays: [METER, { type: "steps", title: "🥛 முதல்ல பால்", items: [
      { at: 54.4, text: "டீ கடையோட மிகப்பெரிய செலவு" },
      { at: 57.4, text: "📰 சென்னை: 1 Litre ≈ ₹65" },
      { at: 63.8, text: "📈 தனியார் பால் விலை ஏற்றம்" },
      { at: 67.4, text: "1 Litre → ≈ 14 Cup டீ" },
      { at: 73.1, text: "ஒரு Cup பால் = ₹4.60", color: "#FFB4A2" }] }] },

  // ---------- Tea powder + sugar ----------
  { start: 82.2, end: 100.3, set: "teaStall", actors: [m(560, { moods: [[82.2, "think"], [97.6, "shock"]] })],
    overlays: [METER, { type: "steps", title: "🍃 டீ தூள் + சர்க்கரை", items: [
      { at: 83.6, text: "📰 1 Kg டீ தூள் = ₹640" },
      { at: 87.9, text: "2.5 g / Cup = ₹1.60" },
      { at: 92.4, text: "🍬 சர்க்கரை = ₹0.40" },
      { at: 97.6, text: "₹10 டீ → ₹3-க்கு வந்து நிக்குது!", color: "#FFB4A2" }] }] },
  { start: 100.3, end: 111.4, set: "studio", actors: [m(560, { floor: 470, mood: "think" })],
    overlays: [METER, { type: "pops", items: [
      { at: 100.4, text: "இன்னும் பாக்கி: 🔥 Gas • 👷 சம்பளம் • 🏠 வாடகை", x: 40, y: 12, size: 46, color: "#fff" },
      { at: 107.3, text: "₹2?", x: 18, y: 45, size: 110 },
      { at: 108.6, text: "₹1?", x: 36, y: 45, size: 110 },
      { at: 109.9, text: "₹0?!", x: 54, y: 45, size: 110, color: "#FF6B6B" }] }] },

  // ---------- Gas ----------
  { start: 111.4, end: 144.4, set: "teaStall", actors: [m(560, { moods: [[111.4, "think"], [113.7, "shock"], [132.5, "sad"]] })],
    overlays: [METER, { type: "steps", title: "🔥 Gas", items: [
      { at: 113.7, text: "📰 Commercial Cylinder: ஒரே நாள்ல +₹993" },
      { at: 120.1, text: "சென்னை: ஒரு Cylinder ≈ ₹3,237" },
      { at: 123.8, text: "1 Cylinder ≈ 8 நாள் ≈ 3,200 Cup" },
      { at: 129.9, text: "ஒரு Cup Gas = ₹1", color: "#FFB4A2" },
      { at: 132.5, text: "📰 சில கடைகள்: 10 Litre ஒரே தடவை கொதிக்க வச்சு Drum-ல", color: "#FFF3B0" }] }] },

  // ---------- Waste ----------
  { start: 144.4, end: 159.9, set: "teaStall", actors: [m(560, { mood: "sad" })],
    overlays: [METER, { type: "steps", title: "🗑️ வீணா போறது", items: [
      { at: 146.3, text: "🥛 பால் திரிஞ்சு போறது" },
      { at: 147.6, text: "💧 கீழே கொட்டுறது" },
      { at: 149.0, text: "☕ Cup உடையுறது" },
      { at: 150.3, text: "கணக்குல வராது — ஆனா காசு போகும்" },
      { at: 154.0, text: "ஒரு Cup = ₹0.40", color: "#FFB4A2" }] }] },

  // ---------- Worker ----------
  { start: 159.9, end: 186.1, set: "teaStall", actors: [{ who: "helper", x: 440, scale: 1.1, floor: 470, mood: "happy", cup: true }, m(570, { moods: [[159.9, "think"], [176.7, "sad"], [182.9, "shock"]] })],
    overlays: [METER, { type: "steps", title: "👷 ஆள் சம்பளம்", items: [
      { at: 159.9, text: "கவனிங்க: பொருள் + Gas = ₹8 போச்சு", color: "#FFB4A2" },
      { at: 165.3, text: "ஆளும் கடையும் இன்னும் வரல" },
      { at: 168.0, text: "டீ போட, Cup கழுவ ஒரு ஆள்" },
      { at: 172.1, text: "₹600 / நாள் ÷ 400 Cup" },
      { at: 176.7, text: "ஒரு Cup = ₹1.50", color: "#FFB4A2" },
      { at: 182.9, text: "₹10 → வெறும் 50 பைசா!", color: "#FFF3B0" }] }] },

  // ---------- Rent: the villain ----------
  { start: 186.1, end: 190, set: "studioRed", actors: [m(540, { floor: 520, mood: "shock" })],
    overlays: [{ type: "title", text: "உண்மையான Villain 😈", sub: "இன்னும் வரல...", color: "#7A1F12", at: 186.2 }] },
  { start: 190, end: 206.9, set: "teaStall", actors: [m(560, { moods: [[190, "think"], [198.6, "shock"]] })],
    overlays: [METER, { type: "steps", title: "🏠 கடை வாடகை", items: [
      { at: 192.5, text: "சின்ன Town: ₹15,000 / மாசம்" },
      { at: 196.4, text: "= ₹500 / நாள்" },
      { at: 198.6, text: "ஒரு Cup = ₹1.25", color: "#FFB4A2" },
      { at: 200.9, text: "முருகேசன் கையில: −75 பைசா 😱", color: "#FFB4A2" }] }] },
  { start: 206.9, end: 224.6, set: "studioRed", actors: [m(560, { floor: 480, mood: "sad" })],
    overlays: [METER, { type: "steps", items: [
      { at: 206.9, text: "ஆமாம், மைனஸ்! ➖", color: "#FFB4A2" },
      { at: 208.8, text: "400 டீ வித்தும் ≈ ₹300 நஷ்டம் / நாள்" },
      { at: 213.7, text: "₹4,000 வசூல் → கையில ஒண்ணுமே இல்ல" },
      { at: 218.1, text: "இன்னும் சேர்க்கல: Current Bill, கடை செலவு, அவர் சம்பளம்", color: "#FFF3B0" }] }] },

  // ---------- Chennai ----------
  { start: 224.6, end: 248.3, set: "studio", actors: [m(560, { floor: 470, moods: [[224.6, "think"], [236.5, "shock"]] })],
    overlays: [{ type: "steps", title: "🏙️ சென்னை இன்னும் மோசம்", items: [
      { at: 228.4, text: "📰 சங்கம்: சராசரி வாடகை ≈ ₹60,000 / மாசம்" },
      { at: 236.5, text: "நம்ம கணக்கை விட 4 மடங்கு!" },
      { at: 243.6, text: "÷ 400 டீ = ₹2,000 / நாள்" },
      { at: 245.5, text: "ஒரு Cup = ₹5 வாடகை மட்டுமே!", color: "#FFB4A2" }] }] },
  { start: 248.3, end: 264.1, set: "studio",
    overlays: [{ type: "list", title: "சென்னை: ₹15 டீ", items: [
      { at: 250.3, label: "📦 பொருள் + Gas + வீண்", amount: "₹8.00" },
      { at: 253.7, label: "👷 ஆள்", amount: "₹1.50" },
      { at: 254.9, label: "🏠 வாடகை", amount: "₹5.00" }],
      total: { at: 256.4, label: "மொத்தம்", amount: "₹14.50" } },
      { type: "pops", items: [
        { at: 258.6, text: "மிச்சம் 50 பைசா", x: 22, y: 30, size: 76 },
        { at: 261.1, text: "400 டீ = ₹200 / நாள்", x: 22, y: 48, size: 56, color: "#fff" }] }] },
  { start: 264.1, end: 271.9, set: "teaStall", actors: [m(560, { mood: "happy", cup: true })],
    overlays: [{ type: "pops", items: [
      { at: 264.2, text: "டீ மட்டும் வச்சு கணக்கு நிக்காது", x: 35, y: 12, size: 54, color: "#fff" },
      { at: 267.7, text: "➕ 🍩 வடை  🥟 பஜ்ஜி", x: 35, y: 30, size: 76 }] }] },

  // ---------- Price hike ----------
  { start: 271.9, end: 277.4, set: "studio", actors: [m(540, { floor: 520, moods: [[271.9, "think"], [274.3, "happy"]] })],
    overlays: [{ type: "pops", items: [
      { at: 272.0, text: "அப்புறம் எப்படி ஓடுது? 🤔", x: 50, y: 12, size: 70, color: "#fff" },
      { at: 274.3, text: "Simple: விலையை ஏத்திட்டாங்க!", x: 50, y: 28, size: 64 }] }] },
  { start: 277.4, end: 292.6, set: "studio", actors: [m(40, { scale: 1.4, floor: 480, mood: "think" })],
    overlays: [{ type: "list", title: "📰 சங்கம் அறிவிப்பு (Sept 1)", items: [
      { at: 279.0, label: "☕ டீ", amount: "₹12 → ₹15" },
      { at: 282.5, label: "☕ Coffee", amount: "₹15 → ₹20" },
      { at: 287.4, label: "🗓️ கடைசி விலை மாற்றம்", amount: "3 வருஷம்", color: "#1E5AA8" },
      { at: 289.8, label: "📈 செலவு", amount: "ஏறிடுச்சு" }] }] },

  // ---------- ₹12 math ----------
  { start: 292.6, end: 323.5, set: "teaStall", actors: [m(50, { scale: 1.4, floor: 490, moods: [[292.6, "think"], [312.1, "happy"], [317.3, "sad"]] })],
    overlays: [{ type: "list", title: "₹12 டீ கணக்கு", items: [
      { at: 292.7, label: "☕ விலை", amount: "₹12", color: "#2E8B57" },
      { at: 296.0, label: "📦 பொருள் + Gas + வீண்", amount: "−₹8" },
      { at: 300.9, label: "✅ ஒரு Cup மிச்சம்", amount: "₹4", color: "#2E8B57" },
      { at: 304.2, label: "× 400 Cup", amount: "₹1,600", color: "#2E8B57" },
      { at: 308.0, label: "👷 ஆள் + 🏠 வாடகை", amount: "−₹1,100" }],
      total: { at: 312.1, label: "நாள் லாபம்", amount: "₹500", color: "#2E8B57" } },
      { type: "pops", items: [
        { at: 315.0, text: "மாசம் ₹15,000", x: 22, y: 10, size: 66 },
        { at: 317.3, text: "⏰ காலை 4 மணி → ராத்திரி வரை உழைப்பு", x: 26, y: 22, size: 38, color: "#fff" }] }] },
  { start: 323.5, end: 337.5, set: "studioGreen",
    overlays: [{ type: "pops", items: [
      { at: 324.4, text: "வெறும் ₹2 வித்தியாசம்", x: 50, y: 14, size: 80 },
      { at: 326.2, text: "நமக்கு = சில்லறை 🪙", x: 50, y: 32, size: 60, color: "#fff" },
      { at: 327.8, text: "முருகேசனுக்கு = ₹24,000 / மாசம் 💰", x: 50, y: 50, size: 64 },
      { at: 334.4, text: "நஷ்டம் ➡️ லாபம்", x: 50, y: 68, size: 80, color: "#C9E4CA" }] }] },

  // ---------- Slow days ----------
  { start: 337.5, end: 374.2, set: "teaRain", actors: [m(560, { mood: "sad" })],
    overlays: [{ type: "steps", title: "🌧️ கூட்டம் இல்லாத நாள்", items: [
      { at: 341.1, text: "எல்லா நாளும் 400 டீ விற்காது" },
      { at: 343.6, text: "🌧️ மழை • 😶 கூட்டம் இல்ல • 🏪 புது கடை" },
      { at: 347.6, text: "சில நாள் 250 டீ தான்" },
      { at: 357.4, text: "₹12 டீ: 250 × ₹4 = ₹1,000 − ₹1,100 = −₹100", color: "#FFB4A2" },
      { at: 366.8, text: "₹10 டீ: 250 × ₹2 = ₹500 − ₹1,100 = −₹600", color: "#FFB4A2" }] }] },
  { start: 374.2, end: 384, set: "studioRed", actors: [m(540, { floor: 520, mood: "sad" })],
    overlays: [{ type: "pops", items: [
      { at: 374.3, text: "வியாபாரம் ஆனாலும் ஆகாட்டியும்", x: 50, y: 12, size: 60, color: "#fff" },
      { at: 376.0, text: "🏠 வாடகை + 👷 சம்பளம் ஓடிக்கிட்டே இருக்கும்", x: 50, y: 26, size: 56 }] }] },

  // ---------- How many cups for ₹20,000? ----------
  { start: 384, end: 395.5, set: "studio", actors: [m(560, { floor: 470, mood: "think" })],
    overlays: [{ type: "steps", title: "🎯 மாசம் ₹20,000 கையில நிக்கணும்னா?", items: [
      { at: 389.8, text: "= ₹667 / நாள்" },
      { at: 393.5, text: "எத்தனை டீ விற்கணும்? ❓", color: "#FFF3B0" }] }] },
  { start: 395.5, end: 414, set: "studio", overlays: [{ type: "bars", items: [
      { at: 396.0, label: "₹10 டீ", value: 880, text: "≈ 880 Cup", color: "#E76F51" },
      { at: 406.5, label: "₹12 டீ", value: 440, text: "≈ 440 Cup", color: "#F4A261" },
      { at: 409.7, label: "₹15 டீ", value: 250, text: "≈ 250 Cup", color: "#2A9D8F" }] },
    { type: "pops", items: [
      { at: 402.9, text: "400 இல்ல — கிட்டத்தட்ட 2 மடங்கு!", x: 50, y: 62, size: 56, color: "#FFB4A2" },
      { at: 412.9, text: "இதான் அந்த Number 🔢", x: 50, y: 74, size: 56, color: "#fff" }] }] },

  // ---------- Milk and gas hikes ----------
  { start: 414, end: 434.3, set: "teaStall", actors: [m(560, { moods: [[414, "think"], [425.5, "happy"], [426.9, "shock"]] })],
    overlays: [{ type: "steps", title: "🥛 பால் +₹5 / Litre ஆனா?", items: [
      { at: 420.1, text: "ஒரு Cup = +36 பைசா" },
      { at: 425.5, text: "நமக்கு ஒண்ணுமே இல்ல 🤷" },
      { at: 426.9, text: "400 Cup = +₹143 / நாள்" },
      { at: 431.2, text: "மாசம் ≈ +₹4,300", color: "#FFB4A2" }] }] },
  { start: 434.3, end: 456.9, set: "teaStall", actors: [m(560, { mood: "sad" })],
    overlays: [{ type: "steps", title: "🔥 Gas-ம் அப்படிதான்", items: [
      { at: 435.5, text: "மே மாச ஏற்றம் ₹993 ÷ 3,200 Cup" },
      { at: 439.4, text: "= ஒரு Cup ≈ 31 பைசா" },
      { at: 443.2, text: "(நம்ம ₹1 Gas கணக்குக்குள்ள தான்)" },
      { at: 447.1, text: "400 Cup = ₹124 / நாள்" },
      { at: 452.0, text: "மாசம் ≈ ₹3,700", color: "#FFB4A2" }] }] },
  { start: 456.9, end: 472.9, set: "studioRed", actors: [m(40, { scale: 1.4, floor: 480, mood: "sad" })],
    overlays: [{ type: "list", title: "மாசச் சுமை 📉", items: [
      { at: 457.0, label: "🔥 Gas ஏற்றம் (ஏற்கனவே)", amount: "−₹3,700" },
      { at: 464.6, label: "🥛 பால் +₹5 ஆனா", amount: "−₹4,300" }] },
      { type: "pops", items: [{ at: 469.4, text: "விலை ஏத்தாம வேற வழி இல்ல", x: 62, y: 56, size: 56, color: "#fff" }] }] },

  // ---------- The truth ----------
  { start: 472.9, end: 495.4, set: "studioGreen", actors: [m(560, { floor: 470, mood: "think" })],
    overlays: [{ type: "steps", title: "💡 ஒரு உண்மை", items: [
      { at: 474.8, text: "₹10 கடை = நல்லவங்க? வேற வழி இல்லாம இருக்கலாம்" },
      { at: 481.9, text: "விலை ஏத்துன கடை = பேராசை? இல்ல" },
      { at: 485.7, text: "📰 சங்கத் தலைவர் கூற்று: சென்னையில் ~20% கடைகள் மூடல்", color: "#FFF3B0" },
      { at: 492.9, text: "கணக்கு ரொம்ப Tight 😬", color: "#FFB4A2" }] }] },

  // ---------- Recap ----------
  { start: 495.4, end: 526, set: "studio", actors: [m(40, { scale: 1.4, floor: 480, moods: [[495.4, "think"], [518.7, "sad"]] })],
    overlays: [{ type: "list", title: "₹10 டீ: உண்மையான கணக்கு", items: [
      { at: 499.9, label: "🥛 பால்", amount: "₹4.60" },
      { at: 503.7, label: "🍃 டீ தூள்", amount: "₹1.60" },
      { at: 505.8, label: "🍬 சர்க்கரை", amount: "₹0.40" },
      { at: 507.9, label: "🔥 Gas", amount: "₹1.00" },
      { at: 509.6, label: "🗑️ வீணா போறது", amount: "₹0.40" },
      { at: 511.6, label: "= பொருள் மொத்தம்", amount: "₹8.00", color: "#1E5AA8" },
      { at: 513.6, label: "👷 ஆள்", amount: "₹1.50" },
      { at: 516.4, label: "🏠 வாடகை", amount: "₹1.25" }],
      total: { at: 518.7, label: "மிச்சம்", amount: "−₹0.75" } }] },

  // ---------- 3 lessons ----------
  { start: 526, end: 557.9, set: "studioGreen", actors: [m(560, { floor: 470, mood: "happy" })],
    overlays: [{ type: "steps", title: "📌 3 விஷயம்", items: [
      { at: 529.4, text: "1️⃣ டீ ₹2 ஏறினா = பேராசை இல்ல", color: "#C9E4CA" },
      { at: 534.0, text: "பெரும்பகுதி பால், Gas, வாடகை கணக்கு" },
      { at: 537.9, text: "2️⃣ வருமானம் ≠ லாபம்", color: "#BDE3F5" },
      { at: 541.4, text: "400 டீ ≈ ₹4,800 வசூல் → கையில 1/10 தான்" },
      { at: 548.0, text: "3️⃣ வசூல் இல்ல — ஒவ்வொரு Cup மிச்சம் பாருங்க", color: "#FFE29A" }] }] },

  // ---------- Ending ----------
  { start: 557.9, end: 574.5, set: "teaStall",
    actors: [{ who: "cust2", x: 30, scale: 1.25, floor: 520, cup: true, mood: "happy" }, { who: "cust1", x: 180, scale: 1.25, floor: 520, cup: true, mood: "happy" }, m(420, { scale: 1.35, floor: 520, mood: "happy" })],
    overlays: [{ type: "pops", items: [
      { at: 558.0, text: "அடுத்த தடவை டீ குடிக்கும்போது...", x: 50, y: 8, size: 52, color: "#fff" },
      { at: 561.0, text: "🥛 பால்", x: 12, y: 22, size: 50 },
      { at: 561.8, text: "🍃 டீ தூள்", x: 29, y: 22, size: 50 },
      { at: 562.6, text: "🔥 Gas", x: 45, y: 22, size: 50 },
      { at: 565.0, text: "🏠 வாடகை", x: 60, y: 22, size: 50 },
      { at: 566.0, text: "⏰ 4 AM உழைப்பு", x: 80, y: 22, size: 50 },
      { at: 570.4, text: "₹10–15 = சின்ன காசு இல்ல 🙏", x: 50, y: 33, size: 56, color: "#C9E4CA" }] }] },
  { start: 574.5, end: 587, set: "studio", actors: [m(20, { floor: 470, mood: "happy", cup: true })],
    overlays: [{ type: "pops", items: [
      { at: 574.5, text: "உங்க ஊர்ல டீ எவ்வளவு? ☕", x: 55, y: 14, size: 70, color: "#fff" },
      { at: 576.5, text: "💬 Comment-ல சொல்லுங்க", x: 55, y: 30, size: 60 },
      { at: 578.0, text: "₹12 நியாயமா? ஜாஸ்தியா?", x: 55, y: 45, size: 54, color: "#fff" },
      { at: 581.8, text: "👍 Like  🔔 Subscribe", x: 55, y: 61, size: 76, color: "#FF6B6B" },
      { at: 585.2, text: "அடுத்த Video-ல சந்திப்போம் 👋", x: 55, y: 76, size: 50, color: "#C9E4CA" }] }] },
];
