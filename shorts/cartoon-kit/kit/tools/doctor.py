"""Checks Shorts kit prerequisites (replaces doctor.py).   python kit/tools/doctor.py"""
import glob, importlib.util, os, shutil, subprocess, sys
KIT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..")); bad = 0
def ok(name, cond):
    global bad
    print(("OK   " if cond else "MISS ") + name); bad |= not cond
def has(n): return any(shutil.which(c) for c in (n, n + ".cmd", n + ".exe"))
def node_ok():
    if not has("node"): return False
    v = subprocess.run([shutil.which("node"), "-p", "process.versions.node"], capture_output=True, text=True).stdout.strip().split(".")
    return (int(v[0]), int(v[1])) >= (22, 6)
ok("Node.js >=22.6", node_ok())
ok("Python 3.10+", sys.version_info >= (3, 10))
for t in ("ffmpeg", "ffprobe"): ok(t.upper(), has(t))
for m, n in (("numpy", "NumPy"), ("PIL", "Pillow")): ok(n, importlib.util.find_spec(m) is not None)
ok("bundled Three.js", os.path.getsize(os.path.join(KIT, "vendor", "three.module.js")) > 0)
ok("bundled toon.ts", os.path.getsize(os.path.join(KIT, "vendor", "toon.ts")) > 0)
ok("shared Playwright runtime (filled after first setup)", os.path.isdir(os.path.join(KIT, "runtime", "node_modules", "playwright")))
cache = os.path.join(os.environ.get("LOCALAPPDATA", ""), "ms-playwright") if os.name == "nt" else os.path.expanduser("~/.cache/ms-playwright")
ok("Playwright Chromium cache (filled after first setup)", bool(glob.glob(os.path.join(os.environ.get("PLAYWRIGHT_BROWSERS_PATH", cache), "chromium*"))))
print("All core checks passed." if not bad else "Install missing prerequisites (setup.ps1) or run the one-time project setup, then rerun.")
sys.exit(bad)
