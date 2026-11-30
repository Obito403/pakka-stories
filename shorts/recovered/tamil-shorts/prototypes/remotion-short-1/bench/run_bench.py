"""Measures wall time, peak total RSS (node + chrome tree) and minimum available RAM for a Remotion render.
Usage: python bench/run_bench.py <Composition> <out.mp4> [extra remotion args]   (Python port of run_bench.py; needs: pip install psutil)"""
import os, shutil, subprocess, sys, threading, time
import psutil
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
comp, out, extra = sys.argv[1], sys.argv[2], sys.argv[3:]
peak, minav, stop = [0], [10 ** 9], threading.Event()
def mon():
    while not stop.is_set():
        rss = sum(p.info["memory_info"].rss for p in psutil.process_iter(["name", "cmdline", "memory_info"])
                  if p.info["memory_info"] and any(k in " ".join(p.info["cmdline"] or []) for k in ("chrome-headless-shell", "remotion")))
        peak[0] = max(peak[0], rss); minav[0] = min(minav[0], psutil.virtual_memory().available); time.sleep(1)
th = threading.Thread(target=mon, daemon=True); th.start(); t0 = time.time()
npx = shutil.which("npx") or shutil.which("npx.cmd")
rc = subprocess.run([npx, "remotion", "render", "src/index.ts", comp, out, "--concurrency=2", "--log=info"] + extra).returncode
stop.set(); th.join()
print(f"elapsed {time.time() - t0:.1f} s | peak total RSS (node+chrome): {peak[0] / 2**20:.0f} MB | min available RAM: {minav[0] / 2**20:.0f} MB | exit {rc}")
