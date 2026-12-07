
// =====================================================================
//  MAPS: Palaces (hand-made grids, visuals from Blender GLBs) and
//  the Undertrack / the Spire (seeded floors built from a Blender kit)
// =====================================================================
// legend: # wall  , polished floor  . carpet/stone  E entrance  H/h Safe Room (h = rest point)
// o pillar  s bench  x crate  (o s x are cover)  c chest  k locked chest  g Shadow post  M mid-boss
// * light  L laser grid  w lever  G gate (opens when every lever is pulled)  B the Ruler / floor boss  T Treasure  S stairs up
const MAPS = {
  academy: {
    n: 'GILDED ACADEMY', sub: 'Palace of Pride', ruler: 'headmaster', rulerLv: 6, mid: 'vice', midLv: 4, glb: 'academy.glb', music: 'explore',
    theme: { floor: '#7a0010', floor2: '#e8e2d6', wall: '#3a0008', trim: '#c9a23a', accent: '#ffd76a', cover: '#6a4524', safe: '#1b1430', fog: 0x120206 },
    lore: 'Headmaster Vane ranks every student by a number only he can see. In his Palace the school is a gilded court where the top of the class is crowned and everyone else is furniture.',
    grid: [
      '##############################',
      '#,,,,,,,,#....s.....#,,,,,,,c#',
      '#,*,,,,*,#.*..o...*.#,*,,,,*,#',
      '#,,o,,o,,#.........w,,,x,,x,,#',
      '#E,,,,,,,L...g...o..#,,,,g,,,#',
      '#,,o,,o,,#.s........#,,x,,x,,#',
      '#,*,,,,*,#.*..o...*.#,*,,,,*,#',
      '#,,,,,,,,#..c.......#,,,,M,,,#',
      '###.###.#######L#########.####',
      '#HHHH#.......*.......*.......#',
      '#HHHH#.o..o..o..o..o..o..o...#',
      '#HhHH........g...........g...#',
      '#HHHH#.o..o..o..o..o..o..o..k#',
      '#HHHH#...*.......*.....*.....#',
      '######L########.########G#####',
      '#.......x..#......#,,,,,,,,,,#',
      '#.x..x...c.#.x..x.#,*,,,,,,*,#',
      '#....g.....#..g...#,,,o,,o,,,#',
      '#.x....x.......c..#,,,,B,,,,,#',
      '#...x..g...#.x..x.#,*,,,T,,*,#',
      '#c...w...x.#......#,,,,,,,,,,#',
      '##############################',
    ],
    zones: [
      { n: 'ENTRANCE HALL', x0: 1, x1: 8, y0: 1, y1: 7, marble: true },
      { n: 'HALL OF HONORS', x0: 10, x1: 19, y0: 1, y1: 7, enc: [['monitor'], ['monitor', 'monitor'], ['monitor', 'inkhound']], lv: 1 },
      { n: 'GRAND AUDITORIUM', x0: 21, x1: 28, y0: 1, y1: 7, marble: true, enc: [['inkhound', 'prefect'], ['gradewraith', 'monitor']], lv: 3, look: 'gradewraith' },
      { n: 'SAFE ROOM', x0: 1, x1: 4, y0: 9, y1: 13, safe: true },
      { n: 'PORTRAIT CORRIDOR', x0: 6, x1: 28, y0: 9, y1: 13, enc: [['monitor', 'inkhound'], ['prefect', 'monitor'], ['inkhound', 'inkhound']], lv: 2 },
      { n: 'ARCHIVE VAULT', x0: 1, x1: 10, y0: 15, y1: 20, enc: [['inkhound', 'prefect', 'monitor'], ['gradewraith', 'inkhound']], lv: 4 },
      { n: 'DETENTION KITCHENS', x0: 12, x1: 17, y0: 15, y1: 20, enc: [['prefect', 'gradewraith'], ['prefect', 'prefect', 'monitor']], lv: 5 },
      { n: 'THRONE OF PRIDE', x0: 19, x1: 28, y0: 15, y1: 20, marble: true },
    ],
  },
  casino: {
    n: 'NEON CASINO', sub: 'Palace of Greed', ruler: 'jackpot', rulerLv: 14, mid: 'pitboss', midLv: 12, glb: 'casino.glb', unlock: 'academy',
    theme: { floor: '#0f3d2a', floor2: '#141414', wall: '#120a24', trim: '#ff2fb0', accent: '#2fffd0', cover: '#6a0d2a', safe: '#1b1430', fog: 0x0a0414 },
    lore: 'Madame Jackpot owns the debts of half the city. Her Palace is a casino where the house never loses, because every chip on the table is somebody\'s future.',
    grid: [
      '##############################',
      '#,,,,,,,#....x..x....#,,,,,,c#',
      '#,*,,*,,#.x...*....x.#,s,,s,,#',
      '#E,o,,o,L....g.......L,,,g,,,#',
      '#,,,,,,,#.x..x..x..x.#,s,,s,,#',
      '#,*,,*,,#.....*......#,,,,*,,#',
      '#,,,,,,,#c...x..x...k#,,w,,,,#',
      '####.##########.#######.######',
      '#HHHH#..............*........#',
      '#HhHH...x..x..g..x..x..x..x..#',
      '#HHHH#.......*.....M.....*...#',
      '######L#################L#####',
      '#......#,,,,,,,,,,,,,#.......#',
      '#.x..x.#,,o,,,,,,,o,,#..x..x.#',
      '#...g..G,,,,,,,,,,,,,#...g...#',
      '#.x..x.#,,o,,,B,,,o,,#.x..x..#',
      '#c.....#,,,,,,T,,,,,,#......c#',
      '#..x...#,,*,,,,,,*,,,#.x...x.#',
      '#......###############.......#',
      '#.x..x.w.....g.........x..k..#',
      '#....g.......................#',
      '##############################',
    ],
    zones: [
      { n: 'LOBBY OF CHANCE', x0: 1, x1: 7, y0: 1, y1: 6, marble: true },
      { n: 'CARD FLOOR', x0: 9, x1: 20, y0: 1, y1: 6, enc: [['chipimp', 'chipimp'], ['dealer', 'chipimp'], ['roulette']], lv: 9 },
      { n: 'HIGH ROLLER LOUNGE', x0: 22, x1: 28, y0: 1, y1: 6, marble: true, enc: [['roulette', 'dealer'], ['slotgolem', 'chipimp']], lv: 11, look: 'dealer' },
      { n: 'SAFE ROOM', x0: 1, x1: 4, y0: 8, y1: 10, safe: true },
      { n: 'SLOT ALLEY', x0: 6, x1: 28, y0: 8, y1: 10, enc: [['slotgolem', 'chipimp'], ['dealer', 'roulette']], lv: 10 },
      { n: 'COUNTING ROOM', x0: 1, x1: 6, y0: 12, y1: 20, enc: [['dealer', 'slotgolem', 'chipimp'], ['roulette', 'roulette']], lv: 12 },
      { n: 'BACK OFFICE', x0: 7, x1: 21, y0: 19, y1: 20, enc: [['slotgolem', 'dealer']], lv: 12 },
      { n: 'VAULT TABLE', x0: 22, x1: 28, y0: 12, y1: 20, enc: [['roulette', 'slotgolem', 'dealer'], ['slotgolem', 'slotgolem']], lv: 13 },
      { n: 'JACKPOT STAGE', x0: 8, x1: 20, y0: 12, y1: 18, marble: true },
    ],
  },
  cathedral: {
    n: 'CLOCKWORK CATHEDRAL', sub: 'Palace of Wrath', ruler: 'archbishop', rulerLv: 24, mid: 'deacon', midLv: 21, glb: 'cathedral.glb', unlock: 'casino',
    theme: { floor: '#2a2a33', floor2: '#c8c2b0', wall: '#1d1a22', trim: '#8fa8ff', accent: '#ffb347', cover: '#3a2a1a', safe: '#1b1430', fog: 0x06060c },
    lore: 'Archbishop Tock believes punishment is the only clock that keeps time. In his Palace the city\'s church is a cathedral of gears, and every bell tolls for someone who stepped out of line.',
    grid: [
      '##############################',
      '#,,,,,,#.......o.......#,,,,c#',
      '#,*,,*,#.s.s.s.*.s.s.s.#,*,,,#',
      '#E,,,,,L.......g.......L,,x,,#',
      '#,,o,,,#.s.s.s...s.s.s.#,,,,,#',
      '#,*,,*,#.......o.......#,*,M,#',
      '#,,,,,,#.c...........w.#,,,,,#',
      '###.####.###########.###.#####',
      '#HHHH#.....x.....*.....x.....#',
      '#HhHH...o.....o..g..o.....o..#',
      '#HHHH#.....x.....*.....x....k#',
      '######.###################G###',
      '#...........#,,,,,,,,,,,,,,,,#',
      '#.x...x..g..#,,o,,,,,,,,,,o,,#',
      '#.....*.....#,,,,,,,,,,,,,,,,#',
      '#.x...x...x.#,,*,,,,B,,,,*,,,#',
      '#.....c.....#,,,,,,,,,,,,,,,,#',
      '#.x..x..g.x.#,,o,,,,T,,,,o,,,#',
      '#...........#,,,,,,,,,,,,,,,,#',
      '#.c..w..x...#,,,,,,,,,,,,,,,,#',
      '#...........#,,,,,,,,,,,,,,,,#',
      '##############################',
    ],
    zones: [
      { n: 'NARTHEX', x0: 1, x1: 6, y0: 1, y1: 6, marble: true },
      { n: 'NAVE OF HOURS', x0: 8, x1: 22, y0: 1, y1: 6, enc: [['acolyte', 'acolyte'], ['bellhound', 'acolyte'], ['censer']], lv: 17 },
      { n: 'BELL CHAPEL', x0: 24, x1: 28, y0: 1, y1: 6, marble: true, enc: [['censer', 'bellhound'], ['clockknight']], lv: 20, look: 'censer' },
      { n: 'SAFE ROOM', x0: 1, x1: 4, y0: 8, y1: 10, safe: true },
      { n: 'GEAR CLOISTER', x0: 6, x1: 28, y0: 8, y1: 10, enc: [['bellhound', 'censer'], ['clockknight', 'acolyte']], lv: 19 },
      { n: 'CRYPT OF PENANCE', x0: 1, x1: 11, y0: 12, y1: 20, enc: [['clockknight', 'acolyte', 'bellhound'], ['censer', 'censer']], lv: 21 },
      { n: 'THE GREAT CLOCK', x0: 13, x1: 28, y0: 12, y1: 20, marble: true },
    ],
  },
  // the crew's home turf between heists (Daily Life). 1-7 activity spots, r m y t f where the crew hang out
  town: {
    n: 'LANTERNSIDE', sub: 'Home turf between heists', kind: 'hub', glb: 'town.glb', music: 'calm',
    theme: { floor: '#2a2833', floor2: '#8a7f72', wall: '#3a2f4a', trim: '#e60012', accent: '#ffc46b', cover: '#5a4636', safe: '#241a38', fog: 0x0d0a1c },
    lore: 'Lanternside: a few blocks of old shops, a school with a leaky gym and a rooftop nobody else uses. By day you are students. By night the Mirror Room opens.',
    grid: [
      '##############################',
      '#HHHHHH#,,,*,,,,#.....*......#',
      '#HHHHHH#,x,x,x,,#.x..x..x..m.#',
      '#HHhHHH#,,,,,,1,#.....2......#',
      '#HHHrHH#,x,x,x,,#.x..x..x....#',
      '#HHHHHH#,,,,,,,,#............#',
      '###,#######,##########.#######',
      '#,,o,,,,,,o,,,#.o....o....o..#',
      '#,s,,,,x,,,s,,,..............#',
      '#,,,,,y,,,,,,,,......3......E#',
      '#,s,,,,x,,,s,,#..t...........#',
      '#,,o,,,,,,o,,,#.o....o....o..#',
      '#,,,,,,*,,,,,,#......*.......#',
      '####,#######,######.#####.####',
      '#,,,*,,,,#......#.....#,,*,,,#',
      '#,x,,x,,f#.x..x.#.x.x.#,o,,o,#',
      '#,,,4,,,,#..5...#..6..#,,7,,,#',
      '#,x,,x,,,#.x..x.#.....#,o,,o,#',
      '#,,,,,,,,#......#.....#,,,,,,#',
      '##############################',
    ],
    zones: [
      { n: 'ROOFTOP HIDEOUT', x0: 1, x1: 6, y0: 1, y1: 5, safe: true },
      { n: 'CLASSROOM 2-B', x0: 8, x1: 15, y0: 1, y1: 5, marble: true },
      { n: 'OLD GYM', x0: 17, x1: 28, y0: 1, y1: 5 },
      { n: 'SCHOOL COURTYARD', x0: 1, x1: 13, y0: 7, y1: 12 },
      { n: 'LANTERN STREET', x0: 14, x1: 28, y0: 7, y1: 12 },
      { n: 'NIGHT OWL CAFE', x0: 1, x1: 8, y0: 14, y1: 18 },
      { n: 'WORKSHOP', x0: 10, x1: 15, y0: 14, y1: 18 },
      { n: 'CORNER CLINIC', x0: 17, x1: 21, y0: 14, y1: 18 },
      { n: 'THE MIRROR ROOM', x0: 23, x1: 28, y0: 14, y1: 18, marble: true },
    ],
    spots: { 1: 'study', 2: 'train', 3: 'board', 4: 'cafe', 5: 'craft', 6: 'clinic', 7: 'mirror' },
    hangs: { r: 'the rooftop', m: 'the old gym', y: 'the courtyard', t: 'Lantern Street', f: 'the Night Owl Cafe' },
  },
};
const PALACE_ORDER = ['academy', 'casino', 'cathedral'];
// ---------------------------------------------------------------- seeded dungeon floors
const DUNGEONS = {
  undertrack: { n: 'THE UNDERTRACK', sub: 'Tunnels under the city', kit: 'kit', style: 'track', base: 2, step: 1.4, maxFloor: 24, bossEvery: 4,
    theme: { floor: '#2b2b30', floor2: '#3a3a40', wall: '#1a1416', trim: '#e60012', accent: '#ffe600', cover: '#4a3a2a', fog: 0x070506 },
    lore: 'Below the subway lies the Undertrack: a collective Palace made of everyone\'s small grudges. Requests from people in the city lead you to the Shadows that grew down here.',
    tiers: [[['ratking'], ['ratking', 'monitor'], ['inkhound', 'ratking']], [['conductor', 'ratking'], ['chipimp', 'conductor'], ['roulette', 'ratking']], [['sentry', 'conductor'], ['censer', 'sentry'], ['bellhound', 'conductor', 'sentry']]] },
  spire: { n: 'THE SPIRE', sub: 'A tower that grows every night', kit: 'kit', style: 'spire', base: 8, step: 1.8, maxFloor: 30, bossEvery: 5,
    theme: { floor: '#1a2240', floor2: '#26305a', wall: '#0d1020', trim: '#6fe0ff', accent: '#b98cff', cover: '#202a50', fog: 0x04060e },
    lore: 'At midnight the old clock tower downtown keeps rising. Its floors rearrange every visit, and something at the top is waiting for climbers.',
    tiers: [[['prefect', 'gradewraith'], ['inkhound', 'prefect']], [['dealer', 'slotgolem'], ['conductor', 'roulette'], ['clockknight']], [['clockknight', 'censer'], ['sentry', 'acolyte', 'bellhound'], ['clockknight', 'sentry']]] },
};
function rng32(seed) { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function dungeonLv(id, floor) { const D = DUNGEONS[id]; return Math.round(D.base + (floor - 1) * D.step); }
function genDungeon(id, floor, seed) {
  const D = DUNGEONS[id], R = rng32(seed * 7919 + floor * 104729 + (id === 'spire' ? 31 : 7)), W = 28, H = 20, ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const g = Array.from({ length: H }, () => Array(W).fill('#'));
  const rooms = [], boss = floor % D.bossEvery === 0;
  for (let t = 0; t < 600 && rooms.length < (boss ? 6 : 7); t++) {
    const w = ri(4, 7), h = ri(3, 5), x = ri(1, W - w - 2), y = ri(1, H - h - 2);
    if (rooms.some(r => x <= r.x + r.w + 1 && x + w + 1 >= r.x && y <= r.y + r.h + 1 && y + h + 1 >= r.y)) continue;
    rooms.push({ x, y, w, h, cx: x + (w >> 1), cy: y + (h >> 1) });
  }
  rooms.sort((a, b) => a.cx - b.cx || a.cy - b.cy);
  for (const r of rooms) for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) g[y][x] = '.';
  const carve = (x, y) => { if (g[y][x] === '#') g[y][x] = ','; };
  for (let i = 1; i < rooms.length; i++) { const a = rooms[i - 1], b = rooms[i]; let x = a.cx, y = a.cy; const hFirst = R() < .5;
    if (hFirst) { while (x !== b.cx) { carve(x, y); x += Math.sign(b.cx - x); } while (y !== b.cy) { carve(x, y); y += Math.sign(b.cy - y); } }
    else { while (y !== b.cy) { carve(x, y); y += Math.sign(b.cy - y); } while (x !== b.cx) { carve(x, y); x += Math.sign(b.cx - x); } } }
  const free = r => { const c = []; for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) if (g[y][x] === '.' && x !== r.cx && y !== r.cy) c.push([x, y]); return c; };
  const put = (r, ch, n) => { for (let k = 0; k < n; k++) { const f = free(r); if (!f.length) return; const [x, y] = f[Math.floor(R() * f.length)]; g[y][x] = ch; } };
  const first = rooms[0], last = rooms[rooms.length - 1];
  g[first.cy][first.cx] = 'E'; g[last.cy][last.cx] = 'S';
  if (boss) { const bx = last.cx - 1 >= last.x ? last.cx - 1 : last.cx + 1; g[last.cy][bx] = 'B'; }
  const zones = [];
  rooms.forEach((r, i) => {
    if (i > 0 && r !== last) { g[r.cy][r.cx] = 'g'; put(r, 'x', ri(1, 3)); if (R() < .5) put(r, 'c', 1); if (R() < .15) put(r, 'k', 1); if (r.w * r.h > 20 && R() < .4) { const f = free(r); if (f.length) { const [x, y] = f[0]; g[y][x] = 'g'; } } }
    else if (i > 0) { put(r, boss ? 'o' : 'x', 2); if (!boss) { const f = free(r); if (f.length) { const [x, y] = f[0]; g[y][x] = 'g'; } } }
    if (r.w >= 5 && R() < .5) put(r, '*', 1);
    zones.push({ n: (i === 0 ? 'LANDING' : r === last ? (boss ? 'GUARDIAN\'S ROOM' : 'STAIRWELL') : D.style === 'track' ? pick2(R, ['PLATFORM', 'SIGNAL ROOM', 'SIDING', 'MAINTENANCE BAY', 'TICKET HALL']) : pick2(R, ['GALLERY', 'CLOCK LOFT', 'MIRROR HALL', 'BELL LANDING', 'ARCHIVE'])), x0: r.x, x1: r.x + r.w - 1, y0: r.y, y1: r.y + r.h - 1, enc: i === 0 ? null : D.tiers[Math.min(2, Math.floor((floor - 1) / Math.max(1, Math.floor(D.maxFloor / 3))))], lv: dungeonLv(id, floor) });
  });
  return { grid: g.map(r => r.join('')), zones };
}
function pick2(R, a) { return a[Math.floor(R() * a.length)]; }
// one place to ask "what is this map?"
function mapDef(id, floor, seed) {
  if (MAPS[id]) return Object.assign({ id, floor: 0, kind: 'palace' }, MAPS[id]);
  const D = DUNGEONS[id]; if (!D) return null; const f = genDungeon(id, floor, seed);
  return { id, floor, seed, kind: 'dungeon', n: D.n + ' · ' + (id === 'spire' ? 'FLOOR ' + floor : 'B' + floor), sub: D.sub, theme: D.theme, grid: f.grid, zones: f.zones, lore: D.lore, boss: floor % D.bossEvery === 0 ? 'warden' : null, bossLv: dungeonLv(id, floor) + 2 };
}
