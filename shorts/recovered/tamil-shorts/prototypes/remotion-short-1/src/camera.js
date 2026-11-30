// Reusable Pakka Stories camera presets (set-local coordinates). Every preset is one purposeful move with one easing.
// nodal = camera position never changes (pan, tilt, zoom, follow): exact for every object at any depth.
// track = camera position moves (dolly, truck, crane): needs per-surface plates, see surfaces.js.
const clamp = (x) => Math.max(0, Math.min(1, x));
const sine = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t);
export const EASE = {
  cine: (t) => { t = clamp(t); return 0.65 * sine(t) + 0.35 * t; },          // never starts or stops dead inside a short shot
  settle: (t) => 1 - Math.pow(1 - clamp(t), 3),                              // fast start, soft landing (punch-ins on a beat)
  glide: (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); },// full stop at both ends (long moves)
};
const K = (pos, look, fov) => [pos, look, fov];
export const Cam = {
  zoom: (pos, look, fovA, fovB, ease = 'cine') => ({ kind: 'nodal', A: K(pos, look, fovA), B: K(pos, look, fovB), ease }),
  pan: (pos, lookA, lookB, fovA, fovB = fovA, ease = 'cine') => ({ kind: 'nodal', A: K(pos, lookA, fovA), B: K(pos, lookB, fovB), ease }),
  tilt: (pos, lookA, lookB, fov, ease = 'cine') => ({ kind: 'nodal', A: K(pos, lookA, fov), B: K(pos, lookB, fov), ease }),
  follow: (pos, lookA, lookB, fovA, fovB, track) => ({ kind: 'nodal', A: K(pos, lookA, fovA), B: K(pos, lookB, fovB), ease: 'cine', follow: track }),
  dolly: (posA, posB, lookA, lookB = lookA, fovA = 36, fovB = fovA, ease = 'cine') => ({ kind: 'track', A: K(posA, lookA, fovA), B: K(posB, lookB, fovB), ease }),
};
Cam.truck = Cam.dolly; Cam.crane = Cam.dolly;
