// What a story step puts on the map: townspeople, set dressing and things you may look at.
// Optional conversations never move the story on; they only remember that you had them.
import { STORY_MAPS } from './StoryMaps.js';
import { forViewer } from './Pov.js';

const CELL = 4, REACH = 2.3, MAX_ACTORS = 6;

export function createScene({ api, dialogue }) {
  const THREE = api.THREE, group = new THREE.Group(); group.name = 'storyScene';
  api.sceneParent.add(group);
  let key = '', actors = [], spots = [], solid = [], token = 0;

  const at = c => ({ x: c[0] * CELL + CELL / 2, z: c[1] * CELL + CELL / 2 });

  function clear() {
    token++; key = ''; actors = []; spots = []; solid = [];
    for (const o of [...group.children]) {
      group.remove(o);
      o.traverse(m => { if (!m.isMesh) return; if (m.userData.own) m.geometry.dispose(); for (const x of [].concat(m.material)) x.dispose(); });
    }
    api.unblock();
  }

  function prop(p) {
    const [w, h, d] = p.size, c = at(p.at);
    const geo = p.round ? new THREE.CylinderGeometry(w / 2, w / 2, h, 10) : new THREE.BoxGeometry(w, h, d);
    const mat = p.glow ? api.noOutline(new THREE.MeshBasicMaterial({ color: p.color })) : api.toon({ color: p.color });
    const m = new THREE.Mesh(geo, mat); m.userData.own = true;
    m.position.set(c.x, (p.y || 0) + h / 2, c.z); m.rotation.y = p.ry || 0; group.add(m);
    if (p.solid) solid.push({ x: c.x, z: c.z, r: p.solid });
  }

  // def: the running sequence; stepId: where it is. A step without its own `scene` keeps the one before it.
  function sceneOf(def, stepId) {
    let found = [];
    for (const s of def.steps) { if (s.scene) found = s.scene; if (s.id === stepId) break; }
    return found;
  }

  function build(def, list) {
    for (const p of (STORY_MAPS[api.mapId()] || {}).props || []) prop(p);
    for (const e of list) {
      if (e.map !== api.mapId()) continue;
      const c = at(e.at);
      if (e.npc) {
        const who = def.cast[e.npc];
        if (!who || actors.length >= MAX_ACTORS) continue;
        if (who.hero && api.heroes().includes(who.hero)) continue; // played by a person: they are really here
        const C = api.actor(e.npc, who.look, who.h, who);
        C.root.position.set(c.x, 0, c.z); C.root.rotation.y = e.ry || 0; group.add(C.root);
        actors.push({ C, ry: e.ry || 0, x: c.x, z: c.z }); solid.push({ x: c.x, z: c.z, r: .45 });
        if (e.talk) spots.push({ ...e, x: c.x, z: c.z, label: e.label || 'TALK TO ' + who.name.toUpperCase() });
      } else if (e.talk) spots.push({ ...e, x: c.x, z: c.z });
      // a small marker over things that are only there to be looked at
      if (!e.npc && e.talk) {
        const m = new THREE.Mesh(new THREE.OctahedronGeometry(.16), api.noOutline(new THREE.MeshBasicMaterial({ color: 0xffe600 })));
        m.userData.own = true; m.userData.spin = true; m.position.set(c.x, e.y || 2, c.z); group.add(m);
      }
    }
    for (const s of solid) api.block(s.x, s.z, s.r);
  }

  return {
    // called every frame; def is null when no scene should be on the map
    update(dt, def, stepId) {
      const list = def && STORY_MAPS[api.mapId()] ? sceneOf(def, stepId) : null;
      const next = list ? [def.id, api.mapId(), api.mapToken(), def.steps.findIndex(s => s.scene === list)].join('|') : '';
      if (next !== key) { clear(); key = next; if (list) build(def, list); }
      if (!key) return;
      const me = api.position();
      for (const a of actors) {
        const near = Math.hypot(me.x - a.x, me.z - a.z) < 6;
        const want = near ? Math.atan2(me.x - a.x, me.z - a.z) : a.ry;
        const d = Math.atan2(Math.sin(want - a.C.root.rotation.y), Math.cos(want - a.C.root.rotation.y));
        a.C.root.rotation.y += d * Math.min(1, dt * 6); a.C.update(dt);
      }
      for (const m of group.children) if (m.userData.spin) m.rotation.y += dt * 2;
    },
    // the optional thing in reach, if any
    near() {
      const me = api.position(); let best = null, bd = REACH;
      for (const s of spots) { const d = Math.hypot(me.x - s.x, me.z - s.z); if (d < bd) { bd = d; best = s; } }
      return best;
    },
    async talk(spot, flags) {
      const mine = token, seen = 'seen_' + spot.id;
      const copy = { ...flags };
      const lines = forViewer(flags[seen] && spot.again ? spot.again : spot.talk, api.viewer());
      const picked = await dialogue.play(lines, copy);
      if (picked === null || mine !== token) return false;
      Object.assign(flags, copy); flags[seen] = true;
      return true;
    },
    get actors() { return actors.length; },
    get spots() { return spots.map(s => s.id); },
    clear,
  };
}
