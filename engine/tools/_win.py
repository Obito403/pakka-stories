"""Shared helpers for the Pakka Stories tools on native Windows (also work on macOS/Linux).
- utf8(): re-runs the current script in Python UTF-8 mode, so Tamil SRT/JSON text never goes through cp1252.
- tool(name): resolves npx/node/ffmpeg/ffprobe, including the .cmd shims Windows uses for npx.
- run(): runs a command list without a shell (no quoting problems with spaces in folder names)."""
import os, shutil, subprocess, sys


def utf8():
    if not sys.flags.utf8_mode and os.environ.get("PAKKA_UTF8_CHILD") != "1":
        env = dict(os.environ, PAKKA_UTF8_CHILD="1", PYTHONUTF8="1")
        sys.exit(subprocess.run([sys.executable, "-X", "utf8"] + sys.argv, env=env).returncode)
    for s in (sys.stdout, sys.stderr):
        try: s.reconfigure(encoding="utf-8", errors="replace")
        except Exception: pass


def tool(name):
    for cand in (name, name + ".cmd", name + ".exe"):
        p = shutil.which(cand)
        if p: return p
    sys.exit(f"ERROR: '{name}' not found on PATH. Run setup.ps1 (winget installs Node.js LTS, Python and FFmpeg), then open a new terminal.")


def run(cmd, check=True, **kw):
    cmd = [tool(cmd[0])] + [str(c) for c in cmd[1:]]
    r = subprocess.run(cmd, **kw)
    if check and r.returncode != 0:
        sys.exit(f"FAILED ({r.returncode}): {' '.join(cmd)}")
    return r


def project_root():
    return os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
