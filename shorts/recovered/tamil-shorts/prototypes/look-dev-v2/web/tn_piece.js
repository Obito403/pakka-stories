// ===== LOOK-DEV SET: Tamil Nadu temple street at golden hour (x0 = 500) — soft PBR world, no ink outline =====
{
  const g = mkSet('tn', 500), R = P.rng(77);
  const tm = (fn, w, h, rx = 1, ry = 1, extra = {}) => { const [c, cx] = cvs(w, h); fn(cx, w, h); const t = P.tex(c, rx, ry); return toon({ map: t, color: '#ffffff', ...extra }); };
  const gold = toon({ color: '#f2b134', emissive: '#7a4a00', metalness: 0.55, roughness: 0.35 });
  // ---------- ground: painted cobbles + asphalt strip + raised footpaths ----------
  const cobble = tm((c, w, h) => { c.fillStyle = '#b89968'; c.fillRect(0, 0, w, h); const r = P.rng(5); for (let i = 0; i < 260; i++) { c.fillStyle = `hsl(${28 + r() * 14},${30 + r() * 20}%,${42 + r() * 26}%)`; c.beginPath(); c.ellipse(r() * w, r() * h, 8 + r() * 14, 6 + r() * 9, r() * 3, 0, 7); c.fill(); } }, 512, 512, 24, 24, { roughness: 0.95 });
  const gp = add(new THREE.PlaneGeometry(160, 160), cobble, 0, 0, -30, g, { cast: false }); gp.rotation.x = -Math.PI / 2;
  const asph = tm((c, w, h) => { c.fillStyle = '#4d4852'; c.fillRect(0, 0, w, h); const r = P.rng(6); for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(${90 + r() * 60},${86 + r() * 50},${96 + r() * 50},.35)`; c.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 4); } }, 256, 256, 3, 30, { roughness: 0.9 });
  const rd = add(new THREE.PlaneGeometry(6.4, 120), asph, 0, 0.01, -40, g, { cast: false }); rd.rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) { add(box(2.4, 0.18, 120), col('#d8c7a0'), s * 4.6, 0.09, -40, g); add(box(0.2, 0.2, 120), col('#c8b588'), s * 3.35, 0.1, -40, g); }
  for (let z = 10; z > -80; z -= 5) add(box(0.14, 0.012, 2.2), col('#f4efe0'), 0, 0.02, z, g, { cast: false });
  // ---------- temple gopuram (the hero background) ----------
  const GPm = new THREE.Group(); GPm.position.set(-2, 0, -42); g.add(GPm);
  const kavi = tm((c, w, h) => { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#f6efe0' : '#c8301f'; c.fillRect(i * w / 12, 0, w / 12, h); } }, 256, 128, 8, 1);
  add(box(20, 3.6, 11), kavi, 0, 1.8, 0, GPm); add(box(20.8, 0.3, 11.8), col('#d9c9a0'), 0, 3.75, 0, GPm);
  const frieze = (seed) => tm((c, w, h) => { const r = P.rng(seed); c.fillStyle = '#e8b64a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const x = i * w / 26; c.fillStyle = ['#d9462f', '#2f8fd0', '#3fa66b', '#f4f0e0', '#8a3fd0', '#ff9f1f', '#e63a8c'][(r() * 7) | 0]; c.fillRect(x + 4, 14, w / 26 - 8, h * 0.62); c.beginPath(); c.arc(x + w / 52, 8, 7, 0, 7); c.fill(); c.fillStyle = 'rgba(40,20,0,.5)'; c.fillRect(x + 2, 12, 3, h * 0.66); } c.fillStyle = 'rgba(70,40,10,.6)'; c.fillRect(0, h - 12, w, 12); }, 512, 96, 2, 1);
  let gy = 3.9, gw = 17, gd = 9.4;
  for (let i = 0; i < 7; i++) {
    const h = 2.1; add(box(gw, h, gd), frieze(i + 3), 0, gy + h / 2, 0, GPm); add(box(gw + 0.9, 0.3, gd + 0.9), col('#e4d2a2'), 0, gy + h + 0.15, 0, GPm);
    for (let k = -4; k <= 4; k++) { const lamp = add(new THREE.ConeGeometry(0.28, 0.55, 8), gold, k * (gw + 0.6) / 9, gy + h + 0.55, gd / 2 + 0.3, GPm); }
    gy += h + 0.3; gw *= 0.835; gd *= 0.835;
  }
  add(box(gw, 1.0, gd), col('#e4d2a2'), 0, gy + 0.5, 0, GPm);
  const vault = add(new THREE.CylinderGeometry(gw * 0.46, gw * 0.46, gd * 1.12, 24), toon({ color: '#c8301f', roughness: 0.8 }), 0, gy + 1.0, 0, GPm); vault.rotation.x = Math.PI / 2; vault.scale.set(1, 1, 0.95);
  for (let k = -2; k <= 2; k++) { add(new THREE.ConeGeometry(0.34, 1.3, 10), gold, k * gw * 0.18, gy + 2.55 - Math.abs(k) * 0.08, 0, GPm); add(sph(0.2, 10, 8), gold, k * gw * 0.18, gy + 3.3 - Math.abs(k) * 0.08, 0, GPm); }
  const wallK = (x, w) => add(box(w, 3.2, 1.6), kavi, x, 1.6, -42, g);  wallK(-22, 28); wallK(20, 24);
  // ---------- shopfronts lining both sides ----------
  const wallCols = ['#2fb3a8', '#f06a8c', '#f4c542', '#7ac14a', '#4a8ae8', '#ff8a3c'];
  const awnCols = [['#d9462f', '#f6ecd2'], ['#2f6fa5', '#f6ecd2'], ['#3fa66b', '#fff3b0'], ['#8a3fd0', '#f6ecd2']];
  const shopfront = (x, z, side, i) => {
    const s = new THREE.Group(); s.position.set(x, 0, z); s.rotation.y = side * Math.PI / 2; g.add(s);   // local +z faces the street
    const wc = wallCols[(i * 2 + (side > 0 ? 1 : 0)) % wallCols.length], aw = awnCols[(i + (side > 0 ? 2 : 0)) % awnCols.length];
    add(box(5.4, 5.6, 5), col(wc), 0, 2.8, 0, s);                                           // building
    add(box(4.4, 2.6, 0.2), col('#3b2a24'), 0, 1.3, 2.45, s, { cast: false });               // shop opening (dark interior)
    add(box(5.8, 0.25, 5.6), col('#8a3b22'), 0, 5.7, 0.25, s);                               // tiled roof slab
    const rf = add(box(6.0, 0.18, 3.4), M.roof, 0, 6.15, 0.2, s); rf.rotation.x = 0.22;
    const au = add(box(5.0, 0.1, 1.6), stripeMat(aw[0], aw[1], 12), 0, 2.9, 3.0, s); au.rotation.x = 0.28;   // striped awning
    add(box(5.0, 0.9, 0.12), col('#fffaf0'), 0, 4.0, 2.55, s);                                // sign band
    signBox(s, 2.2, 0.62, 0.08, 0, 4.0, 2.62, (c, w, h) => { c.fillStyle = ['#e63946', '#2f8fd0', '#3fa66b', '#8a3fd0'][i % 4]; c.fillRect(0, 0, w, h); c.fillStyle = '#fff3b0'; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(110 + k * 146, h / 2, 40, 0, 7); c.fill(); } }, '#3a2418');
    for (const wx of [-1.6, 1.6]) { add(box(0.9, 1.3, 0.1), col('#2a2030'), wx, 4.6, 2.52, s, { cast: false }); add(box(1.0, 0.1, 0.5), col('#c9b88a'), wx, 3.9, 2.7, s); add(box(0.1, 0.5, 0.1), col('#7a5a3a'), wx - 0.45, 4.2, 2.9, s); }
    add(box(4.6, 0.08, 0.5), col('#6b4a2e'), 0, 1.0, 2.9, s);                                  // low display shelf
    for (let k = 0; k < 9; k++) add(sph(0.17, 10, 8), col(['#ff9a1f', '#ffd23a', '#e63946', '#3fa66b'][(k + i) % 4]), -1.8 + k * 0.45, 1.2, 2.95, s);   // produce / flowers
    for (let k = 0; k < 3; k++) { const b = add(sph(0.24, 10, 8), col('#f4d03f'), -1.5 + k * 0.3, 2.4, 2.75, s); b.scale.set(0.5, 1.5, 0.5); }                     // banana bunch
    add(cyl(0.012, 0.012, 0.6, 4), col('#222'), -1.35, 2.7, 2.75, s);
  };
  [4, -3, -10, -17, -24, -31].forEach((z, i) => { shopfront(-7.3, z, 1, i); shopfront(7.3, z - 1.5, -1, i + 3); });
  // ---------- tea kadai (hero stall, right foreground) ----------
  { const t = new THREE.Group(); t.position.set(3.7, 0.18, 2.6); g.add(t);
    const thatch = tm((c, w, h) => { c.fillStyle = '#c9a24e'; c.fillRect(0, 0, w, h); const r = P.rng(9); for (let i = 0; i < 140; i++) { c.strokeStyle = `hsl(${40 + r() * 10},${50 + r() * 20}%,${40 + r() * 24}%)`; c.lineWidth = 2; c.beginPath(); c.moveTo(r() * w, 0); c.lineTo(r() * w, h); c.stroke(); } }, 256, 256, 2, 1, { roughness: 1 });
    for (const [x, z] of [[-1.5, -0.8], [1.5, -0.8], [-1.5, 0.8], [1.5, 0.8]]) add(cyl(0.07, 0.08, 2.6, 8), M.wood, x, 1.3, z, t);
    const th = add(box(3.7, 0.16, 2.6), thatch, 0, 2.75, 0, t); th.rotation.x = 0.16;
    add(box(3.4, 1.05, 0.9), col('#e63946'), 0, 0.52, 0.6, t); add(box(3.6, 0.08, 1.05), col('#f2b134'), 0, 1.08, 0.6, t);
    add(box(2.6, 0.9, 0.12), col('#2a2a40'), 0, 1.4, -0.8, t); for (let k = 0; k < 6; k++) add(cyl(0.12, 0.12, 0.26, 12), col(['#f4c542', '#e63946', '#3fa66b'][k % 3]), -1.0 + k * 0.4, 2.1, -0.7, t);
    add(box(1.0, 0.8, 0.7), col('#6e6a66'), -1.0, 0.4, -0.3, t); add(cyl(0.26, 0.3, 0.44, 18), toon({ color: '#d6dae0', metalness: 0.7, roughness: 0.3 }), -1.0, 1.02, -0.3, t);
    A.tnSteam = []; for (let i = 0; i < 5; i++) A.tnSteam.push(add(sph(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.4, depthWrite: false }), -1.0, 1.4, -0.3, t, { cast: false }));
    for (let k = 0; k < 6; k++) add(cyl(0.05, 0.04, 0.12, 10), toon({ color: '#f7f2e4', roughness: 0.2 }), 0.2 + k * 0.17, 1.17, 0.55, t);
    add(cyl(0.2, 0.2, 0.7, 14), col('#c53b32'), 1.25, 0.35, -0.55, t);
    for (const x of [-0.6, 0.4]) add(cyl(0.22, 0.2, 0.45, 12), col('#7a5a3a'), x, 0.22, 1.5, t);
    signBox(t, 1.8, 0.5, 0.06, 0, 2.35, 1.1, (c, w, h) => { c.fillStyle = '#f4c542'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a2418'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8); c.fillStyle = '#fff6dd'; for (const cx of [150, 256, 362]) { c.beginPath(); c.moveTo(cx - 30, 40); c.lineTo(cx + 30, 40); c.lineTo(cx + 22, 118); c.lineTo(cx - 22, 118); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#b8682c'; c.fillRect(cx - 26, 60, 52, 52); c.fillStyle = '#fff6dd'; } }, '#3a2418'); }
  // ---------- auto-rickshaw (left) ----------
  { const a = new THREE.Group(); a.position.set(-2.5, 0, 0.8); a.rotation.y = 0.35; g.add(a);
    add(box(1.35, 0.7, 2.2), col('#f4c542'), 0, 0.75, 0, a); add(box(1.3, 0.12, 1.6), col('#222'), 0, 1.85, -0.2, a); const cn = add(new THREE.CylinderGeometry(0.66, 0.66, 1.6, 16, 1, false, 0, Math.PI), col('#1f1f26'), 0, 1.2, -0.2, a); cn.rotation.z = Math.PI / 2; cn.rotation.y = Math.PI / 2; cn.scale.set(0.9, 1, 1);
    add(box(1.3, 0.9, 0.06), toon({ color: '#9ad4ff', transparent: true, opacity: 0.55 }), 0, 1.45, 0.95, a); add(sph(0.14, 10, 8), toon({ color: '#fff3b0', emissive: '#ffd060' }), 0, 0.85, 1.1, a);
    for (const [x, z] of [[-0.6, -0.8], [0.6, -0.8], [0, 0.95]]) { const w = add(cyl(0.3, 0.3, 0.16, 18), col('#1b1b1b'), x, 0.3, z, a); w.rotation.z = Math.PI / 2; } }
  // ---------- palms, banana plants, wires, bunting ----------
  const palm = (x, z, h) => { const tr = add(cyl(0.16, 0.26, h, 8), col('#8a6a45'), x, h / 2, z, g); tr.rotation.z = (R() - 0.5) * 0.12; for (let i = 0; i < 9; i++) { const f = add(box(0.35, 0.05, 3.2), col(i % 2 ? '#3e8a3a' : '#4aa044'), x + Math.cos(i * 0.7) * 1.2, h + 0.1, z + Math.sin(i * 0.7) * 1.2, g); f.rotation.y = -i * 0.7 + Math.PI / 2; f.rotation.z = 0.0; f.rotation.x = -0.4; f.rotation.order = 'YXZ'; } };
  [[-5.4, 7, 8], [5.6, 8.5, 9], [-5.8, -6, 10], [5.8, -9, 9], [-5.6, -20, 10], [5.6, -24, 11]].forEach(([x, z, h]) => palm(x, z, h));
  for (const [x, z] of [[-3.2, 5.5], [5.4, 5.8], [-3.6, -4]]) for (let i = 0; i < 5; i++) { const l = add(box(0.5, 0.04, 1.8), col('#5cb04a'), x + Math.cos(i * 1.26) * 0.7, 1.0, z + Math.sin(i * 1.26) * 0.7, g); l.rotation.y = -i * 1.26 + Math.PI / 2; l.rotation.x = -0.7; l.rotation.order = 'YXZ'; }
  for (const x of [-4.2, 4.2]) add(cyl(0.1, 0.13, 8, 8), col('#6b6b72'), x, 4, -6, g); add(box(9, 0.12, 0.12), col('#5a4a3a'), 0, 7.4, -6, g);
  for (const dy of [0, 0.35]) { const w = add(cyl(0.012, 0.012, 8.6, 4), col('#222'), 0, 7.2 - dy, -6, g, { cast: false }); w.rotation.z = Math.PI / 2; }
  A.tnFlags = [];
  for (const z of [-2, -13, -22]) for (let k = 0; k < 16; k++) { const t = (k + 0.5) / 16, x = -6.2 + t * 12.4, y = 6.3 - Math.sin(t * Math.PI) * 0.8; const f = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.42, 3), toon({ color: ['#e63946', '#f4c542', '#2fb3a8', '#4a8ae8', '#f06a8c', '#7ac14a'][k % 6] })); f.position.set(x, y - 0.2, z); f.rotation.x = Math.PI; f.castShadow = true; g.add(f); A.tnFlags.push({ m: f, k, y0: y - 0.2 }); }
  for (const z of [-2, -13, -22]) { for (let k = 0; k < 14; k++) { const t = (k + 0.5) / 14, x = -6 + t * 12; add(sph(0.12, 8, 6), col(k % 2 ? '#ff9a1f' : '#ffd23a'), x, 5.9 - Math.sin(t * Math.PI) * 0.7, z + 0.1, g, { cast: false }); } }
  // ---------- golden-hour light shafts through the haze (additive-looking quads, no ink) ----------
  for (let i = 0; i < 7; i++) { const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.8 + R() * 2.2, 22), new THREE.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0.09 + R() * 0.05, depthWrite: false, side: THREE.DoubleSide, fog: false })); sh.position.set(-5 + i * 1.7, 10, -8 - i * 5); sh.rotation.z = 0.25 - i * 0.07; sh.userData.ndSkip = true; sh.renderOrder = 1; g.add(sh); }
  A.tnDust = []; for (let i = 0; i < 70; i++) A.tnDust.push(add(sph(0.03, 5, 4), new THREE.MeshBasicMaterial({ color: '#ffe8b8', transparent: true, opacity: 0.6, depthWrite: false }), 0, 1, 0, g, { cast: false }));
  A.tnDust.forEach((d) => { d.userData.ndSkip = true; });
}
