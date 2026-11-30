// ---------- prototype world: three self-contained business sets ----------
// Reuses renderer helpers above (add / box / tbox / toon / M / P). Everything is deterministic.
const DECK = 0; // ground height (kept for drawActors' blob-shadow rule)
const cm = {}; const col = (h) => cm[h] || (cm[h] = toon({ color: h }));
const cyl = (rt, rb, h, s = 20) => new THREE.CylinderGeometry(rt, rb, h, s);
const sph = (r, w = 16, h = 12) => new THREE.SphereGeometry(r, w, h);
const cvs = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const world = new THREE.Group(); scene.add(world);
const sets = {}, A = {};
const mkSet = (name, x0) => { const g = new THREE.Group(); g.position.x = x0; world.add(g); sets[name] = g; return g; };
const rep = (m, rx, ry) => { const c = m.clone(); c.map = m.map.clone(); c.map.repeat.set(rx, ry); c.map.needsUpdate = true; return c; };
const groundPlane = (g, mat, s = 80) => { const m = add(new THREE.PlaneGeometry(s, s), mat, 0, 0, 0, g, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
const stripeMat = (c1, c2, n = 8) => { const [c, g] = cvs(256, 64), w = 256 / n; for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? c2 : c1; g.fillRect(i * w, 0, w, 64); } return toon({ map: P.tex(c), color: '#ffffff' }); };
const signMat = (draw, w = 512, h = 160) => { const [c, g] = cvs(w, h); draw(g, w, h); const t = P.tex(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return toon({ map: t, color: '#ffffff' }); };
const signBox = (g, w, h, d, x, y, z, draw, edge = '#5a3a24') => add(box(w, h, d), [col(edge), col(edge), col(edge), col(edge), signMat(draw), col(edge)], x, y, z, g);
const building = (g, x, z, w, h, d, wall, roofC, awn) => {
  add(box(w, h, d), col(wall), x, h / 2, z, g);
  add(box(w + 0.3, 0.2, d + 0.3), col(roofC), x, h + 0.1, z, g);
  add(box(w * 0.45, h * 0.5, 0.06), col('#3b2a24'), x, h * 0.25, z + d / 2 + 0.02, g, { cast: false });
  for (const s of [-1, 1]) add(box(w * 0.16, h * 0.2, 0.06), M.window, x + s * w * 0.34, h * 0.7, z + d / 2 + 0.02, g, { cast: false });
  if (awn) { const a = add(box(w * 0.9, 0.08, 1.0), stripeMat(awn[0], awn[1]), x, h * 0.58, z + d / 2 + 0.5, g); a.rotation.x = 0.25; }
};
const bush = (g, x, z, r = 0.9, c = '#5f9a3c') => { const b = add(sph(r, 12, 8), col(c), x, r * 0.6, z, g); b.scale.y = 0.8; return b; };
const palm = (g, x, z, h = 5) => { add(cyl(0.14, 0.2, h, 8), col('#7a5a3a'), x, h / 2, z, g); for (let i = 0; i < 6; i++) { const l = add(box(0.2, 0.06, 1.8), col('#3f8a3a'), x + Math.sin(i * 1.05) * 0.8, h + 0.1, z + Math.cos(i * 1.05) * 0.8, g); l.rotation.y = i * 1.05; l.rotation.x = -0.35; l.rotation.order = 'YXZ'; } };
const hills = (g, z) => { for (let i = 0; i < 7; i++) { const h = add(sph(26 + (i % 3) * 8, 20, 10), i % 2 ? M.hill : M.hillFar, -70 + i * 24, -8, z - (i % 2) * 20, g, { cast: false }); h.scale.y = 0.6; } };
const cloud = (h) => h;

// ===== SET A: roadside tea stall (x0 = 0) =====
{
  const g = mkSet('tea', 0), R = P.rng(21);
  groundPlane(g, rep(M.dirt, 14, 14));
  add(box(80, 0.02, 7), col('#6b6772'), 0, 0.01, 6.2, g, { cast: false });           // road
  add(box(80, 0.16, 0.35), col('#cfc4b0'), 0, 0.08, 2.6, g);                          // kerb
  for (let x = -9; x <= 9; x += 3) add(box(1.1, 0.02, 0.12), col('#f2eddc'), x, 0.03, 6.2, g, { cast: false }); // road dashes
  // back wall + side wall
  add(box(4.6, 3.0, 0.22), M.plaster2, 0, 1.5, -2.5, g);
  add(box(0.22, 3.0, 2.6), M.plaster, -2.3, 1.5, -1.2, g);
  // posts + striped awning
  for (const x of [-2.1, 2.1]) for (const z of [-0.45, 2.1 - 0.3]) add(cyl(0.07, 0.08, 2.7, 8), M.wood, x, 1.35, z, g);
  const aw = add(box(4.9, 0.1, 3.4), stripeMat('#d9462f', '#f6ecd2', 10), 0, 2.78, 0.35, g); aw.rotation.x = 0.1;
  // hanging signboard with a tea-glass icon (no text, no fake Tamil)
  signBox(g, 2.2, 0.55, 0.07, 0, 2.38, 2.05, (c, w, h) => {
    c.fillStyle = '#f4c542'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a2418'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = '#fff6dd'; c.strokeStyle = '#3a2418'; c.lineWidth = 8;
    for (const cx of [150, 256, 362]) { c.beginPath(); c.moveTo(cx - 34, 46); c.lineTo(cx + 34, 46); c.lineTo(cx + 26, 124); c.lineTo(cx - 26, 124); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#b8682c'; c.fillRect(cx - 30, 64, 60, 52); c.fillStyle = '#fff6dd'; }
  });
  // counter
  add(tbox(3.4, 1.0, 0.8, 1), col('#8b5a34'), 0, 0.5, 0.3, g);
  add(box(3.5, 0.07, 0.92), col('#c89455'), 0, 1.035, 0.3, g);
  add(box(3.0, 0.16, 0.02), stripeMat('#f4c542', '#2f6f6f', 14), 0, 0.82, 0.71, g, { cast: false });
  // glass rack + glasses on counter (right side)
  for (let i = 0; i < 4; i++) add(cyl(0.05, 0.04, 0.11, 12), col('#f5ead0'), 0.95 + i * 0.13, 1.125, 0.28 + (i % 2) * 0.12, g);
  // snack jar (round biscuits)
  add(cyl(0.16, 0.16, 0.3, 14), col('#e9efe6'), 1.45, 1.22, 0.32, g); add(cyl(0.17, 0.17, 0.05, 14), col('#c0392b'), 1.45, 1.4, 0.32, g);
  // stove table, kettle and steam (behind counter, left)
  add(box(1.1, 0.8, 0.7), col('#6e6a66'), -1.35, 0.4, -1.3, g);
  add(box(0.7, 0.06, 0.5), col('#2d2a2a'), -1.35, 0.83, -1.3, g);
  add(cyl(0.26, 0.3, 0.44, 18), col('#cfd3d8'), -1.35, 1.08, -1.3, g);
  add(cyl(0.1, 0.1, 0.1, 12), col('#cfd3d8'), -1.35, 1.34, -1.3, g);
  const spout = add(cyl(0.035, 0.05, 0.3, 8), col('#cfd3d8'), -1.1, 1.18, -1.3, g); spout.rotation.z = -0.8;
  A.steam = []; for (let i = 0; i < 5; i++) A.steam.push(add(sph(0.1, 10, 8), col('#ffffff'), -1.35, 1.5, -1.3, g, { cast: false }));
  // gas cylinder + milk can + tea tins on a shelf
  add(cyl(0.2, 0.2, 0.75, 14), col('#c53b32'), -1.9, 0.38, -1.9, g); add(cyl(0.07, 0.07, 0.1, 8), col('#2a2a2a'), -1.9, 0.8, -1.9, g);
  add(cyl(0.2, 0.22, 0.55, 14), col('#d8dde2'), 1.5, 0.28, -1.7, g); add(cyl(0.12, 0.2, 0.12, 14), col('#d8dde2'), 1.5, 0.6, -1.7, g);
  add(box(3.0, 0.07, 0.4), M.wood, 0.2, 1.95, -2.3, g);
  [['#e9b43c', 0.35], ['#c0463a', 0.28], ['#3f8a6f', 0.32], ['#e9b43c', 0.3], ['#7a52a6', 0.26]].forEach(([c, h], i) => add(box(0.3, h, 0.25), col(c), -1.0 + i * 0.55, 1.98 + h / 2, -2.3, g));
  // water drum + stool for texture
  add(cyl(0.22, 0.22, 0.6, 14), col('#2f6fa5'), 1.9, 0.3, -1.2, g);
  // ---- animated props: jug, tea stream, glass with fill, money note ----
  const jug = new THREE.Group(); g.add(jug); A.jug = jug;
  add(cyl(0.1, 0.12, 0.24, 14), col('#cfd3d8'), 0, 0, 0, jug); add(cyl(0.06, 0.06, 0.04, 10), col('#9aa0a6'), 0, 0.14, 0, jug);
  const jsp = add(cyl(0.03, 0.05, 0.16, 8), col('#cfd3d8'), -0.15, 0.06, 0, jug); jsp.rotation.z = 0.9;
  const jh = add(new THREE.TorusGeometry(0.07, 0.016, 6, 12, Math.PI), col('#3a2a22'), 0.12, 0, 0, jug); jh.rotation.z = -Math.PI / 2;
  A.stream = add(cyl(0.013, 0.013, 1, 6), col('#c07a34'), 0, 1, 0, g, { cast: false });
  const glass = new THREE.Group(); g.add(glass); A.glass = glass;
  add(cyl(0.05, 0.04, 0.11, 12), col('#f5ead0'), 0, 0.055, 0, glass);
  A.fill = add(cyl(0.044, 0.036, 0.1, 12), col('#b8682c'), 0, 0.05, 0, glass, { cast: false });
  A.note = add(box(0.2, 0.012, 0.1), col('#7fb27a'), 0, 1.2, 1, g);
  // far shops, trees, hills
  [[-9, '#e9c46a', '#a63d2f', ['#2f6f6f', '#f6ecd2']], [-4.5, '#8ecae6', '#7a3b2e', ['#d9462f', '#f6ecd2']], [4.6, '#f4a261', '#7a3b2e', ['#2f6f6f', '#f4d58d']], [9.2, '#b8d8a0', '#a63d2f', ['#7a52a6', '#f6ecd2']]]
    .forEach(([x, w, r, a], i) => building(g, x, -9 - (i % 2) * 1.5, 4 + (i % 3), 4.2 + (i % 2) * 1.2, 4.2, w, r, a));
  palm(g, 7, -4.5, 5.5); palm(g, -6.5, -5.5, 6.2); bush(g, 3.4, -3.2, 0.8); bush(g, -3.6, -3.4, 0.9); bush(g, 5.2, -2.4, 0.7);
  hills(g, -70);
}

// ===== SET B: kirana shop counter, money reveal (x0 = 100) =====
{
  const g = mkSet('shop', 100), R = P.rng(33);
  const floor = add(box(8, 0.1, 9), rep(M.plank, 2, 2), 0, -0.05, 0, g, { cast: false });
  add(box(8, 3.4, 0.2), M.plaster, 0, 1.7, -3.0, g);
  add(box(0.2, 3.4, 6.5), M.plaster2, -3.1, 1.7, 0.2, g);
  add(box(0.2, 3.4, 6.5), M.plaster2, 3.1, 1.7, 0.2, g);
  add(box(8, 0.2, 0.3), col('#6b4a34'), 0, 3.35, -2.95, g);
  // shelves with product packs
  const packC = ['#e63946', '#f4a261', '#2a9d8f', '#e9c46a', '#457b9d', '#8d5fd3', '#f1faee', '#6a994e'];
  [1.05, 1.8, 2.55].forEach((y, si) => {
    add(box(5.8, 0.07, 0.5), M.wood, 0, y, -2.7, g);
    for (let i = 0; i < 11; i++) { const h = 0.3 + R() * 0.22; add(box(0.32, h, 0.28), col(packC[(i * 3 + si * 2) % packC.length]), -2.6 + i * 0.52, y + 0.035 + h / 2, -2.7, g); }
  });
  add(box(5.8, 0.07, 0.5), M.wood, 0, 0.35, -2.7, g);
  for (let i = 0; i < 6; i++) add(cyl(0.2, 0.2, 0.5, 12), col(['#c9a227', '#d9d9d9', '#e76f51'][i % 3]), -2.4 + i * 0.95, 0.63, -2.7, g); // jars/tins on low shelf
  // hanging chips packets (colourful strip) on the right wall
  for (let i = 0; i < 8; i++) add(box(0.28, 0.4, 0.05), col(packC[i % packC.length]), 2.9, 2.6 - (i % 2) * 0.1, -2 + i * 0.5, g).rotation.y = Math.PI / 2;
  // counter
  add(tbox(3.2, 1.0, 0.85, 1), col('#7a4a2c'), 0, 0.5, 0.2, g);
  add(box(3.3, 0.07, 0.97), col('#d9a35b'), 0, 1.035, 0.2, g);
  add(box(2.8, 0.14, 0.02), stripeMat('#2a9d8f', '#f1faee', 14), 0, 0.82, 0.64, g, { cast: false });
  // cash drawer (slides open)
  A.drawer = add(box(0.9, 0.12, 0.7), col('#3a2a22'), 0.7, 0.9, 0.25, g); A.drawerBase = A.drawer.position.z;
  add(box(0.8, 0.02, 0.6), col('#6aa07a'), 0.7, 0.97, 0.25, A.drawer, { cast: false }).position.set(0, 0.06, 0);
  // QR board (canvas-drawn blocks) + ledger + calculator
  const qr = signMat((c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#111'; const r = P.rng(5); for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) if (r() > 0.5) c.fillRect(20 + x * 15, 20 + y * 15, 15, 15); for (const [x, y] of [[20, 20], [20, 175], [175, 20]]) { c.fillStyle = '#111'; c.fillRect(x, y, 60, 60); c.fillStyle = '#fff'; c.fillRect(x + 10, y + 10, 40, 40); c.fillStyle = '#111'; c.fillRect(x + 18, y + 18, 24, 24); } }, 256, 256);
  add(box(0.34, 0.34, 0.04), [col('#2a2a3a'), col('#2a2a3a'), col('#2a2a3a'), col('#2a2a3a'), qr, col('#2a2a3a')], -1.1, 1.24, 0.32, g);
  add(box(0.5, 0.05, 0.36), col('#a63d2f'), 0.15, 1.09, 0.45, g); add(box(0.46, 0.02, 0.32), col('#f3ead2'), 0.15, 1.125, 0.45, g, { cast: false }); // ledger
  // coin stacks that GROW during the reveal
  A.coins = [];
  for (let s = 0; s < 3; s++) for (let i = 0; i < 12; i++) { const c = add(cyl(0.085, 0.085, 0.028, 16), col(i % 2 ? '#e8b83a' : '#f4cd55'), 1.15 + s * 0.2, 1.085 + i * 0.03, 0.5 - s * 0.05, g); A.coins.push({ m: c, s, i }); }
  // price tag with rupee amount; pops in
  A.tag = signBox(g, 0.62, 0.34, 0.04, -0.25, 1.38, 0.3, (c, w, h) => {
    c.fillStyle = '#fff3b0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a2418'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = '#1d3b2a'; c.font = '900 110px "DejaVu Sans", Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₹ 120', w / 2, h / 2 + 6);
  }, '#3a2418');
  A.tag.scale.set(0.001, 0.001, 0.001);
  // incoming rupee note
  A.note = add(box(0.2, 0.012, 0.1), col('#7fb27a'), 0, 1.2, 1, g);
  // ceiling lamp glow stand-in (hanging bulb)
  add(cyl(0.01, 0.01, 0.8, 4), col('#222'), 0.2, 3.0, 0.5, g); add(sph(0.14, 12, 8), col('#fff2b0'), 0.2, 2.55, 0.5, g, { cast: false });
}

// ===== SET C: market street, rider walks toward camera (x0 = 200) =====
{
  const g = mkSet('street', 200), R = P.rng(47);
  groundPlane(g, rep(M.dirt, 18, 18));
  add(box(5.6, 0.03, 60), col('#6b6772'), 0, 0.015, -15, g, { cast: false });          // road along -z
  for (const s of [-1, 1]) add(box(0.3, 0.16, 60), col('#cfc4b0'), s * 2.95, 0.08, -15, g);
  for (let z = -40; z <= 6; z += 3) add(box(0.12, 0.02, 1.1), col('#f2eddc'), 0, 0.04, z, g, { cast: false });
  // buildings both sides
  const bc = [['#f4a261', '#7a3b2e', ['#2f6f6f', '#f6ecd2']], ['#8ecae6', '#a63d2f', ['#d9462f', '#f6ecd2']], ['#e9c46a', '#7a3b2e', ['#7a52a6', '#f6ecd2']], ['#b8d8a0', '#a63d2f', ['#2f6f6f', '#f4d58d']]];
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) {
    const z = -2 - i * 4.4 + (s > 0 ? -1.4 : 0), b = bc[(i + (s > 0 ? 2 : 0)) % 4];
    const gg = new THREE.Group(); gg.position.set(s * 8.3, 0, z); gg.rotation.y = -s * Math.PI / 2; g.add(gg);
    building(gg, 0, 0, 4.0, 4.4 + (i % 3) * 0.9, 4.0, b[0], b[1], b[2]);
  }
  // market stalls (tables, produce piles, umbrella canopies)
  const prod = [['#e63946', '#c92a38'], ['#6a994e', '#4f7a38'], ['#f4a261', '#e07a2c'], ['#e9c46a', '#d9a42c'], ['#8d5fd3', '#6a3fb0']];
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) {
    const z = -1.5 - i * 3.0 - (s > 0 ? 1.0 : 0), px = s * 3.9, p = prod[(i + (s > 0 ? 2 : 0)) % 5];
    add(box(1.0, 0.85, 2.2), col('#8a5a34'), px, 0.43, z, g);
    for (let k = 0; k < 9; k++) add(sph(0.2, 10, 8), col(k % 3 ? p[0] : p[1]), px + (R() - 0.5) * 0.55, 1.0 + R() * 0.12, z + (R() - 0.5) * 1.8, g);
    add(cyl(0.05, 0.05, 2.6, 6), M.wood, px + s * 0.4, 1.3, z - 0.9, g);
    const um = add(new THREE.ConeGeometry(1.5, 0.55, 16), stripeMat(p[0], '#f6ecd2', 12), px, 2.7, z, g); um.scale.set(0.75, 1, 1.0);
    for (let k = 0; k < 3; k++) add(box(0.5, 0.4, 0.5), col('#b88a56'), px + s * 0.0, 0.2 + k * 0.4, z + 1.55 + (k % 2) * 0.1, g);  // crates
  }
  // bunting across the street (sways)
  A.flags = [];
  for (const z of [-5.2, -10.5]) {
    add(cyl(0.04, 0.04, 3.8, 6), M.wood, -4.6, 1.9, z, g); add(cyl(0.04, 0.04, 3.8, 6), M.wood, 4.6, 1.9, z, g);
    for (let k = 0; k < 14; k++) { const t = (k + 0.5) / 14, x = -4.5 + t * 9, y = 3.7 - Math.sin(t * Math.PI) * 0.45; const f = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.34, 3), col(['#e63946', '#f4c542', '#2a9d8f', '#457b9d', '#f1faee'][k % 5])); f.position.set(x, y - 0.17, z); f.rotation.x = Math.PI; f.castShadow = true; g.add(f); A.flags.push({ m: f, k, y0: y - 0.17 }); }
  }
  // delivery bag on the rider's back (3D, animated from worldState)
  const bag = new THREE.Group(); g.add(bag); A.bag = bag;
  add(box(0.52, 0.56, 0.3), col('#f08a24'), 0, 0, 0, bag); add(box(0.54, 0.1, 0.32), col('#d9731a'), 0, 0.22, 0, bag); add(box(0.2, 0.2, 0.02), col('#fff3d6'), 0, -0.02, 0.16, bag, { cast: false });
  palm(g, 6.3, -4, 5.5); palm(g, -6.5, -9, 6);
  hills(g, -120);
}

// clouds: painted billboards far away (no fog, no ink)
const clouds = [];
{ const r = P.rng(90);
  for (let i = 0; i < 14; i++) {
    const c = document.createElement('canvas'); c.width = 600; c.height = 400; const pen = new T.Pen(c.getContext('2d')); pen.ol = 0;
    pen.g.translate(300, 200); pen.g.scale(1.4, 1.2); pen.g.translate(-300, -200); T.fxCloud(pen, i + 1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.667), new THREE.MeshBasicMaterial({ map: P.tex(c), transparent: true, fog: false, depthWrite: false }));
    const a = r() * Math.PI * 2, d = 650 + r() * 250; m.position.set(Math.cos(a) * d, 120 + r() * 160, Math.sin(a) * d); m.scale.setScalar(160 + r() * 140);
    m.userData.ndSkip = true; m.renderOrder = -1; scene.add(m); clouds.push(m);
  } }
