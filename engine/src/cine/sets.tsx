import React from "react";

// Layered environments. Each layer has a depth d: 0 = infinitely far, 1 = the plane actors stand on, above 1 = foreground.
// Everything is flat vector art with alpha gradients; no blur or SVG filters, which are slow on a CPU-only machine.
export type Time = "day" | "dusk" | "night";
export type SetRef = { name: "teaStreet" | "home" | "shop" | "office"; time?: Time; rain?: boolean; sign?: string };
export type Layer = { d: number; node: React.ReactNode; front?: number; ink?: boolean }; // front: floor line of a piece of set; actors standing behind it are hidden by it
export type Ctx = { f: number; t: number; time: Time; rain: boolean; sign?: string };

export const L = -320, W = 1440; // layers are drawn wider than the frame so the camera can travel
export const PAL = {
  day: { a: "#7CC6EE", b: "#FDE7BF", far: "#C7B7A6", far2: "#B8A48F", mid: "#E2B98A", mid2: "#CF9F6E", road: "#9A8B7C", walk: "#D8BE9C", win: "#7A98A8", shade: 0 },
  dusk: { a: "#463A78", b: "#F7A06B", far: "#7A5A72", far2: "#6A4B66", mid: "#B47A62", mid2: "#975F52", road: "#6E5A5A", walk: "#A98673", win: "#FFD98A", shade: 0.1 },
  night: { a: "#0F1737", b: "#34356A", far: "#262C52", far2: "#1F2445", mid: "#46476E", mid2: "#3A3A60", road: "#34354F", walk: "#55546F", win: "#FFD98A", shade: 0.25 },
} as const;

const Win: React.FC<{ x: number; y: number; w?: number; h?: number; on: boolean; c: string; off: string }> = ({ x, y, w = 12, h = 16, on, c, off }) => <rect x={x} y={y} width={w} height={h} fill={on ? c : off} />;
const lit = (i: number) => (i * 7 + 3) % 5 > 1;

export const Sky: React.FC<Ctx> = ({ time, f }) => {
  const p = PAL[time];
  return <g>
    <defs><linearGradient id={`sky-${time}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.a} /><stop offset="1" stopColor={p.b} /></linearGradient></defs>
    <rect x={L} y={-200} width={W} height={760} fill={`url(#sky-${time})`} />
    {time === "day" && <g><circle cx={150} cy={70} r={60} fill="#FFF3C4" opacity={0.45} /><circle cx={150} cy={70} r={34} fill="#FFE99A" /></g>}
    {time === "dusk" && <circle cx={560} cy={215} r={64} fill="#FFC27A" opacity={0.9} />}
    {time === "night" && <g><circle cx={640} cy={70} r={24} fill="#F2EBC9" /><circle cx={650} cy={64} r={22} fill={p.a} />{Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 137) % 1300 - 250} cy={(i * 59) % 170 - 40} r={(i % 3) * 0.4 + 0.7} fill="#fff" opacity={0.35 + 0.35 * Math.abs(Math.sin(f / 30 + i))} />)}</g>}
  </g>;
};
export const Clouds: React.FC<Ctx> = ({ f, time }) => {
  const c = time === "day" ? "#fff" : time === "dusk" ? "#F2B8A0" : "#3A4070";
  return <g fill={c} opacity={0.7}>{[[-100, 60, 1], [240, 34, 0.8], [620, 80, 1.15], [960, 40, 0.9]].map(([x, y, s], i) =>
    <g key={i} transform={`translate(${x + ((f * 0.1 * (i + 1)) % 200)} ${y}) scale(${s})`}><ellipse rx={58} ry={15} /><ellipse cx={-24} cy={-11} rx={26} ry={15} /><ellipse cx={22} cy={-15} rx={32} ry={19} /></g>)}</g>;
};
export const Skyline: React.FC<Ctx> = ({ time }) => {
  const p = PAL[time], on = time !== "day";
  return <g>
    {/* gopuram: gives the town a Tamil Nadu silhouette */}
    <g fill={p.far2}><path d="M250 330 L262 150 H338 L350 330Z" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={258 + i * 4} y={150 + i * 28} width={84 - i * 2 * 4 + i * 8} height={4} fill="#000" opacity={0.12} />)}<path d="M268 150 Q300 118 332 150Z" /><circle cx={300} cy={120} r={4} /></g>
    {Array.from({ length: 13 }).map((_, i) => {
      const x = -300 + i * 112, h = 110 + ((i * 53) % 110), w = 88 + ((i * 17) % 22);
      if (x > 215 && x < 350) return null;
      return <g key={i}><rect x={x} y={340 - h} width={w} height={h} fill={i % 2 ? p.far : p.far2} />
        {Array.from({ length: 8 }).map((__, j) => <Win key={j} x={x + 12 + (j % 3) * 26} y={350 - h + Math.floor(j / 3) * 34} on={on && lit(i + j)} c={p.win} off="#000000" />).map((e, j) => <g key={j} opacity={on ? 0.85 : 0.13}>{e}</g>)}
      </g>;
    })}
  </g>;
};
export const ShopRow: React.FC<Ctx> = ({ f, time }) => {
  const p = PAL[time], awn = ["#C1121F", "#2A9D8F", "#E9A23B", "#1E5AA8", "#7B2D8E"], on = time !== "day";
  const auto = ((f * 2.1) % 1900) - 450;
  return <g>
    {Array.from({ length: 8 }).map((_, i) => {
      if (i === 3 || i === 4) return null; // the hero stall stands here
      const x = -320 + i * 175;
      return <g key={i}><rect x={x} y={205} width={165} height={150} fill={i % 2 ? p.mid : p.mid2} />
        <rect x={x + 14} y={262} width={137} height={93} fill="#2C2018" opacity={0.75} />
        {on && <rect x={x + 14} y={262} width={137} height={93} fill="#FFD98A" opacity={0.35} />}
        <path d={`M${x + 4} 262 H${x + 161} L${x + 150} 232 H${x + 15}Z`} fill={awn[i % 5]} />
        {Array.from({ length: 5 }).map((__, j) => <rect key={j} x={x + 26 + j * 25} y={300 + (j % 2) * 8} width={14} height={40} fill={awn[(i + j) % 5]} opacity={0.7} />)}
      </g>;
    })}
    {[-210, 170, 760].map((x) => <g key={x}><rect x={x} y={120} width={6} height={235} fill="#4A4038" /><rect x={x - 26} y={134} width={58} height={5} fill="#4A4038" /></g>)}
    <path d="M-320 142 Q-20 176 173 138 T763 138 T1120 150" stroke="#2c2622" strokeWidth={1.4} fill="none" />
    <g transform={`translate(${auto} 302) scale(0.4)`}><path d="M0 110 V40 Q4 0 50 0 H110 Q150 6 160 60 V110Z" fill="#F2C14E" /><rect x={20} y={20} width={110} height={44} rx={6} fill="#222" opacity={0.75} /><circle cx={34} cy={116} r={17} fill="#222" /><circle cx={130} cy={116} r={17} fill="#222" /></g>
  </g>;
};
export const Ground: React.FC<Ctx & { y?: number }> = ({ time, rain, y = 345 }) => {
  const p = PAL[time];
  return <g>
    <rect x={L} y={y} width={W} height={36} fill={p.walk} />
    <rect x={L} y={y + 34} width={W} height={260} fill={p.road} />
    <rect x={L} y={y + 34} width={W} height={3} fill="#000" opacity={0.15} />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-300 + i * 130} y={y + 96} width={70} height={5} fill="#fff" opacity={0.3} />)}
    {rain && <g fill="#fff" opacity={0.14}>{Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={-200 + i * 150} cy={y + 60 + (i % 3) * 30} rx={50 + (i % 2) * 24} ry={7} />)}</g>}
  </g>;
};
export const Stall: React.FC<Ctx> = ({ f, rain, sign }) => <g transform="translate(-180 -60) scale(1.25)">
  <rect x={330} y={130} width={330} height={210} fill="#6B4226" />
  <rect x={340} y={140} width={310} height={150} fill="#3E2615" />
  <path d="M310 130 L680 130 L660 92 L330 92Z" fill={rain ? "#2B6CB0" : "#2E8B57"} />
  <g fill="#fff">{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${334 + i * 38} 92 h19 l-4 38 h-11Z`} opacity={0.85} />)}</g>
  <rect x={380} y={58} width={230} height={36} rx={6} fill="#FFD166" stroke="#7A1F12" strokeWidth={3} />
  <text x={495} y={83} textAnchor="middle" fontSize={20} fontWeight={800} fill="#7A1F12" fontFamily="'Noto Sans Tamil', sans-serif">{sign ?? "முருகேசன் டீ ஸ்டால்"}</text>
  <rect x={350} y={170} width={290} height={6} fill="#8E5F3E" />
  {[0, 1, 2, 3].map((i) => <g key={i}><rect x={360 + i * 70} y={140} width={40} height={30} rx={6} fill="#cfe8ef" opacity={0.8} /><circle cx={380 + i * 70} cy={156} r={8} fill={["#E9A23B", "#C1121F", "#8D5A3B", "#F2C14E"][i]} /></g>)}
  {[0, 1, 2].map((i) => <path key={i} d={`M${415 + i * 70} 132 V146`} stroke="#222" />)}
  {[0, 1, 2].map((i) => <circle key={i} cx={415 + i * 70} cy={150} r={5} fill="#FFE29A" opacity={0.85 + Math.sin(f / 5 + i) * 0.1} />)}
</g>;
export const StallFront: React.FC<Ctx> = ({ f }) => <g transform="translate(-180 -60) scale(1.25)">
  <rect x={320} y={262} width={350} height={78} fill="#A0522D" />
  <rect x={320} y={262} width={350} height={20} fill="#000" opacity={0.12} />
  <rect x={315} y={254} width={360} height={12} rx={3} fill="#5E3B27" />
  <rect x={560} y={234} width={70} height={20} rx={3} fill="#333" />
  <path d={`M572 234 q4 -${6 + (f % 6)} 8 0 q4 -${8 - (f % 5)} 8 0 q4 -${6 + (f % 4)} 8 0`} fill="#4CC9F0" opacity={0.8} />
  <path d="M565 230 Q565 186 595 184 Q625 186 625 230Z" fill="#C9A227" stroke="#7a5c1f" strokeWidth={2} />
  <path d="M625 205 L645 192" stroke="#C9A227" strokeWidth={6} strokeLinecap="round" />
  <path d="M580 184 Q595 165 610 184" stroke="#7a5c1f" strokeWidth={3} fill="none" />
  {[0, 1, 2].map((i) => { const ph = (f / 20 + i * 0.33) % 1; return <circle key={i} cx={595 + Math.sin(ph * 6 + i) * 6} cy={178 - ph * 50} r={6 + ph * 8} fill="#fff" opacity={0.5 * (1 - ph)} />; })}
  {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${345 + i * 22} 236)`}><path d="M0 0 H12 L10.5 18 H1.5Z" fill="#fff" fillOpacity={0.5} stroke="#9aa" strokeWidth={0.8} /><path d="M1 5 H11 L9.8 17 H2.2Z" fill="#B87333" /></g>)}
  <g transform="translate(470 232)"><rect width={26} height={22} rx={4} fill="#E6F1FB" stroke="#185FA5" strokeWidth={1.5} /><rect x={30} width={26} height={22} rx={4} fill="#E6F1FB" stroke="#185FA5" strokeWidth={1.5} /></g>
</g>;
export const Rain: React.FC<Ctx> = ({ f }) => <g stroke="#DCEBFA" strokeWidth={1.2} opacity={0.55}>{Array.from({ length: 70 }).map((_, i) => {
  const x = ((i * 97) % 1300) - 250 + (f * 2) % 16, y = ((i * 53 + f * 26) % 620) - 130;
  return <path key={i} d={`M${x} ${y} l-6 26`} />;
})}</g>;
// Foreground dressing stays in the corners and along the edges so it can never pass across a face.
export const ForeStreet: React.FC<Ctx> = ({ f, time }) => {
  const c = time === "night" ? "#0B0D1E" : time === "dusk" ? "#2A1A2A" : "#3B2A20";
  const leaf = (x: number, y: number, r: number, i: number) => <path key={i} transform={`translate(${x} ${y}) rotate(${r + Math.sin(f / 22 + i) * 3})`} d="M0 0 Q26 -16 62 0 Q26 14 0 0Z" />;
  return <g fill={c}>
    <path d="M-340 620 V400 Q-60 360 70 396 Q150 420 175 620Z" />
    <path d="M1140 620 V400 Q860 360 730 396 Q650 420 625 620Z" />
    {[0, 1, 2, 3, 4, 5].map((i) => leaf(-20 + i * 28, 388 + (i % 2) * 14, -70 + i * 24, i))}
    {[0, 1, 2, 3, 4, 5].map((i) => leaf(820 - i * 28, 388 + (i % 2) * 14, -110 - i * 24, i + 9))}
  </g>;
};

const Home = {
  outside: (c: Ctx) => { const p = PAL[c.time]; return <g><Sky {...c} /><Clouds {...c} /><g fill={p.far2}>{[-100, 40, 180, 340, 480, 620, 760].map((x, i) => <rect key={x} x={x} y={190 - (i % 3) * 30} width={120} height={300} />)}</g><g fill={c.time === "day" ? "#5E9E5A" : "#1C3A33"}><circle cx={150} cy={250} r={90} /><circle cx={300} cy={280} r={70} /><circle cx={640} cy={260} r={100} /></g></g>; },
  wall: (c: Ctx) => {
    const wall = c.time === "day" ? "#F0D9B0" : c.time === "dusk" ? "#D9A98A" : "#7E6C80";
    const hole = "M120 70 H330 V270 H120Z M520 70 H730 V270 H520Z";
    return <g>
      <path d={`M${L} -200 H1120 V560 H${L}Z ${hole}`} fill={wall} fillRule="evenodd" />
      <rect x={L} y={-200} width={W} height={120} fill="#000" opacity={0.05} />
      <rect x={L} y={335} width={W} height={24} fill="#000" opacity={0.08} />
      {[120, 520].map((x) => <g key={x} fill="none" stroke="#6B4226" strokeWidth={9}><rect x={x} y={70} width={210} height={200} /><path d={`M${x + 105} 70 V270 M${x} 170 H${x + 210}`} strokeWidth={5} /></g>)}
      {[120, 520].map((x) => <g key={x}><path d={`M${x - 14} 58 H${x + 46} Q${x + 34} 170 ${x - 14} 282Z`} fill="#B3122E" /><path d={`M${x + 224} 58 H${x + 164} Q${x + 176} 170 ${x + 224} 282Z`} fill="#B3122E" /></g>)}
      <g transform="translate(405 120)"><rect x={-44} y={-40} width={88} height={108} fill="#7a4a20" /><rect x={-36} y={-32} width={72} height={92} fill="#F2C14E" /><circle cy={2} r={22} fill="#C1121F" opacity={0.75} /><circle cy={2} r={10} fill="#fff" opacity={0.75} /></g>
      <path d="M340 90 H470" stroke="#E9A23B" strokeWidth={0} />
    </g>;
  },
  floor: (c: Ctx) => {
    const fl = c.time === "day" ? "#B98A5E" : c.time === "dusk" ? "#9A6C52" : "#57506A";
    return <g>
      <rect x={L} y={355} width={W} height={260} fill={fl} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-300 + i * 130} 355 L${-500 + i * 170} 600`} stroke="#000" strokeOpacity={0.08} strokeWidth={2} />)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${L} ${370 + i * i * 12} H1120`} stroke="#000" strokeOpacity={0.07} strokeWidth={2} />)}
      {c.time === "day" && [120, 520].map((x) => <path key={x} d={`M${x + 20} 358 H${x + 215} L${x + 330} 560 H${x + 70}Z`} fill="#FFE9B0" opacity={0.3} />)}
      {/* cupboard and fan pole */}
      <g transform="translate(-180 150)"><rect width={170} height={210} fill="#7a4a20" /><path d="M85 0 V210" stroke="#3b2a1e" strokeWidth={3} /><circle cx={74} cy={105} r={4} fill="#F2C14E" /><circle cx={96} cy={105} r={4} fill="#F2C14E" /></g>
      <g transform="translate(800 225)"><rect width={150} height={130} fill="#6B4226" /><rect x={10} y={-70} width={110} height={70} rx={4} fill="#222" /><rect x={16} y={-64} width={98} height={58} fill="#3E6C8E" /></g>
    </g>;
  },
  fan: (c: Ctx) => <g transform="translate(400 -30)"><rect x={-3} y={-110} width={6} height={110} fill="#555" /><g transform={`scale(1 0.22) rotate(${c.f * 22})`} fill="#E8E2D2">{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -8 L118 -18 L124 10 L0 8Z" opacity={0.75} />)}</g><circle r={13} fill="#777" /></g>,
  fore: (c: Ctx) => { const d = c.time === "night" ? "#10111F" : "#3A241A"; return <g fill={d}><path d="M-420 620 V470 Q-160 400 30 450 L110 620Z" /><g transform="translate(780 620)"><path d="M0 0 Q-20 -140 -66 -230 Q0 -160 8 -280 Q50 -170 90 -250 Q80 -130 90 0Z" /></g></g>; },
};

const Shop = {
  back: (c: Ctx) => {
    const w = c.time === "night" ? "#6E5F4E" : "#E6C690";
    const col = ["#C1121F", "#2A9D8F", "#E9A23B", "#1E5AA8", "#F4A261", "#7B2D8E", "#90BE6D"];
    return <g><rect x={L} y={-200} width={W} height={760} fill={w} />
      {[20, 118, 216, 314].map((y, r) => <g key={y}><rect x={-300} y={y + 74} width={1400} height={8} fill="#6B4226" />
        {Array.from({ length: 34 }).map((_, i) => { const h = 34 + ((i * 13 + r * 7) % 34), wd = 24 + ((i * 7) % 12); return <rect key={i} x={-292 + i * 41} y={y + 74 - h} width={wd} height={h} rx={i % 3 ? 2 : 8} fill={col[(i + r * 2) % 7]} />; })}</g>)}
      <rect x={L} y={-200} width={W} height={760} fill={w} opacity={0.42} />
    </g>;
  },
  floor: (c: Ctx) => <rect x={L} y={395} width={W} height={200} fill={c.time === "night" ? "#4A4038" : "#A98A63"} />,
  counter: () => <g><rect x={-60} y={300} width={930} height={150} fill="#8E5F3E" /><rect x={-74} y={288} width={960} height={16} rx={3} fill="#5E3B27" /><rect x={-60} y={304} width={930} height={18} fill="#000" opacity={0.14} />
    <g transform="translate(640 244)"><rect width={96} height={44} rx={5} fill="#333" /><rect x={8} y={6} width={80} height={18} fill="#9BE1A0" /></g>
    <g fill="#E6F1FB" stroke="#185FA5"><rect x={70} y={252} width={38} height={36} rx={5} /><rect x={116} y={258} width={32} height={30} rx={5} /></g></g>,
  fore: (c: Ctx) => <g>{Array.from({ length: 13 }).map((_, i) => { const x = -300 + i * 112, sw = Math.sin(c.f / 25 + i) * 3, col = ["#E76F51", "#2A9D8F", "#E9C46A", "#577590"][i % 4]; return <g key={i} transform={`rotate(${sw} ${x} -130)`}><path d={`M${x} -130 V-46`} stroke="#222" strokeWidth={2} /><rect x={x - 22} y={-40} width={44} height={66} rx={5} fill={col} /><rect x={x - 22} y={-24} width={44} height={14} fill="#fff" opacity={0.65} /></g>; })}</g>,
};

const Office = {
  far: (c: Ctx) => { const w = c.time === "night" ? "#3F4A63" : "#DCE7EC"; return <g><rect x={L} y={-200} width={W} height={760} fill={w} />
    {Array.from({ length: 9 }).map((_, i) => <g key={i}><rect x={-280 + i * 170} y={70} width={120} height={150} fill={c.time === "night" ? "#FFD98A" : "#B9D8E8"} opacity={0.7} /><path d={`M${-220 + i * 170} 70 V220`} stroke="#8aa" /></g>)}</g>; },
  desks: (c: Ctx) => <g>
    {Array.from({ length: 7 }).map((_, i) => { const x = -230 + i * 210; return <g key={i}><circle cx={x + 40} cy={222 + Math.sin(c.f / 40 + i) * 1.5} r={17} fill="#7A5A44" /><path d={`M${x + 14} 300 Q${x + 40} 228 ${x + 66} 300Z`} fill={["#1E5AA8", "#2A9D8F", "#7B2D8E"][i % 3]} /><rect x={x} y={286} width={160} height={70} fill="#8DA2AE" /><rect x={x + 96} y={238} width={50} height={46} rx={3} fill="#222" /><rect x={x + 100} y={242} width={42} height={36} fill="#7FDBFF" opacity={0.75} /></g>; })}
    <rect x={L} y={140} width={W} height={3} fill="#fff" opacity={0.5} />
  </g>,
  glass: () => <g><rect x={L} y={120} width={W} height={245} fill="#BFDDEA" opacity={0.26} />{Array.from({ length: 10 }).map((_, i) => <g key={i}><rect x={-300 + i * 160} y={120} width={6} height={245} fill="#6d7f88" /><path d={`M${-270 + i * 160} 360 L${-190 + i * 160} 130`} stroke="#fff" strokeOpacity={0.3} strokeWidth={10} /></g>)}<rect x={L} y={114} width={W} height={8} fill="#6d7f88" /></g>,
  floor: (c: Ctx) => <g><rect x={L} y={365} width={W} height={230} fill={c.time === "night" ? "#3A404F" : "#BFC6C9"} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-300 + i * 120} 365 L${-500 + i * 165} 600`} stroke="#000" strokeOpacity={0.06} strokeWidth={2} />)}</g>,
  desk: () => <g><rect x={190} y={330} width={440} height={120} fill="#5A4636" /><rect x={176} y={318} width={468} height={14} rx={3} fill="#3B2A1E" /><rect x={230} y={286} width={70} height={32} rx={2} fill="#F7F1DF" stroke="#aaa" /><path d="M240 296 H290 M240 304 H286" stroke="#9aa" /></g>,
  fore: () => <g fill="#26342E"><path d="M-60 620 Q-90 470 -130 420 Q-60 440 -50 380 Q-10 440 30 400 Q10 500 40 620Z" /><path d="M780 620 Q760 480 720 430 Q790 450 810 380 Q840 450 880 410 L900 620Z" /></g>,
};

export const buildSet = (ref: SetRef, f: number, t: number): Layer[] => {
  const c: Ctx = { f, t, time: ref.time ?? "day", rain: !!ref.rain, sign: ref.sign };
  switch (ref.name) {
    case "home": return [
      { d: 0.3, node: Home.outside(c) }, { d: 0.9, node: Home.wall(c) }, { d: 1, node: Home.floor(c) },
      { d: 1.25, node: Home.fan(c) }, { d: 1.6, node: Home.fore(c) }];
    case "shop": return [
      { d: 0.82, node: Shop.back(c) }, { d: 1, node: Shop.floor(c) }, { d: 1, front: 440, node: Shop.counter() }, { d: 1.55, node: Shop.fore(c) }];
    case "office": return [
      { d: 0.45, node: Office.far(c) }, { d: 0.68, node: Office.desks(c) }, { d: 0.86, node: Office.glass() }, { d: 1, node: Office.floor(c) },
      { d: 1, front: 440, node: Office.desk() }, { d: 1.55, node: Office.fore() }];
    default: return [
      { d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.32, node: <Skyline {...c} /> }, { d: 0.62, node: <ShopRow {...c} /> },
      { d: 1, node: <g><Ground {...c} y={365} /><Stall {...c} /></g> }, { d: 1, front: 372, node: <StallFront {...c} /> },
      ...(c.rain ? [{ d: 1.2, node: <Rain {...c} /> }] : []), { d: 1.6, node: <ForeStreet {...c} /> }];
  }
};

export type PropKind = "bench" | "stool" | "table";
export type Prop = { kind: PropKind; x: number; floor: number; w?: number };
export const PropView: React.FC<{ p: Prop }> = ({ p }) => {
  const w = p.w ?? 150;
  if (p.kind === "bench") return <g transform={`translate(${p.x} ${p.floor})`}><ellipse cx={w / 2} cy={2} rx={w / 2 + 8} ry={7} fill="#000" opacity={0.3} /><rect x={10} y={-60} width={9} height={60} fill="#5E3B27" /><rect x={w - 19} y={-60} width={9} height={60} fill="#5E3B27" /><rect y={-70} width={w} height={13} rx={3} fill="#8E5F3E" /></g>;
  if (p.kind === "stool") return <g transform={`translate(${p.x} ${p.floor})`}><ellipse cx={40} cy={2} rx={46} ry={7} fill="#000" opacity={0.3} /><path d="M18 0 L26 -60 M62 0 L54 -60" stroke="#5E3B27" strokeWidth={7} strokeLinecap="round" /><rect x={12} y={-70} width={56} height={12} rx={4} fill="#A0522D" /></g>;
  return <g transform={`translate(${p.x} ${p.floor})`}><ellipse cx={w / 2} cy={2} rx={w / 2 + 8} ry={7} fill="#000" opacity={0.3} /><rect x={12} y={-110} width={10} height={110} fill="#5E3B27" /><rect x={w - 22} y={-110} width={10} height={110} fill="#5E3B27" /><rect y={-122} width={w} height={14} rx={3} fill="#8E5F3E" /></g>;
};
