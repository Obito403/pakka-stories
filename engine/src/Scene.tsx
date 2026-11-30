import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Captions } from "./Captions";
// To add audio: put a file in public/ and use <Audio src={staticFile("voice.mp3")} /> from "remotion"

const Cube: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 12 } });
  return (
    <mesh rotation={[frame * 0.02, frame * 0.03, 0]} scale={scale}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#ff7a3d" />
    </mesh>
  );
};

export const Scene: React.FC = () => {
  const { width, height } = useVideoConfig();
  const frame = useCurrentFrame();
  const bg = interpolate(frame, [0, 150], [0.05, 0.15]);
  return (
    <AbsoluteFill style={{ backgroundColor: `rgb(${bg * 255},${bg * 255},${bg * 400})` }}>
      <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <Cube />
      </ThreeCanvas>
      <Captions />
    </AbsoluteFill>
  );
};
