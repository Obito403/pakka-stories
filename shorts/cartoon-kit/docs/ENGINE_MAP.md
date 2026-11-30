# Engine map — what is reusable and what is story-specific

The supplied engine is a working rendering foundation, but `main.js` also contains the Roman bridge/soldier demo world. A new Pakka Stories episode must replace the story-specific demo world without damaging the reusable renderer.

## `web/main.js` landmarks

| Section / function | Reuse? | Action for a new Short |
|---|---|---|
| Renderer + canvas setup at top | Keep | Keep 1080×1920 renderer and the WebGL context configuration. |
| `// ---------- materials ----------` | Mostly keep | Reuse common toon materials; add business materials only when needed. Remove unused Roman-specific materials if useful. |
| `// ---------- ink / normal-depth contract ----------` | Keep | This is part of the outline/post-processing pipeline. Avoid casual changes. |
| `// ---------- helpers ----------` | Keep | Reuse `add`, `box`, `tbox`, geometry helpers. |
| `// ---------- sky ----------` and `// ---------- lights ----------` | Keep/adapt | Reuse the sky/light system; tune palette and light presets to the location. |
| `// ---------- world ----------` to the cards section | Replace | This contains the demo bridge, gate, hut, temple, river, trees and other Roman-demo geometry. Build the Short's business world here. |
| `// ---------- helmet prop (3D) ----------` | Replace/remove | This is demo-specific. Replace with only the 3D props required by the new story, or remove it and its state handler. |
| `// ---------- cards ----------` | Keep | Reusable 2D character-card pipeline. |
| `// ---------- render targets & post ----------` | Keep | Reusable ink, depth, grade and lens passes. |
| `worldState(S, f)` | Replace | The current function references Roman demo objects (`columns`, `entab`, `roofG`, `cella`, `gateStone`, `eagle`, `bannerCloth`, braces). Replace it with the new world's deterministic frame-state updates. |
| `drawActors(list, cam)` | Keep | Reusable character placement/scale/shadow logic. |
| `helmetState(h)` + `helmetState(W_.helmet)` call | Replace/remove together | If the helmet prop is removed, remove the state function and call; otherwise rename and wire your new prop state consistently. |
| `window.renderFrame` post passes | Keep | Keep the overall render order: scene state → actors → colour pass → normal/depth → ink/grade → lens. |

**Never remove a referenced variable while leaving `worldState()` or the render loop referencing it.** Search for every use before deleting a demo object. After editing, run `node --check web/main.js` and render selected stills immediately.

## `web/story.js` contract

The `main.js` import expects these named exports:

```js
export const FPS = 30;
export const TOTAL = /* total frames, matching the voice-over */;
export const SHOTS = [/* contiguous shot records */];
export const shotAt = (frame) => /* current shot */;
export const LIGHTS = {/* named lighting presets */};
export const lightFor = (shot, frame) => /* resolved light settings */;
export const camAt = (frame) => ({ pos, look, fov, roll, flash, shadowAt });
export const dofAt = (frame) => ({ focus, cinf, near });
export const worldAt = (frame) => ({ /* world state */ });
export const actorsAt = (frame, T) => [/* character cards */];
export const fxAt = (frame, T) => [/* optional effect cards */];
```

Keep these exports stable. The renderer expects each actor object to include at least `key`, `draw`, `x`, `y`, and `z`; optional fields include `s`, `flip`, `yaw`, `roll`, `tint`, `alpha`, `shadow`, `blob`, `ground`, and `order`. `draw` is a function that calls the supplied character/effect drawing API.

## `web/roman.js` contract

This file includes the reusable front-facing character drawing function and outfit presets. `OUTFITS` now includes Pakka Stories business presets. Use `T.characterFront` (preferred neutral alias) or the existing `T.romanFront` API. The alias does not require changing the renderer.

## Shared-kit rule

Run `setup.py` to create a separate project copy. Edit `project/web/*`, not the shared `kit/engine/*`, for story-specific work. That keeps the one-time installed engine stable across multiple Shorts.
