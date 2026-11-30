"""Builds src/story/subs.json (from SRT) and src/story/mouth.json (per-frame voice loudness for lip-sync)."""
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); from _win import utf8 as _u8; _u8()  # Windows: force UTF-8 for Tamil text
import json, re, sys, subprocess
import numpy as np
srt, wav, fps = sys.argv[1], sys.argv[2], 30
out = sys.argv[3] if len(sys.argv) > 3 else "src/story"
def ts(s):
    h, m, r = s.split(":"); sec, ms = r.split(",")
    return int(h) * 3600 + int(m) * 60 + int(sec) + int(ms) / 1000
subs = []
for block in re.split(r"\n\s*\n", open(srt, encoding="utf-8").read().strip()):
    lines = block.strip().splitlines()
    a, b = lines[1].split(" --> ")
    subs.append({"start": round(ts(a), 3), "end": round(ts(b), 3), "text": " ".join(l.strip() for l in lines[2:])})
json.dump(subs, open(f"{out}/subs.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", wav, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
x = np.frombuffer(raw, np.float32); hop = 16000 // fps
n = len(x) // hop
rms = np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(1))
ref = np.percentile(rms[rms > 1e-4], 90)
m = np.clip(rms / ref, 0, 1)
m[m < 0.12] = 0
json.dump([round(float(v), 2) for v in m], open(f"{out}/mouth.json", "w"))
print(len(subs), "subs;", n, "frames;", round(n / fps, 1), "s")
