# look-dev-v2 — soft-lit 3D world + inked 2D noodle-limb characters (Tamil Nadu temple street, golden hour)

Status 2026-11-09: first look-dev pass done, **awaiting owner review**. Not production. Engine copy only; installed skill / kit / first-test / 1+1 Short untouched.

## What changed vs the earlier toon-outlined engine (all in `web/main.js`, `web/toon.js`)
- World materials: `MeshStandardMaterial` (soft PBR) instead of toon bands.
- World ink outline removed (`inkAmt` uniform = 0). Only the 2D characters keep their drawn outline.
- Bloom pass (half-res bright-pass + separable blur), camera-side fill light for back-lit scenes, lower saturation grade (1.16) so skin stays natural.
- `noodle:true` option for `characterFront` (thin black arms/legs, small round hands).
- New set `tn`: seven-tier painted gopuram + kavi-striped walls, 11 coloured shopfronts with awnings/produce/banana bunches, thatched tea kadai (steam, glasses, cylinder), auto-rickshaw, palms, bunting, marigold garlands, wires, light shafts, dust.
- `web/story.js`: 4 test shots (crane-down, ground macro, orbit, face close-up). `web/tn_piece.js` = the set source (already merged into `main.js`).

## Outputs
`out/look-dev-v2-540x960.mp4` (8 s, no audio) · `out/look-dev-contact-sheet.jpg` · `out/comparison-board.jpg` (reference top row vs ours bottom row).
Render speed: ~2.7–3.2 s/frame at 540×960 (every 2nd frame) → 8 s preview ≈ 6 min.

## Honest comparison with the three references
Matches: warm golden-hour mood, saturated colour, no outline on the world, inked simple characters with thin limbs, moving camera (descent, macro, orbit, close-up), glow around the sun.
Still far behind: surface detail (our shapes are plain colour blocks vs their painted PBR textures), prop modelling, contact shadows / ambient occlusion, clutter and dressing, light/shadow variety, volumetric shafts (ours are flat quads), face-acting range, road shows lit rectangles (shadow-map banding), sun disc still too bright, gopuram crown reads as a red dome. The stall in close-ups is a flat red slab.

## Next (if approved)
1. Texture + detail pass on the TN set (painted brick/plaster/wood/cloth, tile roofs, relief on the gopuram), contact-shadow blobs / fake AO, softer shadow filtering.
2. Prop kit (tea glass/kettle, scale, ledger, cash drawer, auto, scooter, flower baskets, signboards with real Tamil).
3. More character emotes and 2D FX (steam, sweat, sparkle); transitions (whip-pan, dissolve).
4. Only then re-skin a Short. Expect final 1080p renders of ~3 h+ per 40 s Short on this laptop (estimate).

---
## Detail pass (2026-11-09, second pass) — `web/tn_piece2.js` merged into `web/main.js`
Added: painted bump-mapped surfaces (weathered plaster with grime/dado/exposed brick, stone blocks, thatch, kavi stripes, asphalt cracks, cobbles), contact-shadow blobs, soft additive light shafts (gradient-faded), kolam on the road, petals, richer gopuram (pilasters, finials, columned entrance, striped vault, gold kalasams), 11 detailed shopfronts (shutters, tiled roofs, garlands, crates/sacks/cylinders), detailed tea kadai (jar shelves, lit stove, kettle, stools, string lights), auto-rickshaw detail, palms with painted trunks.
Outputs: `out/look-dev-v2-detail-540x960.mp4`, `out/look-dev-detail-contact-sheet.jpg`, `out/comparison-board-detail.jpg`. Preview speed ≈ 2.9 s/frame at 540×960.
Result: wide shots are now close to the reference mood and clearly Tamil Nadu. Close-ups are still flatter than the references (large plain surfaces, no ambient occlusion, little clutter).
Known gaps: no AO / soft contact darkening inside the stall, shadow filtering is hard-edged, limited facial acting range, side-view walker not on screen in these shots, no 2D FX (steam puffs/sweat/sparkle) or whip/dissolve transitions yet.

---
## Character + FX pass (2026-11-09, third pass)
New reusable modules: `web/accessories.js` (TN character accessories: bun+jasmine+bindi+earrings+necklace, glasses, vibhuti/tilak, thundu towel, lanyard+ID, turban, school tie, sweatband, sacred thread), `web/fx2d.js` (steam puffs, sweat drops, sparkles, shock lines, anger vein, `fxCard` placement helper).
Engine (`web/toon.js`): expressions `rage, worry, smug, wide, joy`; `skin` override (purple rage); `blush`; `noodle` limbs; presets `autoDriver, schoolKid, itWorker, farmer, priest`. `web/main.js`: whip-pan blur (`whip`) in the final shader.
Test film (12 s): crane → tea-stall macro → orbit (price shock: sweat, shock lines; smug keeper: sparkles) → whip-pan → driver walks in (side view) → purple rage with steam + vein → close-up → cast line-ups.
Outputs: `out/look-dev-v2-characters-fx-540x960.mp4`, `out/characters-fx-contact-sheet.jpg`, `out/comparison-board-characters-fx.jpg`. Speed ≈ 3.3 s/frame (every 2nd frame at 540×960; 12 s ≈ 10 min).
Honest gaps vs references: faces simpler (no pupils/teeth variety beyond the presets), characters smaller in medium shots, no cel shading/rim light on characters, costumes flatter, dissolve transitions not done, 2D FX are simple.
