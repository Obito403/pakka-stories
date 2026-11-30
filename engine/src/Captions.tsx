import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";

// Replace with your own captions (or load from a JSON file / Whisper output).
const captions: Caption[] = [
  { text: "Welcome to Pakka Stories", startMs: 0, endMs: 2000, timestampMs: 0, confidence: 1 },
  { text: "3D with Three.js + Remotion", startMs: 2000, endMs: 5000, timestampMs: 2000, confidence: 1 },
];

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const current = captions.find((c) => ms >= c.startMs && ms < c.endMs);
  if (!current) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 100 }}>
      <div style={{ fontFamily: "sans-serif", fontSize: 64, fontWeight: 800, color: "white",
        textShadow: "0 4px 12px rgba(0,0,0,0.8)", padding: "10px 30px" }}>
        {current.text}
      </div>
    </AbsoluteFill>
  );
};
