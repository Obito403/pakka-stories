# The Hanoi Rat Bounty — storyboard v2 (DRAFT, awaiting approval)

Voice: `voice/voice.wav`, Charon en-US, 55.72 s, 1,672 frames at 30 fps. Cuts are timed to word onsets from `work/words.json`, which come from Whisper and are accurate to about ±0.1 s. Each cut lands about 2–3 frames before the word it serves. v1 (18 shots) is kept at `research/STORYBOARD_v1_18shots.md`.
Engine: VividFrame (Three.js + SwiftShader). Characters are flat, front-facing 2D cards inside 3D sets, so there are no side-view walk cycles.

**Pacing:** 31 shots in 55.72 s, an average of **1.80 s per shot**. The shortest is 0.8 s ("The proof?"). The longest is the 4.7 s final payoff, which is one continuous pull-back with an action change inside it. No two consecutive shots share the same size and angle, and the only repeated composition is the deliberate S01 → S31 callback.

## 1. Cast (identity lock)

| ID | Look | Expressions | Must never change |
|---|---|---|---|
| `rat` (lead) | Plump grey-brown bean body, big pink round ears, black bead eyes with a white glint, buck teeth, long pink tail with 3 ink segment lines. Plum ink outline `#241726`. | Neutral, smirk, sly side-eye, content, uneasy, awkward grin, wink | Ears, tooth gap, colours. **The tail is present in S01–S23 and a stump from S24 on.** |
| `official` | French colonial administrator: white linen suit, cream pith helmet, black upturned moustache, round pince-nez, red ledger. | Proud, pleased, beaming, worried, shocked, jaw-drop, deadpan | White suit, helmet, moustache, red ledger |
| `catcher` | Vietnamese rat-catcher: conical nón lá hat, indigo shirt with rolled sleeves, brown trousers, cloth sack, long wooden tongs, brass lantern in the sewer. | Focused, determined, tired, startled, sly grin, satisfied | Hat, indigo shirt, sack, tongs |
| `catcher2`, `catcher3` | Same base design: one in a green shirt, one with a headscarf instead of the hat. | Focused | Their colours |
| `crowd` ×3 | Teal-shirt sweeper, ochre-shirt man, maroon áo dài woman. | Queue, frown, surprise | Their colours |
| `farmer` | Straw hat, brown shirt, feed bowl. | Content | — |
| `rats` crowd | Lead design simplified, 3 colour variants, instanced cards. | Scurry, peek, glowing eyes | — |

## 2. Sets

| Set | Contents | Light |
|---|---|---|
| **A/B combined street + sewer** | Built as one stacked scene: the French Quarter street sits on top of a brick sewer tunnel. This allows a true cutaway cross-section (S08) and grate-POV shots in both directions (S04, S26). The street has ochre villas with green shutters, villa steps with a flag, a tamarind tree, a gas lamp, an iron grate and a notice board. The sewer has a brick arch, a water channel, a ladder shaft, ledges and a straw nest. | Street: warm morning gold. Sewer: warm lantern key with teal fill, going cold green for the plague beat (S10) |
| **C. Bounty office** | A desk with ledger, brass scale, 1¢ coin stack, stamp, teacup and a basket of stylized tails. Behind it a chalk tally board, a door with the queue, and a window to the street. | Warm interior with window light |
| **D. Rat farm** | The far end of the street set, with a bamboo fence, a straw hut and rows of wooden crates. | Late afternoon |

## 3. Shot list (31 shots)

The CAM column gives shot size, angle and move. Cuts are hard cuts unless noted. Captions show one phrase at a time in the lower third, kept clear of faces.

| # | Time (s) | Narration | Visual, action and acting | CAM | Caption | SFX and BGM |
|---|---|---|---|---|---|---|
| S01 | 0.00–1.25 | In 1902, | **Hook prop.** A rat tail flops onto the brass scale pan, the pan dips and wobbles, and a "HANOI 1902" ink stamp slams in. | Extreme close-up, overhead, fast settle | HANOI, 1902 | Tail thump 0.15, stamp 0.90. Pizzicato bed starts at 0.0 |
| S02 | 1.25–2.70 | a city paid people | The official slides a 1¢ coin across the desk toward the catcher's open palm, smiling and pleased. The catcher nods. | Medium over-the-shoulder from behind the catcher, desk height | PAID PEOPLE… | Coin slide 1.55, clink 2.30 |
| S03 | 2.70–3.80 | to kill rats, | In the sewer, the catcher's tongs snap and the rat drops into the sack, which wriggles. No killing on screen. | Low, at rat height, looking up at the tongs | …TO KILL RATS | Tongs snap 2.85, squeak 2.95 |
| S04 | 3.80–5.10 | and ended up with | The street grate rattles and lifts a little. Dozens of eyes glow in the slot underneath. | Extreme low, ground level at the grate, slow push | — | Grate rattle 3.90; bed holds one note |
| S05 | 5.10–6.75 | more rats. | Rats burst out and swarm around the official's shoes. He recoils, hops on one leg and hugs the ledger. The lead rat stops in the centre and smirks at camera. | High-angle wide | …AND GOT MORE RATS | Clang 5.15, swarm squeaks, comic sting 5.30 |
| S06 | 6.75–8.15 | This is Hanoi. | Ultra-wide establishing shot: tiled roofs, ochre villas and tamarind trees, with a cart rolling past and birds lifting off. | Whip-pan in, then crane down | HANOI | Whoosh 6.75, street ambience, cart bell 7.4 |
| S07 | 8.15–9.15 | Under French rule, | The official on the villa steps with a flag fluttering behind. He straightens his helmet, chin up, chest out. | Medium, low angle | FRENCH RULE | Flag flap |
| S08 | 9.15–10.95 | new French sewers had become | **Cutaway cross-section** of the street on top and the brick tunnel below. Water flows in the tunnel and villa pipes feed into it. | Side view, truck left to right | NEW SEWERS | Flush gurgle 9.60, flowing water |
| S09 | 10.95–12.55 | a paradise for rats, | The lead rat lounges on a matchbox sun-lounger under a leaf parasol, sipping a drip, content. Two rats paddle past. | Medium, slow orbit | A PARADISE FOR RATS | Drip 11.2; a steel-drum flourish in the bed |
| S10 | 12.55–14.15 | and rats could carry | The light turns cold green. On the rat's face the smile fades and flea specks glint on the fur. | Extreme close-up, static, slow push | — | Bed drops to a minor drone at 12.60 |
| S11 | 14.15–15.35 | plague. | In the office, the official reads a letter showing a plague icon (a rat with a red cross, no text). His eyes go wide and his teacup falls. | Close-up reaction, slight Dutch tilt | PLAGUE | Teacup smash 14.40, low hit |
| S12 | 15.35–16.70 | So, the government hired | The official stamps a paper hard and hands it to the catcher. The catcher takes it and nods. | Medium two-shot, eye level | HIRED | Stamp 15.55, paper rustle |
| S13 | 16.70–18.20 | Vietnamese rat catchers. | Looking up the ladder shaft: the catcher climbs down with the lantern swinging, lands, adjusts his hat and stares into the dark, determined. | Low angle up the shaft, pulling back as he lands | RAT CATCHERS | Ladder clangs 16.9 and 17.4, land 17.9 |
| S14 | 18.20–19.30 | On one day, | Three catchers move in a line along the tunnel, lantern shadows sliding over the brick and water splashing. | Wide side tracking | — | Splashing steps; bed builds |
| S15 | 19.30–21.45 | they killed more than 20,000, | In the office, sacks pile up in front of the desk. The chalk tally strokes multiply and a counter spins up to "20,000+" (no exact figure). The official claps. | Push-in on the counter, then tilt to the official | 20,000+ IN ONE DAY | Rapid tally clicks, ding at 20.70 |
| S16 | 21.45–23.95 | but the rats kept coming. | The catcher sits tired on a ledge and wipes his brow. Behind him, hundreds of eyes blink on one by one. He turns slowly, eyes wide. | Slow pull-back revealing the eyes | KEPT COMING | Eye "tink" pops, low sting 22.60 |
| S17 | 23.95–25.35 | So, officials offered | The official slaps a poster on the street notice board (a big 1¢ coin and a rat icon) and smooths it with both hands. | Medium front, eye level | NEW OFFER | Paper slap 24.10 |
| S18 | 25.35–27.30 | one cent for every rat. | **Prop insert:** the 1¢ coin spins on the desk and settles. A rat face shows in its shine. | Macro, low angle | 1¢ PER RAT | Coin spin ring 25.40, settle 26.50 |
| S19 | 27.30–28.10 | The proof? | The official raises one finger with his eyebrows up, and his pince-nez glints. | Snap extreme close-up | THE PROOF? | Pizzicato pluck 27.40 |
| S20 | 28.10–29.85 | Just bring the tail. | From over the official's shoulder: a townsperson's hand drops a tail on the scale, and the official's hand slides a coin back. | Over-the-shoulder, high angle | BRING THE TAIL | Thump 28.90, coin slide 29.20 |
| S21 | 29.85–31.95 | Tails poured in. | The queue of three townsfolk runs out the door and the basket overflows. The official stamps the ledger faster and faster, grinning. | Overhead wide, quick push | TAILS POURED IN | Four-stamp rhythm; bed upbeat |
| S22 | 31.95–33.20 | Then, people noticed | On the street, the teal-shirt sweeper stops mid-sweep, frowns and looks down. | Medium, three-quarter | — | Bed thins out |
| S23 | 33.20–35.50 | rats running through the streets | Rats scurry along the gutter and the camera runs with them. The last rat slows down. | Rat-height tracking | RATS IN THE STREETS | Scurry patter |
| S24 | 35.50–37.45 | with no tails. | **Twist.** The music cuts out. The camera pushes in from behind the lead rat to reveal only a stump. The rat glances at its rear, then gives camera an awkward grin. | Slow push-in, low | …WITH NO TAILS | Music stops 35.40, "boing" 36.00, silence |
| S25 | 37.45–38.95 | Hunters were cutting off the tails | A scissors silhouette snips on the alley wall (no gore). Beside it the catcher's face sits in a slice of light, with a sly grin. | Medium, hard side light | CUT OFF THE TAILS | Snip 38.40; bed returns sneaky |
| S26 | 38.95–40.90 | and letting the rats go, | The catcher crouches and opens his cupped hands. The tailless rat hops out and dives into the grate, and the catcher waves goodbye. | POV from inside the sewer looking up through the grate | LET THEM GO | Scurry, tiny squeak 40.20 |
| S27 | 40.90–42.75 | to breed more rats. | In a straw nest, the lead rat sits with its family as baby rats pop up 1, then 3, then 9, with a small "×9" pop graphic. | High-angle overhead | TO BREED MORE | Pop-pop-pop 41.1–41.9 |
| S28 | 42.75–45.20 | Some were even farming them. | At the farm, the camera trucks along rows of crates full of rats while the farmer pours feed. At the end the official peeks over the fence, his jaw drops and his helmet tips off. | Truck right, ending medium on the official | RAT FARMS | Squeaks, rooster 43.0, comic sting 44.30 |
| S29 | 45.20–47.40 | The bounty was scrapped. | **Deadpan.** The official rips the poster down without expression. The coin stack beside him topples. | Static medium, front | SCRAPPED | Music silent; rip 45.90, coins 46.40 |
| S30 | 47.40–51.00 | Reward the proof, and people will make more of the problem. | **Loop diagram** on the desk: 3D tokens (coin, tail, rat, babies, more tails) circle a track and speed up. | Overhead, slow rotation | REWARD THE PROOF… / …MORE OF THE PROBLEM | Soft tick per step; reflective pad starts 47.40 |
| S31 | 51.00–55.72 | So, when someone pays for results, ask, what exactly are they counting? | **Callback to S01:** the tail on the scale. The official's hand hovers over a coin and hesitates. At 53.9 the camera pulls back to reveal the tailless lead rat on the ledger holding the tail up like a ticket. It winks on "counting?", then blinks and breathes to the end. | Extreme close-up, then continuous pull-back to medium | WHAT ARE THEY COUNTING? | Final ding 54.80, pad resolves 55.70 |

## 4. Music and audio (synthesized in `audio.py`; no copyrighted audio)

| Time | Music state | Purpose |
|---|---|---|
| 0.0–9.2 | Playful pizzicato and woodblock, about 112 BPM | Ironic hook and setup |
| 9.2–12.5 | Same theme with a steel-drum "paradise" flourish | Comedy |
| 12.6–15.3 | Minor drone, the pizzicato stops | Plague threat |
| 15.3–21.5 | Theme returns, determined, building | Hiring and counting |
| 21.5–24.0 | Low sting, sparse | Eyes in the dark |
| 24.0–33.2 | Upbeat, bouncy | Bounty and tails pouring in |
| 33.2–35.4 | Thins out to suspense | Set-up for the twist |
| 35.4–37.4 | **Silence** | Stump reveal |
| 37.4–45.2 | Sneaky pizzicato | Cutting tails, breeding, farms |
| 45.2–47.4 | **Silence** | Deadpan "scrapped" |
| 47.4–55.7 | Reflective pad, resolving | Lesson and callback |

- **Ducking:** the bed ducks under the voice throughout and rises briefly in the gaps.
- **Master:** −14 LUFS, true peak ≤ −1.5 dBTP.
- **Clipping note:** the raw voice has 173 clipped samples. The mix lowers the voice level, but the clipping is already baked into the take.

## 5. Scope and render plan for the 4 GB laptop

**New authoring needed:**
- 3 main characters plus recoloured variants.
- The rat crowd, built as instanced cards.
- 3 sets: the stacked street and sewer, the office, and the farm at the street's end.
- Props: scale, coins, poster, tally counter, nest and loop-diagram tokens.

**Shots that cost extra:**
- S08 is the cross-section.
- S16 and S04 have many glowing eyes. They will use instanced points, not separate meshes.
- S23 and S28 have the most rat cards. Each will be capped at about 40.

**Render plan:**
1. Benchmark S23–S24 (33.2–37.45 s, 128 frames) at `balanced` 720×1280.
2. Record seconds per frame and estimate the full 1,672 frames.
3. Render the final in resumable chunks and encode it to 1080×1920.
