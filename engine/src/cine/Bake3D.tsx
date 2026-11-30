import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";

// Renders a looped 3D prop on a transparent background. Baked once with tools/bake3d.py, so story renders never touch WebGL.
// Toon shading keeps props in the Style 1 family; a close, wide lens, a high tilt, a key light and a rim light make them read as solid objects.
type M = { a: number; g: THREE.Texture };
const TAU = Math.PI * 2;
const useToon = () => useMemo(() => { const t = new THREE.DataTexture(new Uint8Array([72, 128, 196, 255]), 4, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; }, []);
const useFace = (draw: (g: CanvasRenderingContext2D, s: number) => void) => useMemo(() => {
  const c = document.createElement("canvas"); c.width = c.height = 256; draw(c.getContext("2d")!, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}, []);
const lathe = (p: [number, number][]) => new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), 56);

const Coin: React.FC<M> = ({ a, g }) => {
  const face = useFace((x, s) => { x.fillStyle = "#F2C14E"; x.fillRect(0, 0, s, s); x.strokeStyle = "#B98A1E"; x.lineWidth = 12; x.beginPath(); x.arc(s / 2, s / 2, s / 2 - 22, 0, 7); x.stroke(); x.fillStyle = "#9A6F12"; x.font = "bold 150px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("₹", s / 2, s / 2 + 8); });
  return <group rotation={[0.32 + Math.sin(a * 2) * 0.08, a, 0.1]}>
    <mesh rotation={[Math.PI / 2, Math.PI / 2, 0]}><cylinderGeometry args={[1.75, 1.75, 0.34, 64]} />
      <meshToonMaterial attach="material-0" color="#C9962A" gradientMap={g} /><meshToonMaterial attach="material-1" map={face} gradientMap={g} /><meshToonMaterial attach="material-2" map={face} gradientMap={g} /></mesh>
    <mesh><torusGeometry args={[1.72, 0.11, 12, 64]} /><meshToonMaterial color="#E7B83F" gradientMap={g} /></mesh>
  </group>;
};
const Glass: React.FC<M> = ({ a, g }) => {
  const body = useMemo(() => lathe([[0, -1.8], [0.95, -1.8], [1.3, 1.8], [1.36, 1.86]]), []);
  return <group rotation={[0.46, Math.sin(a) * 0.5, Math.sin(a) * 0.05]} position={[0, -0.1, 0]}>
    <mesh position={[0, -0.3, 0]}><cylinderGeometry args={[1.18, 0.9, 2.9, 56]} /><meshToonMaterial color="#B87333" gradientMap={g} /></mesh>
    <mesh position={[0, 1.16, 0]}><cylinderGeometry args={[1.19, 1.18, 0.08, 56]} /><meshToonMaterial color="#E9CFA6" gradientMap={g} /></mesh>
    {[[-0.4, 0.2], [0.45, -0.3], [0.1, 0.55]].map(([x, z], i) => <mesh key={i} position={[x, 1.22, z]}><sphereGeometry args={[0.13 + i * 0.03, 12, 12]} /><meshToonMaterial color="#F7E7CC" gradientMap={g} /></mesh>)}
    <mesh geometry={body}><meshToonMaterial color="#DDEFF5" transparent opacity={0.36} side={THREE.DoubleSide} depthWrite={false} gradientMap={g} /></mesh>
    <mesh position={[0, 1.84, 0]}><torusGeometry args={[1.33, 0.05, 8, 56]} /><meshToonMaterial color="#F4FBFD" gradientMap={g} /></mesh>
  </group>;
};
const Gas: React.FC<M> = ({ a, g }) => {
  const body = useMemo(() => lathe([[0, -2], [1.25, -2], [1.5, -1.75], [1.5, 1], [1.25, 1.55], [0.5, 1.82], [0, 1.84]]), []);
  return <group rotation={[0.3, a, 0]} position={[0, -0.2, 0]} scale={0.92}>
    <mesh geometry={body}><meshToonMaterial color="#C1121F" gradientMap={g} /></mesh>
    <mesh position={[0, -2.17, 0]}><cylinderGeometry args={[1.3, 1.3, 0.38, 48, 1, true]} /><meshToonMaterial color="#6E1A10" side={THREE.DoubleSide} gradientMap={g} /></mesh>
    <mesh position={[0, 2.15, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.8, 0.12, 12, 40]} /><meshToonMaterial color="#7A1F12" gradientMap={g} /></mesh>
    {[0, 1, 2].map((i) => <mesh key={i} position={[Math.cos(i * 2.1) * 0.75, 2.0, Math.sin(i * 2.1) * 0.75]}><cylinderGeometry args={[0.08, 0.08, 0.4, 8]} /><meshToonMaterial color="#7A1F12" gradientMap={g} /></mesh>)}
    <mesh position={[0, 2.05, 0]}><cylinderGeometry args={[0.26, 0.32, 0.5, 20]} /><meshToonMaterial color="#D9A52E" gradientMap={g} /></mesh>
    <mesh position={[0, -0.4, 0]}><cylinderGeometry args={[1.52, 1.52, 0.16, 56, 1, true]} /><meshToonMaterial color="#F4F1E8" side={THREE.DoubleSide} gradientMap={g} /></mesh>
    <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[1.52, 1.52, 0.06, 56, 1, true]} /><meshToonMaterial color="#F4F1E8" side={THREE.DoubleSide} gradientMap={g} /></mesh>
  </group>;
};
const Notes: React.FC<M> = ({ a, g }) => {
  const face = useFace((x, s) => { x.fillStyle = "#A6D8A6"; x.fillRect(0, 0, s, s); x.strokeStyle = "#3E7D3A"; x.lineWidth = 10; x.strokeRect(10, 10, s - 20, s - 20); x.fillStyle = "#3E7D3A"; x.font = "bold 130px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("₹", s / 2, s / 2 + 6); });
  return <group rotation={[0.78, Math.sin(a) * 0.6 + 0.3, 0]}>
    <mesh><boxGeometry args={[3.7, 1.1, 2]} /><meshToonMaterial attach="material-0" color="#7DBB7D" gradientMap={g} /><meshToonMaterial attach="material-1" color="#7DBB7D" gradientMap={g} /><meshToonMaterial attach="material-2" map={face} gradientMap={g} /><meshToonMaterial attach="material-3" map={face} gradientMap={g} /><meshToonMaterial attach="material-4" color="#8FCB8F" gradientMap={g} /><meshToonMaterial attach="material-5" color="#8FCB8F" gradientMap={g} /></mesh>
    <mesh><boxGeometry args={[0.65, 1.16, 2.06]} /><meshToonMaterial color="#E9A23B" gradientMap={g} /></mesh>
  </group>;
};
const Kettle: React.FC<M> = ({ a, g }) => {
  const body = useMemo(() => lathe([[0, -1.5], [1.35, -1.5], [1.65, -0.9], [1.5, 0.3], [0.95, 1.05], [0.75, 1.3], [0, 1.32]]), []);
  const spout = useMemo(() => new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(1.35, -0.5, 0), new THREE.Vector3(2.0, -0.2, 0), new THREE.Vector3(2.45, 0.95, 0)), 20, 0.17, 12), []);
  const handle = useMemo(() => new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.9, 1.05, 0), new THREE.Vector3(0, 3.1, 0), new THREE.Vector3(0.9, 1.05, 0)), 24, 0.09, 10), []);
  return <group rotation={[0.3, Math.sin(a) * 0.55 - 0.3, 0]} scale={0.9} position={[-0.25, -0.35, 0]}>
    <mesh geometry={body}><meshToonMaterial color="#C9A227" gradientMap={g} /></mesh>
    <mesh geometry={spout}><meshToonMaterial color="#C9A227" gradientMap={g} /></mesh>
    <mesh geometry={handle}><meshToonMaterial color="#7A5C1F" gradientMap={g} /></mesh>
    <mesh position={[0, 1.42, 0]}><sphereGeometry args={[0.17, 14, 14]} /><meshToonMaterial color="#7A5C1F" gradientMap={g} /></mesh>
  </group>;
};
const Vada: React.FC<M> = ({ a, g }) => {
  const plate = useMemo(() => lathe([[0, 0], [1.9, 0], [2.5, 0.28], [2.55, 0.34]]), []);
  return <group rotation={[0.82, a, 0]} position={[0, -0.25, 0]}>
    <mesh geometry={plate}><meshToonMaterial color="#D8DEE2" side={THREE.DoubleSide} gradientMap={g} /></mesh>
    {[[-0.85, 0.45, 0.33], [0.85, 0.4, 0.33], [0, -0.9, 0.33], [0.05, 0.2, 0.74]].map(([x, z, y], i) => <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2 + i * 0.09, i * 0.14, 0]}><torusGeometry args={[0.56, 0.3, 14, 28]} /><meshToonMaterial color={i % 2 ? "#B9722A" : "#A9631F"} gradientMap={g} /></mesh>)}
  </group>;
};
const Milk: React.FC<M> = ({ a, g }) => {
  const face = useFace((x, s) => { x.fillStyle = "#F4F8FB"; x.fillRect(0, 0, s, s); x.fillStyle = "#1E5AA8"; x.fillRect(0, s * 0.62, s, s * 0.38); x.font = "bold 58px sans-serif"; x.fillStyle = "#1E5AA8"; x.textAlign = "center"; x.fillText("MILK", s / 2, s * 0.42); x.fillStyle = "#fff"; x.font = "bold 40px sans-serif"; x.fillText("500 ml", s / 2, s * 0.86); });
  return <group rotation={[0.3, Math.sin(a) * 0.5 + 0.25, Math.sin(a * 2) * 0.05]}>
    <mesh><boxGeometry args={[2.5, 3.1, 0.8]} /><meshToonMaterial attach="material-0" color="#DCE6EE" gradientMap={g} /><meshToonMaterial attach="material-1" color="#DCE6EE" gradientMap={g} /><meshToonMaterial attach="material-2" color="#F4F8FB" gradientMap={g} /><meshToonMaterial attach="material-3" color="#DCE6EE" gradientMap={g} /><meshToonMaterial attach="material-4" map={face} gradientMap={g} /><meshToonMaterial attach="material-5" color="#F4F8FB" gradientMap={g} /></mesh>
    <mesh position={[0, 1.72, 0]}><boxGeometry args={[2.5, 0.34, 0.16]} /><meshToonMaterial color="#1E5AA8" gradientMap={g} /></mesh>
    <mesh position={[0, -1.72, 0]}><boxGeometry args={[2.5, 0.34, 0.16]} /><meshToonMaterial color="#1E5AA8" gradientMap={g} /></mesh>
  </group>;
};

const Packet: React.FC<M> = ({ a, g }) => {
  const face = useFace((x, s) => { x.fillStyle = "#F7F7F2"; x.fillRect(0, 0, s, s); x.fillStyle = "#1E9E6A"; x.fillRect(0, 0, s, s * 0.18); x.fillStyle = "#EFE7D6"; x.fillRect(s * 0.14, s * 0.34, s * 0.72, s * 0.46); x.fillStyle = "#1E6E4A"; x.font = "bold 44px 'Noto Sans Tamil', sans-serif"; x.textAlign = "center"; x.fillText("இட்லி", s / 2, s * 0.52); x.fillText("மாவு", s / 2, s * 0.72); });
  return <group rotation={[0.28, Math.sin(a) * 0.55 + 0.2, Math.sin(a * 2) * 0.04]}>
    <mesh><boxGeometry args={[2.5, 3.2, 0.9]} /><meshToonMaterial attach="material-0" color="#E6E6DE" gradientMap={g} /><meshToonMaterial attach="material-1" color="#E6E6DE" gradientMap={g} /><meshToonMaterial attach="material-2" color="#F7F7F2" gradientMap={g} /><meshToonMaterial attach="material-3" color="#E6E6DE" gradientMap={g} /><meshToonMaterial attach="material-4" map={face} gradientMap={g} /><meshToonMaterial attach="material-5" color="#F7F7F2" gradientMap={g} /></mesh>
    <mesh position={[0, 1.7, 0]}><boxGeometry args={[2.56, 0.3, 0.3]} /><meshToonMaterial color="#1E9E6A" gradientMap={g} /></mesh>
  </group>;
};
const Grinder: React.FC<M> = ({ a, g }) => {
  const drum = useMemo(() => lathe([[0.2, -0.9], [1.7, -0.9], [1.85, 0.9], [1.95, 0.95]]), []);
  return <group rotation={[0.55, -0.4, 0]} position={[0, 0.35, 0]} scale={0.82}>
    <mesh position={[0, -1.6, 0]}><boxGeometry args={[3.6, 1.4, 3.0]} /><meshToonMaterial color="#F1EDE4" gradientMap={g} /></mesh>
    <mesh position={[1.2, -1.6, 1.52]}><boxGeometry args={[0.5, 0.3, 0.05]} /><meshToonMaterial color="#C1121F" gradientMap={g} /></mesh>
    <mesh geometry={drum}><meshToonMaterial color="#B9C3C9" side={THREE.DoubleSide} gradientMap={g} /></mesh>
    <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[1.75, 1.75, 0.06, 48]} /><meshToonMaterial color="#F3EEE2" gradientMap={g} /></mesh>
    <group rotation={[0, a * 2, 0]}>{[0, 1].map((i) => <mesh key={i} position={[(i ? 1 : -1) * 0.75, 0.55, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.45, 0.45, 0.9, 24]} /><meshToonMaterial color="#8C8C8C" gradientMap={g} /></mesh>)}<mesh position={[0, 1.1, 0]}><boxGeometry args={[2.4, 0.12, 0.2]} /><meshToonMaterial color="#555" gradientMap={g} /></mesh></group>
  </group>;
};
const Idli: React.FC<M> = ({ a, g }) => {
  const plate = useMemo(() => lathe([[0, 0], [1.9, 0], [2.5, 0.28], [2.55, 0.34]]), []);
  return <group rotation={[0.8, a, 0]} position={[0, -0.25, 0]}>
    <mesh geometry={plate}><meshToonMaterial color="#D8DEE2" side={THREE.DoubleSide} gradientMap={g} /></mesh>
    {[[-0.85, 0.4], [0.85, 0.35], [0, -0.85], [0, 0.95]].map(([x, z], i) => <mesh key={i} position={[x, 0.4, z]} scale={[1, 0.5, 1]}><sphereGeometry args={[0.72, 24, 16]} /><meshToonMaterial color={i % 2 ? "#FBF8F0" : "#F4EFE2"} gradientMap={g} /></mesh>)}
    <mesh position={[1.4, 0.25, -1.2]}><cylinderGeometry args={[0.45, 0.35, 0.3, 20]} /><meshToonMaterial color="#7FB069" gradientMap={g} /></mesh>
  </group>;
};

export const Bake3D: React.FC<{ model?: string }> = ({ model = "coin" }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const a = (frame / durationInFrames) * TAU;
  const g = useToon();
  const C = ({ coin: Coin, glass: Glass, gas: Gas, notes: Notes, kettle: Kettle, vada: Vada, milk: Milk, packet: Packet, grinder: Grinder, idli: Idli } as Record<string, React.FC<M>>)[model] ?? Coin;
  return <ThreeCanvas width={width} height={height} linear flat gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }} camera={{ position: [0, 0, 6.2], fov: 50 }} style={{ background: "transparent" }}>
    <ambientLight intensity={0.85} />
    <directionalLight position={[-4, 7, 6]} intensity={2.5} />
    <directionalLight position={[6, 1, -5]} intensity={1.5} color="#FFE3B0" />
    <C a={a} g={g} />
  </ThreeCanvas>;
};
