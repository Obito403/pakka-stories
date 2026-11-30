"""Crash-safe render for long videos on a low-RAM machine. Renders silent chunks in separate processes, so memory is
released between them; re-running resumes from the last finished chunk. Audio is rendered once and muxed at the end.
Usage:  python tools/cine_render.py <CompositionId> <out.mp4> <totalFrames> [chunkFrames=1800] [--crf=15] [--concurrency=2]
(Windows replacement for the old cine-render.sh; CRF can also come from the CRF environment variable.)
Colour: every chunk is encoded as BT.709 yuv420p (limited range) and the final MP4 is tagged BT.709 for primaries,
transfer and matrix, both in the H.264 stream (VUI) and in the MP4 container. Chunks from an older untagged render
are re-rendered automatically."""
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


# BT.709 SDR, limited range: what YouTube and every player assume for 1080p. Set in the H.264 VUI by the bitstream
# filter (no re-encode) and in the MP4 'colr' atom by the -color_* options.
BT709 = ["-bsf:v", "h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0",
         "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv"]


def frames_of(p):
    """Frame count of a finished chunk, or 0 when it is missing or was not encoded as BT.709 yuv420p (so it is redone)."""
    if not os.path.exists(p): return 0
    r = run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=nb_frames,pix_fmt,color_space", "-of", "default=nw=1", p], check=False, capture_output=True, text=True)
    info = dict(l.split("=", 1) for l in r.stdout.split() if "=" in l)
    if info.get("pix_fmt") != "yuv420p" or info.get("color_space") != "bt709": return 0
    try: return int(info.get("nb_frames") or 0)
    except ValueError: return 0


def color_tags(p):
    r = run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=pix_fmt,color_range,color_space,color_transfer,color_primaries", "-of", "default=nw=1", p], capture_output=True, text=True)
    return dict(l.split("=", 1) for l in r.stdout.split() if "=" in l)


names = []
for n, a in enumerate(range(0, total, chunk)):
    b = min(a + chunk - 1, total - 1); f = f"c{n:04d}.mp4"; p = os.path.join(d, f)
    if frames_of(p) != b - a + 1:
        print(f"chunk {n}: frames {a}-{b}", flush=True)
        tmp = p + ".tmp.mp4"
        cmd = ["npx", "remotion", "render", "src/index.ts", comp, tmp, f"--frames={a}-{b}", "--muted", f"--concurrency={conc}",
               "--pixel-format=yuv420p", "--color-space=bt709", "--log=error"]
        if crf: cmd.append(f"--crf={crf}")
        run(cmd)
        os.replace(tmp, p)
    names.append(f)
with open(os.path.join(d, "list.txt"), "w", encoding="utf-8", newline="\n") as fh:
    fh.writelines(f"file '{f}'\n" for f in names)
run(["npx", "remotion", "render", "src/index.ts", comp, os.path.join(d, "audio.wav"), "--codec=wav", "--timeout=180000", "--log=error"])
run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(d, "list.txt"), "-i", os.path.join(d, "audio.wav"),
     "-map", "0:v", "-map", "1:a", "-c:v", "copy", *BT709, "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out])
r = run(["ffprobe", "-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", out], capture_output=True, text=True)
got = int(r.stdout.strip().strip(",") or 0)
if got != total: sys.exit(f"FAILED: {got} of {total} frames in {out}")
c = color_tags(out)
want = {"pix_fmt": "yuv420p", "color_range": "tv", "color_space": "bt709", "color_transfer": "bt709", "color_primaries": "bt709"}
bad = {k: c.get(k) for k, v in want.items() if c.get(k) != v}
if bad: sys.exit(f"FAILED: {out} is not tagged BT.709 yuv420p: {bad}")
print(f"OK: {out}, {got} frames, yuv420p BT.709. Chunks kept in {d} until you delete them.")
