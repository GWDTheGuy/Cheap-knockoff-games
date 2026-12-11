// Dialogue portraits. In a script:  { who: 'ACE', face: 'happy', text: '...' }
// No face means neutral. Anyone who is not listed here (narration, townspeople) gets no portrait; `face: false` hides it too.
// To add an expression: drop assets/portraits/<name>/<name>_<face>.webp in and list it below.
export const FACES = {
  ACE: ['neutral', 'serious', 'happy', 'annoyed', 'shocked', 'sad'],
  QUEEN: ['neutral', 'confident', 'happy', 'angry', 'worried', 'embarrassed'],
  JACK: ['neutral', 'smug', 'amused', 'angry', 'shocked', 'serious'],
  DEUCE: ['neutral', 'happy', 'nervous', 'confused', 'determined', 'sad'],
};
export const PORTRAIT_PIXELS = 360; // the size of the artwork's square canvas

const ROOT = new URL('../assets/portraits/', import.meta.url).href;
const cache = new Map(), warned = new Set();

// the expression that will actually be shown, or null for no portrait
export function faceFor(who, face) {
  if (!FACES[who] || face === false) return null;
  if (!face) return 'neutral';
  const f = String(face).toLowerCase();
  if (FACES[who].includes(f)) return f;
  if (!warned.has(who + face)) { warned.add(who + face); console.warn(`${who} has no "${face}" expression, using neutral`); }
  return 'neutral';
}

export const urlFor = (who, face) => `${ROOT}${who.toLowerCase()}/${who.toLowerCase()}_${face}.webp`;

// load and decode once, so a change of expression never flashes an empty frame
export function load(who, face) {
  const url = urlFor(who, face);
  if (!cache.has(url)) {
    const img = new Image(); img.src = url;
    cache.set(url, img.decode().then(() => url, () => { cache.delete(url); return null; }));
  }
  return cache.get(url);
}

// everything a conversation is going to need, including the replies behind its choices
export function preload(lines) {
  for (const l of lines) {
    const f = faceFor(l.who, l.face); if (f) load(l.who, f);
    for (const c of l.choices || []) if (c.reply) preload(c.reply);
  }
}
