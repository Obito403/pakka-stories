"""Clean-compile check for the whole skill. setup.ps1 runs it at the end; run it again any time:
    python tools/verify.py            (from the skill folder, or the installed copy)
Checks: Python byte-compile of every .py, TypeScript type-check of the engine (tsc --noEmit), node --check of every
.js/.mjs, PowerShell parse of setup.ps1, no .sh files, no hard-coded user paths, bundled fonts present, tools on PATH."""
import glob, os, re, shutil, subprocess, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..")); os.chdir(ROOT)
bad, skipped = [], []
def which(n):
    for c in (n, n + ".cmd", n + ".exe"):
        p = shutil.which(c)
        if p: return p
SKIP = ("node_modules", os.sep + "vendor" + os.sep)
files = [f for f in glob.glob("**/*", recursive=True) if os.path.isfile(f) and not any(s in f for s in SKIP)]
n = 0
for f in files:
    if f.endswith(".py"):
        try: compile(open(f, encoding="utf-8").read(), f, "exec"); n += 1   # in-memory: leaves no .pyc files behind
        except SyntaxError as e: bad.append(f"python: {f}:{e.lineno}: {e.msg}")
print(f"python: {n} files compiled")
for f in files:
    if f.endswith(".sh"): bad.append(f"shell script present: {f}")
    if f.endswith((".py", ".ts", ".tsx", ".js", ".mjs", ".md", ".json", ".ps1")) and os.path.getsize(f) < 5_000_000:
        t = open(f, encoding="utf-8", errors="ignore").read()
        if re.search(r"/home/[a-z]|C:\\\\Users\\\\[A-Za-z]", t) and "verify.py" not in f: bad.append(f"hard-coded user path in {f}")
for ft in ("NotoSansTamil-Regular.ttf", "NotoSansTamil-Bold.ttf", "NotoSans-Regular.ttf", "NotoSans-Bold.ttf"):
    if not os.path.exists(os.path.join("engine", "public", "fonts", ft)): bad.append(f"missing font {ft}")
node = which("node")
if node:
    js = [f for f in files if f.endswith((".js", ".mjs")) and os.sep + "recovered" + os.sep not in f]
    for f in js:
        r = subprocess.run([node, "--check", f], capture_output=True, text=True)
        if r.returncode: bad.append(f"node --check {f}: {r.stderr.strip().splitlines()[-1] if r.stderr.strip() else 'error'}")
    print(f"node --check: {len(js)} files")
    tsc = os.path.join("engine", "node_modules", ".bin", "tsc.cmd" if os.name == "nt" else "tsc")
    if os.path.exists(tsc):
        r = subprocess.run([tsc, "--noEmit", "-p", "."], cwd="engine", capture_output=True, text=True, shell=False)
        print("tsc --noEmit:", "clean" if r.returncode == 0 else "ERRORS")
        if r.returncode: bad.append("TypeScript:\n" + r.stdout[-3000:])
    else: skipped.append("tsc (run setup.ps1 first so engine/node_modules exists)")
else: skipped.append("node --check and tsc (Node.js not on PATH)")
ps = which("pwsh") or which("powershell")
if ps and os.path.exists("setup.ps1"):
    cmd = "$e=$null;[void][System.Management.Automation.Language.Parser]::ParseFile((Resolve-Path 'setup.ps1'),[ref]$null,[ref]$e);if($e){$e|%{$_.ToString()};exit 1}"
    r = subprocess.run([ps, "-NoProfile", "-Command", cmd], capture_output=True, text=True)
    print("setup.ps1 parse:", "clean" if r.returncode == 0 else "ERRORS"); r.returncode and bad.append("setup.ps1: " + r.stdout)
else: skipped.append("PowerShell parse (no pwsh/powershell)")
for t in ("ffmpeg", "ffprobe", "node", "npx"):
    if not which(t): skipped.append(f"{t} not on PATH")
for s in skipped: print("SKIPPED:", s)
for b in bad: print("FAIL:", b)
print("VERIFY:", "PASS" if not bad else "FAIL", "(with skips)" if skipped and not bad else "")
sys.exit(1 if bad else 0)
