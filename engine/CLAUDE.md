## ZERO-TEXT AUTO-PRODUCTION (MANDATORY)
Whenever the user attaches an audio file (.wav/.mp3) and provides a Tamil script (even with ZERO extra instructions or text):
- Immediately run the full Pakka Stories pipeline without pausing for approval or choices.
- Build the SRT from the exact Tamil script (never rewrite or "correct" its text; no ASR):
  1. Auto-generate an initial SRT: split the script into one-line cues at sentence and clause breaks, then spread the cues over the voice's speech time in proportion to their character counts (from the first speech onset to the last speech offset, measured with ffmpeg). Save it as `build/<name>-initial.srt`.
  2. `python tools/vo-intake.py <voice> build/<name>-initial.srt <name> --apply` (copies the voice bit-exact, writes `src/<name>/narration.srt`, runs prep and visemes).
  3. `python tools/srt-align.py <name> --apply` snaps cue boundaries to the real pauses in the voice. Check its before/after onset report and spot-check a few cues against the audio.
- Build/use scenes strictly following [`../SKILL.md`](../SKILL.md) and [`../MISTAKES_AND_QC.md`](../MISTAKES_AND_QC.md) (both in the repo root), plus the rest of this file.
- Run the layout checks (`python tools/cine.py check <name>`) before rendering and `qa.py` after.
- Render the final 1080p MP4 locally with `python tools/cine_render.py <CompositionName> out/<name>/<name>.mp4 <frames> --crf=15 --concurrency=2` (resumable chunks; H.264, yuv420p, BT.709). Software GL (`swangle`) is the default; `PAKKA_GL=angle` also works on this machine.
- Master the loudness with `python tools/master_audio.py <CompositionName> out/<name>/<name>.mp4` (-16 LUFS, true peak below -2 dBTP), then run `tools/stems.py` and `python tools/qa.py <name> out/<name>/<name>.mp4 out/<name>`.
- Print the final local file path when completed.

# Pakka Stories: production rules

Tamil YouTube channel. The owner's only recurring input is a final voice-over (WAV or MP3) and a matching SRT. When both arrive, produce the complete 1080p video automatically with the `/pakka-video` workflow (`~/.claude/skills/pakka-video/SKILL.md`). Do not ask for scene prompts, visuals, BGM, SFX, animation plans or editing instructions; those decisions are part of production. Ask only when an essential input is missing, a serious ambiguity cannot be resolved, or paid external access would be needed.

**Creative standards live in [`PAKKA_STORIES_STYLE_BIBLE.md`](PAKKA_STORIES_STYLE_BIBLE.md).** That covers identity, palette, packaging, storytelling, visuals, camera, rhythm, audio, subtitles and QA. This file holds the machine, engine and protection rules only; do not duplicate the bible here.

**Do not modify or re-render completed videos.**

- Completed: `MoneyStory`, `Tea2Story`, `Tea3Story` (the 9:14 tea shop video, `out/Video 1.mp4`, the approved master visual reference) and `IdliStory` (idli maavu, now `out/Video 2.mp4`, delivered and kept as is on 2026-11-10).
- Leave `src/story/shots.ts`, `src/tea/`, `src/tea2/`, `src/tea3/`, `src/idli/` and their audio alone.
- New engine features go in new files or opt-in props whose defaults keep old compositions pixel-identical. This covers the cinematic engine too (`src/cine/`, `public/3d/`): a better 3D prop is baked under a new name, never over an existing one.
- Do not rebuild the engine unnecessarily.
- After any shared-engine change, re-check the master baseline stills.

**Generation providers:** none are configured. There is no image/video generation API key or signed-in HeyGen account, and no local GPU (CPU only). All visuals come from this engine: Remotion + SVG sets + baked Three.js props + FFmpeg. Never add paid APIs or subscriptions without the owner's permission.

**Numbers on screen:** never invent earnings, revenue, investment or profit figures, and never guarantee profits. A figure appears only if it is narrated, verified, or labelled as an illustrative assumption that was approved in the script (Style Bible §4).

## Standing corrections (from owner feedback)

- 16:9, 1080p, 30 fps.
- **Subtitles (changed 2026-11-15):** new videos burn in brand subtitles from the SRT (`subtitles subStyle="brand"` on `CineVideo`) and ship the SRT as a sidecar. The engine default stays off, so completed videos are unchanged.
- BGM and SFX stay soft under the voice (bed volume 0.7 is the approved starting point). New videos set `DUCK, STEMS = True, True` in their `bed.py` block. Preserve the original voice-over completely.
- On-screen text stays small and rare: short key numbers or labels only. Text cards are a last resort.
- Text and elements must never overlap each other, faces, bodies, signs or screen edges.
- Text must never cover a face. Characters stay inside the frame.
- "Konjam" means small changes only. Do not overdo a requested tweak.
- Tamil text renders about 1.4x wider than Latin; size labels for that.
- Owner review of the idli video (2026-11-10), for every video from now on:
  - Outlines on: pass `ink` to `CineVideo`. Characters, props and story objects get a medium dark outline, and `sets3` scenes get line art. Not too thick, not too thin (about 2 px at 1080p). Render with `CRF=15`.
  - Text always fits inside its board, sign, bubble or chip. Check every board and label in stills.
  - Money and goods move the right way: the buyer pays and the seller hands over the goods (`givePacket`, `givePaper` for items; `give` means money). A fee is paid by the applicant, never by the officer.
  - Show the real work when the narration talks about it, for example soaking, grinding, packing and steaming for a food business.
  - Vehicles are real-world size next to people: an auto is about as tall as a standing adult (`auto` prop scale about 2.6 at floor 436).
  - Every scene is richly detailed, never plain: windows with grills, plants, clutter, signage, wires, props in use.
  - Use only elements that belong to the current topic. No tea glasses or other leftovers from earlier videos; give each topic its own walls, desks and props.
- Owner's second review of the idli video (2026-11-10). The video was kept as is, so these must be right in every new video:
  - **Bat-wing outlines.** The ink silhouette pass forced a fill onto open strokes (`fill="none"` arm paths), so a black web showed between arm and body. Fixed in `INK_CSS`: open strokes stay unfilled, and `.soft` parts (steam, haze) are left out, because they were turning dark grey. Before every render, check a close-up still with arms raised or bent. Outlines must follow only the limb and body edges.
  - **Tea leftovers came from character acts.** `serve` and `sip` draw a tea glass, the `cup` prop is a tea glass, `kettle`/`flask` are tea gear, and `carry` draws a crate of glass bottles. Use them only in tea videos. For any other topic, use topic acts (`givePacket`, `pack`, `grind`, `take`, `showBook`) or add a new opt-in act or prop with the right object. Before rendering, grep the shots for `serve|sip|cup|kettle|flask|carry` and look at the stills for any object that doesn't belong to the topic.
  - **Still looks flat.** More detail is needed. Build each new set with layered depth: foreground objects, mid-ground action and a detailed background. Add texture (wall stains, tiles, wood grain, fabric folds), shading on every big surface (gradient or a shadow side), light and shadow from the main light source, small life details (people in the background, birds, fans, moving cloth), and props in use. Give big flat fills a second tone or pattern. Compare a still against the master and the previous video before rendering. If it reads plain, add detail first.
  - Review checklist before every render: earlier mistakes are not repeated, hands carry only topic objects, outlines are clean, text sits inside boards, money flows the right way, vehicles are real size, and no scene looks flat.

- Owner review of the health video (2026-11-16), for every video from now on:
  - **Seating:** anyone sitting sits on a visible front-view seat (`chair`/`sofa` props in `sets4`) placed under the hips (centre x = actor.x + 80 × scale, floor = actor floor, s = scale), and stays upright (`seatLean: 0.15`). Never seat a character on nothing or on a side-view bench. Use an ordinary chair (plain plastic, low backrest), not a throne-like one, and no stray table beside it. Seat people on a chair with their legs hanging down, even when the narration says "floor" (owner preference: floor sitting looked wrong). Rising from a seat stays upright with hands on the knees; no big sideways body tilt (front view turns any lean into a sideways tilt, so keep act leans small). The `fixShot` helper in `src/health/shots.ts` does this automatically; copy it.
  - **Room geometry:** floors use the perspective floor (`perspFloor`), not a flat tile/brick pattern. The ceiling fan hangs from the top edge in the room layer, not as a foreground layer. Rooms have skirting, a ceiling edge, a switchboard, slippers and so on. Props and elements are drawn in detail, never as plain blocks.
  - **More animation:** environments move (curtains sway, fan turns, birds, trees sway, passing cars, background walkers), listeners nod, and the camera always travels.
  - **Subtitles:** one line only, small (36 px), words pop in as they are spoken, and the current word is gold (`subStyle="line"`). The old two-line 46 px style is too big.
  - **Text in boxes:** run `python tools/text-widths.py <name>` and register `textw.json` in the video wrapper (`registerTextW`). Graphics then size text from real measured widths and it always stays inside its box. Paired cards (verdict) share one font size.
  - **No shaking text:** shots that carry graphics or labels use a locked camera (`handheld: 0`). `fixShot` does it.
  - **Loudness:** after the render run `python tools/master_audio.py <Comp> <mp4>` (−16 LUFS, peak below −2 dBTP, limiter latency compensated). A quiet voice-over otherwise lands near −20 LUFS.

## Workflow

The full step list is the `/pakka-video` skill. In short, `<name>` is a short id such as `offer`:

1. **Intake:** `python tools/vo-intake.py <voice> <srt> <name>` validates the files. Add `--apply` to copy the voice bit-exact to `public/<name>-voice.wav`, write `src/<name>/narration.srt` and run `prep.py`/`visemes.py`. No ASR, and the SRT text is never rewritten.
2. **Plan:** read the whole SRT, then write a scene-by-scene plan (story beats, cast, locations, camera, graphics, sound cues) as comments in `src/<name>/shots.ts`. Write the `CineShot[]` and a wrapper with `parallax={1.45} ink subtitles subStyle="line"` (plus `registerTextW` from `tools/text-widths.py`) registered in `src/Root.tsx`. Add new cast to `src/characters/cast.ts`. `src/pipetest/` is the current template, and `src/cine/test/shots.ts` shows every feature.
3. **Layout:**
   - Add the video to `VIDEOS` (and `TOPIC`, `SUBBAND`) in `tools/cine-frame.ts` / `tools/cine-check.ts` / `tools/cine-cues.ts`.
   - Framing solver: `python tools/cine.py frame <name>` writes `src/<name>/cams.json`.
   - Layout check: `python tools/cine.py check <name>`. Fix everything it reports: faces, signs, the subtitle band, off-frame, overlaps and topic leftovers.
   - Review a contact sheet: `python tools/cine.py stills <Comp> <outDir> 0.5 <frame> ...`.
4. **Audio:** `python tools/cine.py cues <name>` writes `build/<name>-cues.json`. Then add a block to `tools/bed.py` (mood plan + extra cues + `DUCK, STEMS = True, True`) and run `python tools/bed.py <name>`.
5. **Render** in the background: `python tools/cine_render.py <Comp> out/<name>/<name>.mp4 <frames> --crf=15`. It is resumable.
6. **Deliver:** `python tools/master_audio.py <Comp> out/<name>/<name>.mp4` masters loudness, then `python tools/stems.py <name> out/<name>` writes the voice/music/SFX stems and the SRT. Then run `python tools/qa.py <name> out/<name>/<name>.mp4 out/<name>` and review stills across the whole video. Fix every failure and re-render the affected chunks.

GrowKaz Stickman is used for audio and wherever else it fits, but its stickmen are not the channel's characters. `tools/check.ts` and `tools/overlap.ts` are for the old `Shot` format only.

## Cinematic engine (`src/cine/`)

| Need | Where | How |
|---|---|---|
| Renderer | `CineVideo.tsx` | Shots, voice data, cast. Older videos keep using `StoryVideo` |
| Camera | `cam` on a shot | Keyframes `{at, x, y, z, rot}`, or `on: "who"` to track a character's head with `dx`, `dy`. Handheld drift is automatic |
| Parallax sets | `sets.tsx` | `teaStreet`, `home`, `shop`, `office`, with `time: day/dusk/night` and `rain` on the street. Add sets as depth layers |
| Depth for actors | `plane` on an actor | Below 1 stands further back. `front` set pieces, such as counters, hide actors standing behind them |
| Movement | actor `moves`, `sit`/`seated`, `lookAt` | Walks are tied to distance so feet do not slide. `floor` and `scale` in a move walk towards the camera |
| Expression | `moods`, `acts`, `speak` | Actions ease in and out. Blinks, eye darts, head turns and talking gestures are automatic. New acts: `serve`, `sip`, `stir`, `wipe`, `write`, `give` |
| Furniture | shot `props` | `bench`, `stool`, `table` |
| Transitions | `out` on a shot | `dissolve`, `fade`, `whip`, `wipe`; default is a cut |
| More sets | `sets2.tsx` | `sideStreet`, `junction`, `busStand`, `autoStand`, `stallMacro`, `stallInside`, `storeRoom`, `snackStall`, `deskTop` (top-down), `cityMap` (top-down), `boardWall`, `townHall`. `sign` changes the stall name. Props: `auto`, `crate`, `tolet`, `flaskStand` |
| Stronger parallax | `parallax` on `CineVideo` or a shot | 1.45 used from Video 3 on. Close-ups wash the far layers automatically |
| Full-body acts | `acts` | `aathu`, `carry`, `kettle`, `flask`, `sweep`, `lift`, `inspect`, `fry`, `namaste`, `stretch`, `handshake`, `pat`, `take`, `calc`, `slump`. Torso and knees follow the act; `carry`, `kettle`, `flask` continue while walking |
| Sets 3 (idli video) | `sets3.tsx` | `colonyStreet` (Madurai lane with gopurams, kolams), `kitchen` (wet grinder, front piece), `kirana` (`heat: true` adds harsh sun), `kitchenMacro`, `smallUnit`. Props: `scooter`, `packCrate`, `maavuBoard`, `sackRow` |
| Story objects 2 | shot `gfx` (`gfx2.tsx`) | `chat` (order group), `splitBar` (price split that animates between states), `ledger` (bill with total), `packStack`, `week`, `swell`, `balance` (price vs trust), `leak` |
| Running and more acts | move `run: true`; `acts` | Running stride and lean. Acts `grind`, `pack`, `kolam`, `cover`, `showBook`. 3D: `packet`, `grinder`, `idli` |
| Sets 4 (health video) | `sets4.tsx` | `japanStreet`, `homeHall` (Tamil hall with TV, photos, window grill), `clinic` (desk is a front piece at 380; doctor seated behind it at floor 372, scale 1.08), `parkTrack`, `stairHall` (`safe: true` adds rail, light and clear steps; false is dim and cluttered), `exerciseRoom`, `studio` (Navy/Gold data stage), `tableTop`. Prop `pillar` (a wall to push against) |
| Brand graphics | shot `gfx` (`gfx3.tsx`) | `bars`, `lifeBar`, `donut`, `bigNum` (counts up), `chips` (icon pills, `bad` in red), `section` (numbered signpost), `ring`, `checklist`, `curve` (concept curve, no numbers), `thali`, `verdict` (two cards with ✓/✗), `ageLine`. Text auto-fits its box (`textW` estimate) |
| Health acts | `acts`; actor `ride`, `floorSit` | `wallPush`, `curl` (dumbbell), `band`, `grip`, `kneePush`, `balance`, `type`, `tumbler` (steel water tumbler), `slip`, `rail`, `liftBag` (rice bag). `ride: "cycle"` draws a bicycle with pedalling legs; `floorSit` sits cross-legged on the floor and gets up through a knee push. Spec options `hairC` (grey hair) and `steth` |
| Sets 5 (business stories) | `sets5.tsx` | `podcast`, `filmSet` (`time: "night"` = empty set), `perfumeLab`, `packRoom`, `boardroom`, `warehouse` (`closed`), `vfarm`, `cinema` (`full` audience), `tailorShop`, `biryani`, `bottleMacro`. Desks/benches are front pieces at 380: people behind them stand at floor 372, scale 1.08 |
| Sets 6 (coconut-shell video) | `sets6.tsx` | `shellYard` (`macro: "wet"` wet ground), `craftShop` (bench front piece at 380, board sign 430..680 x 70..230), `powderMill`, `kilnYard` (`shut`), `carbonPlant`, `shellMacro` (`macro: shell/wet/crack/filter/chain`, detailed kitchen table). Props `truck` (s 4.2 at floor 446), `dustbin`, `shellPile`. gfx3 adds `stages` (5-step tracker with `active`, `notes`, `winner`) and `pores`, plus shell/bowl/powder/fire/carbon/truck/filter/gold icons |
| Readable labels | `story/Fx.tsx` | `pill: true` on a `label` fx draws it on a navy pill sized from `textW`. Opt-in; use it in every new video (plain labels vanish on light walls) |
| Photos (owner-supplied) | set `{ name: "photo", src, card?, credit }` | 16:9 images fill the frame; 4:5 images sit in a brand card (`card: "left"/"right"`) with a slow zoom inside the frame and the other half free for graphics. Use `credit: "AI illustration"` for AI images. The wrapper must preload photos with `delayRender` (see `src/sam2/Sam2Story.tsx`). Never download photos of real people yourself |
| Label auto-placement | `autoplace.ts` | `autoPlaceLabels(shot, px, band)`: keeps each label off faces, bodies, signs, graphics, frame edges and the subtitle band, shrinking it if needed. Map shots through it after `fixShot` |
| Brand subtitles | `BrandSubs.tsx` | `subtitles subStyle="brand"` on `CineVideo`: the exact SRT text on a Navy/Ivory/Gold panel. `SUB_BAND` is the reserved bottom band |
| Pipeline tools | `tools/` | `vo-intake.py` (validates VO + SRT, joins split decimals only when cues touch, removes stuttered repeats, drops a restarted second copy of the SRT and trims glued tail words), `srt-align.py` (re-times an approximate SRT to the voice; check the result), `text-widths.py` (real text widths), `font_check.py` (every character is in the bundled fonts; run before rendering), `srt_timing.py` (subtitle cues vs the voice, used by `qa.py`), `qa.py` (export QA), `stems.py`, `master_audio.py`, `contact-sheet.py`; `bed.py` `DUCK`/`STEMS`, long videos render the score in parts |
| Story objects | shot `gfx` (`gfx.tsx`) | `coinRow`, `pourMacro`, `priceBoard`, `notebook` (with `tally`), `noteTower`, `stamp`, `qr`, `wallClock`, `items`, `pin`, `pots` |
| Selective 3D | shot `sprites` | `coin`, `glass`, `gas`, `notes`, `kettle`, `vada`, `milk`, baked to PNG loops. Add a model in `Bake3D.tsx` and `MODELS`, then `python tools/bake3d.py <model>` |

`Character.tsx` is shared with completed videos: new pose options must stay optional and draw nothing different when absent.

**Machine limits:** CPU only, 4 threads, about 3.7 GB RAM, software WebGL (`swangle`).

- Do not use live 3D in story renders. Bake props once and place the PNGs.
- No blur, SVG filters or blend modes on large areas. Fake depth with haze rectangles, flat foreground colours and alpha gradients.
- Render at concurrency 2: concurrency 3 was only about 10% faster and memory is the limit. Close other apps during long renders.
- Measured on the 38-second test reel: 0.18-0.3 s per frame, so a 10-minute video takes about 1 to 1.5 hours. Available memory dropped as low as 285 MB, with heavy swap use.
- Measured on Video 3 (9:14, 16,620 frames, 142 shots, parallax 1.45): 46 minutes in 10 chunks, about 0.17 s per frame.
- Foreground dressing stays in the bottom corners so it can never pass across a face or sign.
- Seated actors need a visible seat: in `homeHall` the health video adds a bench under anyone seated (`withSeats` in `src/health/shots.ts`); copy that for new videos.
- Labels sit at y >= 108 in story sets so the camera never crops them; studio shots may go higher.
- The `pour` act draws its glass low, so a counter hides it. Use `serve` behind counters, or stage pouring in the open.

## After every render

Do not claim success without verifying the rendered file. Report anything unchecked.

- [ ] `tools/qa.py` reports PASS: format, frames, duration, decode, black frames, sync, voice intact, loudness, peak, music margin, stems, subtitles, subtitle timing vs the voice, font coverage.
- [ ] Stills across the whole video: every visual matches its narration, characters and props are consistent, nothing looks flat, outlines are clean, text sits inside its boards, transactions run the right way, sizes are real, and there are no topic leftovers.
- [ ] Signs, text, characters and important props stay inside the safe frame through camera moves (layout check + stills).
- [ ] Say plainly if no one has watched the full video in motion yet.
