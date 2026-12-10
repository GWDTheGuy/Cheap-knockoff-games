import fs from 'fs';
const src = fs.readFileSync('ppmaps.js', 'utf8');
const pick = a => a[Math.floor(Math.random() * a.length)];
const { MAPS, DUNGEONS, genDungeon, mapDef } = new Function('pick', src + '; return { MAPS, DUNGEONS, genDungeon, mapDef };')(pick);
function bfs(grid, from, pass) { const H = grid.length, W = grid[0].length, seen = new Set([from.join()]), q = [from]; while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) { const nx = x + dx, ny = y + dy; if (ny < 0 || ny >= H || nx < 0 || nx >= W) continue; const k = nx + ',' + ny; if (seen.has(k) || !pass(grid[ny][nx])) continue; seen.add(k); q.push([nx, ny]); } } return seen; }
const find = (g, ch) => { const r = []; g.forEach((row, y) => [...row].forEach((c, x) => { if (c === ch) r.push([x, y]); })); return r; };
let bad = 0; const err = m => { bad++; console.log('ERR', m); };
for (const [id, M] of Object.entries(MAPS)) {
  const g = M.grid; if (g.some(r => r.length !== g[0].length)) err(id + ' row lengths ' + g.map(r => r.length).join(','));
  const E = find(g, 'E')[0]; if (!E) { err(id + ' no E'); continue; }
  if (M.kind === 'hub') { const all = bfs(g, E, c => c !== '#'); g.forEach((row, y) => [...row].forEach((c, x) => { if (c !== '#' && !all.has(x + ',' + y)) err(id + ' unreachable ' + c + ' at ' + x + ',' + y); })); for (const k of Object.keys(M.spots || {})) if (!find(g, k).length) err(id + ' spot ' + k + ' missing'); for (const k of Object.keys(M.hangs || {})) if (!find(g, k).length) err(id + ' hang ' + k + ' missing'); if (!find(g, 'h').length) err(id + ' no rest point'); console.log(id, 'hub ok-ish'); continue; }
  const blockers = '#osxckTB'; // solid props (cells themselves are walkable-ish but occupied); treat props as passable for reach check except walls
  const all = bfs(g, E, c => c !== '#');
  const noGate = bfs(g, E, c => c !== '#' && c !== 'G');
  find(g, 'w').forEach(p => { if (!noGate.has(p.join())) err(id + ' lever behind gate ' + p); });
  ['B', 'T', 'M', 'h'].forEach(ch => { if (!find(g, ch).length) err(id + ' missing ' + ch); });
  find(g, 'B').concat(find(g, 'T')).forEach(p => { if (noGate.has(p.join())) err(id + ' ruler reachable without gate ' + p); });
  g.forEach((row, y) => [...row].forEach((c, x) => { if (c !== '#' && !all.has(x + ',' + y)) err(id + ' unreachable ' + c + ' at ' + x + ',' + y); }));
  find(g, 'g').concat(find(g, 'M')).forEach(([x, y]) => { const z = M.zones.find(z => x >= z.x0 && x <= z.x1 && y >= z.y0 && y <= z.y1); if (!z || !z.enc && g[y][x] === 'g') err(id + ' post outside enc zone ' + x + ',' + y + ' ' + (z && z.n)); });
  console.log(id, 'ok-ish', g[0].length + 'x' + g.length, 'levers', find(g, 'w').length, 'gates', find(g, 'G').length, 'posts', find(g, 'g').length);
}
for (const id of Object.keys(DUNGEONS)) for (let f = 1; f <= DUNGEONS[id].maxFloor; f++) for (const seed of [1, 7, 99, 12345]) {
  const d = mapDef(id, f, seed), g = d.grid; const E = find(g, 'E')[0], S = find(g, 'S')[0];
  if (!E || !S) { err(id + f + ' seed' + seed + ' missing E/S'); continue; }
  const all = bfs(g, E, c => c !== '#'); if (!all.has(S.join())) err(id + f + ' S unreachable');
  g.forEach((row, y) => [...row].forEach((c, x) => { if (c !== '#' && !all.has(x + ',' + y)) err(id + f + ' unreachable ' + c); }));
  if (f % DUNGEONS[id].bossEvery === 0 && !find(g, 'B').length) err(id + f + ' no boss');
}
console.log('dungeon sample:\n' + mapDef('undertrack', 4, 7).grid.join('\n'));
console.log(bad ? bad + ' errors' : 'ALL OK');
