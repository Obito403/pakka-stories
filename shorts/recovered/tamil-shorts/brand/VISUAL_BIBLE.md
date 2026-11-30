# Pakka Stories — Visual Bible (PROVISIONAL baseline v0.1)

> **Status: provisional.** Based on the Tea Stall scene of `prototypes/visual-style-v1/`. It is **not locked or approved**; the owner approves the style only after reviewing the first production Short preview.
> Values below are read from the prototype code (`web/story.js`, `web/main.js`) and the kit's `roman.js`, not invented.

## 1. Look in one line
Flat 2D bean-head cartoon characters (thick plum ink outline, soft crescent shading) standing inside a colourful, toon-shaded 3D South-Indian street world with painted textures, ink edges, soft shadows, depth-of-field and smooth gliding cameras. Technique is *inspired by* Ricks Clips (2D characters in a dimensional world); every character, set and shot here is original.

## 2. Characters
- Built with the kit's `characterFront` (`OUTFITS` presets in `kit/engine/roman.js`). Front-facing cards only; they always turn to face the camera.
- **Murugesan = preset `teaOwner`**: stout build, warm brown tunic `#76513f`, cream apron `#d8c9a6`, skin `#c99067`, dark hair `#211915`, moustache `#2a1d18`. Naming him Murugesan is a production decision; the preset itself is unnamed.
- **Customer = preset `shopCustomer`**: blue tunic `#3d6d9a`, skin `#c99067`, hair `#241b18`.
- Other ready presets: `teaHelper`, `youngFounder`, `officeWorker`, `deliveryRider`, `marketVendor`, `cashier`, `womanCustomer`, `womanVendor`, `elderShopkeeper`, `customerKid` (see skill `docs/CHARACTER_PRESETS.md`).
- Expressions in use: neutral, smile, grin, shock, relief, laugh, stern. Arm poses in use: hang, reach (with `lift`), point, wave, hip, thumb, up, cheek.
- Rule: keep each character's seed, outfit and proportions identical across the whole Short.

## 3. Environment (tea stall = baseline set)
Roadside stall with red/cream striped awning, yellow hanging signboard with a tea-glass icon (icons only, no text), wooden counter with striped front band, stove table with aluminium kettle and rising steam, red gas cylinder, milk can, shelf of coloured tea tins, biscuit jar, far colourful shop fronts, palms, bushes, hills. Props are built from primitives + canvas-painted textures (`paint.js`). Props must be large enough to read on a phone.
Rules: no real brands/logos; no fake or misspelled Tamil on signs; numbers/icons are fine.

## 4. Palette (from code)
| Role | Hex |
|---|---|
| Ink / outline | `#241726` |
| Awning red / cream | `#d9462f` / `#f6ecd2` |
| Sign yellow | `#f4c542` (outline `#3a2418`) |
| Counter body / top | `#8b5a34` / `#c89455` |
| Tea liquid | `#b8682c` |
| Tea tins | `#e9b43c`, `#c0463a`, `#3f8a6f`, `#7a52a6` |
| Gas cylinder | `#c53b32` |
| Kettle metal | `#cfd3d8` |
| Money note (green) / coin gold | `#7fb27a` / `#e8b83a`, `#f4cd55` |
| Sky top / horizon (day) | `#4a96e0` / `#dcecf5` |
Keep saturation high but controlled; warm daylight, cool blue-teal shadows.

## 5. Lighting (preset `LIGHTS.day`)
Sun azimuth 130°, elevation 48°, colour `#fff0d6`, intensity 2.4; hemisphere sky `#cfe0f4` / ground `#9a8a64`, intensity 1.2; fog `#e6e2cf` (45–420 m); saturation 1.12, vignette 0.2, shadow extent 9 m. Other presets exist in the prototype (`shop` warm interior, `golden` late afternoon) but are not baseline.

## 6. Camera language
- Portrait (9:16) with vertical FOV 40–46°. Eye height ≈ 1.5–1.7 m, distance 6–7.5 m for two-character shots; frame width is only ~2.3 m, so keep both characters within ±0.9 m of the look-at point.
- Moves: wide establish → slow push-in/dolly on the action (smootherstep keys via `camFromKeys`, tiny "creep" so holds never freeze). Look-at stays on the action; shallow depth-of-field (`cinf` ≈ 7–8, focus on subject).
- One focal idea per shot; protect the central safe area; no cuts without a reason (new beat / reveal).

## 7. Animation principles
Every on-screen character always has life: blink (`blinkAt`), breathing/sway (`idle`), head tilt. Actions follow anticipation → action → settle (e.g. jug travels stove→hand, tilts, stream pours, glass fills, then is handed over). Props animate from deterministic functions of frame number (no `Math.random`/`Date.now`). Steam, bunting, coins, notes are driven from `worldAt(frame)`.

## 8. Financial infographic style (explanations only)
Inspired by The Curious Plot's simple explainer approach, used *only* where money is explained: big bold numbers, one number reveal at a time, coin/cup icons, a simple split of a ₹ amount, a clear "மாதிரி கணக்கு" (illustrative) label. Few elements, large type, no spreadsheets. Never call revenue "profit"; never show invented figures.

## 9. Reusable assets (where they live today)
| Asset | Location |
|---|---|
| Tea-stall set (geometry, materials, steam/jug/glass/note rigs) | `prototypes/visual-style-v1/web/main.js` — "SET A" block + `worldState` tea branch |
| Tea timeline (jug/pour/fill/note/glass state, cameras, actors, fx) | `prototypes/visual-style-v1/web/story.js` — `teaState`, `CAMS.tea`, `actorsAt` |
| Character engine and presets | `~/.claude/skills/pakka-stories-cartoon-short/kit/engine/roman.js` (+ `toon.js` build in each project's `web/`) |
| Motion helpers | `web/motion.js` (`camFromKeys`, `idle`, `blinkAt`, `walk`, `M.smooth/back`) |
| Painted textures | `web/paint.js` |
| Render / sheet / finish tools | skill `kit/tools/` (`render.mjs`, `sheet.py`, `finish.py`, `timing.py`) |

## 10. Known limitations of the baseline (don't spend time on these for Short #1)
Cards are front-facing only (no side-view walk). Market-street and shop-counter scenes are unfinished experiments. Prototype render is 540×960; style has not yet been checked at 1080×1920.

## 11. Approval log
- v0.1 provisional — awaiting owner review of the first production Short preview. **Not approved.**
