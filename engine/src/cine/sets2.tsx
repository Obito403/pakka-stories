import React from "react";
import { buildSet, Clouds, Ctx, Ground, L, Layer, PAL, Prop, PropView, Rain, SetRef, Sky, Skyline, ShopRow, ForeStreet, Time, W } from "./sets";

// Second family of layered environments. Same rules as sets.tsx: flat vector art, depth layers, no blur or filters.
export type Name2 = "sideStreet" | "junction" | "busStand" | "autoStand" | "stallMacro" | "stallInside" | "storeRoom" | "snackStall" | "deskTop" | "cityMap" | "boardWall" | "townHall";
export type AnySet = Omit<SetRef, "name"> & { name: SetRef["name"] | Name2 };
const FONT = "'Noto Sans Tamil', 'Noto Sans', sans-serif";
const AWN = ["#C1121F", "#2A9D8F", "#E9A23B", "#1E5AA8", "#7B2D8E"];

// World boxes of signs that must never be cropped by the camera
const STALLS: Partial<Record<Name2, { x: number; w: number; awn: string; sign: string }>> = {
  sideStreet: { x: 262, w: 276, awn: "#2E8B57", sign: "முருகேசன் டீ" },
  junction: { x: 215, w: 370, awn: "#1E5AA8", sign: "முருகேசன் டீ & ஸ்நாக்ஸ்" },
  busStand: { x: 165, w: 470, awn: "#B3122E", sign: "முருகேசன் டீ கார்னர்" },
};
export const signBoxes = (s: AnySet): { x0: number; y0: number; x1: number; y1: number }[] => {
  if (s.name === "teaStreet") return [{ x0: 295, y0: 12, x1: 583, y1: 58 }];
  const st = STALLS[s.name as Name2];
  if (st) { const w = Math.min(st.w - 30, 300), x = st.x + (st.w - w) / 2; return [{ x0: x, y0: 62, x1: x + w, y1: 104 }]; }
  return [];
};

const Stall2Back: React.FC<{ c: Ctx; x: number; w: number; awn: string; sign: string }> = ({ c, x, w, awn, sign }) => {
  const sw = Math.min(w - 30, 300), sx = x + (w - sw) / 2, n = Math.floor((w + 40) / 34), on = c.time !== "day";
  return <g>
    <rect x={x} y={108} width={w} height={258} fill="#6B4226" />
    <rect x={x + 10} y={150} width={w - 20} height={160} fill="#3E2615" />
    {on && <rect x={x + 10} y={150} width={w - 20} height={160} fill="#FFD98A" opacity={0.22} />}
    <rect x={x + 16} y={192} width={w - 32} height={6} fill="#8E5F3E" />
    {Array.from({ length: Math.floor((w - 50) / 44) }).map((_, i) => <g key={i}><rect x={x + 24 + i * 44} y={160} width={32} height={32} rx={5} fill="#cfe8ef" opacity={0.8} /><circle cx={x + 40 + i * 44} cy={177} r={8} fill={AWN[i % 5]} /></g>)}
    <path d={`M${x - 16} 150 H${x + w + 16} L${x + w} 108 H${x}Z`} fill={awn} />
    <g fill="#fff" opacity={0.85}>{Array.from({ length: n }).map((_, i) => <path key={i} d={`M${x - 12 + i * 34} 108 h17 l-5 42 h-13Z`} />)}</g>
    <rect x={sx} y={62} width={sw} height={42} rx={6} fill="#FFD166" stroke="#7A1F12" strokeWidth={3} />
    <text x={x + w / 2} y={91} textAnchor="middle" fontSize={22} fontWeight={800} fill="#7A1F12" fontFamily={FONT}>{sign}</text>
    {[sx + 8, sx + sw - 12].map((px) => <rect key={px} x={px} y={104} width={4} height={8} fill="#4A4038" />)}
    {on && <g>{[0, 1, 2].map((i) => <circle key={i} cx={x + w * (i + 1) / 4} cy={156} r={5} fill="#FFE29A" opacity={0.9 + Math.sin(c.f / 6 + i) * 0.1} />)}</g>}
  </g>;
};
const Stall2Front: React.FC<{ c: Ctx; x: number; w: number }> = ({ c, x, w }) => {
  const f = c.f, bx = x + w - 92;
  return <g>
    <rect x={x - 8} y={300} width={w + 16} height={72} fill="#A0522D" />
    <rect x={x - 8} y={300} width={w + 16} height={18} fill="#000" opacity={0.13} />
    <rect x={x - 14} y={290} width={w + 28} height={12} rx={3} fill="#5E3B27" />
    <rect x={bx} y={270} width={78} height={20} rx={3} fill="#333" />
    <path d={`M${bx + 14} 270 q4 -${6 + (f % 6)} 8 0 q4 -${8 - (f % 5)} 8 0 q4 -${6 + (f % 4)} 8 0`} fill="#4CC9F0" opacity={0.8} />
    <path d={`M${bx + 8} 266 Q${bx + 8} 222 ${bx + 38} 220 Q${bx + 68} 222 ${bx + 68} 266Z`} fill="#C9A227" stroke="#7a5c1f" strokeWidth={2} />
    <path d={`M${bx + 68} 241 L${bx + 88} 228`} stroke="#C9A227" strokeWidth={6} strokeLinecap="round" />
    {[0, 1, 2].map((i) => { const ph = (f / 20 + i * 0.33) % 1; return <circle key={i} cx={bx + 38 + Math.sin(ph * 6 + i) * 6} cy={214 - ph * 50} r={6 + ph * 8} fill="#fff" opacity={0.5 * (1 - ph)} />; })}
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${x + 16 + i * 22} 268)`}><path d="M0 0 H13 L11.5 22 H1.5Z" fill="#fff" fillOpacity={0.5} stroke="#9aa" strokeWidth={0.8} /><path d="M1 6 H12 L10.8 21 H2.2Z" fill="#B87333" /></g>)}
  </g>;
};
const auto = (x: number, y: number, s: number, c = "#F2C14E", flip = false) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d="M0 110 V40 Q4 0 50 0 H110 Q150 6 160 60 V110Z" fill={c} /><path d="M0 20 Q60 -14 150 22 L140 6 H30Z" fill="#222" /><rect x={20} y={20} width={110} height={44} rx={6} fill="#222" opacity={0.75} /><circle cx={34} cy={116} r={17} fill="#222" /><circle cx={130} cy={116} r={17} fill="#222" /><circle cx={34} cy={116} r={7} fill="#999" /><circle cx={130} cy={116} r={7} fill="#999" /></g>;
const bike = (x: number, y: number, s: number, c: string) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx={18} cy={46} r={15} fill="#222" /><circle cx={96} cy={46} r={15} fill="#222" /><path d="M18 46 L46 20 H78 L96 46 M46 20 L66 46" stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={58} cy={-12} r={12} fill="#7A5A44" /><path d="M52 2 L46 22 H70 L66 2Z" fill={c} /></g>;
const palm = (x: number, y: number, s: number, c: string, sway: number) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 Q6 -90 -6 -190" stroke="#6B4A2E" strokeWidth={10} fill="none" />{[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} transform={`translate(-6 -190) rotate(${a + sway})`} d="M0 0 Q40 -18 82 12 Q40 0 0 8Z" fill={c} />)}</g>;
const peopleBand = (y: number, f: number, seed = 0, c = "#5A4A5E") => <g fill={c} opacity={0.75}>{Array.from({ length: 14 }).map((_, i) => { const x = ((i * 113 + seed * 41 + f * (i % 2 ? 0.5 : -0.4)) % 1500) - 340; return <g key={i} transform={`translate(${x} ${y})`}><circle r={9} cy={-44} /><path d="M-10 -34 Q0 -40 10 -34 L8 0 H-8Z" /></g>; })}</g>;

const far = (c: Ctx, roof: string) => { const p = PAL[c.time]; return <g>{Array.from({ length: 10 }).map((_, i) => { const x = -320 + i * 150, h = 110 + (i * 37) % 60; return <g key={i}><rect x={x} y={345 - h} width={140} height={h} fill={i % 2 ? p.far : p.far2} /><path d={`M${x - 12} ${345 - h} L${x + 70} ${318 - h} L${x + 152} ${345 - h}Z`} fill={roof} /><rect x={x + 30} y={360 - h} width={26} height={30} fill={c.time === "day" ? "#5B7A8A" : p.win} opacity={0.75} /><rect x={x + 86} y={360 - h} width={26} height={30} fill={c.time === "day" ? "#5B7A8A" : p.win} opacity={0.75} /></g>; })}</g>; };

const Macro = {
  bokeh: (c: Ctx) => { const dark = c.time !== "day", b = dark ? "#1C1830" : "#D9B68A", cols = dark ? ["#FFD98A", "#F7A06B", "#7FC4FF"] : ["#FFF3C4", "#F7D9A0", "#CFE8EF"]; return <g><rect x={L} y={-200} width={W} height={760} fill={b} />{Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={-280 + (i * 97) % 1380} cy={-20 + (i * 53) % 290} r={18 + (i % 4) * 11} fill={cols[i % 3]} opacity={0.2 + (i % 3) * 0.1 + Math.sin(c.f / 25 + i) * 0.05} />)}</g>; },
  shelf: (c: Ctx) => <g><rect x={L} y={196} width={W} height={10} fill="#5E3B27" />{Array.from({ length: 20 }).map((_, i) => { const x = -300 + i * 74; return <g key={i}><rect x={x} y={130} width={50} height={66} rx={7} fill="#CFE8EF" opacity={0.42} /><rect x={x + 3} y={150} width={44} height={44} rx={5} fill={AWN[i % 5]} opacity={0.5} /></g>; })}<rect x={L} y={120} width={W} height={100} fill={c.time === "day" ? "#E6CDA6" : "#231D33"} opacity={0.3} /></g>,
  top: (c: Ctx) => { const f = c.f; return <g>
    <rect x={L} y={300} width={W} height={300} fill="#7A4D30" />
    <rect x={L} y={300} width={W} height={12} fill="#A5693F" />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-300 + i * 180} 312 L${-430 + i * 230} 600`} stroke="#000" strokeOpacity={0.1} strokeWidth={3} />)}
    <g transform="translate(520 0)">
      <rect x={-96} y={282} width={230} height={34} rx={5} fill="#3A3A3A" /><rect x={-96} y={282} width={230} height={8} rx={3} fill="#5A5A5A" />
      <path d={`M-40 282 q7 -${10 + (f % 7)} 14 0 q7 -${13 - (f % 6)} 14 0 q7 -${10 + (f % 5)} 14 0 q7 -${13 - (f % 4)} 14 0 q7 -${10 + (f % 6)} 14 0`} fill="#4CC9F0" opacity={0.9} />
      <path d="M-70 278 L-62 170 H112 L120 278Z" fill="#AEB7BD" /><path d="M-70 278 L-62 170 H-24 L-34 278Z" fill="#fff" opacity={0.28} /><path d="M86 170 H112 L120 278 H92Z" fill="#000" opacity={0.17} />
      <ellipse cx={25} cy={170} rx={88} ry={15} fill="#C3855A" /><ellipse cx={25} cy={170} rx={88} ry={15} fill="none" stroke="#7E868C" strokeWidth={5} />
      {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={-40 + (i * 37) % 130} cy={166 + (i % 3) * 3} r={2 + (f + i * 5) % 4} fill="#E9CFA6" opacity={0.85} />)}
      {[0, 1, 2, 3].map((i) => { const ph = (f / 26 + i * 0.25) % 1; return <path key={i} d={`M${-15 + i * 28} ${150 - ph * 110} q${14 + i * 3} -22 0 -44 q-${14 + i * 3} -22 0 -44`} stroke="#fff" strokeWidth={8 + ph * 7} strokeLinecap="round" fill="none" opacity={0.3 * (1 - ph)} />; })}
    </g></g>; },
};
const glassTopView = (x: number, y: number, r: number) => <g transform={`translate(${x} ${y})`}><circle r={r + 7} fill="#000" opacity={0.18} cx={4} cy={5} /><circle r={r + 3} fill="#E7F3F6" /><circle r={r} fill="#A86A2E" /><path d={`M${-r * 0.5} ${-r * 0.2} Q0 ${-r * 0.7} ${r * 0.55} ${-r * 0.1}`} stroke="#E9CFA6" strokeWidth={r * 0.2} fill="none" strokeLinecap="round" /></g>;

const Store = {
  wall: (c: Ctx) => <g><rect x={L} y={-200} width={W} height={760} fill="#8A5A44" />{Array.from({ length: 22 }).map((_, r) => Array.from({ length: 34 }).map((_2, i) => <rect key={`${r}-${i}`} x={-340 + i * 46 + (r % 2) * 23} y={-200 + r * 26} width={43} height={23} fill={(r + i * 3) % 5 ? "#9B6A52" : "#845844"} />))}<path d="M-320 345 H1120" stroke="#000" strokeOpacity={0.2} strokeWidth={6} /></g>,
  shelf: (c: Ctx) => <g>{[-180, 80, 560, 810].map((x, n) => <g key={x}><rect x={x} y={150} width={200} height={9} fill="#5E3B27" />{[0, 1, 2].map((i) => <g key={i}><path d={`M${x + 8 + i * 64} 150 V112 Q${x + 34 + i * 64} 96 ${x + 60 + i * 64} 112 V150Z`} fill={["#D9C49A", "#C7A977", "#E6D6B2"][(i + n) % 3]} /><path d={`M${x + 18 + i * 64} 118 H${x + 50 + i * 64}`} stroke="#7a5c1f" strokeWidth={2} /></g>)}</g>)}</g>,
  floor: () => <g><rect x={L} y={350} width={W} height={260} fill="#6E5A4C" />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-300 + i * 160} 350 L${-520 + i * 220} 600`} stroke="#000" strokeOpacity={0.13} strokeWidth={2} />)}</g>,
  lamp: (c: Ctx) => { const a = Math.sin(c.f / 24) * 3; return <g transform={`rotate(${a} 400 -130)`}><path d="M400 -130 V52" stroke="#222" strokeWidth={3} /><path d="M366 80 Q400 26 434 80Z" fill="#3A3A3A" /><circle cx={400} cy={82} r={11} fill="#FFE9A8" /><path d="M368 84 H432 L640 470 H160Z" fill="#FFE9A8" opacity={0.13} /></g>; },
  cyl: () => <g>{[52, 150, 640, 736].map((x, i) => <g key={x} transform={`translate(${x} 240)`}><path d="M-34 110 V10 Q-34 -22 0 -24 Q34 -22 34 10 V110Z" fill="#C1121F" /><path d="M14 -18 Q34 -12 34 10 V110 H14Z" fill="#000" opacity={0.2} /><path d="M-34 44 H34" stroke="#F4F1E8" strokeWidth={4} /><rect x={-9} y={-44} width={18} height={20} fill="#D9A52E" /><ellipse cy={-48} rx={18} ry={5} fill="none" stroke="#7A1F12" strokeWidth={5} /><text y={78} textAnchor="middle" fontSize={15} fill="#fff" opacity={0.7} fontWeight={700}>{i % 2 ? "LPG" : "19kg"}</text></g>)}</g>,
};
const Map = {
  base: (c: Ctx) => <g><rect x={L} y={-200} width={W} height={760} fill="#EADBB8" />{Array.from({ length: 13 }).map((_, i) => Array.from({ length: 9 }).map((_2, j) => { const x = -310 + i * 118, y = -190 + j * 92; return <g key={`${i}-${j}`}><rect x={x} y={y} width={104} height={78} rx={5} fill={(i * 3 + j * 5) % 7 === 0 ? "#A9CC8F" : "#D9C49A"} /><rect x={x + 8} y={y + 10} width={38} height={26} fill="#C2A77A" /><rect x={x + 54} y={y + 40} width={40} height={28} fill="#BFA070" /></g>; }))}</g>,
  flow: (c: Ctx) => <g>{Array.from({ length: 34 }).map((_, i) => { const hor = i % 2 === 0, lane = -196 + ((i * 3) % 8) * 92, v = (((i * 71 + c.f * (1.2 + (i % 3) * 0.7)) % 1500)) - 320, x = hor ? v : -317 + ((i * 5) % 13) * 118, y = hor ? lane : ((i * 43 + c.f * 1.2) % 800) - 200; return <circle key={i} cx={x} cy={y} r={3.5} fill={["#C1121F", "#1E5AA8", "#E9A23B"][i % 3]} />; })}</g>,
};
const Town = {
  build: (c: Ctx) => { const p = PAL[c.time]; return <g><rect x={120} y={120} width={560} height={240} fill="#C9553B" /><rect x={320} y={66} width={160} height={294} fill="#B9462F" /><path d="M300 66 Q400 -24 500 66Z" fill="#E8D9B8" />{Array.from({ length: 9 }).map((_, i) => <g key={i}><rect x={140 + i * 60} y={150} width={30} height={56} rx={15} fill={c.time === "day" ? "#4A5D6B" : p.win} /><rect x={140 + i * 60} y={240} width={30} height={72} rx={15} fill={c.time === "day" ? "#4A5D6B" : p.win} /></g>)}<rect x={100} y={108} width={600} height={14} fill="#E8D9B8" /><rect x={358} y={270} width={84} height={90} rx={42} fill="#3B2A1E" /><circle cx={400} cy={104} r={22} fill="#F4F1E8" stroke="#3B2A1E" strokeWidth={3} /><path d="M400 104 V90 M400 104 L410 110" stroke="#222" strokeWidth={3} /></g>; },
};

export const buildAnySet = (ref: AnySet, f: number, t: number): Layer[] => {
  const name = ref.name as Name2;
  const c: Ctx = { f, t, time: (ref.time ?? "day") as Time, rain: !!ref.rain, sign: ref.sign };
  const st = STALLS[name];
  const rain = c.rain ? [{ d: 1.2, node: <Rain {...c} /> }] : [];
  const palmC = c.time === "night" ? "#143028" : "#3F7D45", sway = Math.sin(f / 30) * 3;
  switch (name) {
    case "sideStreet": return [
      { d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.32, node: <g>{palm(120, 345, 1.15, palmC, sway)}{palm(610, 345, 1.3, palmC, -sway)}{palm(860, 345, 1, palmC, sway)}</g> }, { d: 0.55, node: far(c, "#A8533A") },
      { d: 0.82, node: <g><rect x={L} y={290} width={W} height={76} fill={c.time === "day" ? "#E4D2B2" : "#6A5A66"} />{[-130, 90, 610, 880].map((x, i) => <g key={x}><rect x={x} y={300} width={70} height={50} fill={AWN[i]} opacity={0.75} /><rect x={x + 8} y={308} width={54} height={8} fill="#fff" opacity={0.7} /></g>)}</g> },
      { d: 1, node: <g><Ground {...c} y={365} /><Stall2Back c={c} {...st!} sign={ref.sign ?? st!.sign} /></g> }, { d: 1, front: 372, node: <Stall2Front c={c} x={st!.x} w={st!.w} /> }, ...rain, { d: 1.6, node: <ForeStreet {...c} /> }];
    case "junction": { const a1 = ((f * 3.1) % 1800) - 400, a2 = 1300 - ((f * 2.4) % 1800), b1 = ((f * 4 + 600) % 1800) - 400; return [
      { d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.32, node: <Skyline {...c} /> }, { d: 0.62, node: <ShopRow {...c} /> },
      { d: 0.8, node: <g>{peopleBand(358, f, 2)}</g> },
      { d: 1, node: <g><Ground {...c} y={365} /><Stall2Back c={c} {...st!} sign={ref.sign ?? st!.sign} /><g transform="translate(690 120)"><rect x={-4} width={8} height={250} fill="#333" /><rect x={-16} y={-4} width={32} height={78} rx={6} fill="#222" /><circle cy={12} r={9} fill={(f % 300) < 140 ? "#E63946" : "#552222"} /><circle cy={35} r={9} fill={(f % 300) >= 140 && (f % 300) < 170 ? "#F2C14E" : "#554422"} /><circle cy={58} r={9} fill={(f % 300) >= 170 ? "#52D273" : "#225533"} /></g></g> }, { d: 1, front: 372, node: <g><Stall2Front c={c} x={st!.x} w={st!.w} /><g opacity={0.95}>{auto(a2, 386, 0.55, "#F2C14E", true)}{bike(b1, 402, 0.75, "#2A9D8F")}{auto(a1, 412, 0.72, "#2E8B57")}</g></g> }, ...rain, { d: 1.6, node: <ForeStreet {...c} /> }]; }
    case "busStand": { const bx = 1250 - ((f * 2.8) % 2300); return [
      { d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.3, node: <g>{Array.from({ length: 11 }).map((_, i) => { const x = -300 + i * 135, h = 170 + (i * 67) % 130; return <g key={i}><rect x={x} y={345 - h} width={112} height={h} fill={i % 2 ? "#7D9CB0" : "#93B2C4"} />{Array.from({ length: 16 }).map((_2, j) => <rect key={j} x={x + 10 + (j % 4) * 25} y={355 - h + Math.floor(j / 4) * 34} width={16} height={22} fill={c.time === "day" ? "#CFE6F2" : "#FFD98A"} opacity={0.85} />)}</g>; })}</g> },
      { d: 0.65, node: <g><g transform={`translate(${bx} 202)`}><rect width={320} height={124} rx={12} fill="#C1362B" /><rect y={70} width={320} height={16} fill="#F2C14E" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={14 + i * 50} y={16} width={42} height={42} rx={4} fill="#26343D" />)}<circle cx={68} cy={128} r={22} fill="#222" /><circle cx={254} cy={128} r={22} fill="#222" /></g><g fill="#51606B">{[-210, 10, 760, 960].map((x) => <g key={x}><rect x={x} y={232} width={10} height={124} /><rect x={x + 150} y={232} width={10} height={124} /><path d={`M${x - 26} 232 H${x + 186} L${x + 170} 214 H${x - 10}Z`} fill="#2A9D8F" /></g>)}</g></g> },
      { d: 0.8, node: peopleBand(358, f, 5, "#49506A") },
      { d: 1, node: <g><Ground {...c} y={365} /><Stall2Back c={c} {...st!} sign={ref.sign ?? st!.sign} /></g> }, { d: 1, front: 372, node: <Stall2Front c={c} x={st!.x} w={st!.w} /> }, ...rain, { d: 1.6, node: <ForeStreet {...c} /> }]; }
    case "autoStand": return [
      { d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.42, node: far(c, "#8E4A34") },
      { d: 0.7, node: <g>{palm(90, 350, 1.5, palmC, sway)}{palm(720, 350, 1.4, palmC, -sway)}<rect x={L} y={268} width={W} height={92} fill={c.time === "day" ? "#D8C6A2" : "#5C5060"} opacity={0.55} /></g> },
      { d: 0.86, node: <g>{[-260, -60, 140, 340, 540, 740, 930].map((x, i) => auto(x, 250, 0.82, ["#F2C14E", "#2E8B57", "#F2C14E"][i % 3]))}</g> },
      { d: 1, node: <Ground {...c} y={365} /> }, ...rain, { d: 1.6, node: <ForeStreet {...c} /> }];
    case "stallMacro": return [{ d: 0.12, node: Macro.bokeh(c) }, { d: 0.55, node: Macro.shelf(c) }, { d: 1, node: Macro.top(c) }];
    case "stallInside": { const a = ((f * 2.3) % 1900) - 450; return [
      { d: 0.05, node: <Sky {...c} /> }, { d: 0.35, node: far(c, "#8E4A34") }, { d: 0.6, node: <g><ShopRow {...c} /><rect x={-20} y={205} width={330} height={150} fill={PAL[c.time].mid2} /><rect x={500} y={205} width={330} height={150} fill={PAL[c.time].mid} /></g> },
      { d: 0.82, node: <g><Ground {...c} y={345} />{auto(a, 300, 0.62, "#F2C14E")}</g> },
      { d: 1, front: 372, node: <g><rect x={L} y={322} width={W} height={260} fill="#6B4226" /><rect x={L} y={312} width={W} height={14} fill="#5E3B27" /><rect x={L} y={326} width={W} height={18} fill="#000" opacity={0.18} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <g key={i} transform={`translate(${60 + i * 26} 284)`}><path d="M0 0 H16 L14 28 H2Z" fill="#fff" fillOpacity={0.5} stroke="#9aa" /><path d="M1 8 H15 L13.4 27 H2.6Z" fill="#B87333" /></g>)}</g> },
      { d: 1.5, node: <g><path d="M-320 -200 H1120 V0 Q400 36 -320 0Z" fill="#2E8B57" />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${-300 + i * 80} -200 h40 V${14 + 12 * Math.sin(i)} h-40Z`} fill="#fff" opacity={0.75} />)}<rect x={-340} y={-200} width={330} height={800} fill="#4A2E1A" /><rect x={810} y={-200} width={330} height={800} fill="#4A2E1A" /></g> }];}
    case "storeRoom": return [{ d: 0.82, node: Store.wall(c) }, { d: 0.9, node: Store.shelf(c) }, { d: 1, node: <g>{Store.floor()}{Store.cyl()}</g> }, { d: 1.3, node: Store.lamp(c) }];
    case "snackStall": return [
      { d: 0.12, node: Macro.bokeh(c) }, { d: 0.5, node: <g>{far(c, "#A8533A")}<rect x={L} y={0} width={W} height={345} fill={c.time === "day" ? "#E6CDA6" : "#231D33"} opacity={0.42} /></g> },
      { d: 1, node: <g><rect x={L} y={345} width={W} height={260} fill="#7A6250" /></g> },
      { d: 1, front: 372, node: <g><rect x={-40} y={286} width={880} height={170} fill="#8E5F3E" /><rect x={-50} y={276} width={900} height={13} rx={3} fill="#5E3B27" />
        <g transform="translate(250 276)"><path d="M-90 -6 Q0 62 90 -6Z" fill="#3A3A3A" /><ellipse cy={-6} rx={90} ry={15} fill="#C98A28" />{Array.from({ length: 7 }).map((_, i) => <g key={i} transform={`translate(${-60 + i * 20} ${-8 + (i % 3) * 3 + Math.sin(f / 5 + i) * 1.5})`}><ellipse rx={12} ry={6} fill="#A9631F" /><ellipse rx={3} ry={1.6} fill="#5a3412" /></g>)}{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-74 + (i * 37) % 148} cy={-10 + (i % 3) * 3} r={1 + (f + i * 3) % 3} fill="#FFE29A" opacity={0.8} />)}{[0, 1, 2].map((i) => { const ph = (f / 24 + i * 0.33) % 1; return <circle key={i} cx={-30 + i * 30} cy={-22 - ph * 70} r={8 + ph * 12} fill="#fff" opacity={0.28 * (1 - ph)} />; })}</g>
        <g transform="translate(510 214)"><rect width={190} height={62} rx={4} fill="#DCEFF5" opacity={0.42} stroke="#8aa" strokeWidth={2} />{Array.from({ length: 11 }).map((_, i) => <ellipse key={i} cx={22 + (i % 6) * 29} cy={48 - Math.floor(i / 6) * 13} rx={13} ry={8} fill={i % 2 ? "#C98A28" : "#B9722A"} />)}</g></g> }];
    case "deskTop": return [
      { d: 0.82, node: <g><rect x={L} y={-200} width={W} height={760} fill="#8A5A3A" />{Array.from({ length: 11 }).map((_, i) => <g key={i}><rect x={L} y={-200 + i * 78} width={W} height={3} fill="#000" opacity={0.18} /><path d={`M${-320 + i * 90} ${-160 + i * 78} q90 16 200 0 t240 4`} stroke="#000" strokeOpacity={0.08} strokeWidth={2} fill="none" /></g>)}<circle cx={128} cy={110} r={46} fill="none" stroke="#5A3A22" strokeOpacity={0.35} strokeWidth={5} /></g> },
      { d: 1.28, node: <g>{glassTopView(72, 372, 38)}<g transform="translate(728 96) rotate(24)"><rect x={-34} y={-62} width={68} height={124} rx={9} fill="#232323" /><rect x={-29} y={-56} width={58} height={110} fill="#3D6F8E" /></g></g> }];
    case "cityMap": return [{ d: 1, node: Map.base(c) }, { d: 1, node: Map.flow(c) }];
    case "boardWall": return [
      { d: 0.45, node: <g><rect x={L} y={-200} width={W} height={760} fill={c.time === "day" ? "#EBD3A8" : "#3E3752"} />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-320 + i * 100} -200 V560`} stroke="#000" strokeOpacity={0.04} strokeWidth={8} />)}</g> },
      { d: 0.8, node: <g>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <g key={i} transform={`translate(${-250 + i * 150} ${320 + (i % 2) * 8})`}><path d="M0 0 H22 L19 40 H3Z" fill="#fff" fillOpacity={0.45} stroke="#9aa" /><path d="M2 12 H20 L18 39 H4Z" fill="#B87333" opacity={0.7} /></g>)}</g> },
      { d: 1.3, node: <g><path d="M-320 16 Q400 74 1120 16" stroke="#3b2a1e" strokeWidth={3} fill="none" />{Array.from({ length: 19 }).map((_, i) => <path key={i} d={`M${-300 + i * 80} ${22 + 28 * Math.sin((i / 18) * Math.PI)} h26 l-13 26Z`} fill={AWN[i % 5]} />)}</g> }];
    case "townHall": return [
      { d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.5, node: Town.build(c) },
      { d: 0.78, node: <g>{palm(50, 360, 1.4, palmC, sway)}{palm(770, 360, 1.5, palmC, -sway)}</g> },
      { d: 1, node: <g><Ground {...c} y={365} /></g> }, ...rain, { d: 1.6, node: <ForeStreet {...c} /> }];
    default: return buildSet(ref as SetRef, f, t);
  }
};

export type AnyProp = Prop | { kind: "auto" | "crate" | "tolet" | "flaskStand"; x: number; floor: number; s?: number; flip?: boolean; from?: number; at?: number; dur?: number; color?: string };
export const AnyPropView: React.FC<{ p: AnyProp; t: number }> = ({ p, t }) => {
  if (p.kind === "bench" || p.kind === "stool" || p.kind === "table") return <PropView p={p as Prop} />;
  const q = p as unknown as { x: number; floor: number; s?: number; flip?: boolean; from?: number; at?: number; dur?: number; color?: string }, s = q.s ?? 1;
  let x = q.x;
  if (q.from !== undefined && q.at !== undefined) { const u = Math.max(0, Math.min(1, (t - q.at) / (q.dur ?? 1.5))); const e = 1 - (1 - u) * (1 - u); x = q.from + (q.x - q.from) * e; }
  if (p.kind === "auto") return <g>{auto(x, q.floor - 133 * s, s, q.color ?? "#F2C14E", q.flip)}</g>;
  if (p.kind === "crate") return <g transform={`translate(${x} ${q.floor}) scale(${s})`}><ellipse cx={30} cy={2} rx={38} ry={6} fill="#000" opacity={0.3} /><rect y={-46} width={60} height={46} rx={3} fill="#2A6FB0" stroke="#17477A" strokeWidth={2} /><path d="M0 -30 H60 M16 -46 V0 M44 -46 V0" stroke="#17477A" strokeWidth={1.8} /></g>;
  if (p.kind === "flaskStand") return <g transform={`translate(${x} ${q.floor}) scale(${s})`}><ellipse cx={0} cy={2} rx={34} ry={6} fill="#000" opacity={0.3} /><path d="M-16 0 L-20 -70 H20 L16 0Z" fill="#7a5a3a" /><rect x={-14} y={-126} width={28} height={56} rx={5} fill="#C1121F" stroke="#7A1F12" strokeWidth={1.5} /><rect x={-10} y={-136} width={20} height={11} rx={2} fill="#E8E2D2" /><rect x={-14} y={-100} width={28} height={6} fill="#F2C14E" /></g>;
  return <g transform={`translate(${x} ${q.floor}) scale(${s})`}><rect x={-3} y={-150} width={6} height={150} fill="#5E3B27" /><rect x={-50} y={-160} width={100} height={60} rx={4} fill="#FFF7E2" stroke="#C1121F" strokeWidth={3} /><text y={-122} textAnchor="middle" fontSize={22} fontWeight={800} fill="#C1121F" fontFamily={FONT}>வாடகைக்கு</text></g>;
};
