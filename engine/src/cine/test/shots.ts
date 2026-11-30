import type { CineShot } from "../CineVideo";

// Feature test reel, not a video for the channel.
export const CINE_TEST: CineShot[] = [
  // Tracking shot with parallax: a customer walks up to the stall
  { start: 0, end: 7, set: { name: "teaStreet" }, out: { kind: "whip", dur: 0.5 },
    cam: [{ at: 0, on: "cust1", z: 1.25, dy: 60 }, { at: 3.8, on: "cust1", z: 1.25, dy: 60 }, { at: 6.2, x: 430, y: 225, z: 1.05 }],
    actors: [
      { who: "murugesan", x: 400, floor: 365, scale: 1.05, act: "stir", lookAt: [[4.4, "cust1"]], moods: [[4.6, "happy"]] },
      { who: "cust1", x: -130, floor: 430, scale: 1.3, moves: [{ at: 0.3, dur: 4.2, x: 170 }], mood: "think", moods: [[4.6, "happy"]], acts: [[4.9, "wave"], [6, undefined]], lookAt: [[4.5, "murugesan"]] },
      { who: "cust2", x: 1000, plane: 0.7, floor: 368, scale: 0.8, moves: [{ at: 1, dur: 5.9, x: -400 }] },
    ] },
  // Close-up with mouth shapes and head turns
  { start: 7, end: 13, set: { name: "teaStreet" }, out: { kind: "dissolve", dur: 0.7 },
    cam: [{ at: 7, on: "murugesan", z: 2, dy: 18, dx: -30 }, { at: 12.8, on: "murugesan", z: 2.5, dy: 12, dx: -8 }],
    actors: [{ who: "murugesan", x: 400, floor: 365, scale: 1.05, speak: [[7, 13]], moods: [[7, "happy"], [10.5, "think"]], lookAt: [[8.7, "cust1"], [11, "cust1"]], acts: [[7, "serve"], [10.2, undefined]] },
      { who: "cust1", x: 40, floor: 430, scale: 1.3 }] },
  // Interior through a real window: sits, writes, stands; baked 3D coin and notes
  { start: 13, end: 20, set: { name: "home", time: "dusk" }, mood: "warm", out: { kind: "wipe", dur: 0.7 },
    cam: [{ at: 13, x: 390, y: 240, z: 1.12 }, { at: 19, x: 470, y: 238, z: 1.42 }],
    props: [{ kind: "bench", x: 210, floor: 425, w: 190 }],
    sprites: [{ model: "notes", x: 685, y: 330, size: 90, at: 15, anim: "pop" }, { model: "coin", x: 685, y: 245, size: 66, at: 16.2, anim: "drop", fromY: -80 }],
    actors: [
      { who: "murugesan", x: 215, floor: 425, scale: 1.2, seated: true, act: "write", acts: [[17.6, undefined]], sit: [[17.7, 0]], moods: [[13, "think"], [16.3, "shock"], [17.8, "happy"]], lookAt: [[16, "cust3"]] },
      { who: "cust3", x: 470, floor: 425, scale: 1.2, moods: [[13, "sad"], [17.8, "happy"]], speak: [[14, 16]], acts: [[16.5, "give"], [18, undefined]], lookAt: [[13, "murugesan"]] },
    ] },
  // Kirana shop with counter in front of the actor, Dutch-angle push, baked gas cylinder
  { start: 20, end: 25, set: { name: "shop" }, out: { kind: "fade", dur: 0.7 },
    cam: [{ at: 20, x: 300, y: 215, z: 1.05, rot: -2 }, { at: 24.8, x: 450, y: 205, z: 1.5, rot: 1.6 }],
    sprites: [{ model: "gas", x: 640, y: 225, size: 130, at: 22.9, anim: "drop" }, { model: "glass", x: 215, y: 255, size: 70, at: 21.5, until: 24, anim: "pop" }],
    actors: [{ who: "helper", x: 260, floor: 395, scale: 1.2, acts: [[20, "wipe"], [22.4, "shrug"]], moods: [[20, "happy"], [22.4, "confused"]], speak: [[22.5, 24.5]] },
      { who: "cust2", x: 430, floor: 395, scale: 1.2, act: "sip", acts: [[23, undefined]], lookAt: [[20, "helper"]], moods: [[23, "laugh"]] }] },
  // Night rain with wet reflections, closing on an emotional close-up
  { start: 25, end: 32, set: { name: "teaStreet", time: "night", rain: true }, mood: "cool",
    out: { kind: "fade", dur: 0.7 },
    cam: [{ at: 25, x: 380, y: 240, z: 1.05 }, { at: 31.5, on: "murugesan", z: 3, dy: 10 }],
    actors: [{ who: "murugesan", x: 400, floor: 365, scale: 1.05, moods: [[25, "think"], [28.4, "sad"], [30.4, "cry"]] },
      { who: "cust3", x: 120, floor: 432, scale: 1.3, moves: [{ at: 25.2, dur: 3.6, x: -420 }], facing: -1 }] },
  // Bank office, with staff working in depth behind glass
  { start: 32, end: 38, set: { name: "office" }, mood: "cool",
    cam: [{ at: 32, x: 330, y: 215, z: 1.15 }, { at: 37.8, x: 500, y: 215, z: 1.15 }],
    actors: [{ who: "cust1", x: 205, floor: 365, scale: 1.1, act: "write", speak: [[33, 36]], lookAt: [[32.5, "cust2"]], moods: [[32, "think"]] },
      { who: "cust2", x: 470, floor: 440, scale: 1.25, moods: [[32, "sad"], [36, "proud"]], acts: [[36, "nod"]], lookAt: [[32.5, "cust1"]] }] },
];
