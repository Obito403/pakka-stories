# Preview QA v2 — Short 1 (preview only; final 1080p render NOT started)

File: `out/preview-v2-540x960.mp4` — H.264 + AAC, 540×960, 41.03 s (voice-over 41.04 s). Rendered at every 2nd frame (15 fps, 616 frames) and duplicated to 30 fps in the container, so motion is steppier than the final will be. Previous version kept in `_v1/`.

## Automated checks
| Check | Result |
|---|---|
| Graphics overlapping faces (`qa.mjs`, all 1231 frames) | **0** |
| Faces cropped by frame edge (fitted shots; tracking/product shots checked for the walking customer) | **0** |
| Overlay content outside safe area (x 60–1020, y 150–1560) | **0** |
| Overlay scaled below 60 % (too cramped) | **0** (min 97 %) |
| Black frames (`blackdetect`) | none |
| Loudness | −14.9 LUFS integrated, true peak −4.3 dBFS, LRA 2.2 LU |
| Duration vs voice-over | 41.033 s vs 41.04 s (≤ 1 frame) |
| Freeze check | skipped on the 15 fps preview (duplicated frames would false-trigger); runs on the final |

`qa.mjs` projects each character's head into the frame for every frame and tests it against the drawn graphics. It cannot see **3D props** hiding a face; that was checked by eye on the contact sheet and test stills.

## Defects found and fixed during this pass
- Stale "ghost" overlay (faint "!" / carton drawn ~2 s after it should vanish): empty overlay frames were not re-uploaded to the GPU. Fixed in `web/main.js`; the 58 affected frames were re-rendered and patched (not the whole preview).
- Offer graphic invisible on frame 0: fixed (visible from the first frame).
- Mirrored face projection in my own QA tool: fixed and all checks rerun.
- CTA faded in the last 0.2 s: now fully visible to the last frame.

## Known weaknesses (not fixed)
- Basket items are visible but still smallish in the wide two-shot (34–35 s); a tighter basket shot always cropped a face, so the wide framing was kept.
- Warehouse is a long aisle with racks, bulbs and haze but remains simple geometry (flat-shaded cartons).
- Cards are front-facing only; walking is a bobbing step with a slight turn, not a side-view walk.
- Preview is half resolution; style has not been checked at 1080×1920. Style remains provisional until the owner approves.

## Narration flags (unchanged narration; see `research/sources.md`)
cue 3 (04.5–05.3 s) absolute "no loss" claim · cue 10 (14.9–16.7 s) "in any case ₹20 profit" (margin before expenses) · cue 12 (19.5–21.2 s) company bears offer cost · cues 13–15 (21.8–28.5 s) near-expiry clearing · cue 18 (32.6–34.5 s) "four extra items" unsourced · cue 19 (35.0–36.3 s) "that is their real profit".

## Not done yet
Final 1080×1920 / 30 fps render (1231 frames; estimated ~1.5–2 h on this laptop, extrapolated from 1.6–1.9 s/frame at 540×960 for every 2nd frame) and the final QA on the full-resolution MP4. Waiting for owner approval.
