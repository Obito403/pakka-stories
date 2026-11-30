# Pakka Stories — Shorts Production Rules (permanent, apply to EVERY Short)

Inputs per Short: voice-over (MP3/WAV) + timestamped SRT. The SRT is the complete script; never ask for a separate script.
Visual identity details: `<PROJECTS>/brand/VISUAL_BIBLE.md` (provisional until the owner approves a finished Short).

## 0. Core visual identity (most important)
**Detailed, expressive 2D cartoon characters living inside a beautiful, colourful 3D world.** Ricks Clips is the *quality and presentation reference* only; all characters, sets and shots are original.
- Characters are **2D** (never converted to 3D models): distinctive faces, eyes, brows, mouths, hairstyles; clothing detail and accessories (glasses, bindi, bun/flowers, earrings, vibhuti/tilak, jewellery, caps, towels…); multiple expressions, hand poses and body poses; smooth natural motion. Never stick-figure/flat-icon looking.
- Environments are **dimensional 3D**: real perspective and depth, rich geometry, painted textures, foreground / middle / background separation, atmospheric depth, shadows, cinematic camera moves. Detailed Tamil Nadu shops, streets, markets, restaurants, homes, workplaces.
- 2D characters sit correctly in the 3D set: ground contact + blob shadow, correct depth and occlusion, correct scale.

## 1. Colour and light
- Palette reference: the owner's Ricks Clips screenshots (**none had been supplied as of 2026-11-09; until they are, use the description below and ask for the screenshots when a palette decision matters**).
- Rich, vibrant, saturated colour (reds, yellows, greens, blues, purples); warm golden cinematic light; deep clean shadows; strong colour contrast; painterly textures; bright appealing atmosphere.
- Avoid dull brown/grey grading, washed-out colour, flat light, excessive darkness. No sepia/monochrome/vintage filter. Saturation ≈ 1.25–1.35 in the grade; vignette ≤ 0.3.
- Keep important objects readable against the background: do not put an object on a same-hue surface (e.g. orange basket on a red counter) or on a busy pattern.

## 2. Voice-over, SRT and narration
1. Voice-over and SRT are never modified, retimed, shortened, reordered or added to. If narration needs correction, request **replacement audio and SRT**.
2. Check SRT against audio before building (duration, cue boundaries vs pauses). Report mismatches with exact timestamps.
3. Every cut, graphic and number reveal is timed to SRT cue times (±0.15 s).
4. No burned-in subtitles unless requested. On-screen keywords only if exact words/numbers from the SRT; extra labels (e.g. "மாதிரி கணக்கு") are disclaimers, not narration.

## 3. Financial accuracy
1. Only figures stated in the narration or supplied by the owner. Never invent prices, costs, earnings, counts, percentages.
2. Illustrative numbers are labelled on screen with a large readable "மாதிரி கணக்கு".
3. Revenue/sales ≠ profit. A margin (e.g. ₹20) is **not net profit**; it is before operating expenses. Where narration says "லாபம்", the graphic carries a clarifier ("கடை செலவுகளுக்கு முன்") and the issue is flagged.
4. Flag questionable narration claims (absolutes, unsourced numbers, unsupported causal claims) with **exact SRT timestamps** in `research/sources.md`. Do not visually reinforce unsupported claims; do not change narration; ask for replacement audio + SRT if correction is needed.
5. Financial graphics are accurate and **sequential**: one number reveals at a time, in spoken order; on-screen arithmetic matches the narration exactly.

## 4. Pacing and camera
1. Meaningful visual change every ~1–2 s (new angle, action, prop state, graphic step, expression). No shot static > ~2 s.
2. Every Short has: wide establishing, medium, close-up, side/oblique angle, product/insert shot and at least one tracking shot. Smooth glides; cut only for a reason; one focal idea per shot.
3. Camera zoom alone is **not** animation.

## 5. Character animation and physical interaction (mandatory)
1. Characters are never frozen: blink, breathing, head turns/tilts every shot.
2. Physical acting in every shot: natural walking with directional movement (true **side-view walk with planted feet** when travelling; front view when stationary), hand gestures, reaching, pointing, picking up, giving/receiving products or money, head turns, reactions; character-to-character interaction. Anticipation → action → settle.
3. Objects follow hands; props never teleport; props change state (picked up, set down, handed over, dropped into a basket).
4. Expressions change with story beats, not once per scene.
5. **No ghost effects**: characters never pass through walls, counters, shelves, doors or solid objects; no floating characters; feet grounded; no intersecting props; correct depth layering and occlusion. Provide doorways/openings for anyone who enters; keep walking paths clear of set pieces (check footprints).
6. Animation is deterministic from frame number (no per-frame random/time).

## 6. Faces, text and graphics (hard rules)
1. **Faces are never hidden or cropped** by text, graphics, overlays, 3D props, set pieces (door frames, posts, shelves) or the frame edge. Overlays are laid out per frame in the free band above/below faces; cameras auto-fit so every face is fully in frame (exception: a character visibly entering/leaving frame for ≤ 0.5 s).
2. No cropped, clipped or overlapping text, signs or graphics; all overlay content inside the safe area (≥ 60 px side margin; y 150–1560 on 1080×1920).
3. Tamil text is large and mobile-readable (headline ≥ 100 px on a 1080-wide frame, disclaimers ≥ 70 px), ink-outlined, high contrast, copied exactly from the SRT; proofread every string.
4. No z-fighting, flicker or interpenetrating geometry.
5. The offer/topic hook is visible from **frame 0**.
6. Automated `qa.mjs` must report **0** face-overlap, face-crop and safe-area violations; manual still review covers 3D occlusion, wall penetration and object visibility.

## 7. Audio
1. Original voice-over only, unmodified. Music bed ducked under the voice; SFX short, event-led (pop on reveals, coin clinks, footsteps, thuds).
2. Final ≈ −14 LUFS integrated, true peak ≤ −1.5 dBFS, no clipping, no abrupt start/end. Synthesized music/SFX only (`audio.py`); no copyrighted audio.

## 8. Reuse and delivery
1. Reuse approved characters, environments, props, camera/animation helpers (`prototypes/`, project `web/`, `graphics.js`, `qa.mjs`, `audio.py`). Build new assets only when the story needs them, then save them for reuse. Never edit the installed skill, kit engine, `first-test` or long-form projects.
2. Final: **1080×1920, 30 fps, H.264 MP4 (yuv420p) + AAC**, duration = voice-over (±1 frame).
3. Workflow: build → one low-res preview (540×960, every 2nd frame) → contact sheet + QA report → **wait for owner approval** → final 1080p render in resumable batches → final QA (duration, resolution, fps, audio, freeze/black frames, loudness, sync).
4. No repeated full renders; fix only critical defects between preview and final and re-render only affected frame ranges. Keep previous versions (`_v1/`, `_v2/`…).
5. Rendering note (learned): an empty overlay frame must still re-upload its texture (a tiny draw each frame) or a stale "ghost" graphic lingers.

---
## Remotion production standard (added 2026-11-09)
Status: the v2 system below is implemented in `prototypes/remotion-short-1` but its first full render has NOT been done yet.
- **Input is exactly two files:** the original voice-over (MP3/WAV) and its matching SRT. Never ask for a script or other inputs. Scene planning, characters, camera, animation, audio sync, render and QA are automatic.
- **Always direct final render:** no preview videos, low-res drafts, extra benchmark videos or pauses for video approval. Static contact sheets and automated checks are allowed. Full QA on the final MP4 before delivery. This replaces every earlier "preview first / no final without approval" rule.
- **Camera:** every shot is one purposeful preset (zoom, pan, tilt, follow, dolly, truck, crane). Framing is solved once per shot on its key poses, never per frame. Nodal moves are flattened; moving-camera shots use per-surface plates so counters, floors and walls stay anchored.
- **Characters:** 2D only, never stretched front art or 3D models. Keep front, three-quarter and side designs consistent (woman's kondai, grandfather's beard). Poses blend, mouths follow measured voice energy, walks keep feet planted and close to feet-together before a turn.
- **Props:** hands land on the objects they move; contact shadows on every resting prop; no floating items.
- **Graphics:** one fixed band per graphic per shot. Faces are never covered.
- **Machine:** 4 GB RAM, concurrency 2, target about 0.17-0.19 s/frame where achievable; always measure and report.
- Never modify the installed skill, cartoon-short-kit, first-test or the long-form Remotion workflow.
