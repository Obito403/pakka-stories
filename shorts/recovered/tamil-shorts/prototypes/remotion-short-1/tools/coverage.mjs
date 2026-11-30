// For every shot: how much larger than 1080x1920 must a plate be so the camera never looks outside it?
// Uses the same homography maths as src/geo.ts. Writes build/coverage.json {shotId: neededOverscan}.
import fs from 'fs';
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norm = (a) => { const n = Math.hypot(...a); return a.map((v) => v / n); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const basis = (c) => { const fwd = norm(sub(c.look, c.pos)); const r = norm([-fwd[2], 0, fwd[0]]); return { r, u: cross(r, fwd), fwd }; };
const inv3 = (m) => { const [[a, b, c], [d, e, f], [g, h, i]] = m, A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g, det = a * A + b * B + c * C;
  return [[A / det, -(b * i - c * h) / det, (b * f - c * e) / det], [B / det, (a * i - c * g) / det, -(a * f - c * d) / det], [C / det, -(a * h - b * g) / det, (a * e - b * d) / det]]; };
const mul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const H = (c0, c1, d) => { const b0 = basis(c0), b1 = basis(c1), R0 = [b0.r, b0.u, b0.fwd], R1 = [b1.r, b1.u, b1.fwd];
  const R = [0, 1, 2].map((i) => [0, 1, 2].map((j) => dot(R1[i], R0[j]))), t = [0, 1, 2].map((i) => dot(R1[i], sub(c0.pos, c1.pos)));
  const M = R.map((row, i) => [row[0] * d, row[1] * d, row[2] * d + t[i]]), f0 = 960 / Math.tan((c0.fov * Math.PI) / 360), f1 = 960 / Math.tan((c1.fov * Math.PI) / 360);
  return mul([[f1, 0, 540], [0, -f1, 960], [0, 0, 1]], mul(M, [[1 / f0, 0, -540 / f0], [0, -1 / f0, 960 / f0], [0, 0, 1]])); };
const story = await import('../src/story.js'); const man = JSON.parse(fs.readFileSync('public/plates/manifest.json', 'utf8'));
const REF = { shop: [[0, 1.6, -2.9], [0, 1.0, 0.2], [0, 0.2, 1.8]], godown: [[0, 1.5, -6]] }, SET = { shop: 100, godown: 300 };
const out = {};
for (const [id, m] of Object.entries(man)) {
  const c0 = { pos: m.cam.pos, look: m.cam.look, fov: m.cam.fov }; let need = 1;
  for (let f = m.a; f <= m.b; f += 2) { const C = story.camAt(f); const c1 = { pos: C.pos, look: C.look, fov: C.fov };
    for (const L of m.layers.map((l) => l.layer)) { const ref = REF[m.scene][L], d = dot(sub([SET[m.scene] + ref[0], ref[1], ref[2]], c0.pos), basis(c0).fwd), Hi = inv3(H(c0, c1, d));
      for (const [x, y] of [[0, 0], [1080, 0], [1080, 1920], [0, 1920]]) { const p = [Hi[0][0] * x + Hi[0][1] * y + Hi[0][2], Hi[1][0] * x + Hi[1][1] * y + Hi[1][2], Hi[2][0] * x + Hi[2][1] * y + Hi[2][2]]; const u = p[0] / p[2] - 540, v = p[1] / p[2] - 960; need = Math.max(need, Math.abs(u) / 540, Math.abs(v) / 960); } } }
  out[id] = +(need * 1.04).toFixed(2);
}
fs.mkdirSync('build', { recursive: true }); fs.writeFileSync('build/coverage.json', JSON.stringify(out, null, 1));
console.log(Object.entries(out).map(([k, v]) => `${k}:${v}`).join('  '));
