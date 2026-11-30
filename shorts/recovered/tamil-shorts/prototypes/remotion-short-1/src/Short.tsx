// @ts-nocheck
// Short 1 (1+1 FREE) in Remotion: baked 3D depth-layer plates (BG / counter / foreground) + live 2D characters, 2D FX,
// prop sprites and the approved 2D infographic overlay, composited with CSS 3D transforms. No live 3D, no WebGL.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import * as T from "./toon.js";
import { shotAt, camAt, actorsAt, fxAt, worldAt, overlayAt, proj } from "./story.js";
import manifest from "./manifest.json";
import packMeta from "./pack.meta.json";
import { plateH, matrix3d, depthOf } from "./geo";

const SET_X = { shop: 100, godown: 300 };
const REF = { shop: [[0, 1.6, -2.9], [0, 1.0, 0.2], [0, 0.2, 1.8]], godown: [[0, 1.5, -6]] };   // world reference point per plate layer (set-local)
const GRADE = { shop: [1, 0.904, 0.765, 1.2], golden: [1, 0.897, 0.765, 1.22], godown: [1, 0.897, 0.743, 1.2] };   // card tint x light gain, saturation
const Z_SPLIT = -0.3;   // actors/props behind this z (keeper, hand-held pack) sit between BG and counter plates

const Filters = ({ whip }) => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    {Object.entries(GRADE).map(([k, g]) => (
      <filter key={k} id={`cg_${k}`} colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values={`${g[0]} 0 0 0 0  0 ${g[1]} 0 0 0  0 0 ${g[2]} 0 0  0 0 0 1 0`} />
        <feColorMatrix type="saturate" values={`${g[3]}`} />
      </filter>
    ))}
    <filter id="whip"><feGaussianBlur stdDeviation={`${whip * 14} 0`} /></filter>
  </svg>
);

const Card = ({ a, C, light }) => {
  const ref = useRef(null); const s = a.s || 1, p = proj(C, [a.x, a.y, a.z]);
  useLayoutEffect(() => { const c = ref.current; if (!c) return; const g = c.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1200, 2000); g.setTransform(1200 / 600, 0, 0, 2000 / 1000, 0, 0); a.draw(new T.Pen(g)); });
  if (!p) return null; const u = 0.00225 * p.k * s;
  return <canvas ref={ref} width={1200} height={2000} style={{ position: "absolute", left: p.x - 300 * u, top: p.y - 975 * u, width: 600 * u, height: 1000 * u, transform: a.flip ? "scaleX(-1)" : undefined, filter: `url(#cg_${light})` }} />;
};
const Blob = ({ a, C }) => { // soft contact shadow on the floor under a character
  if (a.blob === false || a.y > 0.5) return null; const s = a.s || 1;
  const P = [[-0.475, -0.3], [0.475, -0.3], [0.475, 0.3], [-0.475, 0.3]].map(([dx, dz]) => proj(C, [a.x + dx * s, 0.02, a.z + dz * s])); if (P.some((q) => !q)) return null;
  const xs = P.map((q) => q.x), ys = P.map((q) => q.y), l = Math.min(...xs), r = Math.max(...xs), t = Math.min(...ys), b = Math.max(...ys);
  return <div style={{ position: "absolute", left: l, top: t, width: r - l, height: b - t, background: "radial-gradient(ellipse at center, rgba(20,14,30,0.6) 0%, rgba(20,14,30,0.36) 55%, rgba(20,14,30,0) 100%)" }} />;
};
const Pack = ({ pos, C }) => {
  const p = proj(C, [100 + pos[0], pos[1], pos[2]]); if (!p) return null; const k = p.k / packMeta.ppm, ax = packMeta.anchor[0] * k, ay = packMeta.anchor[1] * k;
  return <Img src={staticFile("sprites/pack.png")} style={{ position: "absolute", left: p.x - ax, top: p.y - ay, width: packMeta.w * k, height: packMeta.h * k, transform: `rotate(${-pos[3]}rad)`, transformOrigin: `${ax}px ${ay}px` }} />;
};
const Overlay = ({ f }) => {
  const ref = useRef(null);
  useLayoutEffect(() => { const c = ref.current; if (!c) return; const g = c.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 1920); overlayAt(f, g); });
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />;
};

export const Short = () => {
  const f = useCurrentFrame(), S = shotAt(f), C = camAt(f), man = manifest[S.id], W = worldAt(f), o = W.o || {};
  const set = SET_X[S.scene], refs = REF[S.scene] || REF.shop;
  const cam0 = man ? { pos: man.cam.pos, look: man.cam.look, fov: man.cam.fov } : null;
  const plate = (L) => { if (!man) return null; const ly = man.layers.find((l) => l.layer === L); if (!ly) return null;
    const d = depthOf(cam0, [set + refs[L][0], refs[L][1], refs[L][2]]), H = plateH(cam0, C, d);
    return <Img key={ly.file} src={staticFile(`plates/${ly.file}`)} style={{ position: "absolute", left: 0, top: 0, width: 1350, height: 2400, transformOrigin: "0 0", transform: matrix3d(H) }} />; };
  const actors = [...actorsAt(f, T), ...fxAt(f, T)];
  const items = actors.map((a, i) => ({ z: a.z, node: [<Blob key={`b${i}`} a={a} C={C} />, <Card key={`c${i}`} a={a} C={C} light={S.light} />] }));
  if (S.scene === "shop" && o.packs) for (const [k, pk] of [["pa", o.packA], ["pb", o.packB]]) items.push({ z: pk[2] + 0.2, node: <Pack key={k} pos={pk} C={C} /> });
  items.sort((x, y) => x.z - y.z);
  const behind = items.filter((x) => x.z < Z_SPLIT), front = items.filter((x) => x.z >= Z_SPLIT);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Audio src={staticFile("mix_final.wav")} />
      <Filters whip={C.whip || 0} />
      <AbsoluteFill style={{ overflow: "hidden", filter: C.whip > 0.01 ? "url(#whip)" : undefined }}>
        {plate(0)}
        {behind.map((x) => x.node)}
        {plate(1)}
        {front.map((x) => x.node)}
        {plate(2)}
      </AbsoluteFill>
      <Overlay f={f} />
    </AbsoluteFill>
  );
};
