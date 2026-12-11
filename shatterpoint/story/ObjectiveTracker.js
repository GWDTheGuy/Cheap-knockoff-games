// "What do I do now": the HUD card and the destination marker in the world.
export function createTracker({ THREE, noOutline, parent }) {
  const el = document.createElement('div');
  el.id = 'obj'; el.className = 'hid';
  el.innerHTML = '<small>OBJECTIVE</small><b></b><span></span>';
  document.body.appendChild(el);
  const label = el.querySelector('b'), sub = el.querySelector('span'), head = el.querySelector('small');

  // two cheap unlit shapes, no outline pass
  const marker = new THREE.Group();
  const mat = () => noOutline(new THREE.MeshBasicMaterial({ color: 0xff1a2e, transparent: true, opacity: .9, depthWrite: false }));
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.42), mat());
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .07, 6, 28), mat());
  ring.rotation.x = Math.PI / 2; ring.position.y = .08;
  marker.add(gem, ring); marker.visible = false;
  parent.add(marker);

  let shown = null, doneUntil = 0, pending = null, t = 0, subText = '';
  const paint = o => { label.textContent = o ? o.text : ''; el.classList.remove('done'); head.textContent = 'OBJECTIVE'; };

  return {
    get text() { return label.textContent; },
    get done() { return el.classList.contains('done'); },
    get visible() { return !el.classList.contains('hid'); },
    get marker() { return marker.visible ? { x: marker.position.x, z: marker.position.z } : null; },
    set(obj) {
      const id = obj ? obj.id : null;
      if (pending !== undefined && pending && pending.id === id) return;
      if ((shown ? shown.id : null) === id) { pending = null; return; }
      if (doneUntil > performance.now()) { pending = obj; return; } // let the tick-off finish first
      shown = obj; pending = null; paint(obj);
      el.classList.remove('new'); void el.offsetWidth; el.classList.add('new');
    },
    // strike it through for a moment before the next one appears
    complete(id) {
      if (!shown || shown.id !== id) return;
      el.classList.add('done'); head.textContent = 'COMPLETE';
      doneUntil = performance.now() + 1400;
    },
    // dest: world position or null; visible: false while a menu, fight or conversation has the screen
    update(dt, { visible, dest, distance }) {
      t += dt;
      if (doneUntil && performance.now() >= doneUntil) { doneUntil = 0; shown = pending; pending = null; paint(shown); }
      el.classList.toggle('hid', !visible || !shown);
      const s = dest && distance != null && !el.classList.contains('done') ? Math.round(distance) + ' m' : '';
      if (s !== subText) { subText = s; sub.textContent = s; }
      marker.visible = !!(visible && dest && shown && !el.classList.contains('done'));
      if (marker.visible) {
        marker.position.set(dest.x, 0, dest.z);
        gem.position.y = 2.7 + Math.sin(t * 3) * .18; gem.rotation.y += dt * 2;
        ring.scale.setScalar(1 + Math.sin(t * 3) * .08);
      }
    },
    reset() { shown = pending = null; doneUntil = 0; paint(null); el.classList.add('hid'); marker.visible = false; },
  };
}
