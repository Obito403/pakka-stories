import React from "react";
import { spring, interpolate, Easing } from "remotion";
import { coin2d, lbl } from "./gfx";

// Second set of story objects (from the idli maavu video): chat orders, profit split bar, bills, packet stacks, a week strip,
// swelling packets, a trust balance and a leaking pot. Scene coordinates, absolute seconds. Text sized to stay readable on phones.
const FONT = "'Noto Sans Tamil', 'Noto Sans', sans-serif";
const D = "#1a1a1a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (t: number, at: number, damping = 12) => (t < at ? 0 : spring({ frame: Math.round((t - at) * 30), fps: 30, config: { damping, stiffness: 150 } }));
const fade = (t: number, until?: number) => (until === undefined ? 1 : interpolate(t, [until - 0.25, until], [1, 0], clamp));
const packet = (w: number, puff = 0) => <g><path d={`M${-w / 2} ${-w * 0.65} H${w / 2} Q${w / 2 + puff * w * 0.35} 0 ${w / 2} ${w * 0.65} H${-w / 2} Q${-w / 2 - puff * w * 0.35} 0 ${-w / 2} ${-w * 0.65}Z`} fill="#F7F7F2" stroke="#b9b9b0" strokeWidth={1.5} /><rect x={-w / 2} y={-w * 0.68} width={w} height={w * 0.16} fill="#1E9E6A" /><rect x={-w * 0.32} y={-w * 0.1} width={w * 0.64} height={w * 0.4} rx={2} fill="#EFE7D6" /></g>;

type Base = { at: number; until?: number; x: number; y: number };
export type Gfx2 =
  | Base & { kind: "chat"; title: string; msgs: { at: number; text: string; me?: boolean; pay?: boolean }[]; s?: number }
  | Base & { kind: "splitBar"; w?: number; states: { at: number; segs: { v: number; label: string; color: string }[] }[]; total: string }
  | Base & { kind: "ledger"; w?: number; title?: string; rows: { at: number; label: string; amount: string; color?: string }[]; total?: { at: number; label: string; amount: string; color?: string } }
  | Base & { kind: "packStack"; n: number; per?: number; dur?: number; label?: string }
  | Base & { kind: "week"; days: string[]; on: number[]; onAt: number }
  | Base & { kind: "swell"; n: number; dur: number; stinkAt?: number }
  | Base & { kind: "balance"; left: string; right: string; tiltAt: number }
  | Base & { kind: "leak"; dur?: number }
  | Base & { kind: "houseGrid"; n: number; cols?: number; litAt: number };
export const GFX2 = ["chat", "splitBar", "ledger", "packStack", "week", "swell", "balance", "leak", "houseGrid"];

// Size of each object in scene units, used by the framing solver and the layout check
export const gfx2Box = (g: Gfx2): [number, number, number, number] | undefined => {
  switch (g.kind) {
    case "chat": { const s = g.s ?? 1; return [g.x, g.y, g.x + 300 * s, g.y + 420 * s]; }
    case "splitBar": return [g.x - 10, g.y - 70, g.x + (g.w ?? 520) + 10, g.y + 96];
    case "ledger": return [g.x, g.y, g.x + (g.w ?? 360), g.y + 96 + g.rows.length * 44 + (g.total ? 56 : 0)];
    case "packStack": { const cols = 10, rows = Math.ceil(g.n / (g.per ?? 1) / cols); return [g.x - 5 * 26, g.y - rows * 30 - 46, g.x + 5 * 26, g.y + 20]; }
    case "week": return [g.x, g.y, g.x + g.days.length * 62, g.y + 66];
    case "swell": return [g.x - 40, g.y - 70, g.x + g.n * 72, g.y + 50];
    case "balance": return [g.x - 190, g.y - 150, g.x + 190, g.y + 70];
    case "leak": return [g.x - 90, g.y - 120, g.x + 90, g.y + 90];
    case "houseGrid": { const cols = g.cols ?? 5, rows = Math.ceil(g.n / cols); return [g.x - 34, g.y - 40, g.x + cols * 70 - 34, g.y + rows * 58]; }
  }
};

export const GfxView2: React.FC<{ g: Gfx2; t: number; f: number }> = ({ g, t, f }) => {
  if (!GFX2.includes(g.kind) || t < g.at || (g.until !== undefined && t > g.until)) return null;
  const op = fade(t, g.until), T = `translate(${g.x} ${g.y})`;
  if (g.kind === "chat") {
    const s = g.s ?? 1, k = pop(t, g.at, 15), shown = g.msgs.filter((m) => t >= m.at), H = 420;
    let y = H - 26; const nodes: React.ReactNode[] = [];
    [...shown].reverse().forEach((m, i) => {
      const w = Math.min(268, 40 + [...m.text].length * 13.5), h = 46, x = m.me ? 284 - w : 16, p = pop(t, m.at, 13); y -= h + 10;
      if (y < 70) return;
      nodes.push(<g key={i} transform={`translate(${x} ${y + (1 - p) * 30})`} opacity={p}><rect width={w} height={h} rx={12} fill={m.pay ? "#D8F3DC" : m.me ? "#DCF8C6" : "#fff"} stroke="#c9d3c9" />{m.pay && <circle cx={22} cy={23} r={11} fill="#2E8B57" />}<text x={m.pay ? 40 : 14} y={31} fontSize={21} fontWeight={600} fill="#1a1a1a" fontFamily={FONT}>{m.text}</text></g>);
    });
    return <g transform={`${T} scale(${s * k})`} opacity={op}><rect x={-10} y={-10} width={320} height={H + 20} rx={30} fill="#1d1d1d" /><rect width={300} height={H} rx={22} fill="#ECE5DD" /><path d="M0 22 Q0 0 22 0 H278 Q300 0 300 22 V62 H0Z" fill="#128C4A" /><circle cx={34} cy={33} r={17} fill="#F2C14E" /><text x={60} y={42} fontSize={24} fontWeight={800} fill="#fff" fontFamily={FONT}>{g.title}</text>{nodes}</g>;
  }
  if (g.kind === "splitBar") {
    const W = g.w ?? 520, H = 64; let i = 0; while (i < g.states.length - 1 && t >= g.states[i + 1].at) i++;
    const cur = g.states[i], prev = g.states[Math.max(0, i - 1)], k = i === 0 ? interpolate(t, [cur.at, cur.at + 0.8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : interpolate(t, [cur.at, cur.at + 0.8], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const tot = cur.segs.reduce((a, b) => a + b.v, 0) || 1; let x = 0;
    const segs = cur.segs.map((sg, j) => { const was = prev.segs.find((p) => p.label === sg.label)?.v ?? (i === 0 ? 0 : 0); const v = i === 0 ? sg.v * k : was + (sg.v - was) * k; const w = (v / tot) * W; const node = <g key={j}><rect x={x} width={Math.max(0, w)} height={H} fill={sg.color} />{w > 60 && <g>{lbl(x + w / 2, H / 2 + 11, sg.label, 28, "#fff")}</g>}</g>; x += w; return node; });
    return <g transform={T} opacity={op}><rect x={-6} y={-6} width={W + 12} height={H + 12} rx={12} fill="#1a1a1a" opacity={0.85} />{segs}{lbl(W / 2, -24, g.total, 34, "#FFD166")}</g>;
  }
  if (g.kind === "ledger") {
    const w = g.w ?? 360, k = pop(t, g.at, 15), rows = g.rows.filter((r) => t >= r.at), h = 96 + g.rows.length * 44 + (g.total ? 56 : 0);
    return <g transform={`${T} rotate(-1.5) scale(${k})`} opacity={op}><rect x={8} y={10} width={w} height={h} rx={6} fill="#000" opacity={0.25} /><path d={`M0 0 H${w} V${h - 8} ${Array.from({ length: 12 }).map((_, i) => `L${w - (i + 0.5) * (w / 12)} ${h - (i % 2 ? 8 : 0)}`).join(" ")} L0 ${h - 8}Z`} fill="#FFFDF5" />
      {g.title && <text x={w / 2} y={44} textAnchor="middle" fontSize={28} fontWeight={800} fill="#9C2F2F" fontFamily={FONT}>{g.title}</text>}<path d={`M20 62 H${w - 20}`} stroke="#ccc" strokeDasharray="5 5" />
      {rows.map((r, i) => { const p = pop(t, r.at); return <g key={i} transform={`translate(${(1 - p) * 40} ${96 + i * 44})`} opacity={p}><text x={22} y={0} fontSize={27} fontWeight={700} fill="#333" fontFamily={FONT}>{r.label}</text><text x={w - 22} y={0} textAnchor="end" fontSize={28} fontWeight={800} fill={r.color ?? "#C1121F"} fontFamily={FONT}>{r.amount}</text></g>; })}
      {g.total && t >= g.total.at && <g transform={`translate(0 ${96 + g.rows.length * 44 + 14})`}><path d={`M20 -26 H${w - 20}`} stroke="#333" strokeWidth={2} /><g transform={`scale(${pop(t, g.total.at)})`}><text x={22} y={10} fontSize={30} fontWeight={800} fill="#1a1a1a" fontFamily={FONT}>{g.total.label}</text><text x={w - 22} y={10} textAnchor="end" fontSize={32} fontWeight={800} fill={g.total.color ?? "#2E8B57"} fontFamily={FONT}>{g.total.amount}</text></g></g>}</g>;
  }
  if (g.kind === "packStack") {
    const per = g.per ?? 1, count = Math.ceil(g.n / per), k = interpolate(t, [g.at, g.at + (g.dur ?? 1.5)], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }), shown = Math.ceil(count * k), cols = 10;
    return <g transform={T} opacity={op}>{Array.from({ length: shown }).map((_, i) => <g key={i} transform={`translate(${((i % cols) - 4.5) * 26} ${-Math.floor(i / cols) * 30})`}>{packet(20)}</g>)}{g.label && lbl(0, -Math.ceil(count / cols) * 30 - 18, g.label, 30, "#FFD166")}</g>;
  }
  if (g.kind === "week") return <g transform={T} opacity={op}>{g.days.map((d, i) => { const on = g.on.includes(i), p = on ? pop(t, g.onAt + g.on.indexOf(i) * 0.4) : 0, k = pop(t, g.at + i * 0.06); return <g key={i} transform={`translate(${i * 62 + 28} 33) scale(${k * (1 + p * 0.18)})`}><rect x={-27} y={-30} width={54} height={60} rx={10} fill={on && p > 0 ? "#2E8B57" : "#FFFDF5"} stroke={D} strokeWidth={2.5} /><text y={10} textAnchor="middle" fontSize={26} fontWeight={800} fill={on && p > 0 ? "#fff" : "#333"} fontFamily={FONT}>{d}</text></g>; })}</g>;
  if (g.kind === "swell") { const k = interpolate(t, [g.at, g.at + g.dur], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) }), stink = g.stinkAt !== undefined && t >= g.stinkAt; return <g transform={T} opacity={op}>{Array.from({ length: g.n }).map((_, i) => <g key={i} transform={`translate(${i * 72} ${Math.sin(f / 4 + i) * k * 2}) scale(${1 + k * 0.25} ${1 + k * 0.35})`}>{packet(44, k)}{stink && [0, 1].map((j) => { const ph = ((f + i * 7 + j * 15) % 30) / 30; return <path key={j} d={`M${-8 + j * 16} ${-40 - ph * 30} q6 -6 0 -12 q-6 -6 0 -12`} stroke="#7FA25A" strokeWidth={3} fill="none" opacity={1 - ph} />; })}</g>)}</g>; }
  if (g.kind === "balance") {
    const a = interpolate(t, [g.tiltAt, g.tiltAt + 1], [0, 14], { ...clamp, easing: Easing.out(Easing.back(1.6)) }), k = pop(t, g.at), rad = (a * Math.PI) / 180, lx = -150 * Math.cos(rad), ly = -150 * Math.sin(rad);
    const pan = (x: number, y: number, label: string, c: string) => <g transform={`translate(${x} ${y})`}><path d="M-60 0 L-36 -60 M60 0 L36 -60 M0 -60 V-60" stroke="#7a5c1f" strokeWidth={2} /><path d="M-66 0 Q0 34 66 0Z" fill="#C9A227" stroke="#7a5c1f" strokeWidth={2} />{lbl(0, -10, label, 28, c)}</g>;
    return <g transform={`${T} scale(${k})`} opacity={op}><path d="M-40 60 H40 L14 -100 H-14Z" fill="#8E5F3E" /><g transform={`rotate(${a})`}><rect x={-160} y={-112} width={320} height={10} rx={5} fill="#7a5c1f" /></g><circle cy={-107} r={10} fill="#C9A227" />{pan(lx, -107 + ly + 60, g.left, "#FFD166")}{pan(-lx, -107 - ly + 60, g.right, "#9BE89B")}</g>;
  }
  if (g.kind === "leak") {
    const dur = g.dur ?? 3, n = Math.floor(interpolate(t, [g.at + 0.4, g.at + dur], [0, 9], clamp));
    return <g transform={T} opacity={op}><path d="M-70 -110 L-56 20 H56 L70 -110Z" fill="#B9C3C9" /><path d="M-70 -110 L-56 20 H-30 L-40 -110Z" fill="#fff" opacity={0.3} /><ellipse cy={-110} rx={70} ry={13} fill="#EFEADF" stroke="#8a949a" strokeWidth={3} /><circle cx={30} cy={4} r={5} fill="#333" />
      {Array.from({ length: 3 }).map((_, i) => { const ph = ((t - g.at) * 1.6 + i / 3) % 1; return t > g.at + 0.3 ? <g key={i} transform={`translate(${30 + ph * 8} ${10 + ph * 70}) scale(0.7)`} opacity={1 - ph * 0.5}>{coin2d(10)}</g> : null; })}
      <ellipse cx={50} cy={86} rx={20 + n * 5} ry={5 + n} fill="#E9E4D4" opacity={0.85} />{Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${30 + (i % 5) * 12} ${84 - Math.floor(i / 5) * 4})`}>{coin2d(7, true)}</g>)}</g>;
  }
  if (g.kind === "houseGrid") { const cols = g.cols ?? 5; return <g transform={T} opacity={op}>{Array.from({ length: g.n }).map((_, i) => { const k = pop(t, g.at + i * 0.07), lit = pop(t, g.litAt + i * 0.06); return <g key={i} transform={`translate(${(i % cols) * 70} ${Math.floor(i / cols) * 58}) scale(${k})`}><path d="M-24 18 V-6 L0 -26 L24 -6 V18Z" fill={lit > 0.5 ? "#9BE89B" : "#F4F1E8"} stroke={D} strokeWidth={2.5} /><rect x={-7} y={2} width={14} height={16} fill="#7E5233" />{lit > 0 && <circle cx={20} cy={-20} r={9 * lit} fill="#2E8B57" stroke="#fff" strokeWidth={2} />}</g>; })}</g>; }
  return null;
};
