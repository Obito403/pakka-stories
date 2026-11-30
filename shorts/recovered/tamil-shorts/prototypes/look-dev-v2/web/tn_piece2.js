// ===== LOOK-DEV SET v2: Tamil Nadu temple street at golden hour — detail pass (painted bump-mapped surfaces, contact shadows, soft shafts) =====
{
  const g = mkSet('tn', 500), R = P.rng(77);
  // ---------- helpers ----------
  const paint = (fn, w, h, rx = 1, ry = 1, bump = 1.2, extra = {}) => { const [c, cx] = cvs(w, h); fn(cx, w, h); const t = P.tex(c, rx, ry); return toon({ map: t, bumpMap: t, bumpScale: bump, color: '#ffffff', ...extra }); };
  const shade = (c, w, h, base, seed, grime = 0.5, streak = 0.5) => { const r = P.rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '40,20,10'},${0.03 + r() * 0.07})`; c.beginPath(); c.ellipse(r() * w, r() * h, 6 + r() * 30, 4 + r() * 22, r() * 3, 0, 7); c.fill(); }
    for (let i = 0; i < 26 * streak; i++) { const x = r() * w, gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(60,40,20,0)'); gr.addColorStop(0.5, `rgba(60,40,20,${0.08 + r() * 0.1})`); gr.addColorStop(1, 'rgba(60,40,20,0)'); c.fillStyle = gr; c.fillRect(x, 0, 2 + r() * 5, h); }
    const gb = c.createLinearGradient(0, h * 0.7, 0, h); gb.addColorStop(0, 'rgba(50,30,15,0)'); gb.addColorStop(1, `rgba(50,30,15,${0.35 * grime})`); c.fillStyle = gb; c.fillRect(0, h * 0.7, w, h * 0.3); };
  const wallMat = (base, seed) => paint((c, w, h) => { shade(c, w, h, base, seed); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, h * 0.74, w, 5); c.fillStyle = 'rgba(30,20,10,.28)'; c.fillRect(0, h * 0.78, w, h * 0.22); const r = P.rng(seed + 1); for (let i = 0; i < 3; i++) { c.fillStyle = '#b4623a'; const x = r() * w * 0.8, y = r() * h * 0.5 + h * 0.2; for (let k = 0; k < 14; k++) c.fillRect(x + (k % 5) * 16 + (Math.floor(k / 5) % 2) * 8, y + Math.floor(k / 5) * 9, 14, 7); } }, 256, 256, 2, 2, 1.4);
  const blob = (parent, x, y, z, sx, sz, op = 0.5) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: op, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.userData.ndSkip = true; m.renderOrder = 1; parent.add(m); return m; };
  const shaftTex = (() => { const [c, cx] = cvs(64, 256); const gv = cx.createLinearGradient(0, 0, 0, 256); gv.addColorStop(0, 'rgba(255,255,255,0)'); gv.addColorStop(0.35, 'rgba(255,255,255,1)'); gv.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gv; cx.fillRect(0, 0, 64, 256); cx.globalCompositeOperation = 'destination-in'; const gh = cx.createLinearGradient(0, 0, 64, 0); gh.addColorStop(0, 'rgba(0,0,0,0)'); gh.addColorStop(0.5, 'rgba(0,0,0,1)'); gh.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = gh; cx.fillRect(0, 0, 64, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const gold = toon({ color: '#f2b134', emissive: '#6a3f00', metalness: 0.6, roughness: 0.32 });
  const steel = toon({ color: '#d6dae0', metalness: 0.75, roughness: 0.28 });
  // ---------- ground ----------
  const cobble = paint((c, w, h) => { c.fillStyle = '#a98a5c'; c.fillRect(0, 0, w, h); const r = P.rng(5); for (let i = 0; i < 380; i++) { c.fillStyle = `hsl(${26 + r() * 16},${28 + r() * 22}%,${34 + r() * 30}%)`; c.beginPath(); c.ellipse(r() * w, r() * h, 9 + r() * 15, 7 + r() * 10, r() * 3, 0, 7); c.fill(); c.strokeStyle = 'rgba(40,25,10,.5)'; c.lineWidth = 2; c.stroke(); } }, 512, 512, 22, 22, 2.2, { roughness: 0.97 });
  const gp = add(new THREE.PlaneGeometry(160, 160), cobble, 0, 0, -30, g, { cast: false }); gp.rotation.x = -Math.PI / 2;
  const asph = paint((c, w, h) => { c.fillStyle = '#4b4651'; c.fillRect(0, 0, w, h); const r = P.rng(6); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(${80 + r() * 70},${76 + r() * 60},${86 + r() * 60},.3)`; c.fillRect(r() * w, r() * h, 2 + r() * 5, 2 + r() * 5); } for (let i = 0; i < 6; i++) { c.strokeStyle = 'rgba(20,16,24,.5)'; c.lineWidth = 2; c.beginPath(); let x = r() * w, y = 0; c.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - 0.5) * 40; y += 32; c.lineTo(x, y); } c.stroke(); } }, 256, 256, 3, 30, 1.0, { roughness: 0.9 });
  const rd = add(new THREE.PlaneGeometry(6.4, 120), asph, 0, 0.01, -40, g, { cast: false }); rd.rotation.x = -Math.PI / 2;
  const kerbM = paint((c, w, h) => { shade(c, w, h, '#d6c49a', 12, 0.4, 0.2); }, 128, 128, 40, 1, 1.0);
  for (const s of [-1, 1]) { add(box(2.4, 0.18, 120), kerbM, s * 4.6, 0.09, -40, g); add(box(0.2, 0.2, 120), col('#c2ad7c'), s * 3.35, 0.1, -40, g); blob(g, s * 3.2, 0.012, -40, 0.7, 120, 0.4); }
  for (let z = 10; z > -80; z -= 5) add(box(0.14, 0.012, 2.2), col('#f1ead8'), 0, 0.02, z, g, { cast: false });
  for (let i = 0; i < 70; i++) { const p = add(sph(0.07 + R() * 0.05, 6, 4), col(['#ff9a1f', '#ffd23a', '#e63a8c', '#fffaf0'][i % 4]), (R() - 0.5) * 9, 0.04, 8 - R() * 30, g, { cast: false }); p.scale.y = 0.3; }
  // kolam (rice-flour pattern) on the road in front of the tea kadai
  { const kt = (() => { const [c, cx] = cvs(256, 256); cx.strokeStyle = '#fffaf0'; cx.fillStyle = '#fffaf0'; cx.lineWidth = 5; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) if ((i + j) % 2 === 0 && Math.abs(i) + Math.abs(j) <= 4) { cx.beginPath(); cx.arc(128 + i * 24, 128 + j * 24, 4, 0, 7); cx.fill(); } cx.lineWidth = 4; for (let k = 1; k <= 3; k++) { cx.beginPath(); for (let a = 0; a <= 6.3; a += 0.05) { const rr = k * 26 * (1 + 0.25 * Math.sin(a * 4)); const x = 128 + rr * Math.cos(a), y = 128 + rr * Math.sin(a); a === 0 ? cx.moveTo(x, y) : cx.lineTo(x, y); } cx.closePath(); cx.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const k = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: kt, transparent: true, opacity: 0.85, depthWrite: false })); k.rotation.x = -Math.PI / 2; k.position.set(2.4, 0.025, 6.2); k.userData.ndSkip = true; k.renderOrder = 1; g.add(k); }
  // ---------- temple gopuram ----------
  const GPm = new THREE.Group(); GPm.position.set(-2, 0, -42); g.add(GPm);
  const kavi = paint((c, w, h) => { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#f4ecd8' : '#c42d1d'; c.fillRect(i * w / 12, 0, w / 12, h); } const r = P.rng(8); for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(60,30,10,${0.04 + r() * 0.08})`; c.fillRect(r() * w, r() * h, 3 + r() * 10, 3 + r() * 20); } const gg = c.createLinearGradient(0, h * 0.6, 0, h); gg.addColorStop(0, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(40,20,10,.4)'); c.fillStyle = gg; c.fillRect(0, h * 0.6, w, h * 0.4); }, 256, 128, 8, 1, 1.0);
  const stoneM = paint((c, w, h) => { shade(c, w, h, '#d7c39a', 21, 0.5, 0.6); c.strokeStyle = 'rgba(80,60,30,.5)'; c.lineWidth = 2; for (let y = 0; y < h; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); for (let x = (y / 32 % 2) * 32; x < w; x += 64) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 32); c.stroke(); } } }, 256, 256, 4, 1, 1.6);
  const frieze = (seed) => paint((c, w, h) => { const r = P.rng(seed); c.fillStyle = '#d9a43e'; c.fillRect(0, 0, w, h); const n = 22; for (let i = 0; i < n; i++) { const x = i * w / n + 6; c.fillStyle = '#5a2a14'; c.fillRect(x - 2, 12, w / n - 8, h * 0.7); const col2 = ['#d9462f', '#2f8fd0', '#3fa66b', '#f4f0e0', '#8a3fd0', '#ff9f1f', '#e63a8c'][(r() * 7) | 0]; c.fillStyle = col2; c.fillRect(x + 3, h * 0.38, w / n - 16, h * 0.42); c.fillStyle = ['#f0c8a0', '#c9906a', '#e8b080'][(r() * 3) | 0]; c.beginPath(); c.arc(x + w / (2 * n) - 4, h * 0.3, 7, 0, 7); c.fill(); c.fillStyle = col2; c.fillRect(x + 4, h * 0.2, w / n - 18, 5); c.fillStyle = '#ffd23a'; c.fillRect(x + 1, 8, w / n - 12, 3); } c.fillStyle = 'rgba(60,30,10,.55)'; c.fillRect(0, h - 12, w, 12); c.fillStyle = 'rgba(255,230,160,.25)'; c.fillRect(0, 0, w, 6); }, 512, 112, 1, 1, 1.5);
  add(box(21, 3.8, 11.5), kavi, 0, 1.9, 0, GPm); add(box(21.8, 0.34, 12.3), stoneM, 0, 3.97, 0, GPm); add(box(22.4, 0.5, 13), stoneM, 0, 0.25, 0, GPm);
  add(box(3.2, 3.0, 0.5), col('#2a160c'), 0, 1.7, 5.7, GPm); for (let s = 0; s < 4; s++) add(box(5.4 - s * 0.5, 0.18, 1.0), stoneM, 0, 0.5 - s * 0.12, 6.4 + s * 0.45, GPm);
  for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { const px = sx * (3.0 + k * 1.9); add(cyl(0.4, 0.46, 3.2, 14), stoneM, px, 1.6, 6.6, GPm); add(box(1.0, 0.3, 1.0), stoneM, px, 3.3, 6.6, GPm); add(box(1.1, 0.25, 1.1), stoneM, px, 0.12, 6.6, GPm); }
  add(box(18, 0.4, 1.4), stoneM, 0, 3.7, 6.6, GPm);
  let gy = 4.1, gw = 17.6, gd = 9.6;
  for (let i = 0; i < 7; i++) {
    const h = 2.2; add(box(gw, h, gd), frieze(i + 3), 0, gy + h / 2, 0, GPm);
    const np = Math.max(4, Math.round(gw / 1.6)); for (let k = 0; k <= np; k++) add(box(0.34, h + 0.1, 0.4), stoneM, -gw / 2 + (k * gw) / np, gy + h / 2, gd / 2 + 0.12, GPm);
    add(box(gw + 1.0, 0.34, gd + 1.0), stoneM, 0, gy + h + 0.17, 0, GPm); add(box(gw + 0.6, 0.12, gd + 0.6), col('#b8431f'), 0, gy + h + 0.4, 0, GPm);
    for (let k = -4; k <= 4; k++) add(new THREE.ConeGeometry(0.26, 0.6, 8), gold, k * (gw + 0.8) / 9, gy + h + 0.72, gd / 2 + 0.38, GPm);
    for (const sx of [-1, 1]) { add(new THREE.ConeGeometry(0.34, 0.9, 8), gold, sx * (gw / 2 + 0.55), gy + h + 0.7, gd / 2 + 0.5, GPm); add(sph(0.16, 8, 6), gold, sx * (gw / 2 + 0.55), gy + h + 1.25, gd / 2 + 0.5, GPm); }
    gy += h + 0.5; gw *= 0.84; gd *= 0.84;
  }
  add(box(gw, 1.0, gd), stoneM, 0, gy + 0.5, 0, GPm);
  const vtex = paint((c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#e8b64a' : '#c42d1d'; c.fillRect(i * w / 16, 0, w / 16, h); } }, 256, 64, 1, 1, 0.8);
  const vault = add(new THREE.CylinderGeometry(gw * 0.46, gw * 0.46, gd * 1.12, 28), vtex, 0, gy + 1.0, 0, GPm); vault.rotation.x = Math.PI / 2;
  for (const sz of [-1, 1]) { const gb = add(new THREE.ConeGeometry(gw * 0.5, 1.5, 4), gold, 0, gy + 1.35, sz * gd * 0.56, GPm); gb.rotation.y = Math.PI / 4; gb.scale.set(1, 1, 0.12); }
  for (let k = -3; k <= 3; k++) { add(new THREE.ConeGeometry(0.3, 1.4, 10), gold, k * gw * 0.14, gy + 2.5 - Math.abs(k) * 0.07, 0, GPm); add(sph(0.18, 10, 8), gold, k * gw * 0.14, gy + 3.28 - Math.abs(k) * 0.07, 0, GPm); }
  for (const x of [-22, 21]) add(box(26, 3.4, 1.7), kavi, x, 1.7, -42, g);
  blob(g, -2, 0.012, -36, 26, 6, 0.35);
  // ---------- shopfronts ----------
  const wallCols = ['#2fb3a8', '#f06a8c', '#f4c542', '#7ac14a', '#4a8ae8', '#ff8a3c'];
  const wallMats = wallCols.map((c, i) => wallMat(c, 31 + i * 7));
  const awnCols = [['#d9462f', '#f6ecd2'], ['#2f6fa5', '#f6ecd2'], ['#3fa66b', '#fff3b0'], ['#8a3fd0', '#f6ecd2']];
  const shutter = paint((c, w, h) => { c.fillStyle = '#9aa0aa'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, y, w, 2); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, y + 5, w, 2); } }, 64, 128, 1, 1, 1.6, { metalness: 0.5, roughness: 0.5 });
  const shopfront = (x, z, side, i) => {
    const s = new THREE.Group(); s.position.set(x, 0.18, z); s.rotation.y = side * Math.PI / 2; g.add(s);
    const wi = (i * 2 + (side > 0 ? 1 : 0)) % wallCols.length, aw = awnCols[(i + (side > 0 ? 2 : 0)) % awnCols.length];
    add(box(5.4, 5.6, 5), wallMats[wi], 0, 2.8, 0, s);
    add(box(4.4, 2.6, 0.2), col('#2a1a14'), 0, 1.3, 2.45, s, { cast: false });
    if (i % 2) add(box(4.4, 1.3, 0.16), shutter, 0, 1.95, 2.55, s); else for (let k = 0; k < 6; k++) add(box(0.5, 0.06, 0.4), col('#7a5a3a'), 0, 0.5 + k * 0.32, 2.5 + 0.2, s).scale.set(7, 1, 1);
    add(box(5.8, 0.3, 5.6), col('#8a3b22'), 0, 5.7, 0.25, s); const rf = add(box(6.0, 0.2, 3.4), M.roof, 0, 6.15, 0.2, s); rf.rotation.x = 0.22; const rf2 = add(box(6.0, 0.2, 3.4), M.roof, 0, 6.15, -3.0, s); rf2.rotation.x = -0.22;
    const au = add(box(5.0, 0.1, 1.6), stripeMat(aw[0], aw[1], 12), 0, 2.9, 3.0, s); au.rotation.x = 0.28; for (const ax of [-2.4, 2.4]) { const po = add(cyl(0.04, 0.04, 0.9, 6), col('#5a4a3a'), ax, 2.45, 3.75, s); po.rotation.x = 0.0; }
    add(box(5.0, 0.9, 0.12), col('#fffaf0'), 0, 4.0, 2.55, s); signBox(s, 2.2, 0.62, 0.08, 0, 4.0, 2.62, (c, w, h) => { c.fillStyle = ['#e63946', '#2f8fd0', '#3fa66b', '#8a3fd0'][i % 4]; c.fillRect(0, 0, w, h); c.fillStyle = '#fff3b0'; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(110 + k * 146, h / 2, 40, 0, 7); c.fill(); } }, '#3a2418');
    for (const wx of [-1.7, 1.7]) { add(box(0.9, 1.3, 0.1), col('#1f1a2a'), wx, 4.6, 2.52, s, { cast: false }); add(box(1.1, 0.12, 0.55), col('#c9b88a'), wx, 3.92, 2.75, s); for (const k of [-1, 1]) add(box(0.06, 1.3, 0.1), col('#7a4a2a'), wx + k * 0.5, 4.6, 2.55, s); add(box(1.0, 0.5, 0.06), col('#a8c8e8'), wx, 5.0, 2.5, s, { cast: false }); }
    add(box(4.6, 0.08, 0.5), col('#6b4a2e'), 0, 1.0, 2.9, s);
    for (let k = 0; k < 9; k++) add(sph(0.17, 10, 8), col(['#ff9a1f', '#ffd23a', '#e63946', '#3fa66b'][(k + i) % 4]), -1.8 + k * 0.45, 1.2, 2.95, s);
    for (let k = 0; k < 3; k++) { const b = add(sph(0.24, 10, 8), col('#f4d03f'), -1.5 + k * 0.3, 2.4, 2.75, s); b.scale.set(0.5, 1.5, 0.5); } add(cyl(0.012, 0.012, 0.6, 4), col('#222'), -1.35, 2.7, 2.75, s);
    for (let k = 0; k < 12; k++) { const t = (k + 0.5) / 12; add(sph(0.075, 6, 5), col(k % 3 ? '#ff9a1f' : '#fffaf0'), -2.2 + t * 4.4, 2.75 - Math.sin(t * Math.PI) * 0.42, 3.55, s, { cast: false }); }
    const kind = i % 3; if (kind === 0) for (let k = 0; k < 5; k++) add(box(0.5, 0.4, 0.5), col(['#b88a56', '#c9a068'][k % 2]), 1.9 + (k % 2) * 0.3, 0.2 + Math.floor(k / 2) * 0.4, 3.3, s); else if (kind === 1) for (let k = 0; k < 4; k++) add(cyl(0.3, 0.27, 0.55, 12), col('#c9a87a'), 1.8 + (k % 2) * 0.55, 0.28 + Math.floor(k / 2) * 0.55, 3.3, s); else { for (let k = 0; k < 3; k++) add(cyl(0.22, 0.22, 0.8, 12), col('#c53b32'), 1.8 + k * 0.45, 0.4, 3.3, s); }
    blob(s, 0, 0.012, 3.6, 5.6, 1.6, 0.4);
  };
  [4, -3, -10, -17, -24, -31].forEach((z, i) => { shopfront(-7.3, z, 1, i); if (i > 0) shopfront(7.3, z - 1.5, -1, i + 3); });
  // ---------- tea kadai (hero stall) ----------
  { const t = new THREE.Group(); t.position.set(4.3, 0.18, 2.6); g.add(t);
    const thatch = paint((c, w, h) => { c.fillStyle = '#c9a24e'; c.fillRect(0, 0, w, h); const r = P.rng(9); for (let i = 0; i < 260; i++) { c.strokeStyle = `hsl(${38 + r() * 12},${45 + r() * 25}%,${34 + r() * 30}%)`; c.lineWidth = 2; c.beginPath(); c.moveTo(r() * w, 0); c.lineTo(r() * w + (r() - 0.5) * 20, h); c.stroke(); } }, 256, 256, 2, 1, 2.2, { roughness: 1 });
    for (const [x, z] of [[-1.6, -0.9], [1.6, -0.9], [-1.6, 0.9], [1.6, 0.9]]) add(cyl(0.08, 0.09, 2.7, 8), M.wood, x, 1.35, z, t);
    const th = add(box(4.0, 0.2, 2.8), thatch, 0, 2.78, 0, t); th.rotation.x = 0.16; for (let k = 0; k < 9; k++) add(box(0.04, 0.5, 0.04), col('#b08a3a'), -1.8 + k * 0.45, 2.55, 1.35, t).rotation.x = 0.2;
    const frontTex = paint((c, w, h) => { c.fillStyle = '#d63a2b'; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#f2b134' : '#d63a2b'; c.fillRect(i * w / 8, h * 0.72, w / 8, h * 0.18); } const r = P.rng(4); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.07})`; c.fillRect(r() * w, r() * h, 6 + r() * 18, 3 + r() * 6); } c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, 0, w, 6); }, 256, 128, 2, 1, 1.4);
    add(box(3.6, 1.05, 0.95), frontTex, 0, 0.52, 0.6, t); add(box(3.8, 0.1, 1.15), col('#f2b134'), 0, 1.1, 0.6, t); add(box(3.7, 0.06, 0.08), col('#7a3b1d'), 0, 1.16, 1.15, t);
    add(box(3.6, 2.3, 0.14), col('#17a79e'), 0, 1.5, -1.0, t); for (let k = 0; k < 3; k++) add(box(3.3, 0.06, 0.4), M.wood, 0, 1.55 + k * 0.5, -0.85, t);
    for (let r2 = 0; r2 < 3; r2++) for (let k = 0; k < 7; k++) add(cyl(0.11, 0.11, 0.24, 12), toon({ color: ['#f4c542', '#e63946', '#3fa66b', '#f6ecd2'][(k + r2) % 4], transparent: true, opacity: 0.92, roughness: 0.25 }), -1.35 + k * 0.45, 1.7 + r2 * 0.5, -0.82, t);
    add(box(1.1, 0.8, 0.8), col('#4a4750'), -1.1, 0.4, -0.35, t); add(box(0.8, 0.06, 0.5), col('#222'), -1.1, 0.83, -0.35, t); add(sph(0.1, 8, 6), toon({ color: '#ff8a1f', emissive: '#ff5a00' }), -1.2, 0.9, -0.3, t, { cast: false }); add(sph(0.09, 8, 6), toon({ color: '#ffb02a', emissive: '#ff7a00' }), -1.0, 0.9, -0.4, t, { cast: false });
    add(cyl(0.27, 0.32, 0.46, 20), steel, -1.1, 1.08, -0.35, t); add(cyl(0.12, 0.27, 0.12, 20), steel, -1.1, 1.36, -0.35, t); const sp = add(cyl(0.03, 0.06, 0.34, 8), steel, -0.82, 1.2, -0.35, t); sp.rotation.z = -0.9; const hd = add(new THREE.TorusGeometry(0.2, 0.025, 6, 14, Math.PI), col('#2a1a10'), -1.1, 1.35, -0.35, t); hd.rotation.y = Math.PI / 2;
    A.tnSteam = []; for (let i = 0; i < 5; i++) A.tnSteam.push(add(sph(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.4, depthWrite: false }), -1.1, 1.5, -0.35, t, { cast: false }));
    for (let k = 0; k < 6; k++) add(cyl(0.05, 0.04, 0.12, 10), toon({ color: '#f7f2e4', roughness: 0.2, transparent: true, opacity: 0.95 }), 0.2 + k * 0.17, 1.22, 0.55, t);
    add(box(0.6, 0.04, 0.4), col('#e9e3d0'), 0.5, 1.2, 0.95, t); add(cyl(0.2, 0.2, 0.7, 14), col('#c53b32'), 1.35, 0.35, -0.6, t); add(cyl(0.05, 0.05, 0.1, 8), col('#222'), 1.35, 0.75, -0.6, t);
    for (const [x, z] of [[-0.7, 1.7], [0.5, 1.8]]) { add(cyl(0.22, 0.2, 0.45, 12), col('#d9322a'), x, 0.22, z, t); add(cyl(0.24, 0.24, 0.05, 12), col('#a82018'), x, 0.46, z, t); blob(t, x, -0.16, z, 0.8, 0.8, 0.5); }
    add(box(0.5, 0.02, 0.35), col('#e8e2d0'), -0.2, 1.17, 0.9, t);
    signBox(t, 1.9, 0.52, 0.06, 0, 2.38, 1.35, (c, w, h) => { c.fillStyle = '#f4c542'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a2418'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8); c.fillStyle = '#fff6dd'; for (const cx of [150, 256, 362]) { c.beginPath(); c.moveTo(cx - 30, 40); c.lineTo(cx + 30, 40); c.lineTo(cx + 22, 118); c.lineTo(cx - 22, 118); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#b8682c'; c.fillRect(cx - 26, 60, 52, 52); c.fillStyle = '#fff6dd'; } }, '#3a2418');
    for (let k = 0; k < 8; k++) add(sph(0.06, 6, 5), toon({ color: '#fff3b0', emissive: '#ffcc40' }), -1.5 + k * 0.43, 2.55 - Math.sin((k / 7) * Math.PI) * 0.18, 1.3, t, { cast: false });
    blob(t, 0, -0.17, 0.3, 4.4, 3.2, 0.45); }
  // ---------- auto-rickshaw ----------
  { const a = new THREE.Group(); a.position.set(-2.5, 0, 0.8); a.rotation.y = 0.35; g.add(a);
    add(box(1.35, 0.7, 2.2), col('#f4c542'), 0, 0.75, 0, a); add(box(1.4, 0.12, 0.5), col('#f4c542'), 0, 1.15, 0.85, a); add(box(1.3, 0.12, 1.6), col('#202028'), 0, 1.88, -0.2, a); const cn = add(new THREE.CylinderGeometry(0.66, 0.66, 1.6, 16, 1, false, 0, Math.PI), col('#202028'), 0, 1.22, -0.2, a); cn.rotation.z = Math.PI / 2; cn.rotation.y = Math.PI / 2; cn.scale.set(0.9, 1, 1);
    add(box(1.3, 0.9, 0.06), toon({ color: '#9ad4ff', transparent: true, opacity: 0.5, roughness: 0.1 }), 0, 1.5, 0.98, a); add(sph(0.14, 10, 8), toon({ color: '#fff3b0', emissive: '#ffd060' }), 0, 0.85, 1.12, a); add(box(0.9, 0.25, 0.5), col('#2a2a2a'), 0, 0.68, -0.4, a);
    for (const [x, z] of [[-0.62, -0.8], [0.62, -0.8], [0, 0.95]]) { const w = add(cyl(0.3, 0.3, 0.16, 18), col('#171717'), x, 0.3, z, a); w.rotation.z = Math.PI / 2; const hub = add(cyl(0.12, 0.12, 0.18, 10), steel, x, 0.3, z, a); hub.rotation.z = Math.PI / 2; blob(a, x, 0.012, z, 0.7, 0.7, 0.55); }
    blob(a, 0, 0.012, 0, 1.9, 3.0, 0.4); }
  // ---------- palms, banana plants, wires, bunting ----------
  const palm = (x, z, h) => { const tr = add(cyl(0.15, 0.27, h, 10), paint((c, w, hh) => { c.fillStyle = '#8a6a45'; c.fillRect(0, 0, w, hh); for (let y = 0; y < hh; y += 10) { c.fillStyle = 'rgba(40,25,10,.4)'; c.fillRect(0, y, w, 3); } }, 64, 128, 1, 4, 1.5), x, h / 2, z, g); tr.rotation.z = (R() - 0.5) * 0.12; for (let i = 0; i < 11; i++) { const f = add(box(0.4, 0.05, 3.4), col(i % 2 ? '#3a8636' : '#4aa044'), x + Math.cos(i * 0.57) * 1.3, h + 0.1 - (i % 3) * 0.1, z + Math.sin(i * 0.57) * 1.3, g); f.rotation.y = -i * 0.57 + Math.PI / 2; f.rotation.x = -0.45; f.rotation.order = 'YXZ'; } for (let k = 0; k < 3; k++) add(sph(0.2, 8, 6), col('#6a8a2a'), x + (k - 1) * 0.22, h - 0.2, z, g); blob(g, x, 0.012, z, 1.4, 1.4, 0.45); };
  [[-5.4, 7, 8], [5.6, 9.5, 9], [-5.8, -6, 10], [5.8, -9, 9], [-5.6, -20, 10], [5.6, -24, 11]].forEach(([x, z, h]) => palm(x, z, h));
  for (const [x, z] of [[-3.2, 5.5], [5.4, 5.8], [-3.6, -4]]) { for (let i = 0; i < 6; i++) { const l = add(box(0.55, 0.04, 2.0), col(i % 2 ? '#52a844' : '#63b852'), x + Math.cos(i * 1.05) * 0.8, 1.05, z + Math.sin(i * 1.05) * 0.8, g); l.rotation.y = -i * 1.05 + Math.PI / 2; l.rotation.x = -0.75; l.rotation.order = 'YXZ'; } blob(g, x, 0.012, z, 1.8, 1.8, 0.4); }
  for (const x of [-4.2, 4.2]) { add(cyl(0.1, 0.13, 8, 8), col('#6b6b72'), x, 4, -6, g); blob(g, x, 0.012, -6, 0.8, 0.8, 0.5); } add(box(9, 0.12, 0.12), col('#5a4a3a'), 0, 7.4, -6, g);
  for (const dy of [0, 0.35]) { const w = add(cyl(0.012, 0.012, 8.6, 4), col('#222'), 0, 7.2 - dy, -6, g, { cast: false }); w.rotation.z = Math.PI / 2; }
  A.tnFlags = [];
  for (const z of [-2, -13, -22]) for (let k = 0; k < 16; k++) { const t = (k + 0.5) / 16, x = -6.2 + t * 12.4, y = 6.3 - Math.sin(t * Math.PI) * 0.8; const f = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.42, 3), toon({ color: ['#e63946', '#f4c542', '#2fb3a8', '#4a8ae8', '#f06a8c', '#7ac14a'][k % 6] })); f.position.set(x, y - 0.2, z); f.rotation.x = Math.PI; f.castShadow = true; g.add(f); A.tnFlags.push({ m: f, k, y0: y - 0.2 }); }
  for (const z of [-2, -13, -22]) for (let k = 0; k < 14; k++) { const t = (k + 0.5) / 14, x = -6 + t * 12; add(sph(0.12, 8, 6), col(k % 2 ? '#ff9a1f' : '#ffd23a'), x, 5.9 - Math.sin(t * Math.PI) * 0.7, z + 0.1, g, { cast: false }); }
  // ---------- soft golden-hour shafts (gradient-faded, additive) + dust ----------
  for (let i = 0; i < 7; i++) { const sh = new THREE.Mesh(new THREE.PlaneGeometry(2.4 + R() * 2.4, 24), new THREE.MeshBasicMaterial({ map: shaftTex, color: '#ffd9a0', transparent: true, opacity: 0.22 + R() * 0.12, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })); sh.position.set(-5 + i * 1.7, 10, -8 - i * 5); sh.rotation.z = 0.22 - i * 0.07; sh.userData.ndSkip = true; sh.renderOrder = 1; g.add(sh); }
  A.tnDust = []; for (let i = 0; i < 70; i++) A.tnDust.push(add(sph(0.03, 5, 4), new THREE.MeshBasicMaterial({ color: '#ffe8b8', transparent: true, opacity: 0.6, depthWrite: false }), 0, 1, 0, g, { cast: false }));
  A.tnDust.forEach((d) => { d.userData.ndSkip = true; });
}
