import React from "react";
import { staticFile } from "remotion";
import { Clouds, Ctx, L, Layer, Sky, Time, W } from "./sets";
import { calendar, ceilingFan, clock, frame, perspFloor, plant, range, rnd, tube, walker } from "./sets4";
import type { Set4 } from "./sets4";

// Fifth family of layered environments (from the celebrity-business video): podcast studio, film set, perfume lab,
// D2C packing room, investor boardroom, e-commerce warehouse (open or shut), vertical farm, cinema hall, tailor shop,
// biryani stall and a perfume-bottle macro. Ink-ready; `soft` parts stay unlined; ambient motion on every set.
export type Name5 = "photo" | "podcast" | "filmSet" | "perfumeLab" | "packRoom" | "boardroom" | "warehouse" | "vfarm" | "cinema" | "tailorShop" | "biryani" | "bottleMacro";
export type Set5 = Omit<Set4, "name"> & { name: Set4["name"] | Name5; closed?: boolean; full?: boolean;
  src?: string;            // photo set: image in public/ (16:9 fills the frame; 4:5 becomes a framed card)
  card?: "left" | "right"; // photo set: where a portrait card sits (default right); the other side is free for graphics
  credit?: string;         // photo set: small corner credit, e.g. "AI illustration"
};
export const NAMES5: string[] = ["photo", "podcast", "filmSet", "perfumeLab", "packRoom", "boardroom", "warehouse", "vfarm", "cinema", "tailorShop", "biryani", "bottleMacro"];
const FONT = "'Noto Sans Tamil', 'Noto Sans', sans-serif";
const R = L + W;
const bottle = (x: number, y: number, s = 1, glass = "#E8C07A", cap = "#2B2B2B", label = "") => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse className="soft" cx={0} cy={2} rx={22} ry={4} fill="#000" opacity={0.25} />
  <rect x={-20} y={-58} width={40} height={58} rx={8} fill={glass} opacity={0.92} /><rect x={-14} y={-50} width={8} height={42} rx={4} fill="#fff" opacity={0.45} className="soft" />
  <rect x={-7} y={-68} width={14} height={11} fill="#C9B27A" /><rect x={-10} y={-84} width={20} height={17} rx={3} fill={cap} />
  {label && <><rect x={-15} y={-36} width={30} height={18} rx={2} fill="#F5F0E6" /><text x={0} y={-23} textAnchor="middle" fontSize={7} fontWeight={800} fontFamily="sans-serif" fill="#101827">{label}</text></>}
</g>;
const box = (x: number, y: number, w: number, h: number, c = "#C99A5B") => <g><rect x={x} y={y} width={w} height={h} fill={c} /><rect x={x} y={y} width={w} height={h * 0.18} fill="#000" opacity={0.08} /><path d={`M${x + w / 2} ${y} V${y + h * 0.35}`} stroke="#E8D6A8" strokeWidth={5} /><rect className="soft" x={x + w - 8} y={y} width={8} height={h} fill="#000" opacity={0.1} /></g>;
const lamp = (x: number, y: number, on: boolean, c = "#FFF2C9") => <g><path d={`M${x} 0 V${y - 14}`} stroke="#333" strokeWidth={2} /><path d={`M${x - 22} ${y} L${x - 12} ${y - 16} H${x + 12} L${x + 22} ${y}Z`} fill="#2B2B2B" />{on && <path className="soft" d={`M${x - 22} ${y} L${x - 110} ${y + 260} H${x + 110} L${x + 22} ${y}Z`} fill={c} opacity={0.12} />}</g>;


// ---------- photo (opt-in): a still image, full frame (16:9) or as a framed card on the brand background (4:5) ----------
const Photo = {
  full: (src: string, credit?: string) => <g>
    <rect x={L} y={-200} width={W} height={860} fill="#101827" />
    <image href={staticFile(src)} x={-20} y={-11} width={840} height={472} preserveAspectRatio="xMidYMid slice" />
    <rect className="soft" x={-20} y={330} width={840} height={130} fill="url(#photoFade)" />
    {credit && <text x={14} y={22} fontSize={9} fontWeight={700} fontFamily="sans-serif" fill="#F5F0E6" opacity={0.75}>{credit}</text>}
  </g>,
  card: (src: string, side: "left" | "right", f: number, credit?: string) => { const x = side === "right" ? 452 : 48, y = 28, w = 300, h = 375; return <g>
    <rect x={L} y={-200} width={W} height={860} fill="#101827" />
    {range(40).map((i) => <path key={i} d={`M${L + i * 40} -200 V660`} stroke="#1B2740" strokeWidth={1} />)}
    {range(22).map((j) => <path key={"h" + j} d={`M${L} ${-200 + j * 40} H${L + W}`} stroke="#1B2740" strokeWidth={1} />)}
    <ellipse cx={x + w / 2} cy={y + h / 2} rx={330} ry={250} fill="#D6AE62" opacity={0.07} />
    {range(10).map((i) => <circle key={"p" + i} cx={L + ((i * 137 + f * (0.3 + (i % 3) * 0.2)) % W)} cy={40 + ((i * 89) % 340)} r={1.6 + (i % 3)} fill="#D6AE62" opacity={0.3} />)}
    <rect x={x + 8} y={y + 10} width={w} height={h} rx={6} fill="#000" opacity={0.35} />
    <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx={8} fill="#F5F0E6" />
    <clipPath id={`pc${side}`}><rect x={x} y={y} width={w} height={h} /></clipPath>
    {(() => { const z = 1.03 + Math.sin(f / 140) * 0.03, dx = Math.sin(f / 190) * 6; return <g clipPath={`url(#pc${side})`}><image href={staticFile(src)} x={x + w / 2 - (w * z) / 2 + dx} y={y + h / 2 - (h * z) / 2} width={w * z} height={h * z} preserveAspectRatio="xMidYMid slice" /></g>; })()}
    <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx={8} fill="none" stroke="#D6AE62" strokeWidth={2.5} />
    {credit && <><rect x={x} y={y + h - 16} width={88} height={16} fill="#101827" opacity={0.6} /><text x={x + 6} y={y + h - 5} fontSize={9} fontWeight={700} fontFamily="sans-serif" fill="#F5F0E6">{credit}</text></>}
  </g>; },
};

// ---------- podcast studio ----------
const Pod = {
  room: (c: Ctx) => <g>
    <rect x={L} y={-200} width={W} height={560} fill="#1E2433" />
    {range(26).map((i) => range(6).map((j) => <rect key={`${i}-${j}`} x={L + 10 + i * 56} y={20 + j * 52} width={46} height={42} rx={4} fill={(i + j) % 3 ? "#283046" : "#2F3852"} />))}
    <g transform="translate(470 70)"><rect width={190} height={54} rx={10} fill="#101827" stroke="#D6AE62" strokeWidth={2} /><text x={95} y={36} textAnchor="middle" fontSize={26} fontWeight={800} fontFamily="sans-serif" fill="#D6AE62" opacity={0.75 + Math.sin(c.f * 0.2) * 0.25}>PODCAST</text></g>
    <g transform="translate(140 60)"><rect width={64} height={26} rx={6} fill="#3a1010" /><circle cx={14} cy={13} r={6} fill="#E05A47" opacity={0.6 + Math.sin(c.f * 0.3) * 0.4} /><text x={40} y={18} textAnchor="middle" fontSize={11} fontWeight={800} fontFamily="sans-serif" fill="#F5F0E6">ON AIR</text></g>
    <g transform="translate(-200 120)"><rect width={150} height={200} fill="#3A2A20" />{range(4).map((r) => range(6).map((k) => <rect key={`${r}${k}`} x={10 + k * 22} y={12 + r * 48} width={14} height={34} fill={["#C1121F", "#2E8B57", "#1E5AA8", "#E9A23B", "#F5F0E6"][(r + k) % 5]} />))}</g>
    {plant(880, 340, 1.1, "#3a3a3a")}{plant(-260, 340, 0.9, "#3a3a3a")}
    <g transform="translate(760 160)"><path d="M0 180 L-24 220 M0 180 L24 220 M0 180 V60" stroke="#444" strokeWidth={4} /><rect x={-26} y={34} width={52} height={34} rx={4} fill="#222" /><circle cx={0} cy={51} r={11} fill="#333" stroke="#666" strokeWidth={2} /><circle cx={18} cy={42} r={3} fill="#E05A47" /></g>
    <rect className="soft" x={L} y={-200} width={W} height={560} fill="#D6AE62" opacity={0.03} />
  </g>,
  floor: () => <g>{perspFloor(340, "#2A2F3D", "#262B38", "#000", 0.06)}</g>,
  desk: () => <g>
    <rect x={150} y={344} width={500} height={16} rx={4} fill="#5E3B22" /><rect x={170} y={360} width={460} height={90} fill="#4A2E1A" /><path d="M170 384 H630" stroke="#3a2414" strokeWidth={2} />
    {[260, 540].map((x) => <g key={x}><path d={`M${x} 344 V300 L${x + 30} 260`} stroke="#333" strokeWidth={4} fill="none" /><rect x={x + 22} y={236} width={20} height={36} rx={9} fill="#2B2B2B" transform={`rotate(25 ${x + 32} 254)`} /></g>)}
    <rect x={380} y={326} width={44} height={18} rx={3} fill="#1a1a1a" /><path d="M386 330 H418" stroke="#4CAF7A" strokeWidth={2} />
    <rect x={440} y={322} width={14} height={22} rx={3} fill="#C9D0D6" />
  </g>,
};

// ---------- film set ----------
const Film = {
  back: (c: Ctx, dark: boolean) => <g>
    <rect x={L} y={-200} width={W} height={560} fill={dark ? "#14161C" : "#2B2F38"} />
    <rect x={-60} y={60} width={520} height={280} fill={dark ? "#1E3A26" : "#2FA84F"} /><rect className="soft" x={-60} y={60} width={520} height={280} fill="#fff" opacity={dark ? 0 : 0.06} />
    {[-220, 620, 860].map((x, i) => <g key={x}><path d={`M${x} 340 L${x - 26} 400 M${x} 340 L${x + 26} 400 M${x} 340 V150`} stroke="#555" strokeWidth={4} /><rect x={x - 34} y={110} width={68} height={50} rx={6} fill="#222" /><rect x={x - 28} y={116} width={56} height={38} rx={4} fill={dark ? "#333" : "#FFF6D8"} />{!dark && <path className="soft" d={`M${x - 28} 154 L${x - 140 + i * 40} 420 H${x + 140 + i * 40} L${x + 28} 154Z`} fill="#FFF6D8" opacity={0.08} />}</g>)}
    {range(4).map((i) => walker(L + 120 + i * 300 + ((c.f * (dark ? 0 : 0.6)) % 40), 330, 0.62, ["#555", "#3a3a3a", "#6b5a4a", "#444"][i], dark ? 0 : c.f, i))}
  </g>,
  floor: () => <g>{perspFloor(340, "#3A3530", "#35302B", "#000", 0.05)}</g>,
  cam: (c: Ctx) => <g transform="translate(560 340)"><path d="M0 0 L-30 70 M0 0 L30 70 M0 0 V70" stroke="#222" strokeWidth={5} /><rect x={-50} y={-50} width={80} height={46} rx={6} fill="#1a1a1a" /><rect x={30} y={-42} width={36} height={30} rx={4} fill="#2b2b2b" /><circle cx={66} cy={-27} r={14} fill="#111" stroke="#555" strokeWidth={3} /><circle cx={-10} cy={-62} r={14} fill="#2b2b2b" /><circle cx={22} cy={-62} r={14} fill="#2b2b2b" /><circle cx={-10} cy={-62} r={5} fill="#555" transform={`rotate(${c.f * 4} -10 -62)`} /></g>,
};

// ---------- perfume lab ----------
const Lab = {
  room: (c: Ctx) => <g>
    <rect x={L} y={-200} width={W} height={560} fill="#EEF2F0" />
    <rect x={L} y={250} width={W} height={90} fill="#DCE5E1" /><path d={`M${L} 250 H${R}`} stroke="#b9c8c2" strokeWidth={3} />
    {[0, 1, 2].map((r) => <g key={r}><rect x={-240} y={70 + r * 62} width={520} height={8} fill="#B98A4E" />{range(13).map((i) => <g key={i}>{bottle(-220 + i * 40, 70 + r * 62, 0.42, ["#B87333", "#8A5A2B", "#C9963A", "#6E8B3D"][(i + r) % 4], "#222")}</g>)}</g>)}
    <g transform="translate(420 70)"><rect width={230} height={150} rx={4} fill="#fff" stroke="#9aa" strokeWidth={4} /><text x={16} y={34} fontSize={18} fontWeight={800} fontFamily="sans-serif" fill="#1E5AA8">Top: Bergamot</text><text x={16} y={66} fontSize={18} fontWeight={800} fontFamily="sans-serif" fill="#2E8B57">Heart: Rose</text><text x={16} y={98} fontSize={18} fontWeight={800} fontFamily="sans-serif" fill="#7B2D8E">Base: Sandal</text><path d="M16 118 Q70 108 120 126 T214 120" stroke="#E05A47" strokeWidth={3} fill="none" /></g>
    <rect x={720} y={60} width={160} height={190} fill="#BFE3F2" stroke="#E9DFC8" strokeWidth={8} /><path d="M800 60 V250 M720 155 H880" stroke="#E9DFC8" strokeWidth={6} />
    {tube(160, 30, true)}{tube(560, 30, true)}
    {plant(940, 340, 1, "#E9E2D0")}
  </g>,
  floor: () => <g>{perspFloor(340, "#E3E8E6", "#D9DFDC", "#5a6a62", 0.2)}</g>,
  bench: (c: Ctx) => <g>
    <rect x={120} y={346} width={560} height={14} rx={3} fill="#2F3640" /><rect x={130} y={360} width={540} height={92} fill="#E9EDF0" /><path d="M130 392 H670 M310 360 V452 M490 360 V452" stroke="#c9d0d6" strokeWidth={3} />
    {[[180, "#C9963A"], [214, "#B87333"], [248, "#8A5A2B"]].map(([x, col]) => <g key={x as number}>{bottle(x as number, 346, 0.5, col as string)}</g>)}
    <g transform="translate(300 346)"><path d="M0 0 V-40 L-14 -70 H14 L0 -40" fill="#DDEFF7" stroke="#8aa" strokeWidth={2} /><rect x={-12} y={-24} width={24} height={20} fill="#F2C14E" opacity={0.8} /></g>
    <g transform="translate(360 346)"><rect x={-26} y={-12} width={52} height={12} rx={2} fill="#ddd" /><rect x={-20} y={-30} width={40} height={18} fill="#2b2b2b" /><text x={0} y={-17} textAnchor="middle" fontSize={10} fill="#7CFC9A" fontFamily="monospace">12.5g</text></g>
    <g transform="translate(440 346)"><path d="M-30 0 Q0 -26 30 0Z" fill="#fff" stroke="#ccc" />{range(7).map((i) => <circle key={i} cx={-18 + i * 6} cy={-6 - (i % 2) * 5} r={5} fill={i % 2 ? "#E76F8A" : "#C9184A"} />)}</g>
    <g transform="translate(520 346)"><path d="M-26 0 Q0 -22 26 0Z" fill="#fff" stroke="#ccc" />{range(6).map((i) => <path key={i} d={`M${-16 + i * 6} -4 V-18`} stroke="#8E7CC3" strokeWidth={4} strokeLinecap="round" />)}</g>
    <g transform={`translate(600 ${300 + Math.sin(c.f * 0.15) * 2})`}><path d="M0 0 V40" stroke="#555" strokeWidth={2} /><rect x={-4} y={-12} width={8} height={14} rx={3} fill="#2b2b2b" /><circle className="soft" cx={0} cy={44 + ((c.f * 1.5) % 30)} r={2.5} fill="#E9A23B" /></g>
  </g>,
};

// ---------- D2C packing room ----------
const Pack = {
  room: (c: Ctx) => <g>
    <rect x={L} y={-200} width={W} height={560} fill="#F3E9DA" />
    {range(5).map((i) => <g key={i}>{box(-260 + i * 70, 220, 64, 58)}{box(-250 + i * 70, 162, 58, 58, "#B9874A")}{i % 2 ? box(-240 + i * 70, 108, 52, 54) : null}</g>)}
    <g transform="translate(420 60)"><rect width={260} height={170} rx={6} fill="#1D2433" /><rect x={10} y={10} width={240} height={150} fill="#F5F0E6" /><text x={20} y={38} fontSize={18} fontWeight={800} fontFamily="sans-serif" fill="#101827">Orders today</text>{range(5).map((i) => <g key={i}><rect x={20} y={52 + i * 20} width={150} height={12} rx={3} fill="#D6AE62" opacity={c.f % 90 > i * 15 ? 1 : 0.25} /><circle cx={190} cy={58 + i * 20} r={5} fill="#4CAF7A" opacity={c.f % 90 > i * 15 ? 1 : 0.2} /></g>)}</g>
    <rect x={730} y={90} width={200} height={10} fill="#8B5A2B" />{range(6).map((i) => <g key={i}>{bottle(745 + i * 32, 90, 0.4, ["#E8C07A", "#F2B6C1", "#BFD8B8"][i % 3])}</g>)}
    <rect x={730} y={170} width={200} height={10} fill="#8B5A2B" />{range(6).map((i) => <g key={i}>{bottle(745 + i * 32, 170, 0.4, ["#BFD8B8", "#E8C07A", "#F2B6C1"][i % 3])}</g>)}
    {tube(200, 28, true)}
  </g>,
  floor: () => <g>{perspFloor(340, "#C9B79C", "#C0AD90", "#5a4020", 0.12)}</g>,
  table: (c: Ctx) => <g>
    <rect x={140} y={348} width={520} height={14} rx={3} fill="#8B5A2B" /><path d="M160 362 V452 M640 362 V452" stroke="#6B4423" strokeWidth={10} />
    {box(180, 300, 70, 48, "#D9B074")}{box(270, 312, 56, 36, "#E3C08A")}
    <g transform="translate(360 348)"><rect x={-40} y={-30} width={80} height={30} rx={3} fill="#F5F0E6" stroke="#ccc" /><path d="M-40 -30 L0 -12 L40 -30" stroke="#ccc" fill="none" />{bottle(0, -6, 0.35, "#E8C07A")}</g>
    <g transform="translate(470 348)"><rect x={-44} y={-6} width={88} height={6} fill="#333" /><rect x={-38} y={-52} width={76} height={46} rx={3} fill="#222" /><rect x={-34} y={-48} width={68} height={38} fill="#2E6E8E" /><path d="M-26 -36 H10 M-26 -26 H20" stroke="#BFE3F2" strokeWidth={3} /></g>
    <g transform="translate(580 348)"><rect x={-30} y={-26} width={60} height={26} rx={3} fill="#E05A47" /><text x={0} y={-9} textAnchor="middle" fontSize={10} fontWeight={800} fill="#fff" fontFamily="sans-serif">SHIP</text></g>
  </g>,
};

// ---------- investor boardroom ----------
const Board = {
  room: (c: Ctx) => <g>
    <rect x={L} y={-200} width={W} height={560} fill="#D9DEE3" />
    <rect x={-300} y={40} width={700} height={290} fill="#9CC3D6" />
    {range(12).map((i) => { const h = 80 + rnd(i + 3) * 150; return <rect key={i} x={-290 + i * 58} y={330 - h} width={46} height={h} fill={["#5E7C92", "#6E8DA3", "#4F6C82"][i % 3]} />; })}
    {range(12).map((i) => <g key={"w" + i}>{range(6).map((j) => <rect key={j} x={-282 + i * 58} y={200 + j * 18} width={8} height={8} fill="#E9F1F5" opacity={0.5} />)}</g>)}
    {range(8).map((i) => <path key={"m" + i} d={`M${-300 + i * 100} 40 V330`} stroke="#E8EDF1" strokeWidth={8} />)}
    <rect className="soft" x={-300} y={40} width={700} height={290} fill="#fff" opacity={0.14} />
    <g transform="translate(470 70)"><rect width={300} height={180} rx={6} fill="#101827" /><path d="M24 150 L80 120 L130 128 L180 90 L230 70 L276 30" stroke="#D6AE62" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M24 160 H276" stroke="#556" strokeWidth={2} /><text x={24} y={30} fontSize={16} fontWeight={800} fontFamily="sans-serif" fill="#F5F0E6">Growth plan</text></g>
    {plant(880, 340, 1.1, "#555")}
  </g>,
  floor: () => <g>{perspFloor(340, "#B9C2CA", "#B0BAC3", "#333", 0.18)}</g>,
  table: () => <g><path d="M120 360 L180 340 H620 L680 360Z" fill="#3B2A1E" /><rect x={120} y={360} width={560} height={16} fill="#2A1C12" /><rect x={160} y={376} width={480} height={80} fill="#2F2117" />{[220, 330, 470, 580].map((x) => <g key={x}><rect x={x - 16} y={344} width={32} height={10} rx={2} fill="#F5F0E6" /><circle cx={x + 26} cy={348} r={5} fill="#C9D0D6" /></g>)}</g>,
};

// ---------- e-commerce warehouse (open / closed) ----------
const Ware = {
  room: (c: Ctx, closed: boolean) => <g>
    <rect x={L} y={-200} width={W} height={560} fill={closed ? "#3A3D44" : "#C9CED4"} />
    {range(7).map((k) => <g key={k} transform={`translate(${-280 + k * 190} 0)`}>
      <path d="M0 340 V40 M150 340 V40" stroke={closed ? "#555" : "#E07A1F"} strokeWidth={8} />
      {[90, 170, 250, 330].map((y) => <rect key={y} x={0} y={y} width={150} height={8} fill={closed ? "#555" : "#2E6E8E"} />)}
      {!closed && [90, 170, 250, 330].map((y, j) => range(3).map((i) => <g key={`${j}${i}`}>{box(8 + i * 48, y - 46 - (i % 2) * 6, 40, 46 + (i % 2) * 6, ["#C99A5B", "#D9B074", "#B9874A"][(i + j + k) % 3])}</g>))}
      {closed && [170, 330].map((y) => <g key={y}>{box(20, y - 30, 34, 30, "#6b5a46")}</g>)}
    </g>)}
    {closed ? <g><rect x={260} y={70} width={280} height={60} rx={8} fill="#1a1a1a" /><text x={400} y={112} textAnchor="middle" fontSize={34} fontWeight={800} fontFamily="sans-serif" fill="#E05A47">CLOSED</text><rect className="soft" x={L} y={-200} width={W} height={560} fill="#0B0E14" opacity={0.35} /></g>
      : <g>{tube(120, 20, true)}{tube(520, 20, true)}</g>}
  </g>,
  floor: (closed: boolean) => <g>{perspFloor(340, closed ? "#4A4D54" : "#AEB5BC", closed ? "#45484F" : "#A6ADB4", "#222", closed ? 0.04 : 0.15)}{!closed && <path d={`M${L} 420 H${R}`} stroke="#F2C14E" strokeWidth={6} strokeDasharray="30 20" />}</g>,
};

// ---------- vertical farm ----------
const Farm = {
  room: (c: Ctx) => <g>
    <rect x={L} y={-200} width={W} height={560} fill="#1C2A26" />
    {range(8).map((k) => <g key={k} transform={`translate(${-300 + k * 170} 0)`}>
      {[70, 140, 210, 280].map((y, j) => <g key={y}><rect x={0} y={y} width={140} height={10} fill="#E9ECEF" /><rect x={0} y={y - 26} width={140} height={6} fill="#F06FB4" opacity={0.7 + Math.sin(c.f * 0.05 + j) * 0.1} /><rect className="soft" x={0} y={y - 22} width={140} height={34} fill="#F06FB4" opacity={0.1} />
        {range(7).map((i) => <g key={i} transform={`translate(${12 + i * 19} ${y})`}><path d={`M0 0 Q-7 -12 -2 -18 M0 0 Q6 -12 3 -19 M0 0 Q-1 -14 0 -21`} stroke="#4FA060" strokeWidth={4} strokeLinecap="round" fill="none" transform={`rotate(${Math.sin(c.f * 0.04 + i + j) * 3})`} /></g>)}</g>)}
      <path d="M-6 40 V340 M146 40 V340" stroke="#9aa5ad" strokeWidth={6} />
    </g>)}
    <path d={`M${L} 30 H${R}`} stroke="#9aa5ad" strokeWidth={8} />
  </g>,
  floor: () => <g>{perspFloor(340, "#2B3A35", "#27352F", "#000", 0.08)}</g>,
};

// ---------- cinema hall (screen, rows of seats, optional audience) ----------
const Cine = {
  room: (c: Ctx, full: boolean) => <g>
    <rect x={L} y={-200} width={W} height={660} fill="#140D12" />
    <path d={`M${L} -200 H${R} V20 Q400 -10 ${L} 20Z`} fill="#4A1020" />
    <rect x={120} y={40} width={560} height={240} fill="#F5F0E6" /><rect className="soft" x={120} y={40} width={560} height={240} fill="#D6AE62" opacity={0.15 + Math.sin(c.f * 0.07) * 0.05} />
    <text x={400} y={176} textAnchor="middle" fontSize={44} fontWeight={800} fontFamily={FONT} fill="#101827" opacity={0.85}>எங்கள் தங்கம்</text>
    <path className="soft" d="M400 -40 L120 40 H680Z" fill="#fff" opacity={0.06} />
    {range(4).map((r) => <g key={r}>{range(16).map((i) => { const x = -220 + i * 76 + (r % 2) * 38, y = 330 + r * 34; return <g key={i}><rect x={x} y={y} width={60} height={30} rx={8} fill="#7A1B2B" /><rect x={x + 4} y={y + 4} width={52} height={10} rx={4} fill="#9A2B3B" />{full && (i * 7 + r * 3) % 5 !== 0 && <g><circle cx={x + 30} cy={y - 8 + Math.sin(c.f * 0.1 + i) * 0.8} r={13} fill={["#2a1a10", "#3b2a1e", "#1a1a1a"][(i + r) % 3]} /><rect x={x + 16} y={y + 2} width={28} height={14} rx={6} fill={["#C1121F", "#1E5AA8", "#2E8B57", "#E9A23B"][(i + r) % 4]} /></g>}</g>; })}</g>)}
  </g>,
};

// ---------- tailor shop ----------
const Tailor = {
  room: (c: Ctx) => <g>
    <rect x={L} y={-200} width={W} height={560} fill="#EAD9C0" />
    <path d={`M${L} 100 H${R}`} stroke="#8B5A2B" strokeWidth={5} />
    {range(14).map((i) => { const sw = Math.sin(c.f * 0.05 + i) * 2; return <g key={i} transform={`translate(${-230 + i * 62} 100) rotate(${sw})`}><path d="M0 0 V10" stroke="#555" strokeWidth={2} /><path d="M-24 14 L-30 26 L-22 30 V84 H22 V30 L30 26 L24 14 Q0 22 -24 14Z" fill={["#7FA7C9", "#F2EDE4", "#E76F51", "#2E8B57", "#F2C14E", "#577590"][i % 6]} /><path d="M0 18 V84" stroke="#000" strokeOpacity={0.12} strokeWidth={2} /></g>; })}
    <g transform="translate(-260 160)">{range(3).map((r) => <g key={r}><rect x={0} y={r * 56} width={180} height={8} fill="#8B5A2B" />{range(5).map((k) => <rect key={k} x={6 + k * 34} y={r * 56 - 26} width={30} height={26} rx={12} fill={["#C1121F", "#1E5AA8", "#F5F0E6", "#2E8B57", "#7B2D8E"][(k + r) % 5]} />)}</g>)}</g>
    <g transform="translate(700 340)"><path d="M0 0 L-18 0 L-6 -10 V-170 Q-30 -180 -34 -210 Q0 -240 34 -210 Q30 -180 6 -170 V-10 L18 0Z" fill="#D9C2A0" /><path d="M-34 -210 Q0 -190 34 -210 V-120 Q0 -110 -34 -120Z" fill="#7FA7C9" /><path d="M-30 -196 Q0 -186 30 -196" stroke="#F2C14E" strokeWidth={3} fill="none" /></g>
    <rect x={560} y={130} width={90} height={160} rx={6} fill="#C9D9E3" stroke="#8B5A2B" strokeWidth={6} /><rect className="soft" x={570} y={140} width={30} height={140} fill="#fff" opacity={0.4} />
    {tube(220, 28, true)}
  </g>,
  floor: () => <g>{perspFloor(340, "#B5523B", "#AC4B35", "#5a1e12", 0.1)}</g>,
  table: (c: Ctx) => <g>
    <rect x={150} y={348} width={420} height={14} rx={3} fill="#6B4423" /><rect x={170} y={362} width={380} height={90} fill="#5E3B22" />
    <g transform="translate(300 348)"><path d="M-60 0 V-46 H40 Q60 -46 60 -26 V0" fill="#2B2B2B" /><rect x={-60} y={-60} width={110} height={18} rx={6} fill="#2B2B2B" /><circle cx={44} cy={-38} r={14} fill="#555" stroke="#888" strokeWidth={2} transform={`rotate(${c.f * 6} 44 -38)`} /><path d={`M-40 -42 V${-14 + Math.abs(Math.sin(c.f * 0.6)) * 6}`} stroke="#bbb" strokeWidth={3} /><text x={-10} y={-48} textAnchor="middle" fontSize={8} fontWeight={800} fontFamily="sans-serif" fill="#D6AE62">TAILOR</text></g>
    <path d="M380 344 Q430 330 480 346 Q520 356 540 340" stroke="#F2C14E" strokeWidth={6} fill="none" />{range(8).map((i) => <path key={i} d={`M${384 + i * 20} 338 v5`} stroke="#333" strokeWidth={1.5} />)}
    <rect x={400} y={318} width={90} height={26} fill="#7FA7C9" transform="rotate(-4 445 331)" />
  </g>,
};

// ---------- biryani stall on a street ----------
const Biryani = {
  back: (c: Ctx) => <g>
    <rect x={L} y={0} width={W} height={350} fill="#E8A87C" />
    {range(9).map((i) => <g key={i}><rect x={L + i * 165} y={40} width={150} height={310} fill={["#F2C14E", "#8FB8DE", "#E58FA3", "#9BC995"][i % 4]} /><rect x={L + i * 165 + 30} y={90} width={40} height={50} fill="#5a4a3a" /><rect x={L + i * 165 + 90} y={90} width={40} height={50} fill="#5a4a3a" /></g>)}
    <rect x={L} y={340} width={W} height={160} fill="#9C9087" /><path d={`M${L} 352 H${R}`} stroke="#7d7166" strokeWidth={4} />
  </g>,
  stall: (c: Ctx) => <g>
    <rect x={140} y={70} width={520} height={60} rx={6} fill="#7B1E1E" /><text x={400} y={113} textAnchor="middle" fontSize={34} fontWeight={800} fontFamily={FONT} fill="#F5F0E6">பிரியாணி கடை</text>
    <path d="M140 130 L120 160 H680 L660 130Z" fill="#C1121F" />{range(14).map((i) => <path key={i} d={`M${124 + i * 40} 160 h40 l-20 14z`} fill={i % 2 ? "#F5F0E6" : "#C1121F"} />)}
    <rect x={150} y={260} width={500} height={90} fill="#5E3B22" /><rect x={150} y={250} width={500} height={14} fill="#8B5A2B" />
    <g transform="translate(300 250)"><ellipse cx={0} cy={-40} rx={70} ry={50} fill="#5a4a3a" /><ellipse cx={0} cy={-80} rx={64} ry={14} fill="#3a2e24" /><ellipse cx={0} cy={-82} rx={56} ry={10} fill="#E9B949" />{range(3).map((i) => <circle key={i} className="soft" cx={-20 + i * 20} cy={-100 - ((c.f * 1.2 + i * 20) % 60)} r={10 + ((c.f + i * 20) % 60) / 6} fill="#fff" opacity={0.35 - ((c.f + i * 20) % 60) / 200} />)}</g>
    <g transform="translate(470 250)">{range(4).map((i) => <ellipse key={i} cx={i * 34} cy={-6} rx={15} ry={5} fill="#C9D0D6" />)}<ellipse cx={34} cy={-12} rx={12} ry={5} fill="#E9B949" /></g>
  </g>,
};

// ---------- perfume bottle macro (marble top, soft light) ----------
const Macro = {
  back: (c: Ctx) => <g>
    <rect x={L} y={-200} width={W} height={860} fill="#2A2420" />
    <ellipse className="soft" cx={400} cy={150} rx={360} ry={220} fill="#D6AE62" opacity={0.12} />
    <rect x={L} y={300} width={W} height={300} fill="#EDE7DF" />{range(8).map((i) => <path key={i} d={`M${L + i * 200} ${300 + (i % 3) * 30} Q${L + i * 200 + 120} ${360 + (i % 2) * 40} ${L + i * 200 + 260} ${330 + (i % 3) * 20}`} stroke="#B9B0A6" strokeWidth={2} fill="none" opacity={0.6} />)}
  </g>,
  hero: (c: Ctx) => <g>
    {bottle(400, 330, 2.4, "#E8C07A", "#101827", "CLEAN")}
    {bottle(250, 330, 1.5, "#F2B6C1", "#101827")}{bottle(550, 330, 1.5, "#BFD8B8", "#101827")}
    <path className="soft" d={`M${340 + Math.sin(c.f * 0.05) * 6} 140 l10 -10 M${470 + Math.cos(c.f * 0.05) * 6} 160 l8 -8`} stroke="#fff" strokeWidth={3} opacity={0.6} />
  </g>,
};

export const buildSet5 = (ref: Set5, f: number, t: number): Layer[] | null => {
  if (!NAMES5.includes(ref.name)) return null;
  const c: Ctx = { f, t, time: (ref.time ?? "day") as Time, rain: !!ref.rain, sign: ref.sign };
  const k = (l: Layer[]) => l.map((x) => ({ ...x, ink: true }));
  switch (ref.name as Name5) {
    case "photo": { return [{ d: 1, node: <g><defs><linearGradient id="photoFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#101827" stopOpacity="0" /><stop offset="1" stopColor="#101827" stopOpacity="0.7" /></linearGradient></defs>{ref.card ? Photo.card(ref.src ?? "", ref.card, f, ref.credit) : Photo.full(ref.src ?? "", ref.credit)}</g> }]; }
    case "podcast": return k([{ d: 0.88, node: Pod.room(c) }, { d: 1, node: Pod.floor() }, { d: 1, front: 380, node: Pod.desk() }]);
    case "filmSet": return k([{ d: 0.8, node: Film.back(c, ref.time === "night") }, { d: 1, node: Film.floor() }, { d: 1.15, node: Film.cam(c) }]);
    case "perfumeLab": return k([{ d: 0.88, node: Lab.room(c) }, { d: 1, node: Lab.floor() }, { d: 1, front: 380, node: Lab.bench(c) }]);
    case "packRoom": return k([{ d: 0.88, node: Pack.room(c) }, { d: 1, node: Pack.floor() }, { d: 1, front: 380, node: Pack.table(c) }]);
    case "boardroom": return k([{ d: 0.85, node: Board.room(c) }, { d: 1, node: Board.floor() }, { d: 1, front: 380, node: Board.table() }]);
    case "warehouse": return k([{ d: 0.8, node: Ware.room(c, !!ref.closed) }, { d: 1, node: Ware.floor(!!ref.closed) }]);
    case "vfarm": return k([{ d: 0.8, node: Farm.room(c) }, { d: 1, node: Farm.floor() }]);
    case "cinema": return k([{ d: 0.85, node: Cine.room(c, !!ref.full) }]);
    case "tailorShop": return k([{ d: 0.88, node: Tailor.room(c) }, { d: 1, node: Tailor.floor() }, { d: 1, front: 380, node: Tailor.table(c) }]);
    case "biryani": return k([{ d: 0.04, node: <Sky {...c} /> }, { d: 0.12, node: <Clouds {...c} /> }, { d: 0.6, node: Biryani.back(c) }, { d: 1, node: Biryani.stall(c) }]);
    case "bottleMacro": return k([{ d: 0.5, node: Macro.back(c) }, { d: 1, node: Macro.hero(c) }]);
    default: return null;
  }
};
export const signBoxes5 = (s: Set5) => (s.name === "photo" && s.card ? [s.card === "right" ? { x0: 444, y0: 20, x1: 760, y1: 411 } : { x0: 40, y0: 20, x1: 356, y1: 411 }] : s.name === "biryani" ? [{ x0: 140, y0: 70, x1: 660, y1: 130 }] : s.name === "podcast" ? [{ x0: 470, y0: 70, x1: 660, y1: 124 }] : []);
