# Pakka Stories: every past mistake, and the QC that prevents it

This file collects every correction from the owner's reviews and every technical failure found while making the long-form
videos (Money, Tea, Tea 2, Tea 3 master, Idli, Health, Samantha, Coconut Shell, PipeTest), the Tamil Shorts
(1+1 FREE offer, ₹15 tea), and the VividFrame English Shorts (Hanoi rats, Project Pigeon). Sources: owner messages,
session summaries ("Errors and fixes"), project memories and `engine/CLAUDE.md`, 2026-11-07 to 2026-11-19.

**Rule zero: a mistake listed here must never appear in a new video.** Before every render, go through §11 (pre-render
gate). After every render, go through §12 (post-render gate). Owner's words: "Next videos la previous videos la ulla
mistakes panatha ok?"

---

## 1. Inputs, narration and SRT

| # | Mistake | What happened | Fix / rule |
|---|---|---|---|
| 1.1 | Asked routine questions | Video 1: asked for scene ideas and visuals | The owner sends only a voice-over and an SRT. Decide plan, cast, visuals, BGM and SFX yourself. Ask only when an input is missing or broken, or paid access is needed. |
| 1.2 | Transcribed when an SRT existed | — | Never run ASR. The SRT is the exact, timestamped script. |
| 1.3 | Quantized SRT (Samantha v1) | Cues ignored pauses and were up to 4.5 s off | `vo-intake.py` reports timing drift. Report it to the owner with timestamps; `srt-align.py` can re-time, but check the result. The owner re-exported a correct SRT. |
| 1.4 | Duplicated SRT (Idli) | Entries 181–223 repeated the start | Intake detects a restarted second copy and drops the whole tail after the first restart. |
| 1.5 | Restarted copy and glued tail words (Shell) | Intake BLOCKED with "out of order"; cue 221 had words from the restart glued on | Restart detection plus trimming the glued words. Never rewrite real narration text. |
| 1.6 | Stuttered words (Samantha, last 65 s) | Repeated words in the SRT | Intake removes exact stuttered repeats only. |
| 1.7 | False decimal joins | "50." + "45 வித்தா" and "28,000." + "2025" were merged into one number | Join split decimals only when the gap is ≤ 0.15 s and there is no comma. |
| 1.8 | Voice changed | — | The voice-over is copied bit-exact (`public/<name>-voice.wav`). No TTS, time-stretch, pitch or edits. QA checks the bytes. |
| 1.9 | Narration factually doubtful | 1+1 FREE Short: "₹20 profit" was really a margin before expenses | Flag it with exact timestamps, deliver anyway, never fix it on screen silently. A margin before operating expenses is never "net profit". |
| 1.10 | Wrong voice/script take | Video 2 take 1 was redone by the owner | Not a production error, but render only the files the owner names as final. |

## 2. Numbers and claims

- Never invent earnings, revenue, investment or profit figures, and never guarantee profits (2026-11-08).
- A figure on screen must be narrated, verified from a credible source, or labelled as an illustrative assumption that was approved in the script. Illustrative sums in Shorts carry "மாதிரி கணக்கு", clearly readable.
- About 20 spoken numbers in a long video at most; detailed maths goes into visuals, not narration.
- Real people (Samantha video): never download photos of real people yourself (copyright). Use owner-made or licensed images, label AI images "AI illustration", advise "Altered or synthetic content" on upload, and avoid logos, medical scenes and implied endorsements. Never imitate a real likeness in Style 1 characters.

## 3. Text, labels and subtitles

| # | Mistake | Video | Fix / rule |
|---|---|---|---|
| 3.1 | Captions and all text too big | Money v1 | Captions 44 → 38; all text ×0.87. "Konjam" means a small change only. |
| 3.2 | Text covered faces | Money v1, Shorts | Text, graphics and props never cover a face. Checked by `cine.py check` (FACE) and stills. |
| 3.3 | Text and elements overlapped each other | Tea 2 ("texts overlapp aaga koodathu") | No overlap between labels, graphics, bodies, signs, edges or the subtitle band. `autoplace.ts` keeps labels clear; `cine.py check` reports OVERLAP. ~20 placements had to be fixed. |
| 3.4 | Tamil label went off screen | Tea 2 | Tamil renders about 1.4× wider than Latin. Size from real measured widths (`text-widths.py` → `textw.json`, `registerTextW`). |
| 3.5 | Calendar / board text overflowed | Tea 2, Idli ("Idly maavu text board ku veliya") | Text always fits inside its board, sign, bubble or chip. Font scales to text length; check every board in stills. |
| 3.6 | Text outside boxes again | Health | Measured widths are mandatory (`text-widths.py <name>` after writing shots). Paired cards (verdict) share one font size. |
| 3.7 | Text shook | Health | Shots with graphics or labels use a locked camera (`handheld: 0`); `fixShot` does it. |
| 3.8 | Subtitles too big, two lines | Health | One line only, 36 px, words pop in as spoken, current word gold (`subStyle="line"`). |
| 3.9 | Step titles unreadable on a busy background | Tea | Labels sit on a navy pill (`pill: true`). Plain labels vanish on light walls. |
| 3.10 | Flying label hit the ₹ value | Tea 2 cupMeter | Animate paths must be checked against static graphics too. |
| 3.11 | Labels cropped by camera moves | Engine reel | Labels at y ≥ 108 in story sets; 22-unit top margin; photo cards registered as sign boxes. |
| 3.12 | Text-first videos | Videos 1–2 | Characters, acting, motion graphics and objects instead of text. Text cards are a last resort; only short key numbers or labels. |
| 3.13 | Windows font fallback (new risk) | — | Windows has no Noto Sans Tamil; Chromium would fall back to Nirmala UI and widths would drift. The engine now loads the bundled fonts (`src/fonts.ts`); `setup.ps1` also installs them. A font that fails to load now cancels the render (no silent fallback), and `tools/font_check.py` fails on any letter missing from the bundled fonts. |

## 4. Characters, acting and outlines

| # | Mistake | Video | Fix / rule |
|---|---|---|---|
| 4.1 | Characters walked out of frame | Money v1 | Characters stay inside the frame. `cine.py check` OFF FRAME and the framing solver (`cine.py frame`). |
| 4.2 | Acting only hands and heads | Engine reel | Full-body acts: walk, sit, run, carry, lift, react, handshake and so on. |
| 4.3 | Soft, blurry edges | Idli | `ink` on `CineVideo`, about 2 px at 1080p (not thick, not thin), render with `--crf=15`. |
| 4.4 | Bat-wing outlines | Idli review 2 ("vavvaal wings maathiri") | The ink pass filled open arm strokes. Fixed in `INK_CSS`: `fill="none"` paths stay unfilled and `.soft` parts (steam, haze) are excluded. Check a close-up still with arms raised or bent before every render. |
| 4.5 | Sitting tilted to one side | Health | Front-view seats tilt with any lean. Upright seating (`seatLean: 0.15`), small act leans, hands on knees when rising. |
| 4.6 | Sitting on nothing / side-view bench | Health | A visible front-view chair under the hips: x = actor.x + 80 × scale, floor = actor floor, s = scale. `fixShot` adds it. |
| 4.7 | Chair too grand, stray table next to it | Health ("chair romba grand") | Plain plastic chair, low backrest; no table beside it. |
| 4.8 | Grandpa had no body below the waist | Health ("vayuruku keela parts ee illa") | Floor-sitting looked broken. Seat people on a chair with legs hanging down, even when the narration says "floor". |
| 4.9 | Walk-to-stand pose snapping | Shorts | Blend walk stride closed at the stop; no snaps. |
| 4.10 | Identity drift across views | Shorts | Keep the woman's kondai and jasmine, grandfather's long beard, glasses and vibhuti in front, three-quarter and side views. Never stretch front art; never convert characters to 3D. |
| 4.11 | Static listeners | Health | Listeners nod; blinks, eye darts and head turns are automatic, keep them. |
| 4.12 | Cast reused designs | — | Each person keeps one costume and look for the whole video; new people get distinct designs in `cast.ts`. |

## 5. Objects, transactions and topic leftovers

| # | Mistake | Video | Fix / rule |
|---|---|---|---|
| 5.1 | Money went the wrong way | Idli ("Selvi money kudukura") | The buyer pays, the seller hands over goods. `givePacket`/`givePaper` for goods; `give` means money. |
| 5.2 | Officer paid the applicant | Idli (FSSAI) | A fee is paid by the applicant, never by the officer. |
| 5.3 | Tea glasses in a non-tea video | Idli (twice) | `serve` and `sip` draw a tea glass, the `cup` prop is a tea glass, `kettle`/`flask` are tea gear, `carry` draws a crate of glass bottles. Use them only in tea videos. Before rendering, search the shots for `serve|sip|cup|kettle|flask|carry` (`cine.py check` reports TOPIC LEFTOVER) and look at the stills. |
| 5.4 | Leftover sets from older videos | Idli | boardWall/deskTop showed tea items; replaced with idliWall/notebookDesk. Each topic gets its own walls, desks and props. |
| 5.5 | Real work not shown | Idli ("Selvi maavu pandrathu actions venum") | When narration talks about the work, show it: soaking, grinding, packing, steaming. |
| 5.6 | Vehicles too small | Idli | Real-world size: an auto is about as tall as a standing adult (`auto` s ≈ 2.6 at floor 436); `truck` s 4.2 at floor 446. |
| 5.7 | Scooter inside the kitchen | Idli | Props must belong to the place. |
| 5.8 | `pour` glass hidden behind counters, read as a lamp | Engine reel | Use `serve` behind counters (tea only) or stage pouring in the open. |
| 5.9 | Extra items not visible in the basket | 1+1 Short | Hero props must be big enough to read on a phone. |
| 5.10 | Tiny crowd sprites read as specks | Hanoi Short | Scale hero props and crowds up in wides. |

## 6. Sets, environments and detail

| # | Mistake | Video | Fix / rule |
|---|---|---|---|
| 6.1 | Plain, flat scenes | Idli (twice), Health ("romba simple") | Layered depth (foreground, mid-ground action, detailed background), texture (stains, tiles, grain, folds), shading on every big surface, light and shadow, life details (people, birds, fans, cloth), props in use. Big flat fills get a second tone. Compare a still against the master and the previous video; if it reads plain, add detail before rendering. |
| 6.2 | Brick/tile floor looked wrong | Health | Rooms use the perspective floor (`perspFloor`). |
| 6.3 | Ceiling fan hung wrong | Health | Fan hangs from the top edge in the room layer, not as a foreground layer. |
| 6.4 | Rooms missing basics | Health | Skirting, ceiling edge, switchboard, slippers, window grills, plants, clutter, signage, wires. |
| 6.5 | Foreground pole and leaves covered faces and sign | Engine reel | Foreground dressing only in the bottom corners. |
| 6.6 | Counter hid customers standing in front | Engine reel | `front` is a floor line; actors with a greater floor draw after it. Reflections skipped for hidden actors. |
| 6.7 | Shop shelves too busy | Engine reel | Haze rectangle behind dense clutter. |
| 6.8 | Table/counter moved with the camera | 1+1 Short (Remotion) | Fixed objects stay anchored in world space; no wobble, no sudden jumps. |
| 6.9 | Camera inside geometry | Hanoi S05 (beige wall); Shorts key-pose framing | Check camera positions after every fit; nothing behind a wall. |
| 6.10 | Black strip when the camera panned beyond the plate | 1+1 Short f930 | Plates need overscan; `coverage.mjs`/`preflight.mjs` prove every frame is covered. |
| 6.11 | Stale overlay "ghost" | 1+1 Short v2 | An empty overlay canvas was not re-uploaded; draw something tiny each frame. |

## 7. Camera, rhythm and storytelling

- Parallax and camera too subtle in the reel: use `parallax={1.45}`; the camera always travels (except locked text shots).
- Too many static wide shots: vary close-ups, mediums, tracking shots, push-ins and angles. `cine.py check` flags REPEATED and STATIC.
- Long-form rhythm: a new visual idea every 4–6 s, a pattern interrupt every 60–90 s, a clear change at each reveal.
- Shorts rhythm: a meaningful visual change every 1–2 s; 27–32 distinct shots for about 55 s. 18 shots was too slow.
- No long static holds before a reveal (more than 1.5 s on a near-static frame in Shorts).
- Stills are not enough for tracking shots: check a short motion strip (Hanoi S23 camera outran the rats).
- In a 9:16 3D frame the visible width is only about 0.41 × camera distance: two-shots need 3 m+ or characters closer.
- Structure: hook in the first 25 s (no logo or greeting first), story-first, at least one practical takeaway, ending that connects to the opening and asks a natural comment question. Positivity outweighs negativity.
- Make the key promise visible from the first frame in Shorts (the 1+1 FREE offer was not).
- Sequential reveals for calculations (₹100 → ₹40 + ₹40 = ₹80 → ₹20), never one dense board.

## 8. Audio

| # | Mistake | Fix / rule |
|---|---|---|
| 8.1 | BGM and SFX too loud (Money v1) | Bed volume 0.7 under the voice; `DUCK, STEMS = True, True` in every new `bed.py` block. |
| 8.2 | Mix too quiet (about −20 LUFS) | `master_audio.py`: two-pass loudnorm to −16 LUFS, peak below −2 dBTP, limiter latency compensated. Shorts target −14 LUFS, TP ≤ −1.5. |
| 8.3 | Single-pass loudnorm missed target (−15.9 vs −14) | Measure first, then normalise (`finish.py` now does two passes). |
| 8.4 | Thin pizzicato bed in Shorts | Shorts need a driving groove (kick, clap, hats, bass, hook, risers, impacts, drops, breakdown at the sad beat, sidechain pump), music 5–6 LU under the voice. See `shorts/recovered/vividframe-english/shorts/project-pigeon/music.py`. |
| 8.5 | bed.py ran out of memory (exit 137) on a 20-minute video | Chunked processing and `score_in_parts`. |
| 8.6 | Audio render TimeoutError at frame 13073 | `--timeout=180000` on the audio pass (built into `cine_render.py`). |
| 8.7 | SFX not synced | `cine.py cues <name>` writes cues from the shots; add accents at reveals only. |
| 8.8 | Export came out yuvj420p, full range, BT.601 matrix, with no BT.709 tags (colours shift between players and on YouTube) | `cine_render.py` renders chunks with `--pixel-format=yuv420p --color-space=bt709`, tags the final MP4 BT.709 (stream + container), re-renders untagged chunks, and stops if the tags are missing. `qa.py` FAILs without BT.709. |

## 9. Rendering and machine

- WebGL failed under `angle` without a GPU: `swangle` is the default (`PAKKA_GL=angle` to try a GPU).
- No live 3D in story renders. Bake props once (`bake3d.py`) and place PNG loops. Never bake over an existing prop name.
- No blur, SVG filters or blend modes on large areas. Fake depth with haze rectangles and alpha gradients.
- Concurrency 2: 3 was only about 10% faster and memory is the limit. Close other apps during long renders.
- Long videos render in resumable chunks (`cine_render.py`); a failure is fixed by re-running it.
- Measured speeds on the old 4-thread, 3.7 GB laptop: 0.17–0.3 s/frame (Video 3: 16,620 frames in 46 min). Tell the owner the expected time before starting.
- The three.js cartoon-kit Shorts renderer took about 7 s/frame (3 hours for 40 s). The Remotion architecture (baked plates, 2D characters) reached 0.175 s/frame. Prefer Remotion for Shorts; see `shorts/README.md`.
- esbuild postinstall was blocked by npm: approve install scripts (`allowScripts` in package.json) or reinstall.
- A shared-engine change can break completed videos: new features are opt-in props or new files; after any engine change re-check the master stills (Tea3Story) by exact frame comparison.
- Comparing videos with `fps=1` sampling gave a false 0.5 s offset; use exact frames `select=eq(n,F)`.
- A PSNR seek offset gave a false mismatch: same fix. One transient mismatch re-rendered identical twice; re-check before panicking.
- Low RAM: available memory fell to 134–285 MB with heavy swap. Keep plates cropped and sprite canvases small.

## 10. Process mistakes (Claude's own)

- `pkill -f remotion` killed Claude's own shell (exit 144). Stop only your own processes, by PID (on Windows: `Stop-Process -Id <pid>`). Never kill unrelated Node/Chrome.
- Glob deletes (`rm -rf *`) were blocked by safety checks. Never delete outputs with globs; delete only named chunk files in `build/chunks/<Comp>/`.
- Replied "No response requested." to a real request: every owner message is a request; act on it.
- Paths beginning with "-" broke a shell command: always pass full paths (the Python tools use argument lists, no shell).
- TypeScript errors left unfixed (`fade` undefined in `shell/shots.ts:133`): run `npx tsc --noEmit` before rendering.
- The owner asked "Ethuku 3 run aaguthu?" / "rendu task run aaguthu?": explain every background job you start, and keep only one render running.
- Status questions came often: give the real frames done, measured s/frame and remaining time, not guesses.
- Never claim success without checking the rendered file. Say plainly when nobody has watched the video in motion.
- Do not modify or re-render completed videos (MoneyStory, Tea2Story, Tea3Story master, IdliStory and later delivered videos).
- "Konjam" means a small change. Do not overdo a requested tweak.
- No paid APIs, image-generation providers or subscriptions without the owner's permission.
- Shorts: no preview videos or drafts. Contact sheets and automated checks only, then render the final once (owner standard, 2026-11-09).

## 11. Pre-render gate (all must pass)

```
[ ] intake: python tools/vo-intake.py <voice> <srt> <name>   -> not BLOCKED; warnings reported to the owner
[ ] shots.ts has the beat map; every beat has a visual idea, camera, graphics, transition, sound cue
[ ] python tools/text-widths.py <name>  and  registerTextW(textw) in the wrapper
[ ] python tools/font_check.py <name>   -> PASS (every letter in the bundled fonts); symbols/emoji it lists checked in stills
[ ] shots mapped through fixShot (chairs, upright seating, locked camera on text shots, nods) and autoPlaceLabels
[ ] python tools/cine.py frame <name>   then   python tools/cine.py check <name>   -> nothing reported
      (FACE, SIGN, SUBTITLE BAND, OFF FRAME, OVERLAP, TOPIC LEFTOVER, REPEATED, STATIC)
[ ] search shots for serve|sip|cup|kettle|flask|carry in a non-tea topic -> none
[ ] npx tsc --noEmit -> clean
[ ] contact sheet of EVERY shot (python tools/cine.py stills ..., python tools/contact-sheet.py <dir>) and look at it:
      [ ] visual matches narration          [ ] hands carry only topic objects   [ ] money flows buyer -> seller
      [ ] outlines clean, no bat wings      [ ] text inside every board          [ ] vehicles real size
      [ ] seated people on a plain chair, upright, legs visible                    [ ] perspective floor, fan from ceiling
      [ ] no scene looks flat (layers, texture, shading, life details)              [ ] faces never covered
      [ ] nothing important cropped through camera moves                           [ ] cast/costume continuity
[ ] (if calibrated) pacing close to calibration/active.json targets
[ ] owner told the expected render time
```

## 12. Post-render gate

```
[ ] python tools/master_audio.py <Comp> out/<name>/<name>.mp4
[ ] python tools/stems.py <name> out/<name>
[ ] python tools/qa.py <name> out/<name>/<name>.mp4 out/<name>   -> PASS: format 1920x1080 30 fps (Shorts 1080x1920), yuv420p BT.709,
      frames, duration, decode, black frames, freeze, sync, voice bit-exact, loudness, peak, music margin, stems, subtitles,
      subtitle timing vs the voice (no part off by more than -0.25..+0.5 s), font coverage
[ ] (optional) python <skill>/tools/calibrate_ref.py --compare out/<name>/<name>.mp4
[ ] stills sampled every ~10 s across the REAL export, checked against §11's visual list
[ ] fix every FAIL: delete only the affected chunks in build/chunks/<Comp>/ and re-run cine_render.py
[ ] report in Tanglish: files (mp4, stems, srt), QA numbers, what was fixed, what is unverified (e.g. not watched in motion)
```
