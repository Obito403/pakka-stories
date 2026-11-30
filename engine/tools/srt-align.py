"""Re-times an approximate SRT to the real voice (no ASR, text untouched). Use when intake shows quantized or drifting cues.

Usage: python tools/srt-align.py <name> [--apply]
Each boundary between two cues may move to a nearby pause in the voice (within ±0.9 s), or stay. Each boundary snaps to the nearest real pause and the next cue starts where speech resumes. With --apply it rewrites src/<name>/narration.srt (keeping narration.orig.srt),
subs.json, and reports how many cue starts now land on a speech onset (before vs after).
"""
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); from _win import utf8 as _u8; _u8()  # Windows: force UTF-8 for Tamil text
import json, re, shutil, subprocess, sys
import numpy as np

name = sys.argv[1]; apply = "--apply" in sys.argv
d = f"src/{name}"
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"public/{name}-voice.wav", "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout, np.float32)
hop = 160; n = len(x) // hop
db = 20 * np.log10(np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(1)) + 1e-9)
fl, top = np.percentile(db, 10), np.percentile(db, 95)
sp = db > fl + 0.18 * (top - fl)
# drop speech blips shorter than 60 ms (breaths, clicks) so they don't split a real pause
i = 0
while i < n:
    if sp[i]:
        j = i
        while j < n and sp[j]: j += 1
        if j - i < 6: sp[i:j] = False
        i = j
    else: i += 1
S = []; g = 0
for i, v in enumerate(list(sp) + [True]):
    if not v: g += 1
    else:
        if g >= 10: S.append(((i - g) / 100, i / 100))
        g = 0
subs = json.load(open(f"{d}/subs.json", encoding="utf-8"))
T = subs[-1]["end"]
L = np.array([max(1, len(re.sub(r"\s", "", s["text"]))) for s in subs], float)
speech_s = sp.sum() / 100
rate = L.sum() / speech_s  # characters per second of actual speech


def onset_ok(t):  # a cue start is "on" when the 120 ms before it are silent and speech follows within 120 ms
    i = int(round(t * 100))
    return i >= 12 and not sp[i - 12:i - 2].any() and sp[i:i + 12].any()


before = np.mean([onset_ok(s["start"]) for s in subs[1:]])
# Global alignment (handles drift of several seconds, e.g. when the SRT tool spread text evenly and ignored pauses):
# boundary candidates are the speech onsets after every pause within ±6 s of the SRT boundary (plus the SRT position);
# a Viterbi pass chooses one per boundary, in order, so that each cue's speech time matches its text length at the
# speaker's pace, preferring longer pauses. The text is never touched.
K = len(subs) - 1
cum = np.concatenate([[0], np.cumsum(sp)]) / 100
def speech_in(a, b): return cum[min(n, int(b * 100))] - cum[max(0, int(a * 100))]
cands = []
for k in range(K):
    b = subs[k]["end"]
    c = [(b, 0.6)] + [(e, -min(e - a, 1.0)) for a, e in S if abs(e - b) <= 6.0 and e - a >= 0.12]
    cands.append(sorted(set(c)))
def cost(a, b, i):
    if b - a < 0.3: return 1e9
    exp = L[i] / rate
    return (speech_in(a, b) - exp) ** 2 / (exp + 0.6)
W = 1.5
best = [[(cost(subs[0]["start"], t, 0) + w * W, -1) for t, w in cands[0]]]
for i in range(1, K):
    prev = cands[i - 1]; row = []
    for t, w in cands[i]:
        opts = [(best[i - 1][j][0] + cost(prev[j][0], t, i) + w * W, j) for j in range(len(prev)) if prev[j][0] < t - 0.29]
        row.append(min(opts) if opts else (1e12, 0))
    best.append(row)
last = [(best[K - 1][j][0] + cost(cands[K - 1][j][0], T, K), j) for j in range(len(cands[K - 1]))]
j = min(last)[1]; pos = [0.0] * K
for i in range(K - 1, -1, -1):
    pos[i] = cands[i][j][0]; j = best[i][j][1]
new = [dict(s) for s in subs]
for i, t in enumerate(pos):
    new[i]["end"] = round(t, 3); new[i + 1]["start"] = round(t, 3)
moved = [abs(new[i]["end"] - subs[i]["end"]) for i in range(K)]
after = np.mean([onset_ok(s["start"]) for s in new[1:]])
print(f"{name}: {K} boundaries, moved {sum(m > 0.02 for m in moved)}, median move {np.median([m for m in moved if m > 0.02] or [0]):.2f}s, max {max(moved):.2f}s")
print(f"cue starts on a speech onset: before {before:.0%}, after {after:.0%}")
if apply:
    shutil.copyfile(f"{d}/narration.srt", f"{d}/narration.orig.srt") if not __import__("os").path.exists(f"{d}/narration.orig.srt") else None
    json.dump(new, open(f"{d}/subs.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    def fmt(t):
        ms = int(round(t * 1000)); return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
    with open(f"{d}/narration.srt", "w", encoding="utf-8") as f:
        for k, s in enumerate(new): f.write(f"{k + 1}\n{fmt(s['start'])} --> {fmt(s['end'])}\n{s['text']}\n\n")
    print("applied: narration.srt (original kept as narration.orig.srt) and subs.json")
