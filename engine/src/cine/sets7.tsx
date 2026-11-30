import React from "react";
import { Clouds, Ctx, L, Layer, PAL, Sky, Skyline, Time, W } from "./sets";
import { plant, range, rnd, walker } from "./sets4";
import type { Set6 } from "./sets6";

// Seventh family (from the UPI outage explainer): a street-side ATM kiosk under a bank building (the machine can be
// working, out of cash or shut with the shutter half down) and a petrol bunk with pumps, a canopy and queued two-wheelers.
// Ink-ready, with ambient motion (traffic, flags, flickering tube, birds). Opt-in: older videos never name these sets.
export type Name7 = "atmBooth" | "petrolBunk";
export type Set7 = Omit<Set6, "name"> & { name: Set6["name"] | Name7; atm?: "ok" | "empty" | "shut" };
export const NAMES7: string[] = ["atmBooth", "petrolBunk"];
const FONT = "'Noto Sans Tamil', 'Noto Sans', sans-serif";
const BUNK_SIGN = "ஸ்ரீ வேலன் பெட்ரோல் பங்க்";

const bike = (x: number, y: number, s: number, c: string, flip = false) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
  <ellipse className="soft" cx={0} cy={2} rx={46} ry={5} fill="#000" opacity={0.25} />
  <circle cx={-30} cy={-14} r={14} fill="#222" /><circle cx={-30} cy={-14} r={6} fill="#999" /><circle cx={30} cy={-14} r={14} fill="#222" /><circle cx={30} cy={-14} r={6} fill="#999" />
  <path d="M-36 -28 Q-34 -46 -12 -46 H14 L24 -28 Z" fill={c} /><path d="M-26 -50 H6 Q12 -50 12 -44 H-30Z" fill="#2a2a2a" />
  <path d="M24 -28 L30 -14 M22 -30 L30 -62 M22 -62 H40" stroke="#444" strokeWidth={4} strokeLinecap="round" fill="none" /><circle cx={38} cy={-56} r={4} fill="#FFE9A8" />
</g>;
const car = (x: number, y: number, s: number, c: string) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-60 -10 V-28 Q-58 -36 -40 -38 L-24 -58 H28 L46 -38 Q62 -36 62 -24 V-10Z" fill={c} /><path d="M-18 -54 H-2 V-38 H-32Z M4 -54 H24 L38 -38 H4Z" fill="#BFE3F2" />
  <circle cx={-34} cy={-10} r={12} fill="#222" /><circle cx={36} cy={-10} r={12} fill="#222" /><circle cx={-34} cy={-10} r={5} fill="#aaa" /><circle cx={36} cy={-10} r={5} fill="#aaa" />
</g>;
const wires = (y: number) => <g fill="none" stroke="#2a2a2a" strokeWidth={1.4} opacity={0.75}><path d={`M${L} ${y} Q200 ${y + 26} 520 ${y + 4} T${L + W} ${y + 10}`} /><path d={`M${L} ${y + 12} Q260 ${y + 40} 560 ${y + 16} T${L + W} ${y + 22}`} /></g>;
const crow = (x: number, y: number, f: number, k: number) => { const fl = Math.sin(f * 0.5 + k) * 6; return <g transform={`translate(${x} ${y})`}><path d={`M-10 ${fl} Q-4 -2 0 0 Q4 -2 10 ${fl}`} stroke="#222" strokeWidth={2.4} fill="none" /></g>; };

// ---------- 1. ATM kiosk on a busy street ----------
const flickOn = (c: Ctx) => Math.floor(c.f / 5) % 11 !== 0;
const Atm = {
  far: (c: Ctx) => <g><Skyline {...c} /></g>,
  building: (c: Ctx) => { const on = c.time !== "day", p = PAL[c.time]; return <g>
    {/* neighbours: a medical shop and a mobile shop, both shut-looking at the edges */}
    <rect x={L} y={90} width={W} height={300} fill={p.mid2} />
    {range(9).map((i) => { const x = L + i * 170; if (i === 3 || i === 4) return null; return <g key={i}>
      <rect x={x + 6} y={110 + (i % 2) * 14} width={158} height={256 - (i % 2) * 14} fill={["#E8D7B8", "#CFE0D8", "#EAD0C2", "#D8D2E8"][i % 4]} />
      {range(3).map((j) => <rect key={j} x={x + 22 + j * 46} y={136 + (i % 2) * 14} width={32} height={40} fill={on ? "#FFD98A" : "#7A98A8"} stroke="#fff" strokeWidth={3} />)}
      <rect x={x + 6} y={218} width={158} height={18} fill={["#2A9D8F", "#C1121F", "#E9A23B", "#1E5AA8"][i % 4]} />
      <rect x={x + 18} y={246} width={134} height={120} fill="#3A3A3A" />{range(14).map((j) => <path key={j} d={`M${x + 18} ${250 + j * 8} H${x + 152}`} stroke="#555" strokeWidth={2} />)}
      <rect x={x + 120} y={150} width={26} height={16} fill="#E8E8E8" /><rect x={x + 120} y={166} width={26} height={3} fill="#999" />
    </g>; })}
    {/* the bank building above the kiosk */}
    <rect x={190} y={24} width={420} height={346} fill="#F1E6D2" /><rect className="soft" x={520} y={24} width={90} height={346} fill="#000" opacity={0.08} />
    <rect x={190} y={20} width={420} height={10} fill="#C9B79C" />
    {range(4).map((j) => <g key={j}><rect x={214 + j * 98} y={36} width={70} height={40} fill={on ? "#FFE9A8" : "#9CC3D6"} stroke="#FFFDF5" strokeWidth={4} /><path d={`M${249 + j * 98} 36 V76`} stroke="#FFFDF5" strokeWidth={3} />{range(4).map((g) => <path key={g} d={`M${214 + j * 98} ${44 + g * 9} H${284 + j * 98}`} stroke="#6b6b6b" strokeWidth={1} opacity={0.6} />)}</g>)}
    <rect x={200} y={84} width={400} height={34} rx={4} fill="#123A6B" /><text x={340} y={108} textAnchor="middle" fontSize={19} fontWeight={800} fill="#FFFDF5" fontFamily={FONT}>மக்கள் வங்கி</text><rect x={470} y={88} width={120} height={26} rx={3} fill={flickOn(c) ? "#E63946" : "#8a2a32"} /><text x={530} y={108} textAnchor="middle" fontSize={19} fontWeight={800} fill="#FFFDF5" fontFamily={FONT}>24x7 ATM</text>
    {[220, 580].map((x) => <g key={x}><rect x={x - 10} y={126} width={20} height={240} fill="#E3D4B8" /><rect className="soft" x={x + 4} y={126} width={6} height={240} fill="#000" opacity={0.08} /></g>)}
    {/* stains and a poster on the wall */}
    <path className="soft" d="M200 300 q10 30 0 60 M598 280 q-8 40 0 80" stroke="#8a7a5a" strokeWidth={6} opacity={0.25} fill="none" />
    <g transform="translate(560 200) rotate(3)"><rect width={34} height={46} fill="#FFFDF5" /><rect x={4} y={4} width={26} height={16} fill="#E63946" /><path d="M6 28 H28 M6 34 H24 M6 40 H20" stroke="#555" strokeWidth={2} /></g>
    {wires(20)}
    {range(4).map((i) => crow(60 + i * 26, 34 + ((i * 7) % 6), c.f, i))}
  </g>; },
  kiosk: (c: Ctx, state: "ok" | "empty" | "shut") => { const flick = state === "ok" || Math.floor(c.f / 5) % 9 !== 0; return <g>
    <rect x={268} y={128} width={264} height={240} fill="#2C3E50" />
    <rect x={276} y={136} width={248} height={226} fill="#BFE3F2" opacity={0.9} /><path className="soft" d="M290 140 L330 140 L290 240Z" fill="#fff" opacity={0.35} />
    <rect x={276} y={136} width={248} height={10} fill="#E3EEF3" />{range(10).map((i) => <circle key={i} cx={290 + i * 24} cy={141} r={2} fill="#9AA4AA" />)}
    {/* card logos sticker on the glass */}
    <g opacity={flick ? 1 : 0.85}><rect x={452} y={170} width={56} height={22} rx={3} fill="#FFFDF5" /><circle cx={468} cy={181} r={6} fill="#E63946" /><circle cx={476} cy={181} r={6} fill="#F2C14E" opacity={0.85} /><rect x={486} y={177} width={16} height={8} fill="#1E5AA8" /></g>
    {/* the machine */}
    <rect x={350} y={214} width={100} height={148} rx={6} fill="#D7DBDD" /><rect x={350} y={214} width={100} height={20} rx={6} fill="#123A6B" />
    <rect x={362} y={244} width={76} height={50} rx={3} fill={state === "ok" ? "#1E5AA8" : "#2a2a2a"} />
    {state === "ok" && <g><rect x={370} y={256} width={60} height={6} fill="#7FDBFF" /><rect x={370} y={270} width={40} height={6} fill="#7FDBFF" /></g>}
    {state !== "ok" && <text x={400} y={276} textAnchor="middle" fontSize={13} fontWeight={800} fill="#FF5A4E" fontFamily={FONT} opacity={0.6 + 0.4 * Math.abs(Math.sin(c.f / 8))}>NO CASH</text>}
    <rect x={366} y={302} width={68} height={22} rx={3} fill="#9AA4AA" />{range(9).map((i) => <rect key={i} x={370 + (i % 3) * 22} y={304 + Math.floor(i / 3) * 6} width={18} height={4} fill="#5b6266" />)}
    <rect x={372} y={332} width={56} height={6} fill="#2a2a2a" />
    {/* door frame and handle */}
    <path d="M276 136 V362 M524 136 V362 M338 136 V362" stroke="#2C3E50" strokeWidth={5} /><rect x={330} y={280} width={4} height={30} fill="#999" />
    {state === "shut" && <g>
      <rect x={270} y={204} width={260} height={92} fill="#7A8288" />{range(12).map((i) => <path key={i} d={`M270 ${210 + i * 7.5} H530`} stroke="#5c6368" strokeWidth={2} />)}
      <rect x={270} y={292} width={260} height={6} fill="#4a5054" />
      <g transform="translate(400 250) rotate(-3)"><rect x={-66} y={-22} width={132} height={44} fill="#FFFDF5" stroke="#C0392B" strokeWidth={3} /><text y={8} textAnchor="middle" fontSize={20} fontWeight={800} fill="#C0392B" fontFamily={FONT}>பணம் இல்லை</text></g>
    </g>}
    <rect x={262} y={362} width={276} height={10} fill="#8C8C8C" />
  </g>; },
  street: (c: Ctx) => { const p = PAL[c.time], a = ((c.f * 2.4) % 1900) - 450, b = 1300 - ((c.f * 1.7) % 1900); return <g>
    <rect x={L} y={366} width={W} height={92} fill={p.walk} />{range(28).map((i) => <path key={i} d={`M${L + i * 52} 366 L${L + i * 52 - 30} 458`} stroke="#000" strokeOpacity={0.1} strokeWidth={2} />)}
    {[392, 422].map((y) => <path key={y} d={`M${L} ${y} H${L + W}`} stroke="#000" strokeOpacity={0.08} strokeWidth={2} />)}
    <rect x={L} y={456} width={W} height={8} fill="#7d7468" /><rect x={L} y={464} width={W} height={80} fill={p.road} />
    {range(16).map((i) => <rect key={i} x={L + i * 100} y={500} width={48} height={5} fill="#F4F1E8" opacity={0.7} />)}
    <g className="soft">{car(a, 530, 0.8, "#E9A23B")}</g><g className="soft">{car(b, 545, 0.75, "#2A6FB0")}</g>
    {plant(120, 366, 0.9)}{plant(690, 366, 0.8, "#2E6E8E")}
    <g transform="translate(-60 366)"><rect x={-6} y={-200} width={12} height={200} fill="#5b5b5b" /><rect x={-30} y={-210} width={60} height={10} fill="#5b5b5b" /><rect className="soft" x={-26} y={-200} width={52} height={60} fill="#FFF7D6" opacity={c.time === "day" ? 0 : 0.25} /></g>
  </g>; },
};

// ---------- 2. Petrol bunk ----------
const Bunk = {
  far: (c: Ctx) => <g><Skyline {...c} />{range(3).map((i) => walker(-200 + ((c.f * 0.6 + i * 420) % 1400), 342, 0.8, ["#E76F51", "#2A9D8F", "#577590"][i], c.f, i))}</g>,
  canopy: (c: Ctx, sign: string) => <g>
    <rect x={L} y={300} width={W} height={60} fill="#C8BBA6" />
    {/* pillars and the big canopy */}
    {[130, 670].map((x) => <g key={x}><rect x={x - 12} y={110} width={24} height={250} fill="#E8E8E8" /><rect className="soft" x={x + 4} y={110} width={8} height={250} fill="#000" opacity={0.1} /></g>)}
    <path d="M-40 60 H840 L820 112 H-20Z" fill="#F7F7F2" /><rect x={-40} y={60} width={880} height={18} fill="#C1121F" /><rect x={-30} y={96} width={860} height={10} fill="#1E5AA8" />
    <rect x={220} y={76} width={360} height={22} rx={3} fill="#FFFDF5" /><text x={400} y={93} textAnchor="middle" fontSize={16} fontWeight={800} fill="#C1121F" fontFamily={FONT}>{sign}</text>
    {range(6).map((i) => <rect key={i} x={40 + i * 140} y={108} width={60} height={6} fill="#FFFCEB" />)}
    <g className="soft">{range(6).map((i) => <rect key={i} x={20 + i * 140} y={114} width={100} height={120} fill="#FFF7D6" opacity={0.07} />)}</g>
    {/* price board on the right */}
    <g transform="translate(740 150)"><rect x={-6} y={0} width={12} height={210} fill="#666" /><rect x={-50} y={-20} width={100} height={110} rx={4} fill="#123A6B" stroke="#FFFDF5" strokeWidth={3} />
      <text y={4} textAnchor="middle" fontSize={13} fontWeight={800} fill="#FFFDF5" fontFamily={FONT}>பெட்ரோல்</text><rect x={-38} y={12} width={76} height={20} fill="#111" />
      <text y={44} textAnchor="middle" fontSize={13} fontWeight={800} fill="#FFFDF5" fontFamily={FONT}>டீசல்</text><rect x={-38} y={52} width={76} height={20} fill="#111" />
      {range(2).map((r) => range(4).map((k) => <rect key={r * 4 + k} x={-34 + k * 18} y={16 + r * 40} width={12} height={12} fill="#FF7B3A" opacity={0.85} />))}</g>
  </g>,
  pumps: (c: Ctx) => <g>
    {[270, 530].map((x, i) => <g key={x}>
      <rect x={x - 70} y={350} width={140} height={14} fill="#9a9a9a" /><rect x={x - 70} y={346} width={140} height={6} fill="#F2C14E" />
      <rect x={x - 34} y={200} width={68} height={150} rx={6} fill="#F7F7F2" /><rect x={x - 34} y={200} width={68} height={24} rx={6} fill="#C1121F" />
      <rect x={x - 24} y={234} width={48} height={30} fill="#111" /><text x={x} y={255} textAnchor="middle" fontSize={14} fontFamily="monospace" fill="#7CFC9A">{(Math.floor(c.f / 3 + i * 37) % 1000).toString().padStart(3, "0")}</text>
      <rect x={x - 24} y={272} width={48} height={22} fill="#E3E3E3" />{range(6).map((k) => <rect key={k} x={x - 20 + (k % 3) * 15} y={275 + Math.floor(k / 3) * 9} width={10} height={6} fill="#999" />)}
      <path d={`M${x + 34} 250 Q${x + 64} 280 ${x + 46} 320`} stroke="#222" strokeWidth={5} fill="none" /><rect x={x + 36} y={238} width={14} height={30} rx={3} fill="#333" />
      {/* the pay-by-scan standee */}
      <g transform={`translate(${x - 54} 318)`}><rect x={-14} y={-38} width={28} height={38} rx={2} fill="#1E5AA8" /><rect x={-10} y={-34} width={20} height={20} fill="#fff" />{range(9).map((k) => (k * 5) % 3 !== 1 ? <rect key={k} x={-9 + (k % 3) * 6.4} y={-33 + Math.floor(k / 3) * 6.4} width={5} height={5} fill="#111" /> : null)}<rect x={-2} y={0} width={4} height={30} fill="#555" /></g>
    </g>)}
  </g>,
  ground: (c: Ctx) => <g>
    <rect x={L} y={360} width={W} height={180} fill="#B5ADA0" />{range(18).map((i) => <path key={i} d={`M${L + i * 90} 360 L${L + i * 110 - 140} 540`} stroke="#000" strokeOpacity={0.08} strokeWidth={2} />)}
    {range(8).map((i) => <ellipse key={i} className="soft" cx={L + 120 + (i * 173) % W} cy={400 + (i * 37) % 90} rx={22} ry={6} fill="#3a3a3a" opacity={0.18} />)}
    <path d="M-100 420 H900" stroke="#F2C14E" strokeWidth={4} strokeDasharray="30 20" opacity={0.7} />
    {bike(-60, 440, 1.0, "#2A9D8F")}{bike(860, 440, 1.0, "#E76F51", true)}
    {plant(-170, 360, 0.9)}{plant(960, 360, 0.9, "#2E6E8E")}
  </g>,
};

export const buildSet7 = (ref: Set7, f: number, t: number): Layer[] | null => {
  if (!NAMES7.includes(ref.name)) return null;
  const c: Ctx = { f, t, time: (ref.time ?? "day") as Time, rain: !!ref.rain, sign: ref.sign };
  const k = (l: Layer[]) => l.map((x) => ({ ...x, ink: true }));
  switch (ref.name as Name7) {
    case "atmBooth": return k([{ d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.35, node: Atm.far(c) }, { d: 0.85, node: Atm.building(c) }, { d: 0.95, node: Atm.kiosk(c, ref.atm ?? "ok") }, { d: 1, node: Atm.street(c) }]);
    case "petrolBunk": return k([{ d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.4, node: Bunk.far(c) }, { d: 0.9, node: Bunk.canopy(c, ref.sign ?? BUNK_SIGN) }, { d: 1, node: <g>{Bunk.ground(c)}{Bunk.pumps(c)}</g> }]);
    default: return null;
  }
};
// boxes that labels must keep clear of (the bank and ATM signs, the bunk name and price board), scene coordinates
export const signBoxes7 = (s: Set7) => (s.name === "atmBooth" ? [{ x0: 200, y0: 84, x1: 600, y1: 118 }] : s.name === "petrolBunk" ? [{ x0: 220, y0: 76, x1: 580, y1: 98 }, { x0: 690, y0: 130, x1: 790, y1: 240 }] : []);
