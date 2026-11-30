import React from "react";
import { spring, interpolate, Easing } from "remotion";
import { textW } from "../cine/gfx3";

// Motion-graphics elements drawn inside the 800x450 scene. Each element sits centred on (x, y);
// at scale s = 1 an icon is roughly 80 units across. Times are absolute seconds in the voiceover.
export type Kind =
  | "milk" | "litre" | "teaPowder" | "spoon" | "sugar" | "gas" | "drum" | "fire" | "newspaper" | "calc"
  | "shop" | "angryShop" | "bulb" | "bill" | "broom" | "brokenCup" | "puddle" | "glass" | "kettle"
  | "coin" | "note" | "coinPile" | "notePile" | "calendar" | "clock" | "cloud" | "arrowUp" | "arrowDown"
  | "target" | "magnifier" | "plate" | "comment" | "like" | "bell" | "question" | "check" | "cross" | "sparkle"
  | "label" | "tag" | "counter" | "cupMeter" | "coinsGrid" | "shopsRow" | "cupStack" | "path" | "equals" | "minus" | "plus";

export type Step = { at: number; value: number; icon?: Kind; label?: string };
export type Fx = {
  kind: Kind; at: number; until?: number; x: number; y: number; s?: number;
  anim?: "pop" | "drop" | "fly" | "slide" | "none"; to?: [number, number]; dur?: number;
  loop?: "float" | "shake" | "pulse" | "spin";
  text?: string; color?: string; n?: number; total?: number; from?: number; value?: number;
  steps?: Step[]; max?: number; behind?: boolean; rot?: number;
  pill?: boolean; // opt-in: label sits on a navy pill (readable on light walls)
};

const D = "#1a1a1a";
const FONT = "'Noto Sans Tamil', 'Noto Sans', sans-serif";
const FPS = 30;
const inr = (v: number, dp = 0) => v.toLocaleString("en-IN", { minimumFractionDigits: dp, maximumFractionDigits: dp });
const springAt = (t: number, at: number, damping = 11) =>
  t < at ? 0 : spring({ frame: Math.round((t - at) * FPS), fps: FPS, config: { damping, stiffness: 150 } });

export const Txt: React.FC<{ x?: number; y?: number; size: number; color?: string; children: React.ReactNode; anchor?: "middle" | "start" | "end"; stroke?: number }> =
  ({ x = 0, y = 0, size, color = "#fff", children, anchor = "middle", stroke }) => (
    <text x={x} y={y} fontSize={size} fontWeight={800} fill={color} textAnchor={anchor} dominantBaseline="middle"
      fontFamily={FONT} stroke={D} strokeWidth={stroke ?? size * 0.14} paintOrder="stroke" strokeLinejoin="round">{children}</text>
  );

const Coin: React.FC<{ x?: number; y?: number; r?: number; dim?: boolean }> = ({ x = 0, y = 0, r = 14, dim }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={dim ? "#9a9a9a" : "#F2B705"} stroke={dim ? "#6b6b6b" : "#9A6B00"} strokeWidth={r * 0.14} />
    <circle r={r * 0.72} fill="none" stroke={dim ? "#7d7d7d" : "#C99A00"} strokeWidth={r * 0.08} />
    <text y={r * 0.05} fontSize={r * 1.05} fontWeight={800} fill={dim ? "#6b6b6b" : "#8A5A00"} textAnchor="middle" dominantBaseline="middle" fontFamily={FONT}>₹</text>
  </g>
);
const Note: React.FC<{ x?: number; y?: number; w?: number; rot?: number }> = ({ x = 0, y = 0, w = 60, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={-w * 0.25} width={w} height={w * 0.5} rx={3} fill="#9ED9A0" stroke="#3E7D3A" strokeWidth={2} />
    <circle r={w * 0.15} fill="none" stroke="#3E7D3A" strokeWidth={2} />
    <text y={1} fontSize={w * 0.22} fontWeight={800} fill="#2E6B2A" textAnchor="middle" dominantBaseline="middle" fontFamily={FONT}>₹</text>
  </g>
);
export const Glass: React.FC<{ level?: number; w?: number; h?: number; steam?: number }> = ({ level = 0.8, w = 40, h = 56, steam }) => {
  const top = -h / 2, bot = h / 2, inset = w * 0.12;
  const ly = bot - (h - 6) * Math.max(0, Math.min(1, level));
  const xAt = (y: number) => (w / 2) - inset * ((y - top) / h);
  return (
    <g>
      {steam !== undefined && [0, 1, 2].map((i) => { const ph = (steam / 24 + i / 3) % 1; return <path key={i} d={`M${-w * 0.2 + i * w * 0.2} ${top - 4 - ph * 26} q4 -6 0 -12`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.7 * (1 - ph)} strokeLinecap="round" />; })}
      <path d={`M${-xAt(ly) + 1} ${ly} L${xAt(ly) - 1} ${ly} L${w / 2 - inset - 1} ${bot - 1} L${-w / 2 + inset + 1} ${bot - 1}Z`} fill="#B87333" />
      <path d={`M${-xAt(ly) + 1} ${ly} L${xAt(ly) - 1} ${ly}`} stroke="#E8C9A0" strokeWidth={h * 0.06} />
      <path d={`M${-w / 2} ${top} L${w / 2} ${top} L${w / 2 - inset} ${bot} L${-w / 2 + inset} ${bot}Z`} fill="#fff" fillOpacity={0.25} stroke="#8aa" strokeWidth={2.5} />
      <path d={`M${-w / 2 + 5} ${top + 4} L${-w / 2 + inset + 4} ${bot - 4}`} stroke="#fff" strokeWidth={3} opacity={0.6} />
    </g>
  );
};

// Static icon artwork for each kind (centred at 0,0, ~80 units wide)
const Icon: React.FC<{ e: Fx; f: number; t: number }> = ({ e, f, t }) => {
  switch (e.kind) {
    case "milk": return (<g>
      <path d="M-26 -30 L26 -30 L30 34 Q0 42 -30 34Z" fill="#EAF4FF" stroke="#185FA5" strokeWidth={3} />
      <path d="M-26 -30 L-18 -40 L18 -40 L26 -30Z" fill="#B5D4F4" stroke="#185FA5" strokeWidth={3} />
      <rect x={-22} y={-14} width={44} height={22} rx={4} fill="#185FA5" />
      <text y={-2} fontSize={15} fontWeight={800} fill="#fff" textAnchor="middle" dominantBaseline="middle" fontFamily={FONT}>பால்</text>
      <circle cx={0} cy={22} r={5} fill="#85B7EB" /></g>);
    case "litre": return (<g>
      <path d="M-14 -40 H14 V-30 L24 -16 V40 H-24 V-16 L-14 -30Z" fill="#fff" stroke="#888" strokeWidth={3} />
      <rect x={-24} y={0} width={48} height={40} fill="#F1F5FA" /><Txt y={14} size={20} color="#185FA5" stroke={0}>1L</Txt></g>);
    case "teaPowder": return (<g>
      <path d="M-28 -36 H28 L32 38 H-32Z" fill="#2E8B57" stroke={D} strokeWidth={3} />
      <path d="M-28 -36 L-20 -44 H20 L28 -36" fill="#256F45" stroke={D} strokeWidth={3} />
      <circle cx={0} cy={-6} r={16} fill="#F2C14E" /><path d="M-8 -4 Q0 -20 8 -4 Q0 4 -8 -4Z" fill="#2E8B57" />
      <text y={22} fontSize={15} fontWeight={800} fill="#fff" textAnchor="middle" dominantBaseline="middle" fontFamily={FONT}>டீ தூள்</text></g>);
    case "spoon": return (<g transform="rotate(-25)">
      <rect x={-4} y={-6} width={8} height={50} rx={4} fill="#B0B7BF" stroke="#666" strokeWidth={2} />
      <ellipse cx={0} cy={-18} rx={18} ry={14} fill="#C9D1D9" stroke="#666" strokeWidth={2} />
      <ellipse cx={0} cy={-21} rx={13} ry={8} fill="#4A2C1A" /></g>);
    case "sugar": return (<g>
      <path d="M-34 0 H34 Q30 34 0 34 Q-30 34 -34 0Z" fill="#E9F1F7" stroke={D} strokeWidth={3} />
      {[[-18, -8], [0, -12], [18, -8], [-9, -22], [9, -22]].map(([x, y], i) => <rect key={i} x={x - 8} y={y - 8} width={16} height={16} rx={2} fill="#fff" stroke="#bbb" strokeWidth={2} />)}</g>);
    case "gas": return (<g>
      <rect x={-26} y={-30} width={52} height={70} rx={20} fill="#C1121F" stroke={D} strokeWidth={3} />
      <rect x={-12} y={-44} width={24} height={16} rx={3} fill="#666" stroke={D} strokeWidth={3} />
      <rect x={-26} y={-2} width={52} height={14} fill="#A00F1A" /><Txt y={5} size={13} color="#fff" stroke={0}>GAS</Txt></g>);
    case "drum": return (<g>
      {[0, 1, 2].map((i) => { const ph = (f / 22 + i / 3) % 1; return <circle key={i} cx={-14 + i * 14 + Math.sin(ph * 6) * 4} cy={-46 - ph * 34} r={8 + ph * 10} fill="#fff" opacity={0.55 * (1 - ph)} />; })}
      <rect x={-34} y={-40} width={68} height={80} rx={8} fill="#1E5AA8" stroke={D} strokeWidth={3} />
      <path d="M-34 -20 H34 M-34 20 H34" stroke="#0C447C" strokeWidth={5} />
      <ellipse cx={0} cy={-40} rx={34} ry={7} fill="#B87333" stroke={D} strokeWidth={3} /></g>);
    case "fire": { const k = 1 + Math.sin(f * 0.9) * 0.08; return (<g transform={`scale(1 ${k})`}>
      <path d="M0 -40 Q30 -6 22 20 Q14 40 0 40 Q-14 40 -22 20 Q-30 -6 0 -40Z" fill="#F77F00" />
      <path d="M0 -10 Q16 10 10 26 Q4 36 0 36 Q-4 36 -10 26 Q-16 10 0 -10Z" fill="#FFD166" /></g>); }
    case "newspaper": return (<g transform="rotate(-6)">
      <rect x={-40} y={-30} width={80} height={60} rx={3} fill="#F7F3E8" stroke={D} strokeWidth={3} />
      <rect x={-34} y={-24} width={68} height={12} fill={D} /><Txt y={-18} size={10} color="#fff" stroke={0}>NEWS</Txt>
      <rect x={-34} y={-6} width={28} height={26} fill="#B4B2A9" />
      <path d="M0 -4 H34 M0 4 H34 M0 12 H34 M0 20 H26" stroke="#888" strokeWidth={3} /></g>);
    case "calc": return (<g>
      <rect x={-28} y={-38} width={56} height={76} rx={8} fill="#444" stroke={D} strokeWidth={3} />
      <rect x={-20} y={-30} width={40} height={16} rx={2} fill="#C9E4CA" />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-20 + c * 14} y={-8 + r * 14} width={11} height={10} rx={2} fill={c === 2 ? "#F4A261" : "#ddd"} />))}</g>);
    case "shop": case "angryShop": {
      const angry = e.kind === "angryShop";
      return (<g>
        <rect x={-40} y={-20} width={80} height={56} fill={angry ? "#7A1F12" : "#A0522D"} stroke={D} strokeWidth={3} />
        <path d="M-46 -20 H46 L40 -40 H-40Z" fill={angry ? "#C1121F" : "#2E8B57"} stroke={D} strokeWidth={3} />
        <g fill="#fff">{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-40 + i * 20} -20 h10 l-2 10 h-6Z`} />)}</g>
        <rect x={-12} y={6} width={24} height={30} fill="#3E2615" />
        {angry ? (<g>
          <path d="M-30 -44 L-24 -60 L-16 -42Z M30 -44 L24 -60 L16 -42Z" fill="#C1121F" stroke={D} strokeWidth={2} />
          <circle cx={-20} cy={-2} r={8} fill="#fff" /><circle cx={20} cy={-2} r={8} fill="#fff" />
          <circle cx={-18} cy={0} r={4} fill={D} /><circle cx={18} cy={0} r={4} fill={D} />
          <path d="M-30 -14 L-12 -8 M30 -14 L12 -8" stroke={D} strokeWidth={4} strokeLinecap="round" /></g>)
          : <g><rect x={-34} y={-8} width={16} height={14} fill="#BDE3F5" /><rect x={18} y={-8} width={16} height={14} fill="#BDE3F5" /></g>}
      </g>);
    }
    case "bulb": return (<g>
      <circle cy={-10} r={26} fill="#FFE066" stroke={D} strokeWidth={3} />
      <rect x={-12} y={14} width={24} height={18} rx={3} fill="#999" stroke={D} strokeWidth={3} />
      <path d="M-8 -6 L0 6 L8 -6" stroke="#E9A23B" strokeWidth={3} fill="none" /></g>);
    case "bill": return (<g>
      <path d="M-28 -38 H28 V38 L20 32 L12 38 L4 32 L-4 38 L-12 32 L-20 38 L-28 32Z" fill="#fff" stroke={D} strokeWidth={3} />
      <path d="M4 -28 L-8 -4 H2 L-4 14 L10 -10 H0Z" fill="#F2B705" stroke={D} strokeWidth={1.5} />
      <path d="M-18 22 H18" stroke="#999" strokeWidth={3} /></g>);
    case "broom": return (<g transform="rotate(20)">
      <rect x={-3} y={-44} width={6} height={56} fill="#8D5A3B" />
      <path d="M-18 12 H18 L26 44 H-26Z" fill="#E9C46A" stroke={D} strokeWidth={2.5} />
      <path d="M-14 20 L-18 42 M0 20 V42 M14 20 L18 42" stroke="#B5913B" strokeWidth={2} /></g>);
    case "brokenCup": return (<g>
      <g transform="rotate(-12) translate(-10 0)"><path d="M-16 -24 H4 L0 26 H-12Z" fill="#fff" fillOpacity={0.4} stroke="#8aa" strokeWidth={2.5} /><path d="M4 -24 L-4 -4 L2 8 L-2 26" stroke="#8aa" strokeWidth={2} fill="none" /></g>
      <g transform="rotate(18) translate(14 6)"><path d="M-2 -20 H14 L10 24 H2Z" fill="#fff" fillOpacity={0.4} stroke="#8aa" strokeWidth={2.5} /></g>
      <path d="M-30 34 l6 -4 l3 6Z M24 36 l6 -5 l2 6Z M0 40 l5 -4 l4 5Z" fill="#cfe8ef" stroke="#8aa" /></g>);
    case "puddle": return (<g>
      <path d="M-40 10 Q-44 -6 -24 -8 Q-16 -22 4 -14 Q22 -24 34 -8 Q48 0 38 14 Q24 24 0 18 Q-26 26 -40 10Z" fill="#FFFDF5" stroke="#ccc" strokeWidth={2} />
      <ellipse cx={-14} cy={0} rx={8} ry={4} fill="#fff" /></g>);
    case "glass": return <Glass w={40} h={56} level={e.value ?? 0.8} steam={f} />;
    case "kettle": return (<g>
      {[0, 1].map((i) => { const ph = (f / 20 + i / 2) % 1; return <circle key={i} cx={30 + ph * 10} cy={-26 - ph * 30} r={6 + ph * 8} fill="#fff" opacity={0.5 * (1 - ph)} />; })}
      <path d="M-30 30 Q-34 -20 0 -24 Q34 -20 30 30Z" fill="#C9A227" stroke="#7a5c1f" strokeWidth={3} />
      <path d="M28 6 L46 -14" stroke="#C9A227" strokeWidth={8} strokeLinecap="round" />
      <path d="M-16 -24 Q0 -46 16 -24" stroke="#7a5c1f" strokeWidth={4} fill="none" /></g>);
    case "coin": return <Coin r={28} />;
    case "note": return <Note w={80} />;
    case "coinPile": {
      const n = Math.max(1, Math.round(e.n ?? 10)), rows: React.ReactNode[] = [];
      let i = 0;
      for (let r = 0; i < n; r++) {
        const inRow = Math.max(1, 5 - r);
        for (let c = 0; c < inRow && i < n; c++, i++) {
          const k = springAt(t, e.at + i * 0.04, 14);
          rows.push(<g key={i} transform={`translate(0 ${(1 - k) * -80})`} opacity={k}><Coin x={(c - (inRow - 1) / 2) * 22} y={30 - r * 16} r={11} /></g>);
        }
      }
      return <g>{rows}</g>;
    }
    case "notePile": {
      const n = Math.max(1, Math.round(e.n ?? 6));
      return <g>{Array.from({ length: n }).map((_, i) => { const k = springAt(t, e.at + i * 0.05, 14); return <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * -60})`}><Note y={30 - i * 7} w={70} rot={(i % 3 - 1) * 4} /></g>; })}</g>;
    }
    case "calendar": return (<g>
      <rect x={-34} y={-34} width={68} height={70} rx={6} fill="#fff" stroke={D} strokeWidth={3} />
      <rect x={-34} y={-34} width={68} height={18} rx={4} fill="#C1121F" />
      <circle cx={-18} cy={-36} r={3} fill={D} /><circle cx={18} cy={-36} r={3} fill={D} />
      <Txt y={12} size={Math.min(24, 64 / Math.max(1, [...(e.text ?? "30")].length * (/[\u0B80-\u0BFF]/.test(e.text ?? "") ? 0.85 : 0.6)))} color={D} stroke={0}>{e.text ?? "30"}</Txt></g>);
    case "clock": { const a = f * 6; return (<g>
      <circle r={36} fill="#fff" stroke={D} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-2} y={-32} width={4} height={8} fill={D} transform={`rotate(${i * 90})`} />)}
      <path d="M0 0 V-24" stroke={D} strokeWidth={4} strokeLinecap="round" transform={`rotate(${a})`} />
      <path d="M0 0 V-16" stroke="#C1121F" strokeWidth={5} strokeLinecap="round" transform={`rotate(${a / 12})`} />
      <circle r={4} fill={D} />{e.text && <Txt y={52} size={18}>{e.text}</Txt>}</g>); }
    case "cloud": return (<g>
      <g stroke="#85B7EB" strokeWidth={3} strokeLinecap="round">{[0, 1, 2, 3].map((i) => { const ph = ((f + i * 7) % 20) / 20; return <path key={i} d={`M${-24 + i * 16} ${20 + ph * 30} l-3 8`} opacity={1 - ph} />; })}</g>
      <path d="M-40 10 Q-44 -14 -20 -14 Q-14 -36 8 -30 Q30 -40 36 -14 Q50 -8 42 10Z" fill="#8892A0" stroke={D} strokeWidth={3} /></g>);
    case "arrowUp": case "arrowDown": {
      const up = e.kind === "arrowUp", c = e.color ?? (up ? "#E63946" : "#2E8B57");
      return (<g transform={up ? "" : "rotate(180)"}><path d="M0 -42 L32 -6 H14 V40 H-14 V-6 H-32Z" fill={c} stroke={D} strokeWidth={3} strokeLinejoin="round" /></g>);
    }
    case "target": return (<g>
      {[36, 26, 16, 7].map((r, i) => <circle key={r} r={r} fill={i % 2 ? "#fff" : "#E63946"} stroke={D} strokeWidth={2} />)}
      <path d="M40 -40 L4 -4" stroke={D} strokeWidth={4} /><path d="M40 -40 l-2 12 l14 -14Z" fill="#F4A261" stroke={D} strokeWidth={2} /></g>);
    case "magnifier": return (<g>
      <path d="M18 18 L40 40" stroke="#7A4E35" strokeWidth={12} strokeLinecap="round" />
      <circle r={28} fill="#BDE3F5" fillOpacity={0.5} stroke={D} strokeWidth={6} /></g>);
    case "plate": return (<g>
      <ellipse cy={20} rx={46} ry={12} fill="#E9F1F7" stroke={D} strokeWidth={3} />
      <g><circle cx={-18} cy={6} r={14} fill="#C47A2C" stroke={D} strokeWidth={2} /><circle cx={-18} cy={6} r={4} fill="#E9F1F7" /></g>
      <ellipse cx={14} cy={6} rx={20} ry={11} fill="#E9A23B" stroke={D} strokeWidth={2} /><path d="M2 2 q12 -6 24 0" stroke="#C47A2C" strokeWidth={2} fill="none" /></g>);
    case "comment": return (<g>
      <path d="M-40 -28 H40 Q46 -28 46 -22 V16 Q46 22 40 22 H-6 L-22 38 L-20 22 H-40 Q-46 22 -46 16 V-22 Q-46 -28 -40 -28Z" fill="#fff" stroke={D} strokeWidth={3} />
      {[-18, 0, 18].map((x) => <circle key={x} cx={x} cy={-3} r={5} fill="#1E5AA8" />)}</g>);
    case "like": return (<g>
      <rect x={-34} y={-6} width={16} height={40} rx={3} fill="#1E5AA8" stroke={D} strokeWidth={3} />
      <path d="M-16 -4 L-4 -34 Q6 -40 8 -26 L4 -8 H28 Q38 -6 34 6 L28 30 Q26 36 18 36 H-16Z" fill="#378ADD" stroke={D} strokeWidth={3} strokeLinejoin="round" /></g>);
    case "bell": { const r = Math.sin(f * 0.6) * 12; return (<g transform={`rotate(${r} 0 -36)`}>
      <path d="M-28 22 Q-26 -30 0 -32 Q26 -30 28 22Z" fill="#F2B705" stroke={D} strokeWidth={3} />
      <rect x={-34} y={20} width={68} height={8} rx={4} fill="#E9A23B" stroke={D} strokeWidth={3} />
      <circle cy={34} r={7} fill="#E9A23B" stroke={D} strokeWidth={3} /></g>); }
    case "question": return <Txt size={80} color="#FFD166" stroke={8}>?</Txt>;
    case "check": return (<g><circle r={30} fill="#2E8B57" stroke={D} strokeWidth={3} /><path d="M-14 0 L-4 12 L16 -12" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /></g>);
    case "cross": return (<g><circle r={30} fill="#C1121F" stroke={D} strokeWidth={3} /><path d="M-12 -12 L12 12 M12 -12 L-12 12" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g>);
    case "equals": return <Txt size={60} color="#fff">=</Txt>;
    case "minus": return <Txt size={70} color="#FF6B6B">−</Txt>;
    case "plus": return <Txt size={60} color="#C9E4CA">+</Txt>;
    case "sparkle": return (<g fill="#FFD166">{[[0, 0, 1], [30, -20, 0.6], [-28, -14, 0.5]].map(([x, y, k], i) => {
      const s = (k as number) * (0.8 + 0.3 * Math.sin(f * 0.3 + i));
      return <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -20 Q3 -3 20 0 Q3 3 0 20 Q-3 3 -20 0 Q-3 -3 0 -20Z" stroke={D} strokeWidth={1.5} />;
    })}</g>);
    case "label": {
      if (!e.pill) return <Txt size={36} color={e.color ?? "#FFD166"}>{e.text}</Txt>;
      const w = textW(e.text ?? "", 36) + 40;
      return (<g><rect x={-w / 2} y={-29} width={w} height={58} rx={29} fill="#14213D" fillOpacity={0.9} stroke={e.color ?? "#FFD166"} strokeWidth={2.5} />
        <Txt size={36} color={e.color ?? "#FFD166"} stroke={3}>{e.text}</Txt></g>);
    }
    case "tag": {
      const w = Math.max(70, (e.text ?? "").length * 15 + 34);
      return (<g transform="rotate(-6)">
        <path d={`M${-w / 2} -22 H${w / 2 - 14} L${w / 2 + 6} 0 L${w / 2 - 14} 22 H${-w / 2}Z`} fill={e.color ?? "#FFD166"} stroke={D} strokeWidth={3} strokeLinejoin="round" />
        <circle cx={w / 2 - 8} r={4} fill="#fff" stroke={D} strokeWidth={2} />
        <Txt x={-6} y={1} size={24} color={D} stroke={0}>{e.text}</Txt></g>);
    }
    default: return null;
  }
};

// Animated composite elements that manage their own timing
const Composite: React.FC<{ e: Fx; t: number; f: number }> = ({ e, t, f }) => {
  if (e.kind === "counter") {
    const dur = e.dur ?? 1.4, from = e.from ?? 0, to = e.value ?? 0;
    const k = interpolate(t, [e.at, e.at + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
    const v = from + (to - from) * k, dp = Math.abs(to % 1) > 0.001 ? 2 : 0;
    return <Txt size={40} color={e.color ?? (to < 0 ? "#FF6B6B" : "#FFD166")}>{(v < 0 ? "−" : "") + (e.text ?? "₹") + inr(Math.abs(v), dp)}</Txt>;
  }
  if (e.kind === "cupMeter") {
    // Big glass of tea that drains as each cost flies out of it
    const steps = e.steps ?? [], max = e.max ?? 15;
    let prev = steps[0]?.value ?? max, cur = prev, curAt = steps[0]?.at ?? e.at;
    for (const st of steps) if (t >= st.at) { prev = cur; cur = st.value; curAt = st.at; }
    const k = interpolate(t, [curAt, curAt + 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
    const v = prev + (cur - prev) * k, neg = v < 0;
    const active = [...steps].reverse().find((st) => t >= st.at && st.icon);
    const fly = active ? (t - active.at) / 1.6 : 2;
    return (
      <g>
        <Txt y={-112} size={20} color="#fff">{`₹${max} டீ`}</Txt>
        <Txt y={-82} size={42} color={neg ? "#FF6B6B" : v <= 2 ? "#F4A261" : "#9BE89B"}>{(neg ? "−" : "") + "₹" + Math.abs(v).toFixed(2)}</Txt>
        <g transform={neg ? `translate(${Math.sin(f * 1.2) * 2} 0)` : ""}><Glass w={110} h={150} level={Math.max(0, v / max)} steam={v > 0 ? f : undefined} /></g>
        {active && fly < 1 && (
          <g transform={`translate(${95 + fly * 25} ${-10 - fly * 110}) scale(${0.75 - fly * 0.2})`} opacity={fly > 0.75 ? (1 - fly) * 4 : 1}>
            <Icon e={{ ...e, kind: active.icon! }} f={f} t={t} />
            {active.label && <Txt y={64} size={34} color="#FF6B6B">{active.label}</Txt>}
          </g>
        )}
      </g>
    );
  }
  if (e.kind === "coinsGrid") {
    const total = e.total ?? 100, n = e.n ?? 3, cols = 10;
    return (<g>{Array.from({ length: total }).map((_, i) => {
      const r = Math.floor(i / cols), c = i % cols, hi = i < n;
      const k = hi ? springAt(t, e.at + 1.2 + i * 0.25) : 1;
      return <g key={i} transform={`translate(${(c - 4.5) * 17} ${(r - 4.5) * 17}) scale(${hi ? 1 + 0.4 * k : 1})`}><Coin r={7} dim={!hi || k < 0.05} /></g>;
    })}</g>);
  }
  if (e.kind === "shopsRow") {
    const total = e.total ?? 10, n = e.n ?? 2;
    return (<g>{Array.from({ length: total }).map((_, i) => {
      const closing = i >= total - n;
      const k = closing ? interpolate(t, [e.at + 1 + (i - total + n) * 0.4, e.at + 1.8 + (i - total + n) * 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
      return (<g key={i} transform={`translate(${(i - (total - 1) / 2) * 40} 0) scale(0.45)`}>
        <Icon e={{ ...e, kind: "shop" }} f={f} t={t} />
        <rect x={-40} y={-20} width={80} height={56 * k} fill="#6E6E6E" stroke={D} strokeWidth={k > 0 ? 3 : 0} />
        {k > 0.9 && <path d="M-40 -6 H40 M-40 8 H40 M-40 22 H40" stroke="#555" strokeWidth={3} />}
      </g>);
    })}</g>);
  }
  if (e.kind === "cupStack") {
    // Tower of tea glasses (one glass per 50 cups) growing upward, number on top
    const n = e.n ?? 400, count = Math.max(1, Math.round(n / 50));
    const k = interpolate(t, [e.at, e.at + (e.dur ?? 1.6)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
    const shown = Math.ceil(count * k), h = 22;
    return (<g>
      {Array.from({ length: shown }).map((_, i) => <g key={i} transform={`translate(0 ${-i * h})`}><Glass w={22} h={22} level={0.8} /></g>)}
      <Txt y={-shown * h - 16} size={26} color={e.color ?? "#FFD166"}>{e.text ?? inr(Math.round(n * k))}</Txt>
    </g>);
  }
  if (e.kind === "path") {
    // Dotted journey line from (x,y) to `to`, drawn progressively
    const [tx, ty] = e.to ?? [e.x + 100, e.y], dur = e.dur ?? 1.5;
    const k = interpolate(t, [e.at, e.at + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const dx = tx - e.x, dy = ty - e.y;
    return (<g>
      <path d={`M0 0 L${dx * k} ${dy * k}`} stroke="#fff" strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" opacity={0.8} />
      {k < 1 && <circle cx={dx * k} cy={dy * k} r={6} fill="#FFD166" stroke={D} strokeWidth={2} />}
    </g>);
  }
  return null;
};

const COMPOSITE: Kind[] = ["counter", "cupMeter", "coinsGrid", "shopsRow", "cupStack", "path"];

export const FxView: React.FC<{ e: Fx; t: number; frame: number }> = ({ e, t, frame }) => {
  if (t < e.at) return null;
  const out = e.until !== undefined ? interpolate(t, [e.until, e.until + 0.3], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  if (out <= 0) return null;
  const anim = e.anim ?? (e.kind === "path" || e.kind === "cupStack" || e.kind === "coinPile" || e.kind === "notePile" ? "none" : "pop");
  const a = springAt(t, e.at);
  let x = e.x, y = e.y, sc = e.s ?? 1, op = out, rot = e.rot ?? 0;
  if (anim === "pop") sc *= a;
  if (anim === "drop") y -= (1 - a) * 140;
  if (anim === "slide") { x -= (1 - a) * 160; op *= Math.min(1, a * 2); }
  if (anim === "fly") {
    const [tx, ty] = e.to ?? [x, y - 100], dur = e.dur ?? 1.2;
    const k = interpolate(t, [e.at, e.at + dur], [0, 1], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
    x += (tx - x) * k; y += (ty - y) * k - Math.sin(k * Math.PI) * 30;
    if (!e.until) op *= k > 0.8 ? (1 - k) * 5 : 1;
    sc *= 1 - k * 0.3;
  }
  if (e.loop === "float") y += Math.sin(frame * 0.08 + e.x) * 4;
  if (e.loop === "shake") rot += Math.sin(frame * 0.9) * 7;
  if (e.loop === "pulse") sc *= 1 + 0.06 * Math.sin(frame * 0.25);
  if (e.loop === "spin") rot += frame * 3;
  if (op <= 0.001 || sc <= 0.001) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`} opacity={op}>
      {COMPOSITE.includes(e.kind) ? <Composite e={e} t={t} f={frame} /> : <Icon e={e} f={frame} t={t} />}
    </g>
  );
};
