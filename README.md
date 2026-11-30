# Pakka Stories video skill: native Windows

This is a complete, self-contained production kit for the Tamil YouTube channel **Pakka Stories**. The long-form
Remotion cinematic engine, the Shorts kit, the GrowKaz audio kit, the baked 3D props, the bundled Tamil fonts, the
channel strategy and the full mistake history are all included. It needs no WSL, no Bash and no `.sh` files.

## Install (once)

1. Unzip `pakka-stories-video-skill.zip` anywhere, for example `D:\pakka-stories-video-skill`.
2. Open PowerShell in that folder and run:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\setup.ps1
   ```
   Options:
   - `-ProjectDir D:\PakkaStories\Videos` puts the working project somewhere else. The default is `%USERPROFILE%\PakkaStories\Videos`.
   - `-SkipShorts` skips the Shorts runtime.
   - `-SkipWinget` is for when you already have Node 22.6+, Python 3.10+ and FFmpeg.
3. Open a **new** terminal, `cd $env:PAKKA_HOME`, start Claude Code and send a voice-over + SRT.
4. Optional, once: run `python tools\calibrate_ref.py <your favourite reference video.mp4>` to set the pacing and look targets.

## Contents

| Path | What |
|---|---|
| `SKILL.md` | The workflow Claude follows (long-form and Shorts) |
| `MISTAKES_AND_QC.md` | Every past mistake from owner reviews and sessions, plus the pre- and post-render gates |
| `setup.ps1` | winget + pip + fonts + skill install + project + verify |
| `engine/` | Remotion 4 project: `src/` holds the code of all videos and the cinematic engine (`src/cine`: sets 1–6, gfx 1–3, Bake3D, BrandSubs, autoplace), `src/characters` holds the Style 1 cast. `tools/` holds the Python and TS tools, `growkaz-audio/` the music/SFX synthesis, `public/3d/` the 10 baked 3D props (coin, gas, glass, grinder, idli, kettle, milk, notes, packet, vada), `public/fonts/` the Noto Sans Tamil and Noto Sans fonts, and `public/pipetest-voice.wav` the voice for the test video |
| `shorts/` | Windows port of the cartoon Shorts kit, plus Shorts code recovered from the transcripts |
| `channel/` | Master System v4, content prompts, topic list, idea bank |
| `tools/calibrate_ref.py` | Optional one-time reference-video calibration |
| `tools/verify.py` | Clean-compile check: Python, TypeScript, node --check, setup.ps1 parse, no `.sh`, no user paths |

## Not included (by design)

- `node_modules` (setup installs them).
- Render outputs and chunks (8 GB).
- The voice-overs and beds of delivered videos (2 GB).
- The owner's AI illustrations for the Samantha video.

The completed videos are protected and never re-rendered, so none of these are needed for new work.

## Licences

- The Noto fonts are under the SIL Open Font License 1.1 (`engine/public/fonts/OFL.txt`).
- Three.js is MIT, and the toon shader keeps its own licence. See `shorts/cartoon-kit/THIRD_PARTY_NOTICES.md` and `kit/vendor/*LICENSE*`.
