// Bakes per-surface plates from build/plan_v2.json with the engine copy in ./engine. Writes public/plates2/*, public/plates2/manifest.json.
// Usage: node tools/bake2.mjs [shotIds comma list]   (no argument = every shot; existing entries of other shots are kept)
import { chromium } from '~/.claude/skills/pakka-stories-cartoon-short/kit/runtime/node_modules/playwright/index.mjs';
import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve('engine'), out = path.resolve('public/plates2'); fs.mkdirSync(out, { recursive: true });
const only = (process.argv[2] || '').split(',').filter(Boolean), plan = JSON.parse(fs.readFileSync('build/plan_v2.json', 'utf8')).filter((p) => !only.length || only.includes(p.id));
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise((r) => srv.on('listening', r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const mp = path.join(out, 'manifest.json'), manifest = fs.existsSync(mp) ? JSON.parse(fs.readFileSync(mp, 'utf8')) : {};
const groups = {}; for (const p of plan) (groups[p.overscan] ||= []).push(p);
const t0 = Date.now(); let n = 0;
for (const [S, items] of Object.entries(groups)) {
  const w = Math.round(1080 * S), h = Math.round((w * 16) / 9), pg = await b.newPage({ viewport: { width: w, height: h } });
  pg.on('pageerror', (e) => console.log('ERR', e.message)); pg.on('console', (m) => { if (m.type() === 'error') console.log('PAGE', m.text()); });
  await pg.goto(`http://localhost:${srv.address().port}/index.html?w=${w}`); await pg.waitForFunction(() => window.ready || window.err, null, { timeout: 180000 });
  for (const it of items) { for (const k of Object.keys(manifest)) if (manifest[k].id === it.id) delete manifest[k];
    for (let i = 0; i < it.segs.length; i++) { const sg = it.segs[i], key = `${it.id}_s${i}`, layers = []; let cam;
      for (const l of it.layers) {
        const r = await pg.evaluate(([f, surfs, S]) => { window.OVERSCAN = +S; window.BAKE = { surfs }; window.renderFrame(f); window.BAKE = null;
          const cv = document.getElementById('c'), W = cv.width, H = cv.height, t = document.createElement('canvas'); t.width = W / 4 | 0; t.height = H / 4 | 0; const g = t.getContext('2d', { willReadFrequently: true }); g.drawImage(cv, 0, 0, t.width, t.height); const d = g.getImageData(0, 0, t.width, t.height).data;
          let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, solid = true; for (let y = 0; y < t.height; y++) for (let x = 0; x < t.width; x++) { const a = d[(y * t.width + x) * 4 + 3]; if (a > 3) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } if (a < 250) solid = false; }
          if (x1 < 0) return { empty: true, cam: window.__lastCam };
          const X = Math.max(0, x0 * 4 - 8), Y = Math.max(0, y0 * 4 - 8), Wc = Math.min(W, x1 * 4 + 12) - X, Hc = Math.min(H, y1 * 4 + 12) - Y, c = document.createElement('canvas'); c.width = Wc; c.height = Hc; c.getContext('2d').drawImage(cv, -X, -Y);
          return { x: X, y: Y, w: Wc, h: Hc, solid, url: c.toDataURL(solid ? 'image/jpeg' : 'image/png', 0.93), cam: window.__lastCam, counts: window.__bakeCount }; }, [sg.mid, l.surfs, S]);
        cam = r.cam; if (r.empty) continue; const file = `${key}_${l.name}.${r.solid ? 'jpg' : 'png'}`; fs.writeFileSync(path.join(out, file), Buffer.from(r.url.split(',')[1], 'base64')); n++;
        layers.push({ name: l.name, slot: l.slot, z: l.z, N: l.N, D: l.D, file, x: r.x, y: r.y, w: r.w, h: r.h });
        console.log(`${key} ${l.name} ${r.w}x${r.h} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
      }
      manifest[key] = { id: it.id, a: sg.a, b: sg.b, scene: it.scene, kind: it.kind, mid: sg.mid, cam: { pos: cam.pos, look: cam.look, fov: cam.fov }, plate: [w, h], overscan: +S, layers };
      fs.writeFileSync(mp, JSON.stringify(manifest, null, 1));
    } }
  await pg.close();
}
console.log(`baked ${n} plates in ${((Date.now() - t0) / 1000).toFixed(1)} s`); await b.close(); srv.close();
