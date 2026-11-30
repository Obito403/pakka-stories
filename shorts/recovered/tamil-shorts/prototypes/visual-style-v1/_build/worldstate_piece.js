function worldState(W, f) {
  for (const k in sets) sets[k].visible = k === W.scene;
  const o = W.o || {};
  if (W.scene === 'tea') {
    A.jug.visible = !!o.jug.vis; A.jug.position.set(o.jug.x, o.jug.y, o.jug.z); A.jug.rotation.set(0, 0, o.jug.tilt);
    A.stream.visible = !!o.stream.vis; const len = Math.max(0.01, o.stream.y0 - o.stream.y1);
    A.stream.scale.set(1, len, 1); A.stream.position.set(o.stream.x, o.stream.y1 + len / 2, o.stream.z);
    A.glass.position.set(o.glass.x, o.glass.y, o.glass.z); const fl = Math.max(0.01, o.glass.fill); A.fill.scale.y = fl; A.fill.position.y = 0.008 + 0.05 * fl;
    A.note.visible = !!o.note.vis; A.note.position.set(o.note.x, o.note.y, o.note.z); A.note.rotation.set(0, o.note.ry || 0, o.note.rz || 0);
    A.steam.forEach((m, i) => { const k = ((W.t * 0.02 + i / A.steam.length) % 1); m.position.set(-1.35 + Math.sin(k * 7 + i) * 0.07, 1.45 + k * 0.95, -1.3); m.scale.setScalar(0.45 + k * 1.3); m.visible = k < 0.95; });
  } else if (W.scene === 'shop') {
    A.drawer.position.z = A.drawerBase + o.drawer * 0.38;
    A.coins.forEach((c) => { c.m.visible = (c.i * 3 + c.s) < o.coins; });
    const ts = Math.max(0.001, o.tag); A.tag.scale.set(ts, ts, ts);
    A.note.visible = !!o.note.vis; A.note.position.set(o.note.x, o.note.y, o.note.z); A.note.rotation.set(0, o.note.ry || 0, o.note.rz || 0);
  } else if (W.scene === 'street') {
    A.flags.forEach(({ m, k, y0 }) => { const s = Math.sin(W.t * 0.22 + k * 0.9); m.rotation.z = s * 0.28; m.position.y = y0 + s * 0.02; });
    A.bag.position.set(o.bag.x, o.bag.y, o.bag.z);
  }
}
