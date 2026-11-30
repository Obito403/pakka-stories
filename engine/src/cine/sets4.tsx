import React from "react";
import { Clouds, Ctx, L, Layer, Sky, Time, W } from "./sets";
import type { Set3 } from "./sets3";

// Fourth family of layered environments (from the health / healthy-ageing video): a Japanese residential street, a Tamil
// home hall, a doctor's clinic, a morning walking track, a home staircase (cluttered or made safe), an exercise room,
// a brand data studio (Navy / Gold / Ivory) and a dining-table top. Ink-ready like sets3: `soft` parts stay unlined.
export type Name4 = "japanStreet" | "homeHall" | "clinic" | "parkTrack" | "stairHall" | "exerciseRoom" | "studio" | "tableTop";
export type Set4 = Omit<Set3, "name"> & { name: Set3["name"] | Name4; safe?: boolean };
export const NAMES4: string[] = ["japanStreet", "homeHall", "clinic", "parkTrack", "stairHall", "exerciseRoom", "studio", "tableTop"];
const FONT = "'Noto Sans Tamil', 'Noto Sans', sans-serif";
const R = L + W; // right edge of the wide layers
export const night = (c: Ctx, o = 0.35) => (c.time === "night" ? o : c.time === "dusk" ? o * 0.35 : 0);
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const rnd = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

export const signBoxes4 = (s: Set4): { x0: number; y0: number; x1: number; y1: number }[] =>
  s.name === "exerciseRoom" ? [{ x0: 470, y0: 66, x1: 690, y1: 104 }] : [];

// ---------- shared pieces ----------
export const tileFloor = (y: number, a: string, b: string, size = 46) => <g>
  <rect x={L} y={y} width={W} height={460 - y + 40} fill={a} />
  {range(Math.ceil(W / size) + 1).map((i) => range(Math.ceil((500 - y) / (size * 0.5)) + 1).map((j) => (i + j) % 2 ? <rect key={`${i}-${j}`} x={L + i * size - (j % 2) * size * 0.5} y={y + j * size * 0.5} width={size} height={size * 0.5} fill={b} /> : null))}
  <rect className="soft" x={L} y={y} width={W} height={18} fill="#000" opacity={0.12} />
</g>;
export const plant = (x: number, y: number, s = 1, pot = "#C1572B") => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-14 0 L-18 -26 H18 L14 0Z" fill={pot} /><rect x={-19} y={-30} width={38} height={6} rx={2} fill={pot} />{[-40, -18, 6, 28, 44].map((a, i) => <path key={i} d={`M0 -28 Q${a * 0.6} -60 ${a} ${-70 - (i % 2) * 14}`} stroke="#2E7D46" strokeWidth={7} strokeLinecap="round" fill="none" />)}<path d="M0 -28 Q-6 -66 -2 -84" stroke="#3E9B5A" strokeWidth={6} strokeLinecap="round" fill="none" /></g>;
export const frame = (x: number, y: number, w: number, h: number, inner: React.ReactNode, wood = "#6B4423") => <g><rect x={x} y={y} width={w} height={h} fill={wood} rx={2} /><rect x={x + 5} y={y + 5} width={w - 10} height={h - 10} fill="#F3EBDD" />{inner}<rect className="soft" x={x} y={y + h} width={w} height={5} fill="#000" opacity={0.12} /></g>;
export const fan = (x: number, y: number, f: number) => { const a = (f * 23) % 360; return <g><path d={`M${x} ${y - 60} V${y}`} stroke="#777" strokeWidth={4} /><g transform={`translate(${x} ${y}) rotate(${a})`}>{[0, 120, 240].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 0 Q30 -8 70 -4 Q72 2 70 6 Q30 8 0 0Z" fill="#E8E2D4" opacity={0.92} />)}</g><ellipse cx={x} cy={y} rx={12} ry={8} fill="#9a8f7a" /></g>; };
export const tube = (x: number, y: number, on: boolean) => <g><rect x={x} y={y} width={120} height={9} rx={4} fill={on ? "#FFFCEB" : "#ddd"} /><rect x={x - 6} y={y - 2} width={132} height={4} fill="#bbb" />{on && <rect className="soft" x={x - 80} y={y + 6} width={280} height={160} fill="#FFF7D6" opacity={0.12} />}</g>;
export const windowGrill = (x: number, y: number, w: number, h: number, c: Ctx, curtain = "#C0504D") => { const sky = c.time === "night" ? "#1B2A4A" : c.time === "dusk" ? "#F2A65A" : "#BFE3F2"; return <g>
  <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} fill="#E9DFC8" />
  <rect x={x} y={y} width={w} height={h} fill={sky} />
  {c.time !== "night" && <g><path d={`M${x} ${y + h * 0.75} Q${x + w * 0.3} ${y + h * 0.55} ${x + w * 0.6} ${y + h * 0.7} T${x + w} ${y + h * 0.6} V${y + h} H${x}Z`} fill="#6FA86A" /><path d={`M${x + w * 0.7} ${y + h} V${y + h * 0.3}`} stroke="#6B4423" strokeWidth={5} /><circle cx={x + w * 0.7} cy={y + h * 0.28} r={w * 0.18} fill="#3E8E4E" /></g>}
  {range(Math.floor(w / 18)).map((i) => <path key={i} d={`M${x + 9 + i * 18} ${y} V${y + h}`} stroke="#3B3B3B" strokeWidth={2.4} />)}
  <path d={`M${x} ${y + h / 2} H${x + w}`} stroke="#3B3B3B" strokeWidth={3} />
  <path d={`M${x - 14} ${y - 12} Q${x + 6 + curtainSway(c.f)} ${y + h / 2} ${x - 8} ${y + h + 12} H${x - 30} V${y - 12}Z`} fill={curtain} />
  <path d={`M${x + w + 14} ${y - 12} Q${x + w - 6 + curtainSway(c.f, 1.3)} ${y + h / 2} ${x + w + 8} ${y + h + 12} H${x + w + 30} V${y - 12}Z`} fill={curtain} />
  <rect x={x - 34} y={y - 18} width={w + 68} height={6} rx={3} fill="#8a6b3f" />
</g>; };
export const calendar = (x: number, y: number) => <g><rect x={x} y={y} width={54} height={74} fill="#fff" /><rect x={x} y={y} width={54} height={26} fill="#C1121F" /><circle cx={x + 27} cy={y + 13} r={8} fill="#F2C14E" />{range(4).map((r) => range(5).map((cc) => <rect key={`${r}${cc}`} x={x + 5 + cc * 9.4} y={y + 32 + r * 9.5} width={6} height={6} fill="#bbb" />))}</g>;
export const clock = (x: number, y: number, t: number) => <g><circle cx={x} cy={y} r={22} fill="#fff" stroke="#6B4423" strokeWidth={4} /><path d={`M${x} ${y} L${x + Math.sin(t * 0.05) * 12} ${y - Math.cos(t * 0.05) * 12}`} stroke="#222" strokeWidth={3} strokeLinecap="round" /><path d={`M${x} ${y} L${x + Math.sin(t * 0.6) * 17} ${y - Math.cos(t * 0.6) * 17}`} stroke="#C1121F" strokeWidth={1.6} /></g>;
export const walker = (x: number, y: number, s: number, shirt: string, f: number, k = 0) => { const w = Math.sin(f * 0.18 + k) * 0.5; return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse className="soft" cx={0} cy={2} rx={11} ry={3} fill="#000" opacity={0.2} /><path d={`M-3 -30 L${-3 - w * 8} 0 M3 -30 L${3 + w * 8} 0`} stroke="#3a3a4a" strokeWidth={6} strokeLinecap="round" /><rect x={-9} y={-62} width={18} height={34} rx={7} fill={shirt} /><path d={`M-8 -56 L${-12 + w * 6} -34 M8 -56 L${12 - w * 6} -34`} stroke={shirt} strokeWidth={5} strokeLinecap="round" /><circle cx={0} cy={-72} r={10} fill="#9C6643" /><path d="M-10 -74 Q0 -88 10 -74" fill="#2a2a2a" /></g>; };


// Perspective floor: boards/tiles converge to a vanishing point, rows get deeper towards the camera, soft sheen.
export const perspFloor = (y: number, a: string, b: string, lines = "#000", sheen = 0.1, vp = 400) => { const H = 500 - y, rows = [0, 10, 23, 40, 62, 90, 126, 172, 230]; return <g>
  <rect x={L} y={y} width={W} height={H + 40} fill={a} />
  {rows.slice(0, -1).map((r, i) => i % 2 ? <rect key={i} x={L} y={y + r} width={W} height={rows[i + 1] - r} fill={b} /> : null)}
  {rows.map((r, i) => <path key={"h" + i} d={`M${L} ${y + r} H${R}`} stroke={lines} strokeOpacity={0.12} strokeWidth={1 + i * 0.25} />)}
  {Array.from({ length: 33 }, (_, i) => -16 + i).map((i) => <path key={"v" + i} d={`M${vp + i * 34} ${y} L${vp + i * 34 * 4.2} ${y + H + 40}`} stroke={lines} strokeOpacity={0.12} strokeWidth={1.4} />)}
  <rect className="soft" x={L} y={y} width={W} height={14} fill="#000" opacity={0.14} />
  <ellipse className="soft" cx={vp} cy={y + 60} rx={300} ry={24} fill="#fff" opacity={sheen} />
</g>; };
export const ceilingFan = (x: number, f: number) => { const a = f * 0.9; return <g>
  <path d={`M${x} -40 V38`} stroke="#6f6a60" strokeWidth={5} /><rect x={x - 14} y={-44} width={28} height={8} rx={3} fill="#8a8578" />
  <ellipse cx={x} cy={46} rx={22} ry={11} fill="#9a917e" /><ellipse cx={x} cy={52} rx={14} ry={5} fill="#7d7564" />
  {[0, 1, 2].map((i) => { const ang = a + (i * Math.PI * 2) / 3, c = Math.cos(ang), d = Math.sin(ang); return <path key={i} d={`M${x} 46 Q${x + c * 50} ${44 + d * 4} ${x + c * 96} ${46 + d * 7} L${x + c * 96} ${50 + d * 7} Q${x + c * 50} ${50 + d * 4} ${x} 50Z`} fill="#E8E2D4" opacity={0.65 + 0.35 * Math.abs(d)} />; })}
</g>; };
export const curtainSway = (f: number, k = 0) => Math.sin(f * 0.05 + k) * 4;

// ---------- 1. Japanese residential street, morning ----------
const Japan = {
  far: (c: Ctx) => <g>
    <path d={`M${L} 230 L-120 170 L40 205 L220 150 L420 200 L600 140 L820 196 L${R} 160 V300 H${L}Z`} fill="#9FB7C9" />
    <path d={`M${L} 250 L-60 215 L130 236 L330 205 L520 235 L720 210 L${R} 236 V300 H${L}Z`} fill="#88A3B5" />
    {range(24).map((i) => { const x = L + i * 62, h = 30 + rnd(i) * 40; return <g key={i}><rect x={x} y={262 - h} width={52} height={h + 40} fill={["#C9C2B6", "#B8C4CC", "#D8CFC0"][i % 3]} /><path d={`M${x - 5} ${262 - h} L${x + 26} ${248 - h} L${x + 57} ${262 - h}Z`} fill="#4E5D6C" /></g>; })}
  </g>,
  mid: (c: Ctx) => <g>
    {range(9).map((i) => { const x = L + 20 + i * 165, roof = ["#3E4C5E", "#5B4A3F", "#46505A"][i % 3], wall = ["#EFE9DF", "#E4DCCD", "#F3EFE6", "#D9D3C7"][i % 4]; return <g key={i}>
      <rect x={x} y={150} width={145} height={215} fill={wall} />
      <path d={`M${x - 14} 152 L${x + 72} 108 L${x + 159} 152Z`} fill={roof} /><path d={`M${x - 14} 152 H${x + 159}`} stroke="#2A323C" strokeWidth={5} />
      <path d={`M${x - 8} 252 H${x + 153} L${x + 145} 240 H${x}Z`} fill={roof} />
      {[0, 1].map((r) => <g key={r}><rect x={x + 16 + r * 66} y={172} width={48} height={52} fill="#9CC3D6" /><path d={`M${x + 40 + r * 66} 172 V224 M${x + 16 + r * 66} 198 H${x + 64 + r * 66}`} stroke="#fff" strokeWidth={3} /><rect className="soft" x={x + 16 + r * 66} y={172} width={48} height={52} fill="#fff" opacity={0.18} /></g>)}
      <rect x={x + 18} y={270} width={44} height={95} fill="#8B6A4A" /><path d={`M${x + 40} 270 V365`} stroke="#6b4f35" strokeWidth={2} />
      <rect x={x + 82} y={276} width={46} height={40} fill="#E8E1D3" /><path d={`M${x + 82} 286 H${x + 128} M${x + 82} 296 H${x + 128} M${x + 82} 306 H${x + 128}`} stroke="#c9bfa9" strokeWidth={2} />
      <rect x={x + 96} y={230} width={34} height={20} rx={2} fill="#E6E6E6" /><circle cx={x + 108} cy={240} r={6} fill="#bbb" />
      {i % 3 === 1 && plant(x + 136, 365, 0.55, "#7A8B99")}
      {i % 2 === 0 && <g><path d={`M${x + 150} 365 V140`} stroke="#5F5A54" strokeWidth={7} /><path d={`M${x + 136} 150 H${x + 166} M${x + 140} 160 H${x + 162}`} stroke="#5F5A54" strokeWidth={4} /></g>}
      <rect className="soft" x={x} y={150} width={145} height={215} fill="#000" opacity={night(c)} />
    </g>; })}
    <path d={`M${L} 146 Q200 170 ${R} 150 M${L} 156 Q260 182 ${R} 160 M${L} 164 Q300 196 ${R} 172`} stroke="#2a2a2a" strokeWidth={1.3} fill="none" />
  </g>,
  near: (c: Ctx) => <g>
    <rect x={L} y={350} width={W} height={20} fill="#B9B4AA" /><rect x={L} y={366} width={W} height={130} fill="#6E7378" />
    <rect x={L} y={366} width={W} height={34} fill="#5E8F6A" opacity={0.9} /><path d={`M${L} 400 H${R}`} stroke="#fff" strokeWidth={3} />
    {range(16).map((i) => <path key={i} d={`M${L + i * 100} 440 h50`} stroke="#F2F2F2" strokeWidth={5} />)}
    {(() => { const cx = L + ((c.f * 9) % (W + 600)) - 300; return <g transform={`translate(${cx} 372)`}><rect x={0} y={-34} width={150} height={30} rx={10} fill="#E8E8EA" /><path d="M24 -34 L44 -60 H110 L130 -34Z" fill="#E8E8EA" /><path d="M50 -56 H76 V-36 H34Z M82 -56 H106 L122 -36 H82Z" fill="#9CC3D6" /><circle cx={34} cy={-4} r={13} fill="#222" /><circle cx={118} cy={-4} r={13} fill="#222" /><circle cx={34} cy={-4} r={5} fill="#aaa" /><circle cx={118} cy={-4} r={5} fill="#aaa" /></g>; })()}
    <g transform="translate(620 290)"><rect width={56} height={78} rx={3} fill="#C8102E" /><rect x={6} y={8} width={44} height={36} fill="#EAF2F6" />{range(3).map((r) => range(4).map((cc) => <rect key={`${r}${cc}`} x={9 + cc * 10} y={11 + r * 11} width={7} height={8} rx={1} fill={["#3E8E4E", "#E9A23B", "#1E5AA8", "#C1121F"][(r + cc) % 4]} />))}<rect x={10} y={52} width={36} height={8} fill="#222" /><rect x={6} y={64} width={44} height={8} fill="#9aa" /></g>
    <g transform="translate(-60 366)"><path d="M0 0 V-120" stroke="#888" strokeWidth={4} /><circle cx={0} cy={-128} r={14} fill="#F2A65A" stroke="#888" strokeWidth={3} /></g>
    <g transform="translate(940 366)">{plant(0, 0, 0.9, "#6E6E6E")}</g>
  </g>,
};

// ---------- 2. Tamil home hall ----------
const Hall = {
  room: (c: Ctx) => { const on = c.time !== "day"; return <g>
    <rect x={L} y={0} width={W} height={340} fill="#CFE3C9" />
    <rect className="soft" x={L} y={0} width={W} height={340} fill="#000" opacity={night(c, 0.3)} />
    <path className="soft" d={`M${L} 300 H${R}`} stroke="#000" strokeOpacity={0.05} strokeWidth={60} />
    <rect x={L} y={322} width={W} height={18} fill="#B9A27E" /><rect x={L} y={320} width={W} height={3} fill="#8a7454" />
    <rect x={L} y={0} width={W} height={14} fill="#E3EEDD" /><rect x={L} y={14} width={W} height={4} fill="#b8c9b0" />
    <path className="soft" d="M-150 260 q30 -18 60 4 q20 18 50 6 v60 h-110z" fill="#7a8a6a" opacity={0.08} />
    <g transform="translate(660 200)"><rect width={40} height={54} rx={3} fill="#F4F1E8" stroke="#c9c2b0" />{[0, 1, 2].map((i) => <rect key={i} x={6 + i * 11} y={10} width={7} height={14} rx={2} fill={i === 1 ? "#333" : "#ddd"} />)}<circle cx={20} cy={38} r={5} fill="#ddd" /><path d="M20 54 V120" stroke="#ccc" strokeWidth={2} /></g>
    {windowGrill(470, 120, 150, 130, c)}
    {frame(110, 92, 120, 90, <g><rect x={120} y={102} width={100} height={70} fill="#D8C3A5" />{[140, 170, 200].map((x, i) => <g key={i}><circle cx={x} cy={128} r={11} fill="#8D5A3B" /><rect x={x - 12} y={139} width={24} height={30} rx={8} fill={["#7FA7C9", "#B3122E", "#E9A23B"][i]} /></g>)}</g>)}
    {frame(-90, 120, 70, 84, <g><circle cx={-55} cy={152} r={18} fill="#B07D50" /><path d="M-70 186 Q-55 168 -40 186" fill="#F4F1E8" /><path d="M-62 136 H-48" stroke="#eee" strokeWidth={3} /></g>)}
    <path d="M-100 112 Q-55 128 -10 112" stroke="#F2C14E" strokeWidth={4} fill="none" strokeDasharray="5 4" />
    {calendar(300, 110)}{clock(390, 90, c.t)}
    {tube(150, 36, on)}
    <g><rect x={720} y={150} width={110} height={190} fill="#7A5230" /><rect x={728} y={160} width={94} height={70} fill="#5E3B22" /><rect x={728} y={240} width={94} height={92} fill="#6B4423" />{[0, 1, 2].map((i) => <rect key={i} x={736 + i * 28} y={166} width={20} height={58} fill={["#C1121F", "#2E8B57", "#1E5AA8"][i]} />)}<circle cx={812} cy={286} r={3} fill="#E9C46A" /></g>
    <rect x={-250} y={150} width={36} height={190} fill="#E6D2B0" /><rect x={-246} y={156} width={28} height={180} fill="#8B5A2B" /><circle cx={-224} cy={250} r={3} fill="#E9C46A" />
    <g><rect x={-200} y={265} width={8} height={57} fill="#bbb" /><rect x={-206} y={258} width={20} height={9} fill="#ccc" /></g>
    <path className="soft" d="M470 250 L380 340 H700 L620 250Z" fill="#FFF3C8" opacity={c.time === "day" ? 0.22 : 0} />
  </g>; },
  floor: (c: Ctx) => <g>
    {perspFloor(340, "#B5523B", "#AC4B35", "#5a1e12", 0.12)}
    <rect className="soft" x={L} y={340} width={W} height={160} fill="#000" opacity={night(c, 0.25)} />
    <g transform="translate(-230 430)"><ellipse cx={0} cy={-3} rx={11} ry={5} fill="#3A3A3A" /><ellipse cx={26} cy={-1} rx={11} ry={5} fill="#3A3A3A" /><path d="M-6 -6 Q0 -12 6 -6 M20 -4 Q26 -10 32 -4" stroke="#1E5AA8" strokeWidth={3} fill="none" /></g>
    <g transform="translate(40 300)"><rect x={0} y={0} width={150} height={40} rx={4} fill="#5E3B22" /><rect x={10} y={-82} width={130} height={80} rx={4} fill="#1d1d1d" /><rect x={16} y={-76} width={118} height={68} fill={c.time === "night" ? "#5B8BD9" : "#2a3a4a"} />{c.time === "night" && <rect className="soft" x={-40} y={-90} width={230} height={150} fill="#7FB0FF" opacity={0.12} />}<rect x={70} y={-2} width={10} height={4} fill="#111" /></g>
    <rect x={-150} y={372} width={220} height={60} rx={6} fill="#2E6E8E" opacity={0.9} /><path d="M-150 384 H70 M-150 420 H70" stroke="#E9C46A" strokeWidth={3} strokeDasharray="8 6" />
  </g>,
  fan: (c: Ctx) => ceilingFan(250, c.f),
};

// ---------- 3. Doctor's clinic ----------
const Clinic = {
  room: (c: Ctx) => <g>
    <rect x={L} y={0} width={W} height={340} fill="#DCEBF2" />
    <rect x={L} y={250} width={W} height={90} fill="#C8DCE6" /><path d={`M${L} 250 H${R}`} stroke="#9fbfce" strokeWidth={4} />
    <g transform="translate(560 70)"><rect width={170} height={120} fill="#fff" stroke="#9fbfce" strokeWidth={4} />{range(9).map((i) => <rect key={i} x={6} y={8 + i * 12} width={158} height={8} fill="#D8E6EE" />)}<path d="M150 130 V210" stroke="#ccc" strokeWidth={2} /></g>
    {frame(110, 70, 74, 92, <g><text x={147} y={102} textAnchor="middle" fontSize={22} fontWeight={800} fontFamily="sans-serif" fill="#222">E</text><text x={147} y={124} textAnchor="middle" fontSize={14} fontWeight={800} fontFamily="sans-serif" fill="#222">F P</text><text x={147} y={140} textAnchor="middle" fontSize={9} fontWeight={800} fontFamily="sans-serif" fill="#222">T O Z</text><text x={147} y={152} textAnchor="middle" fontSize={6} fontWeight={800} fontFamily="sans-serif" fill="#222">L P E D</text></g>, "#2B5D7A")}
    {frame(210, 84, 92, 66, <g><rect x={222} y={96} width={68} height={6} fill="#C9A227" /><rect x={226} y={108} width={60} height={3} fill="#bbb" /><rect x={226} y={115} width={56} height={3} fill="#bbb" /><circle cx={280} cy={134} r={8} fill="#C1121F" /></g>, "#8a6b3f")}
    {frame(320, 84, 92, 66, <g><rect x={332} y={96} width={68} height={6} fill="#1E5AA8" /><rect x={336} y={108} width={60} height={3} fill="#bbb" /><rect x={336} y={115} width={50} height={3} fill="#bbb" /><circle cx={390} cy={134} r={8} fill="#C9A227" /></g>, "#8a6b3f")}
    <g transform="translate(-130 60)"><rect width={24} height={280} fill="#F3F3F3" stroke="#bbb" />{range(14).map((i) => <path key={i} d={`M0 ${i * 20} h${i % 2 ? 8 : 14}`} stroke="#888" strokeWidth={1.5} />)}</g>
    <g transform="translate(-60 200)"><path d="M0 0 H200 V60 H0Z" fill="#E8F0F4" /><rect y={40} width={200} height={22} fill="#B7CCD6" /><rect x={-6} y={-30} width={6} height={110} fill="#9aa" /><path d="M0 -30 Q30 -10 40 30 V60" fill="#7FB3C8" opacity={0.8} /></g>
    <g transform="translate(860 150)">{plant(0, 190, 1.1, "#E9E2D0")}</g>
    <rect x={430} y={36} width={120} height={10} rx={4} fill="#FFFCEB" />
  </g>,
  floor: () => <g>{perspFloor(340, "#E9EEF0", "#DDE4E7", "#5a6a72", 0.25)}</g>,
  desk: () => <g>
    <rect x={250} y={318} width={300} height={16} rx={3} fill="#8a6b3f" /><rect x={262} y={334} width={276} height={70} fill="#A07E52" /><path d="M262 360 H538" stroke="#7a5c3f" strokeWidth={2} />
    <g transform="translate(270 282)"><rect width={48} height={36} rx={4} fill="#F3F3F3" stroke="#999" /><rect x={6} y={6} width={36} height={16} fill="#2a3a2a" /><text x={24} y={19} textAnchor="middle" fontSize={11} fill="#7CFC9A" fontFamily="monospace">120</text><path d="M48 24 Q70 30 66 40" stroke="#333" strokeWidth={2} fill="none" /></g>
    <g transform="translate(470 296)"><rect width={56} height={22} rx={2} fill="#FFFDF5" stroke="#bbb" /><path d="M6 8 H40 M6 14 H34" stroke="#aaa" strokeWidth={2} /></g>
    <g transform="translate(340 300)"><rect width={8} height={18} fill="#C1121F" /><rect x={12} width={8} height={18} fill="#1E5AA8" /></g>
  </g>,
};

// ---------- 4. Morning walking track ----------
const Park = {
  far: (c: Ctx) => <g>
    {range(18).map((i) => { const x = L + i * 82, r = 42 + rnd(i) * 22, sw = Math.sin(c.f * 0.04 + i) * 2.5; return <g key={i}><rect x={x + 20} y={230 - r * 0.2} width={8} height={70} fill="#5E4630" /><circle cx={x + 24 + sw} cy={210 - r * 0.6} r={r} fill={["#3E7D46", "#4F8F55", "#356B3C"][i % 3]} /><circle className="soft" cx={x + 14 + sw} cy={200 - r * 0.8} r={r * 0.45} fill="#fff" opacity={0.08} /></g>; })}
    {range(5).map((i) => { const bx = L + ((c.f * (1.6 + i * 0.3) + i * 260) % (W + 200)) - 100, by = 70 + i * 16 + Math.sin(c.f * 0.1 + i) * 6, fl = Math.sin(c.f * 0.6 + i) * 5; return <path key={"b" + i} d={`M${bx - 8} ${by + fl} Q${bx - 3} ${by - 3} ${bx} ${by} Q${bx + 3} ${by - 3} ${bx + 8} ${by + fl}`} stroke="#2a2a2a" strokeWidth={2} fill="none" />; })}
  </g>,
  mid: (c: Ctx) => <g>
    <rect x={L} y={248} width={W} height={60} fill="#8DBF6A" />
    <path d={`M${L} 270 Q300 250 ${R} 268 L${R} 300 Q300 282 ${L} 300Z`} fill="#C9775A" />
    {range(7).map((i) => <g key={i}><path d={`M${L + 60 + i * 230} 300 V200`} stroke="#4a4a4a" strokeWidth={4} /><rect x={L + 50 + i * 230} y={192} width={20} height={10} rx={3} fill="#eee" /></g>)}
    {walker(-160, 285, 0.55, "#E76F51", c.f, 0)}{walker(150, 280, 0.5, "#2A9D8F", c.f, 1)}{walker(420, 286, 0.55, "#F2C14E", c.f, 2)}{walker(760, 282, 0.52, "#8E44AD", c.f, 3)}
    <g transform="translate(520 214)"><rect width={140} height={36} rx={4} fill="#1F5F3F" /><text x={70} y={25} textAnchor="middle" fontSize={18} fontWeight={800} fill="#fff" fontFamily={FONT}>நடைபாதை</text><path d="M30 36 V86 M110 36 V86" stroke="#4a3a2a" strokeWidth={5} /></g>
    <g transform="translate(-40 250)">{[0, 1, 2].map((i) => <path key={i} d={`M${i * 40} 50 V0 M${i * 40 - 16} 0 H${i * 40 + 16}`} stroke="#E9A23B" strokeWidth={5} />)}</g>
  </g>,
  near: (c: Ctx) => <g>
    <rect x={L} y={300} width={W} height={200} fill="#9CCB76" />
    <path d={`M${L} 352 Q300 330 ${R} 350 L${R} 418 Q300 398 ${L} 420Z`} fill="#C9775A" />
    <path d={`M${L} 384 Q300 364 ${R} 384`} stroke="#fff" strokeWidth={2.5} strokeDasharray="18 14" fill="none" opacity={0.8} />
    {range(30).map((i) => <path key={i} d={`M${L + i * 50 + 10} ${440 + (i % 3) * 8} l4 -12 l4 12`} stroke="#5E9A45" strokeWidth={2} fill="none" />)}
    <g transform="translate(-170 330)"><rect width={130} height={12} rx={3} fill="#8B5A2B" /><rect y={-30} width={130} height={10} rx={3} fill="#8B5A2B" /><path d="M10 12 V40 M120 12 V40" stroke="#555" strokeWidth={6} /></g>
    <g transform="translate(900 330)"><rect width={130} height={12} rx={3} fill="#8B5A2B" /><rect y={-30} width={130} height={10} rx={3} fill="#8B5A2B" /><path d="M10 12 V40 M120 12 V40" stroke="#555" strokeWidth={6} /></g>
  </g>,
};

// ---------- 5. Home staircase: cluttered and dim, or made safe ----------
const Stair = {
  room: (c: Ctx, safe: boolean) => <g>
    <rect x={L} y={0} width={W} height={460} fill={safe ? "#EFE3C8" : "#BFB29A"} />
    {safe ? <g><circle cx={520} cy={40} r={16} fill="#FFF6C9" /><rect className="soft" x={330} y={40} width={380} height={330} fill="#FFF6C9" opacity={0.2} /></g> : <g><circle cx={520} cy={40} r={9} fill="#9a8e6a" /><rect className="soft" x={L} y={0} width={W} height={460} fill="#1B1A2A" opacity={0.35} /></g>}
    {frame(60, 90, 80, 60, <g><rect x={70} y={100} width={60} height={40} fill="#9BC995" /><circle cx={112} cy={112} r={7} fill="#F2C14E" /></g>)}
    {range(8).map((i) => { const x = 300 + i * 52, y = 404 - i * 38; return <g key={i}>
      <rect x={x} y={y} width={W} height={38} fill={safe ? "#C9B79C" : "#9D8E74"} /><rect x={x} y={y} width={W} height={6} fill={safe ? "#E9A23B" : "#8a7d64"} />
      <rect className="soft" x={x} y={y + 6} width={W} height={32} fill="#000" opacity={0.08} />
    </g>; })}
    {safe ? <g><path d="M300 330 L716 26" stroke="#6B4423" strokeWidth={8} strokeLinecap="round" />{range(8).map((i) => <path key={i} d={`M${318 + i * 52} ${318 - i * 38} V${404 - i * 38}`} stroke="#6B4423" strokeWidth={3} />)}</g>
      : <g><rect x={404} y={318} width={40} height={14} rx={6} fill="#2A6FB0" /><path d="M520 254 l26 -4 l-6 12Z" fill="#E63946" /><ellipse className="soft" cx={250} cy={440} rx={110} ry={16} fill="#E8F6FF" opacity={0.5} /></g>}
    <rect x={L} y={404} width={720 - L} height={60} fill={safe ? "#D8C7A6" : "#A89A80"} />
    {!safe && <g><rect x={150} y={390} width={60} height={30} rx={4} fill="#3A86B4" /><path d="M150 392 Q180 380 210 392" stroke="#2A6FB0" strokeWidth={3} fill="none" /><ellipse cx={100} cy={432} rx={22} ry={7} fill="#5E3B22" /><ellipse cx={130} cy={436} rx={22} ry={7} fill="#5E3B22" /></g>}
    {safe && <g><rect x={120} y={414} width={120} height={36} rx={4} fill="#2E6E8E" /><path d="M120 432 H240" stroke="#E9C46A" strokeWidth={3} strokeDasharray="6 5" /><path d="M-60 300 H-10" stroke="#6B4423" strokeWidth={7} strokeLinecap="round" /><path d="M-56 300 V320 M-14 300 V320" stroke="#6B4423" strokeWidth={4} /></g>}
  </g>,
};

// ---------- 6. Exercise room (community physiotherapy / senior fitness) ----------
const Exercise = {
  room: (c: Ctx) => <g>
    <rect x={L} y={0} width={W} height={340} fill="#F2E6D3" />
    <rect x={L} y={0} width={W} height={60} fill="#E9D9BF" />
    <g transform="translate(470 66)"><rect width={220} height={38} rx={4} fill="#101827" /><text x={110} y={26} textAnchor="middle" fontSize={19} fontWeight={800} fill="#D6AE62" fontFamily={FONT}>உடற்பயிற்சி மையம்</text></g>
    <rect x={-200} y={110} width={300} height={190} fill="#D9EEF5" stroke="#B9A27E" strokeWidth={6} /><rect className="soft" x={-190} y={120} width={120} height={170} fill="#fff" opacity={0.35} />
    {range(4).map((i) => <g key={i}><rect x={170 + i * 40} y={120} width={8} height={180} fill="#B98A4E" /></g>)}{range(7).map((j) => <rect key={j} x={166} y={128 + j * 26} width={136} height={6} fill="#B98A4E" />)}
    <g transform="translate(720 180)">{range(3).map((i) => <g key={i}><path d={`M${i * 26} 0 Q${i * 26 + 6} 40 ${i * 26} 80`} stroke={["#E63946", "#2A9D8F", "#F2C14E"][i]} strokeWidth={6} fill="none" /><circle cx={i * 26} cy={0} r={5} fill="#666" /></g>)}</g>
    <g transform="translate(860 250)"><rect width={150} height={14} fill="#555" />{range(4).map((i) => <g key={i}><rect x={10 + i * 36} y={-20} width={24} height={8} rx={2} fill="#2f3640" /><rect x={8 + i * 36} y={-24} width={6} height={16} fill="#1E5AA8" /><rect x={30 + i * 36} y={-24} width={6} height={16} fill="#1E5AA8" /></g>)}<path d="M10 14 V90 M140 14 V90" stroke="#555" strokeWidth={6} /></g>
    {frame(360, 130, 90, 120, <g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${380 + i * 25} ${200})`}><circle cx={0} cy={-34} r={6} fill="#555" /><path d={`M0 -28 V0 M0 -20 L${i === 1 ? 12 : -10} ${i === 1 ? -30 : -6} M0 0 L-6 22 M0 0 L8 22`} stroke="#555" strokeWidth={3} strokeLinecap="round" /></g>)}</g>, "#2E8B57")}
    <rect x={L} y={322} width={W} height={18} fill="#B9A27E" />
    {tube(80, 30, true)}{tube(560, 30, true)}
  </g>,
  floor: () => <g>{perspFloor(340, "#C9A77A", "#BF9D70", "#5a4020", 0.15)}<rect x={60} y={380} width={280} height={60} rx={8} fill="#2A9D8F" opacity={0.85} /><rect x={420} y={380} width={280} height={60} rx={8} fill="#E76F51" opacity={0.8} /></g>,
};

// ---------- 7. Brand data studio (Navy / Gold / Ivory) ----------
const Studio = {
  back: (c: Ctx) => <g>
    <rect x={L} y={-200} width={W} height={860} fill="#101827" />
    {range(40).map((i) => <path key={i} d={`M${L + i * 40} -200 V660`} stroke="#1B2740" strokeWidth={1} />)}
    {range(22).map((j) => <path key={j} d={`M${L} ${-200 + j * 40} H${R}`} stroke="#1B2740" strokeWidth={1} />)}
    <ellipse className="soft" cx={400} cy={210} rx={520} ry={300} fill="#22324F" opacity={0.6} />
    <ellipse className="soft" cx={400} cy={225} rx={300} ry={170} fill="#D6AE62" opacity={0.06} />
  </g>,
  floor: (c: Ctx) => <g><path d={`M${L} 400 H${R}`} stroke="#D6AE62" strokeOpacity={0.35} strokeWidth={2} />{range(12).map((i) => <circle key={i} className="soft" cx={L + ((i * 137 + c.f * (0.3 + (i % 3) * 0.2)) % W)} cy={60 + ((i * 89) % 320)} r={1.6 + (i % 3)} fill="#D6AE62" opacity={0.35} />)}</g>,
};

// ---------- 8. Dining table top (seen from above) ----------
const Table = {
  top: () => <g>
    <rect x={L} y={-200} width={W} height={860} fill="#7B4A2A" />
    {range(14).map((i) => <path key={i} d={`M${L} ${-180 + i * 62} Q200 ${-170 + i * 62} ${R} ${-182 + i * 62}`} stroke="#6A3E22" strokeWidth={3} fill="none" />)}
    <g transform="translate(-170 120)"><rect width={130} height={170} rx={6} fill="#F3EBDD" transform="rotate(-8)" /><path d="M10 30 H110 M10 60 H110 M10 90 H90" stroke="#E0D3BC" strokeWidth={4} transform="rotate(-8)" /></g>
    <g transform="translate(830 250)"><circle r={40} fill="#C9D0D6" stroke="#8a949a" strokeWidth={3} /><circle r={30} fill="#DDEAF0" /><ellipse cx={-10} cy={-8} rx={10} ry={5} fill="#fff" opacity={0.7} /></g>
    <g transform="translate(860 110)"><rect x={-18} y={-22} width={36} height={44} rx={6} fill="#EDE5D6" /><circle r={8} fill="#C1121F" /></g>
  </g>,
};

export const buildSet4 = (ref: Set4, f: number, t: number): Layer[] | null => {
  if (!NAMES4.includes(ref.name)) return null;
  const c: Ctx = { f, t, time: (ref.time ?? "day") as Time, rain: !!ref.rain, sign: ref.sign };
  const k = (l: Layer[]) => l.map((x) => ({ ...x, ink: true }));
  switch (ref.name as Name4) {
    case "japanStreet": return k([{ d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.22, node: Japan.far(c) }, { d: 0.6, node: Japan.mid(c) }, { d: 1, node: Japan.near(c) }]);
    case "homeHall": return k([{ d: 0.9, node: <g>{Hall.room(c)}{Hall.fan(c)}</g> }, { d: 1, node: Hall.floor(c) }]);
    case "clinic": return k([{ d: 0.88, node: Clinic.room(c) }, { d: 1, node: Clinic.floor() }, { d: 1, front: 380, node: Clinic.desk() }]);
    case "parkTrack": return k([{ d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.35, node: Park.far(c) }, { d: 0.65, node: Park.mid(c) }, { d: 1, node: Park.near(c) }]);
    case "stairHall": return k([{ d: 1, node: Stair.room(c, !!ref.safe) }]);
    case "exerciseRoom": return k([{ d: 0.9, node: Exercise.room(c) }, { d: 1, node: Exercise.floor() }]);
    case "studio": return [{ d: 0.3, node: Studio.back(c) }, { d: 0.7, node: Studio.floor(c) }];
    case "tableTop": return k([{ d: 0.85, node: Table.top() }]);
    default: return null;
  }
};

// Props (opt-in, health video): a plastered wall section for wall push-ups
export type Prop4 = { kind: "pillar" | "chair" | "sofa" | "sideTable" | "slippers"; x: number; floor: number; s?: number; color?: string; w?: number };
export const PROP4 = ["pillar", "chair", "sofa", "sideTable", "slippers"];
// Front-view seats, drawn behind the sitter: x is the seat centre, floor the floor line, s the sitter's scale.
// A Style 1 sitter's hips sit 57 units above the floor and the shoulders 168 units above it (both times scale).
const chair = (c = "#5D7A8C") => <g>
  <ellipse className="soft" cx={0} cy={2} rx={46} ry={6} fill="#000" opacity={0.25} />
  <path d="M-38 -66 L-40 -132 Q0 -142 40 -132 L38 -66Z" fill={c} /><path d="M-30 -122 Q0 -130 30 -122 V-112 Q0 -118 -30 -112Z" fill="#000" opacity={0.12} />
  <path d="M-44 -66 H44 L41 -57 H-41Z" fill={c} /><path d="M-44 -66 H44" stroke="#fff" strokeOpacity={0.22} strokeWidth={2.5} />
  <path d="M-38 -58 L-42 0 M38 -58 L42 0" stroke={c} strokeWidth={5} strokeLinecap="round" /><path d="M-26 -58 L-24 -4 M26 -58 L24 -4" stroke={c} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
</g>;
const sofa = (w: number, c = "#6B4E9B") => <g>
  <ellipse className="soft" cx={0} cy={2} rx={w / 2 + 20} ry={8} fill="#000" opacity={0.28} />
  <rect x={-w / 2} y={-170} width={w} height={110} rx={18} fill={c} /><rect x={-w / 2 + 10} y={-160} width={w - 20} height={14} rx={7} fill="#fff" opacity={0.12} />
  {Array.from({ length: Math.max(1, Math.round(w / 90)) }).map((_, i, a) => <rect key={i} x={-w / 2 + 12 + (i * (w - 24)) / a.length} y={-150} width={(w - 24) / a.length - 6} height={84} rx={12} fill="#000" opacity={0.1} />)}
  <rect x={-w / 2 - 26} y={-110} width={36} height={98} rx={14} fill={c} /><rect x={w / 2 - 10} y={-110} width={36} height={98} rx={14} fill={c} />
  <rect x={-w / 2 + 6} y={-68} width={w - 12} height={30} rx={10} fill={c} /><rect x={-w / 2 + 6} y={-68} width={w - 12} height={8} rx={4} fill="#fff" opacity={0.14} />
  <rect x={-w / 2 - 20} y={-38} width={w + 40} height={26} rx={8} fill="#000" opacity={0.25} />
  <path d={`M${-w / 2 - 14} -12 V0 M${w / 2 + 14} -12 V0`} stroke="#3a2a1a" strokeWidth={8} strokeLinecap="round" />
</g>;
const sideTable = () => <g><ellipse className="soft" cx={0} cy={2} rx={40} ry={6} fill="#000" opacity={0.25} /><rect x={-36} y={-92} width={72} height={10} rx={3} fill="#7A5230" /><path d="M-30 -82 L-34 0 M30 -82 L34 0" stroke="#5E3B22" strokeWidth={6} /><rect x={-30} y={-46} width={60} height={6} fill="#5E3B22" />
  <path d="M-18 -92 V-128 Q-18 -136 -10 -136 H-2 Q6 -136 6 -128 V-92Z" fill="#7FC8F8" opacity={0.8} /><rect x={-12} y={-142} width={12} height={8} rx={2} fill="#1E5AA8" /><rect x={12} y={-104} width={18} height={12} rx={2} fill="#C9D0D6" /></g>;
const slippers = () => <g>{[0, 26].map((x) => <g key={x} transform={`translate(${x} 0)`}><ellipse cx={0} cy={-3} rx={11} ry={5} fill="#3A3A3A" /><path d="M-6 -6 Q0 -12 6 -6" stroke="#1E5AA8" strokeWidth={3} fill="none" /></g>)}</g>;

export const Prop4View: React.FC<{ p: Prop4 }> = ({ p }) => { const s = p.s ?? 1;
  if (p.kind === "chair") return <g transform={`translate(${p.x} ${p.floor}) scale(${s})`}>{chair(p.color)}</g>;
  if (p.kind === "sofa") return <g transform={`translate(${p.x} ${p.floor}) scale(${s})`}>{sofa(p.w ?? 200, p.color)}</g>;
  if (p.kind === "sideTable") return <g transform={`translate(${p.x} ${p.floor}) scale(${s})`}>{sideTable()}</g>;
  if (p.kind === "slippers") return <g transform={`translate(${p.x} ${p.floor}) scale(${s})`}>{slippers()}</g>;
  return <g transform={`translate(${p.x} ${p.floor}) scale(${s})`}>
  <ellipse className="soft" cx={20} cy={2} rx={40} ry={6} fill="#000" opacity={0.25} />
  <rect x={-6} y={-330} width={54} height={330} fill="#E9DCC2" /><rect x={-6} y={-330} width={12} height={330} fill="#D4C4A6" />
  <rect x={-10} y={-24} width={62} height={24} fill="#B9A27E" /><rect className="soft" x={40} y={-330} width={8} height={330} fill="#000" opacity={0.08} />
</g>; };
