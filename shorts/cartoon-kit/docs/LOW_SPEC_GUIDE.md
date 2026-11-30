# Low-spec rendering guide (CPU / software WebGL, Windows or Linux)

This renderer uses headless Chromium and WebGL/Three.js. On machines without a discrete GPU, Chromium's SwiftShader software renderer may be substantially slower than real-time. Do not promise a fixed render duration.

## Keep scenes efficient

- One primary location per beat; reuse set geometry across shots.
- Prefer low-poly boxes, planes, cylinders and instanced repeated objects.
- Use 6–12 visible story props per shot rather than filling every set.
- Limit active characters to the ones that matter in the current shot; crowds can be simplified cards or small groups.
- Use a modest shadow map (start at 1024; increase only if shadows look visibly poor).
- Avoid dense transparent particle layers, large real-time reflections, complex water, excessive lights and costly post effects.
- Use depth-of-field selectively: hero close-up, object reveal, final beat; keep it off or weak in busy wide shots.
- Keep texture sizes modest and reuse materials/textures.

## Render workflow

1. Render 6–10 representative stills first.
2. Render previews in ranges; use JPEG frames and `RESUME=1` to continue after an interruption.
3. Do not run video rendering and Whisper transcription/image generation simultaneously.
4. Keep the laptop on power and close unused browser tabs/apps.
5. If memory pressure rises, render smaller batches and restart Chromium between batches rather than running multiple renderers.
6. Full output remains 1080×1920/30 fps unless the user explicitly approves a lower final resolution. Preview quality can be reduced by choosing fewer sample frames, not by changing the final output dimensions.

## Performance honesty

The supplied renderer draws three main passes (colour, normal/depth, post/ink/lens). CPU frame time varies by scene complexity, browser version, and hardware. Measure a 30–60 frame sample early and use that measured frame rate to plan; never infer render time from another laptop's result.
