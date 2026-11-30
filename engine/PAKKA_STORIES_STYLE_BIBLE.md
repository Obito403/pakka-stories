# Pakka Stories: Style Bible

This is the single authoritative source for the channel's creative standards: identity, packaging, storytelling, visuals, camera, animation, editing, audio and subtitles. `CLAUDE.md` holds the production rules for this machine (protected videos, engine, tools, render limits), and the `/pakka-video` skill holds the step-by-step workflow. Both point here instead of repeating it.

Sources: the owner's Master System v4 (`../Pakka_Stories_Master_System_v4.md`, the content-planning system used in the script chat), the research handoff of 2026-11-15 (the YouTube strategist videos and the Almost Everything reverse-engineering study), and the owner's reviews of Videos 1-3 (2026-11-08 and 2026-11-10).

---

## 1. Channel identity

- **Channel:** Pakka Stories. **Tagline:** BUSINESS • MONEY • REAL STORIES.
- **Audience:** Tamil-speaking viewers, mainly in Tamil Nadu, who like relatable situations, useful knowledge, business ideas, money lessons, psychology and self-improvement.
- **Positioning:** entertaining real-world storytelling + useful knowledge + premium cinematic visual explanations.
- **Viewer reactions we aim for:** "this is about a situation I understand", "I need to know what happens next", and "I learned something practical without sitting through a lecture".
- **Content pillars:**
  1. Business & Revenue Models
  2. Money & Personal Finance
  3. Money Psychology & Human Behaviour
  4. Mindset & Life Improvement
  5. Real-Life Stories & Comparisons
- Do not force finance into every topic. Bring in business, money or psychology only where the connection is natural.
- **Brand palette:** Midnight Navy `#101827`, Champagne Gold `#D6AE62`, Warm Ivory `#F5F0E6`. These are used for the channel's own graphic layer (subtitles, section cards, number cards, thumbnails). Story scenes keep their own natural colours; the brand colours guide the graphic layer and do not turn every scene gold.
- **Brand mood:** confident, intelligent, cinematic, clean and credible.

## 2. Content strategy

**Content Direction System (CDS), across a batch of uploads, not inside one video:**

| Share | Type | Covers |
|---|---|---|
| 40% | Problem | Problems, mistakes, myths, risks, hidden causes |
| 40% | Solution | Strategies, explanations, practical methods, comparisons |
| 20% | Update / progress | Outcomes, experiments, developments, follow-ups |

- Think in repeatable series (for example *Hidden Business Models* and *Smart Family Money*), not isolated topics.
- **Working hypothesis from the benchmark study:** story/psychology topics may reach a broader audience, while business/finance topics build practical trust. Balance the two, and treat this as something to test, not a rule.
- **Content direction:** opportunity-focused. Positivity outweighs negativity, and a challenge always comes together with its solution.
- **Idea bank:** see `../IDEA_BANK.md`. Each idea records:
  - target viewer
  - viewer problem or curiosity
  - angle
  - evidence available
  - potential story
  - title/thumbnail opportunity
  - series
- Never copy competitor titles. Understand the viewer need underneath them and create an original concept.

## 3. Packaging before scripting

Decide these in order before any narration is written:

1. Audience.
2. Viewer problem.
3. Video promise.
4. Unique angle.
5. Title and thumbnail concept.
6. Story outline.
7. Full narration.

The title and thumbnail set the viewer's expectation, and the script must deliver on it.

**Thumbnails (object-led, no faces):**

- One instantly recognisable hero object tied to the video, with at most 1-3 supporting elements.
- It should feel familiar to existing viewers and still give new viewers a clear reason to click.
- Use the single crispest contradiction, benefit, question or surprising fact. The image must read in one second on a phone.
- Use a minimal, large headline (2-4 words) with strong contrast, in the brand palette.
- Realistic editorial/product photography with natural light. Avoid AI-poster gloss, neon glow, floating coins, fake dashboards and collages.
- Use one locked template. While no template is approved, the planning chat offers three directions once; after the owner picks one, keep it. Do not redesign per upload.
- Tamil text is added in an editor when image tools cannot spell it. Gibberish Tamil is never accepted.
- **Promise integrity:** never show something the video does not deliver.

**Titles:**

- One central idea in natural Tamil/Tanglish.
- A clear benefit or curiosity.
- Numbers only when they are verified.
- No stacked keywords or pipes.
- Do not repeat the thumbnail headline word for word.

## 4. Storytelling

**Formula:** Hook → Problem → Promise → Solution → Next Action.

- **Hook:** open on the most relatable or tense moment: a second-person scenario, an everyday observation, a named character or a surprising fact. There is no greeting, logo or generic intro before it.
- **Problem:** show why the viewer should care.
- **Promise:** say clearly what the video will explain.
- **Solution:** story, reasoning, evidence and practical insight. Use numbered signposts ("first... second... most important...") when an explanation has parts. Add one rebuttal or counter-example where it fits, and one viewer test, prediction or question where it fits.
- **Next Action:** resolve the opening question and leave one useful takeaway.

Other rules:

- **Balance:** about 60% story and 40% knowledge. Use relatable characters in real situations, and let motivation come from real struggles, never from speeches.
- **Explanation sequence:** analogy → plain term or number → a visual that shows it.
- **Authority anchors:** a real company, book, study or historical case, used only when it is verified and genuinely helps.
- **Numbers:** never invent earnings, revenue, investment or profit figures, and never guarantee results. A number on screen must come from the narration, be verified from a credible source, or be labelled as an illustrative assumption that was approved in the script. Numbers on screen always match the narration.
- **Do not copy** the benchmark channel's opener ("Hello nanba"), outro wording, narrator, character stories or scripts.
- **The supplied voice-over is final.** Production adapts the visuals to it and never alters the audio.

## 5. Visual identity

**Target:** cinematic, believable environments + rich detail + clean composition + clear explanations. We aim for fewer, richer, more meaningful scenes than the benchmark's flat-vector and illustrated look.

**How this is produced here.** The engine is code-rendered: Remotion, layered SVG sets, baked Three.js props and FFmpeg. No image or video generation provider is configured, and none is added without the owner's permission. "Realistic" therefore means believable *within our signature 2.5D style*:

- real Tamil Nadu places, objects and proportions
- physically motivated light and shadow
- material texture
- foreground, mid-ground and background depth
- lens-like framing

The Style 1 characters and Murugesan's design stay. This does not mean photoreal humans.

**Master reference:** `Tea3Story` (9:14, `out/Video 1.mp4`) is the approved visual reference. Match its animation quality, fun storytelling and presentation, and give every topic fresh scenes. Improve a step at a time in every video:

1. character acting
2. cinematography
3. environments and atmosphere
4. scene variety
5. dimensional 3D props (perspective, light, shadow, natural rotation, baked so they never risk render stability)
6. clear motion graphics
7. sound timing
8. stronger hooks, reveals and endings

**Characters:**

- Keep the Style 1 foundation from `src/characters/`: big round heads, big eyes, flat colours with soft shading, full bodies and Indian outfits.
- Keep proportions, clothing and palette consistent within a video and across a series.
- Preserve Murugesan: white banian and veshti, grey short hair, moustache, vibhuti and towel.
- Give every character a distinct design, and match the character to the role. An adult customer wears adult clothing; a girl's pavadai belongs only to a girl.
- **Acting:** expressive faces, blinks, eye darts and mouth shapes, plus full-body acts (walking, sitting, running, reacting, handing things over). Supporting characters take part in the story.
- **Transactions run the right way.** The buyer pays and the seller hands over the goods (`give` means money; `givePacket` and `givePaper` hand over items). A fee is paid by the applicant.

**Environments:**

- Use believable Tamil Nadu locations relevant to the topic, built in layers: foreground, mid-ground action and a detailed background, with parallax.
- **Never flat:**
  - texture: wall stains, tiles, wood grain, fabric folds
  - shading on every big surface, with light and shadow from a clear main source
  - life details: background people, birds, fans, moving cloth
  - props in use, and a second tone or pattern on big fills
- **Topic integrity:** every object belongs to the current topic. Assets drawn for an earlier topic (tea glasses, idli packets, LPG cylinders) never leak in. `tools/cine-check.ts` reports these as TOPIC LEFTOVER.
- Vehicles and furniture are real-world size next to people.

**Composition (every scene):**

- One central visual idea and a clear hierarchy.
- Strong subject/background separation.
- Purposeful motion or a deliberate hold.
- A direct link to the narration at that moment.
- Richness comes from detail, depth, light and meaningful action, not clutter.

**Seating and rooms:** seated people sit on visible front-view chairs or sofas and stay upright. Floors have perspective, ceiling fans hang from the ceiling, and rooms carry real detail. Text never shakes (camera locked on text shots), and text always sits inside its box (measured widths).

**Outlines:** a medium dark ink outline (about 2 px at 1080p) on characters, props and story objects, with line art on `sets3`-style scenes. Outlines follow the shapes' edges only. There are no filled webs between limbs (the "bat wing" bug), and soft elements such as steam and haze get no outline.

**On-screen text:**

- Small and rare: key numbers, short labels, chalkboard and shop signs.
- Readable on a phone (about 26 scene units, or 62 px, and above).
- Always inside its board, bubble or chip.
- Never over a face, a sign or the subtitle band, and never off-frame.
- Tamil renders about 1.4 times wider than Latin.

## 6. Visual explanations

- Prefer showing the real thing happening: money moving, costs piling up, a process at work.
- Use graphics only when they make a relationship or a calculation easier to understand:
  - progressive builds
  - ledgers and number cards
  - split bars and comparisons
  - before/after
  - timelines and maps
  - process flows
  - visual metaphors
  - demonstrations with real objects
- Build a graphic live only when the number or relationship changes. No decorative charts.
- Numbered section cards are allowed sparingly, in brand colours.

## 7. Camera, rhythm and animation

**Camera:**

- Motivated pushes and pulls, controlled pans and tracking, parallax depth (`parallax` 1.45).
- Close-ups for emotion and medium shots for interaction. Use wides to establish place, then leave them.
- Use macro and object shots for detail.
- Safe framing: signs, text, faces and important props are never cropped during a move (the framing solver handles this).

**Rhythm:**

- A new meaningful visual idea about every 4-6 seconds, with longer holds when the viewer needs to read, feel or understand.
- A clear visual change at every important reveal, and a pattern interrupt every 60-90 seconds where it is natural: a striking object, a number card, a contrast, a map or a diagram.
- The benchmark measured cuts about every 2.2 seconds; that is not our target.
- Do not cut to satisfy a timer, and never repeat a composition back to back.

**Transitions:** cuts by default. Use a dissolve for a time or place change, a whip for energy and a fade for a chapter or mood change. Every transition must be motivated.

**Animation:**

- Natural character and object motion, progressive reveals and subtle environment life.
- **Avoid:**
  - random shake
  - repetitive zooms
  - animating everything
  - cheap generic effects
  - heavy blur or filters (the machine limits in `CLAUDE.md` apply)

## 8. Audio identity (original)

- The supplied voice-over is the master: its wording, timing, pitch and speed stay untouched.
- **Music:** low-key cinematic BGM (GrowKaz kit) that follows the emotional arc through mood sections. It is **ducked under the narration** (about −6 dB under speech) and lifts a little in pauses.
- **SFX:** purposeful sounds for reveals, numbers, actions and transitions, plus quiet ambience per location (street, shop, room tone).
- **Silence:** use controlled breathing room before important reveals when the voice-over pauses naturally. Never cut or stretch the voice to create silence.
- **Mix targets:**
  - integrated −18 to −13 LUFS (about −16 is typical), true peak below −1 dBTP
  - music + SFX at least 10 dB under the voice during speech
  - no dropouts
- **Stems:** voice, music and SFX are delivered as separate WAVs that sum to the mix.
- Nothing here imitates the benchmark's audio, which was never listened to.

## 9. Subtitles

- The supplied SRT is the authoritative text and timing. Tamil wording is preserved exactly. Only demonstrable technical faults are fixed: exact duplicate cues are dropped, and every fix is listed in the intake report. Nothing is silently rewritten.
- **Burned in by default** for new videos, as **one line only** (`subtitles subStyle="line"`, owner request 2026-11-16). Noto Sans Tamil Bold at 36 px, Warm Ivory on a Midnight Navy strip with a thin Champagne Gold rule, bottom-centred 40 px above the edge. Long cues are split into single lines using measured text widths; each line gets its share of the cue time, its words pop in as spoken, and the current word is gold. Only line breaks change, never the wording.
- The subtitle band is kept clear of important visuals. The layout check reports anything that enters it.
- The cleaned SRT is also delivered as a sidecar `.srt` for YouTube captions.

## 10. Technical output

- 1920×1080 native, 16:9, 30 fps, H.264 yuv420p MP4 tagged BT.709 (primaries, transfer, matrix; limited range), CRF 15, AAC 192 kbps.
- Never render at a lower resolution and upscale.
- **Delivered next to the mp4:** voice, music and SFX stems plus the SRT.
- Rendering is resumable and chunked on this machine (see `CLAUDE.md`).

## 11. Quality control (before every delivery)

**Automatic** (`tools/vo-intake.py`, `tools/cine-check.ts`, `tools/qa.py`):

- **Input:** the audio is valid, and the SRT parses with no overlaps or duplicates, aligned to the speech.
- **Layout:** no face covered, no sign covered, nothing off-frame or in the subtitle band, no topic leftovers, no repeated compositions, no static shots.
- **Export:** 1920×1080, 30 fps, complete duration, decodes cleanly, no black frames.
- **Audio:** voice in sync and intact against the original, loudness and peak on target, music margin under the voice, stems present.
- **Subtitles:** the text equals the SRT and brand subtitles are switched on.

**Visual review** (contact sheets of stills, every shot):

- Every visual matches its narration.
- Characters, props and locations are consistent.
- Scenes have depth and texture and are never flat.
- Outlines are clean, text sits inside its boards, transactions run the right way, scale is real, and there are no topic leftovers.

**Report honestly.** Never claim a PASS without verification, and say plainly what has not been watched in motion.

## 12. Analytics loop (when YouTube Studio data is available)

- Read these together:
  - impressions with CTR
  - traffic sources and audience mix
  - the retention graph and its meaningful drops
  - average view duration and percentage viewed
  - new versus returning viewers
  - satisfaction signals
  - whether the title/thumbnail promise matched the video
- Never judge a video by one metric. Claims about YouTube's internal algorithm are hypotheses unless confirmed by current official sources.
