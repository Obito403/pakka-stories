# Short #1 — "₹15 டீ, முருகேசனுக்கு எவ்வளவு மிஞ்சும்?"  (PROVISIONAL style v0.1)

Format 9:16, 1080×1920, 30 fps. Script: `script_tamil.txt` (12 lines, 104 words ≈ 35–43 s at a conversational Tamil pace; **estimate only**, final length = the supplied voice-over, never retimed).
Figures: ₹15 / ≈₹8 / ₹7 only, all illustrative (see `research/sources.md`).

## Brief
- Premise: a ₹15 cup of tea does not mean ₹15 in the owner's pocket.
- Hook (0–2 s): the question, spoken over a close-up of the pouring/steaming tea, "₹15" big and bold.
- Reveal: ₹15 − ≈₹8 per-cup cost = ₹7 left *before* rent, wages, other costs.
- Takeaway: look at cost per unit, not only the selling price, to see what is left.
- Visual motif: the steaming tea glass; one coin-split infographic.

## Scene-by-scene plan (all in the existing tea-stall set; line numbers refer to `script_tamil.txt`)
Timings are proportional estimates (≈ 40 s); they will be re-cut to the real audio phrase timings (`timing.py`) once the voice-over arrives.

| # | Line(s) | Est. | Visual (reuses prototype assets) | Camera |
|---|---|---|---|---|
| 1 | 1 hook | 0–3 s | Close on steaming glass, big "₹15" card pops (back-ease) beside it; Murugesan grins behind counter | Tight push-in, shallow DOF |
| 2 | 2 | 3–7 s | Wide establish of stall; Murugesan (`teaOwner`) waves/hip pose | Wide → slow dolly (existing `CAMS.tea` key 1–2) |
| 3 | 3 | 7–11 s | Customer (`shopCustomer`) arrives, asks; note handed over | Medium, existing tea keys |
| 4 | 4 | 11–15 s | Murugesan pours tea (existing `teaState`: jug, stream, glass fill), takes note | Push-in on counter |
| 5 | 5 | 15–18 s | Note on counter; cash "₹15" lands in the drawer jar; Murugesan pats pocket, shakes head (money won't stay) | Medium |
| 6 | 6 | 18–25 s | **Infographic beat:** 15-unit coin stack; ingredient icons (milk can, tea tin, sugar, gas cylinder, cup — existing props) fly out; "−₹8" card; tag "மாதிரி கணக்கு" | Slow orbit-in, one number at a time |
| 7 | 7 | 25–28 s | Remaining coins settle into a small stack; big "₹7" card pops | Hero close-up on coins + Murugesan face |
| 8 | 8–10 | 28–36 s | Rent/helper/other-costs icons (generic: shop door, person, bulb) nibble at the ₹7 stack, each with a short Tamil keyword (வாடகை, சம்பளம், மற்ற செலவு); the ₹7 is never labelled profit; "மாதிரி கணக்கு" stays visible | Medium, gentle push |
| 9 | 11–12 | 36–42 s | Murugesan with ledger/notebook, thumbs-up, steam rises; Tamil end keyword (e.g. "ஒரு கப்புக்கு செலவு = ?") | Pull to wide, final hold |

Tamil on-screen text: canvas-drawn with the installed Noto Sans Tamil, kept to a few big words and numbers; every Tamil string to be proofread before render (SKILL rule: never ship fake/misspelled Tamil).

## What must be built (new work, kept minimal)
1. New project `web/` copied from the prototype (tea set only; market and shop sets removed from the Short's build).
2. A `story.js` timeline driven by `phrases.json` from the voice-over; reuse `teaState`, cameras and actors.
3. One small, reusable "infographic card" helper (canvas-drawn big number / label / coin-stack cards) — the only genuinely new component.
4. Audio: `audio.py` music + SFX (tea pour, coin clink, soft pop) mixed under the voice-over.

## Critical-defect check on the baseline (only what affects this Short)
- Tea scene framing was fixed in the prototype (both characters visible); no further camera work planned beyond the cues above.
- Must verify at 1080×1920 on a preview still before the full render (prototype was half-res).

## Render workload (estimate — extrapolated from measurements on this laptop, 3.6 GB RAM, 4 cores, CPU/SwiftShader)
Measured: 1.84 s/frame at 540×960 (270-frame prototype render, all scenes); 5.4 s/frame at 1080×1920 (kit demo scene, 2 frames). Tea-set frames at 540×960 measured 2.2–3.0 s in test batches.
| Item | Frames | Estimated time |
|---|---|---|
| Length 35 s / 43 s | 1050 / 1290 | — |
| Preview 540×960 at every 2nd frame (15 fps) | ~525 / ~645 | ≈ 20–30 min |
| Final 1080×1920, 30 fps, all frames | 1050 / 1290 | ≈ 95–120 min (extrapolated; real speed unknown until a full-res test) |
Plan: one preview render, fix only critical defects by re-rendering affected frame ranges (`RESUME=1`), then one final render in batches with nothing else running. Claude token / weekly-usage impact cannot be measured from here, so no figure is given.
