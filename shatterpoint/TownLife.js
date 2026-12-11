// Townspeople, street furniture and shop signs. Cosmetic and local: nothing here is saved or sent over the network.
// The people, vending machine and shelf were generated with Meshy for this game.
import { buildKit } from './story/StoryKit.js';
const TINTS = [0x7f96c8, 0xc47a68, 0x86a874, 0xd8c08a, 0x9a88b8, 0x70767f, 0xc98a4a, 0x68a0a8];
const LINES = [
  'Lovely weather for doing absolutely nothing.', 'The vending machine ate my coins again.', 'Students these days walk so fast.',
  'The cafe does a good curry on slow nights.', 'I have been meaning to fix that sign for a year.', 'You look like you have somewhere to be.',
  'My knees say rain. My phone says sun. I trust the knees.', 'Last train was packed. Again.', 'If you see a grey cat, it owes me a fish.',
  'The workshop can fix anything. Slowly.', 'Quiet street. I like it that way.', 'Eat something warm before you go home, kid.',
];
// town: [cell x, cell y, offset x, offset z] — people who stand, and people who walk back and forth
const STANDING = [[17, 9, 0, 0, .6], [26, 10, 0, 0, -1.6], [20, 12, 0, .6, 2.9], [4, 11, 0, 0, 2.2], [9, 7, 0, 0, .2], [12, 15, 0, 0, -.6]];
const WALKERS = [{ a: [17, 8], b: [27, 8], speed: 1.15 }, { a: [27, 11], b: [18, 11], speed: .9, none: true }, { a: [2, 12], b: [13, 12], speed: 1 }];
// [model, cell x, cell y, side of the cell that touches a wall, slide along the wall]
const TOWN_PROPS = [
  ['vending', 23, 7, 'n', 0], ['vending', 24, 7, 'n', -.9], ['vending', 5, 7, 'n', 0], ['vending', 8, 12, 's', 0],
  ['shelf', 2, 14, 'n', 0], ['shelf', 7, 14, 'n', 0], ['shelf', 11, 14, 'n', 0], ['shelf', 14, 14, 'n', 0],
  ['shelf', 21, 12, 's', 0], ['shelf', 23, 12, 's', 0],
];
// [text, cell x, cell y of the doorway, which way it faces, colour]
const TOWN_SIGNS = [
  ['NIGHT OWL CAFE', 4, 13, 'n', '#e60012'], ['WORKSHOP', 12, 13, 'n', '#2f6a4a'], ['CORNER CLINIC', 19, 13, 'n', '#2b5a9a'],
  ['MIRROR ROOM', 25, 13, 'n', '#6a3a8a'], ['ROOFTOP STAIRS', 3, 6, 's', '#5a4636'], ['CLASS 2-B', 11, 6, 's', '#5a4636'], ['OLD GYM', 22, 6, 's', '#5a4636'],
];
const HEIGHT = { civ: 1.74, woman: 1.64, child: 1.24, vending: 1.9, shelf: 1.75 };
const PEOPLE = { civ: 1, woman: 1, child: 1 };
const TURN = { n: 0, s: Math.PI, w: Math.PI / 2, e: -Math.PI / 2 };
const OUT = { n: [0, -1], s: [0, 1], w: [-1, 0], e: [1, 0] };

export function createTownLife({ THREE, SkeletonUtils, toon, cell, merge, noOutline }) {
  const models = {};
  let people = [];
  const at = (cx, cy, dx = 0, dz = 0) => ({ x: cx * cell + cell / 2 + dx, z: cy * cell + cell / 2 + dz });

  async function load(loader, url) {
    await Promise.all(Object.keys(HEIGHT).map(async k => {
      try {
        const g = await Promise.race([loader.loadAsync(url(k)), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 30000))]);
        g.scene.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(g.scene, true);
        models[k] = { scene: g.scene, clips: g.animations, box, scale: HEIGHT[k] / (box.max.y - box.min.y) };
      } catch (e) { console.warn('town model ' + k + ' unavailable', e && e.message); }
    }));
  }

  // generated shop fronts for the district maps: loaded only when such a map opens
  const SHOPS = ['ramen', 'konbini', 'tower', 'arcade', 'boutique', 'metro'], shops = {};
  async function loadShops(loader, url) {
    await Promise.all(SHOPS.filter(k => !shops[k]).map(async k => {
      try {
        const g = await Promise.race([loader.loadAsync(url('shop_' + k)), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 30000))]);
        g.scene.updateMatrixWorld(true); shops[k] = { scene: g.scene, box: new THREE.Box3().setFromObject(g.scene, true) };
      } catch (e) { console.warn('shop model ' + k + ' unavailable', e && e.message); }
    }));
  }
  // [model, centre x (m), front z (m), turn in degrees, width (m), how far the front sticks out of the wall (m)]
  // Buildings face +z before turning, so 0 faces south and 180 faces north. Their backs sink into the solid block behind them.
  function buildings(W, list) {
    const mats = [];
    for (const [name, x, z, turn = 0, width = 8, out = 2.4] of list || []) {
      const M = shops[name]; if (!M) continue;
      const model = M.scene.clone(), sz = M.box.getSize(new THREE.Vector3()), s = width / sz.x;
      model.traverse(o => {
        if (!o.isMesh) return; const m = o.material;
        o.material = toon({ map: m.map, color: 0xffffff, emissiveMap: m.map, emissive: new THREE.Color(0x000000) });
        o.material.side = THREE.DoubleSide; o.material.userData.outlineParameters = { thickness: .002 }; mats.push(o.material);
      });
      const root = new THREE.Group(), inner = new THREE.Group(); inner.add(model); root.add(inner); inner.scale.setScalar(s);
      inner.position.set(-(M.box.min.x + M.box.max.x) / 2 * s, -M.box.min.y * s, -M.box.max.z * s); // front face at the origin
      const a = turn * Math.PI / 180, fx = Math.sin(a), fz = Math.cos(a), depth = sz.z * s;
      root.rotation.y = a; root.position.set(x + fx * (out - 0), 0, z + fz * out); // out metres in front of the wall line
      if (name === 'metro') root.position.set(x, 0, z);
      W.map.add(root);
      // solid along the front so nobody walks through the part that sticks out of the wall
      const n = Math.max(1, Math.round(width / 1.6)), r = .9, back = name === 'metro' ? 0 : .8; // awnings and signs stick out of the front plane, so the solid line sits a little behind them
      for (let i = 0; i < n; i++) { const t = (i - (n - 1) / 2) * (width / n), px = root.position.x + (-fz) * t - fx * back, pz = root.position.z + fx * t - fz * back; W.obstacles.push({ x: px, z: pz, r, kind: 'prop' }); }
      if (name === 'metro') { /* freestanding: obstacles above already cover its footprint */ }
    }
    return mats;
  }
  // night (slot 1) lifts the shop colours a little so windows and signs still read; day leaves them as painted
  function setShopLight(mats, night) { for (const m of mats) m.emissive.setRGB(night ? .8 : .06, night ? .8 : .06, night ? .8 : .06); }

  function copy(name, tint) {
    const M = models[name], model = PEOPLE[name] ? SkeletonUtils.clone(M.scene) : M.scene.clone();
    model.traverse(o => {
      if (!o.isMesh) return; o.frustumCulled = !PEOPLE[name];
      const m = o.material;
      const color = tint !== undefined && m.name === 'cloth' ? tint : 0xffffff;
      o.material = toon({ map: m.map, color, emissiveMap: m.map, emissive: new THREE.Color(color).multiplyScalar(.22) }); // lifted a little: the town is a night map
      o.material.userData.outlineParameters = { thickness: .0012 }; // the full outline blackens a small, far-off model
    });
    const root = new THREE.Group(), inner = new THREE.Group(); inner.add(model); root.add(inner);
    inner.scale.setScalar(M.scale);
    inner.position.set(-(M.box.min.x + M.box.max.x) / 2 * M.scale, -M.box.min.y * M.scale, -(M.box.min.z + M.box.max.z) / 2 * M.scale);
    return { root, model, size: M.box.getSize(new THREE.Vector3()).multiplyScalar(M.scale) };
  }

  // one townsperson; same shape as the game's characters (root, play, update, h) so story scenes can use it too
  function person(tint, h, kind = 'civ') {
    if (!models[kind]) return null;
    h = h || HEIGHT[kind];
    const { root, model } = copy(kind, tint); root.scale.setScalar(h / HEIGHT[kind]);
    const mixer = new THREE.AnimationMixer(model), acts = {};
    for (const c of models[kind].clips) acts[c.name.toLowerCase()] = mixer.clipAction(c);
    const C = {
      root, model, h, cur: null,
      play(name) { const n = acts[name] ? name : 'idle'; if (C.cur === n || !acts[n]) return; const old = acts[C.cur]; acts[n].reset().play(); if (old) acts[n].crossFadeFrom(old, .25, false); C.cur = n; },
      update(dt) { mixer.update(dt); },
      showWeapon() {},
    };
    C.play('idle'); mixer.update(Math.random() * 4);
    return C;
  }

  // a vending machine or shelf standing with its back to a wall
  function prop(W, name, cx, cy, side, slide = 0) {
    if (!models[name]) return;
    const { root, size } = copy(name), [ox, oz] = OUT[side], back = cell / 2 - size.z / 2 - .08;
    const p = at(cx, cy, ox * back + (oz ? slide : 0), oz * back + (ox ? slide : 0));
    root.position.set(p.x, 0, p.z); root.rotation.y = TURN[side]; W.map.add(root);
    const n = Math.max(1, Math.round(size.x / .8));
    for (let i = 0; i < n; i++) { const t = (i - (n - 1) / 2) * (size.x / n); W.obstacles.push({ x: p.x + (oz ? t : 0), z: p.z + (ox ? t : 0), r: .45, kind: 'prop' }); }
  }

  function sign(W, text, cx, cy, side, colour) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128;
    const x = c.getContext('2d'); x.fillStyle = colour; x.fillRect(0, 0, 512, 128); x.strokeStyle = '#ffe9b0'; x.lineWidth = 10; x.strokeRect(8, 8, 496, 112);
    x.fillStyle = '#fff6df'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 52px system-ui, sans-serif'; x.fillText(text, 256, 68, 460);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3, .75), new THREE.MeshBasicMaterial({ map: t }));
    m.material.userData.outlineParameters = { visible: false };
    const [ox, oz] = OUT[side], p = at(cx, cy, ox * (cell / 2 + .08), oz * (cell / 2 + .08));
    m.position.set(p.x, 3.3, p.z); m.rotation.y = side === 'n' ? Math.PI : side === 's' ? 0 : side === 'w' ? -Math.PI / 2 : Math.PI / 2; W.map.add(m);
  }

  // furniture listed by a story map: assets: [[name, cell x, cell y, wall side, slide]]
  // trim along every wall of a small place: a darker lower panel, a skirting board and a cap
  function wallTrim(D) {
    const out = [], g = D.grid, h = 5 * (D.wallH || 1), c = new THREE.Color(D.theme.wall), low = c.clone().multiplyScalar(.82).getHex(), trim = new THREE.Color(D.theme.trim).getHex();
    for (let y = 0; y < g.length; y++) for (let x = 0; x < g[y].length; x++) {
      if (g[y][x] === '#') continue;
      for (const [dx, dz] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
        if ((g[y + dz] || '')[x + dx] !== '#') continue;
        for (const [height, at, thick, color] of [[1.05, 0, .05, low], [.18, 0, .09, trim], [.1, 1.05, .09, trim], [.16, h - .16, .12, trim]]) {
          const e = cell / 2 - thick / 2;
          out.push(['block', x, y, 0, { size: dx ? [thick, height, cell] : [cell, height, thick], dx: dx * e, dz: dz * e, y: at, color, scale: 1 }]);
        }
      }
    }
    return out;
  }
  function furnish(W, list, D) {
    const pieces = D && D.floorStyle ? wallTrim(D) : [];
    for (const a of list || []) if (a[0] === 'vending' || a[0] === 'shelf') prop(W, ...a); else pieces.push(a);
    if (!pieces.length) return;
    const k = buildKit({ THREE, toon, merge, noOutline, cell }, pieces); W.map.add(k.group); W.obstacles.push(...k.obstacles);
  }

  function buildTown(W) {
    people = [];
    for (const a of TOWN_PROPS) prop(W, ...a);
    for (const s of TOWN_SIGNS) sign(W, ...s);
    STANDING.forEach(([cx, cy, dx, dz, ry], i) => {
      const C = person(TINTS[i % TINTS.length], 1.68 + (i % 3) * .05); if (!C) return;
      const p = at(cx, cy, dx, dz); C.root.position.set(p.x, 0, p.z); C.root.rotation.y = ry; W.map.add(C.root);
      people.push({ C, ry, x: p.x, z: p.z, line: i }); W.obstacles.push({ x: p.x, z: p.z, r: .45, kind: 'civ' });
    });
    WALKERS.forEach((w, i) => {
      if (w.none) return;
      const C = person(TINTS[(i + 5) % TINTS.length]); if (!C) return;
      const a = at(...w.a), b = at(...w.b); C.root.position.set(a.x, 0, a.z); C.play('walk'); W.map.add(C.root);
      people.push({ C, a, b, to: 1, speed: w.speed, x: a.x, z: a.z, line: STANDING.length + i });
    });
  }

  function update(dt, me) {
    for (const p of people) {
      const d = Math.hypot(me.x - p.x, me.z - p.z); p.C.root.visible = d < 45; if (d > 45) continue;
      let face = p.ry;
      if (p.a) {
        const goal = p.to ? p.b : p.a, dx = goal.x - p.x, dz = goal.z - p.z, left = Math.hypot(dx, dz);
        if (d < 1.8) { p.C.play('idle'); face = Math.atan2(me.x - p.x, me.z - p.z); } // stop for whoever is in the way
        else {
          p.C.play('walk'); const step = Math.min(left, p.speed * dt); if (left < .2) p.to = 1 - p.to; else { p.x += dx / left * step; p.z += dz / left * step; }
          face = Math.atan2(dx, dz); p.C.root.position.set(p.x, 0, p.z);
        }
      } else if (d < 5) face = Math.atan2(me.x - p.x, me.z - p.z);
      const r = p.C.root.rotation, turn = Math.atan2(Math.sin(face - r.y), Math.cos(face - r.y)); r.y += turn * Math.min(1, dt * 5);
      p.C.update(dt);
    }
  }

  const near = me => people.find(p => Math.hypot(me.x - p.x, me.z - p.z) < 1.9) || null;
  const clear = () => { people = []; };
  return { load, loadShops, buildings, setShopLight, person, buildTown, furnish, update, near, clear, line: i => LINES[i % LINES.length], get count() { return people.length; } };
}
