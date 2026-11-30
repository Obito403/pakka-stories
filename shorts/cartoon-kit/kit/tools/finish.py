"""Encode frames + mix -> mp4, then QA (replaces finish.py).   python finish.py "Title Of Short"
Two-pass loudness: measures, then normalises to -14 LUFS / TP -1.5 (single-pass landed at -15.9 LUFS on Short #1)."""
import json, os, re, shutil, subprocess, sys
T = sys.argv[1] if len(sys.argv) > 1 else "short"; F = os.path.join("out", T.replace(" ", "-") + ".mp4"); os.makedirs("out", exist_ok=True)
ff = next(shutil.which(c) for c in ("ffmpeg", "ffmpeg.exe") if shutil.which(c)); fp = shutil.which("ffprobe") or "ffprobe"
def sh(a, **k): return subprocess.run([ff] + a, capture_output=True, text=True, encoding="utf-8", errors="replace", **k)
m = sh(["-hide_banner", "-nostats", "-i", "mix_raw.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=7:print_format=json", "-f", "null", "-"]).stderr
d = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", m, re.S).group(0))
mi = f"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}"
subprocess.run([ff, "-v", "error", "-y", "-i", "mix_raw.wav", "-af", f"loudnorm=I=-14:TP=-1.5:LRA=7:{mi}:linear=true", "-ar", "48000", "-ac", "2", "mix.wav"], check=True)
subprocess.run([ff, "-v", "error", "-y", "-framerate", "30", "-i", os.path.join("frames", "f%04d.jpg"), "-i", "mix.wav", "-map", "0:v:0", "-map", "1:a:0",
                "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",  # JPEG frames are BT.601 full range: convert to BT.709 limited
                "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p",
                "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", F], check=True)
print(subprocess.run([fp, "-v", "error", "-show_entries", "format=duration", "-show_entries", "stream=width,height,r_frame_rate", "-of", "compact", F], capture_output=True, text=True).stdout)
c = subprocess.run([fp, "-v", "error", "-select_streams", "v", "-show_entries", "stream=pix_fmt,color_range,color_space,color_transfer,color_primaries", "-of", "default=nw=1", F], capture_output=True, text=True).stdout.split()
c = dict(l.split("=", 1) for l in c if "=" in l)
if c != {"pix_fmt": "yuv420p", "color_range": "tv", "color_space": "bt709", "color_transfer": "bt709", "color_primaries": "bt709"}: sys.exit(f"FAIL: {F} is not yuv420p BT.709: {c}")
print("PASS  yuv420p BT.709 (primaries, transfer, matrix, tv range)")
print("--- QA (empty = no black/frozen spans)")
q = sh(["-i", F, "-vf", "freezedetect=n=0.0005:d=0.4,blackdetect=d=0.05", "-an", "-f", "null", "-"]).stderr
print("\n".join(l for l in q.splitlines() if "freeze_start" in l or "black_start" in l))
e = [l for l in sh(["-i", F, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr.splitlines() if re.match(r"^\s+(I|Peak):", l)]
print("\n".join(e[-2:]))
subprocess.run([ff, "-v", "error", "-y", "-i", F, "-vf", "fps=2,scale=180:-1,tile=10x4", "-frames:v", "1", os.path.join("out", "qa_sheet.jpg")], check=True)
print(F)
