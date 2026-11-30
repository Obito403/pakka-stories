"""Automatic technical QA of a rendered video. Run it on the real export before delivery.

Usage: python tools/qa.py <name> <video.mp4> [stemsDir] [--start=S]
  --start=S  the mp4 is a test excerpt that begins S seconds into the voice-over (pipeline tests)
Checks: 1920x1080, 30 fps, H.264 yuv420p tagged BT.709 (primaries, transfer, matrix, limited range) + audio, full decode, frame count, duration vs voice, black frames,
long frozen stretches, voice sync and completeness (correlation in windows across the whole file),
loudness and true peak, music/SFX margin under speech (needs stems), mix dropouts,
subtitles (subs.json matches the authoritative SRT; brand subtitles switched on; cue timing vs the voice via
srt_timing.py), font coverage of all on-screen text (font_check.py), stems present and aligned.
Writes build/<name>-qa.json. Exit 1 if any check FAILs. Visual review of stills is still needed: this
script cannot judge story, acting or text placement.
"""
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); from _win import utf8 as _u8; _u8()  # Windows: force UTF-8 for Tamil text
import json, os, re, subprocess, sys
import numpy as np

args = [a for a in sys.argv[1:] if not a.startswith("--")]
if len(args) < 2:
    sys.exit(__doc__)
name, video = args[0], args[1]
stems = args[2] if len(args) > 2 else None
start = next((float(a.split("=")[1]) for a in sys.argv if a.startswith("--start=")), 0.0)
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
res = []


def check(label, ok, detail, warn=False):
    res.append({"check": label, "result": "PASS" if ok else ("WARN" if warn else "FAIL"), "detail": detail})


def sh(cmd):
    return subprocess.run(cmd, capture_output=True)


def pcm(path, sr=16000, ss=None, t=None):
    cmd = ["ffmpeg", "-v", "error"] + (["-ss", str(ss)] if ss is not None else []) + ["-i", path] + (["-t", str(t)] if t else []) + ["-f", "f32le", "-ac", "1", "-ar", str(sr), "-"]
    return np.frombuffer(sh(cmd).stdout, np.float32)


p = json.loads(sh(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", video]).stdout or "{}")
vs = [s for s in p.get("streams", []) if s["codec_type"] == "video"]
au = [s for s in p.get("streams", []) if s["codec_type"] == "audio"]
v = vs[0] if vs else {}
check("valid mp4 with video + audio", bool(vs and au) and "mp4" in p.get("format", {}).get("format_name", ""), f"{p.get('format', {}).get('format_name')}, {len(vs)} video, {len(au)} audio")
check("native 1920x1080", (v.get("width"), v.get("height")) == (1920, 1080), f"{v.get('width')}x{v.get('height')}")
check("30 fps", v.get("r_frame_rate") == "30/1" and v.get("avg_frame_rate") == "30/1", f"{v.get('r_frame_rate')} / {v.get('avg_frame_rate')}")
root = open("src/Root.tsx", encoding="utf-8").read()
native = "--scale" not in open("tools/cine_render.py", encoding="utf-8").read()
check("rendered natively at 1080p (composition 1920x1080, no --scale)", native and bool(re.search(r'width=\{1920\} height=\{1080\}', root)), "render settings checked; an upscale cannot be detected from pixels alone")
check("H.264 yuv420p", v.get("codec_name") == "h264" and v.get("pix_fmt") == "yuv420p", f"{v.get('codec_name')} {v.get('pix_fmt')}")
col = {k: v.get(k, "unknown") for k in ("color_primaries", "color_transfer", "color_space", "color_range")}
check("BT.709 colour tags (primaries, transfer, matrix, tv range)", col == {"color_primaries": "bt709", "color_transfer": "bt709", "color_space": "bt709", "color_range": "tv"},
      " ".join(f"{k}={x}" for k, x in col.items()) + ("" if col["color_space"] == "bt709" else ": re-render with tools/cine_render.py"))
vdur = float(p.get("format", {}).get("duration", 0))
nfr = int(sh(["ffprobe", "-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", video]).stdout.strip().strip(b",") or 0)
voice = f"public/{name}-voice.wav"
vodur = float(sh(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", voice]).stdout or 0)
check("frame count matches duration", abs(nfr / 30 - vdur) < 0.1, f"{nfr} frames, {vdur:.2f}s")
if not start:
    check("complete duration vs voice-over", vdur >= vodur - 0.05 and vdur - vodur < 1.5, f"video {vdur:.2f}s, voice {vodur:.2f}s")
dec = sh(["ffmpeg", "-v", "error", "-i", video, "-f", "null", "-"]).stderr.decode().strip()
check("decodes without errors", not dec, dec[:200] or "clean")

# black frames (a 0.7 s fade transition is allowed) and long frozen stretches
bd = sh(["ffmpeg", "-i", video, "-vf", "blackdetect=d=0.8:pix_th=0.08", "-an", "-f", "null", "-"]).stderr.decode()
blacks = re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", bd)
check("no black frames", not blacks, f"{len(blacks)} black stretches {blacks[:5]}")
fz = sh(["ffmpeg", "-i", video, "-vf", "scale=480:-2,freezedetect=n=0.0008:d=10", "-an", "-f", "null", "-"]).stderr.decode()
frozen = re.findall(r"freeze_start: ([\d.]+)", fz)
check("no frozen 10 s stretches", not frozen, f"{len(frozen)} at {frozen[:5]}", warn=True)

# voice sync: cross-correlate windows of the mix against the original voice
mix = pcm(video)
vo = pcm(voice, ss=start or None, t=vdur if start else None)
n = min(len(mix), len(vo))
W = 16000 * 6
lags, cors = [], []
R = 16000  # search +-1 s
for c in np.linspace(R + W, max(R + W, n - W - R), 7).astype(int):
    a, b = mix[c: c + W], vo[c - R: c + W + R]
    if len(a) < W or len(b) < W + 2 * R or np.std(a) < 1e-4:
        continue
    cc = np.correlate(b, a, "valid")
    k = int(np.argmax(cc))
    lags.append(round((R - k) / 16, 1))  # >0: the voice in the mix is late
    seg = vo[c + k - R: c + k - R + W]
    cors.append(float(np.corrcoef(a, seg)[0, 1]))
check("voice in sync (lag within 1 frame)", bool(lags) and max(abs(x) for x in lags) <= 33, f"lags ms {lags}")
check("voice intact (correlation with original)", bool(cors) and min(cors) > 0.85, f"corr {[round(c, 3) for c in cors]}")

# loudness and true peak
eb = sh(["ffmpeg", "-nostats", "-i", video, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr.decode()
I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", eb)[-1]) if "LUFS" in eb else 0
tp = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", eb)
tp = float(tp[-1]) if tp else 0
check("loudness -18..-13 LUFS", -18 <= I <= -13, f"{I} LUFS")
check("no clipping (true peak below -1 dBTP)", tp < -1, f"{tp} dBTP")

# dropouts: the mix should never fall silent for long while music is meant to run
sd = sh(["ffmpeg", "-i", video, "-af", "silencedetect=n=-55dB:d=1.5", "-vn", "-f", "null", "-"]).stderr.decode()
sil = re.findall(r"silence_start: ([\d.]+)", sd)
check("no audio dropouts (1.5 s below -55 dB)", not sil, f"{sil[:5]}", warn=True)

# stems
if stems:
    have = {s: os.path.join(stems, f"{name}-{s}.wav") for s in ("voice", "music", "sfx")}
    missing = [s for s, f in have.items() if not os.path.exists(f)]
    check("separate stems (voice, music, sfx)", not missing, f"missing {missing}" if missing else "all present")
    if not missing:
        same = __import__("filecmp").cmp(have["voice"], voice, shallow=False)
        check("voice stem is the untouched original", same, "bit-exact" if same else "differs")
        mu = pcm(have["music"]) + pcm(have["sfx"])[: len(pcm(have["music"]))]
        vf = pcm(voice)
        m = min(len(mu), len(vf)) // 1600 * 1600
        er = lambda x: 20 * np.log10(np.sqrt((x[:m].reshape(-1, 1600) ** 2).mean(1)) + 1e-9)
        ev, em = er(vf), er(mu)
        sp = ev > np.percentile(ev, 30)
        margin = float(np.median(ev[sp] - em[sp]))
        check("music + SFX sit under the voice (>= 10 dB)", margin >= 10, f"median margin {margin:.1f} dB in speech")

# subtitles
try:
    subs = json.load(open(f"src/{name}/subs.json", encoding="utf-8"))
    srt = open(f"src/{name}/narration.srt", encoding="utf-8").read().strip()
    blocks = [b.split("\n") for b in re.split(r"\n\s*\n", srt)]
    same = len(blocks) == len(subs) and all(" ".join(x.strip() for x in b[2:]) == s["text"] for b, s in zip(blocks, subs))
    check("subtitle text = authoritative SRT", same, f"{len(subs)} cues vs {len(blocks)} SRT blocks")
    ov = [i for i in range(1, len(subs)) if subs[i]["start"] < subs[i - 1]["end"] - 0.01]
    check("no overlapping or duplicated cues", not ov and len({(s["start"], s["text"]) for s in subs}) == len(subs), f"overlaps at {ov[:5]}")
    comp = "".join(open(os.path.join(f"src/{name}", f), encoding="utf-8").read() for f in os.listdir(f"src/{name}") if f.endswith(".tsx"))
    check("brand subtitles switched on", "subtitles" in comp and ('subStyle="brand"' in comp or 'subStyle="line"' in comp), "CineVideo subtitles + subStyle brand/line")
except FileNotFoundError as e:
    check("subtitle files", False, str(e))

# subtitle timing vs the voice, and Tamil glyph coverage (tools/srt_timing.py, tools/font_check.py)
try:
    import srt_timing, font_check
    st = srt_timing.check(name)
    check("subtitle timing matches the voice", st["ok"], "; ".join(st["problems"] + [st["detail"]]))
    miss, syms, nt = font_check.check(name)
    check("every character is in the bundled fonts", nt > 0 and not miss, f"missing {' '.join(k.split()[1] + ' ' + k.split()[0] for k in miss)}" if miss else f"{nt} strings covered")
    if syms:
        check("symbols/emoji use a system fallback font", False, "".join(k.split()[1] for k in syms) + " (check them in the stills)", warn=True)
except (FileNotFoundError, ImportError) as e:
    check("subtitle timing / font coverage", False, f"{type(e).__name__}: {e}")

json.dump({"name": name, "video": video, "results": res}, open(f"build/{name}-qa.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for r in res:
    print(f"{r['result']:4}  {r['check']}: {r['detail']}")
fails = [r for r in res if r["result"] == "FAIL"]
print("QA:", "FAIL" if fails else "PASS", f"({len(fails)} failed, {sum(r['result'] == 'WARN' for r in res)} warnings)")
sys.exit(1 if fails else 0)
