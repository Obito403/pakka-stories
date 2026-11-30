import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Character, CharacterSpec } from "../characters/Character";
import { FxView, Fx } from "../story/Fx";
import { OverlayView, Overlay } from "../story/Overlays";
import { AnyProp, AnyPropView, AnySet, buildAnySet } from "./sets2";
import { Gfx, GfxView } from "./gfx";
import { Gfx2, GfxView2 } from "./gfx2";
import { BrandSubs, LineSubs } from "./BrandSubs";
import { buildSet5, Set5 } from "./sets5";
import { buildSet6, Set6, PROP6, Prop6, Prop6View } from "./sets6";
import { buildSet7, Set7 } from "./sets7";
import { buildSet4, Set4, PROP4, Prop4, Prop4View } from "./sets4";
import { Gfx3, GfxView3, textW } from "./gfx3";
import { buildSet3, Prop3, Prop3View, PROP3, Set3 } from "./sets3";
import { Sprite, Sprite3DView } from "./Sprite3D";
import { camera, CamKey, CineActor, depth, layerTransform, place, pose, VoiceData } from "./timeline";

// Renderer for the cinematic format. The older StoryVideo stays as it is for completed videos.
export type Transition = { kind: "cut" | "dissolve" | "fade" | "whip" | "wipe"; dur?: number };
export type CineShot = {
  start: number; end: number; set: AnySet | Set3 | Set4 | Set5 | Set6 | Set7; actors?: CineActor[]; props?: (AnyProp | Prop3 | Prop4 | Prop6)[]; gfx?: (Gfx | Gfx2 | Gfx3)[];
  parallax?: number; // depth exaggeration for this shot; default comes from the video
  cam?: CamKey[]; handheld?: number; fx?: Fx[]; sprites?: Sprite[]; overlays?: Overlay[];
  out?: Transition;   // how this shot hands over to the next
  mood?: "warm" | "cool" | "tense" | "none"; // screen-wide colour grade
};
export type CineProps = {
  shots: CineShot[]; subs?: { start: number; end: number; text: string }[]; voice: VoiceData;
  voiceFile: string; bed?: string; bedVolume?: number; cast: Record<string, CharacterSpec>;
  subtitles?: boolean; // off unless a video asks for them
  parallax?: number;   // depth exaggeration: 1 = as designed, 1.4 = clearly stronger layer separation
  subStyle?: "brand" | "line"; // with `subtitles`: Pakka Stories brand subtitles (new videos); absent = the original style
  ink?: boolean;       // outlines on characters, props, story objects and ink-ready sets (from the idli video on)
};

const INK_PX = 2.2, SET_PX = 1.5; // outline thickness in output pixels
const INK_CSS = `.ink-sil *{fill:#2a1a10!important;stroke:#2a1a10!important;opacity:1!important;fill-opacity:1!important;stroke-opacity:1!important}
.ink-sil :not([stroke]){stroke-width:var(--ink)!important;stroke-linejoin:round}
.ink-sil [fill="none"]{fill:none!important}
.ink-sil text,.ink-sil .noink,.ink-sil .soft,.ink-sil foreignObject{display:none}
.inkset :not([stroke]):not(text):not(g):not(.soft):not(.soft *):not(defs):not(stop):not(linearGradient):not(radialGradient){stroke:#2b1d14;stroke-width:var(--setink);stroke-linejoin:round}`;
const Ink: React.FC<{ on?: boolean; w: number; children: React.ReactNode }> = ({ on, w, children }) => on ? <><g className="ink-sil" style={{ ["--ink" as string]: `${w * 2}px` }}>{children}</g>{children}</> : <>{children}</>;
const GRADE = { warm: "#FFB85C", cool: "#4C7CC9", tense: "#7A1F3D" } as const;

const Stage: React.FC<{ shot: CineShot; t: number; frame: number; voice: VoiceData; cast: CineProps["cast"]; offX?: number; px: number; ink?: boolean }> = ({ shot, t, frame, voice, cast, offX = 0, px: videoPx, ink }) => {
  const actors = shot.actors ?? [];
  const cam = camera(shot.cam, t, actors, shot.handheld ?? 0.9);
  cam.x += offX;
  const px = shot.parallax ?? videoPx, D = (d: number) => depth(d, px);
  const layers = buildSet7(shot.set as Set7, frame, t) ?? buildSet6(shot.set as Set6, frame, t) ?? buildSet5(shot.set as Set5, frame, t) ?? buildSet4(shot.set as Set4, frame, t) ?? buildSet3(shot.set as Set3, frame, t) ?? buildAnySet(shot.set as AnySet, frame, t);
  const rain = !!shot.set.rain;
  const frontLine = Math.min(9999, ...layers.filter((l) => l.front).map((l) => l.front!));
  const hiddenBy = (floor: number) => floor <= frontLine && frontLine < 9999;
  const drawActor = (a: CineActor, i: number) => {
    const r = pose(a, t, frame, actors, voice);
    return <g key={i}>
      {rain && !hiddenBy(r.floor) && <g transform={`translate(0 ${2 * r.floor}) scale(1 -1)`} opacity={0.16}><Character c={cast[a.who]} p={r.pose} x={r.x} y={r.y} scale={r.scale} /></g>}
      <Character c={cast[a.who]} p={r.pose} x={r.x} y={r.y} scale={r.scale} ink={ink ? INK_PX / (2.4 * (1 + (cam.z - 1) * D(a.plane ?? 1)) * r.scale) : undefined} />
    </g>;
  };
  // Characters further back stand in their own depth plane, placed between the set layers
  const planes = (lo: number, hi: number) => actors.map((a, i) => ({ a, i })).filter(({ a }) => (a.plane ?? 1) > lo && (a.plane ?? 1) <= hi && (a.plane ?? 1) < 1)
    .map(({ a, i }) => <g key={"p" + i} transform={layerTransform(cam, D(a.plane!))}>{drawActor(a, i)}</g>);
  const backs = layers.filter((l) => l.front === undefined && l.d <= 1), front = layers.filter((l) => l.front !== undefined), fore = layers.filter((l) => l.d > 1);
  const sprites = (shot.sprites ?? []).filter((s) => (s.plane ?? 1) === 1);
  const main = layerTransform(cam, 1);
  const zAt = (d: number) => 1 + (cam.z - 1) * D(d), objInk = INK_PX / (2.4 * zAt(1));
  const inkLayer = (l: { d: number; ink?: boolean }) => (ink && l.ink ? { className: "inkset", style: { ["--setink" as string]: `${SET_PX / (2.4 * zAt(l.d))}px` } } : {});
  // Close-ups: a flat wash over the far layers separates the subject, in place of real depth-of-field blur
  const haze = cam.z > 1.4 ? Math.min(0.32, (cam.z - 1.4) * 0.45) : 0, hazeC = shot.set.time === "night" ? "#191729" : shot.set.time === "dusk" ? "#4A2F45" : "#F3E2C4";
  const grade = shot.mood && shot.mood !== "none" ? GRADE[shot.mood] : undefined;
  return (
    <svg viewBox="0 0 800 450" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      {ink && <style>{INK_CSS}</style>}
      <defs><radialGradient id="vig" cx="50%" cy="48%" r="72%"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.5" /></radialGradient></defs>
      <g transform={cam.rot ? `rotate(${cam.rot} 400 225) translate(400 225) scale(${1 + Math.abs(cam.rot) * 0.035}) translate(-400 -225)` : undefined}>
        {backs.map((l, i) => <React.Fragment key={i}>
          {planes(i ? backs[i - 1].d : -1, l.d)}
          {l.d >= 0.95 && (i === 0 || backs[i - 1].d < 0.95) && haze > 0 && <rect x={-200} y={-200} width={1200} height={850} fill={hazeC} opacity={haze} />}
          <g transform={layerTransform(cam, D(l.d))} {...inkLayer(l)}>{l.node}</g>
        </React.Fragment>)}
        <g transform={main}>
          {shot.props?.map((p, i) => <Ink key={i} on={ink} w={objInk}>{PROP6.includes(p.kind) ? <Prop6View p={p as unknown as Prop6} /> : PROP4.includes(p.kind) ? <Prop4View p={p as unknown as Prop4} /> : PROP3.includes(p.kind) ? <Prop3View p={p as Prop3} f={frame} /> : <AnyPropView p={p as AnyProp} t={t} />}</Ink>)}
          {shot.fx?.filter((e) => e.behind).map((e, i) => <FxView key={"b" + i} e={e} t={t} frame={frame} />)}
          {actors.map((a, i) => ((a.plane ?? 1) === 1 && place(a, t).floor <= frontLine ? drawActor(a, i) : null))}
          {front.map((l, i) => <g key={i} {...inkLayer(l)}>{l.node}</g>)}
          {actors.map((a, i) => ((a.plane ?? 1) === 1 && place(a, t).floor > frontLine ? drawActor(a, i) : null))}
          {shot.fx?.filter((e) => !e.behind).map((e, i) => <FxView key={i} e={e} t={t} frame={frame} />)}
          {shot.gfx?.map((g, i) => <Ink key={"g" + i} on={ink} w={objInk}><GfxView g={g as Gfx} t={t} f={frame} /><GfxView2 g={g as Gfx2} t={t} f={frame} /><GfxView3 g={g as Gfx3} t={t} f={frame} /></Ink>)}
          {sprites.map((s, i) => <Sprite3DView key={i} s={s} t={t} />)}
        </g>
        {fore.map((l, i) => <g key={i} transform={layerTransform(cam, D(l.d))} {...inkLayer(l)}>{l.node}</g>)}
      </g>
      {grade && <rect width={800} height={450} fill={grade} opacity={0.14} />}
      <rect width={800} height={450} fill="url(#vig)" />
    </svg>
  );
};

export const CineVideo: React.FC<CineProps> = ({ shots, subs, voice, voiceFile, bed, bedVolume = 0.7, cast, subtitles = false, subStyle, parallax = 1, ink = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const i0 = shots.findIndex((s) => t >= s.start && t < s.end);
  const i = i0 < 0 ? shots.length - 1 : i0;
  const shot = shots[i];

  // Find a transition around the nearest shot boundary
  let a = i, b = -1, p = 0, kind = "cut" as Transition["kind"];
  const consider = (o: number) => {
    const tr = shots[o]?.out; if (!tr || tr.kind === "cut" || !shots[o + 1]) return;
    const d = tr.dur ?? 0.5, c = shots[o].end;
    if (t >= c - d / 2 && t < c + d / 2) { a = o; b = o + 1; p = (t - (c - d / 2)) / d; kind = tr.kind; }
  };
  consider(i - 1); consider(i);
  const S = (idx: number, offX = 0) => <Stage shot={shots[idx]} t={t} frame={frame} voice={voice} cast={cast} offX={offX} px={parallax} ink={ink} />;
  const ease = p * p * (3 - 2 * p);

  let scene: React.ReactNode = S(i);
  if (b >= 0) {
    if (kind === "dissolve") scene = <>{S(a)}<AbsoluteFill style={{ opacity: ease }}>{S(b)}</AbsoluteFill></>;
    else if (kind === "fade") scene = <>{p < 0.5 ? S(a) : S(b)}<AbsoluteFill style={{ background: "#000", opacity: 1 - Math.abs(p - 0.5) * 2 }} /></>;
    else if (kind === "whip") scene = <>{p < 0.5 ? S(a, ease * ease * 900) : S(b, -(1 - ease) * (1 - ease) * 900)}
      <svg viewBox="0 0 800 450" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} opacity={1 - Math.abs(p - 0.5) * 2}><g fill="#fff" opacity={0.35}>{Array.from({ length: 34 }).map((_, n) => <rect key={n} x={-50} y={(n * 13.3) % 450} width={900} height={2 + (n % 4) * 3} opacity={0.3 + (n % 3) * 0.2} />)}</g></svg></>;
    else if (kind === "wipe") {
      const x = -25 + ease * 150; // slanted edge sweeps left to right, led by a dark passing shape
      scene = <>{S(a)}
        <AbsoluteFill style={{ clipPath: `polygon(0 0, ${x + 12}% 0, ${x - 12}% 100%, 0 100%)` }}>{S(b)}</AbsoluteFill>
        <AbsoluteFill style={{ clipPath: `polygon(${x + 12}% 0, ${x + 21}% 0, ${x - 3}% 100%, ${x - 12}% 100%)`, background: "#1B1410" }} /></>;
    }
  }
  const sub = subtitles && !subStyle ? subs?.find((s) => t >= s.start && t < s.end) : undefined;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
      <Audio src={staticFile(voiceFile)} />
      {bed && <Audio src={staticFile(bed)} volume={bedVolume} />}
      {scene}
      <AbsoluteFill>{shot.overlays?.map((o, n) => <OverlayView key={n} o={o} t={t} start={shot.start} />)}</AbsoluteFill>
      {subtitles && subStyle === "brand" && subs && <BrandSubs subs={subs} t={t} />}
      {subtitles && subStyle === "line" && subs && <LineSubs subs={subs} t={t} widthOf={textW} />}
      {sub && <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 26 }}>
        <div style={{ background: "rgba(0,0,0,0.72)", color: "#fff", fontSize: 38, fontWeight: 700, padding: "8px 26px", borderRadius: 14, fontFamily: "'Noto Sans Tamil', sans-serif", maxWidth: 1700, textAlign: "center", lineHeight: 1.35 }}>{sub.text}</div>
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};
