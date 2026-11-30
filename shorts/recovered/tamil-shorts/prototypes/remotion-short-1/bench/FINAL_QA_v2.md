# Short 1 v2: final QA, 2026-11-09
Output: `out/short1_final_v2.mp4` (23.1 MB). Backup `out/short1_final.mp4` unchanged (20,706,971 bytes).

## Render (measured)
| | |
|---|---|
| Frames | 1231 at 1080x1920, 30 fps |
| Wall time | 3:34.90 (0.175 s/frame) |
| Peak RSS, node + chrome | 3201 MB |
| Minimum available RAM | 250 MB |
| CPU | `time` reports 112%, which undercounts Chrome children. Whole-tree CPU not sampled. |
| Plate bake (one-time) | 119 plates in 1049.7 s in the main pass, plus small re-bakes of changed shots |

## File and audio
- H.264 yuv420p, 1080x1920, 30/1, 1231 frames. AAC 48 kHz stereo, 41.045 s. No decode errors.
- Black frames 0. Frozen spans of 0.4 s or more: 0. No dark plate gaps in any frame.
- -14.9 LUFS, peak -4.4 dBFS, LRA 2.3 LU.
- Against the approved mix: lag 0.0 ms, correlation 0.9999.
- `public/voice.wav` and `public/voice.srt` byte-identical to the originals. No burned-in subtitles.

## Preflight (`tools/preflight.mjs`, PASS)
- Every frame has exactly one plate set. 37 plate sets, 124 plates.
- Surface test point error 0.000 px in moving-camera shots.
- Worst plate coverage used 0.971. No camera jerk flagged.
- No graphic covers a face. No face cropped, except where a character walks in from the frame edge (hookA, exp3a, extraA are exempt).

## Limits
- The anchor test covers points on each surface plane. In moving-camera shots, objects sticking out from a plane (shelf goods, pallets) can still slide slightly; that was not measured.
- Mouth movement follows voice loudness, not individual syllables. Who speaks each cue was assigned in the story file.
- Walk-to-stand was checked frame by frame on the first stop only. The other three stops were checked on sampled stills.
- Checked through stills and numeric checks; not watched as playing video.
- Character shadows reach the floor and the counter front, not other walls. Props remain flat sprites.
- Narration flags in `research/sources.md` unchanged. Visual style remains provisional.
