import React from "react";
import { Img, staticFile, interpolate, Easing } from "remotion";

// Selective 3D without live WebGL: models are baked once to transparent PNG loops (see Bake3D), then placed like any 2D element.
export const MODELS = { coin: 48, glass: 48, gas: 48, notes: 48, kettle: 48, vada: 48, milk: 48, packet: 48, grinder: 48, idli: 48 } as const;
export type Model = keyof typeof MODELS;
export type Sprite = { model: Model; x: number; y: number; size: number; at: number; until?: number; anim?: "drop" | "pop" | "none"; fromY?: number; speed?: number; plane?: number; shadow?: boolean };

export const Sprite3DView: React.FC<{ s: Sprite; t: number }> = ({ s, t }) => {
  if (t < s.at || (s.until !== undefined && t > s.until)) return null;
  const local = t - s.at, n = MODELS[s.model];
  const idx = Math.floor(local * 30 * (s.speed ?? 1)) % n;
  const opts = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const y = s.anim === "drop" ? interpolate(local, [0, 0.55], [s.fromY ?? s.y - 320, s.y], { ...opts, easing: Easing.bounce }) : s.y;
  const k = s.anim === "pop" ? interpolate(local, [0, 0.3], [0, 1], { ...opts, easing: Easing.out(Easing.back(2)) }) : 1;
  const out = s.until !== undefined ? interpolate(t, [s.until - 0.2, s.until], [1, 0], opts) : 1;
  const size = s.size * k;
  if (size <= 0.5) return null;
  const air = Math.max(0, s.y - y), sh = 1 - Math.min(0.6, air / 400);
  return <><ellipse cx={s.x} cy={s.y + s.size * 0.4} rx={size * 0.34 * sh} ry={size * 0.07 * sh} fill="#000" opacity={s.shadow === false ? 0 : 0.28 * out * sh} />
  <foreignObject x={s.x - size / 2} y={y - size / 2} width={size} height={size} opacity={out}>
    <Img src={staticFile(`3d/${s.model}/${String(idx).padStart(2, "0")}.png`)} style={{ width: "100%", height: "100%", display: "block" }} />
  </foreignObject></>;
};
