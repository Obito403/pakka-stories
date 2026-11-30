# Render performance analysis & optimisation plan (Short 1 final render, measured 2026-11-09 17:21)

Nothing was changed or re-rendered to produce this. Numbers marked **measured** come from frame-file timestamps, the render log, `ps`, `vmstat`, `free`. Numbers marked **estimate** are analytic (pixel/tap counts) and must be confirmed by an instrumented profile after the final render finishes.

## 1. Measured (final render, 1080×1920, 1231 frames)
- Started 16:30:28. At 17:21:42: **442 / 1231 frames** done, elapsed 51 min 14 s.
- Frame-to-frame: mean **6.93 s/frame** (batches: 7.00, 7.10, 6.90, 6.60, 7.19; min 5.9, max 12.9 s; last 50 = 7.18 s). Wall average incl. batch restarts ≈ 6.96 s/frame. No retries, no errors.
- Remaining 789 frames × 6.93–7.18 s = **91–95 min** → render ends ≈ **18:53–18:56**; encode + QA ≈ 10–15 min after.
- Machine: Intel i3-1115G4 (2 cores / 4 threads), 3.6 GB RAM, Intel UHD (Tiger Lake GT2, `/dev/dri/renderD128` present). During the render: CPU ≈ 97 % user (headless Chrome ≈ 327 % of 400 %), load 4.4, RAM available ≈ 0.9 GB, swap used ≈ 2 GB but little active swapping. → **CPU-bound on software GL**, memory is tight but not the main limiter right now.

## 2. Why it is slower than the Remotion long-form workflow (what I could verify)
I only read the Remotion configs (`pakka-stories`, `Videos`); I did not run or time any Remotion render, so I have no measured Remotion speed. Facts: `pakka-stories` is a JPEG-frame Remotion project (2D DOM/Canvas); `Videos` uses `@remotion/three` with `setChromiumOpenGlRenderer("swangle")` and a note "try angle for speed" — i.e. even your Remotion 3D path is software WebGL. Our renderer differs in kind: a full lit 3D scene every frame, 3–4 full-resolution passes, heavy post-processing, big dynamic canvases, one browser page rendering frames one at a time on a CPU that SwiftShader already saturates. A 2D Remotion frame is mostly compositing a few layers (cheap per pixel) and Remotion can render several frames in parallel tabs; ours cannot gain from parallel tabs because the CPU is already ~97 % busy.

## 3. Expensive operations per frame (estimates from the code in `main.js`)
| Operation | What it does at 1080×1920 (2.07 MP) | Share (estimate) |
|---|---|---|
| Depth-of-field pass | 48 taps × (coc + colour) ≈ 96 texture reads per blurred pixel, full-res, on most background pixels (`cinf` 6) | **largest, ~25–40 %** |
| Colour pass | PBR (2 lights + hemisphere + PCFSoft shadow taps + bump + fog), 4× MSAA half-float target + resolve, hundreds of draw calls | ~20–30 % |
| Normal/depth pass | whole scene submitted again full-res with material swap (only depth/card-mask still needed; world ink is off) | ~10–20 % |
| Shadow map | 2048² sun map, all casters re-rendered every frame | ~8–15 % |
| Ink pass | `edgeAt` still runs 16 taps/pixel although `inkAmt = 0` (result × 0) → ~35 M wasted reads | ~3–6 % |
| Bloom | half-res bright-pass + 6 blur passes × 9 taps | ~3–5 % |
| Card canvases + overlay | character cards redrawn 1200×2000 each frame (idle motion changes the key) and uploaded (~10 MB each) + 1080×1920 overlay upload | ~5–10 % (serial JS) |
| Frame capture | `toDataURL` JPEG q.96 + base64 over CDP + file write | ~1–2 % |

## 4. Optimisation options (all savings are estimates; no visual change unless stated)
| # | Change | Est. saving | Visual change | Effort |
|---|---|---|---|---|
| 1 | Skip the ink loop when `inkAmt = 0` | 3–6 % | none | trivial |
| 2 | DOF: half-res blur + 24 taps (same disc, same coc) | 10–25 % | negligible (verify by diff) | small |
| 3 | Bloom at quarter-res / 2 iterations | 2–4 % | negligible | trivial |
| 4 | Depth pass: depth-only material, half-res (DOF only needs depth + card mask) | 8–15 % | negligible at DOF edges | small |
| 5 | Merge static meshes per set/material (fewer draw calls in 3 passes) | 5–15 % | none | medium |
| 6 | Adaptive card canvas size (600×1000 when head < ~150 px on screen) + redraw only when pose changes visibly | 5–15 % on character shots | none if thresholds follow on-screen density | small |
| 7 | Don't upload an empty overlay every frame (only when drawing) | 1–3 % | none | small |
| 8 | MSAA 4→2 (or FXAA) | 5–12 % | slightly more edge aliasing on world geometry | trivial |
| 9 | Static shadow map per scene + blob shadows for characters (or a small 1024² map for the 2–3 cards only) | 8–15 % | **changes character cast shadows** — needs approval | medium |
| 10 | Hardware GL via the Intel iGPU (ANGLE/EGL instead of forced SwiftShader) | **potentially 3–10×, unverified** | none expected; must pixel-diff | needs a short test |
| 11 | Close other apps before big renders (RAM 0.9 GB free, 2 GB swap) | small now; avoids thrash | none | free |
| 12 | Baked environments / cached static backgrounds | low | — | — |
Notes on #12: nearly every shot has camera motion (the reference style), so a cached background image can't be reused; baked lighting (AO/lightmaps) would improve look, not speed. Rendering at 15 fps and interpolating, or lowering resolution, would be faster but changes the delivery spec — **not done without your approval**.
Realistic expectation (hypotheses): items 1–7 together ≈ 25–40 % faster (≈ 4.2–5.2 s/frame); adding 8–9 ≈ 45–60 % (≈ 3–3.8 s/frame); if #10 works the final could drop toward ≈ 1 s/frame (unverified).

## 5. Plan
1. **Now:** let the final render finish untouched (≈ 18:55), then encode + QA + deliver.
2. **After it finishes:** instrumented 10-frame profile (timers around each pass, `gl.finish()`), and a hardware-GL test (headless Chromium with ANGLE EGL on the iGPU); record s/frame per pass in the project.
3. **Engine v5 in a copy** (never the running/approved files): implement #1–#7, validate on ~10 sample frames by pixel-diff against the current engine (mean abs diff < 1/255, no visible change), report real speed-up.
4. **Visual-impacting items (#8, #9)** only with side-by-side stills for your approval.
5. **Rules for every future Short:** always render one full-res test frame first (done), log s/frame per batch, keep resumable batches, close other apps, target ≤ 3 s/frame for final renders, and budget time from the measured test (not guesses).
