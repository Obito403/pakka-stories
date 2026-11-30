# Style reference analysis — 3 reference Shorts (owner-supplied) → Pakka Stories (Tamil Nadu)

Analysed 2026-11-09: "The Ancient Jar That Warned an Empire", "Why Perfect Railroads Don't Work", "The Job Nobody Wants in Japan".
Frames/contact sheets: `brand/reference/` (internal reference only; never reuse their characters, props, shots or scripts — we copy the *grammar*, not the content).

## 1. Measured
| | Jar | Railroads | Japan job |
|---|---|---|---|
| Length | 64.9 s | 65.2 s | 60.6 s |
| Format | 720×1280, 30 fps, H.264/AAC | same | same |
| Loudness | −14.1 LUFS | −14.1 LUFS | −14.1 LUFS |
| Scene changes detected (sensitive) | 12 | 24 | 19 |
Hard cuts are rare; changes happen through continuous camera moves, whip-blurs and cross-dissolves, so the picture is **never static** (a new composition roughly every 1.5–3 s when sampled).
All three have **burned-in word-by-word captions** (white, heavy black outline, centre-lower).

## 2. What the look actually is
**Characters (2D, drawn):** big round "bean/egg" white-cream heads (head ≈ half the body), tiny dot or ring eyes, thick expressive brows, small mouths, **thin black noodle arms and legs**, small costume-shaped bodies with clear identifying props (hat/cap, tie, uniform, buttons, sash). Thick dark outline on the *character only*. Very strong acting: teeth-grin, rage face (purple + steam puffs), sweat drops, blush, wide ring eyes, deadpan stares; extreme face close-ups that fill the frame. Each character keeps one signature colour + hat.
**World (3D, rendered):** genuinely dimensional, game-engine-quality: physically-based textures, soft real shadows, depth-of-field, bloom/glow, atmospheric fog, volumetric sun shafts, strong ambient occlusion. **The world has NO ink outline and no cel banding** — only the characters are outlined, which is what makes them pop. Set dressing is dense and story-specific (throne hall, canyon railway bridge, office with tape-marked desks).
**Props:** fully modelled hero props that become the star of macro shots (bronze dragon jar, red FIRE button, locomotive, phone with inbox UI, calendar, clock). Information is delivered *inside the world*: newspaper, signboards, phone screen, wall calendar, cutaway cross-section diagram — not floating slides.
**Colour script:** each beat has a clear warm/cool scheme: orange canyon vs deep-blue sky; red + gold throne room; moonlit blue night; sunset gold sky; green office wall with yellow sun-beam and blue carpet; indigo night office with a warm lamp. High saturation, strong contrast, a glowing key light, clean deep shadows. No grey, no sepia.
**Camera:** constantly moving — fly-throughs, vertigo drops, orbit/tilt/dutch angles, ground-level macro crawling along rails, long-lens shallow depth of field, hero low angles, scale jumps (macro prop → wide establishing). Characters are small in wide shots and huge in close-ups.
**Effects:** hand-drawn 2D FX on top of the 3D (steam puffs, sweat, sparkle, impact lines), whip-pan blur and dissolve transitions, glow on lights.
**Sound/pacing:** voice-over driven, ≈ −14 LUFS, captions track every word, a new visual idea about every 2–3 s.

## 3. Tamil Nadu adaptation (same grammar, our own world)
**Characters** (bean heads + noodle limbs, TN costume as the identity): veshti-shirt shopkeeper with *thundu* towel and spectacles; auto driver in khaki shirt; tea master with apron and towel; saree / half-saree / salwar customers with bindi, jasmine, bangles; school uniform kids; IT-park worker with ID lanyard; farmer with turban-towel; bus conductor with ticket bag; temple priest with vibhuti; fisherman with lungi and net. Keep per-character signature colour + one hero accessory.
**Environments** (rich 3D, warm saturated TN palette — kumkum red, turmeric yellow, peacock blue, jasmine white, marigold orange, banana-leaf green, kavi red-white temple stripes): gopuram + temple street and tank; Chettinad mansion with pillared courtyard and athangudi tiles; Madurai/Chennai bazaar street with awnings and flower sellers; tea kadai and kirana shop; Koyambedu-style vegetable market; Chennai Central / suburban train and platform; Pamban-style sea bridge; Nilgiri toy train; Marina beach and fishing boats; Tiruppur garment factory; Sivakasi printing/cracker unit; Coimbatore pump/textile factory; OMR IT park office; coconut/banana farms of Pollachi; TNSTC bus stand; school classroom; home with kolam at the door; mess with banana-leaf meals; filter-coffee tumbler/davara as macro props; Tamil signboards (only real, correctly spelled text).
**Hero-prop macro shots** for Tamil business stories: cash drawer, ledger, weighing scale, tea glass pour, auto meter, ration card, UPI QR board, bill book, gold chain tray, textile roll.

## 4. Gap between that look and our current engine (honest)
| Aspect | Reference | Our pipeline today | Feasible upgrade |
|---|---|---|---|
| World shading | soft PBR, no outline | toon bands + black ink outline on the world | Turn off world ink/toon; use `MeshStandardMaterial`, hemisphere + sun + shadow, fog, vignette; keep character cards outlined. **Big visual win, moderate effort.** |
| Light/atmosphere | volumetric shafts, bloom, DoF | simple sun, simple DoF | Add bloom pass, fake god-rays (additive quads), colour-graded sky gradients; DoF already exists. |
| Set detail | dense, story-built | primitives, ~50 meshes/scene | Build a reusable **Tamil Nadu set kit** (shop, street, temple, station, office, mess) — largest time cost, reusable across all Shorts. |
| Hero props | detailed models | boxes/cylinders | Build ~20 reusable detailed props (lathe/extrude shapes + painted canvas textures). |
| Characters | noodle-limb bean heads | front card + `bodySide` walk + head accessories | Add noodle-limb body option, more poses/emotes, 2D FX (steam, sweat, sparkle) — mostly drawing code. |
| Camera | constant fly-through, macro, whip | smooth push-ins + fits | Add whip-pan/dissolve transitions, orbit and low-ground macro moves, per-shot camera paths. |
| Text-in-world | newspaper, phone UI, signs | overlay graphics | Add world-space sign/phone/ledger textures. |
| Render cost | (their GPU engine) | CPU SwiftShader, ≈ 1.7–5 s/frame | PBR + bloom will slow renders ≈ 1.5–3×; final 1080p likely 3–5 h per Short on this laptop. |
We cannot match their fidelity 1:1 on this laptop; the realistic target is: **outline-free soft-lit 3D world + inked 2D characters + constant camera motion + hero-prop macros + warm/cool colour scripts**.

## 5. Recommended order of work
1. Engine look-dev (1 test scene, one TN set): no-ink PBR world, new light/colour script, bloom/god-rays, noodle-limb character option → compare against references → owner approval.
2. TN set kit v1 (tea kadai/kirana shop, bazaar street, temple street, station) + prop kit.
3. Transition library (whip-pan, dissolve, macro-to-wide) and 2D FX.
4. Re-skin the current 1+1 Short only if the owner wants it before moving on.

## 6. Decisions needed from the owner
- Burned-in word-by-word captions like the references? (Our rules currently say *no* captions unless requested.)
- Start with the engine look-dev (step 1) before finishing the 1+1 Short's final render?
