// Story progress. Plain data and pure functions only: it lives inside the normal save as SAVE.story.
// Steps are stored by id, never by position, so editing a script later does not break saves.

// seq/step is the shared story. `tracks` holds each character's own position in their introduction.
// Sequence ids are unique, so done, flags and objectives stay in one list for everybody.
export const INTRO = { ACE: 'i_ace', QUEEN: 'i_queen', JACK: 'i_jack', DEUCE: 'i_deuce' };
export const SCHOOL = 's01';
export const INTRO_DAYS = 7;

export function newStory() {
  return { v: 1, chapter: null, seq: null, step: null, flags: {}, done: [], objectives: [], tracks: {}, lead: null };
}

export const introDone = (st, who) => st.done.includes(INTRO[who]);
export const schoolStarted = st => st.seq === SCHOOL || st.done.includes(SCHOOL);
// lead: the character this save goes to school as. Other introductions stay playable afterwards.
export const trackOf = (st, who) => st.tracks[who] || (st.tracks[who] = { seq: null, step: null, day: 1 });

// the object the runner works on: the shared story itself, or one character's position inside it
const views = new WeakMap();
export function view(st, who) {
  if (!who) return st;
  let byWho = views.get(st); if (!byWho) views.set(st, byWho = {});
  if (!byWho[who]) {
    const t = trackOf(st, who);
    byWho[who] = {
      get seq() { return t.seq; }, set seq(v) { t.seq = v; }, get step() { return t.step; }, set step(v) { t.step = v; },
      get day() { return t.day; }, set day(v) { t.day = v; }, get chapter() { return st.chapter; }, set chapter(v) { if (!schoolStarted(st)) st.chapter = v; }, // an introduction played later leaves the school chapter alone
      flags: st.flags, done: st.done, objectives: st.objectives,
    };
  }
  return byWho[who];
}

// A guest watched `stepId` happen in the host's world. Only ever moves forward.
export function witness(st, def, stepId) {
  const i = def ? def.steps.findIndex(s => s.id === stepId) : -1; if (i < 0) return false;
  const add = x => { if (!st.done.includes(x)) st.done.push(x); };
  add(def.id + '/' + stepId);
  if (st.done.includes(def.id)) return true;
  const next = def.steps[i + 1];
  if (!next) { add(def.id); if (st.seq === def.id) { st.seq = null; st.step = null; } return true; }
  const mine = st.seq === def.id ? def.steps.findIndex(s => s.id === st.step) : -1;
  if (!st.seq || (st.seq === def.id && mine < i + 1)) { st.seq = def.id; st.step = next.id; st.chapter = def.chapter || st.chapter; }
  return true;
}

// Anything unexpected (the old unused `story: 0`, a missing field, a damaged value) becomes a safe default.
// A save without story data is "no story running": nothing ever starts by itself because of this.
export function normalizeStory(s) {
  const n = newStory();
  if (!s || typeof s !== 'object' || Array.isArray(s)) return n;
  const str = v => typeof v === 'string' && v ? v : null;
  const list = v => Array.isArray(v) ? [...new Set(v.filter(x => typeof x === 'string'))] : [];
  n.chapter = str(s.chapter); n.seq = str(s.seq); n.step = str(s.step);
  if (s.flags && typeof s.flags === 'object' && !Array.isArray(s.flags)) n.flags = { ...s.flags };
  n.done = list(s.done); n.objectives = list(s.objectives);
  n.lead = Object.keys(INTRO).includes(s.lead) ? s.lead : null;
  for (const who of Object.keys(INTRO)) {
    const t = s.tracks && typeof s.tracks === 'object' && s.tracks[who];
    if (t && typeof t === 'object') n.tracks[who] = { seq: str(t.seq), step: str(t.step), day: Math.min(INTRO_DAYS, Math.max(1, t.day | 0 || 1)) };
  }
  return n;
}

export const seqDone = (st, id) => st.done.includes(id);
export const stepDone = (st, seq, step) => st.done.includes(seq + '/' + step);

export function startSequence(st, def) {
  if (!def || !def.steps.length || seqDone(st, def.id)) return false;
  st.seq = def.id; st.chapter = def.chapter || st.chapter; st.step = def.steps[0].id;
  return true;
}

// the current step; a step id the script no longer has falls back to the start of the sequence
export function currentStep(st, def) {
  if (!def || st.seq !== def.id) return null;
  return def.steps.find(s => s.id === st.step) || def.steps[0] || null;
}

// Move on from `stepId`. Refuses unless that is the current step, so nothing can be skipped or counted twice.
export function completeStep(st, def, stepId) {
  const cur = currentStep(st, def);
  if (!cur || cur.id !== stepId) return false;
  const key = def.id + '/' + cur.id;
  if (!st.done.includes(key)) st.done.push(key);
  if (cur.objective && !st.objectives.includes(cur.objective.id)) st.objectives.push(cur.objective.id);
  const next = def.steps[def.steps.indexOf(cur) + 1];
  if (next) st.step = next.id;
  else { if (!st.done.includes(def.id)) st.done.push(def.id); st.seq = null; st.step = null; }
  return true;
}
