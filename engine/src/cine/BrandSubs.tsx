import React from "react";
import { AbsoluteFill } from "remotion";

// Pakka Stories burned-in subtitles (opt-in via `subStyle="brand"` on CineVideo).
// The SRT text is shown exactly as supplied; only its timing decides when it shows.
// Midnight Navy panel, Warm Ivory text, a thin Champagne Gold rule; sized for phone viewing.
export const BRAND = { navy: "#101827", gold: "#D6AE62", ivory: "#F5F0E6" };
export const SUB_BAND = { bottom: 46, height: 150 }; // px at 1080p kept for subtitles (layout tools can reserve it)

export const BrandSubs: React.FC<{ subs: { start: number; end: number; text: string }[]; t: number }> = ({ subs, t }) => {
  const s = subs.find((x) => t >= x.start && t < x.end);
  if (!s) return null;
  // short fade so cues do not pop; never longer than a fifth of the cue
  const f = Math.min(0.12, (s.end - s.start) / 5);
  const o = Math.min(1, (t - s.start) / f, (s.end - t) / f);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: SUB_BAND.bottom, pointerEvents: "none" }}>
      <div style={{
        opacity: o, maxWidth: 1480, padding: "10px 30px 12px", borderRadius: 12,
        background: "rgba(16,24,39,0.84)", borderBottom: `3px solid ${BRAND.gold}`,
        color: BRAND.ivory, fontFamily: "'Noto Sans Tamil', 'Noto Sans', sans-serif", fontWeight: 700,
        fontSize: 46, lineHeight: 1.38, textAlign: "center", whiteSpace: "pre-line",
        textWrap: "balance" as React.CSSProperties["textWrap"], letterSpacing: 0.2,
        textShadow: "0 2px 3px rgba(0,0,0,0.55)",
      }}>{s.text}</div>
    </AbsoluteFill>
  );
};

// One-line "pop" subtitles (opt-in via subStyle="line", from the health video fixes): each SRT cue is split into single
// lines that fit the width (measured text widths), each line gets a share of the cue time by length, and its words pop
// in one by one as they would be spoken; the current word is gold. The SRT wording is unchanged, only line breaks differ.
export const LINE = { size: 36, maxW: 1360, bottom: 40 };
type Sub = { start: number; end: number; text: string };
const chunksOf = (s: Sub, w: (t: string) => number): { start: number; end: number; words: string[] }[] => {
  const words = s.text.split(/\s+/).filter(Boolean), lines: string[][] = [];
  let cur: string[] = [];
  for (const wd of words) { const next = [...cur, wd].join(" "); if (cur.length && w(next) > LINE.maxW) { lines.push(cur); cur = [wd]; } else cur.push(wd); }
  if (cur.length) lines.push(cur);
  // avoid a lonely last word: move one word down when the last line has a single short word
  if (lines.length > 1 && lines[lines.length - 1].length === 1 && lines[lines.length - 2].length > 2) lines[lines.length - 1].unshift(lines[lines.length - 2].pop()!);
  const len = lines.map((l) => l.join(" ").length), tot = len.reduce((a, b) => a + b, 0), dur = s.end - s.start;
  let t0 = s.start;
  return lines.map((l, i) => { const d = (dur * len[i]) / tot, c = { start: t0, end: t0 + d, words: l }; t0 += d; return c; });
};
export const LineSubs: React.FC<{ subs: Sub[]; t: number; widthOf: (text: string, px: number) => number }> = ({ subs, t, widthOf }) => {
  const s = subs.find((x) => t >= x.start && t < x.end);
  if (!s) return null;
  const w = (txt: string) => { const ws = txt.split(" "); return ws.reduce((a, x) => a + widthOf(x, LINE.size), 0) + (ws.length - 1) * LINE.size * 0.26; };
  const c = chunksOf(s, w).find((x) => t >= x.start && t < x.end);
  if (!c) return null;
  const dur = c.end - c.start, total = c.words.join(" ").length;
  let acc = 0;
  const shown = c.words.map((wd) => { const at = c.start + dur * 0.85 * (acc / Math.max(1, total)); acc += wd.length + 1; return { wd, at }; });
  const cur = shown.filter((x) => t >= x.at).length - 1;
  const fullW = w(c.words.join(" "));
  const boxO = Math.min(1, (t - c.start) / 0.08, (c.end - t) / 0.08);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: LINE.bottom, pointerEvents: "none" }}>
      <div style={{ opacity: boxO, width: fullW + 44, padding: "6px 22px 8px", borderRadius: 10, background: "rgba(16,24,39,0.82)", borderBottom: `2px solid ${BRAND.gold}`,
        fontFamily: "'Noto Sans Tamil', 'Noto Sans', sans-serif", fontWeight: 700, fontSize: LINE.size, lineHeight: 1.3, whiteSpace: "nowrap", textAlign: "left" }}>
        {shown.map(({ wd, at }, i) => {
          const k = Math.max(0, Math.min(1, (t - at) / 0.12));
          return <span key={i} style={{ display: "inline-block", marginRight: i < shown.length - 1 ? LINE.size * 0.26 : 0, opacity: k, transform: `translateY(${(1 - k) * 8}px) scale(${0.85 + 0.15 * k})`,
            color: i === cur ? BRAND.gold : BRAND.ivory, textShadow: "0 2px 3px rgba(0,0,0,0.55)" }}>{wd}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};
