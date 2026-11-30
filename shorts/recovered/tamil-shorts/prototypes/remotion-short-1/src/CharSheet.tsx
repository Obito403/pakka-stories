// @ts-nocheck
// Turnaround sheet for checking character angles: straight-on, three-quarter, true side (both directions, four walk phases).
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import * as T from "./toon.js";
import { drawSide } from "./story.js";
import { drawAccessories } from "./accessories.js";
const C = ({ x, y, draw, flip, label }) => { const r = useRef(null);
  useLayoutEffect(() => { const g = r.current.getContext("2d"); g.setTransform(1200 / 600, 0, 0, 2000 / 1000, 0, 0); draw(new T.Pen(g)); });
  return <div style={{ position: "absolute", left: x, top: y, width: 270, height: 750 }}><canvas ref={r} width={1200} height={2000} style={{ width: 270, height: 450, position: "absolute", top: 40, transform: flip ? "scaleX(-1)" : undefined }} /><div style={{ position: "absolute", top: 4, width: 270, textAlign: "center", font: "bold 22px sans-serif", color: "#241726" }}>{label}</div></div>; };
const row = (who, seed, y, expr) => { const f = (facing, look) => (p) => { const o = { seed, noodle: true, expr, L: "hang", R: "hang", facing, look, tilt: 0, lift: 0, bob: 0, blink: 0, headTilt: 0 }; T.characterFront(p, who, o); drawAccessories(p, T, who, o); };
  const s = (phase) => (p) => drawSide(p, T, who, { phase, expr, blink: 0, seed });
  return [<C key="a" x={0} y={y} draw={f(0, 0)} label="front" />, <C key="b" x={270} y={y} draw={f(-1, -0.5)} label="3/4 left" />, <C key="c" x={540} y={y} draw={f(1, 0.6)} label="3/4 right" />,
    <C key="d" x={810} y={y} draw={s(0)} label="side R, step 1" />, <C key="e" x={1080} y={y} draw={s(0.25)} label="side R, step 2" />, <C key="f" x={1350} y={y} draw={s(0.5)} label="side R, step 3" />, <C key="g" x={1620} y={y} flip draw={s(0.1)} label="side L, step 1" />, <C key="h" x={1890} y={y} flip draw={s(0.6)} label="side L, step 2" />]; };
export const CharSheet = () => <AbsoluteFill style={{ background: "#efe6d6" }}>{row("womanCustomer", 12, 20, "smile")}{row("elderShopkeeper", 6, 760, "smile")}</AbsoluteFill>;
