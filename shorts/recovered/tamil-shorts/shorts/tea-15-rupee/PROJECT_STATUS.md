# tea-15-rupee — status (2026-11-09)

**State: waiting for the owner's voice-over.** Nothing has been rendered for this Short; no engine file was modified.

Done: Visual Bible v0.1 (`<PROJECTS>/brand/VISUAL_BIBLE.md`, provisional), Tamil script, figure/source sheet, shot plan + workload estimate.

When `voice/voice.mp3` (+ optional final SRT/VTT) arrives:
1. Run timing: `timing.py voice.mp3 --srt final.srt --out work` (or script+pause fallback; check `alignment_report.txt`). Total frames = round(duration × 30). Do not rewrite/retime the audio.
2. Create the project engine via the installed skill's `setup.py` into a **new** folder, or copy `prototypes/visual-style-v1/web` (tea set) — do not edit the skill, kit or `first-test`.
3. Build `story.js` from phrase timings; add the infographic-card helper; proofread all Tamil on-screen text.
4. One preview render (540×960, every 2nd frame) → contact sheet → fix critical defects only.
5. Final 1080×1920 / 30 fps render in resumable batches, `audio.py` + `finish.py`, then verify duration, resolution, fps, audio presence/sync, black/frozen frames, loudness.
6. Style remains PROVISIONAL until the owner approves the preview.
