import fs from 'fs';
const src = fs.readFileSync('ppmaps.js', 'utf8');
const pick = a => a[0];
const { MAPS } = new Function('pick', src + '; return { MAPS };')(pick);
const palaces = Object.entries(MAPS).map(([id, M]) => ({ id, glb: M.glb, theme: M.theme, grid: M.grid, zones: M.zones }));
fs.writeFileSync('_maps.json', JSON.stringify({ cell: 4, wallH: 5, palaces }));
console.log(palaces.map(p => p.id + ' zones ' + JSON.stringify(p.zones[0])).join('\n'));
