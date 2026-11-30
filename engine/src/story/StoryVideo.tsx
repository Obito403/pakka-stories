import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Character, CharacterSpec, Pose } from "../characters/Character";
import { Room, TeaShop, AutoStand, Studio, Auto, StreetBackground, TeaStall } from "./Sets";
import { OverlayView } from "./Overlays";
import { FxView } from "./Fx";
import type { Actor, Shot } from "./shots";

// Generic story renderer used by every video. Each video supplies its shots, subtitles, lip-sync data, audio and cast.
export type StoryProps = {
  shots: Shot[]; subs: { start: number; end: number; text: string }[]; mouth: number[];
  voice: string; bed: string; bedVolume?: number; cast: Record<string, CharacterSpec>;
};

const SetView: React.FC<{ shot: Shot; frame: number }> = ({ shot, frame }) => {
  switch (shot.set) {
    case "room": return <Room />;
    case "roomNight": return <Room morning={false} wall="#E9C99A" />;
    case "tea": return <TeaShop />;
    case "teaStall": return <TeaStall frame={frame} />;
    case "teaRain": return <TeaStall frame={frame} rain />;
    case "street": return <StreetBackground frame={frame} />;
    case "auto": return <AutoStand />;
    case "studioRed": return <Studio color="#4A1420" />;
    case "studioGreen": return <Studio color="#12382A" />;
    default: return <Studio />;
  }
};

const hash = (s: string) => [...s].reduce((a, c) => a + c.charCodeAt(0), 0);

const ActorView: React.FC<{ a: Actor; t: number; frame: number; spec: CharacterSpec; mouth: number[] }> = ({ a, t, frame, spec, mouth }) => {
  const scale = a.scale ?? 1.3;
  const y = (a.floor ?? 440) - 276 * scale;
  const off = hash(a.who) % 90;
  let x = a.x; let walk: number | undefined;
  if (a.walkIn) {
    const { from, at, dur } = a.walkIn;
    x = interpolate(t, [at, at + dur], [from, a.x], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    if (t > at - 0.01 && t < at + dur) walk = frame * 0.35;
  }
  if (a.moveTo) {
    const { x: tx, at, dur } = a.moveTo;
    x = interpolate(t, [at, at + dur], [a.x, tx], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    if (t > at && t < at + dur) walk = frame * 0.35;
  }
  let act = a.act;
  if (a.acts) for (const [at, g] of a.acts) if (t >= at) act = g;
  let mood = a.mood;
  if (a.moods) for (const [at, m] of a.moods) if (t >= at) mood = m;
  const speaking = a.speak?.some(([s, e]) => t >= s && t < e);
  const bt = (frame + off) % 95;
  const still = walk === undefined;
  const p: Pose = {
    blink: bt < 3 ? 1 - Math.abs(bt - 1.5) / 1.5 : 0,
    talk: speaking ? mouth[frame] ?? 0 : 0,
    walk, mood: speaking ? undefined : mood,
    phone: still ? a.phone : undefined, cash: still ? a.cash : false, cup: still ? a.cup : false,
    facing: a.facing, look: a.look, act: still ? act : undefined, f: frame,
  };
  const breathe = still ? Math.sin((frame + off * 3) / 22) * 1.2 : 0;
  return <Character c={spec} p={p} x={x} y={y + breathe} scale={scale} />;
};

export const StoryVideo: React.FC<StoryProps> = ({ shots, subs, mouth, voice, bed, bedVolume = 0.7, cast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shot = shots.find((s) => t >= s.start && t < s.end) ?? shots[shots.length - 1];
  const local = t - shot.start, len = shot.end - shot.start;
  const zoom = 1 + (shot.zoom ?? 0.05) * (local / len);
  const enter = interpolate(local, [0, 0.25], [1.06, 1], { extrapolateRight: "clamp" });
  const fade = interpolate(local, [0, 0.2], [0, 1], { extrapolateRight: "clamp" });
  const sub = subs.find((s) => t >= s.start && t < s.end);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile(voice)} />
      <Audio src={staticFile(bed)} volume={bedVolume} />
      <AbsoluteFill style={{ opacity: fade, transform: `scale(${zoom * enter})` }}>
        <svg viewBox="0 0 800 450" style={{ width: "100%", height: "100%" }}>
          <SetView shot={shot} frame={frame} />
          {shot.auto && <Auto x={shot.auto.x} y={345 - 126 * (shot.auto.s ?? 1)} s={shot.auto.s} />}
          {shot.fx?.filter((e) => e.behind).map((e, i) => <FxView key={"b" + i} e={e} t={t} frame={frame} />)}
          {shot.actors?.map((a, i) => <ActorView key={i} a={a} t={t} frame={frame} spec={cast[a.who]} mouth={mouth} />)}
          {shot.fx?.filter((e) => !e.behind).map((e, i) => <FxView key={i} e={e} t={t} frame={frame} />)}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: fade }}>
        {shot.overlays?.map((o, i) => <OverlayView key={i} o={o} t={t} start={shot.start} />)}
      </AbsoluteFill>
      {sub && (
        <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 26 }}>
          <div style={{ background: "rgba(0,0,0,0.72)", color: "#fff", fontSize: 38, fontWeight: 700, padding: "8px 26px", borderRadius: 14,
            fontFamily: "'Noto Sans Tamil', sans-serif", maxWidth: 1700, textAlign: "center", lineHeight: 1.35 }}>{sub.text}</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
