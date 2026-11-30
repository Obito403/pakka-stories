"""Bakes 3D props to transparent PNG loops in public/3d/<model>/. Run once per model; story renders only read the PNGs.
Usage:  python tools/bake3d.py <model> [model ...] [--hi]     (--hi uses Bake3DHi, 840 px, for sharper large props)
Never bake over an existing model folder (CLAUDE.md protection rule): add a new model name in Bake3D.tsx instead.
Replaces bake3d.sh."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__)); from _win import utf8, run, project_root
utf8()
models = [a for a in sys.argv[1:] if not a.startswith("--")]
comp = "Bake3DHi" if "--hi" in sys.argv or os.environ.get("BAKE_COMP") == "Bake3DHi" else "Bake3D"
force = "--force" in sys.argv
if not models: sys.exit(__doc__)
os.chdir(project_root())
for m in models:
    dst = os.path.join("public", "3d", m)
    if os.path.isdir(dst) and os.listdir(dst) and not force:
        sys.exit(f"REFUSED: {dst} already exists. Bake under a new model name (protected assets), or pass --force for your own new model.")
    run(["npx", "remotion", "render", "src/index.ts", comp, dst, "--sequence", "--image-format=png",
         "--image-sequence-pattern=[frame].[ext]", f"--props={json.dumps({'model': m})}", "--gl=swangle", "--concurrency=1", "--log=error"])
    print("baked", dst)
