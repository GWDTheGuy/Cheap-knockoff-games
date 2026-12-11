// Low-polygon furniture and street pieces for the small Story maps. Everything of one colour is merged
// into one mesh, so a furnished room costs a handful of draw calls.
// An entry is [piece, cell x, cell y, turn in degrees, options]. Pieces face +z (south) before turning.

const WOOD = 0x7a5234, DARKWOOD = 0x3e2a1e, STEEL = 0x6a7280, WHITE = 0xe8e2d4, BLACK = 0x1c1a20, RED = 0xb0202c,
  BLUE = 0x2f5586, GREEN = 0x3f6e48, LEAF = 0x4f8a50, SAND = 0xd8bd84, PINK = 0xd98a9a, GOLD = 0xc9a23a, CLOTH = 0x8a6a8a, LAMP = 0xffe2a8, SKY = 0x9fd0ff, WATER = 0x2c6a8a;

// each piece: add(shape, colour, [w,h,d], x, y, z, glow, turnZ). y is the bottom of the part.
const PIECES = {
  table(add, o) { const c = o.color ?? WOOD, w = o.w ?? 1.5, d = o.d ?? .9; add('box', c, [w, .08, d], 0, .72, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) add('box', DARKWOOD, [.1, .72, .1], sx * (w / 2 - .12), 0, sz * (d / 2 - .12)); return [w, d]; },
  lowtable(add, o) { const c = o.color ?? DARKWOOD, w = o.w ?? 1.8, d = o.d ?? 1; add('box', c, [w, .09, d], 0, .34, 0); for (const sx of [-1, 1]) add('box', c, [.14, .34, d - .2], sx * (w / 2 - .14), 0, 0); return [w, d]; },
  chair(add, o) { const c = o.color ?? WOOD; add('box', c, [.55, .07, .55], 0, .45, 0); add('box', c, [.55, .6, .07], 0, .5, -.25); for (const sx of [-1, 1]) for (const sz of [-1, 1]) add('box', DARKWOOD, [.07, .45, .07], sx * .22, 0, sz * .22); return [.55, .55]; },
  cushion(add, o) { add('box', o.color ?? RED, [.65, .12, .65], 0, 0, 0); return null; },
  bench(add, o) { const c = o.color ?? WOOD; add('box', c, [2, .09, .55], 0, .45, 0); add('box', c, [2, .35, .07], 0, .7, -.25); for (const sx of [-1, 1]) add('box', BLACK, [.12, .45, .5], sx * .85, 0, 0); return [2, .6]; },
  sofa(add, o) { const c = o.color ?? CLOTH; add('box', c, [2.2, .45, .9], 0, 0, 0); add('box', c, [2.2, .6, .25], 0, .45, -.33); for (const sx of [-1, 1]) add('box', c, [.25, .3, .9], sx * .98, .45, 0); return [2.2, .9]; },
  bed(add, o) { add('box', DARKWOOD, [1.3, .35, 2.2], 0, 0, 0); add('box', o.color ?? BLUE, [1.22, .2, 1.6], 0, .35, .25); add('box', WHITE, [.9, .16, .45], 0, .35, -.8); add('box', DARKWOOD, [1.3, .9, .12], 0, 0, -1.12); return [1.3, 2.2]; },
  futon(add, o) { add('box', WHITE, [1.1, .14, 2], 0, 0, 0); add('box', o.color ?? PINK, [1.12, .1, 1.3], 0, .1, .35); add('box', WHITE, [.7, .12, .35], 0, .14, -.75); return null; },
  counter(add, o) { const w = o.w ?? 2.6; add('box', o.color ?? WOOD, [w, .95, .7], 0, 0, 0); add('box', WHITE, [w + .1, .08, .8], 0, .95, 0); return [w, .8]; },
  kitchen(add) { add('box', WHITE, [2.4, .9, .65], 0, 0, 0); add('box', STEEL, [2.5, .07, .72], 0, .9, 0); add('cyl', BLACK, [.34, .05, .34], -.6, .97, 0); add('cyl', BLACK, [.34, .05, .34], .05, .97, 0); add('box', STEEL, [.55, .08, .45], .75, .94, 0); add('cyl', RED, [.3, .22, .3], -.6, 1.02, 0); add('box', WOOD, [2.4, .7, .3], 0, 1.8, -.18); return [2.5, .75]; },
  desk(add, o) { const c = o.color ?? DARKWOOD; add('box', c, [1.7, .09, .85], 0, .74, 0); add('box', c, [.5, .74, .8], -.58, 0, 0); add('box', c, [.1, .74, .8], .78, 0, 0); add('box', WHITE, [.4, .02, .3], .2, .83, .1); add('box', BLACK, [.05, .35, .05], .62, .83, -.2); add('box', LAMP, [.3, .14, .3], .62, 1.18, -.2, true); return [1.7, .85]; },
  books(add) { add('box', DARKWOOD, [1.8, 2.3, .45], 0, 0, 0); const cs = [RED, BLUE, GREEN, GOLD, CLOTH, WHITE]; for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) add('box', cs[(i * 5 + r) % 6], [.13, .34 + ((i + r) % 3) * .04, .06], -.7 + i * .175, .2 + r * .52, .22); return [1.8, .5]; },
  wardrobe(add, o) { add('box', o.color ?? WOOD, [1.6, 2.4, .6], 0, 0, 0); add('box', DARKWOOD, [.04, 2.2, .03], 0, .1, .31); for (const sx of [-1, 1]) add('box', GOLD, [.06, .18, .05], sx * .12, 1.15, .32); return [1.6, .6]; },
  mirror(add, o) { add('box', o.color ?? GOLD, [1, 2, .12], 0, .1, 0); add('box', SKY, [.82, 1.8, .04], 0, .2, .07, true); return [1, .3]; },
  vanity(add) { add('box', WHITE, [1.4, .8, .55], 0, 0, 0); add('box', GOLD, [1, 1, .08], 0, .8, -.2); add('box', SKY, [.86, .86, .03], 0, .87, -.15, true); for (let i = 0; i < 5; i++) add('box', LAMP, [.1, .1, .08], -.4 + i * .2, 1.8, -.18, true); for (let i = 0; i < 4; i++) add('cyl', [RED, PINK, GOLD, BLACK][i], [.1, .2, .1], -.45 + i * .17, .8, .05); return [1.4, .6]; },
  tv(add) { add('box', DARKWOOD, [1.4, .45, .45], 0, 0, 0); add('box', BLACK, [1.3, .75, .08], 0, .5, 0); add('box', 0x36506a, [1.18, .63, .02], 0, .56, .05, true); return [1.4, .5]; },
  plant(add, o) { add('cyl', o.color ?? 0x9a5a3a, [.5, .45, .5], 0, 0, 0); add('ball', LEAF, [.85, .8, .85], 0, .4, 0); add('ball', GREEN, [.55, .55, .55], .18, .95, .08); return [.6, .6]; },
  pine(add) { add('cyl', DARKWOOD, [.25, 1.2, .25], 0, 0, 0); add('ball', GREEN, [1.8, .7, 1.4], .2, 1.05, 0); add('ball', LEAF, [1.2, .55, 1.1], -.35, 1.65, .1); add('ball', GREEN, [.9, .45, .8], .25, 2.15, -.05); return [.5, .5]; },
  palm(add) { for (let i = 0; i < 5; i++) add('cyl', WOOD, [.28 - i * .02, .6, .28 - i * .02], i * .07, i * .58, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add('box', i % 2 ? LEAF : GREEN, [1.5, .07, .35], .32 + Math.cos(a) * .65, 2.9 - (i % 2) * .08, Math.sin(a) * .65, false, 0, -a); } return [.5, .5]; },
  sakura(add) { add('cyl', DARKWOOD, [.3, 1.6, .3], 0, 0, 0); for (const [x, y, z, s] of [[0, 1.4, 0, 1.7], [.7, 1.9, .2, 1.2], [-.65, 1.85, -.1, 1.3], [.1, 2.4, -.15, 1.1]]) add('ball', PINK, [s, s * .7, s], x, y, z); return [.5, .5]; },
  streetlamp(add) { add('cyl', BLACK, [.16, 3.6, .16], 0, 0, 0); add('box', BLACK, [.5, .08, .2], .2, 3.55, 0); add('box', LAMP, [.34, .22, .34], .38, 3.28, 0, true); return [.3, .3]; },
  lantern(add, o) { add('cyl', o.color ?? RED, [.42, .55, .42], 0, o.y ?? 2.4, 0, true); add('box', BLACK, [.46, .07, .46], 0, (o.y ?? 2.4) + .55, 0); add('box', BLACK, [.46, .07, .46], 0, (o.y ?? 2.4) - .05, 0); return null; },
  stonelamp(add) { add('box', 0x8a8a86, [.55, .2, .55], 0, 0, 0); add('cyl', 0x8a8a86, [.22, .7, .22], 0, .2, 0); add('box', LAMP, [.34, .3, .34], 0, .9, 0, true); add('box', 0x77776f, [.7, .18, .7], 0, 1.2, 0); return [.6, .6]; },
  car(add, o) { const c = o.color ?? BLUE; add('box', c, [1.7, .55, 3.3], 0, .32, 0); add('box', c, [1.55, .55, 1.7], 0, .87, -.2); add('box', SKY, [1.58, .36, 1.5], 0, .95, -.2, true); add('box', c, [1.6, .08, 1.72], 0, 1.42, -.2); for (const sx of [-1, 1]) for (const sz of [-1.1, 1.1]) add('cyl', BLACK, [.62, .22, .62], sx * .82, .31, sz, false, Math.PI / 2); for (const sx of [-.55, .55]) add('box', LAMP, [.3, .14, .05], sx, .6, 1.66, true); return [1.8, 3.4]; },
  stall(add, o) { add('box', WOOD, [2.2, .9, .9], 0, 0, 0); for (const sx of [-1, 1]) add('box', DARKWOOD, [.09, 2.3, .09], sx * 1.05, 0, -.4); const c = o.color ?? RED; for (let i = 0; i < 6; i++) add('box', i % 2 ? WHITE : c, [.38, .07, 1.2], -.95 + i * .38, 2.3, 0); for (let i = 0; i < 6; i++) add('ball', [RED, GOLD, GREEN, PINK, 0xe0803a][i % 5], [.26, .24, .26], -.8 + i * .32, .9, .15); return [2.3, 1]; },
  signboard(add, o) { add('box', DARKWOOD, [.1, 1.2, .1], 0, 0, 0); add('box', o.color ?? WHITE, [1.2, .7, .08], 0, 1.1, 0); add('box', BLACK, [.9, .08, .02], 0, 1.55, .05); add('box', BLACK, [.7, .08, .02], 0, 1.3, .05); return [1.2, .3]; },
  window(add, o) { const w = o.w ?? 1.8; add('box', o.frame ?? WHITE, [w + .14, 1.44, .06], 0, 1.4, 0); add('box', o.color ?? SKY, [w, 1.3, .03], 0, 1.47, .04, true); add('box', o.frame ?? WHITE, [.07, 1.3, .03], 0, 1.47, .07); return null; },
  door(add, o) { add('box', DARKWOOD, [1.4, 2.5, .08], 0, 0, 0); add('box', o.color ?? WOOD, [1.2, 2.38, .04], 0, 0, .05); add('box', GOLD, [.09, .09, .08], .4, 1.1, .09); return null; },
  shoji(add, o) { const w = o.w ?? 2.4; add('box', 0xf2ead2, [w, 2.5, .08], 0, 0, 0, true); for (let i = 0; i <= 4; i++) add('box', DARKWOOD, [.06, 2.5, .11], -w / 2 + i * w / 4, 0, 0); for (let i = 0; i < 4; i++) add('box', DARKWOOD, [w, .05, .11], 0, .45 + i * .66, 0); return o.solid ? [w, .2] : null; },
  scroll(add) { add('box', DARKWOOD, [.8, .08, .07], 0, 2.8, 0); add('box', WHITE, [.7, 1.7, .04], 0, 1.1, 0); add('box', BLACK, [.1, .9, .02], 0, 1.5, .03); add('box', RED, [.12, .12, .02], .18, 1.25, .03); add('box', DARKWOOD, [.8, .08, .07], 0, 1.05, 0); return null; },
  teaset(add) { add('cyl', BLACK, [.3, .2, .3], -.15, .43, 0); add('cyl', GREEN, [.14, .1, .14], .22, .43, .08); add('cyl', WHITE, [.12, .09, .12], .25, .43, -.2); return null; },
  rack(add) { add('box', STEEL, [2, .06, .06], 0, 1.7, 0); for (const sx of [-1, 1]) add('box', STEEL, [.07, 1.7, .07], sx * 1, 0, 0); const cs = [RED, WHITE, BLUE, BLACK, PINK, GOLD, GREEN]; for (let i = 0; i < 7; i++) add('box', cs[i], [.16, .95, .5], -.78 + i * .26, .72, 0); return [2.1, .6]; },
  backdrop(add, o) { add('box', o.color ?? 0xf0d6dc, [3.4, 2.9, .06], 0, .05, 0, true); add('box', o.color ?? 0xf0d6dc, [3.4, .04, 1.5], 0, .02, .75, true); for (const sx of [-1, 1]) add('box', BLACK, [.09, 3.1, .09], sx * 1.8, 0, 0); return [3.6, .3]; },
  softbox(add) { add('cyl', BLACK, [.07, 1.9, .07], 0, 0, 0); add('box', BLACK, [.8, .8, .2], 0, 1.7, 0); add('box', 0xffffff, [.7, .7, .03], 0, 1.75, .12, true); for (const sx of [-1, 1]) add('box', BLACK, [.55, .05, .06], sx * .2, 0, 0); return [.7, .4]; },
  camera(add) { for (const sx of [-1, 1]) add('box', BLACK, [.05, 1.25, .05], sx * .2, 0, .1, false, sx * .16); add('box', BLACK, [.05, 1.25, .05], 0, 0, -.22); add('box', BLACK, [.36, .26, .26], 0, 1.25, 0); add('cyl', STEEL, [.17, .24, .17], 0, 1.38, .22, false, 0, 0, Math.PI / 2); return [.5, .5]; },
  frame(add, o) { add('box', GOLD, [.8, .62, .05], 0, 1.6, 0); add('box', o.color ?? 0xf0e8da, [.66, .48, .02], 0, 1.67, .03); add('box', CLOTH, [.24, .28, .01], 0, 1.72, .045); return null; },
  floorlamp(add) { add('cyl', BLACK, [.4, .06, .4], 0, 0, 0); add('cyl', BLACK, [.06, 1.5, .06], 0, 0, 0); add('cyl', LAMP, [.5, .4, .5], 0, 1.45, 0, true); return [.45, .45]; },
  suitcase(add) { add('box', RED, [.5, .75, .28], 0, .06, 0); add('box', BLACK, [.3, .12, .06], 0, .81, 0); add('box', BLUE, [.45, .6, .26], .55, .06, .1); add('box', BLACK, [.26, .1, .06], .55, .66, .1); return [1.1, .5]; },
  crate(add, o) { add('box', o.color ?? WOOD, [1, .8, 1], 0, 0, 0); for (const y of [.12, .6]) add('box', DARKWOOD, [1.04, .08, 1.04], 0, y, 0); return [1, 1]; },
  buoy(add) { add('cyl', RED, [.7, .5, .7], 0, 0, 0); add('cyl', WHITE, [.5, .4, .5], 0, .5, 0); add('ball', RED, [.35, .35, .35], 0, .88, 0); return [.7, .7]; },
  boat(add, o) { const c = o.color ?? WHITE; add('box', c, [1.8, .6, 3.6], 0, .15, 0); add('box', BLUE, [1.84, .18, 3.64], 0, .15, 0); add('box', c, [1.2, .55, 1], 0, .75, -.6); add('box', SKY, [1.22, .25, .8], 0, .95, -.6, true); add('cyl', DARKWOOD, [.09, 1.6, .09], 0, .75, .9); return [1.9, 3.7]; },
  hurdle(add) { for (const sx of [-1, 1]) add('box', STEEL, [.07, .85, .07], sx * .6, 0, 0); add('box', WHITE, [1.3, .14, .07], 0, .72, 0); add('box', RED, [.3, .15, .08], 0, .715, 0); return [1.3, .3]; },
  post(add, o) { add('cyl', o.color ?? WHITE, [.14, o.h ?? 1.1, .14], 0, 0, 0); add('box', o.flag ?? RED, [.45, .3, .04], .24, (o.h ?? 1.1) - .32, 0); return [.25, .25]; },
  strip(add, o) { add('box', o.color ?? WHITE, [o.w ?? 4, .02, o.d ?? .12], 0, .02, 0); return null; },
  rug(add, o) { add('box', o.color ?? RED, [o.w ?? 3, .03, o.d ?? 2], 0, 0, 0); add('box', o.trim ?? GOLD, [(o.w ?? 3) - .3, .035, (o.d ?? 2) - .3], 0, 0, 0); add('box', o.color ?? RED, [(o.w ?? 3) - .45, .04, (o.d ?? 2) - .45], 0, 0, 0); return null; },
  tatami(add, o) { const w = o.w ?? 8, d = o.d ?? 8; add('box', 0xb8a860, [w, .04, d], 0, 0, 0); for (let i = 1; i < Math.round(w / 2); i++) add('box', 0x3a4a30, [.07, .045, d], -w / 2 + i * 2, 0, 0); for (let i = 1; i < Math.round(d / 4); i++) add('box', 0x3a4a30, [w, .045, .07], 0, 0, -d / 2 + i * 4); return null; },
  water(add, o) { add('box', o.color ?? WATER, [o.w ?? 4, .06, o.d ?? 4], 0, .01, 0, true); for (let i = 0; i < 5; i++) add('box', SKY, [(o.w ?? 4) * .3, .062, .07], (i % 2 ? .22 : -.2) * (o.w ?? 4), .012, -(o.d ?? 4) / 2 + (i + .5) * (o.d ?? 4) / 5, true); return o.solid ? [o.w ?? 4, o.d ?? 4] : null; },
  sand(add, o) { add('box', o.color ?? SAND, [o.w ?? 4, .03, o.d ?? 4], 0, 0, 0); return null; },
  rail(add, o) { const w = o.w ?? 4; add('box', o.color ?? STEEL, [w, .08, .08], 0, 1, 0); for (let i = 0; i <= Math.round(w); i++) add('box', o.color ?? STEEL, [.07, 1, .07], -w / 2 + i * w / Math.round(w), 0, 0); return [w, .2]; },
  block(add, o) { const [w, h, d] = o.size; add('box', o.color ?? WOOD, [w, h, d], 0, o.y ?? 0, 0, o.glow); return o.solid ? [w, d] : null; },
};
export const KIT_PIECES = Object.keys(PIECES);

export function buildKit({ THREE, toon, merge, noOutline, cell }, list) {
  const group = new THREE.Group(), obstacles = [], batches = new Map(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const base = { box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(.5, .5, 1, 10), ball: new THREE.IcosahedronGeometry(.5, 1).toNonIndexed() };
  for (const [name, cx, cy, turn = 0, o = {}] of list) {
    const piece = PIECES[name]; if (!piece) { console.warn('unknown story piece', name); continue; }
    const px = cx * cell + cell / 2 + (o.dx ?? 0), pz = cy * cell + cell / 2 + (o.dz ?? 0), a = turn * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
    // the follow camera sits well back, so furniture is built a little larger than life
    const S = o.scale ?? (name === 'car' || name === 'rug' || name === 'strip' ? 1 : 1.3);
    const root = new THREE.Matrix4().makeRotationY(a).scale(new THREE.Vector3(S, S, S)).setPosition(px, o.lift ?? 0, pz);
    const add = (shape, colour, [w, h, d], x, y, z, glow, tz = 0, ty = 0, tx = 0) => {
      let g = base[shape]; g = g.index ? g.toNonIndexed() : g.clone();
      // a cylinder lying down (wheels, lenses) keeps its centre where the standing one would have had it
      m.compose(new THREE.Vector3(x, y + h / 2, z), q.setFromEuler(e.set(tx, ty, tz)), new THREE.Vector3(w, h, d));
      g.applyMatrix4(m).applyMatrix4(root);
      const key = colour + (glow ? 'g' : ''); if (!batches.has(key)) batches.set(key, { colour, glow, list: [] }); batches.get(key).list.push(g);
    };
    const foot = piece(add, o);
    if (foot && o.walk !== true) {
      // long things become a row of small circles, which is what the walking code understands
      const [w, d] = [foot[0] * S, foot[1] * S], long = Math.max(w, d), short = Math.min(w, d), r = Math.max(.25, short / 2 + .08), n = Math.max(1, Math.round(long / (r * 1.5)));
      for (let i = 0; i < n; i++) { const t = n === 1 ? 0 : -long / 2 + r + i * (long - 2 * r) / (n - 1), lx = w >= d ? t : 0, lz = w >= d ? 0 : t; obstacles.push({ x: px + lx * ca + lz * sa, z: pz - lx * sa + lz * ca, r, kind: 'prop' }); }
    }
  }
  for (const { colour, glow, list: parts } of batches.values()) {
    const geo = merge(parts); for (const g of parts) g.dispose();
    const mat = glow ? noOutline(new THREE.MeshBasicMaterial({ color: colour })) : toon({ color: colour });
    group.add(new THREE.Mesh(geo, mat));
  }
  for (const g of Object.values(base)) g.dispose();
  return { group, obstacles };
}
