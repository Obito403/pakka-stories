# NEXT_SESSION — Pakka Stories visual-style-v1 prototype

Status as of 2026-11-09 (end of session): prototype finished and rendered; **paused awaiting the owner's approval**. No production engine and no Short has been started.

## 1. Completed

**Skill + dependencies (verified)**
- Skill installed at `~/.claude/skills/pakka-stories-cartoon-short/` (identical to the ZIP; original ZIP untouched).
- One-time setup done: Three.js r160 and Pen `toon.ts` (upstream commit `e3b817b6afc6cd413466d43f11ba31209e034bbf`) cached in `kit/vendor/`; Playwright 1.65.0 in `kit/runtime/`; Chromium rev 1254 in `~/.cache/ms-playwright/`. `doctor.py`: 12/12 OK.
- Demo project `<PROJECTS>/shorts/first-test/` created by official `setup.py`; renderer self-test passed. **Do not edit it.**

**Prototype (this folder)**
- Engine *copy* with the Roman demo world replaced by three business sets (the stock `main.js` hard-codes the Roman world and `story.js` cannot add geometry, so a copied/edited `main.js` was required).
- Three 90-frame scenes (3 s @ 30 fps, 540x960 half-res): **tea** (frames 0-89), **shop** (90-179), **street** (180-269).
  - tea: note hand-over, jug pour + steam, glass handed back, push-in camera.
  - shop: drawer slides open, coin stack grows, "₹ 120" price tag pops (placeholder number, not a real figure), burst fx, camera moves toward coins.
  - street: rider walks toward camera, swaying bunting, waving vendor.
- Full 270-frame render finished (1.84 s/frame), 3 per-scene MP4s + combined MP4 + labelled contact sheet.

## 2. Current visual issues (known, not yet fixed)
1. **Shop:** customer slides out of the left frame edge as the camera pushes in (from ~f50); cash drawer reads as a floating slab when open.
2. **Street:** rider small until the last frames; sky is flat/pink; vendors tiny and barely visible; stalls/buildings on the left only partly in frame.
3. **Front-facing cards only:** characters always face the camera, so the rider walks *toward* camera rather than sideways. Side-view walking is not supported by the existing `characterFront` API.
4. **Tea:** jug / glass / note are small; the hand-over is easy to miss. Jug↔hand alignment depends on card-hand offsets I computed by hand (±0.66 m) and shows slight parallax when the camera is off-axis.
5. Signboard in tea scene dominates the top of the frame; large dark counter-shadow areas.
6. No Tamil text anywhere (intentional; icons/numerals only). Rupee sign relies on DejaVu Sans.
7. Not yet verified: how the style holds up at full 1080x1920 (prototype was half-res; outline thickness and DOF were scaled by W/1080).

## 3. Files and output locations
Workspace: `<PROJECTS>/prototypes/visual-style-v1/` (~29 MB)

| Path | What |
|---|---|
| `web/main.js` | Edited engine copy (3 business sets in the "prototype world" section, new `worldState`, W,H = 540x960). Assembled from `_build/*`. |
| `web/story.js` | Scene timelines, cameras, lights, actors, fx (local coords per set; set x-offsets tea 0 / shop 100 / street 200). |
| `web/motion.js, paint.js, toon.js, index.html, lib/three.module.js` | Unmodified copies from `first-test/web`. |
| `_build/main.orig.js` | Pristine copy of the kit's `main.js` (for diffing). |
| `_build/world_piece.js`, `_build/worldstate_piece.js` | Sources of the inserted world / `worldState` code. NOTE: `web/main.js` was later hand-patched (bag scale 1.15), so the `_build` pieces are slightly stale — treat `web/main.js` as the source of truth. |
| `render.mjs`, `sheet.py` | Unmodified copies of the kit tools. Usage: `node render.mjs <outdir> "<frames>"`, `python -I sheet.py <dir> <out.jpg> <cols>`. (use `python`.) |
| `preview/frames/f0000-f0269.jpg` | All 270 rendered frames. |
| `out/contact-sheet.jpg` | Labelled contact sheet (3 scenes x 5 frames). |
| `out/scene-tea.mp4`, `scene-shop.mp4`, `scene-street.mp4`, `all-three-scenes.mp4` | Motion previews, 540x960, 30 fps. |
| `out/test-sheet.jpg`, `out/t2.jpg`, `_t2/`, `stills/` | Leftover test renders from iteration (safe to delete). |
| `node_modules` | Symlink to the skill's shared Playwright runtime. |

Related: skill `~/.claude/skills/pakka-stories-cartoon-short/` (docs in `docs/ENGINE_MAP.md`); demo project `<PROJECTS>/shorts/first-test/`.

## 4. Exact next steps for tomorrow
1. Ask the owner to review `out/contact-sheet.jpg` and the MP4s and **approve / request changes** (nothing else proceeds before this).
2. If changes are requested, fix in `web/story.js` (cameras, positions, timings) and `web/main.js` (set geometry) — in this prototype folder only:
   - shop: keep customer in frame (start camera look-at / pos further left, or move `SHOP.px` right); make the drawer less slab-like.
   - street: move camera closer / rider start closer; add depth (taller foreground stall, visible vendors); add sky gradient/clouds.
   - tea: slightly closer final camera, larger jug/glass props.
   - decide whether side-view walking is needed; if so, it needs a new character-side pose (not in `characterFront`).
3. Re-render only the changed scenes: `node render.mjs preview/frames "0-89"` etc. (≈1.8 s/frame at 540x960; run in background, never concurrently with other heavy jobs — machine has 3.6 GB RAM). Rebuild MP4s with `ffmpeg -framerate 30 -start_number <a> -i preview/frames/f%04d.jpg -frames:v 90 ...` and regenerate the contact sheet.
4. Do one full-resolution (1080x1920) still check of 3-4 frames before locking the style (set `W,H` back to 1080,1920 in a copy, or revert the scaling lines).
5. Only after explicit approval: design the production visual engine (reusable set builders, side-view poses if needed, Tamil-text-safe signage) and plan the first real Short (needs voice-over + script/SRT).
6. Do not modify `~/.claude/skills/...` or `first-test`; keep per-video work in new project folders created with `setup.py`.

## 5. Housekeeping notes
- All background renders/waits finished or were stopped; no render, ffmpeg or Playwright process was running at session end.
- Never use `rm -rf <dir>/*`-style globs here (blocked by a safety check); render into fresh folders instead.
