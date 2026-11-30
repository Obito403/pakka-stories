import React from "react";

const houses: [number, number, number, string][] = [
  [0, 180, 110, "#F2C6C2"], [100, 150, 130, "#BFD7EA"], [220, 195, 90, "#F7E1B5"], [300, 165, 120, "#D7C6E8"],
  [440, 185, 100, "#C9E4CA"], [530, 150, 140, "#F2C6C2"], [660, 175, 140, "#BFD7EA"],
];

export const StreetBackground: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <rect width={800} height={450} fill="#1C2440" />
    {Array.from({ length: 70 }).map((_, i) => (
      <circle key={i} cx={(i * 137) % 800} cy={(i * 53) % 200} r={i % 3 ? 1 : 1.8} fill="#fff"
        opacity={0.35 + 0.3 * (0.5 + 0.5 * Math.sin(frame / 12 + i))} />
    ))}
    {houses.map(([x, y, w, col], i) => (
      <g key={i}>
        <rect x={x} y={y} width={w} height={340 - y} fill={col} opacity={0.55} />
        <rect x={x + w / 2 - 12} y={290} width={24} height={50} fill="#7a4a2a" opacity={0.55} />
        <rect x={x + 14} y={y + 22} width={18} height={16} fill="#fff6c2" opacity={0.5} />
      </g>
    ))}
    <path d="M70 340 V170 Q70 160 82 160 H96" stroke="#55607a" strokeWidth={5} fill="none" />
    <ellipse cx={100} cy={162} rx={12} ry={5} fill="#FFE8A3" />
    <circle cx={100} cy={200} r={50} fill="#FFE8A3" opacity={0.08} />
    <rect y={340} width={800} height={110} fill="#353A47" />
    <rect y={340} width={800} height={6} fill="#4a5060" />
  </g>
);
