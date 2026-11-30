// Reusable 2D character accessories for the Pakka Stories cast (drawn on top of characterFront; follow the head tilt).
// Usage (inside a card draw callback):  T.characterFront(p, who, o); drawAccessories(p, T, who, o);
// Each character keeps ONE signature colour + hero accessories so it stays recognisable across Shorts.
const SPEC = {
  womanCustomer: { bun: '#241816', jasmine: true, bindi: '#d8232a', earrings: true, necklace: true },
  elderShopkeeper: { glasses: true, vibhuti: true, tilak: true },
  teaOwner: { glasses: false, vibhuti: true, tilak: true, towel: '#c8302a', apronBand: true },
  autoDriver: { badge: true, thickBrow: true, sweatband: '#e8e2d2' },
  schoolKid: { tie: '#c8302a', ribbon: false, tuft: true },
  itWorker: { glasses: true, lanyard: true, partedHair: '#14100e' },
  farmer: { turban: '#f4f0e6', towel: '#e63946' },
  priest: { vibhuti: true, tilak: true, thread: true, tuft: '#14100e' },
};
export const drawAccessories = (p, T, who, o) => {
  const S = SPEC[who]; if (!S) return;
  const H = T.headBlob(o.seed, 118, o.facing), HH = 2 * H.b, u = (2 * H.a) / 100, INK = T.INK;
  const stout = who === 'elderShopkeeper' || who === 'teaOwner' || who === 'farmer' || who === 'priest';
  const torsoBot = 975 - 1.38 * HH - (o.bob || 0) * HH, chin = torsoBot - (stout ? 1.12 : 1.08) * HH, hc = chin - H.b, hipY = torsoBot - 0.12 * HH;
  const a = ((o.tilt || 0) * Math.PI) / 180, dy = chin - hipY, cpx = 300 - dy * Math.sin(a), cpy = hipY + dy * Math.cos(a), Ah = (o.tilt || 0) + (o.headTilt || 0), fx = 300 + 7 * u * (o.facing || 0);
  p.rot = Ah ? [(Ah * Math.PI) / 180, 300, chin, cpx - 300, cpy - chin] : null;
  if (S.bun) { const bx = 300 - 0.18 * H.a, by = hc - H.b * 1.0 - 9 * u; p.ell(bx, by, 27 * u, 21 * u, S.bun, 2.6 * u); if (S.jasmine) for (let i = 0; i < 5; i++) p.ell(bx - 24 * u + i * 12 * u, by + 15 * u + (i % 2) * 3 * u, 5.5 * u, 4.2 * u, '#fffdf2', 1.4 * u); }
  if (S.partedHair) { p.stroke([[fx - 22 * u, hc - H.b * 0.98], [fx - 8 * u, hc - H.b * 0.62]], 2.6 * u, '#e9c8a0'); }
  if (S.tuft) { p.ell(300 + 6 * u, hc - H.b * 1.04, 8 * u, 12 * u, typeof S.tuft === 'string' ? S.tuft : '#14100e', 2.2 * u); }
  if (S.turban) { p.ell(300, hc - H.b * 0.78, H.a * 1.04, H.b * 0.42, S.turban, 3 * u); for (let k = 0; k < 4; k++) p.stroke([[300 - H.a * 0.9 + k * H.a * 0.5, hc - H.b * 1.12], [300 - H.a * 0.7 + k * H.a * 0.5, hc - H.b * 0.5]], 2 * u, '#cfc6b0'); p.ell(300 + H.a * 0.55, hc - H.b * 1.05, 14 * u, 10 * u, S.turban, 2.4 * u); }
  if (S.sweatband) p.band([[300 - H.a * 1.0, hc - H.b * 0.5], [300 + H.a * 1.0, hc - H.b * 0.5]], S.sweatband, 7 * u, 1.6 * u);
  if (S.bindi) p.dot(fx, hc - 31 * u, 3.4 * u, S.bindi);
  if (S.earrings) for (const sd of [-1, 1]) { p.dot(300 + sd * H.a * 0.97, hc + 0.2 * H.b, 4.6 * u, INK); p.dot(300 + sd * H.a * 0.97, hc + 0.2 * H.b, 3.2 * u, '#f4c542'); }
  if (S.necklace) p.arc(300, chin + 0.02 * HH, 0.2 * 2 * H.a, 0.12 * HH, 15, 165, 2.4 * u, '#f4c542');
  if (S.glasses) { for (const sd of [-1, 1]) p.ell(fx + sd * 13 * u, hc, 12 * u, 11 * u, null, 2.4 * u); p.stroke([[fx - 1.5 * u, hc - u], [fx + 1.5 * u, hc - u]], 2.2 * u, INK); for (const sd of [-1, 1]) p.stroke([[fx + sd * 25 * u, hc - u], [300 + sd * H.a * 0.98, hc - 2 * u]], 2 * u, INK); }
  if (S.thickBrow) for (const sd of [-1, 1]) p.stroke([[fx + sd * 6 * u, hc - 24 * u], [fx + sd * 20 * u, hc - 26 * u]], 4 * u, INK);
  if (S.vibhuti) for (let k = 0; k < 3; k++) { const y = hc - 34 * u - k * 5 * u; p.stroke([[fx - 10 * u, y], [fx + 10 * u, y]], 3.6 * u, INK); p.stroke([[fx - 10 * u, y], [fx + 10 * u, y]], 2 * u, '#f4f1ea'); }
  if (S.tilak) p.dot(fx, hc - 27 * u, 2.8 * u, '#c1272d');
  const W = 2 * H.a;
  if (S.towel) p.band([[300 - 0.42 * W, chin + 0.06 * HH], [300 + 0.1 * W, chin + 0.42 * HH]], S.towel, 0.1 * HH, 1.6 * u);   // thundu (shoulder towel)
  if (S.lanyard) { p.stroke([[300 - 0.28 * W, chin + 0.04 * HH], [300, chin + 0.5 * HH], [300 + 0.28 * W, chin + 0.04 * HH]], 2.2 * u, '#c8302a'); p.poly([[300 - 0.11 * W, chin + 0.5 * HH], [300 + 0.11 * W, chin + 0.5 * HH], [300 + 0.11 * W, chin + 0.78 * HH], [300 - 0.11 * W, chin + 0.78 * HH]], '#ffffff', 1.8 * u); p.stroke([[300 - 0.1 * W, chin + 0.54 * HH], [300 + 0.1 * W, chin + 0.54 * HH]], 5 * u, '#2f6fd0'); }
  if (S.badge) p.poly([[300 + 0.1 * W, chin + 0.3 * HH], [300 + 0.24 * W, chin + 0.3 * HH], [300 + 0.24 * W, chin + 0.46 * HH], [300 + 0.1 * W, chin + 0.46 * HH]], '#ffffff', 1.6 * u);
  if (S.tie) p.poly([[300 - 0.05 * W, chin + 0.04 * HH], [300 + 0.05 * W, chin + 0.04 * HH], [300 + 0.07 * W, chin + 0.52 * HH], [300, chin + 0.6 * HH], [300 - 0.07 * W, chin + 0.52 * HH]], S.tie, 1.8 * u);
  if (S.thread) p.stroke([[300 - 0.42 * W, chin + 0.04 * HH], [300 + 0.34 * W, chin + 0.62 * HH]], 2.2 * u, '#f4f1ea');
  p.rot = null;
};
