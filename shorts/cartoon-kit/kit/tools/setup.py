"""One-time Short project bootstrap (native Windows / macOS / Linux; replaces setup.py).
Usage:  python kit/tools/setup.py <new-empty-project-folder>
Copies the engine, pins Three.js r160 and the cached toon.ts, installs Playwright + Chromium once into the kit's shared
runtime, and links it into the project (a directory junction on Windows, no admin rights needed). Never overwrites a project."""
import datetime, os, platform, shutil, subprocess, sys, tarfile, tempfile
KIT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))


def fail(m): sys.exit("ERROR: " + m)


def which(n):
    for c in (n, n + ".cmd", n + ".exe"):
        p = shutil.which(c)
        if p: return p
    fail(f"Missing '{n}'. Run setup.ps1 (winget) first, then open a new terminal.")


def run(cmd, **kw):
    r = subprocess.run([which(cmd[0])] + cmd[1:], **kw)
    if r.returncode: fail(f"command failed: {' '.join(cmd)}")
    return r


if len(sys.argv) < 2: sys.exit(__doc__)
P = os.path.abspath(sys.argv[1])
for n in ("node", "npm", "npx", "ffmpeg", "ffprobe"): which(n)
v = subprocess.run([which("node"), "-p", "process.versions.node"], capture_output=True, text=True).stdout.strip().split(".")
if (int(v[0]), int(v[1])) < (22, 6): fail(f"Node.js 22.6 or newer is required (found {'.'.join(v)}).")
if os.path.exists(P) and os.listdir(P): fail(f"Project folder is not empty: {P}. Choose a new empty folder; setup never overwrites projects.")
created = not os.path.exists(P)
try:
    for d in ("web/lib", "work", "frames", "stills", "out", "reference", "licenses"): os.makedirs(os.path.join(P, d), exist_ok=True)
    shutil.copytree(os.path.join(KIT, "engine"), os.path.join(P, "web"), dirs_exist_ok=True)
    for f in ("timing.py", "sheet.py", "render.mjs", "finish.py"): shutil.copy2(os.path.join(KIT, "tools", f), P)
    shutil.copytree(os.path.join(KIT, "example", "soldier"), os.path.join(P, "reference", "soldier-api-example"), dirs_exist_ok=True)
    shutil.copy2(os.path.join(KIT, "example", "soldier", "story.js"), os.path.join(P, "web", "story.js"))
    shutil.copy2(os.path.join(KIT, "example", "soldier", "audio.py"), os.path.join(P, "audio.py"))
    vend = os.path.join(KIT, "vendor")
    three = os.path.join(vend, "three.module.js")
    if not os.path.exists(three):
        tmp = tempfile.mkdtemp()
        run(["npm", "pack", "three@0.160.0", "--silent"], cwd=tmp, capture_output=True)
        with tarfile.open(os.path.join(tmp, "three-0.160.0.tgz")) as t: t.extractall(tmp)
        shutil.copy2(os.path.join(tmp, "package", "build", "three.module.js"), three)
        shutil.copy2(os.path.join(tmp, "package", "LICENSE"), os.path.join(vend, "THREE-LICENSE.txt"))
        shutil.rmtree(tmp, ignore_errors=True)
    shutil.copy2(three, os.path.join(P, "web", "lib", "three.module.js"))
    for lic in ("THREE-LICENSE.txt", "TOON-LICENSE.txt"):
        if os.path.exists(os.path.join(vend, lic)): shutil.copy2(os.path.join(vend, lic), os.path.join(P, "licenses", lic))
    toon = os.path.join(vend, "toon.ts")
    if not os.path.getsize(toon): fail("kit/vendor/toon.ts is missing; it is bundled with this skill, re-extract the zip.")
    sha = open(os.path.join(vend, "TOON-SOURCE.txt"), encoding="utf-8").read().strip() if os.path.exists(os.path.join(vend, "TOON-SOURCE.txt")) else "bundled"
    shutil.copy2(toon, os.path.join(P, "web", "toonbase.ts"))
    js = "const fs=require('node:fs'),m=require('node:module');fs.writeFileSync(process.argv[2],m.stripTypeScriptTypes(fs.readFileSync(process.argv[1],'utf8'),{mode:'transform'}));"
    run(["node", "-e", js, os.path.join(P, "web", "toonbase.ts"), os.path.join(P, "web", "toonbase.js")])
    with open(os.path.join(P, "web", "toon.js"), "w", encoding="utf-8", newline="\n") as o:
        for part in ("toonbase.js", "roman.js"): o.write(open(os.path.join(P, "web", part), encoding="utf-8").read())
    rt = os.path.join(KIT, "runtime")
    if not os.path.isdir(os.path.join(rt, "node_modules", "playwright")):
        run(["npm", "install", "--prefix", rt, "--no-audit", "--no-fund"])
    run(["npx", "--prefix", rt, "playwright", "install", "chromium"], cwd=rt)
    nm = os.path.join(P, "node_modules")
    if os.name == "nt": subprocess.run(["cmd", "/c", "mklink", "/J", nm, os.path.join(rt, "node_modules")], check=True, capture_output=True)
    else: os.symlink(os.path.join(rt, "node_modules"), nm)
    open(os.path.join(P, "package.json"), "w", encoding="utf-8").write('{\n  "name": "pakka-stories-short-project",\n  "private": true,\n  "type": "module"\n}\n')
    ff = subprocess.run([which("ffmpeg"), "-version"], capture_output=True, text=True).stdout.splitlines()[0]
    open(os.path.join(P, "BUILD_MANIFEST.txt"), "w", encoding="utf-8").write(
        f"Pakka Stories Cartoon Short project setup\nSetup date (UTC): {datetime.datetime.now(datetime.timezone.utc):%Y-%m-%dT%H:%M:%SZ}\n"
        f"OS: {platform.platform()}\nNode: v{'.'.join(v)}\nPython: {sys.version.split()[0]}\nFFmpeg: {ff}\nThree.js: 0.160.0 (r160)\n"
        f"Cartoon Pen/toon source commit: {sha}\nShared Playwright runtime: {rt}\nRenderer: cartoon-short-kit engine (1080x1920, 30 fps)\n")
    open(os.path.join(P, "PROJECT_README.md"), "w", encoding="utf-8").write(
        "# Pakka Stories Short Project\n\n`web/story.js` and `audio.py` are copied from the Roman-soldier API demo only as a known-good structure. "
        "They are scaffolds, not your video: replace world, cast, shots and audio cues first.\n\n"
        "- Timing from the SRT (preferred): `python timing.py voice.mp3 --srt final.srt --out work`\n"
        "- Stills: `node render.mjs stills \"0,30,90,150\"`  - Frames: `node render.mjs frames \"0-<LAST_FRAME>\"`\n"
        "- Contact sheet: `python sheet.py frames out/qa-sheet.jpg`\n"
        "- Audio: `python audio.py` (rewrite its cue map first), then `python finish.py \"Short Title\"`\n")
    for f in ("web/main.js", "web/roman.js", "render.mjs"): run(["node", "--check", os.path.join(P, f)])
    import py_compile
    for f in ("timing.py", "sheet.py", "finish.py"): py_compile.compile(os.path.join(P, f), doraise=True)
    print(f"\nSETUP COMPLETE\nProject: {P}\nNext: open this folder in Claude Code and use the pakka-stories-video skill (Shorts section).")
except BaseException:
    if created: shutil.rmtree(P, ignore_errors=True); print(f"Removed incomplete project folder after setup failure: {P}", file=sys.stderr)
    raise
