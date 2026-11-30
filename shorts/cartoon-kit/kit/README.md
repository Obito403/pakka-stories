# Pakka Stories Short Kit

This is the supplied cartoon-short engine plus the local Pakka Stories character presets and setup tools.

- `engine/` — Three.js 3D world/post-processing renderer, character-card pipeline, painted materials and cast source.
- `tools/` — one-time bootstrap, render, voice timing, contact sheet, final encode and QA.
- `example/soldier/` — original technical API example; reference only, not channel content.
- `vendor/` — populated on first successful setup with Three.js r160, upstream `toon.ts` and their license/source notes.
- `runtime/` — populated on first project setup with a shared Playwright package; Chromium is cached in the user's Playwright cache.

First project setup:

```powershell
python tools/setup.py $env:USERPROFILE\PakkaStories\shorts\first-short
```

See the root `SKILL.md` for the complete production contract.
