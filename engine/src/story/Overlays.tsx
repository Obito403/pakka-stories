import React from "react";
import { interpolate, spring } from "remotion";

// All overlay times are absolute seconds in the voiceover. t = current time (s).
export type Overlay =
  | { type: "title"; text: string; sub?: string; color?: string; at?: number }
  | { type: "pops"; items: { at: number; text: string; color?: string; x?: number; y?: number; size?: number }[] }
  | { type: "phone"; items: { at: number; text: string; big?: boolean; color?: string }[]; side?: "left" | "right" }
  | { type: "list"; title: string; items: { at: number; label: string; amount: string; color?: string }[]; total?: { at: number; label: string; amount: string; color?: string } }
  | { type: "bars"; items: { at: number; label: string; value: number; text: string; color: string }[] }
  | { type: "cycle"; items: { at: number; text: string }[]; title?: string }
  | { type: "dabbas"; at: number; labels: string[] }
  | { type: "meter"; steps: { at: number; value: number; label?: string }[]; max?: number }
  | { type: "steps"; title?: string; side?: "left" | "right"; items: { at: number; text: string; color?: string }[] };

const FONT = "'Noto Sans Tamil', 'Noto Sans', sans-serif";
const fps = 30;
const pop = (t: number, at: number) => (t < at ? 0 : spring({ frame: Math.round((t - at) * fps), fps, config: { damping: 11, stiffness: 140 } }));

const Card: React.FC<{ s: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ s, style, children }) => (
  <div style={{ transform: `scale(${s})`, opacity: Math.min(1, s * 1.5), fontFamily: FONT, ...style }}>{children}</div>
);

export const OverlayView: React.FC<{ o: Overlay; t: number; start: number }> = ({ o, t, start }) => {
  if (o.type === "title") {
    const s = pop(t, o.at ?? start + 0.1);
    return (
      <div style={{ position: "absolute", top: 90, width: "100%", display: "flex", justifyContent: "center" }}>
        <Card s={s} style={{ background: o.color ?? "#9C4A2F", border: "6px solid #fff", borderRadius: 28, padding: "18px 56px", textAlign: "center", boxShadow: "0 12px 0 rgba(0,0,0,0.25)" }}>
          <div style={{ color: "#fff", fontSize: 73, fontWeight: 800, lineHeight: 1.25 }}>{o.text}</div>
          {o.sub && <div style={{ color: "#FFE29A", fontSize: 40, fontWeight: 700, marginTop: 6 }}>{o.sub}</div>}
        </Card>
      </div>
    );
  }
  if (o.type === "pops") {
    return <>{o.items.map((it, i) => {
      const s = pop(t, it.at); if (!s) return null;
      return (
        <div key={i} style={{ position: "absolute", left: `${it.x ?? 50}%`, top: `${Math.min(it.y ?? 22, 76)}%`, transform: "translate(-50%,-50%)" }}>
          <Card s={s} style={{ color: it.color ?? "#FFD166", fontSize: (it.size ?? 110) * 0.87, fontWeight: 800, textShadow: "-4px -4px 0 #1a1a1a, 4px -4px 0 #1a1a1a, -4px 4px 0 #1a1a1a, 4px 4px 0 #1a1a1a, 0 -5px 0 #1a1a1a, 0 5px 0 #1a1a1a, -5px 0 0 #1a1a1a, 5px 0 0 #1a1a1a, 0 10px 0 rgba(0,0,0,0.35)", whiteSpace: "nowrap" }}>{it.text}</Card>
        </div>
      );
    })}</>;
  }
  if (o.type === "phone") {
    const s = pop(t, o.items[0]?.at ?? start);
    return (
      <div style={{ position: "absolute", [o.side === "left" ? "left" : "right"]: 150, top: 120 }}>
        <Card s={s} style={{ width: 420, height: 760, background: "#111", borderRadius: 54, padding: 22, boxShadow: "0 20px 0 rgba(0,0,0,0.3)" }}>
          <div style={{ background: "#F4F7FB", borderRadius: 36, height: "100%", padding: "56px 26px", display: "flex", flexDirection: "column", gap: 22 }}>
            {o.items.map((it, i) => {
              const k = pop(t, it.at); if (!k) return null;
              return (
                <div key={i} style={{ transform: `translateY(${(1 - k) * 40}px)`, opacity: k, background: it.big ? "transparent" : "#fff", borderRadius: 20, padding: it.big ? "10px 0" : "18px 20px", boxShadow: it.big ? "none" : "0 3px 10px rgba(0,0,0,0.12)", textAlign: it.big ? "center" : "left",
                  fontSize: it.big ? 66 : 26, fontWeight: it.big ? 800 : 600, color: it.color ?? "#1a1a1a", lineHeight: 1.35 }}>{it.text}</div>
              );
            })}
          </div>
        </Card>
      </div>
    );
  }
  if (o.type === "list") {
    const s = pop(t, o.items[0]?.at ?? start);
    return (
      <div style={{ position: "absolute", right: 110, top: 80 }}>
        <Card s={s} style={{ width: 760, background: "#FFFDF5", borderRadius: 28, padding: "30px 40px", border: "5px solid #1a1a1a", boxShadow: "0 14px 0 rgba(0,0,0,0.25)" }}>
          <div style={{ fontSize: 44, fontWeight: 800, color: "#9C4A2F", marginBottom: 14 }}>{o.title}</div>
          {o.items.map((it, i) => {
            const k = pop(t, it.at); if (!k) return null;
            return (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 38, fontWeight: 700, padding: "8px 0", borderBottom: "2px dashed #ddd", opacity: k, transform: `translateX(${(1 - k) * 60}px)` }}>
                <span>{it.label}</span><span style={{ color: it.color ?? "#C1121F" }}>{it.amount}</span>
              </div>
            );
          })}
          {o.total && pop(t, o.total.at) > 0 && (
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 47, fontWeight: 800, paddingTop: 16, transform: `scale(${pop(t, o.total.at)})` }}>
              <span>{o.total.label}</span><span style={{ color: o.total.color ?? "#C1121F" }}>{o.total.amount}</span>
            </div>
          )}
        </Card>
      </div>
    );
  }
  if (o.type === "bars") {
    const max = Math.max(...o.items.map((i) => i.value));
    return (
      <div style={{ position: "absolute", left: 160, right: 160, top: 120, display: "flex", flexDirection: "column", gap: 40, fontFamily: FONT }}>
        {o.items.map((it, i) => {
          const k = t < it.at ? 0 : interpolate(t - it.at, [0, 1.2], [0, 1], { extrapolateRight: "clamp" });
          if (!k) return null;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 260, fontSize: 42, fontWeight: 800, color: "#fff", textAlign: "right" }}>{it.label}</div>
              <div style={{ height: 90, width: `${(it.value / max) * 62 * k}%`, background: it.color, borderRadius: 18, border: "5px solid #1a1a1a" }} />
              <div style={{ fontSize: 52, fontWeight: 800, color: "#FFD166", opacity: k }}>{it.text}</div>
            </div>
          );
        })}
      </div>
    );
  }
  if (o.type === "cycle") {
    const n = o.items.length, R = 300, cx = 960, cy = 560;
    return (
      <div style={{ position: "absolute", inset: 0, fontFamily: FONT }}>
        {o.title && <div style={{ position: "absolute", top: 40, width: "100%", textAlign: "center", fontSize: 63, fontWeight: 800, color: "#FF6B6B" }}>{o.title}</div>}
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="#FF6B6B" strokeWidth={10} strokeDasharray="30 22" opacity={pop(t, o.items[0].at)} />
        </svg>
        {o.items.map((it, i) => {
          const a = -Math.PI / 2 + (i / n) * Math.PI * 2; const k = pop(t, it.at); if (!k) return null;
          return (
            <div key={i} style={{ position: "absolute", left: cx + Math.cos(a) * R, top: cy + Math.sin(a) * R, transform: `translate(-50%,-50%) scale(${k})`,
              background: "#fff", border: "6px solid #1a1a1a", borderRadius: 26, padding: "16px 34px", fontSize: 44, fontWeight: 800, color: "#C1121F", whiteSpace: "nowrap" }}>{it.text}</div>
          );
        })}
      </div>
    );
  }
  if (o.type === "dabbas") {
    return (
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center", gap: 36, fontFamily: FONT }}>
        {o.labels.map((l, i) => {
          const k = pop(t, o.at + i * 0.9); if (!k) return null;
          return (
            <div key={i} style={{ transform: `scale(${k})`, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 220, height: 40, background: "#B8C2CC", border: "5px solid #1a1a1a", borderRadius: 14 }} />
              <div style={{ width: 200, height: 220, background: "linear-gradient(90deg,#C9D3DC,#F2F5F8 40%,#AEB9C4)", border: "5px solid #1a1a1a", borderTop: "none", borderRadius: "0 0 22px 22px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ background: "#FFF3B0", padding: "8px 10px", fontSize: 30, fontWeight: 800, transform: "rotate(-4deg)", border: "2px solid #c9b458", textAlign: "center", width: 170 }}>{l}</div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
  if (o.type === "meter") {
    // Running "what's left of ₹10" meter, top-right corner
    const cur = [...o.steps].reverse().find((s) => t >= s.at) ?? o.steps[0];
    const max = o.max ?? 10, v = cur.value, neg = v < 0;
    const k = pop(t, cur.at);
    return (
      <div style={{ position: "absolute", right: 60, top: 40, width: 420, background: "#FFFDF5", border: "5px solid #1a1a1a", borderRadius: 24, padding: "14px 22px", fontFamily: FONT, boxShadow: "0 10px 0 rgba(0,0,0,0.25)" }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: "#7A4E35" }}>☕ ₹{max} டீ → மிச்சம்</div>
        <div style={{ fontSize: 66, fontWeight: 800, color: neg ? "#C1121F" : v <= 2 ? "#E76F51" : "#2E8B57", transform: `scale(${0.85 + 0.15 * k})`, transformOrigin: "left center" }}>
          {neg ? "−" : ""}₹{Math.abs(v).toFixed(2)}
        </div>
        <div style={{ height: 22, background: "#eee", borderRadius: 11, border: "3px solid #1a1a1a", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${Math.max(0, v / max) * 100}%`, background: neg ? "#C1121F" : "#F4A261" }} />
        </div>
        {cur.label && <div style={{ fontSize: 28, fontWeight: 700, color: "#555", marginTop: 6 }}>{cur.label}</div>}
      </div>
    );
  }
  if (o.type === "steps") {
    return (
      <div style={{ position: "absolute", [o.side === "right" ? "right" : "left"]: 120, top: 90, display: "flex", flexDirection: "column", alignItems: o.side === "right" ? "flex-end" : "flex-start", gap: 22, fontFamily: FONT }}>
        {o.title && <div style={{ fontSize: 56, fontWeight: 800, color: "#FFD166", marginBottom: 10, background: "rgba(20,20,30,0.78)", padding: "4px 26px", borderRadius: 18 }}>{o.title}</div>}
        {o.items.map((it, i) => {
          const k = pop(t, it.at); if (!k) return null;
          return (
            <div key={i} style={{ transform: `translateX(${(1 - k) * -80}px)`, opacity: k, background: it.color ?? "#fff", border: "5px solid #1a1a1a", borderRadius: 22, padding: "14px 34px", fontSize: 42, fontWeight: 800, color: "#1a1a1a", maxWidth: 1100 }}>{it.text}</div>
          );
        })}
      </div>
    );
  }
  return null;
};
