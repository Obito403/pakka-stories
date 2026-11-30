"""Builds public/bed.wav: generated background music + sound effects (no voice). Uses the GrowKaz audio kit."""
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); from _win import utf8 as _u8; _u8()  # Windows: force UTF-8 for Tamil text
import os, re, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "growkaz-stickman-studio", "audio"))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "growkaz-audio"))  # the kit as bundled in this repo
from music import render_score
from sfx import make
from dsp import SR, write_wav, db, place

VIDEO = sys.argv[1] if len(sys.argv) > 1 else "money"
TOTAL = 549.6
plan = [
    {"start": 0, "end": 23.5, "mood": "playful", "intensity": 0.4},
    {"start": 23.5, "end": 79, "mood": "sad", "intensity": 0.35},
    {"start": 79, "end": 174.4, "mood": "tension", "intensity": 0.3},
    {"start": 174.4, "end": 478.5, "mood": "hopeful", "intensity": 0.3},
    {"start": 478.5, "end": TOTAL, "mood": "hopeful", "intensity": 0.5},
]
SHOTS_FILE, OUT, SEED = "src/story/shots.ts", "public/bed.wav", 3
EXTRA = [(9.6, "ding", -8), (28.7, "hit", -10), (31.2, "blip", -12), (31.6, "blip", -12), (32.0, "blip", -12),
         (95.5, "impact", -12), (98.2, "hit", -12), (116.5, "hit", -12), (124.9, "hit", -12), (131.1, "counter", -12),
         (151, "hit", -12), (153.4, "hit", -10), (392.9, "riser", -14), (399, "impact", -12), (498.2, "ding", -8), (517.5, "shimmer", -10), (545, "stinger", -12)]
SKIP = {38.3, 513.7}
# New videos (opt-in per block): DUCK lowers the music under the voice and lifts it in pauses;
# STEMS also writes <out>-music.wav and <out>-sfx.wav, scaled so music + sfx == the bed exactly.
DUCK, STEMS = False, False

if VIDEO == "tea":
    TOTAL = 587.0
    SHOTS_FILE, OUT, SEED = "src/tea/shots.ts", "public/tea-bed.wav", 7
    plan = [
        {"start": 0, "end": 26.1, "mood": "mystery", "intensity": 0.35},
        {"start": 26.1, "end": 52.9, "mood": "playful", "intensity": 0.35},
        {"start": 52.9, "end": 186.1, "mood": "mystery", "intensity": 0.3},
        {"start": 186.1, "end": 271.9, "mood": "tension", "intensity": 0.3},
        {"start": 271.9, "end": 337.5, "mood": "hopeful", "intensity": 0.3},
        {"start": 337.5, "end": 414, "mood": "sad", "intensity": 0.3},
        {"start": 414, "end": 495.4, "mood": "tension", "intensity": 0.25},
        {"start": 495.4, "end": TOTAL, "mood": "hopeful", "intensity": 0.4},
    ]
    EXTRA = [(6.9, "hit", -10), (48.3, "counter", -12), (78.0, "hit", -12), (97.6, "hit", -12), (113.7, "impact", -14),
             (186.2, "stinger", -10), (200.9, "impact", -12), (206.9, "hit", -10), (274.3, "ding", -10), (312.1, "counter", -12),
             (334.4, "shimmer", -10), (337.5, "rain", -18), (343.0, "rain", -18), (349.0, "rain", -18), (355.0, "rain", -18), (361.0, "rain", -18), (367.0, "rain", -18),
             (412.9, "ding", -10), (518.7, "hit", -10), (581.8, "pop", -8)]
    SKIP = set()

if VIDEO == "tea2":
    import json
    TOTAL = 600.2
    SHOTS_FILE, OUT, SEED = "src/tea2/shots.ts", "public/tea2-bed.wav", 11
    plan = [
        {"start": 0, "end": 37.9, "mood": "mystery", "intensity": 0.35},
        {"start": 37.9, "end": 70.2, "mood": "playful", "intensity": 0.35},
        {"start": 70.2, "end": 215.5, "mood": "mystery", "intensity": 0.3},
        {"start": 215.5, "end": 286.7, "mood": "tension", "intensity": 0.3},
        {"start": 286.7, "end": 352.0, "mood": "hopeful", "intensity": 0.3},
        {"start": 352.0, "end": 431.2, "mood": "sad", "intensity": 0.3},
        {"start": 431.2, "end": 516.3, "mood": "tension", "intensity": 0.25},
        {"start": 516.3, "end": TOTAL, "mood": "hopeful", "intensity": 0.4},
    ]
    c = json.load(open("build/tea2-cues.json"))
    EXTRA = [(t, "pop", -22) for t in c["pops"]] + [(t, "whoosh", -16) for t in c["whooshes"]] + [(t, "counter", -16) for t in c["counters"]]
    EXTRA += [(t, "hit", -12) for t in c["drains"]]
    EXTRA += [(215.6, "stinger", -10), (245.2, "impact", -12), (328.1, "hit", -10), (380.1, "hit", -10), (506.0, "hit", -14), (506.4, "hit", -14),
              (352.0, "rain", -18), (358.0, "rain", -18), (364.0, "rain", -18), (595.0, "ding", -10), (40.4, "shimmer", -14), (348.1, "shimmer", -12)]
    SKIP = set(); SHOTS_FILE = None

if VIDEO == "tea3":
    import json
    TOTAL = 554.0
    SHOTS_FILE, OUT, SEED = None, "public/tea3-bed.wav", 17
    plan = [
        {"start": 0, "end": 14.35, "mood": "mystery", "intensity": 0.35},
        {"start": 14.35, "end": 45.74, "mood": "playful", "intensity": 0.3},
        {"start": 45.74, "end": 92.26, "mood": "mystery", "intensity": 0.3},
        {"start": 92.26, "end": 154.78, "mood": "playful", "intensity": 0.3},
        {"start": 154.78, "end": 187.74, "mood": "tension", "intensity": 0.25},
        {"start": 187.74, "end": 287.04, "mood": "hopeful", "intensity": 0.28},
        {"start": 287.04, "end": 321.83, "mood": "tension", "intensity": 0.25},
        {"start": 321.83, "end": 484.7, "mood": "calm", "intensity": 0.28},
        {"start": 484.7, "end": 529.57, "mood": "hopeful", "intensity": 0.35},
        {"start": 529.57, "end": TOTAL, "mood": "hopeful", "intensity": 0.45},
    ]
    c = json.load(open("build/tea3-cues.json"))
    EXTRA = [tuple(x) for x in c]
    EXTRA += [(85.3, "impact", -16), (143.5, "hit", -14), (171.0, "riser", -20), (171.74, "hit", -14), (298.1, "stinger", -14), (484.7, "shimmer", -16), (495.3, "shimmer", -18), (553.0, "ding", -14)]
    SKIP = set()

if VIDEO == "idli":
    import json
    TOTAL = 480.8
    SHOTS_FILE, OUT, SEED = None, "public/idli-bed.wav", 23
    plan = [
        {"start": 0, "end": 44.92, "mood": "mystery", "intensity": 0.32},
        {"start": 44.92, "end": 67.88, "mood": "sad", "intensity": 0.25},
        {"start": 67.88, "end": 154.28, "mood": "playful", "intensity": 0.3},
        {"start": 154.28, "end": 208.12, "mood": "tension", "intensity": 0.25},
        {"start": 208.12, "end": 237.88, "mood": "playful", "intensity": 0.3},
        {"start": 237.88, "end": 268.75, "mood": "sad", "intensity": 0.28},
        {"start": 268.75, "end": 364.89, "mood": "hopeful", "intensity": 0.3},
        {"start": 364.89, "end": 425.49, "mood": "calm", "intensity": 0.28},
        {"start": 425.49, "end": 445.25, "mood": "sad", "intensity": 0.25},
        {"start": 445.25, "end": TOTAL, "mood": "hopeful", "intensity": 0.45},
    ]
    EXTRA = [tuple(x) for x in json.load(open("build/idli-cues.json"))]
    EXTRA += [(16.96, "hit", -16), (36.0, "riser", -20), (38.2, "hit", -16), (186.0, "impact", -16), (252.6, "hit", -14), (268.75, "shimmer", -16), (330.0, "ding", -16), (445.3, "shimmer", -16), (479.5, "ding", -16)]
    SKIP = set()

if VIDEO == "pipetest":  # pipeline test; the template for new videos: DUCK and STEMS on
    import json
    TOTAL = 41.1
    SHOTS_FILE, OUT, SEED = None, "public/pipetest-bed.wav", 31
    plan = [
        {"start": 0, "end": 7.2, "mood": "mystery", "intensity": 0.35},
        {"start": 7.2, "end": 28.8, "mood": "playful", "intensity": 0.32},
        {"start": 28.8, "end": 36.9, "mood": "tension", "intensity": 0.3},
        {"start": 36.9, "end": TOTAL, "mood": "hopeful", "intensity": 0.4},
    ]
    EXTRA = [tuple(x) for x in json.load(open("build/pipetest-cues.json"))]
    EXTRA += [(4.4, "hit", -16), (14.9, "ding", -14), (28.6, "riser", -20), (35.0, "shimmer", -16)]
    SKIP = set()
    DUCK, STEMS = True, True

if VIDEO == "health":
    import json
    TOTAL = 643.4
    SHOTS_FILE, OUT, SEED = None, "public/health-bed.wav", 41
    plan = [
        {"start": 0, "end": 17.86, "mood": "mystery", "intensity": 0.32},
        {"start": 17.86, "end": 44.34, "mood": "calm", "intensity": 0.28},
        {"start": 44.34, "end": 104.36, "mood": "mystery", "intensity": 0.27},
        {"start": 104.36, "end": 158.58, "mood": "tension", "intensity": 0.24},
        {"start": 158.58, "end": 209.42, "mood": "calm", "intensity": 0.27},
        {"start": 209.42, "end": 269.54, "mood": "sad", "intensity": 0.24},
        {"start": 269.54, "end": 279.64, "mood": "hopeful", "intensity": 0.28},
        {"start": 279.64, "end": 325.25, "mood": "playful", "intensity": 0.26},
        {"start": 325.25, "end": 401.97, "mood": "hopeful", "intensity": 0.3},
        {"start": 401.97, "end": 437.09, "mood": "calm", "intensity": 0.27},
        {"start": 437.09, "end": 520.59, "mood": "playful", "intensity": 0.27},
        {"start": 520.59, "end": 556.73, "mood": "tension", "intensity": 0.24},
        {"start": 556.73, "end": 610.47, "mood": "hopeful", "intensity": 0.3},
        {"start": 610.47, "end": TOTAL, "mood": "hopeful", "intensity": 0.42},
    ]
    EXTRA = [tuple(x) for x in json.load(open("build/health-cues.json"))]
    EXTRA += [(2.88, "hit", -16), (17.4, "riser", -22), (44.3, "impact", -18), (104.3, "impact", -18), (158.5, "hit", -18), (526.2, "impact", -16), (610.4, "shimmer", -16), (636.5, "ding", -16)]
    SKIP = set()
    DUCK, STEMS = True, True

if VIDEO == "sam2":
    import json
    TOTAL = 1253.3
    SHOTS_FILE, OUT, SEED = None, "public/sam2-bed.wav", 53
    plan = [
        {"start": 0, "end": 40.2, "mood": "mystery", "intensity": 0.34},
        {"start": 40.2, "end": 80.6, "mood": "calm", "intensity": 0.27},
        {"start": 80.6, "end": 124.0, "mood": "sad", "intensity": 0.25},
        {"start": 124.0, "end": 149.8, "mood": "playful", "intensity": 0.27},
        {"start": 149.8, "end": 259.2, "mood": "hopeful", "intensity": 0.28},
        {"start": 259.2, "end": 343.7, "mood": "playful", "intensity": 0.28},
        {"start": 343.7, "end": 444.7, "mood": "calm", "intensity": 0.27},
        {"start": 444.7, "end": 511.0, "mood": "hopeful", "intensity": 0.32},
        {"start": 511.0, "end": 583.0, "mood": "tension", "intensity": 0.24},
        {"start": 583.0, "end": 780.0, "mood": "playful", "intensity": 0.28},
        {"start": 780.0, "end": 881.0, "mood": "tension", "intensity": 0.24},
        {"start": 881.0, "end": 956.5, "mood": "hopeful", "intensity": 0.3},
        {"start": 956.5, "end": 1062.4, "mood": "playful", "intensity": 0.28},
        {"start": 1062.4, "end": 1169.2, "mood": "calm", "intensity": 0.27},
        {"start": 1169.2, "end": TOTAL, "mood": "hopeful", "intensity": 0.4},
    ]
    EXTRA = [tuple(x) for x in json.load(open("build/sam2-cues.json"))]
    EXTRA += [(12.8, "hit", -16), (17.9, "impact", -16), (25.0, "shimmer", -16), (80.9, "impact", -18), (197.9, "riser", -22), (259.3, "shimmer", -16), (444.8, "ding", -16), (508.7, "hit", -16), (511.2, "impact", -18), (802.7, "impact", -16), (821.4, "hit", -16), (939.4, "shimmer", -16), (1251.0, "ding", -16)]
    SKIP = set()
    DUCK, STEMS = True, True

if VIDEO == "shell":  # coconut-shell investigation: fast, punchy
    import json
    TOTAL = 580.1
    SHOTS_FILE, OUT, SEED = None, "public/shell-bed.wav", 61
    plan = [
        {"start": 0, "end": 35.3, "mood": "mystery", "intensity": 0.36},
        {"start": 35.3, "end": 75.1, "mood": "playful", "intensity": 0.3},
        {"start": 75.1, "end": 139.7, "mood": "playful", "intensity": 0.32},
        {"start": 139.7, "end": 214.6, "mood": "hopeful", "intensity": 0.31},
        {"start": 214.6, "end": 275.2, "mood": "tension", "intensity": 0.27},
        {"start": 275.2, "end": 368.2, "mood": "tension", "intensity": 0.28},
        {"start": 368.2, "end": 449.6, "mood": "mystery", "intensity": 0.3},
        {"start": 449.6, "end": 521.6, "mood": "tension", "intensity": 0.3},
        {"start": 521.6, "end": 557.3, "mood": "hopeful", "intensity": 0.36},
        {"start": 557.3, "end": TOTAL, "mood": "playful", "intensity": 0.36},
    ]
    EXTRA = [tuple(x) for x in json.load(open("build/shell-cues.json"))]
    EXTRA += [(0.8, "impact", -16), (9.7, "hit", -16), (11.6, "impact", -17), (31.4, "riser", -22), (35.4, "hit", -16), (75.2, "shimmer", -16), (139.8, "shimmer", -16), (214.7, "shimmer", -16), (275.3, "shimmer", -16), (368.3, "shimmer", -16), (449.7, "impact", -17), (524.2, "ding", -15), (578.0, "ding", -16)]
    SKIP = set()
    DUCK, STEMS = True, True

if VIDEO == "upi":  # UPI outage explainer (1:39): relatable morning, frustration, tension at the ATM, reflective ending
    import json
    TOTAL = 99.2
    SHOTS_FILE, OUT, SEED = None, "public/upi-bed.wav", 71
    plan = [
        {"start": 0, "end": 5.2, "mood": "playful", "intensity": 0.32},
        {"start": 5.2, "end": 20.1, "mood": "tension", "intensity": 0.28},
        {"start": 20.1, "end": 37.9, "mood": "mystery", "intensity": 0.3},
        {"start": 37.9, "end": 51.5, "mood": "sad", "intensity": 0.28},
        {"start": 51.5, "end": 73.3, "mood": "tension", "intensity": 0.32},
        {"start": 73.3, "end": 84.6, "mood": "mystery", "intensity": 0.28},
        {"start": 84.6, "end": TOTAL, "mood": "hopeful", "intensity": 0.36},
    ]
    EXTRA = [tuple(x) for x in json.load(open("build/upi-cues.json"))]
    EXTRA += [(6.4, "hit", -16), (13.15, "hit", -17), (20.0, "riser", -22), (24.8, "impact", -17), (61.0, "impact", -16), (73.3, "shimmer", -17), (87.2, "ding", -15), (98.1, "ding", -16)]
    SKIP = set()
    DUCK, STEMS = True, True

def score_in_parts(plan, total, seed, limit=650.0, xf=1.5):
    """Long videos: render the score in parts split at mood boundaries (each part fits in memory) and crossfade the joins.
    Videos up to `limit` seconds render in one piece exactly as before."""
    if total <= limit: return render_score(plan, total, seed=seed)
    plan = sorted(plan, key=lambda p: p["start"])
    cuts, last = [], 0.0
    for p in plan:
        if p["start"] - last >= limit * 0.5 and p["start"] - last > 0: cuts.append(p["start"]); last = p["start"]
    bounds = [0.0] + cuts + [total]
    res = None
    for k in range(len(bounds) - 1):
        a, b = bounds[k], bounds[k + 1]
        part = [{**p, "start": max(p["start"], a) - a, "end": min(p["end"], b) - a} for p in plan if p["end"] > a and p["start"] < b]
        y = render_score(part, b - a + (xf if k < len(bounds) - 2 else 0), seed=seed + k).astype(np.float32)
        if res is None:
            res = np.zeros((int(round((total + 0.5) * SR)),) + y.shape[1:], np.float32)
        o = int(round(a * SR)); n = min(len(y), len(res) - o)
        if k == 0: res[o:o + n] += y[:n]
        else:
            f = int(xf * SR); ramp = np.linspace(0, 1, f, dtype=np.float32)
            if y.ndim == 2: ramp = ramp[:, None]
            res[o:o + f] *= (1 - ramp[: len(res[o:o + f])])
            y[:f] *= ramp
            res[o:o + n] += y[:n]
        del y
    return res


out = score_in_parts(plan, TOTAL, SEED) * db(-9)   # keep music well under the voice
if DUCK:
    # sidechain-style ducking from the original voice: -6 dB under speech, +2 dB in clear pauses
    import subprocess
    vpath = f"public/{VIDEO}-voice.wav"
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", vpath, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32)
    hop = SR // 100
    nfr = len(out) // hop + 1
    env = np.zeros(nfr)
    m = min(len(v) // hop, nfr)
    env[:m] = np.sqrt((v[: m * hop].reshape(m, hop) ** 2).mean(1))
    dbv = 20 * np.log10(env + 1e-9)
    act = (dbv > np.percentile(dbv[:m], 10) + 0.2 * (np.percentile(dbv[:m], 95) - np.percentile(dbv[:m], 10))).astype(float)
    g = np.empty(nfr)
    cur = 1.0
    for i in range(nfr):  # fast attack (~60 ms), slow release (~500 ms)
        target = db(-6) if act[i] else db(2)
        k = 0.15 if target < cur else 0.02
        cur += (target - cur) * k
        g[i] = cur
    # apply the gain in 10 s chunks (float32, in place) so long videos fit in memory
    xs = np.arange(nfr) * hop
    for a in range(0, len(out), SR * 10):
        b = min(len(out), a + SR * 10)
        gg = np.interp(np.arange(a, b), xs, g).astype(np.float32)
        if out.ndim == 2: out[a:b] *= gg[:, None]
        else: out[a:b] *= gg
    del v, raw
out = out.astype(np.float32, copy=False)
CH = SR * 10
music = None
if STEMS:  # keep the music on disk (memmap) instead of a second in-memory copy
    music = np.lib.format.open_memmap(f"build/{VIDEO}-music.npy", mode="w+", dtype=np.float32, shape=out.shape)
    for a in range(0, len(out), CH): music[a:a + CH] = out[a:a + CH]

cues = []
if SHOTS_FILE:
    src = open(SHOTS_FILE, encoding="utf-8").read()
    starts = [float(x) for x in re.findall(r"\{ start: ([\d.]+)", src)]
    ats = sorted({float(x) for x in re.findall(r"\bat: ([\d.]+)", src)} - SKIP)
    cues = [(s, "whoosh", -16) for s in starts[1:]] + [(a, "pop", -20) for a in ats]
cues += EXTRA
for at, name, g in cues:
    x = make(name, seed=int(at * 10) % 97) * db(g)
    place(out, x, int(at * SR))
peak = max(float(np.abs(out[a:a + CH]).max()) for a in range(0, len(out), CH))
scale = 0.95 / peak if peak > 0.95 else 1.0


def write_chunked(path, get):
    """16-bit stereo WAV written chunk by chunk (same samples as dsp.write_wav, far less memory)."""
    import wave
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        for a in range(0, len(out), CH):
            x = get(a, min(len(out), a + CH)) * scale
            if x.ndim == 1: x = np.stack([x, x], 1)
            w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())


write_chunked(OUT, lambda a, b: out[a:b])
if STEMS:
    write_chunked(OUT.replace(".wav", "-music.wav"), lambda a, b: np.asarray(music[a:b]))
    write_chunked(OUT.replace(".wav", "-sfx.wav"), lambda a, b: out[a:b] - np.asarray(music[a:b]))
print(OUT, round(len(out) / SR, 1), "s,", len(cues), "sfx cues", "(ducked)" if DUCK else "", "(+stems)" if STEMS else "")
