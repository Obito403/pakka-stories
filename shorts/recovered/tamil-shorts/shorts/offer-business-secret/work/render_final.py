"""Final 1080x1920 render in resumable 100-frame batches (RESUME=1 skips frames already on disk); retries each batch 4 times.
Usage: python work/render_final.py [lastFrame=1230]   (Python port of the recovered render_final.py)"""
import datetime, os, shutil, subprocess, sys, time
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
LAST = int(sys.argv[1]) if len(sys.argv) > 1 else 1230
node = shutil.which("node") or "node"; log = open(os.path.join("work", "final_render.log"), "a", encoding="utf-8")
def ts(): return datetime.datetime.now().strftime("%H:%M:%S")
for a in range(0, LAST + 1, 100):
    b = min(a + 99, LAST)
    for t in range(1, 5):
        log.write(f"{ts()} batch {a}-{b} try {t}\n"); log.flush()
        if subprocess.run([node, "render.mjs", "frames", f"{a}-{b}"], stdout=log, stderr=log, env=dict(os.environ, RESUME="1")).returncode == 0: break
        time.sleep(5)
log.write(f"{ts()} ALL BATCHES DONE: {len(os.listdir('frames'))} frames\n")
