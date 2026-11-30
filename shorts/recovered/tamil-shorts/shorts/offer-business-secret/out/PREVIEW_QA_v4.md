# Preview QA v4 — Short 1 (new look: soft-lit 3D world + inked noodle-limb 2D characters). Preview only; final 1080p NOT started.

File: `out/preview-v4-540x960.mp4` — H.264 + AAC, 540×960, 41.03 s (voice-over 41.04 s). Rendered at every 2nd frame (15 fps, 616 frames, 2.15 s/frame) and duplicated to 30 fps, so motion is steppier than the final. Previous versions: `_v1/ _v2/ _v3/`.

## What changed vs v3
Engine: soft PBR world (no toon bands, **no ink outline on the world**), painted-grain bump on every flat colour, bloom, camera-side fill light, whip-pan blur at cuts (21.8 s, 28.5 s, 30.4 s). Characters: thin noodle limbs (front + side-view walk), module-based accessories (glasses/vibhuti/tilak/towel; bun+jasmine/bindi/earrings/necklace), new expressions at beats (worry, wide ring-eyes, smug), 2D FX beside faces (sweat 3.6–4.5 s, shock lines 14.9–15.6 s, sparkles 4.6–5.4 s and 35.0–35.8 s). Shop: painted weathered walls, grouted tile floor with bump, panelled counter + wood top, frame + clock, doorway light shafts, dust, contact shadows. Warehouse: stained concrete, hazard stripes, overhead pipes, hanging chains, light shafts.
Kept: first-frame 1+1 hook, face-safe overlay layout, sequential ₹100 → −₹80 → ₹20 graphic + "கடை செலவுகளுக்கு முன்" clarifier, large "மாதிரி கணக்கு", four basket items in a row, CTA composition, original audio + SRT (unchanged).

## Automated checks
| Check | Result |
|---|---|
| Graphics overlapping faces (all 1231 frames) | 0 |
| Faces cropped by frame edge | 0 |
| Overlay outside safe area | 0 |
| Overlay scaled < 60 % | 0 (min 97 %) |
| Black frames | none |
| Loudness | −14.9 LUFS, true peak −4.4 dBFS, LRA 2.2 LU |
| Duration vs voice-over | 41.033 s vs 41.04 s |
Not machine-checked: 3D props or set pieces hiding a face (checked by eye on the contact sheet), foot sliding, wall penetration (set designed with a doorway; walking paths cleared). Freeze check skipped on the 15 fps preview.

## Known weaknesses
- Characters are still simpler than the references (smaller faces' detail range, no cel shading/rim light, flat costumes).
- Warehouse overhead pipes read as heavy diagonal lines in some wide frames; the warehouse is still simple geometry.
- Whole picture is warm/yellow; some top-of-frame sky areas are plain cream.
- Hard-edged shadows; no ambient occlusion inside the shop.
- Cards are front-facing except the side-view walks.
- Preview is half resolution; the new look has not been checked at 1080×1920.

## Narration flags (unchanged narration; exact timestamps in `research/sources.md`)
cue 3 (04.5–05.3) absolute "no loss" · cue 10 (14.9–16.7) "profit in any case" (margin before expenses) · cue 12 (19.5–21.2) company bears the offer cost · cues 13–15 (21.8–28.5) near-expiry clearing · cue 18 (32.6–34.5) "four extra items" unsourced · cue 19 (35.0–36.3) "that is their real profit".

## Not done
Final 1080×1920 / 30 fps render of all 1231 frames (estimated ~3 h or more on this laptop, extrapolated from 2–3 s/frame at 540×960 every 2nd frame; real speed unknown until a full-resolution test) and final QA on the full-resolution MP4. Waiting for owner approval.
