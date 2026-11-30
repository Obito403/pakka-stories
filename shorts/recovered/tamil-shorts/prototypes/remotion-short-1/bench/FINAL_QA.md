# Short 1 (1+1 FREE) in Remotion: final QA, 2026-11-09

Output: `out/short1_final.mp4` (20.7 MB). Earlier render kept as `out/short1.mp4` and `out/short1_r1.mp4`.

## Render (measured)
| | |
|---|---|
| Frames | 1231 at 1080x1920, 30 fps |
| Wall time | 3:29.01 (0.170 s/frame) |
| Original renderer | about 6.93 s/frame, so about 41x faster per frame |
| Peak RSS, node + chrome | 2772 MB |
| Minimum available RAM | 134 MB (tight on this 3.6 GB machine) |
| CPU | `time` reports 111%, which undercounts Chrome child processes. Whole-tree CPU was not sampled. |

## File and audio checks
- H.264 yuv420p, 1080x1920, 30/1, 1231 frames. AAC 48 kHz stereo. Duration 41.045 s. No decode errors.
- Black frames: 0. Frozen spans of 0.4 s or more: 0.
- Loudness -14.9 LUFS, peak -4.4 dBFS, LRA 2.3 LU.
- Against the approved mix: lag 0.0 ms, correlation 0.9999. The file carries 576 extra samples (12 ms) of AAC padding.
- `public/voice.wav` and `public/voice.srt` are byte-identical to the originals (sha256).
- No burned-in subtitles.

## Character corrections
Characters are drawn live and are never in the plates, so **no scene plate needed re-baking**. All 35 plate sets still cover all 1231 frames exactly once.

Woman, side view (new true-profile art): kondai at the back of the crown, jasmine, bindi, near earring, necklace, plus the skirt and gold belt the side view was missing.
Woman, three-quarter: the bun moves toward the back of the head when she turns. Straight-on is unchanged.

Grandfather, side view (new true-profile art): long beard from sideburn along the jaw, attached under the mouth and chin, in the exact front-design colour `#c9c1b5`. Also glasses, vibhuti, tilak, tunic hem and gold belt. Stray side-only buttons removed.

Nothing is stretched from front artwork. No back-facing pose exists in this Short (only front, three-quarter and side).

## Other changes
- Grandfather's warehouse entrance start moved from x 1.6 to x 0.85. The trolley was hiding his face around 22 s, which also happened in v4.
- Floor shadows now also appear for characters walking left. They were missing in the first Remotion render.
- Trolley and coin-column sprites re-baked (their size and placement were wrong in the first Remotion render). Both now match v4 more closely.

Comparison against the first Remotion render, sampled every second: mean difference at or below 1.27/255 outside the changed shots, largest 10.96 at frame 660 (the moved grandfather).

## Known limits
- A side-to-front pose snap remains where a walk stops (frame 968 to 969, and at 2.4 s). It is in the original design too.
- Character shadows fall on the floor only, not on the counter or walls.
- Props are flat sprites: basket items do not spin in flight.
- Parallax is planar per layer, so there are slight framing differences from v4.
- Characters have no bloom, vignette or depth of field.
- In the close-up near frame 830 the beard tip runs off the bottom of the frame.
- SRT was checked against audio for timing only, not Tamil wording.
- Narration flags in `research/sources.md` are unchanged.
- Visual style remains provisional until approved.
