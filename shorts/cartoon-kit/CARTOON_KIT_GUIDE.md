
# Pakka Stories Cartoon Shorts

A complete topic → Tamil script → voice-over → animated MP4 workflow for **Pakka Stories**. The target is an original, Ricks-Clips-inspired visual language: simple expressive 2D cartoon character cards in a colourful, dimensional, toon-shaded 3D world, with smooth camera travel, painted textures, ink outlines, lively props, and selective financial graphics. Use the visual grammar, not another creator's exact characters, shots, scripts, timing, or scene designs.

**Default output:** vertical 9:16, 1080×1920, 30 fps, duration matched to the final voice-over, MP4 (H.264/AAC). Default creative length: 35–55 seconds; use 20–60 seconds unless the user specifies otherwise. The user's narration is authoritative and must not be rewritten, reordered, shortened, padded, or time-stretched during animation.

## 1. Channel and audience bible

### Channel position

Pakka Stories covers **Business • Money • Real Stories** for Tamil-speaking viewers, especially a Tamil Nadu audience. Explain how everyday businesses make money, how money moves, how small businesses can start and grow, why companies succeed or fail, and how ordinary money decisions work.

The content should feel like entertainment first and useful knowledge naturally woven into the story. Do not turn every Short into a classroom lecture, spreadsheet readout, motivational speech, or fear-based warning.

### Content pillars and planning mix

Use this as the default monthly mix; adjust only when the user asks:

- **Follow the Rupee (30%)** — where customer money goes, business revenue, costs, margins, owner take-home, unit economics, business models.
- **Build It (30%)** — starting, running, pricing, locating, marketing and growing small businesses; practical first steps.
- **Money Traps (17%)** — hidden fees, EMI, pricing tricks, shrinkflation, subscriptions and consumer money mistakes; always end with a useful action, not panic.
- **Rise and Fall (13%)** — real business success/failure stories and the decisions behind them.
- **What If (10%)** — clearly labelled hypothetical scenarios anchored in sensible assumptions or verified facts.

The channel's long-form direction is opportunity-focused. Shorts should also show possibility and practical value, not only losses, risk, or why an idea will fail. Motivation may emerge from the character's choices; never bolt on a generic motivational speech.

### Tamil audience and voice

- Spoken narration must be **natural colloquial Tamil written in Tamil script**, suitable for a Tamil Nadu narrator/TTS voice.
- Use familiar, local examples: tea shops, tiffin shops, biryani shops, bakeries, petty shops, kirana stores, vegetable markets, delivery work, salons, tailoring, tuition centres, mechanics, small manufacturers and local service businesses.
- Use INR and Indian business context. Say amounts in a way that is easy to speak aloud; avoid awkward strings of digits in narration.
- Keep sentences short, visual and conversational. Use everyday terms; explain necessary business words in plain Tamil.
- Do not use formal translated Tamil that sounds like a textbook. Avoid excessive English jargon, but common Tamil business vocabulary such as லாபம், செலவு, வாடகை, முதலீடு, வருமானம் and பிசினஸ் is fine.
- Do not put stage directions, camera directions or sound cues inside the spoken script.

## 2. Financial accuracy and trust rules

These rules are mandatory because the channel discusses money and business opportunities.

1. Distinguish **sales/revenue**, **gross profit**, **net profit**, and **owner take-home/cash withdrawn**. Never call sales or cash collected “profit”.
2. Never invent real shop earnings, market prices, licences, tax rules, loan eligibility, business costs, customer counts or success rates.
3. When an amount is illustrative, explicitly label it in the narration or on-screen as an example/கணக்குப் புரிய வைக்கும் மாதிரி கணக்கு. Do not imply it is a verified shop's actual result.
4. When presenting a real business or company story, verify the key facts with reputable current sources. Prefer official filings, company statements, government sources and high-quality reporting. Record source name, publication date and relevant URL in `research/sources.md`.
5. For current prices, rules, licences, tax, FSSAI, local trade permissions, schemes or loans, check current official sources before writing. Do not reuse old figures without checking their date and applicability.
6. If the data is uncertain, say so. Do not fill missing figures with plausible-sounding guesses. Ask the user for source material only when the claim cannot be verified.
7. A hypothetical business scenario must be identified as hypothetical. State assumptions clearly and keep arithmetic internally consistent.
8. Do not promise income, guaranteed profit, viral reach, or that viewers will become successful by copying a business.
9. Use positive, useful framing: opportunity → how it works → the real costs/risks → an actionable way to test it.
10. Keep figures uncluttered. A 40-second Short should normally have one main number reveal and only a few supporting amounts, not a spoken spreadsheet.

## 3. Visual identity: Pakka Stories 3D cartoon world

### Core look

- Flat 2D “bean-head” / rounded cartoon character cards with simple expressive eyes, eyebrows and mouth, bold dark plum/near-black ink outlines, clean silhouettes and readable body poses.
- Characters live **inside** a colourful 3D environment. The environment must have perspective, foreground/midground/background separation, painted textures, toon shading, shadows and depth-of-field.
- Use smooth gliding cameras, perspective changes, tracking/push-ins/orbits, parallax and purposeful close-ups. Avoid a slideshow of static character cut-outs.
- Keep the world bright, playful and readable: saturated but controlled colours, warm South Indian daylight, market/shop colours, teal/blue shadows, golden highlights. Do not copy Ricks Clips' exact palette, logo, character shapes, costumes, compositions or scene sequence.
- The visual style should look like one coherent animated universe. Avoid switching randomly between photorealistic footage, stock photos, anime, flat icons and unrelated 3D assets.

### Original characters

Use the reusable Pakka cast presets in `kit/engine/roman.js` as starting points (e.g. `teaOwner`, `teaHelper`, `shopCustomer`, `youngFounder`, `officeWorker`, `deliveryRider`, `marketVendor`, `cashier`, `womanCustomer`, `womanVendor`, `elderShopkeeper`). They are not a fixed cast list. Add story-specific outfits/colours and test sheets when needed.

- Keep each character's face, head shape, skin shade, hair, moustache/beard, outfit colours and body proportions consistent across the Short.
- Use simple, high-contrast expressions: curiosity, surprise, worry, relief, confidence, confusion, joy and frustration.
- Give each character a clear silhouette and a stable signature outfit colour.
- Use original fictional characters. Do not model real named living people, celebrity likenesses, brand mascots or copyrighted animated characters.
- Do not copy Ricks Clips characters exactly. Borrow only the high-level idea of simple 2D characters in a dimensional 3D world.

### Tamil Nadu environments and props

Build locations from original primitives and painted textures: roadside tea stalls, small shops, bakeries, restaurants, bus stops, markets, apartment kitchens, workshops, offices, warehouses, streets and town junctions. Add locally recognisable details without using real shop logos or misleading real signage.

Use useful story props: tea glasses, milk cans, tea powder tins, gas cylinders, kadai/pots, cash drawers, generic QR-payment boards, ledgers, vegetables, parcels, delivery bags without logos, shelves, signboards, product packs, coins, note bundles and price tags. Make props large enough to read at phone size.

For text inside the 3D world, prefer canvas-drawn text with a suitable installed Tamil font. If reliable Tamil rendering is unavailable, do not create fake/misspelled Tamil text; use shape/icon cues or leave the sign blank. No mirrored signs.

### Mobile-first composition

- Protect the central 9:16 safe area. Keep faces, money reveals and essential objects away from the top/bottom UI zones.
- Do not crop heads, hands holding products, money or the main business object unintentionally.
- Keep visual clutter low. One focal idea per shot.
- Avoid tiny labels, long paragraphs, dense charts and thin lines.
- Full subtitles are **off by default** unless the user asks. Brief on-screen numbers, price labels and short keywords are allowed when they directly help explain the narration.

## 4. Short-form storytelling rules

A Short tells one complete miniature story, not a compressed long-form lecture.

Default structure:

1. **0–2 sec — Stop-scroll hook:** surprising fact, money contrast, question or visual paradox. Start with the point; no channel intro.
2. **2–8 sec — Situation:** introduce the person, shop, object or business in one concrete visual moment.
3. **8–25 sec — Escalation:** show what happens, where money flows, or why the problem is more interesting than it first appears.
4. **25–45 sec — Reveal:** deliver the central money/business insight, surprising mechanism or twist. Give the viewer a satisfying answer.
5. **Final seconds — Takeaway:** one practical lesson or concise question/CTA. Do not add a long subscribe speech.

Timing is flexible. Let the final audio length decide the exact structure. Make the first frame visually understandable before the first sentence finishes. Build an open loop early and pay it off before the end.

### Ideas stage

When the user asks for ideas, provide exactly 10 numbered choices in one response. Spread them across the five pillars rather than giving 10 versions of the same business. Each idea must include:

- A curiosity-led working title.
- The exact first-line hook in colloquial Tamil.
- The central reveal/twist.
- The visual moments that make it animate well (2–3 concrete moments).
- The pillar (FR / BI / MT / RF / WI).
- A fact status: verified real story / needs verification / hypothetical.

Prefer subjects with visible physical action and a clear money mechanism. Examples: a tea shop counting cups, a biryani kitchen during peak hour, a shopkeeper comparing wholesale and retail prices, a delivery partner's payout split, or a small brand moving from a local shop to online sales. Do not recycle recently used topics without telling the user.

For real stories, research before presenting the idea as fact. Do not label rumours, viral posts or folklore as documented history.

### Script stage

After the user chooses an idea:

- Write only the spoken narration in Tamil script, in one copyable block.
- Target the requested duration; default 35–55 seconds. Use a natural speaking test/read-time rather than blindly forcing a fixed word count.
- Sentence 1 must be the hook. Avoid greetings and channel introductions.
- Use one main character or point of view where possible.
- Build 2–4 escalating beats, one clear reveal, and one practical takeaway.
- Use a small number of meaningful figures. Do not narrate every calculation. Round speech numbers when precision is not needed; show exact working in simple visuals only when sourced/approved.
- Keep a rough 60% story / 40% explanation balance. The ratio is a guide, not a rigid formula.
- For a business opportunity topic, show what could make the idea work and the conditions that matter; explain cost/risk without crushing the opportunity.
- Don't create fake quotes or imply a fictional character's words are from a real person.
- Provide a separate fact/source note, estimated duration and concise visual plan outside the spoken narration.

## 5. Workflow: voice-over to finished MP4

### Stage A — Intake

If a final voice-over is already attached, use it and skip idea/script intake. Use the exact final script if supplied. If the user supplies an SRT/VTT, treat its timings as the preferred subtitle/phrase timing source even when full captions are off. Ask only for missing essential inputs.

If no voice-over exists, ask whether the user needs ideas/script or already has a script. Do not ask them to repeat information already in the conversation.

Default: 9:16, 1080×1920, 30 fps, 35–55 seconds, no full captions, original generated music + story-specific SFX. User settings override these defaults.

### Stage B — One-time kit setup

The skill folder contains `kit/`. Do not rebuild the rendering engine from scratch and do not edit the shared master kit for an individual video.

The original user-supplied ZIP omitted two required runtime assets (`three.module.js` and the Pen `toon.ts` source). The first project setup fetches these missing files once and caches them in `kit/vendor/`. The setup also installs Playwright and Chromium once and reuses that local runtime for later projects. A network connection is required for this first setup only; after the cache is complete, later project setup reuses local copies.

Run:

```powershell
python kit/tools/setup.py $env:USERPROFILE\PakkaStories\shorts\<project-slug>
```

Requirements: Node.js 22.6+, npm, Python 3, FFmpeg + FFprobe, (Git/curl/tar no longer needed: Three.js and toon.ts are bundled). `setup.py` expects NumPy and Pillow from setup.ps1, installs a shared Playwright runtime and Chromium, caches the Three.js r160 module and toon base, and records versions in `BUILD_MANIFEST.txt`. It never overwrites a non-empty project folder.

Do not install heavy Whisper models automatically on the user's low-RAM laptop. Use an SRT/VTT if available. Optional `faster-whisper` can be used if already installed and its model is available locally.

### Stage C — Voice timing

Preferred timing order:

1. **Final SRT/VTT:** `python timing.py voice.mp3 --srt final.srt --out work`.
2. **Multilingual word timestamps:** if faster-whisper is already installed and a model is available, `python timing.py voice.mp3 script_tamil.txt --whisper --lang ta --model tiny --out work`.
3. **Script + pause fallback:** `python timing.py voice.mp3 script_tamil.txt --out work`.

The fallback is approximate, not word-perfect. Open `work/alignment_report.txt` and `work/phrases.json`; check the first hook, phrase ends, pauses, number reveals and final payoff against the actual audio. Correct any misaligned timing before animation. Audio duration is authoritative; total frames = round(duration × 30).

Never use `base.en` or another English-only ASR model for Tamil speech. Do not silently pretend approximate script alignment is an exact transcript.

### Stage D — Research and story plan

Create `research/sources.md` for every Short containing factual, financial, regulatory or current claims. Use dates and URLs. Label each value as one of:

- sourced real figure;
- user-supplied figure;
- illustrative assumption;
- calculated result from stated assumptions.

Create `story/brief.md` with the one-sentence premise, audience promise, hook, reveal, takeaway, fact caveats and visual motif. Create `story/shot-plan.md` with one row per shot: start/end frames, exact narration phrase, setting, characters, action, prop, camera move, lighting, transitions and SFX cue.

Typical density: about 15–25 shots per minute; usually one main shot per phrase, merging tiny phrases. A 45-second Short commonly uses about 12–20 purposeful shots, not a cut every few frames.

### Stage E — Build the world and cast

The supplied project engine has a Three.js world in `web/main.js`, character drawing in `web/roman.js`, painted texture helpers in `web/paint.js`, camera/motion helpers and a sample `web/story.js`. The supplied `example/soldier/` is an API demonstration only. It is not the Pakka Stories art direction or story content. Read `docs/ENGINE_MAP.md` before editing: it marks the reusable renderer sections and the Roman-demo world sections that must be replaced together. In particular, the current `worldState()` and `helmetState()` refer to demo objects; never delete those objects while leaving their references active.

For each new project:

1. Keep the renderer, post-processing, character-card pipeline and tested low-level helpers unless a real requirement demands a change.
2. Replace story-specific world geometry, world state, lights, camera keys, shot data, actor placements and effects with the selected Tamil Nadu business story.
3. Use the Pakka cast presets in `roman.js` or create new consistent fictional outfits. Add only the character actions actually needed.
4. Build reusable local sets (shop interior, street exterior, counter, market, kitchen, office) from primitives and painted textures. Add depth layers and a few recognisable props rather than modelling every tiny detail.
5. Add money-flow graphics or numeric overlays only when they clarify a real point in the narration. Keep labels few and big.
6. Do not use `Math.random()` or `Date.now()` for per-frame state. All animation must be deterministic from frame number and seeded values.
7. Use 1–3 reveal/freeze beats only when useful. The twist/reveal should have an intentional camera move and sound cue.

Use the sample `romanFront` API as implemented; new projects may use its neutral alias `characterFront`. Preserve character design consistency across shots. Do not change the shared kit just to solve one story; modify only the project copy.

### Stage F — Animation and camera

- Keep every important character alive: blink, subtle idle, head movement, body action or prop interaction. Do not leave the character frozen for a long shot.
- Actions should have anticipation, action and settle. A character serving tea should visibly reach, lift, pour/hand over, release and react; do not fake the action with a static pose.
- Use gliding camera moves, close-ups for reactions, inserts for products/money, wide shots to establish shops and tracking shots for movement.
- Every shot needs a clear focal point. Do not let camera travel clip through walls, counters, pillars, roofs or characters.
- Preserve screen direction and position continuity within a scene. Cut only for a reason (action, place/time change, reveal or phrase beat).
- Stage the face in the central safe area; avoid props crossing eyes or mouths.
- Use selective 3D props and simple simulations for money, products, containers and vehicles. Avoid excessive particle systems, high-poly objects or expensive full-scene effects.

### Stage G — Sound design

The user's voice-over stays unchanged. Generate story-specific background music and SFX in the project's `audio.py` using the supplied synthesis helpers. Do not simply reuse the soldier example's march music or its old sound cue timings.

- Choose a music mood that fits business curiosity: playful/plucky for everyday business, light tension for money traps, warm uplifting for growth, or restrained documentary for real company stories.
- Music must sit clearly below narration and never mask consonants. SFX are event-led, short and restrained; avoid constant whooshes or over-loud impacts.
- Use the example's audio-generation architecture to create `mix_raw.wav` at 48 kHz. Set `DUR` from the actual voice-over duration, not the sample's hard-coded duration.
- Check the final mix for clipping, abrupt starts/ends, voice masking and sync. `finish.py` applies final loudness normalisation and encodes AAC.
- Do not add copyrighted commercial music or unlicensed sound files.

### Stage H — Preview and render

Always inspect before the full render.

1. Render representative frames, including first hook, character close-up, wide location, main business action, number reveal, transitions and final payoff:

```powershell
node render.mjs stills "0,30,90,150,240,330"
python sheet.py stills out/style-check.jpg 3
```

2. Inspect the contact sheet and selected full-size stills. Fix missing characters/props, wrong outfits, bad camera framing, clipping, text errors, incomplete actions and mismatched scene locations.
3. Render in manageable frame ranges if necessary. `render.mjs` supports `RESUME=1` to skip already rendered frame files:

```powershell
node render.mjs frames "0-299"
$env:RESUME=1; node render.mjs frames "300-599"
```

Use the actual last frame from the voice-over, not these sample ranges. On a low-spec CPU laptop, do not run Whisper, large image processing or another render concurrently. Prefer incremental batches and resume after interruption.
4. Create a full contact sheet:

```powershell
python sheet.py frames out/qa-sheet.jpg 6
```

5. The project-specific `audio.py` must create `mix_raw.wav`. Then finalise:

```powershell
python finish.py "Pakka Stories Short Title"
```

6. Inspect `out/qa_sheet.jpg`, final duration, 1080×1920 dimensions, 30 fps, audio presence, black/frozen frames, loudness and sync. Repair defects before delivery.

Do not promise a fixed render time. CPU rendering speed varies significantly by scene complexity, browser, shadows and the user's hardware.

### Stage I — Deliver

Deliver the finished MP4, plus a concise note listing the main scenes, actual duration/resolution and any limitations. Also preserve project files, `research/sources.md`, `story/shot-plan.md`, `BUILD_MANIFEST.txt`, and QA sheet so the work is reproducible.

## 6. Project folder convention

Use one project folder per Short:

```text
<project-slug>/
  voice.mp3
  script_tamil.txt
  BUILD_MANIFEST.txt
  PROJECT_README.md
  web/
    main.js
    story.js
    roman.js
    toon.js
    toonbase.js
    paint.js
    lib/three.module.js
  story/
    brief.md
    shot-plan.md
  research/
    sources.md
  work/
    words.json
    phrases.json
    alignment_report.txt
  frames/
  stills/
  audio.py
  mix_raw.wav
  finish.py
  out/
```

Keep all per-video changes in this folder. Never overwrite the shared original skill/kit when creating a new Short.

## 7. Completion checklist

Before calling a Short finished, confirm:

- [ ] Hook begins immediately; no intro or slow setup.
- [ ] Spoken Tamil sounds natural and matches the supplied final script/audio.
- [ ] One clear story and payoff; useful business takeaway.
- [ ] Financial claims are sourced or explicitly illustrative; revenue and profit are not confused.
- [ ] Original recurring characters remain visually consistent.
- [ ] 2D characters sit convincingly inside a colourful 3D world.
- [ ] Camera, characters, environment and props have purposeful movement.
- [ ] Vertical framing is mobile-safe; no accidental face/object cropping.
- [ ] No spelling errors or mirrored Tamil signage.
- [ ] BGM/SFX support narration without masking it.
- [ ] Final video matches voice duration; no black/frozen spans or missing frames.
- [ ] MP4, sources, project and QA sheet are saved.

## 8. Safety, originality and claims

Do not create deceptive earnings promises, fake testimonials, fake customer quotes, fabricated financial records or false claims about real companies. Do not impersonate real living people. Do not reproduce another channel's video shot-for-shot. The target is a consistent **Pakka Stories original** that uses a similar high-level animation technique: 2D cartoon characters in a colourful 3D world.
