"""Crash-safe render for long videos on a low-RAM machine. Renders silent chunks in separate processes, so memory is
released between them; re-running resumes from the last finished chunk. Audio is rendered once and muxed at the end.
Usage:  python tools/cine_render.py <CompositionId> <out.mp4> <totalFrames> [chunkFrames=1800] [--crf=15] [--concurrency=2]
(Windows replacement for the old cine-render.sh; CRF can also come from the CRF environment variable.)"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__)); from _win import utf8, run, project_root
utf8()
args = [a for a in sys.argv[1:] if not a.startswith("--")]
opts = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
if len(args) < 3: sys.exit(__doc__)
comp, out, total = args[0], args[1], int(args[2])
chunk = int(args[3]) if len(args) > 3 else 1800
crf = opts.get("crf") or os.environ.get("CRF")
conc = opts.get("concurrency", "2")
os.chdir(project_root())
d = os.path.join("build", "chunks", comp); os.makedirs(d, exist_ok=True)
os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)


def frames_of(p):
    if not os.path.exists(p): return 0
    r = run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", p], check=False, capture_output=True, text=True)
    try: return int(r.stdout.strip() or 0)
    except ValueError: return 0


names = []
for n, a in enumerate(range(0, total, chunk)):
    b = min(a + chunk - 1, total - 1); f = f"c{n:04d}.mp4"; p = os.path.join(d, f)
    if frames_of(p) != b - a + 1:
        print(f"chunk {n}: frames {a}-{b}", flush=True)
        tmp = p + ".tmp.mp4"
        cmd = ["npx", "remotion", "render", "src/index.ts", comp, tmp, f"--frames={a}-{b}", "--muted", f"--concurrency={conc}", "--log=error"]
        if crf: cmd.append(f"--crf={crf}")
        run(cmd)
        os.replace(tmp, p)
    names.append(f)
with open(os.path.join(d, "list.txt"), "w", encoding="utf-8", newline="\n") as fh:
    fh.writelines(f"file '{f}'\n" for f in names)
run(["npx", "remotion", "render", "src/index.ts", comp, os.path.join(d, "audio.wav"), "--codec=wav", "--timeout=180000", "--log=error"])
run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(d, "list.txt"), "-i", os.path.join(d, "audio.wav"),
     "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out])
r = run(["ffprobe", "-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", out], capture_output=True, text=True)
got = int(r.stdout.strip() or 0)
if got != total: sys.exit(f"FAILED: {got} of {total} frames in {out}")
print(f"OK: {out}, {got} frames. Chunks kept in {d} until you delete them.")
