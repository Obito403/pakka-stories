// ---------------- Project Pigeon cast & props (original designs) ----------------
const PIG = {
  hero: { body: "#8592ae", wing: "#6b7794", bar: "#3d4560", neckA: "#3f9a7a", neckB: "#8a5aa8", head: "#7a87a4", tuft: true },
  speck: { body: "#ecebe6", wing: "#dcdad2", bar: "#8a8a92", neckA: "#9ab8aa", neckB: "#b8a0c8", head: "#e8e6e0", speck: true },
  brown: { body: "#a8724c", wing: "#8e5d3c", bar: "#5a3a26", neckA: "#6a9a6a", neckB: "#8a5a7a", head: "#9c6a46" },
};
/** side-view pigeon facing right. Design 600x600, feet at y=560.
 *  o: v (hero|speck|brown), peck 0..1 (head down to the screen), bob -1..1 (head fwd/back), coo 0..1 (puffed neck), expr (neutral|focus|shock|proud|sheepish|wink|happy),
 *  look (eye offset -1..1), wing (0 fold .. 1 raised salute), harness (bool), step phase */
export const pigeonSide = (p, o = {}) => {
  const C = PIG[o.v || "hero"], g = p.g, L = rad(-120), th = thickAngle(L);
  const bob = (o.bob || 0) * 40, pk = o.peck || 0, puff = 1 + 0.35 * (o.coo || 0);
  // tail
  p.poly([[150, 360], [40, 400], [45, 440], [175, 410]], C.wing, 9);
  p.stroke([[60, 405], [160, 385]], 4, C.bar);
  // legs
  const st = o.step ? Math.sin(o.step * Math.PI * 2) * 18 : 0;
  for (const [x, dx] of [[280, st], [320, -st]]) { p.stroke([[x, 450], [x + dx, 548]], 13, INK); p.stroke([[x, 450], [x + dx, 548]], 7, "#e8788a"); p.stroke([[x + dx - 22, 556], [x + dx + 30, 556]], 12, INK); p.stroke([[x + dx - 20, 556], [x + dx + 28, 556]], 6, "#e8788a"); }
  // body
  const bp = blobPts(290, 370, { a: 160, b: 105, nTop: 2.1, nBot: 2.3, egg: 0.18, asym: 0.12, rot: rad(-12), noise: 0.01, seed: 31 });
  p.shadedFill(bp, C.body, mul(C.body, [0.72, 0.72, 0.8]), L, 160); p.inkRing(bp, 11, th);
  if (C.speck) for (let i = 0; i < 16; i++) p.dot(220 + (i * 53) % 150, 320 + (i * 37) % 110, 6, "#8a8a92");
  // wing (folded or raised)
  const wr = o.wing || 0;
  g.save(); g.translate(300, 330); g.rotate(rad(-95 * wr)); g.translate(-300, -330);
  const wp = [[300, 320], [215, 315], [140, 380], [210, 425], [330, 400]];
  p.poly(wp, C.wing, 9); p.stroke([[205, 360], [300, 352]], 9, C.bar); p.stroke([[190, 390], [295, 385]], 9, C.bar);
  g.restore();
  if (o.harness) { p.poly([[200, 300], [400, 300], [410, 440], [190, 440]], "rgba(240,236,220,0.92)", 7); for (const x of [240, 300, 360]) p.stroke([[x, 305], [x, 435]], 3, "#b0a890"); }
  // neck + head (move with peck/bob)
  const hx = 430 + bob + pk * 70, hy = 210 + pk * 170;
  const neck = [[360, 300], [hx - 40, hy + 30], [hx + 40, hy + 50], [420, 380]];
  const ng = g.createLinearGradient(360, 300, 430, 380); ng.addColorStop(0, C.neckA); ng.addColorStop(1, C.neckB);
  p.path(neck, true); g.fillStyle = ng; g.fill(); p.inkRing(neck, 9, th);
  if (puff > 1) p.ell(hx - 10, hy + 80, 60 * puff, 52 * puff, ng, 9);
  const hp = ellPts(hx, hy, 66, 58, 0, 360, pk * 40, 40);
  p.shadedFill(hp, C.head, mul(C.head, [0.75, 0.75, 0.82]), L, 66); p.inkRing(hp, 10, th);
  if (C.tuft) p.poly([[hx - 20, hy - 54], [hx - 4, hy - 86], [hx + 8, hy - 52]], "#f4f4f8", 6);
  // beak
  g.save(); g.translate(hx + 50, hy + 8); g.rotate(rad(pk * 40));
  p.poly([[0, -12], [58, 4], [0, 14]], "#3a3236", 6); p.ell(6, -12, 12, 7, "#f0ece0", 4);
  if (o.coo) p.poly([[2, 4], [40, 16], [2, 18]], "#5a1e28", 3);
  g.restore();
  // eye
  const e = o.expr || "neutral", ex = hx + 14 + (o.look || 0) * 4, ey = hy - 10;
  if (e === "wink") p.arc(ex, ey + 4, 14, 9, 200, 340, 6);
  else if (e === "happy") p.arc(ex, ey + 6, 15, 10, 200, 340, 6);
  else {
    const r = e === "shock" ? 22 : 16; p.ell(ex, ey, r, r, "#f2a43a", 5); p.ell(ex + 2 + (o.look || 0) * 4, ey, r * 0.5, r * 0.5, INK, 0); p.dot(ex - 2, ey - 5, 4, "#ffffff");
    if (e === "focus" || e === "proud") p.stroke([[ex - 20, ey - 14], [ex + 18, ey - 20]], 6);
    if (e === "sheepish") { p.stroke([[ex - 18, ey - 22], [ex + 16, ey - 14]], 5); p.ell(hx - 50, hy - 50, 7, 11, "#9fd4ff", 3); }
    if (e === "shock") p.arc(ex, ey - 30, 16, 6, 200, 340, 5);
  }
  if (e === "proud" || e === "happy") p.ell(hx - 6, hy + 20, 12, 7, "rgba(240,120,140,0.6)", 0);
};
/** front-facing pigeon (for looks to camera, bows, salutes). Design 600x600, feet at 560. o: v, expr, coo, wing (salute), bow 0..1, blink */
export const pigeonFront = (p, o = {}) => {
  const C = PIG[o.v || "hero"], g = p.g, L = rad(-120), th = thickAngle(L), bw = o.bow || 0;
  for (const s of [-1, 1]) { p.stroke([[300 + s * 40, 470], [300 + s * 46, 550]], 13, INK); p.stroke([[300 + s * 40, 470], [300 + s * 46, 550]], 7, "#e8788a"); p.ell(300 + s * 52, 556, 30, 9, "#e8788a", 5); }
  g.save(); g.translate(300, 540); g.rotate(0); g.scale(1, 1 - bw * 0.12); g.translate(-300, -540);
  const bp = blobPts(300, 400, { a: 125, b: 120, nTop: 2.0, nBot: 2.4, egg: 0.25, asym: 0, rot: 0, noise: 0.01, seed: 33 });
  p.shadedFill(bp, C.body, mul(C.body, [0.72, 0.72, 0.8]), L, 125); p.inkRing(bp, 11, th);
  if (C.speck) for (let i = 0; i < 14; i++) p.dot(220 + (i * 61) % 160, 360 + (i * 41) % 110, 6, "#8a8a92");
  for (const s of [-1, 1]) {
    const up = s > 0 ? (o.wing || 0) : 0;
    g.save(); g.translate(300 + s * 110, 340); g.rotate(s * rad(-15 - 120 * up)); g.translate(-(300 + s * 110), -340);
    p.poly([[300 + s * 100, 320], [300 + s * 150, 360], [300 + s * 140, 470], [300 + s * 95, 450]], C.wing, 8); p.stroke([[300 + s * 112, 380], [300 + s * 138, 395]], 8, C.bar);
    g.restore();
  }
  const ng = g.createLinearGradient(240, 260, 360, 330); ng.addColorStop(0, C.neckA); ng.addColorStop(1, C.neckB);
  p.ell(300, 300, 90 * (1 + 0.3 * (o.coo || 0)), 60 * (1 + 0.3 * (o.coo || 0)), ng, 9);
  const hy = 200 + bw * 120;
  const hp = ellPts(300, hy, 82, 72, 0, 360, 0, 40);
  p.shadedFill(hp, C.head, mul(C.head, [0.75, 0.75, 0.82]), L, 82); p.inkRing(hp, 10, th);
  if (C.tuft) p.poly([[285, hy - 68], [300, hy - 104], [314, hy - 66]], "#f4f4f8", 6);
  const e = o.expr || "neutral";
  for (const s of [-1, 1]) {
    const ex = 300 + s * 40, ey = hy - 8;
    if ((e === "wink" && s > 0) || e === "happy" || o.blink >= 1) { p.arc(ex, ey + 4, 15, 9, 200, 340, 6); continue; }
    const r = e === "shock" ? 21 : 15; p.ell(ex, ey, r, r, "#f2a43a", 5); p.ell(ex, ey, r * 0.5, r * 0.5, INK, 0); p.dot(ex - 3, ey - 5, 4, "#ffffff");
    if (e === "proud" || e === "focus") p.stroke([[ex - s * 18, ey - 26], [ex + s * 16, ey - 20]], 6);
  }
  p.poly([[286, hy + 18], [314, hy + 18], [300, hy + 52]], "#3a3236", 6); p.ell(300, hy + 14, 14, 6, "#f0ece0", 3);
  if (e === "proud" || e === "happy" || e === "wink") for (const s of [-1, 1]) p.ell(300 + s * 58, hy + 22, 12, 7, "rgba(240,120,140,0.6)", 0);
  if (o.wing > 0.5) { p.poly([[392, hy - 52], [420, hy - 70], [428, hy - 40]], C.wing, 5); } // wing-tip salute at the brow
  g.restore();
};
/** pelican (real bird), side view, design 600x600, feet at 570. o: turn (0 walking .. 1 double-take looking at camera), step */
export const pelicanSprite = (p, o = {}) => {
  const st = Math.sin((o.step || 0) * Math.PI * 2) * 16, k = o.turn || 0;
  for (const [x, dx] of [[250, st], [300, -st]]) { p.stroke([[x, 470], [x + dx, 560]], 14, INK); p.stroke([[x, 470], [x + dx, 560]], 8, "#e89a3a"); p.ell(x + dx + 8, 566, 26, 8, "#e89a3a", 5); }
  const bp = blobPts(270, 400, { a: 150, b: 95, nTop: 2.2, nBot: 2.0, egg: 0.1, asym: 0.1, rot: rad(-10), noise: 0.01, seed: 5 });
  p.shadedFill(bp, "#f4f2ea", "#c8c4b6", rad(-120), 150); p.inkRing(bp, 11, thickAngle(rad(-120)));
  p.poly([[170, 380], [300, 360], [260, 440]], "#d8d4c6", 8);
  p.stroke(curve([370, 360], [420, 260], [400, 170]), 44, INK); p.stroke(curve([370, 360], [420, 260], [400, 170]), 32, "#f4f2ea");
  p.ell(405, 150, 52, 46, "#f4f2ea", 10);
  if (k < 0.5) { p.poly([[440, 140], [590, 175], [450, 162]], "#f0b040", 6); p.poly([[450, 162], [585, 180], [470, 240], [445, 200]], "#f2c86a", 6); p.ell(418, 138, 9, 9, INK, 0); }
  else { p.poly([[388, 172], [422, 172], [412, 290], [398, 290]], "#f0b040", 6); for (const s of [-1, 1]) { p.ell(405 + s * 22, 140, 15, 18, "#ffffff", 5); p.dot(405 + s * 22, 143, 7); } p.arc(405, 108, 24, 8, 200, 340, 5); }
};
/** the training-screen image: ship target on sea, crosshair, optional peck marks. Design 600x600 */
export const targetScreen = (p, o = {}) => {
  const g = p.g; const gr = g.createLinearGradient(0, 0, 0, 600); gr.addColorStop(0, "#c8dcc0"); gr.addColorStop(1, "#7fa08a"); g.fillStyle = gr; g.fillRect(0, 0, 600, 600);
  const dx = o.dx || 0;
  g.save(); g.translate(dx, 0);
  p.poly([[190, 330], [410, 330], [380, 370], [220, 370]], "#3a4048", 6); p.poly([[260, 300], [330, 300], [330, 330], [260, 330]], "#4a5058", 5); p.stroke([[300, 300], [300, 250]], 6);
  g.restore();
  p.ell(300, 330, 120, 120, null, 4); p.stroke([[300, 180], [300, 480]], 3, "rgba(30,30,30,0.6)"); p.stroke([[150, 330], [450, 330]], 3, "rgba(30,30,30,0.6)");
  for (const [x, y] of o.marks || []) p.ell(x, y, 10, 10, "rgba(40,30,30,0.5)", 0);
  if (o.arrow) { p.poly([[300 + o.arrow * 160, 470], [300 + o.arrow * 100, 440], [300 + o.arrow * 100, 500]], "#d8323a", 5); p.stroke([[300, 470], [300 + o.arrow * 110, 470]], 10, "#d8323a"); }
  g.strokeStyle = INK; g.lineWidth = 18; g.strokeRect(9, 9, 582, 582);
};
/** aerial street map (design 600x600), with optional lock crosshair */
export const streetMap = (p, o = {}) => {
  const g = p.g; g.fillStyle = "#e9e1c8"; g.fillRect(0, 0, 600, 600);
  for (let i = 0; i < 7; i++) { g.fillStyle = "#cfc4a2"; g.fillRect(i * 90 + 20, 0, 22, 600); g.fillRect(0, i * 90 + 30, 600, 22); }
  g.fillStyle = "#b6c9a0"; g.fillRect(380, 400, 150, 120); g.fillStyle = "#9cc0d8"; g.beginPath(); g.ellipse(120, 480, 90, 50, 0.4, 0, 7); g.fill();
  for (let i = 0; i < 26; i++) { g.fillStyle = "#d8cfb0"; g.fillRect(50 + (i * 97) % 520, 60 + (i * 61) % 500, 40, 28); }
  if (o.lock) { const k = o.lock; p.ell(301, 301, 70 - 30 * k, 70 - 30 * k, null, 6); g.strokeStyle = "#d8323a"; g.lineWidth = 8; g.beginPath(); g.arc(301, 301, 60 - 25 * k, 0, 7); g.stroke(); p.stroke([[301, 220], [301, 380]], 5, "#d8323a"); p.stroke([[220, 301], [380, 301]], 5, "#d8323a"); }
};
/** cartoon bomb that gets squished (design 600x600). sq 0..1 */
export const bombSprite = (p, sq = 0, face = "neutral") => {
  const g = p.g; g.save(); g.translate(300, 350); g.scale(1 + 0.4 * sq, 1 - 0.45 * sq); g.translate(-300, -350);
  p.ell(300, 350, 150, 150, "#2e3036", 12); p.stroke(ellPts(250, 300, 70, 70, 200, 290, 0, 12), 14, "#6a6e78");
  p.poly([[270, 190], [330, 190], [330, 215], [270, 215]], "#8a8e98", 8); p.stroke(curve([300, 190], [340, 130], [380, 120]), 8, "#8a6a40");
  p.ell(385, 118, 18, 18, "#ffcc4a", 0);
  for (const s of [-1, 1]) { if (face === "squish") p.stroke([[300 + s * 55 - 15, 340], [300 + s * 55 + 15, 352]], 8, "#ffffff"); else { p.ell(300 + s * 50, 340, 18, 22, "#ffffff", 5); p.dot(300 + s * 52, 345, 8); } }
  p.arc(300, 400, 30, 14, 20, 160, 7, "#ffffff");
  g.restore();
};
export const trophy = (p) => { p.poly([[230, 150], [370, 150], [350, 330], [250, 330]], "#f2c14e", 10); for (const s of [-1, 1]) p.arc(300 + s * 90, 210, 40, 50, s > 0 ? -80 : 100, s > 0 ? 80 : 260, 14, "#f2c14e"); p.poly([[285, 330], [315, 330], [325, 430], [275, 430]], "#d8a438", 8); p.poly(rrect(220, 430, 380, 480, 8), "#7a5434", 8); p.stroke(ellPts(270, 210, 25, 60, 200, 260, 0, 10), 10, "#fff4c0"); };
export const planeSprite = (p) => { p.poly([[60, 300], [520, 280], [560, 300], [520, 320], [60, 310]], "#5f6878", 0); p.poly([[260, 290], [180, 120], [230, 120], [340, 290]], "#5f6878", 0); p.poly([[90, 300], [50, 220], [80, 220], [130, 300]], "#5f6878", 0); };
export const calendarPage = (p, label) => { p.poly(rrect(60, 40, 540, 560, 16), "#fbf6e8", 12); p.poly([[60, 40], [540, 40], [540, 160], [60, 160]], "#c8282e", 12); const g = p.g; g.font = "900 200px 'Noto Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#241726"; g.fillText(label, 300, 370); };
export const confetti = (p, t) => { const cols = ["#e8423a", "#f2c14e", "#3f8ad8", "#4fae4a", "#b05ad8"]; for (let i = 0; i < 40; i++) { const x = (i * 97 + t * 12 * ((i % 5) - 2)) % 600, y = (i * 61 + t * (18 + (i % 7) * 4)) % 600, a = t * 0.2 + i; const g = p.g; g.save(); g.translate(x < 0 ? x + 600 : x, y); g.rotate(a); g.fillStyle = cols[i % 5]; g.fillRect(-10, -5, 20, 10); g.restore(); } };
export const contrail = (p) => { const g = p.g; const gr = g.createLinearGradient(0, 0, 600, 0); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(255,255,255,0.85)"); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 130); g.lineTo(600, 110); g.lineTo(600, 190); g.lineTo(0, 170); g.fill(); };
export const grainDots = (p) => { for (let i = 0; i < 9; i++) p.ell(260 + (i * 37) % 90, 300 + (i * 23) % 40, 12, 8, "#e8c860", 3); };
