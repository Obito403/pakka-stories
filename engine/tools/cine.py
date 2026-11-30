"""Bundles and runs the TypeScript layout/audio tools in one step (works in Windows PowerShell 5.1, which has no '&&').
Usage:  python tools/cine.py frame <name>    framing solver   -> src/<name>/cams.json      (tools/cine-frame.ts)
        python tools/cine.py check <name>    layout check     -> FACE/SIGN/BAND/OFF FRAME/OVERLAP/TOPIC LEFTOVER report
        python tools/cine.py cues  <name>    synced SFX cues  -> build/<name>-cues.json    (tools/cine-cues.ts)
        python tools/cine.py stills <Comp> <outDir> <scale> <frame> [frame...]   contact-sheet stills (cine-stills.mjs)"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__)); from _win import utf8, run, project_root
utf8()
if len(sys.argv) < 3: sys.exit(__doc__)
os.chdir(project_root()); os.makedirs("build", exist_ok=True)
cmd, rest = sys.argv[1], sys.argv[2:]
if cmd == "stills":
    os.makedirs(rest[1], exist_ok=True); sys.exit(run(["node", "tools/cine-stills.mjs"] + rest, check=False).returncode)
src, out = {"frame": ("tools/cine-frame.ts", "build/cf.js"), "check": ("tools/cine-check.ts", "build/cc.js"), "cues": ("tools/cine-cues.ts", "build/cu.js")}[cmd]
run(["npx", "esbuild", src, "--bundle", "--platform=node", f"--outfile={out}", "--log-level=warning"])
sys.exit(run(["node", out] + rest, check=False).returncode)
