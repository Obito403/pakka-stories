# Render notes — Project Pigeon (v1, 2026-11-14)
- Output: out/Project-Pigeon.mp4 — 1080x1920 (upscaled from 720x1280 balanced), 30 fps, H.264, 1598 frames, 53.267 s; AAC 48 kHz stereo.
- Render: balanced, 1598 frames in 14.2 min (renderer avg 0.53 s/frame; 852 s wall incl. start-up). Encode 85 s.
- Loudness (measured on final): -14.0 LUFS, LRA 2.5 LU, true peak -1.9 dBTP (finish.py landed at -16.0; +2.0 dB applied after measuring).
- Checks: 0 freeze/black spans; frame count matches; contact sheet every 0.5 s (qa_sheet_0.5s.jpg); S23 checked every 4th frame (bomb drop → squish → pop works).
- Voice: Charon en-US, peak -3.0 dBFS, no clipping this time.
- Known weak spots: S22 x-ray still busy; S28 pigeon on the podium is small; in S23's last ~1.2 s the caption overlaps the small peeking pigeon; not yet watched/listened at normal speed by a human.
