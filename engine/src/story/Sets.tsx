import React from "react";
import { StreetBackground } from "../characters/StreetBackground";

// All sets are drawn in an 800 x 450 box. Floor line at y≈340.
export const Room: React.FC<{ wall?: string; morning?: boolean }> = ({ wall = "#F3D9B1", morning = true }) => (
  <g>
    <rect width={800} height={450} fill={wall} />
    <rect y={330} width={800} height={120} fill="#B9835A" />
    <rect y={326} width={800} height={8} fill="#8E5F3E" />
    <rect x={540} y={70} width={170} height={140} fill={morning ? "#BDE3F5" : "#1C2440"} stroke="#8E5F3E" strokeWidth={8} />
    <path d="M625 70 V210 M540 140 H710" stroke="#8E5F3E" strokeWidth={5} />
    {morning && <circle cx={680} cy={110} r={18} fill="#FFD166" />}
    <rect x={60} y={90} width={70} height={90} fill="#fff" stroke="#8E5F3E" strokeWidth={4} />
    <text x={95} y={118} textAnchor="middle" fontSize={14} fill="#B3122E" fontWeight={700}>1</text>
    <text x={95} y={160} textAnchor="middle" fontSize={11} fill="#555">தேதி</text>
    <rect x={190} y={250} width={150} height={80} rx={6} fill="#7A4E35" />
    <rect x={180} y={240} width={170} height={14} rx={4} fill="#5E3B27" />
  </g>
);

export const TeaShop: React.FC = () => (
  <g>
    <rect width={800} height={450} fill="#9ED0F0" />
    <circle cx={700} cy={70} r={34} fill="#FFE29A" />
    <rect x={0} y={170} width={260} height={170} fill="#E8C9A0" opacity={0.6} />
    <rect x={560} y={150} width={240} height={190} fill="#C9E4CA" opacity={0.6} />
    <rect x={300} y={150} width={240} height={190} fill="#7A4E35" />
    <path d="M280 150 L560 150 L540 120 L300 120Z" fill="#D7263D" />
    <g fill="#fff">{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${300 + i * 34} 120 h17 l-3 30 h-11Z`} />)}</g>
    <rect x={320} y={170} width={200} height={34} fill="#FFD166" />
    <text x={420} y={194} textAnchor="middle" fontSize={20} fontWeight={800} fill="#7A1F12">டீ கடை</text>
    <rect x={330} y={230} width={40} height={60} rx={6} fill="#C0C0C0" />
    <rect x={300} y={290} width={240} height={50} fill="#5E3B27" />
    <rect y={340} width={800} height={110} fill="#8A8A8A" />
    <rect y={340} width={800} height={6} fill="#6E6E6E" />
  </g>
);

export const AutoStand: React.FC = () => (
  <g>
    <rect width={800} height={450} fill="#A9D6E5" />
    <g fill="#89C2D9"><rect x={10} y={120} width={60} height={220} /><rect x={80} y={80} width={50} height={260} /><rect x={660} y={100} width={60} height={240} /><rect x={730} y={150} width={60} height={190} /></g>
    <rect x={300} y={150} width={200} height={40} fill="#264653" />
    <text x={400} y={177} textAnchor="middle" fontSize={20} fontWeight={800} fill="#fff">AUTO STAND</text>
    <rect x={396} y={190} width={8} height={150} fill="#264653" />
    <rect y={340} width={800} height={110} fill="#6C757D" />
    <path d="M0 395 H800" stroke="#ADB5BD" strokeWidth={4} strokeDasharray="40 30" />
  </g>
);

export const Studio: React.FC<{ color?: string }> = ({ color = "#1C2440" }) => (
  <g>
    <rect width={800} height={450} fill={color} />
    {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 197) % 800} cy={(i * 89) % 450} r={1.5} fill="#fff" opacity={0.15} />)}
  </g>
);

export const Auto: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M10 40 Q20 0 80 0 L150 0 Q170 0 170 30 L170 100 L10 100Z" fill="#2B9348" stroke="#1B1B1B" strokeWidth={3} />
    <rect x={10} y={56} width={160} height={50} rx={8} fill="#FFD60A" stroke="#1B1B1B" strokeWidth={3} />
    <path d="M30 40 L80 12 L80 56 L30 56Z" fill="#BDE3F5" stroke="#1B1B1B" strokeWidth={2} />
    <rect x={95} y={14} width={60} height={42} fill="#1B1B1B" opacity={0.85} />
    <circle cx={40} cy={110} r={16} fill="#1B1B1B" /><circle cx={40} cy={110} r={6} fill="#999" />
    <circle cx={150} cy={110} r={16} fill="#1B1B1B" /><circle cx={150} cy={110} r={6} fill="#999" />
    <circle cx={14} cy={70} r={6} fill="#FFF3B0" stroke="#1B1B1B" strokeWidth={2} />
  </g>
);

export { StreetBackground };

// Murugesan's tea stall: big brass kettle on a stove with animated steam, glass cups, name board. Optional rain.
export const TeaStall: React.FC<{ frame: number; rain?: boolean }> = ({ frame, rain }) => (
  <g>
    <rect width={800} height={450} fill={rain ? "#5C6B7A" : "#F6C98B"} />
    {!rain && <circle cx={120} cy={70} r={30} fill="#FFE29A" />}
    <rect x={0} y={190} width={800} height={150} fill={rain ? "#6F7E8C" : "#E8B98A"} opacity={0.6} />
    <g opacity={0.5} fill={rain ? "#56646F" : "#D9A577"}><rect x={20} y={140} width={90} height={200} /><rect x={680} y={120} width={110} height={220} /></g>
    {/* stall */}
    <rect x={330} y={130} width={330} height={210} fill="#6B4226" />
    <rect x={340} y={140} width={310} height={150} fill="#3E2615" />
    <path d="M310 130 L680 130 L660 92 L330 92Z" fill={rain ? "#2B6CB0" : "#2E8B57"} />
    <g fill="#fff">{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${334 + i * 38} 92 h19 l-4 38 h-11Z`} opacity={0.85} />)}</g>
    <rect x={380} y={58} width={230} height={36} rx={6} fill="#FFD166" stroke="#7A1F12" strokeWidth={3} />
    <text x={495} y={83} textAnchor="middle" fontSize={20} fontWeight={800} fill="#7A1F12">முருகேசன் டீ ஸ்டால்</text>
    {/* shelf with glass jars */}
    <rect x={350} y={170} width={290} height={6} fill="#8E5F3E" />
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={360 + i * 70} y={140} width={40} height={30} rx={6} fill="#cfe8ef" opacity={0.8} /><circle cx={380 + i * 70} cy={156} r={8} fill={["#E9A23B", "#C1121F", "#8D5A3B", "#F2C14E"][i]} /></g>)}
    {/* counter */}
    <rect x={320} y={262} width={350} height={78} fill="#A0522D" />
    <rect x={315} y={254} width={360} height={12} rx={3} fill="#5E3B27" />
    {/* stove + kettle */}
    <rect x={560} y={234} width={70} height={20} rx={3} fill="#333" />
    <path d={`M572 234 q4 -${6 + (frame % 6)} 8 0 q4 -${8 - (frame % 5)} 8 0 q4 -${6 + (frame % 4)} 8 0`} fill="#4CC9F0" opacity={0.8} />
    <path d="M565 230 Q565 186 595 184 Q625 186 625 230Z" fill="#C9A227" stroke="#7a5c1f" strokeWidth={2} />
    <path d="M625 205 L645 192" stroke="#C9A227" strokeWidth={6} strokeLinecap="round" />
    <path d="M580 184 Q595 165 610 184" stroke="#7a5c1f" strokeWidth={3} fill="none" />
    {[0, 1, 2].map((i) => {
      const ph = (frame / 20 + i * 0.33) % 1;
      return <circle key={i} cx={595 + Math.sin(ph * 6 + i) * 6} cy={178 - ph * 50} r={6 + ph * 8} fill="#fff" opacity={0.5 * (1 - ph)} />;
    })}
    {/* glass cups on counter */}
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${345 + i * 22} 236)`}><path d="M0 0 H12 L10.5 18 H1.5Z" fill="#fff" fillOpacity={0.5} stroke="#9aa" strokeWidth={0.8} /><path d="M1 5 H11 L9.8 17 H2.2Z" fill="#B87333" /></g>)}
    {/* milk packets */}
    <g transform="translate(470 232)"><rect width={26} height={22} rx={4} fill="#E6F1FB" stroke="#185FA5" strokeWidth={1.5} /><rect x={30} width={26} height={22} rx={4} fill="#E6F1FB" stroke="#185FA5" strokeWidth={1.5} /></g>
    {/* bench */}
    <rect x={60} y={300} width={180} height={12} fill="#7A4E35" /><rect x={70} y={312} width={8} height={30} fill="#5E3B27" /><rect x={222} y={312} width={8} height={30} fill="#5E3B27" />
    <rect y={340} width={800} height={110} fill={rain ? "#4A525A" : "#9A8F80"} />
    <rect y={340} width={800} height={6} fill={rain ? "#3A4148" : "#7E7466"} />
    {rain && <g stroke="#CFE8EF" strokeWidth={1.5} opacity={0.6}>
      {Array.from({ length: 70 }).map((_, i) => {
        const x = (i * 97 + frame * 3) % 820 - 10, y = (i * 61 + frame * 14) % 470 - 20;
        return <path key={i} d={`M${x} ${y} l-4 14`} />;
      })}
    </g>}
  </g>
);
