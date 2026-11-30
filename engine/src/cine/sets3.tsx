import React from "react";
import { Clouds, Ctx, ForeStreet, Ground, L, Layer, PAL, Rain, Sky, Time, W } from "./sets";
import type { AnySet } from "./sets2";

// Third family of layered environments (from the idli maavu video): a detailed Madurai residential lane, a home kitchen with a
// wet grinder, a grocery shop, a kitchen-counter close-up, a tiny workshop, a plain kitchen wall and a notebook desk.
// Every layer is ink-ready: CineVideo outlines its shapes when `ink` is on; `className="soft"` keeps light and haze unlined.
export type Name3 = "colonyStreet" | "kitchen" | "kirana" | "kitchenMacro" | "smallUnit" | "idliWall" | "notebookDesk";
export type Set3 = Omit<AnySet, "name"> & { name: AnySet["name"] | Name3; heat?: boolean };
const FONT = "'Noto Sans Tamil', 'Noto Sans', sans-serif";
const WALLS = ["#5FA8A0", "#E58FA3", "#F2C14E", "#8FB8DE", "#C9A0DC", "#9BC995", "#F4A261"];
const KIRANA_SIGN = "கண்ணன் மளிகை";

export const signBoxes3 = (s: Set3): { x0: number; y0: number; x1: number; y1: number }[] => (s.name === "kirana" ? [{ x0: 250, y0: 58, x1: 550, y1: 100 }] : []);

const gopuram = (x: number, base: number, h: number, c: string) => <g fill={c}><path d={`M${x - 46} ${base} L${x - 30} ${base - h} H${x + 30} L${x + 46} ${base}Z`} />{Array.from({ length: 6 }).map((_, i) => <rect key={i} className="soft" x={x - 44 + i * 2.6} y={base - (i + 1) * (h / 7)} width={88 - i * 5.2} height={3} fill="#000" opacity={0.15} />)}{Array.from({ length: 5 }).map((_, i) => <rect key={"w" + i} className="soft" x={x - 6} y={base - (i + 1) * (h / 6) + 6} width={12} height={10} fill="#000" opacity={0.2} />)}<path d={`M${x - 32} ${base - h} Q${x} ${base - h - 26} ${x + 32} ${base - h}Z`} />{[-18, 0, 18].map((d) => <circle key={d} cx={x + d} cy={base - h - 16 + Math.abs(d) * 0.5} r={3} />)}</g>;
const kolam = (x: number, y: number, s = 1) => <g className="soft" transform={`translate(${x} ${y}) scale(${s} ${s * 0.32})`} fill="none" stroke="#FFFDF5" strokeWidth={3} opacity={0.85}><circle r={34} /><path d="M-34 0 Q0 -40 34 0 Q0 40 -34 0Z M0 -34 Q40 0 0 34 Q-40 0 0 -34Z" />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 46} cy={Math.sin((a * Math.PI) / 180) * 46} r={4} fill="#FFFDF5" />)}</g>;
const plant = (x: number, y: number, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-12 0 L-15 -22 H15 L12 0Z" fill="#C1572B" /><path d="M0 -22 Q-14 -44 -4 -58 M0 -22 Q12 -46 6 -60 M0 -22 Q-22 -34 -24 -46 M0 -22 Q22 -32 22 -44" stroke="#2E7D46" strokeWidth={6} strokeLinecap="round" fill="none" /></g>;
const cycle = (x: number, y: number) => <g transform={`translate(${x} ${y})`}><circle cx={0} cy={-26} r={24} fill="none" stroke="#222" strokeWidth={4} /><circle cx={86} cy={-26} r={24} fill="none" stroke="#222" strokeWidth={4} /><path d="M0 -26 L30 -60 H70 L86 -26 M30 -60 L44 -26 L70 -60 M30 -60 L26 -74 M70 -60 L76 -82 H90" stroke="#B3122E" strokeWidth={4} fill="none" strokeLinecap="round" /><rect x={18} y={-80} width={20} height={6} rx={3} fill="#222" /></g>;
const clothes = (x: number, y: number, w: number, f: number) => <g><path d={`M${x} ${y} Q${x + w / 2} ${y + 10} ${x + w} ${y}`} stroke="#555" strokeWidth={1.4} fill="none" />{Array.from({ length: Math.floor(w / 30) }).map((_, i) => <rect key={i} x={x + 6 + i * 30} y={y + 3 + Math.sin(i) * 2} width={20} height={26 + (i % 3) * 6} transform={`rotate(${Math.sin(f / 30 + i) * 3} ${x + 16 + i * 30} ${y + 3})`} fill={["#E63946", "#F2C14E", "#577590", "#F4F1E8", "#2A9D8F"][i % 5]} />)}</g>;

const house = (x: number, w: number, wall: string, c: Ctx, seed: number) => { const on = c.time !== "day"; const dx = x + w * 0.36, dw = w * 0.24; return <g>
  <rect x={x} y={150} width={w} height={216} fill={wall} />
  <rect className="soft" x={x} y={340} width={w} height={26} fill="#000" opacity={0.1} />
  <path className="soft" d={`M${x + w * 0.85} 160 q-6 40 2 80 q4 30 -3 60`} stroke="#000" strokeOpacity={0.06} strokeWidth={8} fill="none" />
  <rect className="soft" x={x} y={150} width={w} height={216} fill="#000" opacity={c.time === "night" ? 0.35 : c.time === "dusk" ? 0.12 : 0} />
  <rect x={x - 8} y={140} width={w + 16} height={14} fill="#E8DCC4" />
  <rect x={x + w - 70} y={100} width={48} height={40} rx={4} fill="#3B3B3B" /><rect x={x + w - 74} y={96} width={56} height={8} fill="#2A2A2A" />
  {clothes(x + 14, 112, Math.min(150, w * 0.45), c.f + seed * 9)}
  <path d={`M${x + 10} 156 Q${x + w / 2} 166 ${x + w - 10} 156`} stroke="#7a5c3f" strokeWidth={1.2} fill="none" />{Array.from({ length: Math.floor(w / 26) }).map((_, i) => <path key={i} d={`M${x + 14 + i * 26} ${159 + Math.sin(i) * 2} l5 10 l5 -10Z`} fill={["#E9A23B", "#2E8B57", "#C1121F"][i % 3]} />)}
  <g><rect x={dx - 8} y={218} width={dw + 16} height={148} fill="#E8DCC4" /><rect x={dx} y={226} width={dw} height={140} fill="#6B4226" /><rect x={dx + 6} y={232} width={dw - 12} height={60} fill="#7E5233" /><rect x={dx + 6} y={298} width={dw - 12} height={62} fill="#7E5233" /><circle cx={dx + dw - 10} cy={300} r={3} fill="#F2C14E" />{on && <rect className="soft" x={dx} y={226} width={dw} height={140} fill="#FFD98A" opacity={0.25} />}
    <path d={`M${dx - 6} 218 H${dx + dw + 6}`} stroke="#2E8B57" strokeWidth={6} strokeDasharray="6 4" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${dx + 4 + i * (dw / 5)} 220 l4 14 l4 -14Z`} fill="#3F9E5A" />)}
    <rect x={dx + dw + 10} y={250} width={22} height={12} rx={2} fill="#F4F1E8" /><rect x={dx - 6} y={204} width={dw + 12} height={8} rx={3} fill="#F4F1E8" />{on && <rect className="soft" x={dx - 30} y={196} width={dw + 60} height={40} fill="#FFF3C4" opacity={0.25} />}
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={dx + 4 + i * (dw / 6)} cy={362} r={2.2} fill="#C1121F" />)}</g>
  {[0.06, 0.74].map((k) => { const wx = x + w * k, ww = w * 0.2; return <g key={k}><rect x={wx - 6} y={198} width={ww + 12} height={9} fill="#D9CBB0" /><rect x={wx} y={210} width={ww} height={70} fill={on ? "#FFD98A" : "#3E5664"} opacity={on ? 0.9 : 1} />{!on && <path className="soft" d={`M${wx + 4} 214 L${wx + ww * 0.5} 214 L${wx + 4} 250Z`} fill="#fff" opacity={0.18} />}{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${wx + 4 + i * (ww - 8) / 4} 210 V280`} stroke="#2a2a2a" strokeWidth={2} />)}<path d={`M${wx} 245 H${wx + ww}`} stroke="#2a2a2a" strokeWidth={2} /><rect x={wx - 4} y={280} width={ww + 8} height={6} fill="#D9CBB0" /></g>; })}
  <rect x={x + w * 0.66} y={300} width={16} height={22} rx={2} fill="#9AA4AA" /><circle cx={x + w * 0.66 + 8} cy={309} r={4} fill="#fff" />
  <rect x={x - 6} y={352} width={w + 12} height={16} fill="#B9A58A" /><rect className="soft" x={x - 6} y={352} width={w + 12} height={4} fill="#fff" opacity={0.3} />
  <path d={`M${x + w - 6} 150 V352`} stroke="#8a8a8a" strokeWidth={4} />
  {plant(x + w * 0.22, 352, 0.9)}{plant(x + w * 0.7, 352, 0.75)}
</g>; };

const Colony = {
  far: (c: Ctx) => { const p = PAL[c.time]; return <g>{gopuram(520, 330, 190, p.far2)}{gopuram(170, 330, 130, p.far2)}{gopuram(820, 330, 110, p.far2)}{Array.from({ length: 11 }).map((_, i) => <rect key={i} x={-320 + i * 140} y={260 + (i * 37) % 50} width={120} height={120} fill={i % 2 ? p.far : p.far2} />)}
    {c.time !== "night" && Array.from({ length: 5 }).map((_, i) => { const bx = ((c.f * (0.6 + i * 0.1) + i * 260) % 1500) - 300, by = 60 + i * 18 + Math.sin(c.f / 20 + i) * 6; return <path key={i} d={`M${bx} ${by} q6 -6 12 0 q6 -6 12 0`} stroke="#333" strokeWidth={2} fill="none" />; })}</g>; },
  mid: (c: Ctx) => <g>{Array.from({ length: 9 }).map((_, i) => { const x = -300 + i * 170; return <g key={i}><rect x={x} y={220} width={150} height={140} fill={WALLS[(i + 3) % 7]} /><rect x={x + 100} y={190} width={36} height={30} fill="#555" /><rect x={x + 20} y={250} width={30} height={34} fill="#3E5664" /><rect x={x + 80} y={250} width={30} height={34} fill="#3E5664" /><rect className="soft" x={x} y={190} width={150} height={170} fill={c.time === "night" ? "#0F1737" : "#E8D4B0"} opacity={c.time === "day" ? 0.42 : 0.5} /></g>; })}
    {[-120, 330, 760].map((x, i) => <g key={x} transform={`translate(${x} 360)`}><path d="M0 0 Q6 -110 -8 -220" stroke="#6B4A2E" strokeWidth={9} fill="none" />{[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} transform={`translate(-8 -220) rotate(${a + Math.sin(c.f / 30 + i) * 3})`} d="M0 0 Q40 -18 82 12 Q40 0 0 8Z" fill={c.time === "night" ? "#143028" : "#3F7D45"} />)}</g>)}
    <path d="M-320 170 Q60 196 400 168 T1120 172" stroke="#2c2622" strokeWidth={1.3} fill="none" /><path d="M-320 182 Q80 206 420 180 T1120 186" stroke="#2c2622" strokeWidth={1} fill="none" /></g>,
  near: (c: Ctx) => <g><Ground {...c} y={365} /><rect x={L} y={366} width={W} height={7} fill="#6E6255" /><rect className="soft" x={L} y={373} width={W} height={3} fill="#000" opacity={0.15} />
    {kolam(270, 394, 1.2)}{kolam(620, 396, 1.1)}{house(-240, 300, WALLS[6], c, 1)}{house(80, 330, WALLS[0], c, 2)}{house(440, 330, WALLS[1], c, 3)}{house(800, 300, WALLS[3], c, 4)}
    {[70, 430, 790].map((x) => <g key={x}><rect x={x} y={90} width={7} height={280} fill="#4A4038" /><rect x={x - 22} y={104} width={52} height={5} fill="#4A4038" /><rect x={x - 6} y={112} width={18} height={10} fill="#6d6d6d" /></g>)}
    <g transform="translate(400 330)"><rect x={-16} y={0} width={32} height={36} fill="#C1572B" /><rect x={-20} y={-4} width={40} height={8} fill="#A0441F" /><path d="M0 -4 Q-10 -30 0 -44 Q10 -30 0 -4 M0 -20 Q-16 -30 -20 -18 M0 -22 Q16 -32 20 -20" stroke="#2E8B57" strokeWidth={4} fill="#3F9E5A" /></g>
    {cycle(840, 370)}
    <g transform="translate(-120 372)"><ellipse cx={0} cy={-10} rx={34} ry={13} fill="#B9874F" /><circle cx={30} cy={-18} r={11} fill="#B9874F" /><path d="M36 -26 l6 -8 l2 9Z" fill="#8C5F33" /><path d="M-34 -12 q-12 -2 -16 6" stroke="#B9874F" strokeWidth={4} fill="none" /></g>
    {[[150, 400], [520, 404], [700, 398]].map(([sx, sy], i) => <ellipse key={i} cx={sx} cy={sy} rx={4 + i} ry={2} fill="#7a6d5d" />)}
  </g>,
};
const Kitchen = {
  outside: (c: Ctx) => <g><Sky {...c} />{[160, 640].map((x) => <g key={x} transform={`translate(${x} 260)`}><path d="M0 0 Q6 -90 -6 -190" stroke="#6B4A2E" strokeWidth={10} fill="none" />{[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} transform={`translate(-6 -190) rotate(${a + Math.sin(c.f / 30) * 3})`} d="M0 0 Q40 -18 82 12 Q40 0 0 8Z" fill={c.time === "night" ? "#143028" : "#3F7D45"} />)}</g>)}</g>,
  wall: (c: Ctx) => { const wall = c.time === "night" ? "#6F6A7E" : "#F1E3C6"; const hole = "M520 60 H710 V220 H520Z"; return <g>
    <path d={`M${L} -200 H1120 V560 H${L}Z ${hole}`} fill={wall} fillRule="evenodd" />
    <g>{Array.from({ length: 34 }).map((_, i) => Array.from({ length: 4 }).map((_2, j) => <rect key={`${i}-${j}`} x={-320 + i * 42} y={236 + j * 34} width={40} height={32} fill={(i + j) % 2 ? "#E6EEF0" : "#D6E2E6"} />))}</g>
    <rect x={L} y={230} width={W} height={8} fill="#5E3B27" />
    {[540, 560, 580, 600, 620, 640, 660, 680].map((gx) => <path key={gx} d={`M${gx} 60 V220`} stroke="#3a3a3a" strokeWidth={2} />)}<path d="M520 60 H710 V220 H520Z" fill="none" stroke="#6B4226" strokeWidth={8} /><path d="M615 60 V220 M520 140 H710" stroke="#6B4226" strokeWidth={4} />
    <path d="M500 50 H540 Q530 140 506 230 H500Z" fill="#E76F51" /><path d="M730 50 H690 Q700 140 724 230 H730Z" fill="#E76F51" /><rect x={496} y={44} width={238} height={8} rx={3} fill="#7a4a20" />
    <rect x={40} y={110} width={360} height={9} fill="#7a4a20" />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><path d={`M${60 + i * 56} 110 Q${60 + i * 56} ${70 - (i % 2) * 10} ${86 + i * 56} ${70 - (i % 2) * 10} Q${112 + i * 56} ${70 - (i % 2) * 10} ${112 + i * 56} 110Z`} fill="#C9D0D4" /><path className="soft" d={`M${66 + i * 56} 86 Q${76 + i * 56} 80 ${80 + i * 56} 100`} stroke="#fff" strokeWidth={3} opacity={0.5} fill="none" /></g>)}
    <rect x={40} y={164} width={260} height={8} fill="#7a4a20" />{Array.from({ length: 7 }).map((_, i) => <g key={i}><rect x={50 + i * 36} y={136} width={26} height={28} rx={4} fill="#CFE8EF" /><rect x={53 + i * 36} y={146} width={20} height={16} rx={2} fill={["#E9A23B", "#C1121F", "#F2C14E", "#8D5A3B", "#2E8B57", "#E76F51", "#F4F1E8"][i]} /><rect x={50 + i * 36} y={132} width={26} height={6} rx={2} fill="#7E868C" /></g>)}
    <g transform="translate(420 70)"><rect x={-34} y={0} width={68} height={86} fill="#7a4a20" /><rect x={-28} y={6} width={56} height={58} fill="#F2C14E" /><circle cy={30} r={16} fill="#C1121F" opacity={0.8} /><circle cy={30} r={7} fill="#fff" opacity={0.8} /><rect x={-28} y={66} width={56} height={14} fill="#fff" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-24 + i * 13} y={69} width={9} height={8} fill="#ddd" />)}</g>
    <g transform="translate(470 180)"><rect x={-22} y={0} width={44} height={30} rx={3} fill="#F4F1E8" />{[0, 1, 2].map((i) => <rect key={i} x={-17 + i * 13} y={8} width={8} height={14} rx={1} fill={i === 1 ? "#333" : "#666"} />)}</g>
    <rect x={160} y={30} width={150} height={10} rx={5} fill="#F4F1E8" />{c.time === "night" && <rect className="soft" x={120} y={30} width={230} height={120} fill="#FFF3C4" opacity={0.12} />}
    {c.time !== "night" && <path className="soft" d="M530 222 H700 L880 470 H600Z" fill="#FFF3C4" opacity={0.18} />}
    <rect x={-70} y={262} width={300} height={14} fill="#8C8C8C" /><rect x={-70} y={276} width={300} height={96} fill="#8E6A4A" /><path d="M5 276 V372 M80 276 V372 M155 276 V372" stroke="#5E3B27" strokeWidth={3} /><g transform="translate(110 300)"><path d="M-20 72 V8 Q-20 -10 0 -12 Q20 -10 20 8 V72Z" fill="#C1121F" /><rect x={-5} y={-22} width={10} height={10} fill="#D9A52E" /></g>
    <rect x={-40} y={246} width={64} height={16} rx={3} fill="#333" /><rect x={40} y={246} width={64} height={16} rx={3} fill="#333" />
    <g transform="translate(72 246)"><path d="M-28 0 L-24 -46 H24 L28 0Z" fill="#B9C3C9" /><path d="M-24 -30 H24 M-24 -16 H24" stroke="#8a949a" strokeWidth={2} /><rect x={-10} y={-54} width={20} height={8} rx={3} fill="#555" />{[0, 1, 2].map((i) => { const ph = (c.f / 22 + i * 0.33) % 1; return <circle key={i} className="soft" cx={-6 + i * 6 + Math.sin(ph * 6) * 4} cy={-60 - ph * 50} r={6 + ph * 8} fill="#fff" opacity={0.45 * (1 - ph)} />; })}</g>
  </g>; },
  floor: (c: Ctx) => <g><rect x={L} y={372} width={W} height={240} fill={c.time === "night" ? "#4E4A5C" : "#B98A5E"} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-300 + i * 130} 372 L${-500 + i * 170} 600`} stroke="#000" strokeOpacity={0.08} strokeWidth={2} />)}
    <g transform="translate(330 452)"><ellipse rx={90} ry={14} fill="#C9A86A" /><ellipse rx={74} ry={10} fill="none" stroke="#8C6A3A" strokeWidth={2} /></g>
    <g transform="translate(720 410)"><path d="M-26 0 Q-36 -30 -20 -46 H20 Q36 -30 26 0Z" fill="#C9A227" /><rect x={-14} y={-56} width={28} height={10} rx={3} fill="#B08A1E" /></g></g>,
  grinder: (c: Ctx) => { const a = c.f * 0.14; return <g transform="translate(70 0)">
    <ellipse className="soft" cx={70} cy={438} rx={82} ry={11} fill="#000" opacity={0.3} />
    <path d="M0 438 L10 370 H130 L140 438Z" fill="#F1EDE4" /><path className="soft" d="M110 370 H130 L140 438 H116Z" fill="#000" opacity={0.1} /><rect x={30} y={392} width={24} height={14} rx={3} fill="#C1121F" /><circle cx={98} cy={400} r={7} fill="#333" />
    <path d="M14 370 L22 300 H118 L126 370Z" fill="#B9C3C9" /><path className="soft" d="M14 370 L22 300 H46 L40 370Z" fill="#fff" opacity={0.35} /><ellipse cx={70} cy={300} rx={48} ry={11} fill="#EFEADF" />
    {[0, 1].map((i) => { const ang = a + i * Math.PI, x = 70 + Math.cos(ang) * 22, y = 300 + Math.sin(ang) * 5; return <g key={i}><ellipse cx={x} cy={y - 6} rx={12} ry={9} fill="#7E7E7E" /><ellipse cx={x - 3} cy={y - 9} rx={5} ry={3} fill="#A9A9A9" /></g>; })}
    <path d="M70 300 V262 M50 262 H90" stroke="#555" strokeWidth={4} />
  </g>; },
  fore: (c: Ctx) => <g><g transform="translate(-150 470)"><path d="M0 120 Q-10 -20 70 -40 Q150 -20 140 120Z" fill="#D9C49A" /><path d="M20 -20 Q70 -50 120 -20" stroke="#8a7a55" strokeWidth={5} fill="none" /></g><g transform="translate(820 430)"><path d="M-60 140 L-50 0 H70 L80 140Z" fill={c.time === "night" ? "#5A6268" : "#9AA4AA"} /><ellipse cx={10} rx={60} ry={12} fill="#7E868C" /></g></g>,
};
const Kirana = {
  far: (c: Ctx) => { const p = PAL[c.time]; return <g>{Array.from({ length: 10 }).map((_, i) => <g key={i}><rect x={-320 + i * 150} y={200 + (i * 41) % 60} width={140} height={200} fill={i % 2 ? p.far : p.far2} /><path d={`M${-332 + i * 150} ${200 + (i * 41) % 60} l82 -26 l82 26Z`} fill="#A8533A" /><rect x={-300 + i * 150} y={230 + (i * 41) % 60} width={26} height={30} fill="#3E5664" opacity={0.7} /></g>)}</g>; },
  shop: (c: Ctx, sign: string) => { const on = c.time !== "day"; return <g>
    <rect x={150} y={104} width={500} height={262} fill="#E9D8A6" /><rect className="soft" x={150} y={104} width={500} height={262} fill="#000" opacity={c.time === "night" ? 0.3 : 0} />
    <rect x={170} y={136} width={460} height={190} fill="#4A3426" />{on && <rect className="soft" x={170} y={136} width={460} height={190} fill="#FFD98A" opacity={0.2} />}
    <rect x={300} y={140} width={200} height={6} rx={3} fill="#F4F1E8" /><g transform={`translate(400 152) scale(1 0.25) rotate(${c.f * 18})`}>{[0, 120, 240].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 -5 L60 -12 L62 6 L0 5Z" fill="#8a8a8a" />)}</g>
    <g>{[0, 1, 2].map((r) => <g key={r}><rect x={178} y={182 + r * 46} width={444} height={6} fill="#8E5F3E" />{Array.from({ length: 13 }).map((_, i) => <g key={i}><rect x={184 + i * 34} y={150 + r * 46 + (i % 2) * 6} width={26} height={32 - (i % 2) * 6} rx={i % 3 ? 2 : 7} fill={["#E76F51", "#2A9D8F", "#E9C46A", "#577590", "#F4F1E8", "#90BE6D"][(i + r * 2) % 6]} /><rect className="soft" x={187 + i * 34} y={156 + r * 46 + (i % 2) * 6} width={20} height={7} fill="#fff" opacity={0.55} /></g>)}</g>)}</g>
    <path d="M150 136 H650" stroke="#8E8E8E" strokeWidth={10} /><g stroke="#9a9a9a" strokeWidth={1.5}>{Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M150 ${110 + i * 6} H650`} />)}</g>
    {[188, 600].map((x) => <g key={x}>{Array.from({ length: 5 }).map((_, i) => <rect key={i} x={x + (i % 2) * 6} y={140 + i * 26} width={20} height={22} rx={3} fill={["#E63946", "#F2C14E", "#2A9D8F"][i % 3]} transform={`rotate(${Math.sin(c.f / 25 + i) * 4} ${x + 10} ${140 + i * 26})`} />)}</g>)}
    <g transform={`translate(560 146) rotate(${Math.sin(c.f / 28) * 4})`}><path d="M0 0 V12" stroke="#5E3B27" strokeWidth={2} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-14 + i * 7} 12 Q${-22 + i * 9} 30 ${-12 + i * 8} 44`} stroke="#F2C14E" strokeWidth={7} strokeLinecap="round" fill="none" />)}</g>
    <g transform="translate(96 160)"><rect x={-44} y={0} width={88} height={96} fill="#2B3A33" stroke="#7a4a20" strokeWidth={4} /><text y={28} textAnchor="middle" fontSize={13} fill="#F4F1E8" fontFamily={FONT}>அரிசி</text><text y={54} textAnchor="middle" fontSize={13} fill="#F4F1E8" fontFamily={FONT}>உளுந்து</text><text y={80} textAnchor="middle" fontSize={13} fill="#F4F1E8" fontFamily={FONT}>பருப்பு</text></g>
    <g transform="translate(700 282)"><rect x={-44} y={0} width={88} height={84} rx={4} fill="#F4F8FB" /><rect x={-44} y={0} width={88} height={18} rx={4} fill="#1E5AA8" /><rect className="soft" x={-38} y={26} width={76} height={10} fill="#000" opacity={0.08} /></g>
    <rect x={250} y={58} width={300} height={42} rx={6} fill="#FFD166" stroke="#7A1F12" strokeWidth={3} /><text x={400} y={87} textAnchor="middle" fontSize={22} fontWeight={800} fill="#7A1F12" fontFamily={FONT}>{sign}</text>
    {[258, 538].map((x) => <rect key={x} x={x} y={100} width={4} height={8} fill="#4A4038" />)}
    <path d="M140 104 H660 L690 128 H110Z" fill="#2B6CB0" /><g className="soft">{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${120 + i * 48} 128 l14 -24`} stroke="#fff" strokeOpacity={0.25} strokeWidth={6} />)}</g><path d="M114 128 V366 M686 128 V366" stroke="#5E3B27" strokeWidth={5} />
    <rect x={130} y={366} width={540} height={10} fill="#9C8B74" />
  </g>; },
  counter: () => <g><rect x={160} y={300} width={480} height={72} fill="#8E5F3E" /><rect x={154} y={290} width={492} height={12} rx={3} fill="#5E3B27" /><rect className="soft" x={160} y={302} width={480} height={16} fill="#000" opacity={0.14} />{[0, 1, 2, 3].map((i) => <rect key={i} x={176 + i * 118} y={326} width={96} height={36} rx={3} fill="#7a4e32" />)}
    <g transform="translate(500 262)"><rect x={-26} y={20} width={52} height={10} fill="#3A3A3A" /><path d="M-30 20 Q0 4 30 20" fill="#C9D0D4" /><rect x={-4} y={8} width={8} height={14} fill="#555" /></g>
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${400 + i * 28} 252)`}><path d="M-11 38 V6 Q-11 -2 0 -2 Q11 -2 11 6 V38Z" fill="#DDEFF5" opacity={0.8} />{[0, 1, 2, 3].map((j) => <circle key={j} className="soft" cx={-5 + (j % 2) * 9} cy={18 + Math.floor(j / 2) * 10} r={3.4} fill={["#E63946", "#F2C14E", "#2A9D8F"][(i + j) % 3]} />)}<rect x={-12} y={-6} width={24} height={6} rx={2} fill="#C1121F" /></g>)}
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${200 + i * 30} 262)`}><path d="M0 4 H24 L26 30 H-2Z" fill="#F7F7F2" /><rect y={2} width={24} height={5} fill="#1E9E6A" /></g>)}
    {[0, 1].map((i) => <g key={i} transform={`translate(${600 - i * 470} 372)`}><path d="M-34 0 Q-38 -60 0 -66 Q38 -60 34 0Z" fill="#D9C49A" /><ellipse cy={-60} rx={28} ry={8} fill="#F4F1E8" /><path d="M-6 -66 Q0 -84 14 -86" stroke="#9AA4AA" strokeWidth={5} fill="none" /></g>)}
    <g transform="translate(72 372)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-i * 34})`}><rect x={-24} y={-34} width={48} height={34} fill="#E9C46A" /><rect x={-24} y={-26} width={48} height={8} fill="#C1121F" /></g>)}</g></g>,
  heat: (c: Ctx) => <g className="soft"><circle cx={690} cy={20} r={70} fill="#FFE29A" opacity={0.55} /><circle cx={690} cy={20} r={44} fill="#FFD166" />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${120 + i * 120} ${260 - ((c.f * 1.2 + i * 20) % 60)} q8 -8 0 -16 q-8 -8 0 -16`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.35} />)}</g>,
};
const KMacro = {
  back: (c: Ctx) => <g><rect x={L} y={-200} width={W} height={760} fill={c.time === "night" ? "#2B2A3A" : "#E3D3B5"} /><g className="soft">{Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={-280 + (i * 97) % 1380} cy={-10 + (i * 61) % 260} r={20 + (i % 4) * 10} fill={["#FFF3C4", "#CFE8EF", "#F7D9A0"][i % 3]} opacity={0.3} />)}</g><rect x={L} y={150} width={W} height={10} fill="#7a4a20" /></g>,
  top: (c: Ctx) => { const f = c.f; return <g><rect x={L} y={300} width={W} height={300} fill="#9AA4AA" /><rect x={L} y={300} width={W} height={10} fill="#C9D0D4" /><g className="soft">{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-300 + i * 190} 310 L${-440 + i * 240} 600`} stroke="#fff" strokeOpacity={0.12} strokeWidth={4} />)}</g>
    <g transform="translate(560 0)"><ellipse className="soft" cx={0} cy={330} rx={140} ry={20} fill="#000" opacity={0.2} /><path d="M-130 320 L-118 196 H118 L130 320Z" fill="#C9D0D4" /><path className="soft" d="M-130 320 L-118 196 H-80 L-92 320Z" fill="#fff" opacity={0.35} /><ellipse cy={196} rx={118} ry={20} fill="#F7F3EA" /><g className="soft">{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-80 + (i * 41) % 170} cy={192 + (i % 3) * 4} r={2 + ((f + i * 7) % 20) / 8} fill="none" stroke="#D8D0BE" strokeWidth={1.5} />)}</g></g></g>; },
};
const Unit = {
  dark: () => <rect x={L} y={-200} width={W} height={760} fill="#1F2430" />,
  room: (c: Ctx) => <g><path d="M250 90 H550 V360 H250Z" fill="#E9DCC0" /><path d="M250 90 L210 50 H590 L550 90Z" fill="#D2C3A3" /><path d="M250 360 L190 420 H610 L550 360Z" fill="#B98A5E" /><path d="M250 90 L210 50 V420 L250 360Z" fill="#CDBD9C" /><path d="M550 90 L590 50 V420 L550 360Z" fill="#C2B190" />
    <rect x={300} y={120} width={70} height={60} fill="#8FB8DE" stroke="#6B4226" strokeWidth={4} /><path d="M480 360 L484 300 H540 L544 360Z" fill="#B9C3C9" /><ellipse cx={512} cy={300} rx={30} ry={7} fill="#EFEADF" />{[0, 1, 2].map((i) => <rect key={i} x={262 + (i % 2) * 18} y={330 - i * 22} width={44} height={22} fill="#C7A977" />)}
    <g className="soft"><path d="M190 420 H610" stroke="#FFD166" strokeWidth={3} strokeDasharray="10 8" /><path d="M150 70 V420 M650 70 V420" stroke="#FFD166" strokeWidth={2} strokeDasharray="6 8" opacity={0.6} /></g></g>,
};
const Wall = {
  back: (c: Ctx) => <g><rect x={L} y={-200} width={W} height={760} fill={c.time === "night" ? "#4E4A62" : "#F1E3C6"} />{Array.from({ length: 34 }).map((_, i) => Array.from({ length: 3 }).map((_2, j) => <rect key={`${i}-${j}`} x={-320 + i * 42} y={340 + j * 34} width={40} height={32} fill={(i + j) % 2 ? "#E6EEF0" : "#D6E2E6"} />))}<rect x={L} y={334} width={W} height={8} fill="#5E3B27" />
    {[-150, 60, 690, 900].map((x, i) => <g key={x} transform={`translate(${x} 70)`}><path d="M0 -20 V-6" stroke="#5E3B27" strokeWidth={3} /><circle r={30} fill="#C9D0D4" />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 17} cy={Math.sin((a * Math.PI) / 180) * 17} r={6} fill="#AEB7BD" />)}<circle r={6} fill="#AEB7BD" /></g>)}
    <path d="M-320 18 Q400 52 1120 18" stroke="#3b2a1e" strokeWidth={2} fill="none" />{Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${-310 + i * 66} ${22 + 18 * Math.sin((i / 21) * Math.PI)} l6 18 l6 -18Z`} fill="#3F9E5A" />)}
    <rect className="soft" x={L} y={-200} width={W} height={760} fill={c.time === "night" ? "#1a1830" : "#FFF7E6"} opacity={0.35} /></g>,
};
const Desk = {
  top: (c: Ctx) => <g><rect x={L} y={-200} width={W} height={760} fill="#8A5A3A" />{Array.from({ length: 11 }).map((_, i) => <g key={i}><rect x={L} y={-200 + i * 78} width={W} height={3} fill="#5E3B27" /><path className="soft" d={`M${-320 + i * 90} ${-160 + i * 78} q90 16 200 0 t240 4`} stroke="#000" strokeOpacity={0.08} strokeWidth={2} fill="none" /></g>)}</g>,
  things: (c: Ctx) => <g><g transform="translate(70 380)"><circle r={42} fill="#9AA4AA" /><circle r={34} fill="#C9D0D4" /><circle r={26} fill="#DCEBF0" /><path className="soft" d="M-16 -14 Q0 -24 16 -12" stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} /></g>
    <g transform="translate(728 96) rotate(24)"><rect x={-34} y={-62} width={68} height={124} rx={9} fill="#232323" /><rect x={-29} y={-56} width={58} height={110} fill="#3D6F8E" /></g>
    <g transform="translate(690 400) rotate(-12)"><path d="M-26 -34 H26 L28 34 H-28Z" fill="#F7F7F2" /><rect x={-26} y={-34} width={52} height={10} fill="#1E9E6A" /></g>
    {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={130 + (i * 37) % 90} cy={320 + (i * 23) % 40} rx={3} ry={1.6} fill="#F4F1E8" transform={`rotate(${i * 40} ${130 + (i * 37) % 90} ${320 + (i * 23) % 40})`} />)}</g>,
};

export const buildSet3 = (ref: Set3, f: number, t: number): Layer[] | null => {
  const c: Ctx = { f, t, time: (ref.time ?? "day") as Time, rain: !!ref.rain, sign: ref.sign };
  const rain = c.rain ? [{ d: 1.2, node: <Rain {...c} /> }] : [];
  const k = (l: Layer[]) => l.map((x) => ({ ...x, ink: true }));
  switch (ref.name as Name3) {
    case "colonyStreet": return k([{ d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.3, node: Colony.far(c) }, { d: 0.6, node: Colony.mid(c) }, { d: 1, node: Colony.near(c) }, ...rain, { d: 1.6, node: <ForeStreet {...c} /> }]);
    case "kitchen": return k([{ d: 0.35, node: Kitchen.outside(c) }, { d: 0.88, node: Kitchen.wall(c) }, { d: 1, node: Kitchen.floor(c) }, { d: 1, front: 418, node: Kitchen.grinder(c) }, { d: 1.5, node: Kitchen.fore(c) }]);
    case "kirana": return k([{ d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.45, node: Kirana.far(c) }, { d: 1, node: <g><Ground {...c} y={365} />{Kirana.shop(c, ref.sign ?? KIRANA_SIGN)}</g> }, { d: 1, front: 372, node: Kirana.counter() }, ...(ref.heat ? [{ d: 0.2, node: Kirana.heat(c) }] : []), ...rain, { d: 1.6, node: <ForeStreet {...c} /> }]);
    case "kitchenMacro": return k([{ d: 0.15, node: KMacro.back(c) }, { d: 1, node: KMacro.top(c) }]);
    case "smallUnit": return k([{ d: 0.5, node: Unit.dark() }, { d: 1, node: Unit.room(c) }]);
    case "idliWall": return k([{ d: 0.6, node: Wall.back(c) }]);
    case "notebookDesk": return k([{ d: 0.82, node: Desk.top(c) }, { d: 1.28, node: Desk.things(c) }]);
    default: return null;
  }
};

export type Prop3 = { kind: "scooter" | "packCrate" | "maavuBoard" | "sackRow" | "soakPot" | "idliCooker"; x: number; floor: number; s?: number; flip?: boolean };
export const PROP3 = ["scooter", "packCrate", "maavuBoard", "sackRow", "soakPot", "idliCooker"];
export const Prop3View: React.FC<{ p: Prop3; f?: number }> = ({ p, f = 0 }) => {
  const s = p.s ?? 1, T = `translate(${p.x} ${p.floor}) scale(${p.flip ? -s : s} ${s})`;
  if (p.kind === "scooter") return <g transform={T}><ellipse className="noink" cx={60} cy={2} rx={74} ry={8} fill="#000" opacity={0.3} /><circle cx={14} cy={-18} r={18} fill="#222" /><circle cx={112} cy={-18} r={18} fill="#222" /><circle cx={14} cy={-18} r={7} fill="#999" /><circle cx={112} cy={-18} r={7} fill="#999" /><path d="M0 -24 Q10 -70 50 -66 H96 Q122 -60 124 -24Z" fill="#2A9D8F" /><path d="M96 -66 L112 -110 H130" stroke="#333" strokeWidth={6} fill="none" /><rect x={40} y={-82} width={56} height={14} rx={6} fill="#222" /><circle cx={124} cy={-100} r={6} fill="#FFE29A" /></g>;
  if (p.kind === "packCrate") return <g transform={T}><ellipse className="noink" cx={34} cy={2} rx={42} ry={6} fill="#000" opacity={0.3} />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${4 + i * 16} -60)`}><path d="M0 4 H14 L15 22 H-1Z" fill="#F7F7F2" /><rect y={2} width={14} height={4} fill="#1E9E6A" /></g>)}<rect y={-44} width={68} height={44} rx={3} fill="#2A6FB0" /><path d="M0 -28 H68 M17 -44 V0 M51 -44 V0" stroke="#17477A" strokeWidth={2} /></g>;
  if (p.kind === "sackRow") return <g transform={T}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 58} 0)`}><ellipse className="noink" cx={26} cy={2} rx={30} ry={5} fill="#000" opacity={0.25} /><path d="M0 0 Q-4 -56 26 -62 Q56 -56 52 0Z" fill={i === 1 ? "#E6D6B2" : "#D9C49A"} /><ellipse cx={26} cy={-56} rx={20} ry={6} fill={i === 1 ? "#F4F1E8" : "#2F2A26"} /></g>)}</g>;
  if (p.kind === "soakPot") return <g transform={T}><ellipse className="noink" cx={0} cy={2} rx={62} ry={8} fill="#000" opacity={0.3} /><path d="M-56 0 L-62 -70 H62 L56 0Z" fill="#B9C3C9" /><path className="soft" d="M-62 -70 H-34 L-30 0 H-56Z" fill="#fff" opacity={0.3} /><ellipse cy={-70} rx={62} ry={12} fill="#9AB8C4" /><ellipse cy={-70} rx={50} ry={8} fill="#F4F1E8" />{[0, 1, 2].map((i) => <circle key={i} className="soft" cx={-20 + i * 20} cy={-72 + Math.sin(f / 8 + i) * 2} r={3} fill="#fff" />)}</g>;
  if (p.kind === "idliCooker") return <g transform={T}><ellipse className="noink" cx={0} cy={2} rx={54} ry={8} fill="#000" opacity={0.3} /><rect x={-50} y={-14} width={100} height={14} rx={3} fill="#333" /><path d="M-40 -14 L-44 -110 H44 L40 -14Z" fill="#C9D0D4" /><path d="M-44 -50 H44 M-44 -80 H44" stroke="#8a949a" strokeWidth={3} /><path d="M-48 -110 Q0 -136 48 -110Z" fill="#AEB7BD" /><rect x={-8} y={-136} width={16} height={10} rx={3} fill="#555" /><g className="soft">{[0, 1, 2].map((i) => { const ph = (f / 20 + i * 0.33) % 1; return <circle key={i} cx={-10 + i * 10 + Math.sin(ph * 6) * 5} cy={-146 - ph * 70} r={8 + ph * 12} fill="#fff" opacity={0.5 * (1 - ph)} />; })}</g></g>;
  return <g transform={T}><ellipse className="noink" cx={0} cy={2} rx={30} ry={5} fill="#000" opacity={0.3} /><path d="M-22 0 L-12 -70 M22 0 L12 -70" stroke="#5E3B27" strokeWidth={5} /><rect x={-62} y={-120} width={124} height={54} rx={5} fill="#FFFDF5" stroke="#2E8B57" strokeWidth={4} /><text y={-86} textAnchor="middle" fontSize={17} fontWeight={800} fill="#2E8B57" fontFamily={FONT}>இட்லி மாவு</text></g>;
};
