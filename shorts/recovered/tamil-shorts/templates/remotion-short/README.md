# Pakka Stories Remotion Short template

Detailed 2D characters inside baked 2.5D/3D worlds, 1080x1920, 30 fps, tuned for a 4 GB laptop.

**Input is exactly two files:** the voice-over (MP3/WAV) and its matching SRT. Nothing else is ever requested. Always render the final directly: no preview videos, drafts or extra benchmarks. Stills and automated checks are allowed.

## Steps for a new Short
1. Copy this folder to `<PROJECTS>/prototypes/<short-name>/`, and run `npm install`. Never edit the template in place.
2. Put the mix in `public/mix_final.wav` and the voice in `public/voice.wav`. Keep the voice-over untouched.
3. Measure voice energy into `src/vo_env.js` (RMS per frame at 30 fps, smoothed, divided by its 96th percentile).
4. Write `src/story.js` from `story.example.short1.js`: shots at SRT beats, `SPEAK` per cue, key lists per character, props. Copy it to `engine/story.js` with `camera.js`, `surfaces.js`, `charanim.js`, `vo_env.js`, `accessories.js`.
5. `node tools/plan.mjs`, then `node tools/bake2.mjs`, then copy `public/plates2/manifest.json` to `src/manifest2.json`.
6. New prop sprites: `node tools/bake.mjs none --sprites --only=<names>`, then `python tools/process_sprites.py`.
7. Contact sheet from `tools/stills.mjs` (`CHROME` must point at Remotion's chrome-headless-shell).
8. `node tools/preflight.mjs` must print PASS.
9. `python bench/run_bench.py Short1 out/<name>.mp4`, then full QA on the MP4.

## What each module gives you
| File | Purpose |
|---|---|
| `src/camera.js` | Presets: `zoom`, `pan`, `tilt`, `follow` (nodal); `dolly`, `truck`, `crane` (track). Easings `cine`, `settle`, `glide`. |
| `src/surfaces.js` | Each set's real planes, painter order, mesh-to-surface rules. Add new sets here. |
| `src/geo.ts` | `planeH`: exact plane-to-plane homography, plate to current camera. |
| `src/charanim.js` | `evalTrack` (blended poses, accents, turn snaps), `saccade`, `walkTable` (planted feet, stride closes at the stop). |
| `src/toon.js` | Character drawing: talking mouth, brows, arm blends, hands on objects, side-view carry. |
| `src/accessories.js` | Character identity, including true side-view kondai and beard. |
| `src/Short.tsx` | Stage order, contact and counter shadows, `LiveFX`, `Thoranam`, prop sprites. |
| `tools/plan.mjs` | Visible surfaces, overscan, segments per shot. |
| `tools/bake2.mjs` | Per-surface plates, cropped to content. |
| `tools/preflight.mjs` | Plates cover every frame, surfaces anchored, no camera jerk, faces not under graphics or cropped. |

## Rules that keep it working
- Nodal shots keep the camera position fixed, so any depth stays exact and only 2-4 flattened layers are needed. Use them for most shots.
- Track shots need one plate per surface. Objects well off a surface's plane will slide slightly, so keep moves small or give them their own surface.
- Solve framing on shot keys only (`fitKey`), never per frame.
- Keep camera positions inside the set: check for positions past a wall after the fit.
- Hands reach for world points through `handsAt`, so contact is exact on screen.
- Do not edit `engine/` while a bake is running.
- Faces are never covered, cropped or hidden behind props.
