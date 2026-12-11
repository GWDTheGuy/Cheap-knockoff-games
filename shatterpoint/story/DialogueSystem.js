// Conversation box. Knows nothing about story progress, so hangouts and NPC chats can use it too:
//   const picked = await dialogue.play(lines, flags)   // -> choices taken, in order
import { faceFor, load, preload, PORTRAIT_PIXELS } from './Portraits.js';

const SUITS = { ACE: '♠', QUEEN: '♥', JACK: '♣', DEUCE: '♦' };
const SKIP_CONFIRM_MS = 2500;

export function createDialogue({ glyph, reduced, sound, onOpen }) {
  const root = document.createElement('div');
  root.id = 'dlg'; root.className = 'hid';
  root.innerHTML = `<div class="dlg-shade"></div>
    <div class="dlg-choices" role="listbox"></div>
    <div class="dlg-box">
      <div class="dlg-main"><div class="dlg-name"></div><p class="dlg-text"></p></div>
      <div class="dlg-bar"><button class="dlg-skip" type="button"></button><button class="dlg-next" type="button"></button></div>
      <div class="dlg-face hid"><img alt=""><img alt=""></div>
    </div>`;
  document.body.appendChild(root);
  const q = s => root.querySelector(s);
  const face = q('.dlg-face'), imgs = [...root.querySelectorAll('.dlg-face img')], box = q('.dlg-box'), name = q('.dlg-name'), text = q('.dlg-text'),
    choices = q('.dlg-choices'), next = q('.dlg-next'), skip = q('.dlg-skip');

  let S = null; // the running conversation

  const visible = (line, flags) => (!line.if || flags[line.if]) && (!line.unless || !flags[line.unless]);

  // Two stacked pictures: a new expression fades in over the old one; a new speaker slides in on their own.
  let shown = null, front = 0, wanted = 0;
  const key = () => shown ? shown.who + '/' + shown.face : null;
  function clearFace() {
    wanted++; shown = null;
    face.classList.add('hid'); box.classList.remove('with-face');
    for (const i of imgs) { i.removeAttribute('src'); i.className = ''; }
  }
  function setFace(who, want) {
    const f = faceFor(who, want);
    if (!f) { clearFace(); return; }
    box.classList.add('with-face'); // room for the picture straight away, so the text never jumps
    // never draw the art much larger than it was painted
    root.style.setProperty('--face-max', Math.round(PORTRAIT_PIXELS * 1.25 / (window.devicePixelRatio || 1)) + 'px');
    if (key() === who + '/' + f) return;
    const same = shown && shown.who === who, ticket = ++wanted;
    if (!same) { face.classList.add('hid'); for (const i of imgs) { i.removeAttribute('src'); i.className = ''; } }
    shown = { who, face: f };
    // a missing picture falls back to neutral; if that is missing too, the box carries on without one
    load(who, f).then(url => url || (f === 'neutral' ? null : load(who, 'neutral'))).then(url => {
      if (ticket !== wanted) return; // a later line has taken over
      if (!url) { clearFace(); return; }
      face.classList.remove('hid'); // the red backing only ever appears together with a face
      const back = front; front ^= 1;
      const img = imgs[front];
      img.src = url; img.alt = who + ', ' + f;
      img.className = ''; imgs[back].className = same ? 'under' : '';
      if (!reduced()) void img.offsetWidth;
      img.className = reduced() ? 'on' : same ? 'on swap' : 'on enter';
      if (!same) imgs[back].removeAttribute('src');
    });
  }

  function buttons() {
    const armed = S && performance.now() < S.armed;
    next.innerHTML = `${glyph('ok')} ${S && S.typing ? 'SHOW ALL' : 'CONTINUE'}`;
    skip.innerHTML = `${glyph('back')} ${armed ? 'PRESS AGAIN TO SKIP' : 'SKIP'}`;
    skip.classList.toggle('armed', !!armed);
  }

  function show(line) {
    S.line = line; S.at = performance.now(); S.focus = 0;
    const who = line.who || '';
    root.dataset.who = SUITS[who] ? who : '';
    name.textContent = who; name.classList.toggle('hid', !who);
    setFace(who, line.face);
    choices.innerHTML = '';
    S.typing = !reduced(); S.chars = 0;
    text.textContent = S.typing ? '' : line.text;
    root.classList.remove('pop'); if (!reduced()) { void root.offsetWidth; root.classList.add('pop'); }
    if (!S.typing) revealChoices();
    buttons();
  }

  function revealChoices() {
    S.typing = false; text.textContent = S.line.text;
    const list = S.line.choices || [];
    next.classList.toggle('hid', !!list.length);
    choices.innerHTML = '';
    list.forEach((c, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'dlg-choice' + (i === S.focus ? ' focus' : '');
      b.innerHTML = '<i></i><span></span>'; b.firstChild.textContent = i + 1; b.lastChild.textContent = c.text;
      b.onmouseenter = () => focusChoice(i);
      b.onclick = e => { e.stopPropagation(); choose(i); };
      choices.appendChild(b);
    });
    if (list.length) S.at = performance.now(); // a quick second press must not pick an answer that has only just appeared
    buttons();
  }

  function focusChoice(i) {
    const els = choices.children; if (!els.length) return;
    S.focus = (i + els.length) % els.length;
    [...els].forEach((el, k) => el.classList.toggle('focus', k === S.focus));
  }

  function choose(i) {
    const c = (S.line.choices || [])[i]; if (!c) return;
    sound('card');
    S.picked.push(c);
    if (c.flag) S.flags[c.flag] = true;
    if (c.reply) S.queue.unshift(...c.reply);
    advance();
  }

  function advance() {
    let line = S.queue.shift();
    while (line && !visible(line, S.flags)) line = S.queue.shift();
    if (line) show(line); else finish();
  }

  function confirm() {
    if (!S) return;
    if (S.typing) { revealChoices(); return; }
    if (S.line.choices) { choose(S.focus); return; }
    sound('move'); advance();
  }

  // skipping runs to the next question and stops there: an answer is never chosen for the player
  function doSkip() {
    if (!S) return;
    const now = performance.now();
    if (now >= S.armed) { S.armed = now + SKIP_CONFIRM_MS; buttons(); return; }
    S.armed = 0;
    let line = S.line;
    while (line && !line.choices) { line = S.queue.shift(); while (line && !visible(line, S.flags)) line = S.queue.shift(); }
    if (!line) { finish(); return; }
    if (line !== S.line) show(line);
    revealChoices();
  }

  function finish() {
    const done = S; S = null;
    root.classList.add('hid'); choices.innerHTML = ''; clearFace();
    done.resolve(done.picked);
  }

  root.addEventListener('click', e => {
    if (!S) return;
    if (e.target.closest('.dlg-skip')) { doSkip(); return; }
    if (!S.line.choices || S.typing) confirm();
  });

  return {
    get open() { return !!S; },
    get state() { return S && { who: S.line.who || '', face: shown && shown.face, text: S.line.text, typing: S.typing, choices: (S.line.choices || []).map(c => c.text), focus: S.focus, left: S.queue.length }; },
    // flags: choices write into this object, and `if` / `unless` read from it
    play(lines, flags = {}) {
      if (S) return Promise.reject(new Error('a conversation is already open'));
      return new Promise(resolve => {
        preload(lines);
        S = { queue: lines.slice(), flags, picked: [], resolve, armed: 0, line: null, typing: false, chars: 0, focus: 0, at: 0 };
        if (onOpen) onOpen();
        root.classList.remove('hid');
        advance();
      });
    },
    // closes without finishing: the caller must treat the conversation as not seen
    abort() { if (!S) return; const done = S; S = null; root.classList.add('hid'); choices.innerHTML = ''; clearFace(); done.resolve(null); },
    // called once a frame by the game loop with the pressed actions
    update(dt, input) {
      if (!S) return;
      if (S.typing) {
        S.chars += dt * 60;
        if (S.chars >= S.line.text.length) revealChoices(); else text.textContent = S.line.text.slice(0, S.chars | 0);
      }
      if (S.armed && performance.now() >= S.armed) { S.armed = 0; buttons(); }
      if (performance.now() - S.at < 120) return; // the press that opened this line does not also close it
      if (input.back) { doSkip(); return; }
      if (S.line.choices && !S.typing) {
        if (input.up) { focusChoice(S.focus - 1); sound('move'); }
        else if (input.down) { focusChoice(S.focus + 1); sound('move'); }
        if (input.number && input.number <= S.line.choices.length) { choose(input.number - 1); return; }
      }
      if (input.ok) confirm();
    },
    glyphsChanged() { if (S) buttons(); },
  };
}
