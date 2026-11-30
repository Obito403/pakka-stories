// Bakes the 3D world into transparent depth-layer plates (+ prop sprites) with the ORIGINAL engine copy in ./engine.
// Usage: node tools/bake.mjs <shotIds comma list | all> [--sprites]
// Output: public/plates/<shot>_L<n>.(jpg|png), public/plates/manifest.json, public/sprites/*.png
import { chromium } from '~/.claude/skills/pakka-stories-cartoon-short/kit/runtime/node_modules/playwright/index.mjs';
import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve('engine'), outP = path.resolve('public/plates'), outS = path.resolve('public/sprites');
const want = (process.argv[2] || 'all').split(','), sprites = process.argv.includes('--sprites');
fs.mkdirSync(outP, { recursive: true }); fs.mkdirSync(outS, { recursive: true });
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise((r) => srv.on('listening', r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 1350, height: 2400 } });
pg.on('pageerror', (e) => console.log('ERR', e.message)); pg.on('console', (m) => { if (m.type() === 'error') console.log('PAGE', m.text()); });
await pg.goto(`http://localhost:${srv.address().port}/index.html?w=1350`);
await pg.waitForFunction(() => window.ready || window.err, null, { timeout: 180000 });
const shots = await pg.evaluate(async () => { const s = await import('./story.js'); return s.SHOTS.map((x) => ({ id: x.id, a: x.a, b: x.b, scene: x.scene })); });
const manifestPath = path.join(outP, 'manifest.json'); const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
const t0 = Date.now(); let nPlates = 0;
for (const sh of shots) {
  if (!(want.includes('all') || want.includes(sh.id))) continue;
  const mid = Math.round((sh.a + sh.b) / 2), layers = [];
  for (let L = 0; L < 3; L++) {
    if (sh.scene !== 'shop' && L > 0) continue;
    const r = await pg.evaluate(([f, L]) => { window.OVERSCAN = 1.25; window.BAKE = { layer: L }; window.renderFrame(f); window.BAKE = null;
      const cv = document.getElementById('c'), t = document.createElement('canvas'); t.width = cv.width / 8; t.height = cv.height / 8; const g = t.getContext('2d'); g.drawImage(cv, 0, 0, t.width, t.height); const d = g.getImageData(0, 0, t.width, t.height).data; let cov = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 12) cov++;
      const full = cov / (d.length / 4) > 0.985;
      return { cov: cov / (d.length / 4), full, url: cv.toDataURL(full ? 'image/jpeg' : 'image/png', 0.93), cam: window.__lastCam }; }, [mid, L]);
    if (r.cov < 0.0005) continue;
    const file = `${sh.id}_L${L}.${r.full ? 'jpg' : 'png'}`; fs.writeFileSync(path.join(outP, file), Buffer.from(r.url.split(',')[1], 'base64'));
    layers.push({ layer: L, file, coverage: +r.cov.toFixed(3) }); nPlates++; manifest[sh.id] = { ...(manifest[sh.id] || {}), id: sh.id, a: sh.a, b: sh.b, scene: sh.scene, mid, cam: { pos: r.cam.pos, look: r.cam.look, fov: r.cam.fov }, overscan: 1.25, plate: [1350, 2400], layers };
    console.log(`${sh.id} L${L} -> ${file} (coverage ${(r.cov * 100).toFixed(1)}%) ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
}
if (sprites) for (const name of ['packA']) {
  const url = await pg.evaluate((n) => { window.OVERSCAN = null; window.SPRITE = { name: n, fov: 12 }; window.renderFrame(60); window.SPRITE = null; return document.getElementById('c').toDataURL('image/png'); }, name);
  fs.writeFileSync(path.join(outS, `${name}_raw.png`), Buffer.from(url.split(',')[1], 'base64')); console.log('sprite', name);
}
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 1));
console.log(`baked ${nPlates} plates in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
await b.close(); srv.close();
