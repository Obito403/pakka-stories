import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Character, Pose } from "./characters/Character";
import { StreetBackground } from "./characters/StreetBackground";
import { RAVI, MEENA, THATHA, KARTHIK, PRIYA } from "./characters/cast";

// Blink every ~3s, offset per character so they don't blink together.
const blinkAt = (f: number, offset: number) => {
  const t = (f + offset) % 95;
  return t < 3 ? 1 - Math.abs(t - 1.5) / 1.5 : 0;
};
// Fake lip-sync: open/close while talking. Replace with audio volume later.
const talkAt = (f: number, from: number, to: number) =>
  f >= from && f < to ? Math.abs(Math.sin((f - from) * 0.55)) * (0.6 + 0.4 * Math.sin(f * 0.21)) : 0;

const lines = [
  { from: 75, to: 150, who: "தாத்தா", text: "வாங்க பசங்களா… இன்னைக்கு ஒரு கதை சொல்றேன்!" },
  { from: 160, to: 220, who: "Priya", text: "ஹாய் தாத்தா! 👋" },
];

export const Style1Test: React.FC = () => {
  const f = useCurrentFrame();
  const raviX = interpolate(f, [0, 60], [-180, 20], { extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
  const raviWalking = f < 60;
  const lookAtThatha = f > 70 ? 2 : 0;

  const pose = (o: number, extra: Pose = {}): Pose => ({ blink: blinkAt(f, o), ...extra });
  const line = lines.find((l) => f >= l.from && f < l.to);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1C2440" }}>
      <svg viewBox="0 0 800 450" style={{ width: "100%", height: "100%" }}>
        <StreetBackground frame={f} />
        <Character c={RAVI} x={raviX} y={84} scale={1.15}
          p={pose(0, raviWalking ? { walk: f * 0.35 } : { look: lookAtThatha })} />
        <Character c={MEENA} x={170} y={84} scale={1.15} p={pose(31, { look: lookAtThatha })} />
        <Character c={THATHA} x={320} y={88} scale={1.15} p={pose(57, { talk: talkAt(f, 75, 150) })} />
        <Character c={KARTHIK} x={470} y={84} scale={1.15} p={pose(12, { look: -lookAtThatha })} />
        <Character c={PRIYA} x={620} y={132} scale={1.0}
          p={pose(70, { look: -lookAtThatha, talk: talkAt(f, 160, 200),
            wave: f >= 160 && f < 220 ? 0.6 + 0.25 * Math.sin(f * 0.5) : 0 })} />
      </svg>
      {line && (
        <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 60 }}>
          <div style={{ background: "rgba(0,0,0,0.65)", color: "#fff", fontSize: 46, fontWeight: 700,
            padding: "14px 32px", borderRadius: 14, fontFamily: "'Noto Sans Tamil', sans-serif" }}>
            <span style={{ color: "#FFD166" }}>{line.who}: </span>{line.text}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
