// @ts-nocheck
// Planar homography between the camera a plate was baked from and the camera of the current frame (pinhole model, same
// conventions as story.js proj(): x right, y up, z forward; pixel v grows downward). Used as CSS matrix3d.
const sub = (a, b) => a.map((v, i) => v - b[i]);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => { const n = Math.hypot(a[0], a[1], a[2]); return a.map((v) => v / n); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const basis = (cam) => { const fwd = norm(sub(cam.look, cam.pos)); const r = norm([-fwd[2], 0, fwd[0]]); const u = cross(r, fwd); return { r, u, fwd }; };
const mul = (A, B) => A.map((row) => [0, 1, 2].map((j) => row[0] * B[0][j] + row[1] * B[1][j] + row[2] * B[2][j]));
export const depthOf = (cam, P) => dot(sub(P, cam.pos), basis(cam).fwd);
/** H maps plate pixels (plate of size pw x ph baked with focal = 960/tan(fov/2)) to output pixels (1080x1920) for scene content at depth d (from the plate camera). */
export const plateH = (cam0, cam1, d, pw = 1350, ph = 2400) => {
  const b0 = basis(cam0), b1 = basis(cam1), R0 = [b0.r, b0.u, b0.fwd], R1 = [b1.r, b1.u, b1.fwd];
  const R = [0, 1, 2].map((i) => [0, 1, 2].map((j) => dot(R1[i], R0[j])));
  const t = [0, 1, 2].map((i) => dot(R1[i], sub(cam0.pos, cam1.pos)));
  const M = R.map((row, i) => [row[0] * d, row[1] * d, row[2] * d + t[i]]);
  const f0 = 960 / Math.tan((cam0.fov * Math.PI) / 360), f1 = 960 / Math.tan((cam1.fov * Math.PI) / 360);
  const K1 = [[f1, 0, 540], [0, -f1, 960], [0, 0, 1]];
  const K0i = [[1 / f0, 0, -(pw / 2) / f0], [0, -1 / f0, (ph / 2) / f0], [0, 0, 1]];
  const H = mul(K1, mul(M, K0i)); const s = H[2][2];
  return H.map((r) => r.map((v) => v / s));
};
export const matrix3d = (h) => `matrix3d(${h[0][0]},${h[1][0]},0,${h[2][0]},${h[0][1]},${h[1][1]},0,${h[2][1]},0,0,1,0,${h[0][2]},${h[1][2]},0,${h[2][2]})`;
/** Exact plane homography: world plane N.P = D as seen from cam0 (the plate) mapped into cam1 (this frame). Offset (ox, oy) = where the cropped image sits inside the plate. */
export const planeH = (cam0, cam1, N, D, pw, ph, ox = 0, oy = 0) => {
  const b0 = basis(cam0), b1 = basis(cam1), R0 = [b0.r, b0.u, b0.fwd], R1 = [b1.r, b1.u, b1.fwd];
  const R = [0, 1, 2].map((i) => [0, 1, 2].map((j) => dot(R1[i], R0[j])));
  const t = [0, 1, 2].map((i) => dot(R1[i], sub(cam0.pos, cam1.pos)));
  const moved = Math.hypot(t[0], t[1], t[2]) > 1e-6, n0 = R0.map((r) => dot(r, N)), d0 = D - dot(N, cam0.pos);
  const M = R.map((row, i) => row.map((v, j) => v + (moved ? (t[i] * n0[j]) / d0 : 0)));
  const f0 = 960 / Math.tan((cam0.fov * Math.PI) / 360), f1 = 960 / Math.tan((cam1.fov * Math.PI) / 360);
  const K1 = [[f1, 0, 540], [0, -f1, 960], [0, 0, 1]], K0i = [[1 / f0, 0, -(pw / 2) / f0], [0, -1 / f0, (ph / 2) / f0], [0, 0, 1]], T = [[1, 0, ox], [0, 1, oy], [0, 0, 1]];
  const H = mul(K1, mul(M, mul(K0i, T))); const s = H[2][2]; return H.map((r) => r.map((v) => v / s));
};
