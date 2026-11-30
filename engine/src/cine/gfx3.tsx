import React from "react";
import { spring, interpolate } from "remotion";

// Third set of story objects (from the health video), in the Pakka Stories brand palette: comparison bars, a life-span bar,
// a donut, counting numbers, icon chips, numbered section cards, a weekly ring, a checklist, a concept curve, a thali plate,
// a two-sided verdict card and an age timeline. Scene coordinates, absolute seconds. Text is sized for phones (>= 22 units).
const FONT = "'Noto Sans Tamil', 'Noto Sans', sans-serif";
export const NAVY = "#101827", GOLD = "#D6AE62", IVORY = "#F5F0E6", NAVY2 = "#1C2A44", RED = "#E05A47", GREEN = "#4CAF7A";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (t: number, at: number, damping = 13) => (t < at ? 0 : spring({ frame: Math.round((t - at) * 30), fps: 30, config: { damping, stiffness: 140 } }));
const fade = (t: number, until?: number) => (until === undefined ? 1 : interpolate(t, [until - 0.3, until], [1, 0], clamp));
const ease = (t: number, a: number, d: number) => { const k = Math.max(0, Math.min(1, (t - a) / d)); return k * k * (3 - 2 * k); };
// Estimated rendered width: Tamil glyphs run about 1.4x wider than Latin at the same size
// Measured widths (tools/text-widths.py, font size 100) registered by each video; the estimate below is only a fallback
export const TEXTW: Record<string, number> = {};
export const registerTextW = (t: Record<string, number>) => { Object.assign(TEXTW, t); };
export const textW = (s: string, size: number) => (TEXTW[s] !== undefined ? (TEXTW[s] * size) / 100 : estW(s, size) * 1.1);
const estW = (s: string, size: number) => [...s].reduce((w, ch) => w + (/[\u0B80-\u0BFF]/.test(ch) ? (/[\u0BBE-\u0BCD\u0BD7]/.test(ch) ? 0.42 : 0.92) : /[A-Z]/.test(ch) ? 0.72 : /[0-9]/.test(ch) ? 0.6 : ch === " " ? 0.3 : 0.6), 0) * size;
const fit = (s: string, size: number, maxW?: number) => (maxW ? Math.min(size, size * maxW / Math.max(1, textW(s, size))) : size);
const txt = (x: number, y: number, s: string, size = 26, color = IVORY, anchor: "middle" | "start" | "end" = "middle", weight = 800, maxW?: number) =>
  <text x={x} y={y} textAnchor={anchor} fontSize={fit(s, size, maxW)} fontWeight={weight} fontFamily={FONT} fill={color}>{s}</text>;
const panel = (w: number, h: number, k = 1) => <g><rect x={4} y={6} width={w} height={h} rx={14} fill="#000" opacity={0.28 * k} className="noink" /><rect width={w} height={h} rx={14} fill={NAVY} stroke={GOLD} strokeWidth={2} /></g>;

// Simple 40x40 icons centred on 0,0
export type Icon = "dna" | "rupee" | "hospital" | "work" | "food" | "city" | "run" | "smoke" | "drink" | "sleep" | "sugar" | "heart" | "knee" | "eye" | "family" | "chair" | "street"
  | "pill" | "sun" | "water" | "protein" | "fiber" | "vitamin" | "grain" | "grip" | "walk" | "fall" | "weight" | "tasks" | "tv" | "phone" | "bike" | "stairs" | "doctor" | "dumbbell" | "band" | "balance" | "clock" | "in" | "jp" | "kr" | "test" | "shell" | "bowl" | "powder" | "fire" | "carbon" | "truck" | "filter" | "gold"
  | "bus" | "auto" | "cart" | "veg" | "car" | "atm" | "cash" | "qr" | "wifi" | "delivery" | "shop" | "backbone"; // UPI video (opt-in additions)
export const icon = (n: Icon, c = GOLD): React.ReactNode => {
  const S = { stroke: c, strokeWidth: 3.2, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (n) {
    case "dna": return <g {...S}><path d="M-10 -18 Q10 -9 -10 0 Q10 9 -10 18 M10 -18 Q-10 -9 10 0 Q-10 9 10 18" /><path d="M-6 -13 H6 M-6 13 H6 M-4 -4 H4 M-4 5 H4" strokeWidth={2} /></g>;
    case "rupee": return <g {...S}><path d="M-10 -16 H12 M-10 -7 H12 M-10 -16 Q8 -16 8 -7 Q8 2 -8 2 L8 18" /></g>;
    case "hospital": return <g {...S}><rect x={-16} y={-14} width={32} height={30} rx={3} /><path d="M0 -8 V8 M-8 0 H8" strokeWidth={4} stroke={RED} /></g>;
    case "work": return <g {...S}><rect x={-17} y={-8} width={34} height={24} rx={3} /><path d="M-6 -8 V-14 H6 V-8 M-17 2 H17" /></g>;
    case "food": return <g {...S}><circle r={15} /><circle r={8} strokeWidth={2} /><path d="M-22 -12 V12 M22 -12 V12" /></g>;
    case "city": return <g {...S}><path d="M-18 16 V-4 H-8 V16 M-8 16 V-16 H6 V16 M6 16 V-6 H18 V16 M-20 16 H20" /></g>;
    case "run": return <g {...S}><circle cx={4} cy={-15} r={4} fill={c} /><path d="M2 -8 L-4 4 L4 10 L0 18 M-4 4 L-14 8 M2 -8 L12 -2 M0 -4 L-10 -8" /></g>;
    case "smoke": return <g {...S}><rect x={-18} y={4} width={30} height={7} /><path d="M12 4 V11 M16 -2 Q12 -8 16 -14" stroke="#aaa" /><path d="M-22 -18 L22 22" stroke={RED} strokeWidth={3.5} /></g>;
    case "drink": return <g {...S}><path d="M-6 -18 H6 V-8 Q12 -2 12 6 V18 H-12 V6 Q-12 -2 -6 -8Z" /><path d="M-22 -18 L22 22" stroke={RED} strokeWidth={3.5} /></g>;
    case "sleep": return <g {...S}><path d="M8 -14 A15 15 0 1 0 14 8 A11 11 0 1 1 8 -14Z" /><path d="M10 -18 H18 L10 -10 H18" strokeWidth={2.2} /></g>;
    case "sugar": return <g {...S}><path d="M0 -16 Q12 0 12 6 A12 12 0 0 1 -12 6 Q-12 0 0 -16Z" stroke={RED} /><path d="M-4 6 H4" /></g>;
    case "heart": return <g {...S}><path d="M0 14 L-14 0 A8 8 0 0 1 0 -10 A8 8 0 0 1 14 0Z" stroke={RED} /><path d="M-10 0 H-4 L-1 -5 L2 5 L5 0 H10" strokeWidth={2} /></g>;
    case "knee": return <g {...S}><path d="M-6 -18 V-2 Q-6 6 2 8 L6 18 M6 -18 V-4" /><circle cx={0} cy={0} r={4} stroke={RED} /></g>;
    case "eye": return <g {...S}><path d="M-18 0 Q0 -16 18 0 Q0 16 -18 0Z" /><circle r={5} fill={c} /></g>;
    case "family": return <g {...S}><circle cx={-9} cy={-10} r={5} /><circle cx={9} cy={-10} r={5} /><circle cx={0} cy={2} r={4} /><path d="M-16 16 Q-9 -2 -2 16 M2 16 Q9 -2 16 16 M-5 18 Q0 8 5 18" /></g>;
    case "chair": return <g {...S}><path d="M-10 -18 V18 M-10 2 H10 V18 M-10 -18 H-2" /></g>;
    case "street": return <g {...S}><path d="M-8 -18 L-16 18 M8 -18 L16 18 M0 -14 V-8 M0 -2 V4 M0 10 V16" /></g>;
    case "pill": return <g {...S}><rect x={-16} y={-7} width={32} height={14} rx={7} transform="rotate(-35)" /><path d="M-4 -3 L4 3" transform="rotate(-35)" /></g>;
    case "sun": return <g {...S}><circle r={8} fill={c} />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M0 -13 V-19" transform={`rotate(${a})`} />)}</g>;
    case "water": return <g {...S}><path d="M0 -18 Q14 2 14 8 A14 14 0 0 1 -14 8 Q-14 2 0 -18Z" stroke="#7FC8F8" /></g>;
    case "protein": return <g {...S}><ellipse cx={0} cy={0} rx={12} ry={16} /><path d="M-6 -4 Q0 -10 6 -4" strokeWidth={2} /></g>;
    case "fiber": return <g {...S}><path d="M0 18 V-6 M0 -6 Q-14 -10 -12 -20 Q0 -18 0 -6 M0 2 Q14 -2 12 -12 Q0 -10 0 2" stroke={GREEN} /></g>;
    case "vitamin": return <g {...S}><circle r={15} /><path d="M-7 -6 L0 8 L7 -6" /></g>;
    case "grain": return <g {...S}><path d="M0 18 V-18" /><path d="M0 -12 Q-8 -14 -8 -6 Q0 -6 0 -12 M0 -12 Q8 -14 8 -6 Q0 -6 0 -12 M0 0 Q-8 -2 -8 6 Q0 6 0 0 M0 0 Q8 -2 8 6 Q0 6 0 0" strokeWidth={2.2} /></g>;
    case "grip": return <g {...S}><path d="M-4 16 L-12 -16 M4 16 L12 -16" /><path d="M-10 -8 Q0 -2 10 -8" strokeWidth={2} /><circle cx={0} cy={16} r={4} /></g>;
    case "walk": return <g {...S}><circle cx={2} cy={-15} r={4} fill={c} /><path d="M1 -9 L-1 4 L-6 18 M-1 4 L6 18 M1 -6 L-8 2 M1 -6 L10 0" /></g>;
    case "fall": return <g {...S}><circle cx={-12} cy={-6} r={4} fill={c} /><path d="M-6 -2 L10 4 L18 16 M10 4 L4 16 M-2 0 L-4 -12" /><path d="M-20 18 H20" /></g>;
    case "weight": return <g {...S}><path d="M-14 -8 H14 L18 16 H-18Z" /><path d="M-8 2 L0 -2 M8 2 L0 -2" stroke={RED} /></g>;
    case "tasks": return <g {...S}><rect x={-14} y={-18} width={28} height={36} rx={3} /><path d="M-8 -8 l3 3 l6 -6 M-8 4 H8 M-8 10 H4" strokeWidth={2.2} /></g>;
    case "tv": return <g {...S}><rect x={-18} y={-12} width={36} height={24} rx={3} /><path d="M-6 18 H6 M0 12 V18" /></g>;
    case "phone": return <g {...S}><rect x={-9} y={-18} width={18} height={36} rx={4} /><path d="M-3 13 H3" /></g>;
    case "bike": return <g {...S}><circle cx={-11} cy={8} r={8} /><circle cx={11} cy={8} r={8} /><path d="M-11 8 L-3 -6 H8 L11 8 M-3 -6 L1 8 L8 -6 M-5 -10 H0" /></g>;
    case "stairs": return <g {...S}><path d="M-18 18 V8 H-8 V-2 H2 V-12 H12 V-18 H18" /></g>;
    case "doctor": return <g {...S}><circle cx={0} cy={-10} r={7} /><path d="M-14 18 Q-14 2 0 2 Q14 2 14 18" /><path d="M-6 4 Q-6 14 2 14" stroke={RED} strokeWidth={2} /></g>;
    case "dumbbell": return <g {...S}><path d="M-10 0 H10" strokeWidth={4} /><rect x={-18} y={-9} width={7} height={18} rx={2} /><rect x={11} y={-9} width={7} height={18} rx={2} /></g>;
    case "band": return <g {...S}><path d="M-16 10 Q0 -14 16 10" stroke={RED} strokeWidth={4} /><circle cx={-16} cy={12} r={4} /><circle cx={16} cy={12} r={4} /></g>;
    case "balance": return <g {...S}><circle cx={0} cy={-15} r={4} fill={c} /><path d="M0 -9 V6 L0 18 M0 6 L8 10 M-16 -4 H16" /></g>;
    case "clock": return <g {...S}><circle r={16} /><path d="M0 -9 V0 L7 5" /></g>;
    case "shell": return <g><path d="M-16 4 A16 13 0 0 1 16 4Z" fill={c} /><ellipse cx={0} cy={4} rx={15} ry={4} fill="#F3EBDD" /></g>;
    case "bowl": return <g {...S}><path d="M-16 -4 Q-16 14 0 15 Q16 14 16 -4Z" /><path d="M-18 -4 H18" /></g>;
    case "powder": return <g {...S}><path d="M-14 16 Q-16 -6 -8 -12 H8 Q16 -6 14 16Z" /><circle cx={-4} cy={4} r={1.6} fill={c} /><circle cx={4} cy={8} r={1.6} fill={c} /><circle cx={0} cy={0} r={1.6} fill={c} /></g>;
    case "fire": return <g {...S}><path d="M0 18 Q-14 10 -10 -2 Q-6 -10 -2 -18 Q2 -8 8 -6 Q14 4 8 14 Q4 18 0 18Z" stroke={RED} /></g>;
    case "carbon": return <g>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={-10 + (i % 3) * 10} cy={-5 + Math.floor(i / 3) * 10} r={5} fill={c} opacity={0.9} />)}</g>;
    case "truck": return <g {...S}><rect x={-18} y={-8} width={22} height={14} /><path d="M4 -4 H12 L18 2 V6 H4Z" /><circle cx={-10} cy={10} r={4} /><circle cx={10} cy={10} r={4} /></g>;
    case "filter": return <g {...S}><rect x={-10} y={-18} width={20} height={30} rx={4} /><path d="M-8 2 H8" /><path d="M0 12 V18" stroke="#7FC8F8" /></g>;
    case "gold": return <g><path d="M-16 10 L-10 -2 H10 L16 10Z" fill={c} /><path d="M-6 -2 L-2 -12 H6 L10 -2Z" fill={c} opacity={0.8} /></g>;
    case "bus": return <g {...S}><rect x={-18} y={-16} width={36} height={28} rx={5} /><path d="M-18 -2 H18 M-12 -10 H12" strokeWidth={2.2} /><circle cx={-10} cy={15} r={3.5} /><circle cx={10} cy={15} r={3.5} /></g>;
    case "auto": return <g {...S}><path d="M-18 10 V-4 Q-14 -18 4 -18 H10 Q18 -18 18 -6 V10Z" /><path d="M-6 -18 V10 M4 -10 H14" strokeWidth={2.2} /><circle cx={-12} cy={13} r={4} /><circle cx={12} cy={13} r={4} /></g>;
    case "cart": return <g {...S}><path d="M-20 -14 H-12 L-6 8 H14 L18 -8 H-10" /><circle cx={-4} cy={15} r={3} /><circle cx={12} cy={15} r={3} /></g>;
    case "veg": return <g {...S}><path d="M-6 16 Q-18 2 -8 -8 Q2 -14 6 -2 Q14 12 -6 16Z" stroke={GREEN} /><path d="M6 -2 L14 -16 M8 -6 L18 -10" stroke={GREEN} strokeWidth={2.2} /><circle cx={10} cy={8} r={7} stroke={RED} /></g>;
    case "car": return <g {...S}><path d="M-20 8 V0 L-12 -12 H10 L18 0 V8Z" /><path d="M-12 0 H16 M-1 -12 V0" strokeWidth={2.2} /><circle cx={-10} cy={11} r={4} /><circle cx={10} cy={11} r={4} /></g>;
    case "atm": return <g {...S}><rect x={-16} y={-18} width={32} height={36} rx={3} /><rect x={-10} y={-12} width={20} height={12} strokeWidth={2.2} /><path d="M-10 8 H10" strokeWidth={4} /></g>;
    case "cash": return <g {...S}><rect x={-20} y={-11} width={40} height={22} rx={3} stroke={GREEN} /><circle r={6} stroke={GREEN} /><path d="M-14 -5 V5 M14 -5 V5" strokeWidth={2} stroke={GREEN} /></g>;
    case "qr": return <g {...S}><rect x={-16} y={-16} width={12} height={12} /><rect x={4} y={-16} width={12} height={12} /><rect x={-16} y={4} width={12} height={12} /><path d="M6 6 H10 M14 6 V10 M6 14 H16" strokeWidth={2.6} /></g>;
    case "wifi": return <g {...S}><path d="M-18 -4 Q0 -20 18 -4 M-11 3 Q0 -7 11 3 M-4 10 Q0 7 4 10" /><path d="M-20 -18 L20 18" stroke={RED} strokeWidth={3.5} /></g>;
    case "delivery": return <g {...S}><rect x={-16} y={-16} width={22} height={18} rx={2} /><circle cx={-10} cy={12} r={5} /><circle cx={12} cy={12} r={5} /><path d="M-10 12 H12 L8 0 H14" /></g>;
    case "shop": return <g {...S}><path d="M-18 -8 L-14 -18 H14 L18 -8Z" /><path d="M-16 -8 V16 H16 V-8 M-6 16 V4 H6 V16" /></g>;
    case "backbone": return <g {...S}><path d="M0 -20 V20" strokeWidth={2} />{[-16, -8, 0, 8, 16].map((y) => <rect key={y} x={-7} y={y - 3} width={14} height={6} rx={3} />)}</g>;
    case "test": return <g {...S}><rect x={-14} y={-18} width={28} height={36} rx={3} /><path d="M-8 -6 H8 M-8 2 H8 M-8 10 H2" strokeWidth={2.2} /></g>;
    case "in": return <g><rect x={-20} y={-14} width={40} height={9.3} fill="#FF9933" /><rect x={-20} y={-4.7} width={40} height={9.3} fill="#fff" /><rect x={-20} y={4.6} width={40} height={9.4} fill="#138808" /><circle r={3.6} fill="none" stroke="#000080" strokeWidth={1.2} /></g>;
    case "jp": return <g><rect x={-20} y={-14} width={40} height={28} fill="#fff" stroke="#ddd" /><circle r={8} fill="#BC002D" /></g>;
    case "kr": return <g><rect x={-20} y={-14} width={40} height={28} fill="#fff" stroke="#ddd" /><path d="M-7 0 A7 7 0 0 1 7 0Z" fill="#C60C30" /><path d="M-7 0 A7 7 0 0 0 7 0Z" fill="#003478" /><path d="M-17 -10 l5 4 M-17 10 l5 -4 M17 -10 l-5 4 M17 10 l-5 -4" stroke="#000" strokeWidth={2} /></g>;
  }
};

type Base = { at: number; until?: number; x: number; y: number };
export type Gfx3 =
  | Base & { kind: "bars"; title?: string; max: number; w?: number; items: { at: number; label: string; value: number; show: string; flag?: Icon; color?: string }[] }
  | Base & { kind: "lifeBar"; w?: number; life: string; healthy: string; sick: string; splitAt: number }
  | Base & { kind: "donut"; r?: number; title?: string; segs: { at: number; v: number; label: string; color: string }[]; center?: string }
  | Base & { kind: "bigNum"; to: number; from?: number; dec?: number; prefix?: string; suffix?: string; label?: string; dur?: number; s?: number }
  | Base & { kind: "chips"; cols?: number; w?: number; items: { at: number; text: string; icon: Icon; bad?: boolean }[] }
  | Base & { kind: "section"; n: string; title: string }
  | Base & { kind: "ring"; to: number; max: number; dur?: number; text?: string; label: string; sub?: string; r?: number }
  | Base & { kind: "checklist"; title?: string; w?: number; rows: { at: number; text: string; icon?: Icon; mark?: "check" | "warn" | "cross" }[] }
  | Base & { kind: "curve"; w?: number; h?: number; pts: number[]; xl: string; yl: string; dur?: number; note?: string; noteAt?: number }
  | Base & { kind: "thali"; items: { at: number; item: "rice" | "bigRice" | "dal" | "veg" | "greens" | "curd" | "egg" | "fish" | "fruit" | "sprouts" }[]; s?: number }
  | Base & { kind: "verdict"; w?: number; left: string; right: string; leftMark?: "cross" | "check"; rightMark?: "cross" | "check"; markAt: number }
  | Base & { kind: "ageLine"; w?: number; marks: { at: number; age: string; text: string }[] }
  | Base & { kind: "stages"; w?: number; items: { label: string; icon: Icon }[]; active: [number, number][]; notes?: { at: number; i: number; text: string; color?: string }[]; winner?: { at: number; i: number } }
  | Base & { kind: "pores"; r?: number; dur?: number };
export const GFX3 = ["stages", "pores", "bars", "lifeBar", "donut", "bigNum", "chips", "section", "ring", "checklist", "curve", "thali", "verdict", "ageLine"];

export const gfx3Box = (g: Gfx3): [number, number, number, number] | undefined => {
  switch (g.kind) {
    case "bars": { const w = g.w ?? 420; return [g.x, g.y, g.x + w, g.y + 70 + g.items.length * 70]; }
    case "lifeBar": return [g.x, g.y, g.x + (g.w ?? 560), g.y + 170];
    case "donut": { const r = g.r ?? 100; return [g.x - r - 10, g.y - r - (g.title ? 60 : 10), g.x + r + 250, g.y + r + 10]; }
    case "bigNum": { const s = g.s ?? 1; return [g.x - 170 * s, g.y - 80 * s, g.x + 170 * s, g.y + (g.label ? 56 : 14) * s]; }
    case "chips": { const cols = g.cols ?? 2, w = g.w ?? 210; return [g.x, g.y, g.x + cols * (w + 14), g.y + Math.ceil(g.items.length / cols) * 70]; }
    case "section": return [g.x - 250, g.y - 50, g.x + 250, g.y + 50];
    case "ring": { const r = g.r ?? 90; return [g.x - r - 14, g.y - r - 14, g.x + r + 14, g.y + r + 60]; }
    case "checklist": return [g.x, g.y, g.x + (g.w ?? 380), g.y + (g.title ? 64 : 16) + g.rows.length * 56];
    case "curve": return [g.x - 30, g.y - 20, g.x + (g.w ?? 420) + 20, g.y + (g.h ?? 220) + 50];
    case "thali": { const s = g.s ?? 1; return [g.x - 150 * s, g.y - 150 * s, g.x + 150 * s, g.y + 150 * s]; }
    case "verdict": { const w = g.w ?? 560; return [g.x, g.y, g.x + w, g.y + 130]; }
    case "ageLine": return [g.x - 20, g.y - 90, g.x + (g.w ?? 600) + 20, g.y + 70];
    case "stages": return [g.x - 10, g.y - 10, g.x + (g.w ?? 680) + 10, g.y + (g.notes?.length ? 150 : 110)];
    case "pores": { const r = g.r ?? 120; return [g.x - r, g.y - r, g.x + r, g.y + r]; }
  }
};

const mark = (m: "check" | "warn" | "cross", k: number) => m === "check"
  ? <g transform={`scale(${k})`}><circle r={13} fill={GREEN} /><path d="M-6 0 L-2 5 L7 -5" stroke="#fff" strokeWidth={3.5} fill="none" strokeLinecap="round" /></g>
  : m === "cross" ? <g transform={`scale(${k})`}><circle r={13} fill={RED} /><path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" /></g>
  : <g transform={`scale(${k})`}><path d="M0 -13 L13 11 H-13Z" fill={GOLD} /><path d="M0 -4 V3 M0 7 V8" stroke={NAVY} strokeWidth={3} strokeLinecap="round" /></g>;

const ITEM: Record<string, (k: number) => React.ReactNode> = {
  rice: (k) => <g transform={`translate(0 6) scale(${k})`}><ellipse rx={44} ry={30} fill="#FBF8EE" />{Array.from({ length: 22 }).map((_, i) => <ellipse key={i} cx={Math.cos(i * 2.4) * (8 + (i % 5) * 7)} cy={Math.sin(i * 2.4) * (6 + (i % 4) * 5)} rx={3} ry={1.4} fill="#EDE6D2" transform={`rotate(${i * 37})`} />)}</g>,
  bigRice: (k) => <g transform={`scale(${k})`}><ellipse rx={92} ry={66} fill="#FBF8EE" />{Array.from({ length: 60 }).map((_, i) => <ellipse key={i} cx={Math.cos(i * 2.4) * (10 + (i % 8) * 10)} cy={Math.sin(i * 2.4) * (8 + (i % 7) * 8)} rx={3.4} ry={1.5} fill="#EDE6D2" transform={`rotate(${i * 37})`} />)}</g>,
  dal: (k) => <g transform={`scale(${k})`}><circle r={26} fill="#C9D0D6" /><circle r={21} fill="#E9B949" /><circle cx={-6} cy={-5} r={3} fill="#3E8E4E" /><circle cx={6} cy={4} r={2.5} fill="#C1121F" /></g>,
  veg: (k) => <g transform={`scale(${k})`}><circle r={26} fill="#C9D0D6" /><circle r={21} fill="#8DBF6A" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={Math.cos(i * 1.3) * 10 - 4} y={Math.sin(i * 1.3) * 10 - 4} width={8} height={8} fill={["#F4A261", "#2E8B57", "#E9C46A"][i % 3]} transform={`rotate(${i * 25})`} />)}</g>,
  greens: (k) => <g transform={`scale(${k})`}><circle r={26} fill="#C9D0D6" /><circle r={21} fill="#2E6B3A" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-12 + i * 7} 8 Q${-8 + i * 7} -10 ${-2 + i * 7} 6`} stroke="#4FA060" strokeWidth={3} fill="none" />)}</g>,
  curd: (k) => <g transform={`scale(${k})`}><circle r={26} fill="#C9D0D6" /><circle r={21} fill="#FFFDF5" /><path d="M-10 -2 Q0 -8 10 -2" stroke="#E8E2D0" strokeWidth={3} fill="none" /></g>,
  egg: (k) => <g transform={`scale(${k})`}><ellipse rx={24} ry={18} fill="#FFFDF5" /><circle cx={2} cy={-1} r={9} fill="#F2B705" /></g>,
  fish: (k) => <g transform={`scale(${k})`}><path d="M-26 0 Q-6 -16 16 0 Q-6 16 -26 0Z M16 0 L28 -10 V10Z" fill="#D9822B" /><circle cx={-16} cy={-2} r={2.4} fill="#222" /><path d="M-6 -8 Q0 0 -6 8" stroke="#A9581A" strokeWidth={2} fill="none" /></g>,
  fruit: (k) => <g transform={`scale(${k})`}><circle cx={-8} cy={2} r={12} fill="#E63946" /><path d="M-8 -10 Q-4 -16 0 -14" stroke="#2E8B57" strokeWidth={3} fill="none" /><path d="M2 -6 Q20 -10 22 10 Q8 4 2 -6Z" fill="#F2C14E" /></g>,
  sprouts: (k) => <g transform={`scale(${k})`}><circle r={26} fill="#C9D0D6" /><circle r={21} fill="#B9D27A" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${Math.cos(i) * 10} ${Math.sin(i) * 10} q4 -6 8 -2`} stroke="#F7F1DF" strokeWidth={3} fill="none" />)}</g>,
};
const SPOT: Record<string, [number, number]> = { rice: [0, 18], bigRice: [0, 0], dal: [-62, -58], veg: [0, -84], greens: [62, -58], curd: [86, 10], egg: [-84, 14], fish: [-50, 74], fruit: [54, 76], sprouts: [70, -40] };

export const GfxView3: React.FC<{ g: Gfx3; t: number; f: number }> = ({ g, t, f }) => {
  if (!GFX3.includes(g.kind) || t < g.at || (g.until !== undefined && t > g.until)) return null;
  const op = fade(t, g.until), k0 = pop(t, g.at), T = `translate(${g.x} ${g.y})`;
  switch (g.kind) {
    case "bars": {
      const w = g.w ?? 420, H = 70 + g.items.length * 70, bw = w - 230;
      return <g transform={T} opacity={op * Math.min(1, k0 * 1.4)}>{panel(w, H)}
        {g.title && txt(w / 2, 40, g.title, 24, GOLD, "middle", 800, w - 30)}
        {g.items.map((it, i) => { const k = ease(t, it.at, 1.1), y = 64 + i * 70; return <g key={i} opacity={Math.min(1, (t - it.at) * 4)}>
          <g transform={`translate(34 ${y + 22})`}>{it.flag && icon(it.flag)}</g>
          {txt(64, y + 30, it.label, 22, IVORY, "start", 800, bw - 10)}
          <rect x={64} y={y + 40} width={bw} height={14} rx={7} fill={NAVY2} />
          <rect x={64} y={y + 40} width={Math.max(0, bw * (it.value / g.max) * k)} height={14} rx={7} fill={it.color ?? GOLD} />
          {txt(w - 24, y + 54, it.show, 28, it.color ?? GOLD, "end")}
        </g>; })}</g>;
    }
    case "lifeBar": {
      const w = g.w ?? 560, k = ease(t, g.at + 0.2, 1.2), s = ease(t, g.splitAt, 1), bw = w - 40;
      return <g transform={T} opacity={op}>{panel(w, 170, k0)}
        {txt(20, 40, g.life, 24, IVORY, "start", 800, w - 40)}
        <rect x={20} y={56} width={bw * k} height={30} rx={8} fill={IVORY} />
        <rect x={20} y={100} width={bw * 0.8 * s} height={30} rx={8} fill={GOLD} />
        <rect x={20 + bw * 0.8} y={100} width={bw * 0.2 * s} height={30} rx={8} fill={RED} opacity={0.85} />
        {s > 0.6 && <g opacity={(s - 0.6) * 2.5}>{txt(26, 158, g.healthy, 22, GOLD, "start", 800, w * 0.6)}{txt(w - 20, 158, g.sick, 22, RED, "end", 800, w * 0.35)}</g>}
      </g>;
    }
    case "donut": {
      const r = g.r ?? 100, tot = 100; let a0 = -Math.PI / 2;
      return <g transform={T} opacity={op}>
        <circle r={r + 6} fill={NAVY} stroke={GOLD} strokeWidth={2} opacity={Math.min(1, k0 * 1.4)} /><circle r={r - 26} fill={NAVY2} opacity={Math.min(1, k0 * 1.4)} />
        {g.title && txt(r * 0.9, -r - 26, g.title, 24, GOLD)}
        {g.segs.map((sg, i) => { const k = ease(t, sg.at, 1), a1 = a0 + (sg.v / tot) * Math.PI * 2 * k, big = a1 - a0 > Math.PI ? 1 : 0, rr = r - 13;
          const d = `M${Math.cos(a0) * rr} ${Math.sin(a0) * rr} A${rr} ${rr} 0 ${big} 1 ${Math.cos(a1) * rr} ${Math.sin(a1) * rr}`; const out = <g key={i}>{k > 0 && <path d={d} stroke={sg.color} strokeWidth={24} fill="none" />}
            {t >= sg.at && <g opacity={Math.min(1, (t - sg.at) * 3)} transform={`translate(${r + 40} ${-26 + i * 62})`}><rect x={-10} y={-24} width={22} height={22} rx={5} fill={sg.color} />{txt(22, -5, sg.label, 24, IVORY, "start", 800, 230)}</g>}</g>;
          a0 += (sg.v / tot) * Math.PI * 2; return out; })}
        {g.center && txt(0, 10, g.center, 26, IVORY)}
      </g>;
    }
    case "bigNum": {
      const s = g.s ?? 1, k = ease(t, g.at, g.dur ?? 1.4), v = (g.from ?? 0) + (g.to - (g.from ?? 0)) * k, dec = g.dec ?? 0;
      const shown = (g.prefix ?? "") + v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (g.suffix ?? "");
      return <g transform={`${T} scale(${s * (0.6 + 0.4 * k0)})`} opacity={op * Math.min(1, k0 * 1.5)}>
        <rect x={-168} y={-80} width={336} height={g.label ? 136 : 96} rx={16} fill={NAVY} stroke={GOLD} strokeWidth={2} />
        {txt(0, -4, shown, 60, GOLD, "middle", 800, 310)}{g.label && txt(0, 40, g.label, 23, IVORY, "middle", 800, 310)}
      </g>;
    }
    case "chips": {
      const cols = g.cols ?? 2, w = g.w ?? 210;
      return <g transform={T} opacity={op}>{g.items.map((it, i) => { const k = pop(t, it.at, 11); if (k <= 0) return null; const cx = (i % cols) * (w + 14), cy = Math.floor(i / cols) * 70;
        return <g key={i} transform={`translate(${cx + w / 2} ${cy + 28}) scale(${0.5 + 0.5 * k}) translate(${-w / 2} -28)`} opacity={Math.min(1, k * 1.5)}>
          <rect x={3} y={5} width={w} height={56} rx={28} fill="#000" opacity={0.25} className="noink" /><rect width={w} height={56} rx={28} fill={NAVY} stroke={it.bad ? RED : GOLD} strokeWidth={2} />
          <g transform="translate(30 28) scale(0.85)">{icon(it.icon, it.bad ? RED : GOLD)}</g>{txt(58, 37, it.text, 22, IVORY, "start", 800, w - 76)}</g>; })}</g>;
    }
    case "section": {
      const k = ease(t, g.at, 0.5), wipe = 500 * k;
      return <g transform={T} opacity={op}>
        <clipPath id={`sec${g.at}`}><rect x={-250} y={-50} width={wipe} height={100} /></clipPath>
        <g clipPath={`url(#sec${g.at})`}><rect x={-250} y={-44} width={500} height={88} rx={44} fill={NAVY} stroke={GOLD} strokeWidth={2.5} />{txt(40, 11, g.title, 30, IVORY, "middle", 800, 390)}</g>
        <g transform={`translate(-206 0) scale(${k0})`}><circle r={40} fill={GOLD} />{txt(0, 15, g.n, 42, NAVY)}</g>
      </g>;
    }
    case "ring": {
      const r = g.r ?? 90, k = ease(t, g.at + 0.2, g.dur ?? 1.6), v = Math.round(g.to * k), a = -Math.PI / 2 + (g.to / g.max) * Math.PI * 2 * k, big = a + Math.PI / 2 > Math.PI ? 1 : 0;
      return <g transform={T} opacity={op * Math.min(1, k0 * 1.4)}>
        <circle r={r + 12} fill={NAVY} stroke={GOLD} strokeWidth={2} /><circle r={r - 6} fill="none" stroke={NAVY2} strokeWidth={18} />
        {k > 0.01 && <path d={`M0 ${-(r - 6)} A${r - 6} ${r - 6} 0 ${big} 1 ${Math.cos(a) * (r - 6)} ${Math.sin(a) * (r - 6)}`} stroke={GOLD} strokeWidth={18} fill="none" strokeLinecap="round" />}
        {txt(0, 8, g.text ? g.text : String(v), 44, IVORY)}{txt(0, 38, g.label, 20, GOLD, "middle", 800, r * 1.5)}
        {g.sub && txt(0, r + 48, g.sub, 22, IVORY, "middle", 800, 520)}
      </g>;
    }
    case "checklist": {
      const w = g.w ?? 380, top = g.title ? 64 : 16;
      return <g transform={T} opacity={op * Math.min(1, k0 * 1.4)}>{panel(w, top + g.rows.length * 56)}
        {g.title && txt(w / 2, 42, g.title, 24, GOLD, "middle", 800, w - 30)}
        {g.rows.map((r, i) => { const k = pop(t, r.at, 12); if (k <= 0) return null; const y = top + i * 56; return <g key={i} opacity={Math.min(1, k * 1.6)}>
          <g transform={`translate(34 ${y + 24}) scale(0.8)`}>{r.icon && icon(r.icon)}</g>{txt(64, y + 33, r.text, 22, IVORY, "start", 800, w - 64 - (r.mark ? 52 : 16))}
          {r.mark && <g transform={`translate(${w - 30} ${y + 25})`}>{mark(r.mark, k)}</g>}</g>; })}
      </g>;
    }
    case "curve": {
      const w = g.w ?? 420, h = g.h ?? 220, k = ease(t, g.at + 0.3, g.dur ?? 2), n = g.pts.length;
      const P = g.pts.map((v, i) => [(i / (n - 1)) * w, h - v * h]);
      const upto = Math.max(1, Math.ceil(k * (n - 1)));
      const d = P.slice(0, upto + 1).map((p, i) => { const q = i === upto ? [P[i - 1][0] + (p[0] - P[i - 1][0]) * (k * (n - 1) - (upto - 1)), P[i - 1][1] + (p[1] - P[i - 1][1]) * (k * (n - 1) - (upto - 1))] : p; return `${i ? "L" : "M"}${q[0]} ${q[1]}`; }).join(" ");
      return <g transform={T} opacity={op * Math.min(1, k0 * 1.4)}>
        <rect x={-30} y={-20} width={w + 50} height={h + 70} rx={14} fill={NAVY} stroke={GOLD} strokeWidth={2} />
        <path d={`M0 0 V${h} H${w}`} stroke={IVORY} strokeOpacity={0.6} strokeWidth={2} fill="none" />
        <path d={d} stroke={GOLD} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {txt(w, h + 36, g.xl, 20, IVORY, "end")}{txt(8, 20, g.yl, 20, IVORY, "start")}
        {g.note && t >= (g.noteAt ?? 1e9) && <g opacity={Math.min(1, (t - g.noteAt!) * 3)}>{txt(w * 0.62, h * 0.32, g.note, 24, RED)}</g>}
      </g>;
    }
    case "thali": {
      const s = g.s ?? 1;
      return <g transform={`${T} scale(${s})`} opacity={op}>
        <ellipse cx={6} cy={10} rx={150} ry={150} fill="#000" opacity={0.25} className="noink" />
        <circle r={148} fill="#AEB7BD" /><circle r={136} fill="#D5DCE0" /><circle r={128} fill="#C9D0D6" /><ellipse className="soft" cx={-50} cy={-60} rx={60} ry={24} fill="#fff" opacity={0.3} transform="rotate(-30)" />
        {g.items.map((it, i) => { const k = pop(t, it.at, 12); if (k <= 0) return null; const [x, y] = SPOT[it.item]; return <g key={i} transform={`translate(${x} ${y}) scale(${it.item === "bigRice" ? 1 : 1.25})`}>{ITEM[it.item](k)}</g>; })}
      </g>;
    }
    case "verdict": {
      const w = g.w ?? 560, half = w / 2 - 8, k = pop(t, g.markAt, 10);
      return <g transform={T} opacity={op * Math.min(1, k0 * 1.4)}>
        {(() => { const fs = Math.min(fit(g.left, 26, half - 44), fit(g.right, 26, half - 44)); return <>
        {panel(half, 120)}{txt(half / 2, 70, g.left, fs, IVORY)}
        <g transform={`translate(${half + 16} 0)`}>{panel(half, 120)}{txt(half / 2, 70, g.right, fs, IVORY)}</g></>; })()}
        {k > 0 && g.leftMark && <g transform={`translate(${half - 8} 12)`}>{mark(g.leftMark, k * 1.3)}</g>}
        {k > 0 && g.rightMark && <g transform={`translate(${w - 8} 12)`}>{mark(g.rightMark, k * 1.3)}</g>}
      </g>;
    }
    case "stages": {
      const w = g.w ?? 680, n = g.items.length, step = w / n;
      let act = -1; for (const [t0, i] of g.active) if (t >= t0) act = i;
      return <g transform={T} opacity={op * Math.min(1, k0 * 1.4)}>
        <rect x={-10} y={-10} width={w + 20} height={g.notes?.length ? 160 : 120} rx={14} fill={NAVY} stroke={GOLD} strokeWidth={2} opacity={0.94} />
        <path d={`M${step / 2} 42 H${w - step / 2}`} stroke={NAVY2} strokeWidth={8} strokeLinecap="round" />
        {act >= 0 && <path d={`M${step / 2} 42 H${step / 2 + step * act}`} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />}
        {g.items.map((it, i) => { const on = i === act, done = i < act, win = g.winner && t >= g.winner.at && g.winner.i === i, cx = step / 2 + i * step, kk = on ? 1 + Math.sin(f * 0.25) * 0.05 : 1;
          return <g key={i} transform={`translate(${cx} 42)`}>
            <g transform={`scale(${kk})`}><circle r={26} fill={win ? GOLD : on ? NAVY2 : NAVY} stroke={win || on || done ? GOLD : "#3a4a66"} strokeWidth={3} /><g transform="scale(0.85)">{icon(it.icon, win ? NAVY : on || done ? GOLD : "#6a7a96")}</g></g>
            {txt(0, 52, `${i + 1}. ${it.label}`, 17, on || win ? IVORY : "#9AA5B1", "middle", 800, step - 8)}
            {win && <g transform="translate(18 -24)"><circle r={11} fill={GREEN} /><path d="M-5 0 L-1 4 L6 -4" stroke="#fff" strokeWidth={3} fill="none" /></g>}
          </g>; })}
        {g.notes?.map((nt, j) => t >= nt.at && <g key={"n" + j} opacity={Math.min(1, (t - nt.at) * 3)}>{txt(step / 2 + nt.i * step, 122, nt.text, 18, nt.color ?? GOLD, "middle", 800, step - 6)}</g>)}
      </g>;
    }
    case "pores": {
      const r = g.r ?? 120, k = ease(t, g.at + 0.2, g.dur ?? 2.5);
      return <g transform={T} opacity={op * Math.min(1, k0 * 1.4)}>
        <circle r={r} fill="#1E1E1E" stroke={GOLD} strokeWidth={3} />
        {Array.from({ length: 70 }).map((_, i) => { const a = i * 2.4, d = Math.sqrt((i + 1) / 70) * (r - 12), pr = (2 + (i % 4)) * k; return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={pr} fill="#050505" stroke="#3a3a3a" strokeWidth={0.8} />; })}
        {Array.from({ length: 14 }).map((_, i) => { const a = i * 0.9, far = r + 60 - ((f * 1.6 + i * 23) % 70) * k; return <circle key={"p" + i} cx={Math.cos(a) * far} cy={Math.sin(a) * far} r={4} fill={i % 2 ? "#C9A227" : "#8DBF6A"} />; })}
      </g>;
    }
    case "ageLine": {
      const w = g.w ?? 600, k = ease(t, g.at, 1);
      return <g transform={T} opacity={op}>
        <rect x={-20} y={-90} width={w + 40} height={160} rx={14} fill={NAVY} stroke={GOLD} strokeWidth={2} opacity={Math.min(1, k0 * 1.4)} />
        <path d={`M0 0 H${w * k}`} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
        {g.marks.map((m, i) => { const x = (i / Math.max(1, g.marks.length - 1)) * w, kk = pop(t, m.at, 11); if (kk <= 0) return null; return <g key={i} transform={`translate(${x} 0)`}>
          <circle r={12 * kk} fill={GOLD} />{txt(0, -26, m.age, 26, IVORY)}{txt(0, 48, m.text, 20, GOLD, "middle", 800, w / Math.max(1, g.marks.length - 1) - 10)}</g>; })}
      </g>;
    }
  }
  return null;
};
