"""Exports a video's editable audio stems and subtitle file next to the final mp4 (replaces stems.sh).
Usage:  python tools/stems.py <name> <outDir> [bedVolume=0.7]
  <outDir>/<name>-voice.wav   original voice-over, bit-exact copy of public/<name>-voice.wav
  <outDir>/<name>-music.wav   BGM at mix level (bed.py STEMS=True output x bedVolume)
  <outDir>/<name>-sfx.wav     SFX + ambience at mix level
  <outDir>/<name>.srt         the cleaned authoritative SRT (src/<name>/narration.srt)
voice + music + sfx reproduces the rendered mix."""
import os, shutil, sys
sys.path.insert(0, os.path.dirname(__file__)); from _win import utf8, run, project_root
utf8()
if len(sys.argv) < 3: sys.exit(__doc__)
name, out = sys.argv[1], os.path.abspath(sys.argv[2]); vol = sys.argv[3] if len(sys.argv) > 3 else "0.7"
os.chdir(project_root()); os.makedirs(out, exist_ok=True)
shutil.copyfile(f"public/{name}-voice.wav", os.path.join(out, f"{name}-voice.wav"))
for s in ("music", "sfx"):
    src = f"public/{name}-bed-{s}.wav"
    if not os.path.exists(src): sys.exit(f"missing {src}: set STEMS = True in the bed.py block and re-run it")
    run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", f"volume={vol}", "-c:a", "pcm_s16le", os.path.join(out, f"{name}-{s}.wav")])
shutil.copyfile(f"src/{name}/narration.srt", os.path.join(out, f"{name}.srt"))
for f in sorted(os.listdir(out)):
    if f.startswith(name): print(f"{os.path.getsize(os.path.join(out, f)):>12}  {f}")
