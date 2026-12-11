// Small places that only exist in Story mode. They are never listed in the travel menu and never saved as "last map".
// Grid legend (as in the game's maps): # wall  . polished floor  , stone  x crate  o pillar  s bench  * light
const PAL = { box: 0x6b4a2a, steel: 0x58606e, red: 0xc0182a, blue: 0x2b4c7a, cream: 0xe8dcc0, dark: 0x1c1c24, green: 0x2f5a40, lamp: 0xffd98a };
const b = (x, y, w, h, d, color, extra) => ({ at: [x, y], size: [w, h, d], color, ...extra });

export const STORY_MAPS = {
  st_q1: {
    n: 'THE NINTH FLOOR', sub: 'Kobe', music: 'calm', spawn: [4, 4], wallH: .72, floorStyle: 'wood',
    theme: { floor: '#a8764a', floor2: '#8a5c38', wall: '#c7a9a0', trim: '#6a4450', accent: '#ffe4d0', cover: '#6a4a30', safe: '#a8764a', fog: 0x1a1420 },
    grid: [
      '##########',
      '#...#....#',
      '#...#....#',
      '##.###.###',
      '#........#',
      '##.###.###',
      '#...#....#',
      '#...#....#',
      '##########',
    ],
    zones: [
      { n: 'MIKA’S ROOM', x0: 1, x1: 3, y0: 1, y1: 2, safe: true },
      { n: 'LIVING ROOM', x0: 5, x1: 8, y0: 1, y1: 2, safe: true },
      { n: 'HALL', x0: 1, x1: 8, y0: 4, y1: 4 },
      { n: 'DRESSING ROOM', x0: 1, x1: 3, y0: 6, y1: 7, safe: true },
      { n: 'KITCHEN', x0: 5, x1: 8, y0: 6, y1: 7, safe: true },
    ],
    assets: [
      // her room
      ['bed', 1, 1, 0, { color: 0xd98a9a, dx: -.6, dz: -.4 }], ['block', 1, 1, 0, { dx: 1, dz: -1.5, size: [.6, .55, .5], color: 0x7a5234, solid: true }], ['vanity', 3, 1, 0, { dz: -1.45 }], ['chair', 3, 1, 180, { dz: -.2, color: 0xd98a9a }], ['rack', 1, 2, 90, { dx: -1.4, dz: .4 }], ['rug', 2, 2, 0, { color: 0xc86a86, w: 3.4, d: 2.4, dz: -1 }], ['suitcase', 3, 2, -90, { dx: 1.2, dz: .6 }], ['window', 2, 1, 0, { dz: -1.94 }], ['frame', 1, 1, 0, { dz: -1.95, dx: .9 }], ['plant', 1, 2, 0, { dx: -1.3, dz: 1.3 }],
      // living room
      ['window', 6, 1, 0, { dz: -1.94, w: 2.6 }], ['window', 7, 1, 0, { dz: -1.94, w: 2.6, dx: .6 }], ['sofa', 6, 1, 0, { color: 0xe4dccf, dz: -1.1, dx: .6 }], ['lowtable', 6, 2, 0, { dz: -1.2, dx: .6 }], ['teaset', 6, 2, 0, { dz: -1.2, dx: .6 }], ['rug', 6, 2, 0, { color: 0x8a3a52, w: 4.6, d: 3.4, dz: -1.4, dx: .6 }], ['tv', 6, 2, 180, { dz: 1.4, dx: .6 }], ['chair', 5, 1, 90, { dx: -.6, dz: .6, color: 0x8a3a52 }], ['frame', 8, 1, 0, { dz: -1.95 }], ['frame', 8, 1, 0, { dz: -1.95, dx: -1, lift: -.5 }], ['frame', 8, 1, 0, { dz: -1.95, dx: 1, lift: .3 }], ['plant', 8, 2, 0, { dx: 1.2, dz: 1.2 }], ['floorlamp', 5, 1, 0, { dx: -1.3, dz: -1.3 }],
      // hall
      ['rug', 4, 4, 0, { color: 0x7a3a4a, w: 14, d: 1.5 }], ['frame', 1, 4, 90, { dx: -1.95 }], ['plant', 8, 4, 0, { dx: 1.3, dz: -1.1 }], ['suitcase', 3, 4, 0, { dz: -1.2, dx: .8 }],
      // dressing room
      ['vanity', 1, 6, 90, { dx: -1.45, dz: .4 }], ['chair', 1, 6, -90, { dx: -.2, dz: .4 }], ['wardrobe', 2, 7, 180, { dz: 1.4 }], ['wardrobe', 3, 7, 180, { dz: 1.4, dx: -.1 }], ['mirror', 3, 6, -90, { dx: 1.6 }], ['rack', 1, 7, 90, { dx: -1.4 }], ['rug', 2, 6, 0, { color: 0x5a4a6a, w: 3, d: 2.4, dz: 1 }],
      // kitchen
      ['kitchen', 7, 6, 0, { dz: -1.5, dx: .4 }], ['wardrobe', 8, 6, 0, { dz: -1.4, color: 0xe8e2d4 }], ['table', 6, 7, 0, { w: 1.8, dz: -.4, dx: .6 }], ['chair', 6, 7, 0, { dz: -1.2, dx: .6 }], ['chair', 6, 7, 180, { dz: .5, dx: .6 }], ['teaset', 6, 7, 0, { dz: -.4, dx: .6, lift: .5 }], ['window', 7, 6, 0, { dz: -1.94 }], ['plant', 8, 7, 0, { dx: 1.2, dz: 1.2 }],
    ],
  },
  st_q2: {
    n: 'STUDIO PEARL', sub: 'Kobe', music: 'explore', spawn: [8, 5], wallH: .9, floorStyle: 'tile',
    theme: { floor: '#cfc8c4', floor2: '#aaa29e', wall: '#57505e', trim: '#e8909a', accent: '#ffffff', cover: '#4a4a52', safe: '#cfc8c4', fog: 0x17151c },
    grid: [
      '##########',
      '#.....#,,#',
      '#.....,,,#',
      '#.....#,,#',
      '#.....####',
      '#.....,,,#',
      '##########',
    ],
    zones: [
      { n: 'STUDIO FLOOR', x0: 1, x1: 5, y0: 1, y1: 5, safe: true },
      { n: 'MAKEUP', x0: 7, x1: 8, y0: 1, y1: 3, safe: true },
      { n: 'LOBBY', x0: 7, x1: 8, y0: 5, y1: 5, safe: true },
    ],
    assets: [
      ['backdrop', 3, 1, 0, { dz: -1.3 }], ['softbox', 2, 2, 40, { dz: -1 }], ['softbox', 4, 2, -40, { dz: -1 }], ['camera', 3, 3, 180, { dz: -.2 }], ['strip', 3, 2, 0, { color: 0xb0202c, w: .7, d: .7, dz: -1 }],
      ['desk', 5, 1, 0, { dz: -1.35 }], ['frame', 5, 1, 0, { dz: -1.95, lift: .5 }], ['chair', 5, 1, 180, { dz: .1 }],
      ['rack', 1, 5, 0, { dz: 1.2 }], ['rack', 2, 5, 0, { dz: 1.2, dx: .6 }], ['crate', 1, 4, 15, { color: 0x4a4a52, dx: -1 }], ['crate', 1, 3, -8, { color: 0x4a4a52, dx: -1.2 }], ['softbox', 1, 2, 90, { dx: -1.2 }], ['mirror', 4, 5, 180, { dz: 1.6 }], ['sofa', 5, 5, 180, { color: 0x6a6272, dz: 1.2 }], ['lowtable', 5, 4, 0, { dz: 1.3 }],
      ['vanity', 7, 1, 0, { dz: -1.45, dx: -.5 }], ['vanity', 8, 1, 0, { dz: -1.45, dx: .6 }], ['chair', 7, 1, 180, { dz: -.2, dx: -.5 }], ['chair', 8, 1, 180, { dz: -.2, dx: .6 }], ['table', 8, 3, 90, { dx: 1.2 }], ['rack', 7, 3, 0, { dz: 1.3 }],
      ['sofa', 8, 5, 180, { color: 0xe8909a, dz: 1.2 }], ['plant', 7, 5, 0, { dx: -1, dz: 1.3 }], ['plant', 8, 5, 0, { dx: 1.3, dz: -1.2 }], ['vending', 7, 5, 'n', .5],
    ],
  },
  st_q3: {
    n: 'HARBOUR ARCADE', sub: 'Kobe', music: 'calm', spawn: [3, 4.5], wallH: .7, sky: 0x2a2548, floorStyle: 'pave',
    theme: { floor: '#8a6a5c', floor2: '#6a5048', wall: '#b08a80', trim: '#4a3040', accent: '#ffcf9a', cover: '#5a4636', safe: '#8a6a5c', fog: 0x2a2548 },
    grid: [
      '###############',
      '#.....#,,,,,,,#',
      '#.....#,,,,,,,#',
      '###.###,,,,,,,#',
      '#,,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,,#',
      '###,#######,###',
      '#,,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,,#',
      '###############',
    ],
    zones: [
      { n: 'ARCADE CAFÉ', x0: 1, x1: 5, y0: 1, y1: 2, safe: true },
      { n: 'MARKET SQUARE', x0: 7, x1: 13, y0: 1, y1: 3 },
      { n: 'HARBOUR ARCADE', x0: 1, x1: 13, y0: 4, y1: 5 },
      { n: 'PLATFORM ONE', x0: 1, x1: 13, y0: 7, y1: 8 },
    ],
    assets: [
      // café
      ['counter', 5, 1, 0, { dz: -.9, w: 2.4 }], ['books', 4, 1, 0, { dz: -1.55 }], ['table', 1, 2, 0, { color: 0xe8e2d4 }], ['chair', 1, 2, 90, { dx: -1 }], ['chair', 1, 2, -90, { dx: 1 }], ['table', 4, 2, 0, { color: 0xe8e2d4, dx: .8 }], ['chair', 4, 2, 90, { dx: -.2 }], ['chair', 4, 2, -90, { dx: 1.8 }], ['table', 2, 1, 0, { color: 0xe8e2d4, dz: -.6 }], ['teaset', 2, 1, 0, { dz: -.6, lift: .5 }], ['lantern', 1, 1, 0, { y: 2.6 }], ['lantern', 3, 1, 0, { y: 2.6 }], ['lantern', 5, 1, 0, { y: 2.6 }], ['window', 1, 1, 0, { dz: -1.94, color: 0xffd9a0 }], ['window', 2, 1, 0, { dz: -1.94, color: 0xffd9a0, dx: .6 }], ['plant', 5, 2, 0, { dx: 1.2, dz: 1.2 }],
      // market square
      ['stall', 8, 1, 0, { dz: -1 }], ['stall', 10, 1, 0, { dz: -1, color: 0x2f5586 }], ['stall', 12, 1, 0, { dz: -1, color: 0x3f6e48 }], ['stall', 13, 3, -90, { dx: 1.2, color: 0xc9863a }], ['sakura', 7, 2, 0, { dx: -.8 }], ['sakura', 13, 1, 0, { dx: 1, dz: .8 }], ['bench', 9, 2, 0, { dz: .4 }], ['bench', 11, 2, 0, { dz: .4 }], ['sakura', 10, 3, 0, { dz: -.4 }], ['vending', 7, 1, 'w', .8], ['crate', 12, 2, 20, { dx: 1 }], ['signboard', 8, 3, 0, { dx: 1 }],
      // arcade street
      ['streetlamp', 1, 4, 0, { dx: -1.2, dz: -1.2 }], ['streetlamp', 7, 5, 0, { dz: 1.3 }], ['streetlamp', 13, 4, 0, { dz: -1.3, dx: 1 }], ['lantern', 4, 4, 0, { y: 3 }], ['lantern', 6, 4, 0, { y: 3 }], ['lantern', 8, 4, 0, { y: 3 }], ['lantern', 10, 4, 0, { y: 3 }], ['car', 12, 5, 90, { color: 0x2a2a30, dz: .2 }], ['stall', 5, 5, 180, { dz: 1.1, color: 0xd98a9a }], ['bench', 8, 5, 180, { dz: 1.4 }], ['plant', 2, 4, 0, { dz: -1.4, dx: -.6 }], ['plant', 4, 4, 0, { dz: -1.4 }], ['door', 5, 4, 0, { dz: -1.95 }], ['window', 1, 4, 0, { dz: -1.95, color: 0xffd9a0 }], ['window', 9, 5, 180, { dz: 1.95, color: 0xffd9a0 }], ['signboard', 2, 5, 0, { dz: .8 }],
      // platform
      ['bench', 2, 7, 0, { dz: -1.2 }], ['bench', 6, 7, 0, { dz: -1.2 }], ['bench', 12, 7, 0, { dz: -1.2 }], ['vending', 5, 7, 'n', 0], ['strip', 7, 8, 0, { color: 0xd8a020, w: 38, d: .2, dz: .3 }], ['streetlamp', 4, 7, 0, { dz: -1.3 }], ['streetlamp', 9, 7, 0, { dz: -1.3 }],
      ['block', 3, 8, 0, { size: [11, 2.2, 1.1], color: 0xe8e6e0, dz: 1.6, solid: true, scale: 1 }], ['block', 7, 8, 0, { size: [4.6, 2.2, 1.1], color: 0xe8e6e0, dz: 1.6, dx: 0, solid: true, scale: 1 }], ['block', 11, 8, 0, { size: [11, 2.2, 1.1], color: 0xe8e6e0, dz: 1.6, solid: true, scale: 1 }], ['block', 7, 8, 0, { size: [32, .28, 1.14], color: 0x2f5586, dz: 1.6, y: .7, scale: 1 }], ['block', 7, 8, 0, { size: [30, .6, .06], color: 0x9fd0ff, dz: 1.02, y: 1.25, glow: true, scale: 1 }],
    ],
  },
  st_j1: {
    n: 'THE OKABE HOUSE', sub: 'Kanazawa', music: 'calm', spawn: [3, 2.2], wallH: .72, floorStyle: 'wood',
    theme: { floor: '#9a7048', floor2: '#7a5434', wall: '#b8b0a0', trim: '#3a2c28', accent: '#ffe8c8', cover: '#4a3a2c', safe: '#9a7048', fog: 0x141418 },
    grid: [
      '############',
      '#.....#....#',
      '#.....#....#',
      '#.....#....#',
      '##.######.##',
      '#,,,,,,,,,,#',
      '###.####.###',
      '#.....#....#',
      '#.....#....#',
      '############',
    ],
    zones: [
      { n: 'JUN’S ROOM', x0: 1, x1: 5, y0: 1, y1: 3, safe: true },
      { n: 'DINING ROOM', x0: 7, x1: 10, y0: 1, y1: 3, safe: true },
      { n: 'FRONT HALL', x0: 1, x1: 10, y0: 5, y1: 5 },
      { n: 'TEA ROOM', x0: 1, x1: 5, y0: 7, y1: 8, safe: true },
      { n: 'STUDY', x0: 7, x1: 10, y0: 7, y1: 8, safe: true },
    ],
    assets: [
      ['bed', 1, 1, 0, { color: 0x2f4a6a, dx: -.5, dz: -.5 }], ['desk', 4, 1, 0, { dz: -1.3 }], ['chair', 4, 1, 180, { dz: -.1 }], ['frame', 3, 1, 0, { dz: -1.95, dx: -.6 }], ['books', 5, 2, -90, { dx: 1.55 }], ['rug', 3, 2, 0, { color: 0x34506a, w: 4.2, d: 3, dz: .3 }], ['window', 2, 1, 0, { dz: -1.94 }], ['lantern', 3, 1, 0, { y: 2.4, color: 0xe8d8b0 }], ['plant', 5, 3, 0, { dx: 1, dz: 1 }],
      ['table', 8, 2, 0, { w: 3.0, d: 1, color: 0x3a2018 }], ['chair', 8, 2, 180, { dz: -1.3, dx: -.9 }], ['chair', 8, 2, 180, { dz: -1.3, dx: .2 }], ['chair', 8, 2, 0, { dz: 1.3, dx: -.9 }], ['chair', 8, 2, 0, { dz: 1.3, dx: .2 }], ['chair', 7, 2, 90, { dx: -1.2, dz: -.2 }], ['lantern', 8, 1, 0, { y: 2.4, color: 0xe8d8b0 }], ['window', 8, 1, 0, { dz: -1.94, w: 2.6 }], ['wardrobe', 10, 1, 0, { dx: 1.2, dz: -1.4, color: 0x3a2018 }], ['plant', 10, 3, 0, { dx: 1.3, dz: 1.3 }],
      ['rug', 5, 5, 0, { color: 0x4a2a3a, w: 28, d: 1.6 }], ['stonelamp', 1, 5, 0, { dx: -1.3, dz: -1.2 }], ['stonelamp', 10, 5, 0, { dx: 1.2, dz: -1.2 }], ['scroll', 5, 5, 0, { dz: -1.95 }], ['plant', 7, 5, 0, { dz: -1.3, dx: .8 }], ['frame', 3, 5, 0, { dz: -1.95 }],
      ['tatami', 3, 7, 0, { w: 18, d: 7.5, dz: 2, scale: 1 }], ['lowtable', 2, 8, 0, { dx: .4, dz: .4, color: 0x3a2018 }], ['cushion', 2, 8, 0, { dx: -1.5, dz: .6, color: 0x7a2a3a }], ['cushion', 2, 8, 0, { dx: 2.4, dz: .6, color: 0x7a2a3a }], ['scroll', 1, 7, 90, { dx: -1.95 }], ['shoji', 5, 8, -90, { dx: 1.95, w: 3 }], ['teaset', 2, 8, 0, { dx: .4, dz: .4, lift: .35 }], ['plant', 4, 8, 0, { dx: .4, dz: 1.4, color: 0x2a3a2a }],
      ['desk', 9, 7, 0, { dz: -1.0, dx: .2 }], ['chair', 9, 7, 0, { dz: .2, dx: .2 }], ['books', 10, 8, -90, { dx: 1.6 }], ['wardrobe', 9, 8, 180, { dz: 1.5, color: 0x6a6a72 }], ['rug', 9, 7, 0, { color: 0x2a3a4a, w: 5, d: 3, dz: 1.1 }], ['window', 7, 7, 0, { dz: -1.94, w: 1.8 }], ['lantern', 9, 7, 0, { y: 2.4, color: 0xe8d8b0 }],
    ],
  },
  st_j2: {
    n: 'TEMPLE LANE', sub: 'Kanazawa', music: 'explore', spawn: [3, 5.2], wallH: .7, sky: 0x20283e, floorStyle: 'pave',
    theme: { floor: '#7a7468', floor2: '#5a564e', wall: '#a89c8a', trim: '#3a2c28', accent: '#ffe8c0', cover: '#4a4036', safe: '#7a7468', fog: 0x20283e },
    grid: [
      '################',
      '#.....#,,,,,,,,#',
      '#.....#,,,,,,,,#',
      '#.....#,,,,,,,,#',
      '###.####,,,,,,,#',
      '#,,,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,,,#',
      '################',
    ],
    zones: [
      { n: 'UEDA BOOKS', x0: 1, x1: 5, y0: 1, y1: 3, safe: true },
      { n: 'TEMPLE YARD', x0: 7, x1: 14, y0: 1, y1: 4 },
      { n: 'THE LANE', x0: 1, x1: 14, y0: 5, y1: 6 },
    ],
    assets: [
      ['books', 2, 1, 0, { dz: -1.5 }], ['books', 4, 1, 0, { dz: -1.5 }], ['books', 1, 2, 90, { dx: -1.55 }], ['counter', 5, 3, 0, { w: 2.2, color: 0x4a3426, dz: .2, dx: .5 }], ['table', 2, 3, 0, { w: 1.4, dx: -.4, dz: .5, color: 0x4a3426 }], ['lantern', 3, 1, 0, { y: 2.6, color: 0xe8d8b0 }], ['window', 5, 2, -90, { dx: 1.94, w: 1.4 }], ['plant', 1, 3, 0, { dx: -1.2, dz: 1.2 }],
      ['stonelamp', 7, 4, 0, { dx: -1.4 }], ['pine', 9, 1, 0, { dx: .6, dz: -.4 }], ['pine', 14, 1, 0, { dx: .8, dz: -.4 }], ['sakura', 10, 3, 0, { dz: .6 }], ['bench', 8, 2, 0, { dz: .4, dx: 1 }], ['stonelamp', 12, 1, 0, { dz: .6 }], ['water', 12, 3, 0, { w: 6, d: 3, dz: .5, scale: 1, solid: true }], ['signboard', 11, 4, 0, { dz: .9, dx: -.8 }], ['signboard', 11, 4, 0, { dz: .9, dx: 1.2, color: 0xe8f0e8 }],
      ['lantern', 4, 5, 0, { y: 3.1 }], ['lantern', 7, 5, 0, { y: 3.1 }], ['lantern', 10, 5, 0, { y: 3.1 }], ['lantern', 13, 5, 0, { y: 3.1 }], ['streetlamp', 6, 6, 0, { dz: 1.3 }], ['car', 13, 6, 90, { color: 0xe8e6e0, dz: .4 }], ['vending', 8, 6, 's', 0], ['crate', 2, 6, 15, { dz: .8, dx: -.4 }], ['bench', 10, 6, 180, { dz: 1.3 }], ['plant', 1, 5, 0, { dx: -1, dz: -1.3 }],
    ],
  },
  st_j3: {
    n: 'RIVER ROAD STATION', sub: 'Kanazawa', music: 'calm', spawn: [3.6, 1.6], wallH: .7, sky: 0x2c3856, floorStyle: 'pave',
    theme: { floor: '#7a7a80', floor2: '#5a5a62', wall: '#9a9488', trim: '#3a2c28', accent: '#ffe8c0', cover: '#4a4a52', safe: '#7a7a80', fog: 0x2c3856 },
    grid: [
      '##############',
      '#,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,#',
      '####,#########',
      '#,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,#',
      '##############',
    ],
    zones: [
      { n: 'RIVER ROAD', x0: 1, x1: 12, y0: 1, y1: 2 },
      { n: 'STATION PLATFORM', x0: 1, x1: 12, y0: 4, y1: 5 },
    ],
    assets: [
      ['car', 2, 1, 90, { color: 0x1c1c22, dz: -.4 }], ['strip', 6, 2, 0, { color: 0xd8d0c0, w: 44, d: .2, dz: .8 }], ['pine', 9, 1, 0, { dz: -.4 }], ['pine', 12, 2, 0, { dx: .8, dz: .2 }], ['sakura', 7, 1, 0, { dz: -.2 }], ['streetlamp', 5, 1, 0, { dz: -1.3 }], ['streetlamp', 10, 2, 0, { dz: 1.4 }], ['signboard', 11, 1, 0, { dz: -.6 }],
      ['bench', 8, 4, 0, { dz: -1.1 }], ['vending', 7, 5, 's', 0], ['signboard', 10, 5, 0, { dz: .8 }], ['lantern', 3, 4, 0, { y: 3.1 }], ['lantern', 7, 4, 0, { y: 3.1 }], ['lantern', 11, 4, 0, { y: 3.1 }], ['strip', 6, 5, 0, { color: 0xd8a020, w: 44, d: .22, dz: 1.2 }], ['plant', 12, 5, 0, { dz: .8 }], ['rail', 9, 5, 0, { w: 5, dz: 1.3 }],
    ],
  },
  st_d1: {
    n: 'THE HARBOUR HOUSE', sub: 'Miyazaki coast', music: 'calm', spawn: [2.5, 2.2], wallH: .72, floorStyle: 'wood',
    theme: { floor: '#b08a5a', floor2: '#8a6a40', wall: '#d8d0b8', trim: '#4a6a7a', accent: '#fff0c8', cover: '#5a4a3a', safe: '#b08a5a', fog: 0x141a22 },
    grid: [
      '############',
      '#....#.....#',
      '#....#.....#',
      '#....#.....#',
      '###.####.###',
      '#,,,,,,,,,,#',
      '##.######.##',
      '#.....#....#',
      '#.....#....#',
      '############',
    ],
    zones: [
      { n: 'DEE’S ROOM', x0: 1, x1: 4, y0: 1, y1: 3, safe: true },
      { n: 'LIVING ROOM', x0: 6, x1: 10, y0: 1, y1: 3, safe: true },
      { n: 'PORCH', x0: 1, x1: 10, y0: 5, y1: 5 },
      { n: 'KITCHEN', x0: 1, x1: 5, y0: 7, y1: 8, safe: true },
      { n: 'BOAT SHED', x0: 7, x1: 10, y0: 7, y1: 8, safe: true },
    ],
    assets: [
      ['futon', 1, 1, 0, { color: 0x6aa0c0, dx: -.3 }], ['desk', 3, 1, 0, { dz: -1.3 }], ['chair', 3, 1, 180, { dz: -.1 }], ['window', 2, 1, 0, { dz: -1.94 }], ['books', 4, 2, -90, { dx: 1.55 }], ['rug', 2, 2, 0, { color: 0x4a7a8a, w: 3.4, d: 2.6, dz: .4 }], ['frame', 1, 2, 90, { dx: -1.95 }], ['hurdle', 1, 3, 0, { dz: 1.2 }], ['plant', 4, 3, 0, { dx: 1.1, dz: 1.2 }],
      ['lowtable', 8, 2, 0, { w: 2.4, d: 1.6, dz: -.2 }], ['cushion', 8, 2, 0, { dx: -2, color: 0x4a6a7a }], ['cushion', 8, 2, 0, { dx: 2, color: 0x4a6a7a }], ['cushion', 8, 2, 0, { dz: 1.6, color: 0x7a3a3a }], ['tv', 9, 1, 0, { dz: -1.4 }], ['books', 6, 2, 90, { dx: -1.55 }], ['window', 7, 1, 0, { dz: -1.94 }], ['frame', 10, 2, -90, { dx: 1.95 }], ['frame', 10, 2, -90, { dx: 1.95, dz: -1, lift: .3 }], ['plant', 10, 3, 0, { dx: 1.2, dz: 1.2 }], ['rug', 8, 2, 0, { color: 0x6a4a3a, w: 5.4, d: 3.4 }],
      ['rug', 5, 5, 0, { color: 0x4a6a7a, w: 28, d: 1.6 }], ['stonelamp', 1, 5, 0, { dx: -1.3, dz: -1.2 }], ['plant', 6, 5, 0, { dz: -1.3 }], ['window', 3, 5, 0, { dz: 1.94 }], ['lantern', 3, 5, 0, { y: 2.6 }], ['lantern', 8, 5, 0, { y: 2.6 }], ['crate', 10, 5, 12, { dx: 1.2, dz: .8, color: 0x7a5a3a }],
      ['kitchen', 4, 7, 0, { dz: -1.5, dx: .4 }], ['table', 3, 8, 0, { w: 1.6, dz: .6 }], ['chair', 3, 8, 90, { dx: -1.2, dz: .6 }], ['chair', 3, 8, -90, { dx: 1.2, dz: .6 }], ['wardrobe', 5, 8, -90, { dx: 1.5, color: 0xe8e2d4 }], ['window', 1, 7, 90, { dx: -1.94 }], ['plant', 1, 8, 0, { dx: -1.2, dz: 1.2 }],
      ['boat', 8, 8, 90, { dz: .2, dx: -.4 }], ['crate', 10, 8, 20, { dx: .4, color: 0x7a5a3a }], ['crate', 7, 8, -12, { dx: -.8, dz: .6 }], ['buoy', 10, 7, 0, { dx: 1.2, dz: -1.2 }], ['signboard', 7, 7, 0, { dz: -.6, dx: -.4 }], ['lantern', 9, 7, 0, { y: 2.6 }], ['rack', 10, 8, -90, { dx: 1.6, dz: -1.2 }],
    ],
  },
  st_d2: {
    n: 'SHORE ROAD & BEACH', sub: 'Miyazaki coast', music: 'explore', spawn: [3, 1.6], wallH: .6, sky: 0x4a6a9a, floorStyle: 'sand',
    theme: { floor: '#d8c490', floor2: '#b8a070', wall: '#8a8a84', trim: '#3a4a5a', accent: '#fff0c8', cover: '#6a5a3a', safe: '#d8c490', fog: 0x4a6a9a },
    grid: [
      '####################',
      '#,,,,,,,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,,,,,,,#',
      '###,###########,####',
      '#,,,,,,,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,,,,,,,#',
      '####################',
    ],
    zones: [
      { n: 'SHORE ROAD', x0: 1, x1: 18, y0: 1, y1: 2 },
      { n: 'THE BEACH', x0: 1, x1: 18, y0: 4, y1: 5 },
    ],
    assets: [
      ['streetlamp', 2, 1, 0, { dz: -1.3 }], ['streetlamp', 9, 1, 0, { dz: -1.3 }], ['streetlamp', 16, 1, 0, { dz: -1.3 }], ['block', 4, 1, 0, { size: [6, 1.4, .1], color: 0x6a7a68, dz: -1.7, y: .5, scale: 1 }], ['block', 11, 1, 0, { size: [5, 1.4, .1], color: 0x6a6a7a, dz: -1.7, y: .5, scale: 1 }], ['bench', 6, 2, 180, { dz: 1.4 }], ['bench', 13, 2, 180, { dz: 1.4 }], ['crate', 17, 1, 12, { dx: 1, dz: -.8 }], ['palm', 8, 2, 0, { dz: 1.2 }], ['palm', 18, 2, 0, { dx: .4, dz: 1 }], ['vending', 10, 2, 's', 0], ['signboard', 14, 1, 0, { dz: -.4 }],
      ['sand', 9, 4, 0, { w: 76, d: 8, dx: 2, dz: 2, scale: 1 }], ['boat', 6, 5, 90, { color: 0xe8e2d4, dz: .2 }], ['boat', 11, 5, 80, { color: 0xd8a86a, dz: -.2 }], ['buoy', 14, 5, 0, { dx: .4 }], ['palm', 2, 5, 0, { dz: .8 }], ['palm', 17, 4, 0, { dx: .6 }], ['crate', 9, 4, 18, { dz: .8 }], ['water', 13, 4, 0, { w: 4, d: 2, dz: .6, scale: 1 }], ['water', 4, 5, 0, { w: 3, d: 1.6, dz: .6, scale: 1 }], ['stonelamp', 18, 5, 0, { dx: .4, dz: .4 }],
    ],
  },
  st_d3: {
    n: 'SCHOOL GROUND & FERRY PIER', sub: 'Miyazaki coast', music: 'explore', spawn: [4, 4], wallH: .6, sky: 0x6a8ab0, floorStyle: 'pave',
    theme: { floor: '#a87858', floor2: '#8a5c40', wall: '#a0a098', trim: '#3a4a5a', accent: '#fff0c8', cover: '#6a5a3a', safe: '#a87858', fog: 0x6a8ab0 },
    grid: [
      '####################',
      '#,,,,,,,,,,,#,,,,,,#',
      '#,,,,,,,,,,,#,,,,,,#',
      '#,,,,,,,,,,,,,,,,,,#',
      '#,,,,,,,,,,,#,,,,,,#',
      '#,,,,,,,,,,,#,,,,,,#',
      '####################',
    ],
    zones: [
      { n: 'SPORTS GROUND', x0: 1, x1: 11, y0: 1, y1: 5 },
      { n: 'FERRY PIER', x0: 13, x1: 18, y0: 1, y1: 5 },
    ],
    assets: [
      ['strip', 6, 1, 0, { color: 0xffffff, w: 44, d: .14, dz: -1.5 }], ['strip', 6, 2, 0, { color: 0xffffff, w: 44, d: .14, dz: -1.5 }], ['strip', 6, 4, 0, { color: 0xffffff, w: 44, d: .14, dz: -1.5 }], ['hurdle', 7, 2, 0, { dz: .2 }], ['hurdle', 8, 2, 0, { dz: .2 }], ['hurdle', 9, 2, 0, { dz: .2 }], ['bench', 2, 4, 90, { dx: -1.3 }], ['signboard', 2, 1, 0, { dx: .4, dz: .6 }], ['post', 10, 5, 0, { color: 0xffffff, h: 2.6, dx: .8 }], ['post', 10, 5, 0, { color: 0xffffff, h: 2.6, dx: -1.4 }], ['plant', 1, 5, 0, { dx: -.4, dz: .8 }], ['sakura', 11, 1, 0, { dx: .6, dz: -.4 }], ['streetlamp', 5, 5, 0, { dz: 1.4 }], ['streetlamp', 12, 3, 0, { dx: .6, dz: -1.4 }],
      ['block', 18, 3, 0, { size: [4, 3, 12], color: 0xf0eee8, solid: true, dx: -.6, scale: 1 }], ['block', 18, 3, 0, { size: [4.04, .6, 12.04], color: 0x3f7a58, y: .8, dx: -.6, scale: 1 }], ['rail', 15, 1, 0, { w: 5, dz: -1.8 }], ['rail', 15, 5, 0, { w: 5, dz: 1.8 }], ['crate', 14, 5, 10, { dx: -.4, dz: .4 }], ['buoy', 16, 5, 0, { dz: .6 }], ['signboard', 14, 1, 0, { dz: .6 }], ['lantern', 14, 2, 0, { y: 3 }], ['lantern', 17, 2, 0, { y: 3 }], ['bench', 16, 3, 0, { dz: -.8, dx: -1 }],
    ],
  },
  st_s1: {
    n: 'HOSHIMI STATION', sub: 'Hoshimi', music: 'calm', spawn: [2, 2.2], wallH: .7, sky: 0xe8b08a, floorStyle: 'pave',
    theme: { floor: '#9a8a80', floor2: '#7a6a62', wall: '#c8bcb0', trim: '#4a3a4a', accent: '#ffe8d0', cover: '#5a4a44', safe: '#9a8a80', fog: 0xe8b08a },
    grid: [
      '##################',
      '#,,,,,,,,,,,,,,,,#',
      '#,,,,,,,##,,,,,,,#',
      '#,,,,,,,##,,,,,,,#',
      '#,,,,,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,,,,,#',
      '##################',
    ],
    zones: [
      { n: 'STATION PLAZA', x0: 1, x1: 7, y0: 1, y1: 5 },
      { n: 'ACADEMY GATE', x0: 10, x1: 16, y0: 1, y1: 5 },
    ],
    assets: [
      ['bench', 3, 1, 0, { dz: -1.2 }], ['bench', 6, 5, 180, { dz: 1.3 }], ['signboard', 5, 1, 0, { dz: -.4, dx: 1.4 }], ['vending', 1, 4, 'w', 0], ['streetlamp', 2, 5, 0, { dz: 1.3 }], ['streetlamp', 7, 1, 0, { dz: -1.3 }], ['lantern', 4, 1, 0, { y: 3.1 }], ['lantern', 7, 5, 0, { y: 3.1 }], ['plant', 1, 1, 0, { dx: -1, dz: -1 }],
      ['block', 8, 2, 0, { size: [9.6, 3.6, 7.8], color: 0xd8c8b8, y: 1.2, dx: 2, dz: 2, scale: 1 }], ['block', 8, 2, 0, { size: [10, .5, 8.2], color: 0x6a3a3a, y: 4.8, dx: 2, dz: 2, scale: 1 }],
      ['sakura', 10, 1, 0, { dz: -.4 }], ['sakura', 13, 1, 0, { dz: -.4 }], ['sakura', 16, 1, 0, { dz: -.4 }], ['sakura', 11, 5, 0, { dz: .4 }], ['sakura', 15, 5, 0, { dz: .4 }], ['stonelamp', 14, 2, 0, { dz: -.4 }], ['signboard', 14, 3, 0, { dz: .8, color: 0xe8d8a0 }], ['bench', 12, 4, 0, { dz: -.4 }], ['plant', 16, 4, 0, { dx: .8, dz: .4 }],
    ],
  },
  st_s2: {
    n: 'THE GREAT HALL', sub: 'Hoshimi Academy', music: 'calm', spawn: [6, 5], wallH: .9, floorStyle: 'tile',
    theme: { floor: '#c8bca8', floor2: '#8a7a68', wall: '#5a2a32', trim: '#c9a23a', accent: '#fff0d0', cover: '#4a3a3a', safe: '#c8bca8', fog: 0x16101a },
    grid: [
      '##############',
      '#,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,#',
      '##############',
    ],
    zones: [{ n: 'GREAT HALL', x0: 1, x1: 12, y0: 1, y1: 6 }],
    assets: [
      ['block', 2, 1, 0, { size: [10, 3.8, .2], color: 0x8a6a20, dz: -1.9, scale: 1 }], ['block', 10, 1, 0, { size: [10, 3.8, .2], color: 0x8a6a20, dz: -1.9, scale: 1 }], ['block', 6, 1, 0, { size: [6, 3.2, .2], color: 0x6a5a28, dz: -1.9, scale: 1 }], ['block', 6, 1, 0, { size: [5.6, .3, .24], color: 0xc9a23a, dz: -1.9, y: 2.6, scale: 1 }], ['block', 6, 1, 0, { size: [5.6, .3, .24], color: 0xc9a23a, dz: -1.9, y: 1.6, scale: 1 }],
      ['rug', 6, 3, 0, { color: 0x7a1a28, w: 6, d: 9, trim: 0xc9a23a }], ['lantern', 2, 3, 0, { y: 3.4, color: 0xf0e0b0 }], ['lantern', 10, 3, 0, { y: 3.4, color: 0xf0e0b0 }], ['plant', 1, 1, 0, { dx: -1, dz: -1 }], ['plant', 12, 1, 0, { dx: 1, dz: -1 }],
      ['chair', 2, 6, 180], ['chair', 4, 6, 180], ['chair', 6, 6, 180, { dx: 1 }], ['chair', 8, 6, 180], ['chair', 10, 6, 180], ['bench', 1, 4, 90, { dx: -1.3 }], ['bench', 12, 4, -90, { dx: 1.3 }], ['pine', 12, 6, 0, { dx: .8, dz: .8 }], ['window', 1, 3, 90, { dx: -1.94 }], ['window', 12, 3, -90, { dx: 1.94 }],
    ],
  },
  st_s3: {
    n: 'THE OLD ARCHIVE', sub: 'Hoshimi Academy', music: 'explore', spawn: [2, 7.4], wallH: .9, floorStyle: 'wood',
    theme: { floor: '#6a5a48', floor2: '#4a3c30', wall: '#6a6058', trim: '#2a2220', accent: '#ffe8c0', cover: '#3a3028', safe: '#6a5a48', fog: 0x0c0a0c },
    grid: [
      '##############',
      '#............#',
      '#.####.####..#',
      '#.#..#.#..#..#',
      '#.#..#.#..#..#',
      '#....#....#..#',
      '#.####.####..#',
      '#............#',
      '##############',
    ],
    zones: [{ n: 'THE OLD ARCHIVE', x0: 1, x1: 12, y0: 1, y1: 7 }],
    assets: [
      ['books', 3, 3, 0, { dz: -1.85 }], ['books', 4, 3, 0, { dz: -1.85 }], ['books', 8, 3, 0, { dz: -1.85 }], ['books', 9, 3, 0, { dz: -1.85 }], ['books', 3, 4, 180, { dz: 1.85 }], ['books', 9, 4, 180, { dz: 1.85 }],
      ['crate', 6, 5, 8, { dz: .4, color: 0x8a6a3a }], ['rug', 7, 5, 0, { color: 0x3a2a2a, w: 4, d: 3 }], ['lantern', 3, 7, 0, { y: 3.4, color: 0xf0e0b0 }], ['lantern', 7, 7, 0, { y: 3.4, color: 0xf0e0b0 }], ['lantern', 12, 4, 0, { y: 3.4, color: 0xf0e0b0 }], ['crate', 12, 1, 15, { color: 0x6a4a2a }], ['crate', 12, 2, -10, { dx: .4, color: 0x6a4a2a }], ['door', 12, 7, 180, { dz: 1.94, dx: 1.4 }], ['desk', 1, 1, 0, { dz: -1.2, dx: -.2 }], ['chair', 2, 1, 180, { dx: -.4, dz: -.4 }],
    ],
  },
  // A big scramble crossing with four building blocks around it. Generated shop fronts stand against the blocks.
  // It has a day and a night look (the game's time slot picks which).
  st_x1: (() => {
    const W = 24, H = 18, solid = (x, y) => y >= 1 && y <= 5 || y >= 12 && y <= 16 ? (x >= 1 && x <= 8 || x >= 15 && x <= 22) : false;
    const grid = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => (y === 0 || y === H - 1 || x === 0 || x === W - 1 || solid(x, y)) ? '#' : ',').join(''));
    const A = [];
    const road = (cx, cy, w, d, dx = 2, dz = 2) => A.push(['rug', cx, cy, 0, { color: 0x24242c, trim: 0x24242c, w, d, dx, dz, scale: 1 }]);
    road(11, 8, 88, 24); road(11, 3, 24, 20); road(11, 14, 24, 20);
    // zebra stripes on all four sides, then the two diagonals
    const zebra = (cx, cy, alongX, n) => { for (let i = 0; i < n; i++) A.push(['strip', cx, cy, 0, alongX ? { w: .9, d: 7, dx: -n + 2 * i + 1, dz: 0, scale: 1 } : { w: 7, d: .9, dz: -n + 2 * i + 1, dx: 0, scale: 1 }]); };
    zebra(11, 6, true, 12); zebra(11, 11, true, 12); zebra(8, 8, false, 8); zebra(15, 8, false, 8);
    A.push(['strip', 11, 8, 45, { w: 34, d: 1, dx: 2, dz: 2 }], ['strip', 11, 8, -45, { w: 34, d: 1, dx: 2, dz: 2 }]);
    // street furniture
    A.push(['streetlamp', 9, 6, 0, { dx: -1.4, dz: -1.4 }], ['streetlamp', 14, 6, 0, { dx: 1.4, dz: -1.4 }], ['streetlamp', 9, 11, 0, { dx: -1.4, dz: 1.4 }], ['streetlamp', 14, 11, 0, { dx: 1.4, dz: 1.4 }],
      ['post', 9, 6, 0, { dx: 1.6, dz: -1.6, h: 3, color: 0x2a2a30, flag: 0x20d0ff }], ['post', 14, 6, 0, { dx: -1.6, dz: -1.6, h: 3, color: 0x2a2a30, flag: 0xff2a7a }], ['post', 9, 11, 0, { dx: 1.6, dz: 1.6, h: 3, color: 0x2a2a30, flag: 0xffd020 }], ['post', 14, 11, 0, { dx: -1.6, dz: 1.6, h: 3, color: 0x2a2a30, flag: 0x9a40ff }],
      ['car', 11, 4, 0, { color: 0xb02030, dz: .5 }], ['car', 12, 13, 180, { color: 0x2f5586 }], ['stall', 9, 5, 180, { dx: -1, color: 0xd98a3a }], ['stall', 14, 12, 0, { dx: 1.4, color: 0x3f6e48 }], ['vending', 8, 6, 'e', 0], ['bench', 13, 5, 180, { dz: 1.5 }], ['plant', 15, 6, 0, { dx: 1, dz: -1.2 }], ['plant', 8, 11, 0, { dx: -1, dz: 1.2 }]);
    // shop fronts: [model, centre x, wall line z, turn, width, how far it sticks out]. Top blocks end at z=24 and face south; bottom blocks start at z=48 and face north.
    const buildings = [
      ['arcade', 9.5, 24, 0, 11], ['konbini', 21.75, 24, 0, 11.5], ['ramen', 31.75, 24, 0, 8],
      ['boutique', 64.5, 24, 0, 9], ['tower', 72.5, 24, 0, 5.5], ['arcade', 81, 24, 0, 11], ['ramen', 89.4, 24, 0, 5],
      ['ramen', 8, 48, 180, 8], ['konbini', 17.5, 48, 180, 10], ['tower', 25.5, 48, 180, 5], ['boutique', 32.5, 48, 180, 7.5],
      ['arcade', 65.5, 48, 180, 10], ['ramen', 74.5, 48, 180, 7], ['konbini', 84.5, 48, 180, 12],
      ['boutique', 42, 4, 0, 11], ['ramen', 52.5, 4, 0, 9.5],
      ['arcade', 42, 68, 180, 11], ['konbini', 53, 68, 180, 10],
      ['konbini', 92, 30, -90, 9], ['ramen', 92, 41, -90, 8], ['ramen', 4, 30, 90, 8], ['boutique', 4, 41, 90, 8],
      ['metro', 57.5, 30, -90, 5],
    ];
    return {
      n: 'SCRAMBLE CROSSING', sub: 'Tokyo', music: 'explore', spawn: [11, 8], district: true, wallH: 1.6, sky: 0x9ac8f0, floorStyle: 'pave', buildings,
      cycle: {
        day: { sky: 0x9ac8f0, hemi: [0xffffff, 0x8a8a90, 1.5], key: [0xfff4e0, 1.25] },
        night: { sky: 0x101a3c, hemi: [0x8a9ad8, 0x2a2e44, 1.3], key: [0xa8b8ff, .6] },
      },
      theme: { floor: '#6a6872', floor2: '#4a4852', wall: '#5a5e6c', trim: '#7a6a62', accent: '#ffe8c0', cover: '#a89c90', safe: '#6a6872', fog: 0x9ac8f0 },
      grid,
      zones: [
        { n: 'THE CROSSING', x0: 9, x1: 14, y0: 6, y1: 11 },
        { n: 'EAST-WEST STREET', x0: 1, x1: 22, y0: 6, y1: 11 },
        { n: 'NORTH STREET', x0: 9, x1: 14, y0: 1, y1: 5 },
        { n: 'SOUTH STREET', x0: 9, x1: 14, y0: 12, y1: 16 },
      ],
      assets: A,
    };
  })(),
  st_a1: {
    n: 'HARBOUR LANE', sub: 'Kitakyushu', music: 'calm', spawn: [2, 6],
    assets: [['vending', 6, 5, 'n', 0], ['shelf', 3, 1, 'n', .6], ['shelf', 5, 10, 's', 0]],
    theme: { floor: '#4a3628', floor2: '#8a7a68', wall: '#2c2a38', trim: '#c9863a', accent: '#ffc27a', cover: '#6a4a30', safe: '#241a28', fog: 0x0d0b14 },
    grid: [
      '################',
      '#....#....#,,,,#',
      '#.*..#.*..#,*,,#',
      '#....#....#,,,,#',
      '##.####.###,,,,#',
      '#,,,,,,,,,,,,,,#',
      '#,,*,,,,s,,,*,,#',
      '#,,,,,,,,,,,,,,#',
      '###,########,###',
      '#,,,,,,,,#,,,,,#',
      '#,*,,,,,,,,,*,,#',
      '################',
    ],
    zones: [
      { n: 'TSUDA DINER', x0: 1, x1: 4, y0: 1, y1: 3, safe: true },
      { n: 'UPSTAIRS ROOM', x0: 6, x1: 9, y0: 1, y1: 3, safe: true },
      { n: 'BACK YARD', x0: 11, x1: 14, y0: 1, y1: 4 },
      { n: 'HARBOUR LANE', x0: 1, x1: 14, y0: 5, y1: 7 },
      { n: 'EMPTY LOT', x0: 1, x1: 14, y0: 9, y1: 10 },
    ],
    props: [
      b(2, 1.9, 6, 1.1, .9, PAL.box, { solid: 1.2 }), b(2, 2.3, .5, .6, .5, PAL.red, { round: true }), b(1.1, 1, 1.4, 2, 1, PAL.steel, { solid: .8 }),
      b(3.6, .8, 2, .5, .1, PAL.red, { y: 2.6, glow: true }),
      b(6.2, 1, 2.2, .5, 3.4, PAL.blue, { solid: 1.1 }), b(6.2, .75, 1.6, .25, .8, PAL.cream, { y: .5 }), b(8.9, 1, 1.4, 1, 1.4, PAL.box, { solid: .8 }), b(8.9, 1, .35, .5, .35, PAL.lamp, { y: 1, glow: true }),
      b(13.9, 1.2, 1.2, 1.2, 1.2, PAL.box, { solid: .8 }), b(11.2, 1, 1, 1.5, 1, PAL.green, { round: true, solid: .6 }),
      b(13.8, 5.1, 1.4, 2.3, 1, PAL.red, { solid: .9 }), b(13.8, 5.24, 1.1, 1.2, .05, PAL.lamp, { y: .8, glow: true }),
      b(1.2, 5, .2, 4, .2, PAL.dark, { round: true, solid: .3 }), b(1.2, 5, .6, .3, .6, PAL.lamp, { y: 3.8, glow: true }),
      b(2, 4.45, 3.2, .7, .15, PAL.red, { y: 2.8 }),
      b(12, 9.4, 2.4, .9, 1.2, PAL.steel, { solid: 1.2 }), b(2.2, 10.1, 1.6, .6, 1, PAL.dark, { solid: .8 }),
    ],
  },
  st_a2: {
    n: 'PIER 4 DEPOT', sub: 'Night shift', music: 'explore', spawn: [1, 11],
    theme: { floor: '#30323a', floor2: '#6a6a72', wall: '#1d2430', trim: '#d8a020', accent: '#bcd4ff', cover: '#5c4a34', safe: '#1b1430', fog: 0x080a12 },
    grid: [
      '##################',
      '#,,,,,,,#,,,,,,,,#',
      '#,x,x,x,#,x,,x,,,#',
      '#,x,x,x,,,x,,x,*,#',
      '#,x,x,x,#,,,,,,,,#',
      '#,,,*,,,#,,x,,x,,#',
      '####,####,,x,,x,,#',
      '#,,,,,,,#,,,*,,,,#',
      '#,x,,x,,#####,####',
      '#,x,,x,,,,,,,,,,,#',
      '#,,*,,,,#,x,x,*,,#',
      '#,,,,,,,#,,,,,,,,#',
      '##################',
    ],
    zones: [
      { n: 'LOADING BAY', x0: 1, x1: 7, y0: 7, y1: 11 },
      { n: 'STACK ROWS', x0: 1, x1: 7, y0: 1, y1: 5 },
      { n: 'COLD STORE', x0: 9, x1: 16, y0: 1, y1: 7 },
      { n: 'BACK PASSAGE', x0: 9, x1: 16, y0: 9, y1: 11 },
    ],
    props: [
      b(6, 11, 2.6, 1.4, 1.4, PAL.steel, { solid: 1.3 }), b(1, 7, 1.6, 1, 1.2, PAL.box, { solid: .9 }),
      b(7, 7, 1.2, 2, .8, PAL.green, { solid: .7 }), b(9, 1, 1.6, 2.4, 1, PAL.steel, { solid: .9 }),
      b(16, 11, 1.4, 1.2, 1.4, PAL.box, { solid: .9 }), b(13, 8.05, 1.2, .35, .1, PAL.lamp, { y: 3.2, glow: true }),
    ],
  },
  st_a3: {
    n: 'SEAWALL', sub: 'Last night in Kitakyushu', music: 'calm', spawn: [1, 4],
    theme: { floor: '#2a3040', floor2: '#70707c', wall: '#101830', trim: '#4a78c0', accent: '#ffb060', cover: '#4a4a56', safe: '#1b1430', fog: 0x0a1024 },
    grid: [
      '####################',
      '#,,,,,,,,,,,,,,,,,,#',
      '#,,,s,,,,,,s,,,,,,,#',
      '#,,*,,,,,*,,,,,*,,,#',
      '#,,,,,,,,,,,,,,,,,,#',
      '####################',
    ],
    zones: [
      { n: 'SEAWALL', x0: 1, x1: 12, y0: 1, y1: 4 },
      { n: 'BUS STOP', x0: 13, x1: 18, y0: 1, y1: 4 },
    ],
    props: [
      b(16, 1, 5.6, .2, 2.4, PAL.blue, { y: 2.9 }), b(15.4, .8, .18, 2.9, .18, PAL.steel, { round: true, solid: .3 }), b(16.6, .8, .18, 2.9, .18, PAL.steel, { round: true, solid: .3 }),
      b(14.4, 1.6, .7, 1, .1, PAL.lamp, { y: 1.8, glow: true }), b(14.4, 1.6, .12, 1.8, .12, PAL.steel, { round: true, solid: .3 }),
      b(5, .6, 8, .8, .6, PAL.steel), b(9, .6, 8, .8, .6, PAL.steel),
      b(7, .5, .5, 6, .5, PAL.dark, { round: true }), b(7, .5, .8, .5, .8, PAL.red, { y: 6, glow: true }),
    ],
  },
};
