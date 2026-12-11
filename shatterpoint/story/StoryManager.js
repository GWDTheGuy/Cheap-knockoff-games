// The one object the game talks to. The game hands in a small `api`; nothing here reaches into its globals.
import { SEQUENCES } from './StoryData.js';
import { startSequence, seqDone, view, schoolStarted, introDone, INTRO_DAYS, SCHOOL } from './StoryState.js';
import { createStoryCoop } from './StoryCoop.js';
import { createDialogue } from './DialogueSystem.js';
import { preload } from './Portraits.js';
import { createTracker } from './ObjectiveTracker.js';
import { createRunner } from './StoryRunner.js';
import { createScene } from './StoryScene.js';

// what a running sequence holds back; a sequence may list its own with `locks`
const DEFAULT_LOCKS = ['activities', 'travel', 'time', 'guards'];
const ACTIVITY_PROMPTS = ['spot', 'hang', 'save'];
const TRAVEL_PROMPTS = ['exit', 'stairs', 'treasure'];

export function createStory(api) {
  const sequences = { ...SEQUENCES };
  const dialogue = createDialogue({ glyph: api.glyph, reduced: api.reduced, sound: api.sound, onOpen: api.release });
  const tracker = createTracker({ THREE: api.THREE, noOutline: api.noOutline, parent: api.markerParent });
  const coop = createStoryCoop({ api, sequences, dialogue });

  // A Story save follows one character through their introduction, then everyone shares one position.
  const campaign = () => api.save().mode === 'story';
  const own = () => {
    const st = api.save().story, me = api.save().leader;
    return campaign() && !introDone(st, me) && st.tracks[me] && st.tracks[me].seq ? me : null;
  };
  const cursor = () => view(api.save().story, own());
  const runner = createRunner({ api, sequences, dialogue, tracker, coop, state: cursor });
  const scene = createScene({ api, dialogue });
  let spot = null, going = false;
  // the week before school: nobody has met yet (also while an introduction is played after school has started)
  const alone = () => campaign() && api.solo() && (!schoolStarted(api.save().story) || !!own());
  // Once school has started, finishing another character's introduction hands you back to your own character.
  function keepLead() {
    const st = api.save().story, me = api.save().leader;
    if (!campaign() || !api.solo() || !schoolStarted(st) || own()) return;
    if (!st.lead && introDone(st, me)) { st.lead = me; api.writeSave(); } else if (st.lead && st.lead !== me) api.lead(st.lead);
  }

  const note = document.createElement('div'); note.id = 'stwait'; note.className = 'hid'; document.body.appendChild(note);
  let noted = '';

  let save = null, autoStart = null, readout = 0, dist = null, fetched = null;

  // Introductions are solo. The shared story also runs for the host of a Story co-op room; otherwise co-op sets it aside.
  const active = () => !!runner.def() && (api.solo() || (api.coop.hosting() && !own()));
  const locks = () => active() ? runner.def().locks || DEFAULT_LOCKS : [];

  function sync() {
    // a new game, a restored backup or a change of character swaps the object: drop anything that was in flight
    const now = cursor();
    if (now !== save) { save = now; runner.reset(); tracker.reset(); scene.clear(); }
  }

  return {
    dialogue, tracker, coop, alone,
    define(def) { sequences[def.id] = def; },
    // start `id` the next time the player is free on a map, unless this save has already finished it
    autoStart(id) { autoStart = id; },
    start(id) {
      const def = sequences[id];
      if (!def || !(api.solo() || api.coop.hosting())) return false;
      if (!startSequence(view(api.save().story, def.track === 'own' ? api.save().leader : null), def)) return false;
      if (def.id === SCHOOL && campaign() && !api.save().story.lead) api.save().story.lead = api.save().leader;
      sync();
      runner.reset(); tracker.reset(); scene.clear(); api.writeSave(); return true;
    },
    done: id => seqDone(api.save().story, id),

    locked: what => locks().includes(what),
    // true while the story has the controls (a conversation, a transition, a fight about to start)
    blocking: () => dialogue.open || runner.busy && !runner.passive,
    // hide free-roam prompts that would break the sequence
    filter(it) {
      sync();
      const label = active() && runner.prompt();
      if (label) { spot = null; return { type: 'story', label }; }
      // optional things are only offered while you are free to walk about
      spot = active() && runner.passive && !runner.busy ? scene.near() : null;
      if (spot) return { type: 'story', label: spot.label };
      if (!it) return it;
      if (locks().includes('activities') && ACTIVITY_PROMPTS.includes(it.type)) return null;
      if (locks().includes('travel') && TRAVEL_PROMPTS.includes(it.type)) return null;
      if (locks().includes('guards') && (it.type === 'ambush' || it.type === 'clash')) return null;
      return it;
    },
    interact() {
      if (!spot) { runner.interact(); return; }
      const s = spot; spot = null;
      scene.talk(s, api.save().story.flags).then(ok => { if (ok) api.writeSave(); }).catch(e => console.error('story talk ' + s.id + ' failed', e));
    },
    battleEnded: (id, over) => runner.battleEnded(id, over),
    glyphsChanged: () => dialogue.glyphsChanged(),
    // the week before school has its own calendar; null means the normal one
    calendar() {
      if (!alone()) return null;
      const me = api.save().leader, st = api.save().story, day = introDone(st, me) ? INTRO_DAYS : (st.tracks[me] || {}).day || 1;
      return { day, left: INTRO_DAYS + 1 - day };
    },
    state: () => ({ ...api.save().story, seq: cursor().seq, step: cursor().step, track: own(), active: active(), busy: runner.busy, retry: runner.retry, dialogue: dialogue.state, objective: tracker.visible ? tracker.text : '', marker: tracker.marker, actors: scene.actors, spots: scene.spots }),

    input(dt, input) { dialogue.update(dt, input); },
    // every frame, whatever the game is doing. mode: the game's screen; free: nothing else is covering it
    update(dt, { mode, free }) {
      sync();
      const exploring = mode === 'explore';
      if (autoStart && exploring && free && api.solo() && !api.save().story.seq && !seqDone(api.save().story, autoStart)) { if (this.start(autoStart)) autoStart = null; }
      coop.update(exploring && free && !dialogue.open);
      if (exploring && free && !runner.busy) keepLead();
      // the host has read their part and the others have not: say so instead of looking frozen
      const names = coop.waitingFor.join(', ');
      if (names !== noted) { noted = names; note.textContent = names ? `Waiting for ${names}...` : ''; note.classList.toggle('hid', !names); }
      // a Story-only place with no story left to tell there: back to town
      if (exploring && free && !runner.busy && !going && api.onStoryMap() && !active()) { going = true; Promise.resolve(api.goHome()).finally(() => { going = false; }); return; }
      // between introductions: ask what to play next
      if (exploring && free && !runner.busy && alone() && !cursor().seq) api.choose();
      const on = active(), step = on ? runner.step() : coop.goal || null;
      // fetch every face the sequence will use as soon as it starts or resumes, well before the first line
      if (on && fetched !== runner.def().id) { fetched = runner.def().id; for (const s of runner.def().steps) if (s.lines) preload(s.lines); }
      // conversations survive a pause; anything else only runs while the map is yours
      if (on && exploring) runner.update(dt, free);
      let obj = step && step.objective || null;
      const here = obj && step.map === api.mapId();
      const dest = here && step.dest ? api.resolve(step.dest) : null;
      readout -= dt; if (readout <= 0) { readout = .25; dist = dest ? api.distanceTo(step.dest) : null; }
      scene.update(dt, on && runner.def().cast ? runner.def() : null, on ? cursor().step : null);
      tracker.set(obj);
      tracker.update(dt, { visible: exploring && free && !dialogue.open, dest, distance: dist });
    },
  };
}
