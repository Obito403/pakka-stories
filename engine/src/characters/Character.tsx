import React from "react";

// Style 1 character: big round head, big eyes, flat colours with soft shading.
// Coordinates: 160 x 290 box, feet at y≈273, head centre (80,66).
export type CharacterSpec = {
  skin: string; skinS: string;
  top: "tshirt" | "shirt" | "blouse" | "banian"; tc: string; long?: boolean; pocket?: boolean; pallu?: boolean;
  bottom: "pants" | "veshti" | "saree" | "pavadai"; bc?: string; bd?: string; shoe?: string;
  hair: "short" | "side" | "bun" | "braids" | "bald" | "greyShort";
  mous?: string; bindi?: boolean; glasses?: boolean; vibhuti?: boolean; earring?: boolean;
  chain?: boolean; idtag?: boolean; bag?: "laptop" | "school"; stick?: boolean; towel?: boolean; browC?: string;
  hairC?: string;  // optional hair colour (grey for elders); absent = the original black
  steth?: boolean; // optional stethoscope round the neck (doctors)
};

export type Pose = {
  blink?: number;      // 0 open .. 1 closed
  talk?: number;       // 0 closed .. 1 open
  walk?: number;       // walk phase in radians; undefined = standing
  look?: number;       // -2..2 pupil shift
  wave?: number;       // 0..1 raise right arm
  facing?: 1 | -1;
  mood?: Mood;
  act?: Act;               // body action / gesture
  f?: number;              // current frame, drives gesture loops
  phone?: "look" | "call"; // hold a phone in the front hand
  cash?: boolean;          // hold cash notes in the front hand
  cup?: boolean;           // hold a glass of tea in the front hand
  // Cinematic engine only (src/cine). All optional: when absent the character draws exactly as before.
  natural?: boolean;       // jointed legs, grounded walk, cloth sway
  sit?: number;            // 0 standing .. 1 seated
  turn?: number;           // -1..1 head turn
  gazeY?: number;          // pupil shift up/down
  eyeWide?: number;        // extra eye radius
  lean?: number;           // upper-body lean, degrees
  headTilt?: number;       // degrees
  headDy?: number;         // head bob
  shape?: number;          // mouth shape while talking: 1 wide, 2 round, 3 open
  blend?: { from?: Act; k: number }; // ease the arms from a previous action (k 0..1)
  stride?: number;         // walk amplitude; 1 = normal walk, about 1.7 = running
  floorSit?: number;       // 0 standing .. 1 cross-legged on the floor
  pedal?: number;          // riding a bicycle: crank phase in radians (draws the bicycle; legs follow the pedals)
};

export type Mood = "happy" | "sad" | "shock" | "think" | "angry" | "laugh" | "cry" | "confused" | "proud";
export type Act = "point" | "wave" | "cheer" | "shrug" | "facepalm" | "handsOnHead" | "chin" | "count" | "pour" | "stop" | "jump" | "shake" | "nod" | "clap" | "serve" | "sip" | "stir" | "wipe" | "write" | "give" | "talkHand" | "aathu" | "carry" | "kettle" | "flask" | "sweep" | "lift" | "inspect" | "fry" | "namaste" | "stretch" | "handshake" | "pat" | "take" | "calc" | "slump" | "grind" | "pack" | "kolam" | "cover" | "showBook" | "givePacket" | "givePaper"
  | "wallPush" | "curl" | "band" | "grip" | "kneePush" | "balance" | "type" | "tumbler" | "slip" | "rail" | "ride" | "liftBag";

const D = "#1a1a1a";
type P2 = [number, number];
// Bent-arm targets [elbow, hand] for each action (character-local coords, shoulders at (61,112) back and (99,112) front)
const ARMS = (act: Act | undefined, f: number): { back?: [P2, P2]; front?: [P2, P2] } => {
  const s = Math.sin(f * 0.5);
  switch (act) {
    case "point": return { front: [[124, 116], [150, 108]] };
    case "wave": return { front: [[116, 96], [124 + s * 7, 64]] };
    case "cheer": return { back: [[46, 86], [40, 58 + s * 3]], front: [[114, 86], [120, 58 - s * 3]] };
    case "shrug": return { back: [[44, 140], [32, 116]], front: [[116, 140], [128, 116]] };
    case "facepalm": return { front: [[112, 128], [88, 72]] };
    case "handsOnHead": return { back: [[38, 84], [62, 44]], front: [[122, 84], [98, 44]] };
    case "chin": return { front: [[108, 146], [88, 94]] };
    case "count": return { back: [[64, 146], [84 + s * 3, 130]], front: [[108, 150], [94, 126]] };
    case "pour": return { front: [[122, 128], [140, 112]] };
    case "stop": return { front: [[124, 110], [148, 96]] };
    case "clap": { const o = Math.abs(Math.sin(f * 0.6)) * 6; return { back: [[60, 140], [78 - o, 120]], front: [[100, 140], [82 + o, 120]] }; }
    case "serve": case "give": case "givePacket": case "givePaper": return { front: [[122, 132], [148, 120]] };
    case "sip": return { front: [[116, 138], [92, 94]] };
    case "stir": return { front: [[114, 142], [126 + s * 7, 134 + Math.cos(f * 0.5) * 3]] };
    case "wipe": return { front: [[120, 146], [134 + s * 16, 156]] };
    case "write": return { back: [[58, 150], [76, 156]], front: [[110, 158], [92 + s * 4, 150]] };
    case "talkHand": return { front: [[120, 140], [136, 124 + s * 5]] };
    case "aathu": { const u = Math.sin(f * 0.2); return { back: [[92, 168], [122, 190 + u * 6]], front: [[124, 96], [134, 54 - u * 12]] }; }
    case "carry": return { back: [[70, 150], [120, 144]], front: [[112, 152], [140, 144]] };
    case "kettle": case "flask": return { front: [[106, 142], [112, 170]] };
    case "sweep": return { back: [[76, 146], [112, 150]], front: [[112, 156], [126 + s * 8, 172]] };
    case "lift": return { back: [[70, 160], [98, 208]], front: [[110, 160], [128, 208]] };
    case "inspect": return { front: [[122, 140], [146, 130]] };
    case "fry": return { front: [[116, 138], [134 + s * 6, 128]] };
    case "namaste": return { back: [[64, 132], [78, 118]], front: [[96, 132], [82, 118]] };
    case "stretch": return { back: [[50, 76], [58, 30]], front: [[110, 76], [102, 30]] };
    case "handshake": return { front: [[122, 134], [148, 128 + s * 3]] };
    case "pat": return { front: [[120, 106], [148, 104]] };
    case "take": return { front: [[120, 134], [146, 124]] };
    case "calc": return { back: [[60, 146], [84, 132]], front: [[112, 146], [96, 122]] };
    case "grind": return { back: [[70, 150], [100, 172]], front: [[118, 150], [136 + s * 4, 178]] };
    case "pack": return { back: [[66, 150], [90, 140]], front: [[110, 150], [102, 138]] };
    case "kolam": return { front: [[118, 160], [134 + s * 10, 206]] };
    case "cover": return { back: [[72, 156], [110, 186]], front: [[112, 156], [140, 186]] };
    case "showBook": return { front: [[124, 124], [146, 110]] };
    // Health and exercise actions (opt-in, from the health video)
    case "wallPush": { const u = (s + 1) / 2; return { back: [[86 - u * 8, 118 + u * 6], [116 - u * 4, 108]], front: [[124 - u * 8, 118 + u * 6], [150 - u * 4, 108]] }; }
    case "curl": { const u = (s + 1) / 2; return { front: [[106, 152], [124 - u * 8, 170 - u * 48]] }; }
    case "band": { const u = (s + 1) / 2; return { back: [[50, 128], [40 - u * 10, 124]], front: [[110, 128], [122 + u * 10, 124]] }; }
    case "grip": return { front: [[116, 142], [138, 128]] };
    case "kneePush": return { back: [[64, 158], [72, 196]], front: [[102, 158], [110, 196]] };
    case "balance": return { back: [[38, 120], [16, 122 + s * 3]], front: [[122, 120], [144, 122 - s * 3]] };
    case "type": return { back: [[70, 150], [100, 160 + s * 2]], front: [[114, 150], [130, 160 - s * 2]] };
    case "tumbler": return { front: [[120, 136], [140, 126]] };
    case "slip": return { back: [[42, 96], [28, 70 + s * 6]], front: [[120, 96], [136, 72 - s * 6]] };
    case "rail": return { front: [[122, 120], [148, 112]] };
    case "liftBag": return { back: [[70, 160], [98, 208]], front: [[110, 160], [128, 208]] };
    case "ride": return { back: [[90, 142], [136, 150]], front: [[120, 140], [142, 148]] };
    default: return {};
  }
};

// Arm positions at rest, so actions can ease in and out
const REST: { back: [P2, P2]; front: [P2, P2] } = { back: [[58, 140], [55, 171]], front: [[102, 140], [105, 171]] };
const lerpArm = (a: [P2, P2], b: [P2, P2], k: number): [P2, P2] =>
  [[a[0][0] + (b[0][0] - a[0][0]) * k, a[0][1] + (b[0][1] - a[0][1]) * k], [a[1][0] + (b[1][0] - a[1][0]) * k, a[1][1] + (b[1][1] - a[1][1]) * k]];

// ink: outline width in character units (cinematic engine only). It draws a dark silhouette pass behind the character.
export const Character: React.FC<{ c: CharacterSpec; p?: Pose; x?: number; y?: number; scale?: number; ink?: number; sil?: number }> = ({ c, p = {}, x = 0, y = 0, scale = 1, ink, sil = 0 }) => {
  if (ink) return <g><g className="ink-sil" style={{ ["--ink" as string]: `${ink * 2}px` }}><Character c={c} p={p} x={x} y={y} scale={scale} sil={ink} /></g><Character c={c} p={p} x={x} y={y} scale={scale} /></g>;
  const k = c.skin, ks = c.skinS;
  const walking = p.walk !== undefined;
  const sw = walking ? Math.sin(p.walk!) : 0;
  const natural = !!p.natural;
  const st = p.stride ?? 1;
  // floorSit (cinematic, opt-in): 0 standing .. 1 sitting cross-legged on the floor; halfway it passes the chair-height pose
  const fsv = p.floorSit ?? 0;
  const sit = fsv > 0 ? Math.max(p.sit ?? 0, Math.min(1, fsv * 2)) : p.sit ?? 0, seatDy = sit * 44 + (fsv > 0.5 ? (fsv - 0.5) * 2 * 50 : 0);
  // Jointed leg: thigh swings, knee flexes on the swing phase
  const joint = (hx: number, ph: number) => {
    if (p.pedal !== undefined) { // two-bone IK from the hip to a pedal on the crank circle
      const hy = 172 + seatDy, a = p.pedal + (hx < 80 ? Math.PI : 0), ax = 92 + Math.cos(a) * 14, ay = 240 + Math.sin(a) * 14;
      const L1 = 44, L2 = 42, dx = ax - hx, dy = ay - hy, d = Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy));
      const base = Math.atan2(dy, dx), k = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
      return { hx, hy, kx: hx + Math.cos(base - k) * L1, ky: hy + Math.sin(base - k) * L1, ax, ay };
    }
    const th = (walking ? 20 * Math.cos(ph) * st : 0) * Math.PI / 180;
    const fl = (walking ? 38 * Math.max(0, -Math.sin(ph)) * st : 0) * Math.PI / 180;
    const hy = 172 + seatDy, L1 = 49 - 33 * sit, L2 = 49 - 11 * sit, splay = (hx < 80 ? -5 : 5) * sit;
    const kx = hx + splay + Math.sin(th) * L1, ky = hy + Math.cos(th) * L1;
    return { hx, hy, kx, ky, ax: kx + Math.sin(th - fl) * L2, ay: ky + Math.cos(th - fl) * L2 };
  };
  const legB = natural ? joint(72, p.walk ?? 0) : undefined, legF = natural ? joint(88, (p.walk ?? 0) + Math.PI) : undefined;
  const bob = natural ? (p.pedal !== undefined ? 0 : 270 - Math.max(legB!.ay, legF!.ay)) : walking ? -Math.abs(Math.cos(p.walk!)) * 3 : 0;
  const legA = sw * 22, armA = natural ? (walking ? Math.cos(p.walk!) * 22 * st : 0) : sw * 25;
  const f = p.f ?? 0, act = p.act, mood = p.mood;
  const jump = act === "jump" ? -Math.abs(Math.sin(f * 0.22)) * 22 : mood === "laugh" ? -Math.abs(Math.sin(f * 0.6)) * 2.5 : 0;
  const headT = act === "shake" ? `rotate(${Math.sin(f * 0.55) * 9} 80 95)`
    : act === "nod" ? `translate(0 ${Math.max(0, Math.sin(f * 0.45)) * 4})`
    : mood === "proud" ? "rotate(-5 80 95)" : mood === "confused" ? "rotate(6 80 95)" : "";
  const headFull = [headT, p.headTilt ? `rotate(${p.headTilt} 80 95)` : "", p.headDy ? `translate(0 ${p.headDy})` : ""].filter(Boolean).join(" ");
  const upperT = natural && (seatDy || p.lean) ? `translate(0 ${seatDy}) rotate(${p.lean ?? 0} 80 175)` : undefined;
  const turn = p.turn ?? 0;
  const faceT = turn ? `translate(${turn * 7} 0)` : undefined;
  let arms = ARMS(act, f);
  if (p.blend && p.blend.k < 1) {
    const from = ARMS(p.blend.from, f), k = p.blend.k;
    arms = { back: lerpArm(from.back ?? REST.back, arms.back ?? REST.back, k), front: lerpArm(from.front ?? REST.front, arms.front ?? REST.front, k) };
  }
  const showProp = !p.blend || p.blend.k > 0.6;
  const eyesClosed = mood === "laugh" || mood === "proud";
  const blinkY = 1 - (p.blink ?? 0) * 0.9;
  const look = p.look ?? 0;
  const talk = p.talk ?? 0;
  const wave = p.wave ?? 0;
  const sleeve = c.top === "shirt" ? c.tc : k;
  const armW = (c.top === "shirt" ? 12 : c.top === "tshirt" ? 9 : 8) + sil * 2;

  const arm = (side: -1 | 1) => {
    const sx = side < 0 ? 61 : 99;
    const rot = side < 0 ? armA : -armA - wave * 150;
    return (
      <g transform={`rotate(${rot} ${sx} 112)`}>
        <path d={`M${sx} 112 L${sx + side * 6} 168`} stroke={sleeve} strokeWidth={armW} strokeLinecap="round" />
        {c.top === "tshirt" && <path d={`M${sx} 108 L${sx + side * 3} 128`} stroke={c.tc} strokeWidth={13 + sil * 2} strokeLinecap="round" />}
        <circle cx={sx + side * 6} cy={171} r={5} fill={k} />
      </g>
    );
  };

  const bent = (side: -1 | 1, [e, h]: [P2, P2], extra?: React.ReactNode) => {
    const sx = side < 0 ? 61 : 99;
    return (
      <g>
        <path d={`M${sx} 112 L${e[0]} ${e[1]} L${h[0]} ${h[1]}`} stroke={sleeve} strokeWidth={armW} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {c.top === "tshirt" && <path d={`M${sx} 110 L${sx + (e[0] - sx) * 0.45} ${112 + (e[1] - 112) * 0.45}`} stroke={c.tc} strokeWidth={13 + sil * 2} strokeLinecap="round" />}
        {extra}
        <circle cx={h[0]} cy={h[1]} r={act === "stop" && side > 0 ? 7 : 5} fill={k} />
      </g>
    );
  };

  const leg = (lx: number, a: number, fill: string, shoe: string) => (
    <g transform={`rotate(${a} ${lx + 7} 175)`}>
      <rect x={lx} y={172} width={14} height={98} rx={5} fill={fill} />
      <ellipse cx={lx + 5} cy={273} rx={10} ry={5} fill={shoe} />
    </g>
  );
  const foot = (fx: number, a: number, fill: string) => (
    <g transform={`rotate(${a} ${fx} 200)`}><ellipse cx={fx} cy={273} rx={8} ry={4} fill={fill} /></g>
  );

  const mouthY = c.mous ? 90 : 88;

  // Lower body for the cinematic engine: jointed trousers, draped cloth that sways, seated pose
  // Cross-legged on the floor (front view): knees out to the sides, shins crossing in front, cloth draped over the lap
  const crossedLegs = () => {
    const rise = (1 - fsv) * 2 * 30; // as the sitter starts to get up the knees lift
    const cloth = c.bottom === "pants" ? c.bc! : c.bottom === "veshti" ? "#F4F1E8" : c.bc!;
    const shade = "#000";
    const foot = (x: number, y: number) => <ellipse cx={x} cy={y} rx={9} ry={5.5} fill={c.bottom === "pants" ? c.shoe ?? k : k} />;
    return <g>
      <ellipse className="noink" cx={80} cy={274} rx={70} ry={6} fill="#000" opacity={0.25} />
      <path d={`M60 ${250 - rise} L16 ${258 - rise} M100 ${250 - rise} L144 ${258 - rise}`} stroke={cloth} strokeWidth={22 + sil * 2} strokeLinecap="round" />
      <path d={`M18 ${260 - rise} L104 270 M142 ${260 - rise} L56 270`} stroke={cloth} strokeWidth={18 + sil * 2} strokeLinecap="round" />
      <path d={`M18 ${260 - rise} L104 270`} stroke={shade} strokeOpacity={0.12} strokeWidth={18} strokeLinecap="round" />
      {(c.bottom === "veshti" || c.bottom === "saree" || c.bottom === "pavadai") && <path d={`M10 ${256 - rise} Q80 ${236 - rise} 150 ${256 - rise} L146 270 Q80 280 14 270Z`} fill={cloth} />}
      {c.bottom === "veshti" && <path d={`M14 268 Q80 278 146 268`} stroke="#D9A21B" strokeWidth={4} fill="none" />}
      {c.bottom === "saree" && <path d={`M14 268 Q80 278 146 268`} stroke={c.bd} strokeWidth={5} fill="none" />}
      {(c.bottom === "veshti" || c.bottom === "saree") && <path d={`M40 ${252 - rise} Q60 262 56 270 M120 ${252 - rise} Q100 262 104 270 M80 ${246 - rise} V272`} stroke={shade} strokeOpacity={0.13} strokeWidth={2.5} fill="none" />}
      {foot(46, 271)}{foot(114, 271)}
    </g>;
  };
  const lowerNatural = () => {
    if (fsv > 0.5) return null; // drawn by crossedLegs() in front of the torso
    const b = legB!, g = legF!;
    const hs = walking ? Math.cos(p.walk!) * 5 : 0;
    const skirt = (top: number, x0: number, x1: number, bot: number, b0: number, b1: number, fill: string) => {
      const y = top + seatDy, q = 14 * sit, m = y + 30 * sit + (bot - y) * (1 - sit) * 0.4;
      return <path d={`M${x0} ${y} H${x1} Q${x1 + q} ${y + 12 + 8 * sit} ${x1 + 6 * sit + (b1 - x1) * (1 - sit) * 0.4} ${m} L${b1 + hs} ${bot} H${b0 + hs} L${x0 - 6 * sit + (b0 - x0) * (1 - sit) * 0.4} ${m} Q${x0 - q} ${y + 12 + 8 * sit} ${x0} ${y}Z`} fill={fill} />;
    };
    const feet = (fill: string, rx = 8) => <g><ellipse cx={b.ax + 2} cy={b.ay + 3} rx={rx} ry={4} fill={fill} /><ellipse cx={g.ax + 2} cy={g.ay + 3} rx={rx} ry={4} fill={fill} /></g>;
    if (c.bottom === "pants") {
      const legPath = (j: typeof b) => `M${j.hx} ${j.hy} L${j.kx} ${j.ky} L${j.ax} ${j.ay}`;
      return <g>
        <path d={legPath(b)} stroke={c.bc} strokeWidth={14 + sil * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={legPath(b)} stroke="#000" strokeOpacity={0.12} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx={b.ax + 4} cy={b.ay + 3} rx={10} ry={5} fill={c.shoe} />
        <path d={legPath(g)} stroke={c.bc} strokeWidth={14 + sil * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx={g.ax + 4} cy={g.ay + 3} rx={10} ry={5} fill={c.shoe} />
        <rect x={65} y={168 + seatDy} width={30} height={14} rx={4} fill={c.bc} />
        {sit > 0.5 && <g fill="#fff" opacity={0.1}><ellipse cx={b.kx} cy={b.ky} rx={8} ry={6} /><ellipse cx={g.kx} cy={g.ky} rx={8} ry={6} /></g>}
      </g>;
    }
    if (c.bottom === "veshti") return <g>
      {feet("#6b3d1f")}
      {skirt(170, 62, 98, 262, 59, 101, "#F4F1E8")}
      <path d={`M80 ${175 + seatDy} L${84 + hs} 262`} stroke="#d6d0c0" strokeWidth={2} />
      <path d={`M${60 + hs} 254 H${100 + hs}`} stroke="#D9A21B" strokeWidth={4} />
      <path d={`M90 ${172 + seatDy} L${101 + hs} 262 H${92 + hs}Z`} fill="#000" opacity={0.08} />
    </g>;
    if (c.bottom === "saree") return <g>
      {feet(k)}
      {skirt(166, 63, 97, 270, 55, 105, c.bc!)}
      <path d={`M${56 + hs} 258 H${104 + hs} L${105 + hs} 270 H${55 + hs}Z`} fill={c.bd} />
      <path d={`M${57 + hs} 252 H${103 + hs}`} stroke="#F2C14E" strokeWidth={2} />
      <g stroke="#000" strokeOpacity={0.15} strokeWidth={2}><path d={`M74 ${200 + seatDy * 0.8} L${72 + hs} 266 M80 ${200 + seatDy * 0.8} L${80 + hs} 266 M86 ${200 + seatDy * 0.8} L${88 + hs} 266`} /></g>
    </g>;
    return <g>
      {feet("#B3122E")}
      {skirt(166, 64, 96, 256, 52, 108, c.bc!)}
      <path d={`M${53 + hs} 246 H${107 + hs} L${108 + hs} 256 H${52 + hs}Z`} fill={c.bd} />
      <path d={`M${54 + hs} 241 H${106 + hs}`} stroke="#F2C14E" strokeWidth={2.5} strokeDasharray="3 3" />
    </g>;
  };

  // Objects held during the cinematic actions
  const glassAt = (gx: number, gy: number, fill = 1) => <g transform={`translate(${gx} ${gy})`}><path d="M0 0 H16 L14 24 H2Z" fill="#fff" fillOpacity={0.55} stroke="#9aa" strokeWidth={1} /><path d={`M1 ${8 + (1 - fill) * 12} H15 L13.6 23 H2.4Z`} fill="#B87333" /></g>;
  const actionProp = (): React.ReactNode => {
    if (!showProp || !arms.front) return undefined;
    const h = arms.front[1];
    if (act === "serve") return glassAt(h[0] - 4, h[1] - 28);
    if (act === "sip") return <g transform={`rotate(-18 ${h[0]} ${h[1]})`}>{glassAt(h[0] - 8, h[1] - 18, 0.7)}</g>;
    if (act === "give") return <g transform={`rotate(-12 ${h[0]} ${h[1]})`}><rect x={h[0] - 4} y={h[1] - 14} width={30} height={15} fill="#8FCB8F" stroke="#3E7D3A" /><rect x={h[0]} y={h[1] - 10} width={30} height={15} fill="#A6D8A6" stroke="#3E7D3A" /></g>;
    if (act === "stir") return <path d={`M${h[0]} ${h[1]} L${h[0] + 12} ${h[1] + 32}`} stroke="#B9B9B9" strokeWidth={3} strokeLinecap="round" />;
    if (act === "wipe") return <rect x={h[0] - 14} y={h[1] + 2} width={28} height={9} rx={3} fill="#E9E4D4" stroke="#b7ae97" />;
    if (act === "aathu") { const b = arms.back!; return <g>
      <path d={`M${h[0]} ${h[1] + 8} Q${h[0] + 6} ${(h[1] + b[1][1]) / 2} ${b[1][0] + 2} ${b[1][1] - 16}`} stroke="#B87333" strokeWidth={3.4} fill="none" strokeLinecap="round" />
      {glassAt(h[0] - 8, h[1] - 20, 0.5)}{glassAt(b[1][0] - 7, b[1][1] - 18, 0.8)}</g>; }
    if (act === "carry") return <g><rect x={108} y={108} width={46} height={36} rx={3} fill="#2A6FB0" stroke="#17477A" strokeWidth={2} /><path d="M108 120 H154 M120 108 V144 M142 108 V144" stroke="#17477A" strokeWidth={1.6} />{[116, 131, 146].map((c) => <circle key={c} cx={c} cy={104} r={6} fill="#F4F1E8" stroke="#bbb" />)}</g>;
    if (act === "kettle") return <g transform={`translate(${h[0] - 18} ${h[1] + 2})`}><path d="M2 38 Q-2 10 18 8 Q38 10 34 38Z" fill="#C9A227" stroke="#7a5c1f" strokeWidth={1.5} /><path d="M34 24 L46 12" stroke="#C9A227" strokeWidth={5} strokeLinecap="round" /><path d="M8 8 Q18 -8 28 8" stroke="#7a5c1f" strokeWidth={2.5} fill="none" /></g>;
    if (act === "flask") return <g transform={`translate(${h[0] - 11} ${h[1] + 2})`}><rect y={6} width={22} height={40} rx={4} fill="#C1121F" stroke="#7A1F12" strokeWidth={1.5} /><rect x={3} y={-2} width={16} height={9} rx={2} fill="#E8E2D2" /><rect y={22} width={22} height={5} fill="#F2C14E" /></g>;
    if (act === "sweep") return <g><path d={`M118 132 L${h[0] + 14} 262`} stroke="#B98A4E" strokeWidth={3.5} strokeLinecap="round" /><path d={`M${h[0] + 6} 256 L${h[0] - 2} 276 H${h[0] + 34} L${h[0] + 22} 256Z`} fill="#D9B872" stroke="#9a7a3a" /></g>;
    if (act === "fry") return <g><path d={`M${h[0]} ${h[1]} L${h[0] + 18} ${h[1] + 38}`} stroke="#8d8d8d" strokeWidth={3.5} strokeLinecap="round" /><ellipse cx={h[0] + 20} cy={h[1] + 42} rx={9} ry={4} fill="#8d8d8d" /></g>;
    if (act === "calc") { const b = arms.back!; return <g><rect x={b[1][0] - 10} y={b[1][1] - 26} width={24} height={34} rx={3} fill="#2c2c2c" /><rect x={b[1][0] - 7} y={b[1][1] - 23} width={18} height={8} fill="#9BE1A0" />{[0, 1, 2].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={b[1][0] - 7 + i * 6.5} y={b[1][1] - 12 + j * 7} width={4.5} height={4.5} fill="#ccc" />))}</g>; }
    if (act === "givePacket") return <g transform={`translate(${h[0] - 2} ${h[1] - 30})`}><path d="M0 0 H22 L24 30 H-2Z" fill="#F7F7F2" stroke="#b9b9b0" strokeWidth={1.5} /><rect width={22} height={6} fill="#1E9E6A" /></g>;
    if (act === "givePaper") return <g transform={`rotate(-8 ${h[0]} ${h[1]})`}><rect x={h[0] - 4} y={h[1] - 34} width={30} height={38} fill="#FFFDF5" stroke="#8a7a55" strokeWidth={1.4} /><path d={`M${h[0] + 1} ${h[1] - 24} H${h[0] + 21} M${h[0] + 1} ${h[1] - 16} H${h[0] + 19} M${h[0] + 1} ${h[1] - 8} H${h[0] + 15}`} stroke="#9aa" strokeWidth={1.4} /><circle cx={h[0] + 18} cy={h[1] - 4} r={5} fill="none" stroke="#C1121F" strokeWidth={1.5} /></g>;
    if (act === "liftBag") { const b = arms.back![1]; return <g><path d={`M${b[0] - 10} ${b[1] - 6} Q${(b[0] + h[0]) / 2} ${b[1] - 16} ${h[0] + 10} ${h[1] - 6} L${h[0] + 14} ${h[1] + 34} Q${(b[0] + h[0]) / 2} ${h[1] + 42} ${b[0] - 14} ${b[1] + 34}Z`} fill="#E9DFC4" stroke="#b5a57d" strokeWidth={1.5} /><path d={`M${b[0] + 2} ${b[1] + 12} H${h[0] - 2}`} stroke="#2E8B57" strokeWidth={4} /><path d={`M${b[0] + 6} ${b[1] + 22} H${h[0] - 6}`} stroke="#C1121F" strokeWidth={2} /></g>; }
    if (act === "curl") return <g transform={`translate(${h[0]} ${h[1]})`}><rect x={-10} y={-3} width={20} height={6} rx={2} fill="#5d6670" /><rect x={-15} y={-9} width={7} height={18} rx={2} fill="#2f3640" /><rect x={8} y={-9} width={7} height={18} rx={2} fill="#2f3640" /></g>;
    if (act === "band") { const b = arms.back![1]; return <path d={`M${b[0]} ${b[1]} Q${(b[0] + h[0]) / 2} ${h[1] + 6} ${h[0]} ${h[1]}`} stroke="#E63946" strokeWidth={4} fill="none" strokeLinecap="round" />; }
    if (act === "grip") { const q = (Math.sin(f * 0.5) + 1) / 2; return <g transform={`translate(${h[0]} ${h[1]})`}><path d={`M-2 -4 L${10 + q * 2} ${-22 + q * 6} M-2 -4 L${14 - q * 2} ${10 - q * 6}`} stroke="#333" strokeWidth={5} strokeLinecap="round" fill="none" /><circle cx={-3} cy={-4} r={3.5} fill="#999" /></g>; }
    if (act === "tumbler") return <g transform={`translate(${h[0] - 9} ${h[1] - 26})`}><path d="M0 0 H18 L16 26 H2Z" fill="#C9D0D6" stroke="#8a949a" strokeWidth={1.2} /><path d="M1 3 H17" stroke="#EAF4FB" strokeWidth={2} /><path d="M4 6 L5 22" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} /></g>;
    if (act === "pack") return <g><path d="M84 112 H108 L110 146 H82Z" fill="#F7F7F2" stroke="#b9b9b0" strokeWidth={1.5} /><rect x={83} y={108} width={26} height={6} fill="#1E9E6A" /><path d="M86 126 H106 V140 H86Z" fill="#EFE7D6" /></g>;
    if (act === "kolam") return <g fill="#fff">{[0, 1, 2, 3].map((i) => <circle key={i} cx={h[0] + 6 + i * 5} cy={h[1] + 8 + ((f + i * 3) % 10)} r={1.6} opacity={0.9} />)}</g>;
    if (act === "cover") return <path d={`M104 182 Q124 ${190 + Math.sin(f * 0.3) * 3} 146 182 L150 208 Q124 214 100 208Z`} fill="#E9C46A" stroke="#b58f2f" strokeWidth={1.2} />;
    if (act === "showBook") return <g transform={`rotate(-14 ${h[0]} ${h[1]})`}><rect x={h[0] - 6} y={h[1] - 30} width={22} height={30} fill="#C1121F" /><rect x={h[0] + 16} y={h[1] - 30} width={22} height={30} fill="#F7F1DF" stroke="#8a7a55" /><path d={`M${h[0] + 20} ${h[1] - 22} H${h[0] + 34} M${h[0] + 20} ${h[1] - 15} H${h[0] + 32}`} stroke="#1E4B8A" strokeWidth={1.4} /></g>;
    if (act === "write") return <g><path d="M66 150 H106 L110 172 H62Z" fill="#F7F1DF" stroke="#8a7a55" strokeWidth={1.5} /><path d="M70 157 H102 M69 163 H104" stroke="#9aa" strokeWidth={1} /><path d={`M${h[0]} ${h[1]} L${h[0] + 9} ${h[1] - 16}`} stroke="#1E5AA8" strokeWidth={2.5} strokeLinecap="round" /></g>;
    return undefined;
  };

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * (p.facing ?? 1)} ${scale})${(p.facing ?? 1) < 0 ? " translate(-160 0)" : ""}`}>
      <ellipse className="noink" cx={80} cy={276} rx={34} ry={6} fill="#000" opacity={0.35} />
      {p.pedal !== undefined && (() => { const r = p.pedal * 2.2, wheel = (cx: number) => <g><circle cx={cx} cy={240} r={32} fill="none" stroke="#222" strokeWidth={4.5} /><circle cx={cx} cy={240} r={28} fill="none" stroke="#777" strokeWidth={1} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${cx} 240 L${cx + Math.cos(r + i * 1.047) * 28} ${240 + Math.sin(r + i * 1.047) * 28}`} stroke="#999" strokeWidth={1} />)}<circle cx={cx} cy={240} r={3} fill="#555" /></g>;
        return <g><ellipse className="noink" cx={92} cy={274} rx={86} ry={6} fill="#000" opacity={0.3} />{wheel(26)}{wheel(158)}
          <path d="M26 240 L92 240 L74 186 Z M92 240 L146 172 L158 240 M74 186 L146 172 M146 172 L144 150" stroke="#1E5AA8" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" fill="none" />
          <path d="M134 148 Q144 144 154 150" stroke="#222" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M62 184 H86" stroke="#222" strokeWidth={6} strokeLinecap="round" />
          <path d="M140 156 h22 v10 h-22z" fill="#8a6b3f" opacity={0.9} /><circle cx={92} cy={240} r={7} fill="#444" />
          <path d={`M${92 + Math.cos(p.pedal) * 14} ${240 + Math.sin(p.pedal) * 14} L${92 - Math.cos(p.pedal) * 14} ${240 - Math.sin(p.pedal) * 14}`} stroke="#333" strokeWidth={3} /></g>; })()}
      <g transform={`translate(0 ${bob + jump})`}>
        <g transform={upperT}>
        {c.hair === "bun" && <g><circle cx={80} cy={38} r={13} fill={c.hairC ?? D} /><g fill="#fff"><circle cx={70} cy={32} r={3} /><circle cx={76} cy={27} r={3} /><circle cx={84} cy={27} r={3} /><circle cx={90} cy={32} r={3} /></g></g>}

        {/* arm behind */}
        {arms.back ? bent(-1, arms.back) : arm(-1)}
        </g>

        {/* lower body */}
        {natural && lowerNatural()}
        {!natural && c.bottom === "pants" && <g>{leg(81, -legA, c.bc!, c.shoe!)}{leg(65, legA, c.bc!, c.shoe!)}<rect x={65} y={168} width={30} height={14} rx={4} fill={c.bc} /></g>}
        {!natural && c.bottom === "veshti" && <g>
          {foot(72, legA * 0.4, "#6b3d1f")}{foot(88, -legA * 0.4, "#6b3d1f")}
          <path d="M62 170 H98 L101 262 H59Z" fill="#F4F1E8" />
          <path d="M80 175 L84 262" stroke="#d6d0c0" strokeWidth={2} />
          <path d="M60 254 H100" stroke="#D9A21B" strokeWidth={4} />
          <path d="M90 172 L101 262 H92Z" fill="#000" opacity={0.08} />
        </g>}
        {!natural && c.bottom === "saree" && <g>
          {foot(72, legA * 0.3, k)}{foot(88, -legA * 0.3, k)}
          <path d="M63 166 H97 L105 270 H55Z" fill={c.bc} />
          <path d="M56 258 H104 L105 270 H55Z" fill={c.bd} />
          <path d="M57 252 H103" stroke="#F2C14E" strokeWidth={2} />
          <g stroke="#000" strokeOpacity={0.15} strokeWidth={2}><path d="M74 200 L72 266 M80 200 L80 266 M86 200 L88 266" /></g>
        </g>}
        {!natural && c.bottom === "pavadai" && <g>
          {foot(73, legA * 0.5, "#B3122E")}{foot(87, -legA * 0.5, "#B3122E")}
          <path d="M64 166 H96 L108 256 H52Z" fill={c.bc} />
          <path d="M53 246 H107 L108 256 H52Z" fill={c.bd} />
          <path d="M54 241 H106" stroke="#F2C14E" strokeWidth={2.5} strokeDasharray="3 3" />
        </g>}

        <g transform={upperT}>
        {/* torso */}
        {c.top === "tshirt" && <g>
          <path d="M62 104 Q80 98 98 104 L97 133 L97 178 H63 L63 133Z" fill={c.tc} />
          <path d="M86 104 Q96 104 98 104 L97 178 H88Z" fill="#000" opacity={0.15} />
          <path d="M73 102 Q80 110 87 102" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} fill="none" />
        </g>}
        {c.top === "banian" && <g>
          <path d="M64 104 Q68 118 72 104 L88 104 Q92 118 96 104 L98 180 H62Z" fill={c.tc} />
          <path d="M88 104 Q92 118 96 104 L98 180 H90Z" fill="#000" opacity={0.1} />
          <path d="M72 104 Q80 114 88 104" stroke="#000" strokeOpacity={0.15} strokeWidth={1.5} fill="none" />
          <path d="M66 120 Q70 140 66 160 M94 120 Q90 140 94 160" stroke="#000" strokeOpacity={0.06} strokeWidth={3} fill="none" />
        </g>}
        {c.top === "shirt" && <g>
          <path d={`M62 104 Q80 98 98 104 L98 ${c.long ? 190 : 178} H62Z`} fill={c.tc} />
          <path d={`M88 104 L98 104 L98 ${c.long ? 190 : 178} H90Z`} fill="#000" opacity={0.12} />
          <path d={`M80 106 V${c.long ? 188 : 176}`} stroke="#000" strokeOpacity={0.15} />
          <g fill="#999"><circle cx={80} cy={118} r={1.6} /><circle cx={80} cy={134} r={1.6} /><circle cx={80} cy={150} r={1.6} /><circle cx={80} cy={166} r={1.6} /></g>
          <path d="M72 101 L80 112 L88 101" fill="#fff" stroke="#000" strokeOpacity={0.15} />
          {c.pocket && <g><rect x={84} y={120} width={10} height={10} fill="none" stroke="#000" strokeOpacity={0.2} /><rect x={86} y={116} width={2} height={10} fill="#1E5AA8" /></g>}
        </g>}
        {c.top === "blouse" && <g>
          <rect x={64} y={128} width={32} height={40} fill={k} />
          <path d="M62 104 Q80 98 98 104 L104 122 L98 124 L97 132 H63 L62 124 L56 122Z" fill={c.tc} />
          {c.pallu
            ? <g><path d="M60 104 L72 102 L100 170 L86 172Z" fill={c.bc} /><path d="M60 104 L64 103 L92 172 L86 172Z" fill={c.bd} /></g>
            : <rect x={62} y={160} width={36} height={8} fill={c.bd} />}
        </g>}

        {/* neck + head */}
        <g transform={headFull}>
        <rect x={75} y={88} width={10} height={16} fill={ks} />
        <circle cx={53 + Math.max(0, -turn) * 6} cy={72} r={5} fill={ks} /><circle cx={107 - Math.max(0, turn) * 6} cy={72} r={5} fill={ks} />
        <circle cx={80} cy={66} r={27} fill={k} />
        <path d="M92 42 A27 27 0 0 1 92 90 A30 30 0 0 0 92 42Z" fill="#000" opacity={0.1} />

        {c.hair === "short" && <path d="M53 64 Q52 36 80 36 Q108 36 107 64 Q104 50 92 48 Q80 54 66 48 Q56 52 53 64Z" fill={c.hairC ?? D} />}
        {c.hair === "greyShort" && <path d="M53 64 Q52 36 80 36 Q108 36 107 64 Q104 50 92 48 Q80 54 66 48 Q56 52 53 64Z" fill="#9a9a9a" />}
        {c.hair === "side" && <g><path d="M53 66 Q50 36 82 36 Q110 38 107 64 Q104 48 90 46 Q70 50 60 46 Q54 54 53 66Z" fill={D} /><path d="M60 46 Q72 42 90 46" stroke="#444" strokeWidth={2} fill="none" /></g>}
        {(c.hair === "bun" || c.hair === "braids") && <g><path d="M53 68 Q50 38 80 38 Q110 38 107 68 Q104 50 80 48 Q56 50 53 68Z" fill={c.hairC ?? D} /><path d="M80 39 V48" stroke="#000" strokeOpacity={0.25} strokeWidth={2} /></g>}
        {c.hair === "braids" && <g>
          <path d="M54 72 Q50 100 56 126" stroke={D} strokeWidth={7 + sil * 2} strokeLinecap="round" fill="none" />
          <path d="M106 72 Q110 100 104 126" stroke={D} strokeWidth={7 + sil * 2} strokeLinecap="round" fill="none" />
          <g fill="#B3122E"><path d="M50 126 l6 4 l6 -4 l-6 -3Z" /><path d="M98 126 l6 4 l6 -4 l-6 -3Z" /></g>
        </g>}
        {c.hair === "bald" && <g>
          <path d="M54 76 Q50 60 58 50" stroke="#e0e0e0" strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M106 76 Q110 60 102 50" stroke="#e0e0e0" strokeWidth={6} fill="none" strokeLinecap="round" />
          <ellipse cx={70} cy={46} rx={8} ry={3} fill="#fff" opacity={0.25} />
        </g>}

        <g transform={faceT}>
        {/* eyes */}
        {eyesClosed ? <path d="M64 70 Q70 63 76 70 M84 70 Q90 63 96 70" stroke={D} strokeWidth={2.5} fill="none" strokeLinecap="round" /> :
        <g transform={`translate(0 68) scale(1 ${mood === "angry" ? Math.min(blinkY, 0.75) : blinkY}) translate(0 -68)`}>
          <g stroke={D} strokeWidth={1.5}><circle cx={70} cy={68} r={6.5 + (p.eyeWide ?? 0)} fill="#fff" /><circle cx={90} cy={68} r={6.5 + (p.eyeWide ?? 0)} fill="#fff" /></g>
          <circle cx={71 + look} cy={69 + (p.gazeY ?? 0)} r={3.6} fill={D} /><circle cx={91 + look} cy={69 + (p.gazeY ?? 0)} r={3.6} fill={D} />
          <circle cx={72 + look} cy={67.5 + (p.gazeY ?? 0)} r={1.2} fill="#fff" /><circle cx={92 + look} cy={67.5 + (p.gazeY ?? 0)} r={1.2} fill="#fff" />
        </g>}
        {mood === "angry" && <circle cx={80} cy={66} r={27} fill="#E63946" opacity={0.18} />}
        <path d={mood === "angry" ? "M63 53 L77 60 M83 60 L97 53"
          : mood === "sad" || mood === "cry" ? "M63 58 Q70 58 76 53 M84 53 Q90 58 97 58"
          : mood === "confused" ? "M63 52 Q70 47 76 52 M84 58 Q90 58 97 57"
          : p.mood === "sad" ? "M63 58 Q70 58 76 53 M84 53 Q90 58 97 58"
          : p.mood === "shock" ? "M63 53 Q70 49 76 53 M84 53 Q90 49 97 53"
          : p.mood === "think" ? "M63 56 Q70 51 76 55 M84 58 Q90 58 97 58"
          : "M63 58 Q70 55 76 58 M84 58 Q90 55 97 58"} stroke={c.browC ?? D} strokeWidth={mood === "angry" ? 3.5 : 2.5} fill="none" strokeLinecap="round" />
        <path d="M80 72 Q77 80 81 81" stroke={ks} strokeWidth={2} fill="none" strokeLinecap="round" />
        {c.mous && <path d="M70 85 Q80 80 90 85 Q86 89 80 86 Q74 89 70 85Z" fill={c.mous} />}
        {talk > 0.05 && p.shape
          ? <g><ellipse cx={80} cy={mouthY + 1} rx={p.shape === 1 ? 8 : p.shape === 2 ? 3.5 : 6.5} ry={p.shape === 1 ? 1 + talk * 2 : p.shape === 2 ? 2 + talk * 3.5 : 2 + talk * 5.5} fill="#6b2a1a" />{p.shape !== 2 && <path d={`M${p.shape === 1 ? 74 : 75.5} ${mouthY - (p.shape === 1 ? 0 : 0.5 + talk * 3)} H${p.shape === 1 ? 86 : 84.5}`} stroke="#fff" strokeWidth={1.6} strokeLinecap="round" />}{p.shape === 3 && talk > 0.5 && <ellipse cx={80} cy={mouthY + 2 + talk * 3} rx={3.5} ry={1.8} fill="#E5989B" />}</g>
          : talk > 0.05
          ? <ellipse cx={80} cy={mouthY + 1} rx={5 + talk * 1.5} ry={1 + talk * 4} fill="#6b2a1a" />
          : mood === "laugh" ? <g><path d={`M69 ${mouthY - 3} H91 Q90 ${mouthY + 12} 80 ${mouthY + 12} Q70 ${mouthY + 12} 69 ${mouthY - 3}Z`} fill="#6b2a1a" /><path d={`M74 ${mouthY + 8} Q80 ${mouthY + 4} 86 ${mouthY + 8} Q80 ${mouthY + 12} 74 ${mouthY + 8}Z`} fill="#E5989B" /><path d={`M70 ${mouthY - 2} H90`} stroke="#fff" strokeWidth={2} /></g>
          : mood === "proud" ? <path d={`M72 ${mouthY - 1} Q80 ${mouthY + 6} 88 ${mouthY - 1}`} stroke="#6b2a1a" strokeWidth={2.6} fill="none" strokeLinecap="round" />
          : mood === "angry" ? <g><rect x={72} y={mouthY - 2} width={16} height={6} rx={2} fill="#fff" stroke="#6b2a1a" strokeWidth={1.5} /><path d={`M72 ${mouthY + 1} H88`} stroke="#6b2a1a" strokeWidth={1} /></g>
          : mood === "cry" ? <ellipse cx={80} cy={mouthY + 2} rx={6} ry={3.5 + Math.abs(Math.sin(f * 0.4)) * 1.5} fill="#6b2a1a" />
          : mood === "confused" ? <path d={`M73 ${mouthY + 1} q3.5 -3 7 0 q3.5 3 7 0`} stroke="#6b2a1a" strokeWidth={2.2} fill="none" strokeLinecap="round" />
          : p.mood === "happy" ? <path d={`M71 ${mouthY - 2} Q80 ${mouthY - 1} 89 ${mouthY - 2} Q80 ${mouthY + 9} 71 ${mouthY - 2}Z`} fill="#6b2a1a" />
          : p.mood === "sad" ? <path d={`M73 ${mouthY + 3} Q80 ${mouthY - 3} 87 ${mouthY + 3}`} stroke="#6b2a1a" strokeWidth={2.2} fill="none" strokeLinecap="round" />
          : p.mood === "shock" ? <ellipse cx={80} cy={mouthY + 1} rx={4} ry={5.5} fill="#6b2a1a" />
          : p.mood === "think" ? <path d={`M74 ${mouthY + 1} L86 ${mouthY - 1}`} stroke="#6b2a1a" strokeWidth={2.2} strokeLinecap="round" />
          : <path d={`M73 ${mouthY - 1} Q80 ${mouthY + 5} 87 ${mouthY - 1}`} stroke="#6b2a1a" strokeWidth={2.2} fill="none" strokeLinecap="round" />}
        {p.mood === "sad" && <path d="M64 76 q-2 6 1 8 q3 -2 -1 -8Z" fill="#7EC8E3" />}
        {mood === "cry" && <g fill="#7EC8E3">
          <path d="M66 74 Q64 92 67 104 L71 104 Q69 90 70 74Z" opacity={0.85} /><path d="M90 74 Q89 90 91 104 L95 104 Q96 92 94 74Z" opacity={0.85} />
          {[0, 1].map((i) => { const ph = ((f + i * 9) % 18) / 18; return <g key={i}><circle cx={68} cy={104 + ph * 30} r={2.5} opacity={1 - ph} /><circle cx={93} cy={104 + ph * 30} r={2.5} opacity={1 - ph} /></g>; })}
        </g>}
        {mood === "confused" && <text x={112} y={30 + Math.sin(f * 0.15) * 3} fontSize={26} fontWeight={800} fill="#FFD166" stroke={D} strokeWidth={1.5}>?</text>}
        {mood === "angry" && <g stroke="#E63946" strokeWidth={2.5} strokeLinecap="round"><path d="M100 36 l6 -6 M104 40 l8 -2 M98 32 l2 -8" /></g>}

        {c.bindi && <circle cx={80} cy={54} r={2.4} fill="#C1121F" />}
        {c.glasses && <g fill="none" stroke="#7a5c1f" strokeWidth={1.8}><circle cx={70} cy={68} r={9} /><circle cx={90} cy={68} r={9} /><path d="M79 68 H81 M61 67 L53 64 M99 67 L107 64" /></g>}
        {c.vibhuti && <g><g stroke="#f5f5f5" strokeWidth={1.6}><path d="M68 49 H92 M69 52 H91 M70 55 H90" /></g><circle cx={80} cy={53} r={1.8} fill="#C1121F" /></g>}
        </g>
        {c.earring && <g><circle cx={53} cy={80} r={2.5} fill="#F2C14E" /><circle cx={107} cy={80} r={2.5} fill="#F2C14E" /></g>}
        </g>
        {c.chain && <g><path d="M72 102 Q80 116 88 102" stroke="#F2C14E" strokeWidth={1.8} fill="none" /><circle cx={80} cy={112} r={2.5} fill="#F2C14E" /></g>}
        {c.steth && <g fill="none" stroke="#2f3640" strokeWidth={2.4} strokeLinecap="round"><path d="M70 104 Q66 132 78 140 Q90 132 90 104" /><path d="M78 140 L78 150" /><circle cx={78} cy={154} r={4} fill="#9aa3ad" stroke="#2f3640" strokeWidth={1.6} /></g>}
        {c.idtag && <g><path d="M72 102 L78 136 M88 102 L82 136" stroke="#C1121F" strokeWidth={1.5} /><rect x={74} y={136} width={12} height={15} rx={2} fill="#fff" stroke="#999" /></g>}
        {c.towel && <path d="M64 104 Q60 130 62 160 L68 160 Q66 128 70 104Z" fill="#fff" opacity={0.9} />}
        {c.bag === "laptop" && <g><path d="M64 104 L102 186" stroke="#3b2a1e" strokeWidth={3} /><rect x={94} y={176} width={30} height={24} rx={3} fill="#4a3426" /><rect x={94} y={176} width={30} height={5} fill="#3b2a1e" /></g>}
        {c.bag === "school" && <path d="M63 106 L64 140 M97 106 L96 140" stroke="#1E5AA8" strokeWidth={4} />}

        {/* arm in front */}
        {p.phone || p.cash || p.cup ? (
          <g>
            <path d={p.phone === "call" ? "M99 112 L112 146 L108 80" : "M99 112 L108 150 L94 126"} stroke={sleeve} strokeWidth={armW} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {p.phone === "call" && <g><rect x={102} y={66} width={10} height={20} rx={2} fill="#222" /><circle cx={108} cy={84} r={5} fill={k} /></g>}
            {p.phone === "look" && <g><circle cx={94} cy={126} r={5} fill={k} /><g transform="rotate(-15 94 118)"><rect x={86} y={104} width={17} height={28} rx={3} fill="#222" /><rect x={88} y={107} width={13} height={21} fill="#7FDBFF" /></g></g>}
            {p.cup && <g><g transform="translate(86 104)"><path d="M0 0 H14 L12 22 H2Z" fill="#fff" fillOpacity={0.55} stroke="#9aa" strokeWidth={1} /><path d="M1 6 H13 L11.8 21 H2.2Z" fill="#B87333" /><path d="M2 6 H12" stroke="#E8C9A0" strokeWidth={2} /></g><circle cx={94} cy={126} r={5} fill={k} /></g>}
            {p.cash && <g><circle cx={94} cy={126} r={5} fill={k} /><g transform="rotate(-20 94 120)"><rect x={84} y={108} width={26} height={13} fill="#8FCB8F" stroke="#3E7D3A" /><rect x={86} y={112} width={26} height={13} fill="#A6D8A6" stroke="#3E7D3A" /><circle cx={99} cy={118} r={3} fill="none" stroke="#3E7D3A" /></g></g>}
          </g>
        ) : arms.front ? bent(1, arms.front, actionProp() ?? (act === "pour" ? (
            <g>
              <g transform="rotate(35 140 112)"><path d="M126 104 Q126 84 142 83 Q158 84 158 104Z" fill="#C9A227" stroke="#7a5c1f" strokeWidth={1.5} /><path d="M158 96 L170 88" stroke="#C9A227" strokeWidth={4} strokeLinecap="round" /></g>
              <path d={`M166 ${112 + Math.sin(f) * 0.5} Q168 150 166 176`} stroke="#B87333" strokeWidth={3} fill="none" opacity={0.9} />
              <g transform="translate(158 172)"><path d="M0 0 H16 L14 24 H2Z" fill="#fff" fillOpacity={0.55} stroke="#9aa" strokeWidth={1} /><path d="M1 8 H15 L13.6 23 H2.4Z" fill="#B87333" /></g>
            </g>
          ) : act === "count" ? (
            <g transform={`rotate(${-20 + Math.sin(f * 0.5) * 8} 94 120)`}><rect x={84} y={108} width={26} height={13} fill="#8FCB8F" stroke="#3E7D3A" /><rect x={86} y={112} width={26} height={13} fill="#A6D8A6" stroke="#3E7D3A" /></g>
          ) : undefined)) : arm(1)}
        {c.stick && <g><path d="M108 168 L116 272" stroke="#7a4a20" strokeWidth={4} strokeLinecap="round" /><path d="M104 168 Q108 160 114 166" stroke="#7a4a20" strokeWidth={4} fill="none" /></g>}
        </g>
        {natural && fsv > 0.5 && <g transform={`translate(0 ${-bob - jump})`}>{crossedLegs()}</g>}
      </g>
    </g>
  );
};
