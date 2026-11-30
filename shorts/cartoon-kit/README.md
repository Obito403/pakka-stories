# Pakka Stories Cartoon Short — one-time skill package

This package combines the supplied `SKILL.md` workflow and `cartoon-short-kit.zip` engine into one Claude Code skill, customised for **Pakka Stories**: Tamil Nadu business, money, entrepreneurship and real-life storytelling Shorts.

## What this package is

- A reusable Claude Code skill (`SKILL.md`) that tells Claude how to plan, script, animate, render and QA Pakka Stories Shorts.
- The original supplied 2D-character-in-3D-world rendering engine, kept as the foundation.
- Original South-Indian business/story character presets added to the cast.
- Tamil-aware timing support with SRT/VTT first, optional multilingual Whisper and a script/pause fallback.
- A one-time setup script that caches dependencies and shares the Playwright runtime across future Shorts.
- Business-story research rules, visual bible, character guidance, low-spec rendering guidance and project templates.

## Install once

Extract the ZIP, open a terminal in the extracted `pakka-stories-cartoon-short/` folder, then run:

```powershell
powershell -ExecutionPolicy Bypass -File setup.ps1   (run from the pakka-stories-video-skill root)
```

This installs the skill into:

```text
%USERPROFILE%\.claude\skills\pakka-stories-video\shorts\cartoon-kit\
```

Restart/reopen Claude Code if it does not detect the skill immediately. Then ask Claude Code to use `pakka-stories-cartoon-short`.

## First project setup

For the first Short, ask Claude Code to run:

```powershell
python "$env:USERPROFILE\.claude\skills\pakka-stories-video\shorts\cartoon-kit\kit\tools\setup.py" $env:USERPROFILE\PakkaStories\shorts\first-short
```

Three.js r160 and the Pen `toon.ts` helper are bundled in `kit/vendor/`. The first project setup needs internet once only to install Playwright into `kit/runtime/` and download Playwright Chromium (setup.ps1 already does this). It records the versions and source commit in each project's `BUILD_MANIFEST.txt`.

After that initial dependency cache is complete, later Shorts reuse the same local dependencies. No recurring skill or engine update is intended or required for normal production.

## System requirements

- Native Windows 10/11 (PowerShell + Python; no WSL or Bash needed). macOS/Linux also work.
- Node.js 22.6+ and npm.
- Python 3.
- FFmpeg and FFprobe.
- (Git/curl/tar no longer needed: Three.js and toon.ts are bundled) for first-time dependency retrieval.
- Python packages: NumPy and Pillow (the setup script uses a shared venv to install them only if missing).
- Playwright Chromium (installed once by the setup script).

NumPy and Pillow are installed by setup.ps1 with pip. Optional: `faster-whisper` with a cached multilingual model if the user wants word-level Tamil transcription. Do not install a large ASR model automatically on a low-RAM laptop. A final SRT/VTT is preferred when available.

## Use it

Typical flow:

1. Choose a business/money story idea or give Claude a ready script.
2. Research current claims and financial assumptions.
3. Finalise colloquial Tamil narration.
4. Create voice-over externally (or use the user's voice-over).
5. Upload voice-over + final SRT/VTT/script to Claude Code.
6. Claude builds the original Pakka Stories cartoon world, characters, actions, camera moves, financial graphics and sound.
7. Review contact sheet and preview.
8. Render the final vertical MP4 and inspect QA outputs.

The output visual language is **original Ricks-Clips-inspired animation technique**: flat 2D cartoon character cards inside colourful 3D environments. It must not recreate another creator's exact character designs, script, shots or scene sequence.

## Important accuracy note

The supplied source kit is a rendering foundation, not a ready-made Pakka Stories episode. Its `example/soldier/` project is retained only as an API reference. Claude must build a new Tamil business story world, cast, shot plan and audio cue map inside each new project.

The package does not include the browser binary or system FFmpeg/Node/Python binaries; those are OS-specific external runtimes. The one-time setup installs/caches the project-level browser/runtime components and verifies the local prerequisites.
