// Shared story in a Story co-op room. The host's save drives it; every player reads the same script by id and
// sees it as their own character. Guests only ever add what they witnessed to their own save.
import { witness } from './StoryState.js';
import { forViewer } from './Pov.js';

const STALL_MS = 45000; // this long without a guest turning a page and the host is asked what to do
const WHO = ['ACE', 'QUEEN', 'JACK', 'DEUCE'];

// A joining guest says which introductions they finished. The host cannot see their save, so this is
// a sanity check, not proof: anything malformed is refused, and nobody gets a character already in the room.
export function assignCharacter(claim, taken) {
  if (claim == null) return { why: 'intro' }; // no Story save at all
  const list = claim.done;
  if (typeof claim !== 'object' || !Array.isArray(list) || list.length > WHO.length || list.some(k => !WHO.includes(k)) || new Set(list).size !== list.length
    || (claim.leader !== undefined && !WHO.includes(claim.leader))) return { why: 'invalid' };
  if (!list.length) return { why: 'intro' };
  // you join as someone whose own introduction you have played to the end
  if (claim.leader !== undefined && !list.includes(claim.leader)) return { why: 'unfinished' };
  const key = [claim.leader, ...list].find(k => list.includes(k) && !taken.has(k));
  return key ? { key } : { why: 'taken' };
}

export function createStoryCoop({ api, sequences, dialogue }) {
  const net = api.coop;
  let count = 0, waiting = null;   // host: { n, idle: Map(guest -> last sign of life), resolve, asking }
  let inbox = [], playing = null, goal = null; // guest
  let limit = STALL_MS;

  const stopAsking = () => { if (waiting && waiting.asking) { waiting.asking = false; dialogue.abort(); } };
  function settle() { // the scene goes on once nobody is left to wait for; runs once
    if (!waiting || waiting.idle.size) return;
    const w = waiting; stopAsking(); waiting = null; w.resolve();
  }
  const seen = g => { if (g && witness(api.save().story, g.def, g.step.id)) api.writeSave(); };

  // a guest stopped turning pages: the host chooses, nothing is decided for them
  function ask(ids) {
    const w = waiting; w.asking = true;
    const names = ids.map(net.name).join(', ');
    dialogue.play([{ text: `No response from ${names}.`, choices: [{ text: 'Keep waiting' }, { text: 'Continue without them' }] }]).then(picked => {
      if (waiting !== w || !w.asking) return; // answered meanwhile
      w.asking = false;
      if (!picked || !picked.length) return;
      const now = performance.now();
      for (const id of ids) {
        if (!w.idle.has(id)) continue;
        if (picked[0].text === 'Keep waiting') w.idle.set(id, now);
        else { w.idle.delete(id); net.to(id, { t: 'story', skip: w.n }); }
      }
      settle();
    }).catch(e => { w.asking = false; console.warn('could not ask about a silent guest', e); });
  }

  function hostTick() {
    const here = new Set(net.guests()), now = performance.now();
    for (const id of waiting.idle.keys()) if (!here.has(id)) waiting.idle.delete(id); // someone who left can't hold the scene up
    if (!waiting.idle.size) { settle(); return; }
    if (dialogue.open && !waiting.asking) { for (const id of waiting.idle.keys()) waiting.idle.set(id, now); return; } // the host is still reading
    const stalled = [...waiting.idle].filter(([, at]) => now - at > limit).map(([id]) => id);
    if (waiting.asking) { if (!stalled.length) stopAsking(); return; } // they came back
    if (stalled.length) ask(stalled);
  }

  // a guest's side of one conversation
  function guestTick() {
    const s = dialogue.state; if (!playing || !s) return;
    const page = s.left + '|' + s.who + '|' + s.text;
    if (page !== playing.page) { playing.page = page; net.send({ t: 'sbusy', n: playing.n }); }
  }

  return {
    // ---- host
    // announce a step; resolves once every guest who was there for it has read it (or the host moved on without them)
    share(step, at) {
      if (!net.hosting()) return Promise.resolve();
      if (!step) { net.broadcast({ t: 'story', seq: null }); return Promise.resolve(); }
      const n = ++count, guests = step.type === 'dialogue' ? net.guests() : [];
      net.broadcast({ t: 'story', n, seq: at.seq, step: step.id, flags: { ...at.flags } });
      if (!guests.length) return Promise.resolve();
      const now = performance.now();
      return new Promise(resolve => { waiting = { n, idle: new Map(guests.map(id => [id, now])), resolve, asking: false }; });
    },
    busy(id, n) { if (waiting && waiting.n === n && waiting.idle.has(id)) waiting.idle.set(id, performance.now()); },
    ack(id, n) { if (waiting && waiting.n === n) { waiting.idle.delete(id); settle(); } },
    // who the host is waiting for once their own part is read (shown on screen)
    get waitingFor() { return waiting && !dialogue.open ? [...waiting.idle.keys()].map(net.name) : []; },
    set limit(ms) { limit = ms > 0 ? ms : STALL_MS; },
    get limit() { return limit; },

    // ---- guest
    receive(m) {
      if (!net.guest()) return;
      if (m.skip === undefined) { inbox.push(m); return; }
      // the host went on without us: drop that conversation, wherever it is
      inbox = inbox.filter(x => x.n !== m.skip);
      if (playing && playing.n === m.skip) { playing = null; dialogue.abort(); }
    },
    get goal() { return goal && goal.step; },

    // out of the room, for any reason: close what the host opened and forget what was queued
    leave() { stopAsking(); inbox = []; goal = null; if (playing) { playing = null; dialogue.abort(); } },
    reset() { this.leave(); waiting = null; },
    // every frame. free: this player is on the map with nothing else in the way
    update(free) {
      if (waiting) hostTick();
      if (!net.guest()) { if (inbox.length || goal || playing) this.leave(); return; }
      if (playing) { guestTick(); return; }
      if (!free || !inbox.length) return;
      const m = inbox.shift(), def = m.seq && sequences[m.seq], step = def && def.steps.find(s => s.id === m.step);
      seen(goal); goal = null;
      if (!step) return;
      if (step.type !== 'dialogue') { goal = { def, step }; return; }
      const mine = playing = { n: m.n, page: null };
      const lines = forViewer(step.lines, api.viewer());
      (lines.length ? dialogue.play(lines, { ...api.save().story.flags, ...(m.flags || {}) }) : Promise.resolve([])).then(picked => {
        if (playing !== mine) return; // skipped or left
        playing = null;
        if (picked === null || !net.guest()) return;
        net.send({ t: 'sack', n: m.n }); seen({ def, step });
      });
    },
  };
}
