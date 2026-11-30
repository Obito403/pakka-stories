---
name: pakka-stories-video
description: Turn a Pakka Stories Tamil voice-over (WAV/MP3) and its matching SRT into a finished video on native Windows (no WSL, no Bash) - 16:9 1080p 30 fps long-form with the Remotion cinematic engine, brand subtitles, ducked BGM/SFX, stems and automatic QA, or a 9:16 Short. Use when the owner sends a voice-over + SRT, says "create video" / "video pannu" / "short pannu", asks for render status, or asks to set up, test, calibrate or fix the Pakka Stories pipeline.
---

# Pakka Stories video skill (native Windows)

Everything runs from PowerShell or Command Prompt with `python`, `node`/`npx` and `ffmpeg`. There are no `.sh` files
and nothing needs WSL. All tools are Python or Node scripts that take argument lists, so folder names with spaces work.

## Where things are

| What | Path |
|---|---|
| This skill | `%USERPROFILE%\.claude\skills\pakka-stories-video\` (called `<skill>` below) |
| Working Remotion project | `%PAKKA_HOME%` (default `%USERPROFILE%\PakkaStories\Videos`), created by `setup.ps1` from `<skill>\engine` |
| Machine/engine rules, protected videos, standing corrections | `%PAKKA_HOME%\CLAUDE.md` |
| Creative standard (palette, structure, rhythm, audio, subtitles) | `%PAKKA_HOME%\PAKKA_STORIES_STYLE_BIBLE.md` |
| **Every past mistake + pre/post render gates** | `<skill>\MISTAKES_AND_QC.md` |
| Channel strategy and topic planning | `<skill>\channel\` (Master System v4, Contents, IDEA_BANK) |
| Shorts kit and recovered Shorts code | `<skill>\shorts\` (read `shorts\README.md`) |
| Optional style calibration targets | `<skill>\calibration\active.json` (only if the owner ran it) |

If `%PAKKA_HOME%` is not set or has no `package.json`, run setup first (below) instead of guessing paths.

## Read first, every time

1. `%PAKKA_HOME%\CLAUDE.md` and `PAKKA_STORIES_STYLE_BIBLE.md`.
2. `<skill>\MISTAKES_AND_QC.md`. A mistake listed there must never appear again.
3. `<skill>\calibration\active.json` if it exists. Use its `targets` (average shot length, max hold, saturation, motion)
   as pacing and look targets. Loudness and format always stay on the channel spec. If it doesn't exist, use the
   defaults in the Style Bible. Never ask the owner to calibrate; it is optional.

## Rules that never change

- The owner's only inputs are a voice-over and an SRT. Do not ask for scene prompts, visuals, music, SFX or edits.
  Ask only if an input is missing or broken, a serious ambiguity can't be resolved, or paid access would be needed.
- Never use ASR or TTS, never change the voice, never rewrite the SRT text.
- No image/video generation provider and no paid APIs. Everything is built with the engine: SVG sets, Style 1
  characters, baked 3D props, gfx and FFmpeg.
- Never modify or re-render completed videos (see CLAUDE.md). New features are opt-in props or new files. A better
  3D prop is baked under a new name.
- Never invent financial figures (MISTAKES §2).
- Do not claim success without checking the rendered file. Say what is unverified.

## One-time setup (owner runs once)

```powershell
powershell -ExecutionPolicy Bypass -File .\setup.ps1
```

This installs Node LTS, Python 3.12 and FFmpeg with winget, then pip packages and per-user fonts. It installs this
skill, creates `%PAKKA_HOME%` (without overwriting), runs `npm ci` and gets headless Chrome. It also prepares the
Shorts runtime and finishes with `python tools\verify.py` (clean compile). Re-running it is safe.

**Optional one-time reference calibration.** Offer it once and never require it:

```powershell
python "$env:USERPROFILE\.claude\skills\pakka-stories-video\tools\calibrate_ref.py" "D:\ref\Video 1.mp4" --kind long
```

It measures cut rate, shot lengths, longest hold, loudness, saturation, brightness, motion and palette. It saves
`calibration\active.json`; only statistics are stored, nothing is copied. `--compare <render.mp4>` checks a finished
render against the targets. `--show` prints the targets.

## Long-form: voice-over + SRT to a finished video

Run everything from `%PAKKA_HOME%` (`cd $env:PAKKA_HOME` in PowerShell). `<name>` is a short id from the topic
(`offer`, `gold`). `<Comp>` is the composition id (`OfferStory`).

1. **Intake.** Run `python tools\vo-intake.py <voice> <srt> <name>`.
   - If it says BLOCKED, report the exact errors and stop.
   - Report warnings (timing drift, missing cues, spelling) to the owner and never change anything silently.
   - Then run it again with `--apply`. That writes `public\<name>-voice.wav` bit-exact, plus `src\<name>\narration.srt`, `subs.json`, `mouth.json` and `visemes.json`.
2. **Understand the story.** Read every cue. Note:
   - topic, characters, locations, actions and objects
   - the emotional arc and the turns
   - which numbers are narrated and which are illustrative
   - reveals and the ending
3. **Plan, then write the shots.** Put a beat map as comments at the top of `src\<name>\shots.ts`. Each beat gets a time range, its narration anchor, what the viewer feels, the visual, camera, graphics, transition and sound cue.
   - Write the `CineShot[]`. Copy the structure of `src\health\` (the `fixShot` helper) and `src\sam2\` (autoplace, photos).
   - `src\pipetest\` is the template, and `src\cine\test\shots.ts` shows every feature.
   - Write the wrapper with `<CineVideo ... parallax={1.45} ink subtitles subStyle="line" />` and `registerTextW(textw)`.
   - Register it in `src\Root.tsx` with `durationInFrames = ceil(voice seconds × 30)`.
   - Add new cast to `src\characters\cast.ts`.
   - Use only topic objects (no tea acts outside tea topics). Missing assets become new opt-in sets, props, acts or bakes (`python tools\bake3d.py <newModel>`).
   - Then run `python tools\text-widths.py <name>` and `python tools\font_check.py <name>`. A font check FAIL (a letter or sign missing from the bundled fonts) blocks the render; listed symbols/emoji use a system font, so check them in stills.
4. **Layout until clean.**
   - Add `<name>` to `VIDEOS` in `tools\cine-frame.ts`, `cine-check.ts` and `cine-cues.ts`, and to `TOPIC`/`SUBBAND` (82) in `cine-check.ts`.
   - Run `python tools\cine.py frame <name>`, then `python tools\cine.py check <name>`. Fix every item it reports.
   - Render a contact sheet of every shot with `python tools\cine.py stills <Comp> build\stills-<name> 0.5 <frame> <frame> ...`, then `python tools\contact-sheet.py build\stills-<name>`. Look at it against MISTAKES §11.
   - Run `npx tsc --noEmit`; it must be clean.
5. **Audio.** Run `python tools\cine.py cues <name>`. Add a `tools\bed.py` block with a mood plan that follows the arc, a few accent cues at reveals and `DUCK, STEMS = True, True`. Then run `python tools\bed.py <name>`.
6. **Render.** Tell the owner the expected time first (about 0.17–0.3 s per frame on a 4-thread CPU). Then run it in the background: `python tools\cine_render.py <Comp> out\<name>\<name>.mp4 <frames> --crf=15`. It is resumable: if it fails, run the same command again. Run only one render at a time, and explain any background job you start.
7. **Deliver and QA.** Run `python tools\master_audio.py <Comp> out\<name>\<name>.mp4`, then `python tools\stems.py <name> out\<name>`, then `python tools\qa.py <name> out\<name>\<name>.mp4 out\<name>`. Optionally run `calibrate_ref.py --compare`. Review stills every ~10 s of the real export. On any FAIL, delete only the affected `build\chunks\<Comp>\cNNNN.mp4` files and re-run step 6.
8. **Report** in Tanglish, briefly:
   - the files (mp4, stems, srt)
   - the real QA numbers
   - what was fixed
   - what is unverified

   Send the mp4.

**End-to-end test after any engine/tool change** (41 s, the voice is bundled):

```powershell
python tools\bed.py pipetest
python tools\cine_render.py PipeTest out\pipetest\pipetest.mp4 1232 --crf=15
python tools\master_audio.py PipeTest out\pipetest\pipetest.mp4
python tools\stems.py pipetest out\pipetest
python tools\qa.py pipetest out\pipetest\pipetest.mp4 out\pipetest
```

## Shorts (9:16, 1080×1920, 30 fps)

Read `<skill>\shorts\README.md` first.
- The input is still exactly a voice-over and an SRT.
- Never render previews or drafts: run contact sheets and automated checks, then render the final once.
- Target −14 LUFS (TP ≤ −1.5), a meaningful visual change every 1–2 s and 27–32 shots per ~55 s.
- Use a driving BGM groove, not a thin bed.
- Faces are never covered.

The working engine is the cartoon kit:

```powershell
python "<skill>\shorts\cartoon-kit\kit\tools\setup.py" "$env:USERPROFILE\PakkaStories\shorts\<slug>"
```

Then follow `shorts\cartoon-kit\CARTOON_KIT_GUIDE.md`.
- It renders at about 7 s/frame on a weak CPU, so give the owner the honest render time.
- The faster Remotion Shorts architecture (0.175 s/frame) survives only as recovered reference files in `shorts\recovered\tamil-shorts\`. Rebuild it from those if the owner wants speed, and say it is a rebuild.

## Video inventory (in `engine\src`)

| Folder | Composition | Status |
|---|---|---|
| `story\` | MoneyStory | Video 1 (money), completed, protected |
| `tea\` | TeaStory | first tea take, superseded |
| `tea2\` | Tea2Story | tea take 2, completed, protected |
| `tea3\` | Tea3Story | 9:14 tea shop, **approved master visual reference**, protected |
| `idli\` | IdliStory | idli maavu, completed, protected |
| `health\` | HealthStory | Video 4, healthy ageing (first full workflow run) |
| `sam\`, `sam2\` | Sam2Story | Video 5, Samantha's business pattern (photo shots need the owner's `public\sam2img\` images, not bundled) |
| `shell\` | ShellStory | Video 6, coconut-shell business investigation |
| `pipetest\` | PipeTest | end-to-end test (voice bundled) |
| `cine\test\` | CineTest | engine feature reel |

Voice-overs and beds of the delivered videos are not bundled (2 GB). The completed videos are never re-rendered anyway.

## Windows notes

- Use `python`, not `python3` (the Windows installer has no `python3` command). The tools re-run themselves in UTF-8 mode, and setup sets `PYTHONUTF8=1`, so Tamil text never goes through cp1252.
- Use `npx` through the tools. They resolve `npx.cmd` themselves.
- Stop a render you started by its PID (`Stop-Process -Id <pid>`). Never kill all node or chrome processes.
- `PAKKA_GL=angle` tries GPU WebGL for 3D bakes. The default is `swangle` (software, always works).
- Long paths: keep `%PAKKA_HOME%` short (for example `D:\PakkaStories\Videos`) if Windows long-path support is off.
