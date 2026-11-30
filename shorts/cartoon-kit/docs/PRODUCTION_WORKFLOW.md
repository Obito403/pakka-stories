# Pakka Stories — production workflow

## One-time skill install

```powershell
powershell -ExecutionPolicy Bypass -File setup.ps1   (run from the pakka-stories-video-skill root)
```

## One-time runtime cache + first project

```powershell
python "$env:USERPROFILE\.claude\skills\pakka-stories-video\shorts\cartoon-kit\kit\tools\setup.py" $env:USERPROFILE\PakkaStories\shorts\first-short
```

The first setup downloads/cache dependencies that were omitted from the source ZIP. Subsequent projects reuse the cached files and shared Playwright/Chromium runtime.

## Per-video input

Preferred:
- `voice.mp3` or `voice.wav` — final narration.
- `script_tamil.txt` — exact final spoken text.
- `final.srt` or `final.vtt` — exact phrase timings if available.

If only voice is available, ask for the exact script before building; if transcription is needed and faster-whisper is installed, use multilingual Tamil (`ta`), not English-only models.

## Per-video production outputs

- `research/sources.md`
- `story/brief.md`
- `story/shot-plan.md`
- `work/words.json` and `work/phrases.json`
- `stills/` and `out/style-check.jpg`
- `frames/`
- `mix_raw.wav`
- final `out/<title>.mp4`
- `out/qa_sheet.jpg`

## Important

The soldier example exists only to show the engine API. Claude must design and code a new business-story world, Tamil Nadu set, cast and shot sequence for every project. No new channel-wide changes should be made to shared kit files while producing individual videos.
