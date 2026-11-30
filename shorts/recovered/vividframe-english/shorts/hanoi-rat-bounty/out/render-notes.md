# Render notes — The Hanoi Rat Bounty (v1, 2026-11-14)

- Output: out/The-Hanoi-Rat-Bounty.mp4 — 1080x1920 (upscaled from 720x1280 balanced), 30 fps, H.264 yuv420p, 1672 frames, 55.733 s; AAC 48 kHz stereo 192k.
- Render: balanced profile, 1672 frames in 34.8 min wall (renderer avg 1.25 s/frame; benchmark on S23–S24 was 0.92 s/frame). One stall of ~10 min mid-render (laptop pause/throttle).
- Encode: finish.py 88 s. Audio re-muxed with +1.9 dB after measurement (finish.py single-pass loudnorm landed at -15.9 LUFS).
- Loudness (measured on final MP4): -14.0 LUFS integrated, 1.9 LU LRA, -2.1 dBTP true peak.
- Checks: 0 freeze / black spans (freezedetect 0.4 s, blackdetect 0.05 s); no silence > 1.5 s; contact sheet at 0.5 s (qa_sheet_0.5s.jpg).
- Known issues: S05 swarm rats read as specks and the pull-back briefly shows an empty beige area above the villas; S31 holds ~2.7 s on a near-static dish before the reveal; voice take contains 173 clipped samples from the TTS source; not yet watched/listened at normal speed by a human.
