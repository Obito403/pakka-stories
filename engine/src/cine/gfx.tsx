import React from "react";
import { spring, interpolate, Easing } from "remotion";

// Story objects that act out the numbers: coins leaving, boards being repainted, notebooks being written in. Scene coordinates, absolute seconds.
const FONT = "'Noto Sans Tamil', 'Noto Sans', sans-serif";
const D = "#1a1a1a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (t: number, at: number, damping = 12) => (t < at ? 0 : spring({ frame: Math.round((t - at) * 30), fps: 30, config: { damping, stiffness: 150 } }));
const fade = (t: number, until?: number) => (until === undefined ? 1 : interpolate(t, [until - 0.25, until], [1, 0], clamp));
export const coin2d = (r: number, dim = false) => <g><circle cy={r * 0.14} r={r} fill="#8A6414" /><circle r={r} fill={dim ? "#9b9076" : "#F2C14E"} stroke="#9A6F12" strokeWidth={r * 0.1} /><text textAnchor="middle" y={r * 0.42} fontSize={r * 1.2} fontWeight={800} fill={dim ? "#6e6650" : "#9A6F12"}>₹</text></g>;
export const lbl = (x: number, y: number, s: string, size = 26, color = "#fff", anchor: "middle" | "start" | "end" = "middle") => <g><text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={800} fontFamily={FONT} stroke={D} strokeWidth={size * 0.2} strokeLinejoin="round" paintOrder="stroke" fill={color}>{s}</text></g>;

type Base = { at: number; until?: number; x: number; y: number };
export type Gfx =
  | Base & { kind: "coinRow"; total: number; leaves: { at: number; n: number; to: [number, number] }[]; s?: number }
  | Base & { kind: "pourMacro"; }
  | Base & { kind: "priceBoard"; rows: { name: string; from: string; to: string; at: number }[] }
  | Base & { kind: "notebook"; w?: number; h?: number; rot?: number; lines: { at: number; text: string; mark?: "check" | "cross" }[]; tally?: { at: number; n: number; dur: number } ; title?: string }
  | Base & { kind: "noteTower"; steps: { at: number; value: number }[]; max: number; label?: string; h?: number; color?: string }
  | Base & { kind: "stamp"; title: string; mark: string; markAt: number; }
  | Base & { kind: "qr" ; scanAt: number; fail?: boolean } // fail (opt-in): the scan ends on a red "payment failed" cross instead of the green tick
  | Base & { kind: "wallClock"; from: number; to: number; dur: number; glow?: boolean }
  | Base & { kind: "items"; list: { at: number; item: "stove" | "pot" | "strainer" | "flask" | "cup" | "bench" | "board"; dx: number }[] }
  | Base & { kind: "pin"; n: string; color?: string }
  | Base & { kind: "pots"; bigCold: number; smallAt: number };

const Item: React.FC<{ item: string }> = ({ item }) => {
  switch (item) {
    case "stove": return <g><rect x={-46} y={-14} width={92} height={28} rx={5} fill="#333" /><rect x={-46} y={-14} width={92} height={7} fill="#555" /><circle cx={-20} cy={-16} r={13} fill="#222" /><circle cx={22} cy={-16} r={13} fill="#222" /><circle cx={-30} cy={4} r={3} fill="#E63946" /><circle cx={30} cy={4} r={3} fill="#E63946" /></g>;
    case "pot": return <g><path d="M-40 26 L-34 -24 H34 L40 26Z" fill="#AEB7BD" /><path d="M-34 -24 H-14 L-20 26 H-40Z" fill="#fff" opacity={0.3} /><ellipse cy={-24} rx={36} ry={7} fill="#5E666C" /><path d="M-48 -14 H-36 M36 -14 H48" stroke="#7E868C" strokeWidth={6} strokeLinecap="round" /></g>;
    case "strainer": return <g transform="rotate(-20)"><circle r={22} fill="#EDE3CF" stroke="#8a7a55" strokeWidth={4} /><g stroke="#8a7a55" strokeWidth={1}>{[-14, -7, 0, 7, 14].map((v) => <g key={v}><path d={`M${v} -18 V18`} /><path d={`M-18 ${v} H18`} /></g>)}</g><path d="M20 8 L60 26" stroke="#8a7a55" strokeWidth={6} strokeLinecap="round" /></g>;
    case "flask": return <g><rect x={-18} y={-30} width={36} height={62} rx={6} fill="#C1121F" stroke="#7A1F12" strokeWidth={2} /><rect x={-13} y={-42} width={26} height={13} rx={3} fill="#E8E2D2" /><rect x={-18} y={-4} width={36} height={7} fill="#F2C14E" /></g>;
    case "cup": return <g>{[-26, 0, 26].map((v, i) => <g key={v} transform={`translate(${v} 0)`}><path d="M-11 -18 H11 L8.5 18 H-8.5Z" fill="#fff" fillOpacity={0.6} stroke="#9aa" /><path d={`M-9.6 ${-4 + i * 2} H9.6 L8 17 H-8Z`} fill="#B87333" /></g>)}</g>;
    case "bench": return <g><rect x={-54} y={-16} width={108} height={11} rx={3} fill="#8E5F3E" /><path d="M-40 -6 V30 M40 -6 V30" stroke="#5E3B27" strokeWidth={8} /></g>;
    default: return <g><rect x={-46} y={-26} width={92} height={52} rx={5} fill="#FFD166" stroke="#7A1F12" strokeWidth={3} /><path d="M-30 -8 H30 M-24 8 H24" stroke="#7A1F12" strokeWidth={5} strokeLinecap="round" /></g>;
  }
};

export const GfxView: React.FC<{ g: Gfx; t: number; f: number }> = ({ g, t, f }) => {
  if (t < g.at || (g.until !== undefined && t > g.until)) return null;
  const op = fade(t, g.until), T = `translate(${g.x} ${g.y})`;
  if (g.kind === "coinRow") {
    const s = g.s ?? 1, r = 15 * s, gap = 34 * s, cols = 5, coins: React.ReactNode[] = [];
    let idx = 0; const fly: { from: number; at: number; to: [number, number]; n: number }[] = [];
    for (const l of g.leaves) { fly.push({ from: idx, at: l.at, to: l.to, n: l.n }); idx += l.n; }
    for (let i = 0; i < g.total; i++) {
      const col = i % cols, row = Math.floor(i / cols), bx = (col - 2) * gap, by = (row - 1) * gap;
      const k = pop(t, g.at + i * 0.04, 14);
      const lf = fly.find((o) => i >= o.from && i < o.from + o.n);
      let x = bx, y = by, sc = k, o = 1;
      if (lf) { const u = interpolate(t, [lf.at + (i - lf.from) * 0.06, lf.at + (i - lf.from) * 0.06 + 0.75], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }); x = bx + (lf.to[0] - bx) * u; y = by + (lf.to[1] - by) * u - Math.sin(u * Math.PI) * 60; sc = k * (1 - u * 0.5); o = u > 0.9 ? (1 - u) * 10 : 1; }
      coins.push(<g key={i} transform={`translate(${x} ${y}) scale(${sc})`} opacity={o}>{coin2d(r)}</g>);
    }
    return <g transform={T} opacity={op}>{coins}</g>;
  }
  if (g.kind === "pourMacro") {
    const k = interpolate(t, [g.at, g.at + 0.5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }), w = Math.sin(f / 8) * 2;
    const lvl = interpolate(t, [g.at + 0.5, g.at + 3], [0.05, 0.86], clamp);
    return <g transform={T} opacity={op}>
      <g><ellipse cy={108} rx={60} ry={9} fill="#000" opacity={0.3} /><path d="M-48 -38 H48 L38 106 H-38Z" fill="#fff" fillOpacity={0.38} stroke="#BFD4DC" strokeWidth={3} />
        <clipPath id="gl"><path d="M-46 -36 H46 L37 104 H-37Z" /></clipPath><g clipPath="url(#gl)"><rect x={-60} y={104 - 142 * lvl} width={120} height={142 * lvl} fill="#A86A2E" /><ellipse cy={104 - 142 * lvl} rx={46} ry={7} fill="#E9CFA6" /></g></g>
      {k > 0.5 && <path d={`M${58 + w} -150 Q${20 + w} -110 ${2 + w / 2} ${90 - 142 * lvl}`} stroke="#B87333" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.95} />}
      <g transform={`translate(${(1 - k) * 200} ${-(1 - k) * 90}) rotate(-22 150 -200)`}><path d="M60 -160 Q40 -250 150 -258 Q262 -250 244 -160Z" fill="#C9A227" stroke="#7a5c1f" strokeWidth={4} /><path d="M60 -180 Q48 -176 34 -148" stroke="#C9A227" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M100 -256 Q150 -310 205 -256" stroke="#7a5c1f" strokeWidth={8} fill="none" /></g>
    </g>;
  }
  if (g.kind === "priceBoard") {
    const k = pop(t, g.at);
    return <g transform={`${T} scale(${k})`} opacity={op}><rect x={5} y={7} width={330} height={g.rows.length * 74 + 34} rx={10} fill="#000" opacity={0.25} /><rect width={330} height={g.rows.length * 74 + 34} rx={10} fill="#25362C" stroke="#7a4a20" strokeWidth={10} />
      {g.rows.map((r, i) => { const y = 66 + i * 74, u = interpolate(t, [r.at, r.at + 0.45], [0, 1], clamp), v = pop(t, r.at + 0.4, 10); return <g key={i}>
        <text x={26} y={y} fontSize={34} fontWeight={800} fill="#F4F1E8" fontFamily={FONT}>{r.name}</text>
        <text x={204} y={y} fontSize={34} fontWeight={800} fill="#F4F1E8" textAnchor="end" fontFamily={FONT} opacity={1 - 0.45 * u}>{r.from}</text>
        <path d={`M138 ${y - 12} L${138 + 72 * u} ${y - 12}`} stroke="#FF6B6B" strokeWidth={5} strokeLinecap="round" />
        <text x={306} y={y} fontSize={40} fontWeight={800} fill="#FFD166" textAnchor="end" fontFamily={FONT} opacity={v > 0 ? 1 : 0} transform={`translate(${268 * (1 - v)} ${y * (1 - v)}) scale(${v})`}>{r.to}</text></g>; })}</g>;
  }
  if (g.kind === "notebook") {
    const w = g.w ?? 460, h = g.h ?? 340, k = pop(t, g.at, 15), lh = (h - 56 - (g.title ? 34 : 0)) / Math.max(5, g.lines.length), top = 46 + (g.title ? 34 : 0);
    let pen: [number, number] | undefined; const nodes: React.ReactNode[] = [];
    g.lines.forEach((l, i) => { const u = interpolate(t, [l.at, l.at + 0.9], [0, 1], clamp); if (u <= 0) return; const y = top + i * lh, chars = Math.ceil(l.text.length * u); nodes.push(<g key={i}><text x={46} y={y + 8} fontSize={Math.min(29, lh * 0.72)} fontWeight={700} fill="#1E4B8A" fontFamily={FONT}>{[...l.text].slice(0, chars).join("")}</text>{l.mark && u >= 1 && <g transform={`translate(${w - 44} ${y}) scale(${0.6 * pop(t, l.at + 0.95)})`}>{l.mark === "check" ? <g><circle r={26} fill="#2E8B57" /><path d="M-12 0 L-3 10 L14 -11" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g> : <g><circle r={26} fill="#C1121F" /><path d="M-10 -10 L10 10 M10 -10 L-10 10" stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>}</g>}</g>); if (u < 1) pen = [46 + Math.min(w - 110, (l.text.length * u) * 15), y + 4]; });
    let tal: React.ReactNode = null;
    if (g.tally) { const n = Math.floor(interpolate(t, [g.tally.at, g.tally.at + g.tally.dur], [0, g.tally.n], clamp)); tal = <g stroke="#1E4B8A" strokeWidth={4} strokeLinecap="round">{Array.from({ length: n }).map((_, i) => { const b = Math.floor(i / 5), r = Math.floor(b / 7), c = b % 7, five = i % 5 === 4, x0 = 48 + c * 54, y0 = top + 4 + r * 58; return five ? <path key={i} d={`M${x0 - 4} ${y0 + 38} L${x0 + 34} ${y0 + 4}`} stroke="#C1121F" /> : <path key={i} d={`M${x0 + (i % 5) * 9} ${y0} V${y0 + 40}`} />; })}</g>; if (n < g.tally.n && n > 0) { const b = Math.floor(n / 5); pen = [52 + (b % 7) * 54 + (n % 5) * 9, top + 38 + Math.floor(b / 7) * 58]; } }
    return <g transform={`${T} rotate(${g.rot ?? -2}) scale(${k})`} opacity={op}><rect x={8} y={10} width={w} height={h} rx={8} fill="#000" opacity={0.3} /><rect width={w} height={h} rx={8} fill="#FBF6E6" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M26 ${36 + i * ((h - 40) / 9)} H${w - 18}`} stroke="#A9C8E2" strokeWidth={1.4} />)}<path d={`M34 0 V${h}`} stroke="#E8A7A7" strokeWidth={2} />{Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={14} cy={28 + i * ((h - 50) / 6)} r={5} fill="#8A5A3A" />)}
      {g.title && <text x={w / 2 + 12} y={36} textAnchor="middle" fontSize={26} fontWeight={800} fill="#9C2F2F" fontFamily={FONT}>{g.title}</text>}{nodes}{tal}
      {pen && <g transform={`translate(${pen[0]} ${pen[1] + Math.sin(f * 1.3) * 2})`}><path d="M0 0 L12 -14 L84 -92 L98 -78 L26 2 Z" fill="#E9A23B" stroke="#7a5c1f" strokeWidth={1.5} /><path d="M0 0 L12 -14 L26 2Z" fill="#F4E3C4" /><path d="M0 0 L5 -6 L8 2Z" fill="#1E4B8A" /></g>}
    </g>;
  }
  if (g.kind === "noteTower") {
    const H = g.h ?? 200; let prev = 0, cur = 0, curAt = g.at; for (const s of g.steps) if (t >= s.at) { prev = cur; cur = s.value; curAt = s.at; }
    const v = prev + (cur - prev) * interpolate(t, [curAt, curAt + 0.8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }), n = Math.max(1, Math.round((v / g.max) * (H / 11)));
    return <g transform={T} opacity={op}><ellipse cx={0} cy={6} rx={56} ry={9} fill="#000" opacity={0.3} />{Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${Math.sin(i * 2.3) * 3} ${-i * 11})`}><rect x={-44} y={-11} width={88} height={11} fill={i % 2 ? "#A6D8A6" : "#8FCB8F"} stroke="#3E7D3A" strokeWidth={1.3} /><rect x={-8} y={-11} width={16} height={11} fill={i % 3 ? "#E9A23B" : "#D98F2B"} /></g>)}{lbl(0, -n * 11 - 14, "₹" + Math.round(v).toLocaleString("en-IN"), 25, g.color ?? "#FFD166")}{g.label && lbl(0, 36, g.label, 20)}</g>;
  }
  if (g.kind === "stamp") {
    const k = pop(t, g.at, 15), u = interpolate(t, [g.markAt, g.markAt + 0.18], [0, 1], clamp);
    return <g transform={`${T} rotate(-3) scale(${k})`} opacity={op}><rect x={7} y={9} width={300} height={210} rx={6} fill="#000" opacity={0.28} /><rect width={300} height={210} rx={6} fill="#F7F1DF" stroke="#A98A4E" strokeWidth={4} /><text x={150} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill="#7A1F12" fontFamily={FONT}>{g.title}</text>{[0, 1, 2, 3].map((i) => <path key={i} d={`M40 ${86 + i * 24} H${i === 3 ? 170 : 260}`} stroke="#A9A087" strokeWidth={4} strokeLinecap="round" />)}{t >= g.markAt && <g transform={`translate(208 150) rotate(-14) scale(${2.2 - 1.2 * u})`} opacity={u}><circle r={46} fill="none" stroke="#C1121F" strokeWidth={5} /><circle r={38} fill="none" stroke="#C1121F" strokeWidth={2} /><text textAnchor="middle" y={9} fontSize={25} fontWeight={800} fill="#C1121F" fontFamily={FONT}>{g.mark}</text></g>}</g>;
  }
  if (g.kind === "qr") {
    const k = pop(t, g.at), sc = interpolate(t, [g.scanAt, g.scanAt + 0.7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }), ok = pop(t, g.scanAt + 0.8), cells = Array.from({ length: 49 });
    return <g transform={`${T} scale(${k})`} opacity={op}><ellipse cy={126} rx={84} ry={10} fill="#000" opacity={0.3} /><path d="M-66 -110 H66 V116 H-66Z" fill="#1E5AA8" /><rect x={-54} y={-92} width={108} height={108} fill="#fff" />{cells.map((_, i) => { const x = i % 7, y = Math.floor(i / 7), corner = (x < 2 && y < 2) || (x > 4 && y < 2) || (x < 2 && y > 4); return corner || (i * 37 + 11) % 5 > 1 ? <rect key={i} x={-48 + x * 14} y={-86 + y * 14} width={13} height={13} fill={D} /> : null; })}<text y={60} textAnchor="middle" fontSize={32} fontWeight={800} fill="#fff" fontFamily={FONT}>UPI</text>
      <g transform={`translate(${250 - 118 * sc} ${70 - 20 * sc}) rotate(-8)`}><rect x={-38} y={-68} width={76} height={136} rx={10} fill="#222" /><rect x={-32} y={-60} width={64} height={120} fill={ok > 0 ? (g.fail ? "#C0392B" : "#2E8B57") : "#7FDBFF"} />{ok > 0 && !g.fail && <path d={`M-14 0 L-3 12 L16 -14`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" transform={`scale(${ok})`} />}{ok > 0 && g.fail && <path d="M-13 -13 L13 13 M13 -13 L-13 13" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" transform={`scale(${ok})`} />}</g></g>;
  }
  if (g.kind === "wallClock") {
    const k = pop(t, g.at), h = interpolate(t, [g.at + 0.2, g.at + 0.2 + g.dur], [g.from, g.to], clamp), a = (h / 12) * 360, m = (h % 1) * 360;
    return <g transform={`${T} scale(${k})`} opacity={op}><circle cx={4} cy={6} r={74} fill="#000" opacity={0.25} /><circle r={74} fill="#FFF7E2" stroke="#7a4a20" strokeWidth={9} />{Array.from({ length: 12 }).map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -62 V-52" stroke={D} strokeWidth={4} />)}{g.glow && <path d={`M0 0 L0 -60 A60 60 0 0 1 ${60 * Math.sin((a * Math.PI) / 180)} ${-60 * Math.cos((a * Math.PI) / 180)}Z`} fill="#F2C14E" opacity={0.0} />}<path transform={`rotate(${a})`} d="M0 6 V-36" stroke={D} strokeWidth={7} strokeLinecap="round" /><path transform={`rotate(${m})`} d="M0 8 V-54" stroke="#C1121F" strokeWidth={4} strokeLinecap="round" /><circle r={6} fill={D} /></g>;
  }
  if (g.kind === "items") return <g transform={T} opacity={op}>{g.list.map((it, i) => { const k = pop(t, it.at, 10); return k > 0 ? <g key={i} transform={`translate(${it.dx} ${(1 - k) * -60}) scale(${k})`}><ellipse cy={36} rx={48} ry={7} fill="#000" opacity={0.25} /><Item item={it.item} /></g> : null; })}</g>;
  if (g.kind === "pin") { const k = pop(t, g.at, 10), c = g.color ?? "#C1121F"; return <g transform={`${T} scale(${k})`} opacity={op}><ellipse cy={3} rx={18} ry={6} fill="#000" opacity={0.3} /><path d="M0 0 C-44 -46 -32 -92 0 -92 C32 -92 44 -46 0 0Z" fill={c} stroke={D} strokeWidth={3} /><circle cy={-60} r={21} fill="#fff" /><text y={-49} textAnchor="middle" fontSize={32} fontWeight={800} fill={c} fontFamily={FONT}>{g.n}</text></g>; }
  if (g.kind === "pots") {
    const big = interpolate(t, [g.at, g.bigCold], [0, 1], clamp), sm = pop(t, g.smallAt);
    return <g transform={T} opacity={op}><g opacity={1 - sm * 0.2}><path d="M-120 110 L-110 -30 H-10 L0 110Z" fill="#AEB7BD" /><ellipse cx={-60} cy={-30} rx={51} ry={10} fill={big > 0.6 ? "#8C7A66" : "#B87333"} />{big < 0.5 && [0, 1, 2].map((i) => { const ph = (f / 22 + i * 0.33) % 1; return <circle key={i} cx={-82 + i * 22} cy={-44 - ph * 60} r={8 + ph * 9} fill="#fff" opacity={0.4 * (1 - ph) * (1 - big * 2)} />; })}</g>{sm > 0 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${72 + i * 84} ${40}) scale(${sm})`}><path d="M-34 70 L-30 -14 H30 L34 70Z" fill="#C9D0D4" /><ellipse cy={-14} rx={31} ry={7} fill="#B87333" />{[0, 1].map((j) => { const ph = (f / 20 + j * 0.5 + i * 0.2) % 1; return <circle key={j} cx={-10 + j * 20} cy={-24 - ph * 46} r={5 + ph * 7} fill="#fff" opacity={0.45 * (1 - ph)} />; })}</g>)}</g>;
  }
  return null;
};
