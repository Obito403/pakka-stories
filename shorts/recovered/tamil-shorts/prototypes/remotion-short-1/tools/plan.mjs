// Works out, for every shot, which surfaces are visible, how much overscan is needed and where to split long pans. Writes build/plan_v2.json.
import fs from 'fs';
globalThis.window = {};
const { SHOTS, camAt } = await import('../src/story.js'); const { SURFACES, layersFor } = await import('../src/surfaces.js');
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norm = (a) => { const n = Math.hypot(...a); return a.map((v) => v / n); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const basis = (c) => { const f = norm(sub(c.look, c.pos)), r = norm([-f[2], 0, f[0]]), u = cross(r, f); return { r, u, f }; };
const toCam = (c, P) => { const b = basis(c), d = sub(P, c.pos); return [dot(d, b.r), dot(d, b.u), dot(d, b.f)]; };
const fromCam = (c, X) => { const b = basis(c); return [0, 1, 2].map((i) => c.pos[i] + b.r[i] * X[0] + b.u[i] * X[1] + b.f[i] * X[2]); };
const clip = (poly, fn) => { const o = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], da = fn(a), db = fn(b); if (da >= 0) o.push(a); if (da * db < 0) { const t = da / (da - db); o.push(a.map((v, k) => v + (b[k] - v) * t)); } } return o; };
const visible = (rect, c) => { const th = Math.tan((c.fov * Math.PI) / 360), w = th * 0.5625; let p = rect.map((P) => toCam(c, P)); for (const fn of [(X) => X[2] - 0.1, (X) => X[0] + w * X[2], (X) => w * X[2] - X[0], (X) => X[1] + th * X[2], (X) => th * X[2] - X[1]]) { p = clip(p, fn); if (!p.length) return []; } return p.map((X) => fromCam(c, X)); };
const needOn = (pts, c0) => { const th = Math.tan((c0.fov * Math.PI) / 360); let n = 0; for (const P of pts) { const X = toCam(c0, P); if (X[2] < 0.05) return 99; n = Math.max(n, Math.abs(X[0]) / (X[2] * th * 0.5625), Math.abs(X[1]) / (X[2] * th)); } return n; };
const SET = { shop: 100, godown: 300 }, world = (sc, r) => r.map((p) => [p[0] + SET[sc], p[1], p[2]]);
const corners = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
const nodalNeed = (c0, c1) => { const th = Math.tan((c1.fov * Math.PI) / 360), pts = corners.map(([a, b]) => fromCam(c1, [a * th * 0.5625, b * th, 1])); return needOn(pts, c0); };
const out = [], report = [];
for (const S of SHOTS) {
  const surfs = SURFACES[S.scene];
  const evalSeg = (a, b) => { const mid = Math.round((a + b) / 2), c0 = camAt(mid); let need = 0; const seen = new Set();
    for (let f = a; f <= b; f++) { const c1 = camAt(f);
      if (S.kind === 'nodal') need = Math.max(need, nodalNeed(c0, c1));
      for (const s of surfs) { const v = visible(world(S.scene, s.rect), c1); if (v.length) { seen.add(s.name); if (S.kind === 'track') need = Math.max(need, needOn(v, c0)); } } }
    return { a, b, mid, need, seen }; };
  const split = (a, b, o) => { const e = evalSeg(a, b); if (e.need > 1.45 && b - a > 6 && S.kind === 'nodal') { const m = Math.floor((a + b) / 2); split(a, m, o); split(m + 1, b, o); } else o.push(e); };
  const segs = []; split(S.a, S.b, segs);
  const need = Math.max(...segs.map((s) => s.need)), overscan = Math.max(1.15, Math.ceil(need * 1.03 * 10) / 10), seen = new Set(segs.flatMap((s) => [...s.seen]));
  const layers = layersFor(S.scene, S.kind).filter((l) => l.surfs.some((n) => seen.has(n))).filter((l) => !(l.name.startsWith('basket') && S.b / 30 < 30.4));
  out.push({ id: S.id, scene: S.scene, kind: S.kind, overscan, segs: segs.map(({ a, b, mid }) => ({ a, b, mid })), layers });
  report.push(`${S.id.padEnd(9)} ${S.kind.padEnd(5)} need ${need.toFixed(2)} -> ${overscan.toFixed(1)}x  segs ${segs.length}  layers ${layers.length}`);
}
fs.mkdirSync('build', { recursive: true }); fs.writeFileSync('build/plan_v2.json', JSON.stringify(out, null, 1)); console.log(report.join('\n'));
const n = out.reduce((m, s) => m + s.segs.length * s.layers.length, 0); console.log('total plates', n);
