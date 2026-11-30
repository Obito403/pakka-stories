# Pakka Stories Shorts

Two things live here.

## 1. `cartoon-kit/`: the working Shorts engine

- Three.js toon world, 2D cartoon character cards, Playwright frame capture, 1080×1920 at 30 fps.
- This is the engine from the installed `pakka-stories-cartoon-short` skill, ported to native Windows:
  - `setup.py`, `doctor.py` and `finish.py` replace the old `.sh` scripts.
  - Three.js r160 and `toon.ts` are bundled, so no git or curl is needed.
  - The Playwright runtime is shared and linked into projects with a directory junction, which needs no admin rights.
- Guide: `cartoon-kit/CARTOON_KIT_GUIDE.md`. Docs: `cartoon-kit/docs/`. Example: `cartoon-kit/kit/example/soldier/`. That example only shows the API. It is not a Pakka episode.

```powershell
python cartoon-kit\kit\tools\doctor.py
python cartoon-kit\kit\tools\setup.py "$env:USERPROFILE\PakkaStories\shorts\<slug>"
cd "$env:USERPROFILE\PakkaStories\shorts\<slug>"
python timing.py voice.wav --srt final.srt --out work
node render.mjs stills "0,30,90,150"
node render.mjs frames "0-<LAST>"
python audio.py
python finish.py "<Title>"
```

- Speed: about 7 s/frame on a 4 GB CPU laptop, roughly 3 hours for a 40 s Short. Give the owner the honest time.

## 2. `recovered/`: code rebuilt from the session transcripts

The original Shorts projects were in a folder that no longer exists. These are the newest **whole-file** versions found in
the conversation logs: Write calls and `cat > file` heredocs, with later appends applied.

- Files that were later changed by in-place patch scripts are at their pre-patch version.
- `engine/main.js` of the Remotion Short and the baked plates were never written whole, so they are missing.
- Treat everything here as reference, not a ready-to-run project.

| Folder | What |
|---|---|
| `tamil-shorts/SHORTS_PRODUCTION_RULES.md` | The owner's permanent Shorts rules, including the Remotion standard added 2026-11-09 |
| `tamil-shorts/brand/` | Shorts Visual Bible, style reference analysis, render performance plan |
| `tamil-shorts/templates/remotion-short/README.md` | How the fast Remotion Shorts template worked (two inputs, direct final render) |
| `tamil-shorts/prototypes/remotion-short-1/` | Remotion Short 1 (1+1 FREE): `Short.tsx`, `camera.js`, `charanim.js`, `geo.ts`, `surfaces.js`, `tools/plan.mjs`, `bake.mjs`, `bake2.mjs`, `coverage.mjs`, `preflight.mjs`, `stills.mjs`, `process_sprites.py`, final QA reports, `bench/run_bench.py` |
| `tamil-shorts/shorts/offer-business-secret/` | 1+1 FREE Short on the cartoon kit: `web/story.js`, `web/graphics.js`, `audio.py`, QA notes, sources, `work/render_final.py` |
| `tamil-shorts/shorts/tea-15-rupee/` | ₹15 tea Short: script, shot plan, sources, status |
| `tamil-shorts/prototypes/look-dev-v2/`, `visual-style-v1/` | Tamil Nadu look-dev pieces (shop, street, accessories, FX) |
| `vividframe-english/` | English VividFrame Shorts (Hanoi rat bounty, Project Pigeon): storyboards, story/world code, `audio.py`, and the driving BGM generator `project-pigeon/music.py` the owner preferred |

Rebuilding the fast Remotion Shorts system takes these steps:
1. Start from `tamil-shorts/templates/remotion-short/README.md` and the `prototypes/remotion-short-1` files.
2. Use the cartoon kit's `kit/engine/` as the plate baker (`tools/bake2.mjs` drives it).
3. Make `tools/preflight.mjs` print PASS.
4. Tell the owner it is a rebuild and still unproven on Windows.
