import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import { GRATE, HOLE, TUN, LEDGE_B, LEDGE_F, NOTICE, STEPS, FARM, FENCE_Z, OFFICE, DESK_Y } from './layout.js';
import { TOTAL, shotAt, camAt, lightFor, actorsAt, worldAt, drawOverlay } from './story.js';

// ---------- quality profiles (same contract as the kit) ----------
const QS = new URLSearchParams(window.location.search);
const QUALITY = ['preview', 'fast', 'balanced', 'cinematic'].includes(QS.get('quality')) ? QS.get('quality') : 'balanced';
const PROFILES = {
  preview: { width: 360, height: 640, post: false, outlineTaps: 0 },
  fast: { width: 540, height: 960, post: false, outlineTaps: 0 },
  balanced: { width: 720, height: 1280, post: true, outlineTaps: 8 },
  cinematic: { width: 1080, height: 1920, post: true, outlineTaps: 16 },
};
const PROFILE = PROFILES[QUALITY];
const W = Math.max(180, Number(QS.get('width')) || PROFILE.width), H = Math.max(320, Number(QS.get('height')) || PROFILE.height);
const canvas = document.getElementById('c');
const ov = document.getElementById('ov'); ov.width = W; ov.height = H; const og = ov.getContext('2d');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.03, 1500);
const rx = (a) => a * Math.PI / 180;

// ---------- materials ----------
const grad = (() => { const d = new Uint8Array([90, 90, 90, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap: grad, ...opts });
const texM = (c, rx_ = 1, ry_ = 1, color = '#ffffff', side) => toon({ map: P.tex(c, rx_, ry_), color, ...(side ? { side } : {}) });
const M = {
  cobble: texM(P.stone(21, 30, 14, 62, 42, 42)), side: texM(P.stone(22, 38, 10, 76, 96, 48)),
  brick: texM(P.stone(41, 12, 46, 46, 64, 26), 26, 5, '#ffffff', THREE.DoubleSide), brickW: texM(P.stone(42, 12, 40, 42, 64, 26)),
  soil: texM(P.dirt(7), 1, 1, '#8a6a48'), dirt: texM(P.dirt(17)), planks: texM(P.planks(1)),
  plO: texM(P.plaster(31, 44), 1, 1, '#f3c55e'), plS: texM(P.plaster(32, 20), 1, 1, '#f0a77c'), plC: texM(P.plaster(33, 46), 1, 1, '#f6e2a6'), plY: texM(P.plaster(34, 48), 1, 1, '#eeb94a'),
  roof: texM(P.roof(9)), wallOff: texM(P.plaster(51, 70), 1, 1, '#eef0d6'),
  shutter: toon({ color: '#3f8a5c' }), door: toon({ color: '#2f5f48' }), win: toon({ color: '#2b2a36' }), white: toon({ color: '#f4efe2' }),
  iron: toon({ color: '#34333a' }), wood: toon({ color: '#7a5434' }), woodL: toon({ color: '#a8743f' }), deskTop: toon({ color: '#9a6236' }),
  brass: toon({ color: '#d4a440' }), gold: toon({ color: '#f2c14e' }), red: toon({ color: '#b32f2c' }), leaf: toon({ color: '#4f9a3a' }), leaf2: toon({ color: '#66b04a' }),
  trunk: toon({ color: '#6a4a32' }), bamboo: toon({ color: '#b6b45a' }), straw: toon({ color: '#d9b25e' }), wains: toon({ color: '#5d7a5a' }),
  grime: toon({ color: '#4a5a4a' }), pipe: toon({ color: '#6a6e72' }), sack: toon({ color: '#b58a55' }), wicker: toon({ color: '#c49a54' }),
  far: toon({ color: '#d9b98a' }), farRoof: toon({ color: '#b5583a' }), cath: toon({ color: '#9a9a96' }), board: toon({ color: '#6a4a2e' }),
};
const glowMat = new THREE.MeshBasicMaterial({ color: '#ffe9a8' });
const NO = (m) => { m.userData.ndSkip = true; return m; };

// ---------- ink / normal-depth ----------
const ndMat = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vD; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*.5+.5, vD); }`,
  side: THREE.DoubleSide,
});
const cardNd = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }`,
  side: THREE.DoubleSide,
});
const flatNd = new THREE.ShaderMaterial({
  vertexShader: `varying float vD; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying float vD; void main(){ gl_FragColor=vec4(.5,1.,.5,vD); }`,
});

// ---------- geometry helpers ----------
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
const tbox = (w, h, d, t = 2) => {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); }
  return g;
};
const boxAt = (x0, x1, y0, y1, z0, z1, mat, parent, t = 2) => add(tbox(x1 - x0, y1 - y0, z1 - z0, t), mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, parent);
const cyl = (r0, r1, h, mat, x, y, z, parent, seg = 12) => add(new THREE.CylinderGeometry(r0, r1, h, seg), mat, x, y, z, parent);
const rng = P.rng(2026);

// ---------- sky + lights ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } };
const sky = NO(new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vP; void main(){ float h = clamp(vP.y,0.,1.); gl_FragColor = vec4(mix(hor, top, pow(h,.55)),1.); }`,
})));
scene.add(sky);
const hemi = new THREE.HemisphereLight('#ffffff', '#ffffff', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2); scene.add(sun); scene.add(sun.target);
const lamp = new THREE.PointLight('#ffb45a', 0, 9, 1.3); scene.add(lamp);
scene.fog = new THREE.Fog('#ffffff', 40, 600);

// ---------- groups per location ----------
const G = { street: new THREE.Group(), front: new THREE.Group(), sewer: new THREE.Group(), sewerFront: new THREE.Group(), city: new THREE.Group(), farm: new THREE.Group(), office: new THREE.Group(), cut: new THREE.Group() };
Object.values(G).forEach((g) => scene.add(g));

// ===== STREET =====
const SX0 = -34, SX1 = 27;
// cobbles split around the grate hole; the strip in front of the cut plane (z>1) belongs to `front`
boxAt(SX0, SX1, -0.06, 0, -3.6, HOLE.z0, M.cobble, G.street, 1.6);
boxAt(SX0, HOLE.x0, -0.06, 0, HOLE.z0, 1.0, M.cobble, G.street, 1.6); boxAt(HOLE.x1, SX1, -0.06, 0, HOLE.z0, 1.0, M.cobble, G.street, 1.6);
boxAt(SX0, HOLE.x0, -0.06, 0, 1.0, HOLE.z1, M.cobble, G.front, 1.6); boxAt(HOLE.x1, SX1, -0.06, 0, 1.0, HOLE.z1, M.cobble, G.front, 1.6);
boxAt(SX0, SX1, -0.06, 0, HOLE.z1, 4.6, M.cobble, G.front, 1.6);
// sidewalks + curbs
boxAt(SX0, SX1, 0, 0.15, -5.2, -3.6, M.side, G.street, 1.2); boxAt(SX0, SX1, 0, 0.15, 4.6, 6.2, M.side, G.front, 1.2);
// grate (lid pivots on its -x edge)
const grate = new THREE.Group(); grate.position.set(HOLE.x0, 0.005, GRATE[2]); G.street.add(grate);
{ const fr = 0.06; boxAt(0, 0.9, 0, 0.04, -0.45, -0.45 + fr, M.iron, grate); boxAt(0, 0.9, 0, 0.04, 0.45 - fr, 0.45, M.iron, grate); boxAt(0, fr, 0, 0.04, -0.45, 0.45, M.iron, grate); boxAt(0.9 - fr, 0.9, 0, 0.04, -0.45, 0.45, M.iron, grate);
  for (let i = 1; i < 8; i++) boxAt(i * 0.1125 - 0.015, i * 0.1125 + 0.015, 0, 0.035, -0.45, 0.45, M.iron, grate); }
// dark shaft plug seen through the grate from the street (hidden whenever the sewer itself is shown)
const PLUG = new THREE.Group(); scene.add(PLUG);
{ const dk = new THREE.MeshBasicMaterial({ color: '#0b0d0e' }); boxAt(HOLE.x0, HOLE.x1, -1.3, -1.2, HOLE.z0, HOLE.z1, dk, PLUG); boxAt(HOLE.x0 - 0.02, HOLE.x0, -1.3, -0.06, HOLE.z0, HOLE.z1, dk, PLUG); boxAt(HOLE.x1, HOLE.x1 + 0.02, -1.3, -0.06, HOLE.z0, HOLE.z1, dk, PLUG); boxAt(HOLE.x0, HOLE.x1, -1.3, -0.06, HOLE.z0 - 0.02, HOLE.z0, dk, PLUG); boxAt(HOLE.x0, HOLE.x1, -1.3, -0.06, HOLE.z1, HOLE.z1 + 0.02, dk, PLUG); }
// sunbeam through the grate (sewer side)
const beamMat = new THREE.MeshBasicMaterial({ color: '#fff3c8', transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
const sunBeam = NO(add(new THREE.CylinderGeometry(0.5, 1.1, 5, 16, 1, true), beamMat, 0, -2.6, GRATE[2], G.sewer));

// villas (back row: facades at z=-5.2, facing +z)
const villa = (x, w, h, mat, parent, opt = {}) => {
  const g = new THREE.Group(); g.position.set(x, 0, opt.z ?? -5.2); if (opt.flip) g.rotation.y = Math.PI; parent.add(g);
  boxAt(-w / 2, w / 2, 0, h, -6, 0, mat, g, 2.4);
  boxAt(-w / 2 - 0.05, w / 2 + 0.05, h - 0.3, h, -6.05, 0.08, M.white, g); // cornice
  const rf = add(new THREE.ConeGeometry(Math.hypot(w, 6) / 2 + 0.5, 2.0, 4), M.roof, 0, h + 1.0, -3, g); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.hypot(w, 6) * 1.42, 1, 6 / Math.hypot(w, 6) * 1.42);
  const nW = Math.max(2, Math.round(w / 2.2));
  for (let i = 0; i < nW; i++) {
    const wx = -w / 2 + (i + 0.5) * w / nW;
    for (const fl of [0, 1]) {
      const wy = fl ? h * 0.66 : 1.45; const isDoor = !fl && i === Math.floor(nW / 2);
      const hh = isDoor ? 2.3 : 1.5;
      boxAt(wx - 0.42, wx + 0.42, isDoor ? 0.15 : wy - hh / 2, isDoor ? 2.45 : wy + hh / 2, -0.04, 0.04, isDoor ? M.door : M.win, g);
      if (!isDoor) for (const s of [-1, 1]) { const sh = boxAt(wx + s * 0.62 - 0.2, wx + s * 0.62 + 0.2, wy - hh / 2, wy + hh / 2, 0.02, 0.09, M.shutter, g); sh.rotation.y = s * 0.25; }
      boxAt(wx - 0.55, wx + 0.55, (isDoor ? 2.45 : wy + hh / 2), (isDoor ? 2.6 : wy + hh / 2 + 0.14), -0.02, 0.12, M.white, g);
    }
  }
  if (opt.balcony !== false) { const by = h * 0.66 - 0.85; boxAt(-w * 0.35, w * 0.35, by, by + 0.12, 0, 0.9, M.white, g); for (let k = 0; k <= 14; k++) boxAt(-w * 0.35 + k * w * 0.05 - 0.02, -w * 0.35 + k * w * 0.05 + 0.02, by, by + 0.95, 0.84, 0.88, M.iron, g); boxAt(-w * 0.35, w * 0.35, by + 0.92, by + 0.98, 0.8, 0.9, M.iron, g); }
  return g;
};
const VMAT = [M.plO, M.plS, M.plC, M.plY];
let vx = SX0 + 3; for (let i = 0; vx < SX1 - 2; i++) { const w = 6 + (i % 3) * 0.8; villa(vx + w / 2, w, 7 + (i % 2) * 1.6, VMAT[i % 4], G.street); vx += w + 0.6; }
villa(4, 7, 8, M.plY, G.front, { z: 6.4, flip: true }); villa(-6, 6.4, 7.2, M.plO, G.front, { z: 6.4, flip: true, balcony: false }); villa(12, 6.8, 7.4, M.plS, G.front, { z: 6.4, flip: true });
// villa steps + door portico for the official
for (let k = 0; k < 3; k++) boxAt(STEPS[0] - 1.4 + k * 0.15, STEPS[0] + 1.4 - k * 0.15, 0.15 + k * 0.17, 0.32 + k * 0.17, -5.2, -4.0 + k * -0.35, M.side, G.street);
// flag pole + tricolour from the balcony
const flagG = new THREE.Group(); flagG.position.set(STEPS[0] + 2.2, 4.6, -4.4); flagG.rotation.z = -0.5; G.street.add(flagG);
cyl(0.04, 0.04, 3, M.wood, 0, 1.5, 0, flagG, 6);
const flagTex = (() => { const c = document.createElement('canvas'); c.width = 192; c.height = 128; const g = c.getContext('2d'); ['#2a4ea8', '#f4f4f0', '#d63a32'].forEach((col, i) => { g.fillStyle = col; g.fillRect(i * 64, 0, 64, 128); }); return P.tex(c); })();
const flag = add(new THREE.PlaneGeometry(1.5, 1.0, 10, 4), toon({ map: flagTex, side: THREE.DoubleSide }), 0.78, 2.45, 0, flagG); flag.rotation.z = 0.5; flag.userData.base = flag.geometry.attributes.position.array.slice();
// notice board with a small coin ledge
const nb = new THREE.Group(); nb.position.set(...NOTICE); G.street.add(nb);
for (const s of [-1, 1]) boxAt(s * 0.85 - 0.06, s * 0.85 + 0.06, 0, 2.4, -0.06, 0.06, M.wood, nb);
boxAt(-0.95, 0.95, 0.95, 2.35, -0.05, 0.05, M.board, nb); boxAt(-1.0, 1.0, 2.35, 2.45, -0.12, 0.12, M.wood, nb); boxAt(-0.9, 0.9, 0.92, 0.98, 0, 0.18, M.wood, nb);
// gas lamp
const lampG = new THREE.Group(); lampG.position.set(-2.4, 0.15, -3.95); G.street.add(lampG);
cyl(0.06, 0.09, 3.2, M.iron, 0, 1.6, 0, lampG, 8); boxAt(-0.2, 0.2, 3.15, 3.65, -0.2, 0.2, M.iron, lampG); add(new THREE.BoxGeometry(0.3, 0.4, 0.3), glowMat, 0, 3.4, 0, lampG);
// tamarind tree
const tree = (x, z, s, parent) => { const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g); cyl(0.18 * s, 0.28 * s, 3.4 * s, M.trunk, 0, 1.7 * s, 0, g, 8); const r = P.rng(Math.round(x * 13 + z * 7));
  for (let i = 0; i < 7; i++) { const m = add(new THREE.SphereGeometry((0.9 + r() * 0.6) * s, 10, 8), i % 2 ? M.leaf : M.leaf2, (r() - 0.5) * 2.4 * s, (3.4 + r() * 1.4) * s, (r() - 0.5) * 2 * s, g); m.scale.y = 0.75; } return g; };
const tamarind = tree(11.5, -4.3, 1.25, G.street); tree(-15, -4.4, 1.1, G.street); tree(20, 5.4, 1.2, G.front);
// the passing cart
const cart = new THREE.Group(); G.street.add(cart);
boxAt(-0.9, 0.9, 0.55, 1.05, -0.6, 0.6, M.woodL, cart); boxAt(0.9, 2.2, 0.75, 0.82, -0.05, 0.05, M.wood, cart);
for (const s of [-1, 1]) { const wh = add(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 14), M.wood, 0, 0.5, s * 0.66, cart); wh.rotation.x = Math.PI / 2; }
boxAt(-0.8, 0.8, 1.05, 1.35, -0.5, 0.5, M.straw, cart);

// background city + cathedral
{ const r = P.rng(88);
  for (let i = 0; i < 70; i++) { const x = -60 + r() * 120, z = -15 - r() * 60, w = 3 + r() * 4, h = 4 + r() * 7; boxAt(x - w / 2, x + w / 2, 0, h, z - 3, z + 3, M.far, G.city, 4); const rf = add(new THREE.ConeGeometry(Math.hypot(w, 6) / 2 + 0.3, 1.6, 4), M.farRoof, x, h + 0.8, z, G.city); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.hypot(w, 6) * 1.4, 1, 1); }
  for (let i = 0; i < 26; i++) { const t = tree(-60 + r() * 120, -14 - r() * 50, 1 + r() * 0.8, G.city); }
  const cath = new THREE.Group(); cath.position.set(-16, 0, -78); G.city.add(cath);
  boxAt(-6, 6, 0, 16, -14, 0, M.cath, cath); for (const s of [-1, 1]) { boxAt(s * 5 - 2.2, s * 5 + 2.2, 0, 30, -2.4, 2, M.cath, cath); const sp = add(new THREE.ConeGeometry(2.6, 6, 4), M.iron, s * 5, 33, 0, cath); sp.rotation.y = Math.PI / 4; }
  const gnd = add(new THREE.PlaneGeometry(400, 400), M.dirt, 0, -0.07, -150, G.city); gnd.rotation.x = -Math.PI / 2; gnd.material = toon({ color: '#b9a27a' });
}

// ===== SEWER (tunnel along X, cut plane at z = TUN.cz) =====
const halfCyl = (front) => { const g = new THREE.CylinderGeometry(TUN.r, TUN.r, TUN.x1 - TUN.x0, 28, 1, true, front ? -Math.PI / 2 : Math.PI / 2, Math.PI); const m = add(g, M.brick, (TUN.x0 + TUN.x1) / 2, TUN.cy, TUN.cz, front ? G.sewerFront : G.sewer); m.rotation.z = Math.PI / 2; return m; };
halfCyl(false); halfCyl(true);
boxAt(TUN.x0, TUN.x1, TUN.floor - 0.5, TUN.floor, LEDGE_B.z0 - 0.3, LEDGE_B.z1, M.brickW, G.sewer, 1.2);
boxAt(TUN.x0, TUN.x1, TUN.floor - 0.5, TUN.floor, LEDGE_F.z0, LEDGE_F.z1 + 0.3, M.brickW, G.sewerFront, 1.2);
boxAt(TUN.x0, TUN.x1, TUN.floor - 0.9, TUN.water - 0.25, LEDGE_B.z1, LEDGE_F.z0, M.grime, G.sewer);
// sewer water flowing along +X
const waterU = { t: { value: 0 }, deep: { value: new THREE.Color('#2f4a3a') }, shal: { value: new THREE.Color('#5d7f5a') }, glint: { value: new THREE.Color('#c8e6b0') } };
const waterMat = new THREE.ShaderMaterial({
  uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...waterU }, fog: true,
  vertexShader: `#include <fog_pars_vertex>
    varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
    #include <fog_vertex>
    }`,
  fragmentShader: `#include <fog_pars_fragment>
    uniform float t; uniform vec3 deep, shal, glint; varying vec3 vW;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
    float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
    void main(){ vec2 p = vW.xz*vec2(.5,1.6) - vec2(t*.7, 0.);
      float n = noise(p)*.6 + noise(p*2.3+7.)*.4; vec3 c = mix(deep, shal, .3 + .5*n);
      float s = smoothstep(.72,.8, noise(vW.xz*vec2(.25,3.) - vec2(t*1.1,0.))); c = mix(c, glint, s*.6);
      gl_FragColor = vec4(c,1.);
      #include <fog_fragment>
    }`,
});
const water = add(new THREE.PlaneGeometry(TUN.x1 - TUN.x0, LEDGE_F.z0 - LEDGE_B.z1), waterMat, (TUN.x0 + TUN.x1) / 2, TUN.water, (LEDGE_B.z1 + LEDGE_F.z0) / 2, G.sewer); water.rotation.x = -Math.PI / 2; water.userData.nd = flatNd;
// back soil (visible as the section face in the cutaway)
boxAt(TUN.x0, TUN.x1, TUN.cy + TUN.r, -0.06, -14, HOLE.z0, M.soil, G.sewer, 3);
boxAt(TUN.x0, HOLE.x0, TUN.cy + TUN.r, -0.06, HOLE.z0, TUN.cz, M.soil, G.sewer, 3); boxAt(HOLE.x1, TUN.x1, TUN.cy + TUN.r, -0.06, HOLE.z0, TUN.cz, M.soil, G.sewer, 3);
boxAt(TUN.x0, TUN.x1, -9, TUN.floor - 0.5, -14, TUN.cz, M.soil, G.sewer, 3);
boxAt(TUN.x0, TUN.x1, TUN.floor - 0.5, TUN.cy + TUN.r, -14, TUN.cz - TUN.r, M.soil, G.sewer, 3);
// ladder shaft under the grate
boxAt(HOLE.x0 - 0.12, HOLE.x0, TUN.cy + TUN.r - 0.2, -0.06, HOLE.z0, HOLE.z1, M.brickW, G.sewer, 1);
boxAt(HOLE.x1, HOLE.x1 + 0.12, TUN.cy + TUN.r - 0.2, -0.06, HOLE.z0, HOLE.z1, M.brickW, G.sewer, 1);
boxAt(HOLE.x0, HOLE.x1, TUN.cy + TUN.r - 0.2, -0.06, HOLE.z0 - 0.12, HOLE.z0, M.brickW, G.sewer, 1);
boxAt(HOLE.x0, HOLE.x1, TUN.cy + TUN.r - 0.2, -0.06, HOLE.z1, HOLE.z1 + 0.12, M.brickW, G.sewerFront, 1);
for (const s of [-1, 1]) boxAt(s * 0.3 - 0.03, s * 0.3 + 0.03, TUN.floor, 0, HOLE.z0 + 0.06, HOLE.z0 + 0.12, M.iron, G.sewer);
for (let y = TUN.floor + 0.3; y < 0; y += 0.32) boxAt(-0.3, 0.3, y, y + 0.04, HOLE.z0 + 0.07, HOLE.z0 + 0.11, M.iron, G.sewer);
// villa pipes on the section face (cutaway only) + outfall pipe stubs in the tunnel
for (const px of [-6, 5.5]) { cyl(0.16, 0.16, TUN.cy + TUN.r, M.pipe, px, (TUN.cy + TUN.r) / 2 - 0.03, TUN.cz + 0.1, G.cut, 10); }
for (const px of [-9, -3, 4, 10]) { const pm = cyl(0.22, 0.22, 0.6, M.pipe, px, TUN.cy + 0.6, TUN.cz - TUN.r + 0.25, G.sewer, 10); pm.rotation.x = Math.PI / 2; }
// sacks on the ledge (count driven by the story)
const sewerSacks = []; for (let i = 0; i < 4; i++) { const s = add(new THREE.SphereGeometry(0.28, 10, 8), M.sack, 2.2 + i * 0.55, TUN.floor + 0.25, LEDGE_B.z0 + 0.5, G.sewer); s.scale.set(1, 1.15, 0.9); sewerSacks.push(s); }

// ===== FARM at the street end =====
{ const gnd = add(new THREE.PlaneGeometry(FARM.x1 - FARM.x0 + 6, 16), M.dirt, (FARM.x0 + FARM.x1) / 2 + 1, 0.005, 0, G.farm); gnd.rotation.x = -Math.PI / 2; gnd.material = texM(P.dirt(27), 6, 4, '#c8a878');
  for (let x = FARM.x0 + 1; x < FARM.x1; x += 0.22) cyl(0.06, 0.07, 1.25 + 0.15 * Math.sin(x * 7), M.bamboo, x, 0.62, FENCE_Z, G.farm, 6);
  for (const y of [0.45, 1.0]) { const r_ = cyl(0.04, 0.04, FARM.x1 - FARM.x0 - 1, M.bamboo, (FARM.x0 + FARM.x1) / 2 + 0.5, y, FENCE_Z + 0.08, G.farm, 6); r_.rotation.z = Math.PI / 2; }
  const crate = (x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); G.farm.add(g); const w = 0.9, h = 0.6, d = 0.6;
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) boxAt(a * w / 2 - 0.03, a * w / 2 + 0.03, 0, h, b * d / 2 - 0.03, b * d / 2 + 0.03, M.wood, g);
    for (const yy of [0.02, h - 0.04]) { boxAt(-w / 2, w / 2, yy, yy + 0.04, -d / 2, -d / 2 + 0.05, M.woodL, g); boxAt(-w / 2, w / 2, yy, yy + 0.04, d / 2 - 0.05, d / 2, M.woodL, g); }
    boxAt(-w / 2, w / 2, 0, 0.04, -d / 2, d / 2, M.woodL, g); boxAt(-w / 2, w / 2, h - 0.03, h, -d / 2, d / 2, M.woodL, g);
    for (let k = -1; k <= 1; k++) boxAt(k * 0.22 - 0.025, k * 0.22 + 0.025, 0, h, d / 2 - 0.04, d / 2, M.woodL, g); return g; };
  for (let i = 0; i < 9; i++) for (let lv = 0; lv < 2; lv++) crate(FARM.x0 + 2 + i * 1.05, lv * 0.62, -0.6);
  for (let i = 0; i < 9; i++) crate(FARM.x0 + 2.5 + i * 1.05, 0, -2.0);
  const hut = new THREE.Group(); hut.position.set(FARM.x1 - 1, 0, -4.5); G.farm.add(hut); boxAt(-2, 2, 0, 2.4, -1.8, 1.8, M.wood, hut);
  const hr = add(new THREE.ConeGeometry(3.4, 2.0, 4), M.straw, 0, 3.4, 0, hut); hr.rotation.y = Math.PI / 4;
  tree(FARM.x1 + 2, 1.5, 1.3, G.farm); tree(FARM.x0 + 4, -6.5, 1.1, G.farm);
}

// ===== OFFICE =====
const OF = new THREE.Group(); OF.position.set(...OFFICE); G.office.add(OF);
{ boxAt(-3.6, 3.6, -0.06, 0, -3.2, 3.2, M.planks, OF, 2);
  boxAt(-3.6, 3.6, 0, 3.4, -3.3, -3.2, M.wallOff, OF, 3); // back wall (door cut below)
  boxAt(-3.7, -3.6, 0, 3.4, -3.2, 3.2, M.wallOff, OF, 3); boxAt(3.6, 3.7, 0, 3.4, -3.2, 3.2, M.wallOff, OF, 3);
  boxAt(-3.6, 3.6, 0, 0.9, -3.2, -3.12, M.wains, OF); boxAt(-3.6, -3.52, 0, 0.9, -3.2, 3.2, M.wains, OF); boxAt(3.52, 3.6, 0, 0.9, -3.2, 3.2, M.wains, OF);
  // door opening in the back wall at x 1.2..2.3 -> paint the doorway as a corridor
  boxAt(1.2, 2.3, 0, 2.3, -3.31, -3.11, toon({ color: '#c9b48a' }), OF);
  boxAt(1.1, 2.4, 2.3, 2.45, -3.32, -3.05, M.wood, OF); for (const s of [1.1, 2.3]) boxAt(s, s + 0.1, 0, 2.3, -3.32, -3.05, M.wood, OF);
  // window in the left wall
  boxAt(-3.62, -3.55, 1.1, 2.6, -1.6, 0.4, toon({ color: '#fff2c8' }), OF); boxAt(-3.6, -3.5, 1.05, 2.65, -0.65, -0.55, M.wood, OF); boxAt(-3.6, -3.5, 1.8, 1.9, -1.6, 0.4, M.wood, OF);
  for (const z of [-1.95, 0.75]) boxAt(-3.55, -3.45, 1.1, 2.6, z - 0.32, z + 0.32, M.shutter, OF);
  // desk
  boxAt(-0.95, 0.95, DESK_Y - 0.06, DESK_Y, -0.48, 0.48, M.deskTop, OF, 1.5);
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) boxAt(a * 0.88 - 0.05, a * 0.88 + 0.05, 0, DESK_Y - 0.06, b * 0.42 - 0.05, b * 0.42 + 0.05, M.wood, OF);
  boxAt(-0.9, 0.9, DESK_Y - 0.36, DESK_Y - 0.06, -0.44, -0.4, M.wood, OF);
  // chair behind
  boxAt(-0.3, 0.3, 0.45, 0.52, -1.25, -0.7, M.wood, OF); boxAt(-0.3, 0.3, 0.52, 1.25, -1.28, -1.22, M.wood, OF);
  // brass balance scale (left pan is the "tail pan")
  const sc = new THREE.Group(); sc.position.set(0.15, DESK_Y, -0.05); OF.add(sc);
  cyl(0.14, 0.17, 0.04, M.brass, 0, 0.02, 0, sc, 16); cyl(0.02, 0.02, 0.4, M.brass, 0, 0.22, 0, sc, 8);
  boxAt(-0.26, 0.26, 0.41, 0.43, -0.012, 0.012, M.brass, sc);
  for (const s of [-1, 1]) { cyl(0.13, 0.1, 0.025, M.brass, s * 0.24, 0.1, 0, sc, 18); for (let k = 0; k < 3; k++) { const ch = add(new THREE.CylinderGeometry(0.004, 0.004, 0.32, 3), M.iron, s * 0.24 + Math.cos(k * 2.1) * 0.09, 0.27, Math.sin(k * 2.1) * 0.09, sc); ch.rotation.z = -Math.cos(k * 2.1) * 0.28; ch.rotation.x = Math.sin(k * 2.1) * 0.28; } }
  OF.userData.scale = sc;
  // ledger, inkwell, stamp pad
  boxAt(-0.72, -0.36, DESK_Y, DESK_Y + 0.05, -0.05, 0.25, M.red, OF); boxAt(-0.7, -0.38, DESK_Y + 0.05, DESK_Y + 0.052, -0.03, 0.23, M.white, OF);
  cyl(0.04, 0.05, 0.07, M.iron, 0.72, DESK_Y + 0.035, -0.28, OF, 10); boxAt(0.45, 0.65, DESK_Y, DESK_Y + 0.02, 0.1, 0.24, toon({ color: '#3a2a50' }), OF);
  // coin stack (heights set per frame)
  OF.userData.coins = []; for (let i = 0; i < 14; i++) { const c = cyl(0.045, 0.045, 0.012, M.gold, 0.6 + (i % 2) * 0.004, DESK_Y + 0.006 + i * 0.013, -0.12, OF, 16); OF.userData.coins.push(c); }
  // tally board on the back wall
  const tc = document.createElement('canvas'); tc.width = 600; tc.height = 450; OF.userData.tallyCanvas = tc; OF.userData.tallyTex = P.tex(tc);
  const tb = add(new THREE.PlaneGeometry(2.0, 1.5), new THREE.MeshBasicMaterial({ map: OF.userData.tallyTex }), -1.5, 1.95, -3.18, OF); tb.userData.nd = flatNd; OF.userData.tallyKey = '';
  // wicker basket of tails (sprites placed by the story) + sacks pile
  cyl(0.32, 0.26, 0.45, M.wicker, 1.25, 0.225, 0.45, OF, 14);
  OF.userData.sacks = []; for (let i = 0; i < 9; i++) { const s = add(new THREE.SphereGeometry(0.3, 10, 8), M.sack, -1.3 + (i % 3) * 0.55 + (i > 5 ? 0.25 : 0), 0.28 + Math.floor(i / 3) * 0.42, 1.05 + (i % 2) * 0.12, OF); s.scale.set(1, 1.1, 0.85); OF.userData.sacks.push(s); }
  // corridor floor behind the door for the queue
  boxAt(0.6, 3.0, -0.06, 0, -6, -3.3, M.planks, OF); boxAt(0.5, 0.6, 0, 3, -6, -3.3, M.wallOff, OF); boxAt(3.0, 3.1, 0, 3, -6, -3.3, M.wallOff, OF);
}

// ---------- cards (humans: per-slot canvases; sprites: cached textures) ----------
const CM = 2.25, K = CM / 1000; // metres per design unit
const unitPlane = new THREE.PlaneGeometry(1, 1);
const blobTex = P.tex(P.radial('20,14,30', 0.6));
class Slot {
  constructor() {
    this.grp = new THREE.Group(); this.mat = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.Mesh(unitPlane, this.mat); this.grp.add(this.mesh); scene.add(this.grp);
    this.blob = NO(new THREE.Mesh(unitPlane, new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, fog: true }))); this.blob.rotation.x = -Math.PI / 2; this.blob.renderOrder = 1; scene.add(this.blob);
    this.canvas = null; this.tex = null; this.key = ''; this.nd = null;
  }
  own(cw, ch) {
    if (this.canvas && this.canvas.width === cw && this.canvas.height === ch) return;
    if (this.tex) this.tex.dispose(); this.canvas = document.createElement('canvas'); this.canvas.width = cw; this.canvas.height = ch;
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4; this.key = '';
    this.nd = cardNd(this.tex);
  }
}
const slots = []; const getSlot = (i) => slots[i] || (slots[i] = new Slot());
const spriteCache = new Map(); let spritePixels = 0;
const spriteTex = (key, cw, ch, dw, dh, draw) => {
  let e = spriteCache.get(key);
  if (e) { spriteCache.delete(key); spriteCache.set(key, e); return e; }
  const c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d'); g.setTransform(cw / dw, 0, 0, ch / dh, 0, 0); draw(new T.Pen(g));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  e = { tex: t, nd: cardNd(t), px: cw * ch }; spriteCache.set(key, e); spritePixels += e.px;
  while (spritePixels > 40e6 && spriteCache.size > 1) { const [k0, v0] = spriteCache.entries().next().value; v0.tex.dispose(); spritePixels -= v0.px; spriteCache.delete(k0); }
  return e;
};
const tmpQ = new THREE.Quaternion(), tmpV = new THREE.Vector3(), tmpTint = new THREE.Color();
function drawActors(list, cam, L) {
  slots.forEach((s) => { s.grp.visible = s.blob.visible = false; });
  list.forEach((a, i) => {
    const s = getSlot(i);
    // design space + crop
    const dw = a.dw || 600, dh = a.dh || 1000, crop = a.crop || [0, 0, dw, dh];
    const k = a.human ? K * (a.s || 1) : (a.h || 1) / dh;
    const ax = a.ax ?? dw / 2, ay = a.ay ?? (a.human ? 975 : dh);
    let tex, nd;
    if (a.human || a.dyn) { // per-slot canvas, redrawn on key change
      const pxPerUnit = a.ppu || (a.human ? 2 : 1), cw = Math.min(2400, Math.round((crop[2] - crop[0]) * pxPerUnit)), ch = Math.min(3000, Math.round((crop[3] - crop[1]) * pxPerUnit));
      s.own(cw, ch);
      if (s.key !== a.key) { const g = s.canvas.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cw, ch); g.setTransform(cw / (crop[2] - crop[0]), 0, 0, ch / (crop[3] - crop[1]), -crop[0] * cw / (crop[2] - crop[0]), -crop[1] * ch / (crop[3] - crop[1])); a.draw(new T.Pen(g)); s.tex.needsUpdate = true; s.key = a.key; }
      tex = s.tex; nd = s.nd;
    } else { const e = spriteTex(a.key, a.cw || 512, a.ch || Math.round((a.cw || 512) * dh / dw), dw, dh, a.draw); tex = e.tex; nd = e.nd; }
    s.mat.map = tex; s.mesh.userData.nd = nd;
    tmpTint.set(L.cardTint || '#ffffff'); if (a.tint) tmpTint.multiply(new THREE.Color(a.tint));
    s.mat.color.copy(tmpTint); s.mat.opacity = a.alpha ?? 1; s.mat.transparent = true; s.mat.depthWrite = a.depthWrite ?? true;
    s.mesh.renderOrder = a.order || 2; s.mesh.userData.ndSkip = !!a.noNd;
    // plane size & offset inside the group (design anchor at group origin)
    const pw = (crop[2] - crop[0]) * k, ph = (crop[3] - crop[1]) * k;
    s.mesh.scale.set(pw * (a.flip ? -1 : 1), ph, 1);
    s.mesh.position.set(((crop[0] + crop[2]) / 2 - ax) * k * (a.flip ? -1 : 1), (ay - (crop[1] + crop[3]) / 2) * k, 0);
    s.grp.visible = true; s.grp.position.set(a.x, a.y, a.z);
    if (a.flat) { s.grp.rotation.set(-Math.PI / 2, 0, a.rz || 0); }
    else if (a.fixed) { s.grp.rotation.set(a.fixed[0] || 0, a.fixed[1] || 0, a.fixed[2] || 0); }
    else if (a.bill === 'full') { s.grp.quaternion.copy(cam.quaternion); s.grp.rotateZ(a.roll || 0); }
    else { s.grp.rotation.set(0, Math.atan2(cam.position.x - a.x, cam.position.z - a.z) + (a.yaw || 0), a.roll || 0); }
    if (a.blob) { s.blob.visible = true; s.blob.position.set(a.x, (a.ground ?? a.y) + 0.012, a.z); const bw = a.blobW || pw * 0.8; s.blob.scale.set(bw, bw * 0.55, 1); }
  });
}

// ---------- post ----------
const POST_W = PROFILE.post ? W : 1, POST_H = PROFILE.post ? H : 1;
const rtColor = new THREE.WebGLRenderTarget(POST_W, POST_H, { type: THREE.UnsignedByteType });
const rtNd = new THREE.WebGLRenderTarget(POST_W, POST_H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsGeo = new THREE.PlaneGeometry(2, 2);
const fs = (mat) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(fsGeo, mat)); return s; };
const inkU = { col: { value: rtColor.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, px: { value: 1.6 },
  sat: { value: 1.1 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) }, vig: { value: 0.22 }, flash: { value: 0 } };
const inkScene = fs(new THREE.ShaderMaterial({ uniforms: inkU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D col, nd; uniform vec2 res; uniform float px, sat, vig, flash; uniform vec3 lift, gain; varying vec2 vUv;
  float edgeAt(vec2 uv, float r){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; vec3 n = c.rgb*2.-1.;
    float e = 0.; float rr = r * clamp(7./d, .62, 1.25);
    for (int i=0;i<${Math.max(1, PROFILE.outlineTaps)};i++){ float a = float(i)*.785398 + (i>7 ? .39 : 0.); float k = i>7 ? .5 : 1.;
      vec2 o = vec2(cos(a), sin(a))*rr*k/res; vec4 s = texture2D(nd, uv+o);
      float ds = s.a; bool card = dot(s.rgb,s.rgb) < .01;
      if (card && ds > 0.) continue; if (card) ds = 1e4;
      vec3 ns = s.rgb*2.-1.;
      e = max(e, smoothstep(.006, .02, (ds - d)/d));
      if (!card && abs(ds-d)/d < .06) e = max(e, smoothstep(.88, .72, dot(n, ns)) * .9);
    }
    return e * (1. - smoothstep(140., 520., d)*.8);
  }
  void main(){
    vec3 c = texture2D(col, vUv).rgb;
    c = mix(c, vec3(.012,.01,.014), edgeAt(vUv, px));
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
    c = c*gain + lift;
    vec2 q = vUv-.5; c *= 1. - vig*dot(q*vec2(1.,.75), q*vec2(1.,.75))*2.2;
    c = mix(c, vec3(1.), max(flash,0.)); c = mix(c, vec3(0.), max(-flash,0.));
    gl_FragColor = linearToOutputTexel(vec4(c,1.)); }` }));

// ---------- per-frame world state ----------
function applyLight(L) {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun || '#ffffff'); sun.intensity = L.sunI ?? 0;
  scene.fog.color.set(L.fog); scene.fog.near = L.fogNear; scene.fog.far = L.fogFar;
  skyU.top.value.set(L.skyTop); skyU.hor.value.set(L.skyHor);
  inkU.sat.value = L.sat ?? 1.18; inkU.gain.value.set(L.gain || '#ffffff'); inkU.lift.value.set(L.lift || '#000000'); inkU.vig.value = L.vig ?? 0.22;
  waterU.deep.value.set(L.waterDeep || '#2f4a3a'); waterU.shal.value.set(L.waterShal || '#5d7f5a');
  beamMat.opacity = L.beam ?? 0.14;
}
function placeSun(L, focus) {
  const az = rx(L.az ?? 120), el = rx(L.el ?? 40); tmpV.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  sun.position.copy(focus).addScaledVector(tmpV, 80); sun.target.position.copy(focus);
}
function worldState(Wd, f) {
  const vis = Wd.vis;
  G.street.visible = vis.street; G.front.visible = vis.street && !Wd.cutaway; G.city.visible = vis.city;
  G.sewer.visible = vis.sewer; G.sewerFront.visible = vis.sewer && !Wd.cutaway; G.cut.visible = !!Wd.cutaway;
  G.farm.visible = vis.farm; G.office.visible = vis.office; sky.visible = vis.sky;
  sunBeam.visible = vis.sewer && !Wd.cutaway && !Wd.noBeam; PLUG.visible = vis.street && !vis.sewer;
  grate.rotation.z = Wd.grateLift || 0; grate.position.y = 0.005 + (Wd.grateHop || 0);
  // flag cloth
  const pa = flag.geometry.attributes.position, base = flag.userData.base;
  for (let i = 0; i < pa.count; i++) { const x = base[i * 3], y = base[i * 3 + 1]; pa.setZ(i, Math.sin(f * 0.22 + x * 3.4 + y) * 0.09 * (x + 0.75)); }
  pa.needsUpdate = true;
  cart.position.set(Wd.cartX ?? 60, 0, 3.0); cart.visible = Wd.cartX !== undefined;
  waterU.t.value = f / 30;
  // office dynamics
  const od = OF.userData; od.coins.forEach((c, i) => { c.visible = i < (Wd.coins ?? 8); });
  od.sacks.forEach((s, i) => { s.visible = i < (Wd.sacks ?? 0); });
  sewerSacks.forEach((s, i) => { s.visible = i < (Wd.sewerSacks ?? 0); });
  const sc = od.scale; sc.children.forEach(() => {}); sc.rotation.z = Wd.scaleTip || 0;
  const tk = `${Wd.tally || 0}|${Wd.tallyLabel || ''}`;
  if (tk !== od.tallyKey) { const g = od.tallyCanvas.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 600, 450); T.tallyBoard(new T.Pen(g), Wd.tally || 0, Wd.tallyLabel || ''); od.tallyTex.needsUpdate = true; od.tallyKey = tk; }
  // lantern light
  if (Wd.lamp) { lamp.position.set(...Wd.lamp.pos); lamp.intensity = Wd.lamp.i ?? 14; lamp.color.set(Wd.lamp.col || '#ffb45a'); lamp.distance = Wd.lamp.d ?? 9; } else lamp.intensity = 0;
}

const swapForNd = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (on) {
      o.userData.mat0 = o.material;
      if (o.userData.ndSkip || o === sky) { o.userData.vis0 = o.visible; o.visible = false; return; }
      o.material = o.userData.nd || ndMat;
    } else { o.material = o.userData.mat0; if (o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; } }
  });
};

window.renderFrame = (f) => {
  const S = shotAt(f), L = lightFor(S, f), C = camAt(f), Wd = worldAt(f);
  applyLight(L);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0));
  camera.fov = C.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  worldState(Wd, f);
  placeSun(L, new THREE.Vector3(...C.look));
  drawActors(actorsAt(f, T), camera, L);
  sky.position.copy(camera.position);
  if (!PROFILE.post) { renderer.setRenderTarget(null); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera); }
  else {
    renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
    const fog = scene.fog; scene.fog = null;
    swapForNd(true); renderer.setRenderTarget(rtNd); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); swapForNd(false);
    scene.fog = fog;
    inkU.px.value = QUALITY === 'cinematic' ? 2.5 : 1.7; inkU.flash.value = C.flash || 0;
    renderer.setRenderTarget(null); renderer.render(inkScene, fsCam);
  }
  og.setTransform(1, 0, 0, 1, 0, 0); og.clearRect(0, 0, W, H);
  drawOverlay(og, f, W, H, T);
  return true;
};
window.TOTAL = TOTAL; window.QUALITY = QUALITY; window.RENDER_SIZE = { width: W, height: H };
window.ready = true;
