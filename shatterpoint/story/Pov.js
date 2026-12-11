// Dialogue as one character sees it. In a script:
//   { who: 'JACK', pov: 'ACE', text: '...' }                      only the ACE player gets this line (pov may be a list)
//   { who: 'JACK', text: { ACE: '...', other: '...' } }           different words per viewer (face works the same way)
const mine = (item, viewer) => !item.pov || [].concat(item.pov).includes(viewer);
const pick = (v, viewer) => v && typeof v === 'object' ? v[viewer] ?? v.other : v;

export function forViewer(lines, viewer) {
  return lines.filter(l => mine(l, viewer)).map(l => {
    const out = { ...l, text: pick(l.text, viewer), face: pick(l.face, viewer) };
    if (l.choices) out.choices = l.choices.filter(c => mine(c, viewer)).map(c => ({ ...c, text: pick(c.text, viewer), reply: c.reply && forViewer(c.reply, viewer) }));
    return out;
  }).filter(l => l.text != null);
}
