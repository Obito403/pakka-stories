import React from "react";
import { Clouds, Ctx, L, Layer, Sky, Time, W } from "./sets";
import { perspFloor, plant, range, rnd, tube } from "./sets4";
import type { Set5 } from "./sets5";

// Sixth family (from the coconut-shell business investigation): a shell collection yard, a coconut craft workshop,
// a shell-powder mill, a charcoal kiln yard (working or shut), an activated-carbon plant and a macro table with
// variants (shell, wet shell, cracked shell, water filter cutaway, the five-stage chain). Ink-ready, with ambient motion.
export type Name6 = "shellYard" | "craftShop" | "powderMill" | "kilnYard" | "carbonPlant" | "shellMacro";
export type Set6 = Omit<Set5, "name"> & { name: Set5["name"] | Name6; shut?: boolean; macro?: "shell" | "wet" | "crack" | "filter" | "chain" };
export const NAMES6: string[] = ["shellYard", "craftShop", "powderMill", "kilnYard", "carbonPlant", "shellMacro"];
const R = L + W;

// a half coconut shell (cut side up when `up`), drawn at x,y with radius r
export const shell = (x: number, y: number, r = 20, rot = 0, up = false, wet = false) => <g transform={`translate(${x} ${y}) rotate(${rot})`}>
  <path d={`M${-r} 0 A${r} ${r * 0.86} 0 0 ${up ? 1 : 0} ${r} 0Z`} fill={wet ? "#5A3B22" : "#7A4E2A"} />
  <path d={`M${-r * 0.7} ${up ? -r * 0.15 : r * 0.15} A${r * 0.7} ${r * 0.5} 0 0 ${up ? 1 : 0} ${r * 0.7} ${up ? -r * 0.15 : r * 0.15}`} stroke="#5A3820" strokeWidth={1.5} fill="none" opacity={0.6} />
  {up && <ellipse cx={0} cy={0} rx={r * 0.92} ry={r * 0.22} fill="#F3EBDD" opacity={0.85} />}
  {wet && <path d={`M${-r * 0.9} ${-1} q${r * 0.3} ${-r * 0.4} ${r * 0.6} 0 q${r * 0.3} ${-r * 0.4} ${r * 0.9} 0`} stroke="#B98A4E" strokeWidth={2.5} fill="none" />}
</g>;
const pile = (x: number, y: number, w: number, h: number, seed = 1, wet = false) => <g>
  <path d={`M${x - w / 2} ${y} Q${x} ${y - h * 2} ${x + w / 2} ${y}Z`} fill={wet ? "#4A3020" : "#6B4426"} />
  {range(Math.floor(w * h / 260)).map((i) => { const u = rnd(i + seed), v = rnd(i * 3 + seed); const px = x - w / 2 + u * w, top = y - (1 - Math.pow((px - x) / (w / 2), 2)) * h; return shell(px, top + v * (y - top) * 0.9, 9 + (i % 3) * 3, (i * 47) % 180 - 90, i % 4 === 0, wet); })}
</g>;
export const bowl = (x: number, y: number, s = 1, fill?: string) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-22 -14 Q-22 8 0 10 Q22 8 22 -14Z" fill="#8B5A2B" /><ellipse cx={0} cy={-14} rx={22} ry={5} fill="#5E3B22" />{fill && <ellipse cx={0} cy={-15} rx={18} ry={3.5} fill={fill} />}<path d="M-16 -6 Q0 4 16 -6" stroke="#B98A4E" strokeWidth={1.4} fill="none" opacity={0.7} /></g>;
export const sack = (x: number, y: number, s = 1, c = "#D9C49A", label = "") => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-22 0 Q-26 -44 -14 -56 L14 -56 Q26 -44 22 0Z" fill={c} /><path d="M-14 -56 Q0 -64 14 -56" stroke="#8a7a55" strokeWidth={3} fill="none" />{label && <text x={0} y={-24} textAnchor="middle" fontSize={8} fontWeight={800} fill="#3a2a1a" fontFamily="sans-serif">{label}</text>}</g>;
const smoke = (x: number, y: number, f: number, n = 5, dark = true) => <g className="soft">{range(n).map((i) => { const k = ((f * 0.8 + i * 30) % 150) / 150; return <circle key={i} cx={x + Math.sin(k * 6 + i) * 18 + k * 40} cy={y - k * 180} r={12 + k * 40} fill={dark ? "#4a4a4a" : "#F2F2F2"} opacity={(1 - k) * 0.45} />; })}</g>;
export const truck = (x: number, y: number, s = 1, load = true) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse className="soft" cx={60} cy={2} rx={80} ry={7} fill="#000" opacity={0.28} />
  <rect x={0} y={-62} width={92} height={42} fill="#2E6E8E" /><path d="M0 -62 H92 V-56 H0Z" fill="#1E4F6A" />
  {load && <g>{range(9).map((i) => shell(8 + (i % 5) * 18, -66 - Math.floor(i / 5) * 9, 9, (i * 40) % 160 - 80, i % 3 === 0))}</g>}
  <path d="M92 -20 V-56 H118 L134 -36 V-20Z" fill="#F2F2F2" /><path d="M98 -52 H116 L128 -38 H98Z" fill="#9CC3D6" /><rect x={92} y={-24} width={44} height={6} fill="#ccc" />
  <circle cx={24} cy={-12} r={12} fill="#222" /><circle cx={24} cy={-12} r={5} fill="#aaa" /><circle cx={112} cy={-12} r={12} fill="#222" /><circle cx={112} cy={-12} r={5} fill="#aaa" />
</g>;
export const dustbin = (x: number, y: number, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-20 0 L-24 -56 H24 L20 0Z" fill="#2E8B57" /><rect x={-27} y={-64} width={54} height={10} rx={3} fill="#256F46" /><path d="M-10 -46 V-10 M0 -46 V-10 M10 -46 V-10" stroke="#256F46" strokeWidth={3} /></g>;

// ---------- 1. shell collection yard ----------
const Yard = {
  back: (c: Ctx) => <g>
    <rect x={L} y={120} width={W} height={240} fill="#C9B79C" />
    {range(9).map((i) => <g key={i}><rect x={L + i * 165} y={150} width={150} height={190} fill={["#E8DCC4", "#D9C9A8"][i % 2]} /><rect x={L + i * 165} y={140} width={150} height={14} fill="#B5523B" /><rect x={L + i * 165 + 50} y={240} width={50} height={100} fill="#6B4423" /></g>)}
    {range(8).map((i) => <g key={"t" + i}><rect x={L + 60 + i * 190} y={150} width={8} height={110} fill="#6B4E2E" /><path d={`M${L + 64 + i * 190} 150 q-40 -20 -70 0 M${L + 64 + i * 190} 150 q40 -26 76 -4 M${L + 64 + i * 190} 150 q-10 -40 -40 -50 M${L + 64 + i * 190} 150 q16 -40 46 -48`} stroke="#3E8E4E" strokeWidth={8} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(c.f * 0.04 + i) * 3} ${L + 64 + i * 190} 150)`} /></g>)}
  </g>,
  ground: (c: Ctx, wet: boolean) => <g>
    <rect x={L} y={340} width={W} height={200} fill="#B9A37E" />{range(30).map((i) => <circle key={i} cx={L + (i * 97) % W} cy={360 + (i * 37) % 90} r={2 + (i % 3)} fill="#9C8763" />)}
    {pile(-120, 360, 300, 90, 3, wet)}{pile(640, 360, 360, 110, 7, wet)}{pile(950, 360, 240, 70, 11, wet)}
    {sack(190, 360, 1.1, "#D9C49A")}{sack(240, 362, 1, "#CDB689")}
    <g transform="translate(400 360)"><rect x={-30} y={-6} width={60} height={6} fill="#555" /><rect x={-4} y={-40} width={8} height={34} fill="#777" /><rect x={-24} y={-48} width={48} height={10} fill="#999" /><rect x={-16} y={-34} width={32} height={18} rx={3} fill="#2a3a2a" /><text x={0} y={-21} textAnchor="middle" fontSize={10} fill="#7CFC9A" fontFamily="monospace">{(200 + Math.round(Math.sin(c.f * 0.05) * 3)).toString()}kg</text></g>
  </g>,
};

// ---------- 2. coconut craft workshop ----------
const Craft = {
  room: (c: Ctx) => <g>
    <rect x={L} y={-200} width={W} height={560} fill="#F1E3C8" />
    {[90, 170, 250].map((y, r) => <g key={y}><rect x={-260} y={y} width={560} height={8} fill="#8B5A2B" />{range(11).map((i) => <g key={i}>{r === 1 && i % 3 === 0 ? <g><rect x={-238 + i * 50} y={y - 26} width={8} height={18} fill="#F5F0E6" /><ellipse className="soft" cx={-234 + i * 50} cy={y - 30} rx={3} ry={6 + Math.sin(c.f * 0.4 + i) * 1.5} fill="#F2C14E" /></g> : bowl(-234 + i * 50, y, 0.8, r === 2 && i % 2 ? "#F7C5D0" : undefined)}</g>)}</g>)}
    <g transform="translate(430 70)"><rect width={250} height={160} rx={6} fill="#FFFDF5" stroke="#B98A4E" strokeWidth={4} />{range(3).map((i) => bowl(50 + i * 75, 80, 1.2, ["#F7C5D0", "#FFF3C8", "#C8E6C9"][i]))}<text x={125} y={140} textAnchor="middle" fontSize={16} fontWeight={800} fontFamily="sans-serif" fill="#8B5A2B">HANDMADE</text></g>
    <rect x={740} y={80} width={150} height={170} fill="#BFE3F2" stroke="#E9DFC8" strokeWidth={8} /><path d="M815 80 V250 M740 165 H890" stroke="#E9DFC8" strokeWidth={6} />
    {plant(960, 340, 1, "#8B5A2B")}{tube(160, 30, true)}
  </g>,
  floor: () => <g>{perspFloor(340, "#C9A77A", "#BF9D70", "#5a4020", 0.12)}</g>,
  bench: (c: Ctx) => <g>
    <rect x={130} y={346} width={540} height={14} rx={3} fill="#6B4423" /><rect x={150} y={360} width={500} height={92} fill="#5E3B22" />
    {bowl(200, 346, 1.1)}{bowl(250, 346, 1.1)}{shell(310, 340, 18, 0, true)}
    <g transform="translate(400 346)"><rect x={-26} y={-10} width={52} height={10} fill="#444" /><circle cx={0} cy={-22} r={16} fill="#777" stroke="#555" strokeWidth={3} transform={`rotate(${c.f * 12} 0 -22)`} /><path d="M-14 -22 H14" stroke="#555" strokeWidth={2} transform={`rotate(${c.f * 12} 0 -22)`} />{range(4).map((i) => <circle key={i} className="soft" cx={20 + ((c.f * 2 + i * 7) % 26)} cy={-22 - ((c.f + i * 5) % 14)} r={1.6} fill="#B98A4E" />)}</g>
    {bowl(480, 346, 1.1, "#FFF3C8")}{bowl(540, 346, 1.1, "#F7C5D0")}<g transform="translate(610 346)"><rect x={-8} y={-26} width={16} height={26} fill="#F5F0E6" />{shell(0, -2, 16, 0, true)}<ellipse className="soft" cx={0} cy={-31} rx={3} ry={6} fill="#F2C14E" /></g>
  </g>,
};

// ---------- 3. shell-powder mill ----------
const Mill = {
  room: (c: Ctx) => <g>
    <rect x={L} y={-200} width={W} height={560} fill="#C8C3B8" />
    {range(7).map((i) => <path key={i} d={`M${L + i * 220} -200 V340`} stroke="#B3AEA2" strokeWidth={14} />)}
    <g transform="translate(330 340)">
      <path d="M-90 0 V-150 H90 V0Z" fill="#2E6E8E" /><path d="M-60 -150 L-40 -240 H40 L60 -150Z" fill="#3A86B4" /><rect x={-50} y={-250} width={100} height={14} fill="#1E4F6A" />
      <circle cx={-40} cy={-80} r={30} fill="#1E4F6A" /><circle cx={-40} cy={-80} r={20} fill="#555" transform={`rotate(${c.f * 20} -40 -80)`} /><path d="M-60 -80 H-20 M-40 -100 V-60" stroke="#888" strokeWidth={4} transform={`rotate(${c.f * 20} -40 -80)`} />
      <path d="M90 -60 H150 L170 -20" stroke="#777" strokeWidth={14} fill="none" /><rect x={36} y={-130} width={40} height={24} rx={3} fill="#222" /><circle cx={46} cy={-118} r={4} fill={c.f % 20 < 10 ? "#4CAF7A" : "#2a5"} />
    </g>
    <rect className="soft" x={L} y={-200} width={W} height={560} fill="#E8DCC4" opacity={0.12 + Math.sin(c.f * 0.05) * 0.04} />
    {range(14).map((i) => <circle key={"d" + i} className="soft" cx={L + ((i * 173 + c.f * (0.4 + (i % 3) * 0.3)) % W)} cy={60 + ((i * 61 + c.f * 0.3) % 280)} r={2 + (i % 3)} fill="#E8DCC4" opacity={0.6} />)}
    {tube(-100, 20, true)}{tube(600, 20, true)}
  </g>,
  floor: () => <g>{perspFloor(340, "#9E978A", "#968F82", "#333", 0.08)}{range(6).map((i) => sack(560 + (i % 3) * 52, 380 + Math.floor(i / 3) * 40, 1.05, "#E8E1D3", "POWDER"))}{sack(80, 400, 1.1, "#D9C49A")}{sack(130, 404, 1, "#CDB689")}</g>,
};

// ---------- 4. charcoal kiln yard (working or shut) ----------
const Kiln = {
  back: (c: Ctx, shut: boolean) => <g>
    <rect x={L} y={240} width={W} height={120} fill="#8C8A7E" />
    {range(6).map((i) => <g key={i}><rect x={L + 900 + i * 60} y={220} width={44} height={40} fill="#C9C2B6" /><path d={`M${L + 896 + i * 60} 220 L${L + 922 + i * 60} 204 L${L + 948 + i * 60} 220Z`} fill="#8a6b5a" /></g>)}
    <text x={L + 1060} y={196} textAnchor="middle" fontSize={11} fontWeight={800} fontFamily="sans-serif" fill="#F5F0E6" opacity={0.8}>← 1 km →</text>
  </g>,
  yard: (c: Ctx, shut: boolean) => <g>
    <rect x={L} y={340} width={W} height={200} fill="#5E574D" />{range(24).map((i) => <circle key={i} cx={L + (i * 113) % W} cy={360 + (i * 41) % 80} r={3} fill="#2a2620" />)}
    {[-150, 120, 390, 660].map((x, i) => <g key={x}>
      <path d={`M${x - 80} 360 V250 Q${x} 180 ${x + 80} 250 V360Z`} fill="#9A5A3A" /><path d={`M${x - 80} 290 H${x + 80} M${x - 80} 325 H${x + 80}`} stroke="#7a4a2e" strokeWidth={3} />{range(6).map((j) => <path key={j} d={`M${x - 80 + j * 32} 250 V360`} stroke="#7a4a2e" strokeWidth={2} opacity={0.6} />)}
      <rect x={x - 20} y={320} width={40} height={40} rx={4} fill={shut ? "#2a2a2a" : "#F28C28"} />{!shut && <rect className="soft" x={x - 30} y={310} width={60} height={60} fill="#F2A65A" opacity={0.25 + Math.sin(c.f * 0.3 + i) * 0.1} />}
      <rect x={x - 8} y={176} width={16} height={30} fill="#555" />{!shut && smoke(x, 176, c.f + i * 40, 5, true)}
    </g>)}
    <g transform="translate(900 360)"><path d="M-70 0 Q0 -70 70 0Z" fill="#1E1E1E" />{range(10).map((i) => <rect key={i} x={-50 + i * 10} y={-20 - (i % 3) * 8} width={12} height={8} fill="#2E2E2E" transform={`rotate(${i * 23})`} />)}</g>
  </g>,
};

// ---------- 5. activated-carbon plant ----------
const Carbon = {
  back: (c: Ctx) => <g>
    <rect x={L} y={-200} width={W} height={560} fill="#AFC3CF" />
    {range(4).map((i) => <g key={i}><rect x={-260 + i * 90} y={70} width={64} height={270} rx={6} fill="#D9DEE3" /><path d={`M${-260 + i * 90} 70 Q${-228 + i * 90} 40 ${-196 + i * 90} 70`} fill="#C3CAD1" /><rect x={-256 + i * 90} y={140} width={56} height={10} fill="#9AA5B1" /></g>)}
    <g transform={`translate(330 230) rotate(-6)`}><rect x={-160} y={-40} width={420} height={80} rx={40} fill="#6E7A86" /><rect x={-160} y={-40} width={420} height={18} rx={9} fill="#88949F" />{range(6).map((i) => <path key={i} d={`M${-130 + i * 70} -40 V40`} stroke="#545F6A" strokeWidth={6} transform={`translate(${(c.f * 1.2) % 70} 0)`} />)}<circle cx={270} cy={0} r={44} fill="#F28C28" /><circle className="soft" cx={270} cy={0} r={60} fill="#F2A65A" opacity={0.3 + Math.sin(c.f * 0.4) * 0.1} /></g>
    {smoke(420, 140, c.f, 4, false)}{smoke(640, 120, c.f + 60, 4, false)}
    <g transform="translate(760 340)">{range(3).map((i) => <g key={i}>{sack(i * 46, 0, 1.1, "#1E1E1E", "CARBON")}</g>)}</g>
  </g>,
  floor: () => <g>{perspFloor(340, "#8E99A3", "#87929C", "#222", 0.12)}<path d={`M${L} 420 H${R}`} stroke="#F2C14E" strokeWidth={6} strokeDasharray="30 20" /></g>,
};

// ---------- 6. macro table ----------
const Macro = {
  back: () => <g>
    <rect x={L} y={-200} width={W} height={860} fill="#3A2E26" />
    {range(14).map((r) => range(18).map((q) => <rect key={r + "-" + q} x={L + q * 70 + (r % 2) * 35} y={-200 + r * 36} width={66} height={32} rx={3} fill={(r * 7 + q * 3) % 5 === 0 ? "#433529" : "#3E3127"} />))}
    <rect x={470} y={-10} width={230} height={190} rx={6} fill="#F6E3B4" /><rect className="soft" x={470} y={-10} width={230} height={190} fill="#FFF6DA" opacity={0.5} />
    {range(6).map((i) => <path key={"gr" + i} d={`M${490 + i * 38} -10 V180`} stroke="#4A3A2C" strokeWidth={5} />)}<path d="M470 85 H700" stroke="#4A3A2C" strokeWidth={5} /><rect x={462} y={-18} width={246} height={206} rx={8} fill="none" stroke="#2A211B" strokeWidth={10} />
    <path className="soft" d="M470 180 L700 180 L820 330 L360 330Z" fill="#FFE7A8" opacity={0.12} />
    <rect x={40} y={110} width={260} height={10} fill="#5A4030" />{[[70, "#C9A36A"], [120, "#8FB3A0"], [170, "#D97B4F"], [230, "#E8E1D3"]].map(([x, col], i) => <g key={"j" + i}><rect x={(x as number) - 16} y={70} width={32} height={40} rx={6} fill={col as string} /><rect x={(x as number) - 18} y={64} width={36} height={8} rx={3} fill="#4A3A2C" /></g>)}
    <ellipse className="soft" cx={400} cy={160} rx={380} ry={230} fill="#D6AE62" opacity={0.1} />
    <rect x={L} y={300} width={W} height={300} fill="#7A4E2C" /><rect x={L} y={296} width={W} height={10} fill="#5A3820" />
    {range(10).map((i) => <path key={i} d={`M${L} ${318 + i * 16} Q400 ${308 + i * 16} ${R} ${320 + i * 16}`} stroke="#5E3B22" strokeWidth={2} fill="none" opacity={0.8} />)}
    {range(5).map((i) => <path key={"pk" + i} d={`M${L + 160 + i * 260} 306 V600`} stroke="#4E311C" strokeWidth={3} />)}
    {range(7).map((i) => <ellipse key={"kn" + i} cx={60 + i * 120} cy={360 + (i % 3) * 40} rx={10} ry={4} fill="#5E3B22" opacity={0.7} />)}
    <path className="soft" d={`M${L} 300 H${R} V330 H${L}Z`} fill="#000" opacity={0.15} />
  </g>,
  extras: (c: Ctx) => <g>
    <g transform="translate(95 318)"><ellipse className="soft" cx={0} cy={22} rx={56} ry={9} fill="#000" opacity={0.3} /><ellipse cx={0} cy={-4} rx={50} ry={34} fill="#6B4426" />{range(14).map((i) => <path key={i} d={`M${-44 + i * 6.5} ${-24 + Math.abs(7 - i) * 1.5} q4 18 0 40`} stroke="#9A6A3A" strokeWidth={1.6} fill="none" />)}{[[-12, -20], [0, -26], [12, -20]].map(([x, y], i) => <circle key={"e" + i} cx={x} cy={y} r={4} fill="#3A2414" />)}</g>
    <g transform="translate(690 338)">{range(16).map((i) => <path key={i} d={`M${-40 + i * 5} ${4 - (i % 3) * 3} q${20 + (i % 4) * 6} ${-12 - (i % 5) * 3} ${40 + (i % 3) * 8} ${-2 + Math.sin(c.f * 0.05 + i) * 2}`} stroke={i % 2 ? "#C9A36A" : "#A9824E"} strokeWidth={1.8} fill="none" />)}</g>
    <g transform="translate(250 392) rotate(-8)"><rect x={-60} y={-5} width={80} height={10} rx={5} fill="#4A2E18" /><path d="M20 -6 L96 -10 Q110 -2 96 8 L20 6Z" fill="#C9CED6" /><path d="M24 -2 L94 -5" stroke="#fff" strokeWidth={1.5} opacity={0.6} /></g>
    {[[540, 395, 10, 30], [585, 410, 8, -40], [330, 420, 7, 70]].map(([x, y, r, rot], i) => <g key={"b" + i}>{shell(x, y, r, rot, i === 1)}</g>)}
  </g>,
  hero: (c: Ctx, m: Set6["macro"]) => {
    if (m === "filter") return <g>
      <rect x={300} y={60} width={200} height={260} rx={20} fill="#DDEFF7" stroke="#9AA5B1" strokeWidth={5} /><rect className="soft" x={310} y={70} width={40} height={240} fill="#fff" opacity={0.4} />
      <rect x={320} y={170} width={160} height={120} rx={10} fill="#1E1E1E" />{range(60).map((i) => <circle key={i} cx={330 + (i * 37) % 140} cy={180 + (i * 53) % 100} r={4} fill="#3a3a3a" />)}
      {range(8).map((i) => <circle key={"w" + i} className="soft" cx={350 + i * 15} cy={80 + ((c.f * 2 + i * 20) % 90)} r={4} fill="#7FC8F8" opacity={0.8} />)}
      <path d="M400 320 V350" stroke="#9AA5B1" strokeWidth={10} />{range(3).map((i) => <circle key={"d" + i} className="soft" cx={400} cy={356 + ((c.f * 2 + i * 12) % 30)} r={4} fill="#7FC8F8" />)}
    </g>;
    if (m === "chain") { const items = [<g key="a">{shell(0, 0, 30, 0, false)}</g>, <g key="b">{bowl(0, 10, 1.5, "#FFF3C8")}</g>, <g key="c">{sack(0, 26, 1, "#E8E1D3", "POWDER")}</g>, <g key="d"><path d="M-30 20 Q0 -30 30 20Z" fill="#1E1E1E" /></g>, <g key="e">{range(18).map((i) => <circle key={i} cx={-20 + (i % 6) * 8} cy={4 + Math.floor(i / 6) * 8} r={4} fill="#2E2E2E" />)}</g>];
      return <g>{items.map((it, i) => <g key={i} transform={`translate(${110 + i * 145} ${250 + Math.sin(c.f * 0.06 + i) * 3})`}>{it}</g>)}{range(4).map((i) => <path key={"ar" + i} d={`M${152 + i * 145} 250 h50 l-8 -6 m8 6 l-8 6`} stroke="#D6AE62" strokeWidth={4} fill="none" />)}</g>; }
    const wet = m === "wet", crack = m === "crack";
    return <g>
      {Macro.extras(c)}
      <ellipse className="soft" cx={400} cy={292} rx={130} ry={14} fill="#000" opacity={0.3} />
      {shell(400, 280, 120, 0, false, wet)}
      {range(9).map((i) => { const x = -96 + i * 24; return <path key={"rg" + i} d={`M${x} 3 Q${x * 0.75} 70 ${x * 0.25} 100`} transform="translate(400 280)" stroke={wet ? "#3E2716" : "#5E3B22"} strokeWidth={2} fill="none" opacity={0.55} />; })}
      <ellipse cx={400} cy={281} rx={118} ry={7} fill="#4A2E18" /><path className="soft" d="M306 300 Q314 340 346 366" stroke="#C99A62" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.45} />
      {wet && range(6).map((i) => <circle key={i} className="soft" cx={330 + i * 28} cy={230 + ((c.f + i * 10) % 50)} r={4} fill="#7FC8F8" opacity={0.7} />)}
      {shell(180, 300, 50, -20, true)}{shell(620, 300, 50, 20, false)}
      {crack && <g className="soft"><circle cx={560} cy={80} r={50} fill="#F2C14E" opacity={0.6} />{range(8).map((i) => <path key={i} d="M560 10 V0" stroke="#F2C14E" strokeWidth={4} transform={`rotate(${i * 45} 560 80)`} />)}</g>}
    </g>;
  },
};

export const buildSet6 = (ref: Set6, f: number, t: number): Layer[] | null => {
  if (!NAMES6.includes(ref.name)) return null;
  const c: Ctx = { f, t, time: (ref.time ?? "day") as Time, rain: !!ref.rain, sign: ref.sign };
  const k = (l: Layer[]) => l.map((x) => ({ ...x, ink: true }));
  switch (ref.name as Name6) {
    case "shellYard": return k([{ d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.6, node: Yard.back(c) }, { d: 1, node: Yard.ground(c, ref.macro === "wet") }]);
    case "craftShop": return k([{ d: 0.88, node: Craft.room(c) }, { d: 1, node: Craft.floor() }, { d: 1, front: 380, node: Craft.bench(c) }]);
    case "powderMill": return k([{ d: 0.85, node: Mill.room(c) }, { d: 1, node: Mill.floor() }]);
    case "kilnYard": return k([{ d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.5, node: Kiln.back(c, !!ref.shut) }, { d: 1, node: Kiln.yard(c, !!ref.shut) }]);
    case "carbonPlant": return k([{ d: 0.8, node: Carbon.back(c) }, { d: 1, node: Carbon.floor() }]);
    case "shellMacro": return k([{ d: 0.5, node: Macro.back() }, { d: 1, node: Macro.hero(c, ref.macro ?? "shell") }]);
    default: return null;
  }
};
export const signBoxes6 = (s: Set6) => (s.name === "craftShop" ? [{ x0: 430, y0: 70, x1: 680, y1: 230 }] : []);

// Props (opt-in): mini goods truck loaded with shells, a street dustbin, a heap of shells
export type Prop6 = { kind: "truck" | "dustbin" | "shellPile"; x: number; floor: number; s?: number; load?: boolean; w?: number };
export const PROP6 = ["truck", "dustbin", "shellPile"];
export const Prop6View: React.FC<{ p: Prop6 }> = ({ p }) => p.kind === "truck" ? truck(p.x, p.floor, p.s ?? 1.6, p.load !== false)
  : p.kind === "dustbin" ? dustbin(p.x, p.floor, p.s ?? 1.2) : <g>{pile(p.x, p.floor, p.w ?? 200, (p.w ?? 200) * 0.3, 5)}</g>;
