// Plays the current step of the current sequence. One step at a time; progress is saved only when a step really finishes.
import { currentStep, completeStep } from './StoryState.js';
import { forViewer } from './Pov.js';

const SETTLE = 0.9; // a breath after arriving, loading or finishing a fight before a scene takes over
const PASSIVE = new Set(['goto']); // steps where the player stays in control

export function createRunner({ api, sequences, dialogue, tracker, coop, state }) {
  let running = null;   // { token, step } while an async step is in progress
  let wait = SETTLE;
  let retry = false;    // a story fight was lost or escaped: wait for the player to ask for it again
  let battle = null;    // { id, resolve }
  let token = 0;
  let announced = null; // the goto step the guests have been told about

  const def = () => sequences[state().seq] || null;
  const step = () => {
    const d = def(); if (!d) return null;
    const s = currentStep(state(), d);
    if (s && state().step !== s.id) state().step = s.id; // the script changed under an old save
    return s;
  };
  const passes = s => (!s.if || state().flags[s.if]) && (!s.unless || !state().flags[s.unless]);

  function finish(stepId) {
    const d = def(), s = step();
    if (!completeStep(state(), d, stepId)) return false;
    if (s.objective) tracker.complete(s.objective.id);
    api.writeSave();
    if (!state().seq) coop.share(null);
    wait = s.type === 'goto' ? 0.25 : 0.4; retry = false;
    return true;
  }

  const handlers = {
    async dialogue(s) {
      // choices write into a copy, so an interrupted conversation leaves no trace
      const flags = { ...state().flags };
      const lines = forViewer(s.lines, api.viewer());
      const others = coop.share(s, state());
      const picked = lines.length ? await dialogue.play(lines, flags) : [];
      if (picked === null) return false;
      await others;
      Object.assign(state().flags, flags);
      return true;
    },
    async battle(s) {
      const over = await new Promise(resolve => {
        const id = api.startBattle(s);
        if (!id) { resolve(null); return; }
        battle = { id, resolve };
      });
      if (over === 'win') return true;
      retry = true;
      return false;
    },
    async transition(s) {
      await api.transition(s);
      return true;
    },
    async day(s) { state().day = s.day; api.dayChanged(); return true; },
    async reward(s) {
      return true; // paid in run(), in the same tick as the save, so it can never be paid twice
    },
  };

  async function run(s) {
    const mine = { token: ++token, step: s }; running = mine;
    const story = state(), seq = story.seq;
    let ok = false;
    try { ok = await handlers[s.type](s); }
    catch (e) { console.error('story step ' + seq + '/' + s.id + ' failed', e); retry = true; }
    // a new game, a restored backup or a reset while we waited: this result belongs to nobody
    if (running !== mine) return;
    running = null;
    if (s.travelOnly) { wait = SETTLE; return; } // only the trip to the step's map: the step itself is still to come
    if (!ok || state() !== story || story.seq !== seq || story.step !== s.id) return;
    if (s.type === 'reward') api.reward(s);
    finish(s.id);
  }

  return {
    step, def,
    get busy() { return !!running; },
    get passive() { const s = step(); return !!s && PASSIVE.has(s.type); },
    get retry() { return retry; },
    reset() { token++; running = null; battle = null; retry = false; announced = null; wait = SETTLE; dialogue.abort(); coop.reset(); },
    battleEnded(id, over) { if (battle && battle.id === id) { const b = battle; battle = null; b.resolve(over); } },
    // the F-key prompt this step is asking for, if any
    prompt() {
      const s = step(); if (!s || running) return null;
      if (retry) return 'TRY AGAIN';
      if (s.type === 'goto' && s.press && s.map === api.mapId()) { const d = api.distanceTo(s.dest); if (d != null && d < (s.radius || 2.4)) return s.press; }
      return null;
    },
    interact() {
      const s = step(); if (!s || running) return;
      if (retry) { retry = false; wait = 0.2; return; }
      if (this.prompt()) finish(s.id);
    },
    // called every frame while the player is on a map
    update(dt, idle) {
      if (running) return;
      const s = step(); if (!s) return;
      if (!idle) { wait = Math.max(wait, SETTLE); return; }
      if (!passes(s)) { finish(s.id); return; }
      // in co-op only conversations and walking are shared so far; anything else waits until you are alone
      if (!api.solo() && s.type !== 'dialogue' && s.type !== 'goto') return;
      if (s.type === 'goto' && announced !== s.id) { announced = s.id; coop.share(s, state()); }
      if (wait > 0) { wait -= dt; return; }
      // wherever Continue put us, the step happens on its own map
      if (s.map && s.type !== 'transition' && s.map !== api.mapId()) { run({ id: s.id, type: 'transition', map: s.map, travelOnly: true }).catch(console.error); return; }
      if (s.type === 'goto') {
        if (!s.press) { const d = api.distanceTo(s.dest); if (d != null && d < (s.radius || 2.4)) finish(s.id); }
        return;
      }
      if (!handlers[s.type]) { console.warn('unknown story step type', s.type); return; }
      if (!retry) run(s);
    },
  };
}
