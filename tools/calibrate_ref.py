"""OPTIONAL, ONE-TIME reference-video calibration for Pakka Stories.

Measures the pacing, loudness, colour and motion of a reference video you like (for example the approved master
"Video 1.mp4" for long-form, or a Short you admire) and stores the numbers as house targets. Nothing is copied from the
reference: only statistics. Run it once; after that the skill reads calibration/active.json automatically. If you never
run it, the built-in defaults from STYLE_BIBLE / MISTAKES_AND_QC.md are used.

Usage (from the skill folder, Windows PowerShell or any shell):
  python tools/calibrate_ref.py <reference.mp4> [--kind long|short] [--name master]      measure + save + make active
  python tools/calibrate_ref.py --compare <our_render.mp4> [--name master]               compare a render to the targets
  python tools/calibrate_ref.py --show                                                    print the active targets

Writes calibration/<name>.json, calibration/<name>_palette.png and calibration/active.json (a copy of the chosen one).
Needs: ffmpeg + ffprobe on PATH, numpy, pillow (installed by setup.ps1)."""
import json, os, re, shutil, subprocess, sys
import numpy as np

if not sys.flags.utf8_mode and os.environ.get("PAKKA_UTF8_CHILD") != "1":
    sys.exit(subprocess.run([sys.executable, "-X", "utf8"] + sys.argv, env=dict(os.environ, PAKKA_UTF8_CHILD="1")).returncode)

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CAL = os.path.join(ROOT, "calibration")
DEFAULTS = {  # house standard when no calibration exists (from the Style Bible + owner reviews)
    "long": {"avg_shot_s": 5.0, "cuts_per_min": 12, "lufs": -16.0, "true_peak_db": -2.0, "lra": 8.0, "fps": 30, "w": 1920, "h": 1080},
    "short": {"avg_shot_s": 1.8, "cuts_per_min": 33, "lufs": -14.0, "true_peak_db": -1.5, "lra": 6.0, "fps": 30, "w": 1080, "h": 1920},
}


def exe(n):
    p = shutil.which(n) or shutil.which(n + ".exe")
    if not p: sys.exit(f"ERROR: {n} not found. Run setup.ps1 first.")
    return p


def ff(args):
    return subprocess.run([exe("ffmpeg"), "-hide_banner", "-nostats"] + args, capture_output=True, text=True, encoding="utf-8", errors="replace").stderr


def probe(v):
    r = subprocess.run([exe("ffprobe"), "-v", "error", "-show_streams", "-show_format", "-of", "json", v], capture_output=True, text=True, encoding="utf-8")
    d = json.loads(r.stdout or "{}"); vs = next((s for s in d.get("streams", []) if s.get("codec_type") == "video"), {})
    num, den = (vs.get("r_frame_rate", "30/1").split("/") + ["1"])[:2]
    return {"w": vs.get("width"), "h": vs.get("height"), "fps": round(float(num) / float(den or 1), 3),
            "duration_s": round(float(d.get("format", {}).get("duration", 0)), 2)}


def measure(v):
    info = probe(v); dur = info["duration_s"] or 1
    # 1. cuts: scene-change score per frame on a small copy (fast on CPU)
    s = ff(["-i", v, "-an", "-vf", "scale=320:-2,select='gt(scene,0.32)',showinfo", "-f", "null", "-"])
    cuts = [float(x) for x in re.findall(r"pts_time:([\d.]+)", s)]
    cuts = [c for i, c in enumerate(cuts) if i == 0 or c - cuts[i - 1] > 0.25]
    edges = [0.0] + cuts + [dur]; shots = np.diff(edges); shots = shots[shots > 0.05]
    # 2. loudness (EBU R128)
    e = ff(["-i", v, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"])
    def last(pat):
        m = re.findall(pat, e); return float(m[-1]) if m else None
    lufs, lra, tp = last(r"I:\s+(-?[\d.]+) LUFS"), last(r"LRA:\s+([\d.]+) LU"), last(r"Peak:\s+(-?[\d.]+) dBFS")
    # 3. colour + motion from 2 fps thumbnails
    raw = subprocess.run([exe("ffmpeg"), "-v", "error", "-i", v, "-an", "-vf", "fps=2,scale=96:54", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
    fr = np.frombuffer(raw, np.uint8).reshape(-1, 54, 96, 3).astype(np.float32) if raw else np.zeros((1, 54, 96, 3), np.float32)
    mx, mn = fr.max(-1), fr.min(-1)
    sat = float(np.mean((mx - mn) / np.maximum(mx, 1)))
    luma = float(np.mean(fr @ np.array([0.2126, 0.7152, 0.0722], np.float32)) / 255)
    motion = float(np.mean(np.abs(np.diff(fr, axis=0)))) / 255 if len(fr) > 1 else 0.0
    from PIL import Image
    pal_img = Image.fromarray(fr[:: max(1, len(fr) // 64)].reshape(-1, 96, 3).astype(np.uint8)).quantize(8, method=Image.Quantize.MEDIANCUT)
    p = pal_img.getpalette()[:24]; counts = sorted(pal_img.getcolors(), reverse=True)
    palette = ["#%02X%02X%02X" % tuple(p[i * 3:i * 3 + 3]) for _, i in counts[:8]]
    # 4. speech density (non-silent share)
    sd = ff(["-i", v, "-vn", "-af", "silencedetect=n=-40dB:d=0.35", "-f", "null", "-"])
    silent = sum(float(x) for x in re.findall(r"silence_duration: ([\d.]+)", sd))
    return {**info, "shots": int(len(shots)), "avg_shot_s": round(float(np.mean(shots)), 2), "median_shot_s": round(float(np.median(shots)), 2),
            "p90_shot_s": round(float(np.percentile(shots, 90)), 2), "cuts_per_min": round(len(cuts) / dur * 60, 1),
            "longest_hold_s": round(float(shots.max()), 2), "lufs": lufs, "lra": lra, "true_peak_db": tp,
            "saturation": round(sat, 3), "brightness": round(luma, 3), "motion_index": round(motion, 4),
            "speech_share": round(1 - silent / dur, 3), "palette": palette}


def targets(m, kind):
    d = DEFAULTS[kind]
    clamp = lambda x, lo, hi: max(lo, min(hi, x))
    # pacing follows the reference, loudness and format stay on the channel spec (never copy a bad master level)
    return {"kind": kind, "fps": d["fps"], "w": d["w"], "h": d["h"], "lufs": d["lufs"], "true_peak_db": d["true_peak_db"],
            "avg_shot_s": clamp(m["avg_shot_s"], 1.2, 8.0), "max_hold_s": clamp(m["p90_shot_s"] * 1.3, 2.0, 12.0),
            "cuts_per_min": m["cuts_per_min"], "saturation_min": round(m["saturation"] * 0.85, 3),
            "brightness_range": [round(m["brightness"] * 0.85, 3), round(min(1, m["brightness"] * 1.15), 3)],
            "motion_min": round(m["motion_index"] * 0.7, 4), "palette_hint": m["palette"]}


def save_palette(pal, path):
    from PIL import Image, ImageDraw
    im = Image.new("RGB", (80 * len(pal), 80)); d = ImageDraw.Draw(im)
    for i, c in enumerate(pal): d.rectangle([i * 80, 0, i * 80 + 79, 79], fill=c)
    im.save(path)


def main():
    a = sys.argv[1:]
    opt = lambda k, dflt=None: a[a.index(k) + 1] if k in a and a.index(k) + 1 < len(a) else dflt
    name = opt("--name", "master"); os.makedirs(CAL, exist_ok=True); active = os.path.join(CAL, "active.json")
    if "--show" in a:
        print(open(active, encoding="utf-8").read() if os.path.exists(active) else "No calibration yet: built-in defaults are used.\n" + json.dumps(DEFAULTS, indent=2)); return
    if "--compare" in a:
        v = opt("--compare"); cal = json.load(open(os.path.join(CAL, f"{name}.json") if os.path.exists(os.path.join(CAL, f"{name}.json")) else active, encoding="utf-8"))
        t, m = cal["targets"], measure(v); fails = []
        if (m["w"], m["h"]) != (t["w"], t["h"]) or abs(m["fps"] - t["fps"]) > 0.01: fails.append(f"format {m['w']}x{m['h']}@{m['fps']} != {t['w']}x{t['h']}@{t['fps']}")
        if m["lufs"] is not None and abs(m["lufs"] - t["lufs"]) > 1.0: fails.append(f"loudness {m['lufs']} LUFS vs target {t['lufs']}")
        if m["true_peak_db"] is not None and m["true_peak_db"] > t["true_peak_db"] + 0.5: fails.append(f"peak {m['true_peak_db']} dB above {t['true_peak_db']}")
        if m["avg_shot_s"] > t["avg_shot_s"] * 1.35: fails.append(f"pacing slow: avg shot {m['avg_shot_s']} s vs {t['avg_shot_s']} s")
        if m["longest_hold_s"] > t["max_hold_s"] * 1.5: fails.append(f"long static hold {m['longest_hold_s']} s (limit about {t['max_hold_s']} s)")
        if m["saturation"] < t["saturation_min"]: fails.append(f"flat colour: saturation {m['saturation']} < {t['saturation_min']}")
        if not (t["brightness_range"][0] <= m["brightness"] <= t["brightness_range"][1]): fails.append(f"brightness {m['brightness']} outside {t['brightness_range']}")
        if m["motion_index"] < t["motion_min"]: fails.append(f"too static: motion {m['motion_index']} < {t['motion_min']}")
        print(json.dumps(m, indent=2, ensure_ascii=False)); print("\nCALIBRATION CHECK:", "PASS" if not fails else "WARN")
        for f in fails: print("  -", f)
        print("(Advisory only: story, acting and the MISTAKES_AND_QC checklist still decide. Scene-cut detection under-counts camera-only moves.)"); return
    if not a or a[0].startswith("--"): sys.exit(__doc__)
    v = a[0]; kind = opt("--kind") or ("short" if (probe(v)["h"] or 0) > (probe(v)["w"] or 0) else "long")
    print(f"Measuring {os.path.basename(v)} as a {kind} reference (CPU, takes about 1/10 of its length)...")
    m = measure(v); cal = {"name": name, "reference_file": os.path.basename(v), "measured": m, "targets": targets(m, kind)}
    out = os.path.join(CAL, f"{name}.json")
    json.dump(cal, open(out, "w", encoding="utf-8"), indent=2, ensure_ascii=False); shutil.copyfile(out, active)
    save_palette(m["palette"], os.path.join(CAL, f"{name}_palette.png"))
    print(json.dumps(cal, indent=2, ensure_ascii=False)); print(f"\nSaved {out} and made it active. You never need to run this again unless you choose a new reference.")


if __name__ == "__main__":
    main()
