"""Loudness-masters a finished video's mix to -16 LUFS / below -2 dBTP from the rendered mix (build/chunks/<Comp>/audio.wav).
Video is stream-copied; only the mix gain/peak changes (voice wording, timing, pitch and speed are untouched; stems stay original).
Usage:  python tools/master_audio.py <CompositionId> <out.mp4>      (replaces master-audio.sh; two-pass loudnorm)"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__)); from _win import utf8, run, project_root
utf8()
if len(sys.argv) < 3: sys.exit(__doc__)
comp, f = sys.argv[1], os.path.abspath(sys.argv[2])
os.chdir(project_root())
A = os.path.join("build", "chunks", comp, "audio.wav")
if not os.path.exists(A): sys.exit(f"missing {A}: render with tools/cine_render.py first")
r = run(["ffmpeg", "-hide_banner", "-nostats", "-i", A, "-af", "loudnorm=I=-16:TP=-2:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="replace")
d = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr, re.S).group(0))
mi = f"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}"
tmp = f[:-4] + ".master.mp4"
run(["ffmpeg", "-v", "error", "-y", "-i", f, "-i", A, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
     # keep the BT.709 colour tags from cine_render.py (stream copy plus explicit container tags)
     "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv",
     "-af", f"loudnorm=I=-16:TP=-2:LRA=11:{mi},alimiter=limit=0.75:level=false:latency=true,aresample=48000",
     "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", tmp])
os.replace(tmp, f)
print("mastered", f)
