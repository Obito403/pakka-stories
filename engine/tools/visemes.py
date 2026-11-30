"""Per-frame mouth shapes from the voice: 0 silence, 1 wide (bright sounds), 2 round (dark sounds), 3 open (loud vowels).
Usage: python tools/visemes.py <wav> <outdir>   writes <outdir>/visemes.json"""
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); from _win import utf8 as _u8; _u8()  # Windows: force UTF-8 for Tamil text
import json, subprocess, sys
import numpy as np
from scipy.signal import medfilt
wav, out, fps, sr = sys.argv[1], sys.argv[2], 30, 16000
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", wav, "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"], capture_output=True).stdout
x = np.frombuffer(raw, np.float32); hop = sr // fps; n = len(x) // hop
fr = x[: n * hop].reshape(n, hop) * np.hanning(hop)
sp = np.abs(np.fft.rfft(fr, axis=1)); hz = np.fft.rfftfreq(hop, 1 / sr)
e = np.sqrt((fr ** 2).mean(1)); ref = np.percentile(e[e > 1e-4], 90)
c = (sp * hz).sum(1) / np.maximum(sp.sum(1), 1e-9)
voiced = e > ref * 0.12
hi, lo = np.percentile(c[voiced], 68), np.percentile(c[voiced], 30)
s = np.where(~voiced, 0, np.where(c >= hi, 1, np.where(c <= lo, 2, 3)))
s = medfilt(s.astype(float), 3).astype(int)
json.dump([int(v) for v in s], open(f"{out}/visemes.json", "w"), separators=(",", ":"))
print(n, "frames", np.bincount(s, minlength=4).tolist())
