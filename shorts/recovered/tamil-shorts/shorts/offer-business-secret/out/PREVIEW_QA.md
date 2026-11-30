# Preview QA — Short 1 (preview only; final render not started)

- File: `out/preview-540x960.mp4` — 540×960, H.264 + AAC, 41.03 s (voice-over 41.04 s, 1231 frames @ 30 fps planned). Rendered at every 2nd frame (616 frames, 15 fps) and duplicated to 30 fps in the container, so motion looks slightly steppier than the final will.
- Audio: original voice-over unchanged + synthesized music (ducked under the voice) + SFX; loudness −14.9 LUFS integrated, true peak −4.3 dBFS, LRA 2.2 LU. The source WAV itself overshoots 0 dBFS slightly (≈1.02 after resampling) — untouched.
- Sync: shot boundaries and every on-screen number/word use the SRT cue times; SRT vs audio pauses agree within ≈0.15 s (cue 4 starts ≈0.17 s after speech resumes at 5.53 s; cue 5 ≈0.12 s after 7.28 s). Text wording of the audio was not machine-verified (no Tamil ASR run).
- Black frames: none (blackdetect). Freeze check skipped on the 15 fps preview (duplicated frames would trigger it).
- Visual notes: Tamil on-screen text renders correctly; infographic overlays legible; basket with the +4 items is small; gain-bar chart is simple; exp1 shot shows a small shopkeeper; the 3D "1+1" sign is cropped in some shots. None judged critical.
- Not yet done: final 1080×1920 / 30 fps render (≈ 1231 frames, est. 1.5–2 h on this laptop; measured preview speed was 1.68 s/frame at 540×960), final encode with `finish.py`, final QA (freeze/black/loudness/sync) on the full-res MP4.
