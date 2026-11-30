// QA: overlay vs faces, safe area, overlay scale. Usage: node qa.mjs   (0 violations required before any final render)
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve('.');
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise((r) => srv.on('listening', r));
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message)); pg.on('console', (m) => { if (m.type() === 'error') console.log('PAGE', m.text()); });
await pg.goto(`http://localhost:${srv.address().port}/qa.html`); await pg.waitForFunction(() => window.QA, null, { timeout: 120000 });
const QA = await pg.evaluate(() => window.QA); await b.close(); srv.close();
const ranges = (pred) => { const o = []; let s = null; QA.forEach((r, i) => { if (pred(r)) { if (s === null) s = i; } else if (s !== null) { o.push([s, i - 1]); s = null; } }); if (s !== null) o.push([s, QA.length - 1]); return o.map(([a, z]) => `${(a / 30).toFixed(2)}-${((z + 1) / 30).toFixed(2)}s`); };
const face = ranges((r) => r.faceOverlapPx > 40), safe = ranges((r) => r.bbox && (r.bbox[0] < 60 || r.bbox[2] > 1020 || r.bbox[1] < 150 || r.bbox[3] > 1560)), small = ranges((r) => r.n > 0 && r.k < 0.6);
console.log('frames', QA.length);
console.log('face-overlap violations (>40px):', face.length ? face.join(', ') : 'NONE');
console.log('safe-area violations:', safe.length ? safe.join(', ') : 'NONE');
console.log('overlay scaled below 0.6 (too cramped):', small.length ? small.join(', ') : 'NONE');
console.log('min scale', Math.min(...QA.filter((r) => r.n).map((r) => r.k)).toFixed(2));
fs.writeFileSync('work/qa_overlay.json', JSON.stringify(QA));
