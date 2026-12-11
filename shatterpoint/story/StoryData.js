// Story scripts. Everything here is TEMPORARY placeholder text for testing the system, not the story.
//
// sequence: { id, chapter, locks?, steps: [...] }
// step types
//   dialogue    lines: [{ who, face?, text, if?, unless?, choices?: [{ text, flag?, reply?: [lines] }] }]
//   goto        dest: { spot } | { zone } | { cell: [x, y] }, radius?, press?: 'label' (wait for a button press)
//   battle      foes: [keys], lv, party?: [crew keys]
//   transition  title?, to?: { cell } (and `map` to change map)
//   reward      yen?, items?: { key: n }
// any step: map (the runner takes the player there), objective: { id, text }, if / unless (story flag)

import { FACES } from './Portraits.js';
import { INTRO, SCHOOL, INTRO_DAYS } from './StoryState.js';
import { ACE_INTRO } from './scripts/ace.js';
import { QUEEN_INTRO } from './scripts/queen.js';
import { JACK_INTRO } from './scripts/jack.js';
import { DEUCE_INTRO } from './scripts/deuce.js';
import { SCHOOL_S01 } from './scripts/school.js';

// PLACEHOLDERS that exercise the campaign structure. No story content lives here yet.
//   track: 'own'  -> a character's introduction, stored per character
//   {type: 'day', day}  moves the pre-school calendar
const ALL = Object.keys(INTRO);
const line = (who, text, extra) => ({ who, text, ...extra });
function intro(who) {
  const id = INTRO[who];
  return { id, chapter: 'intro', track: 'own', steps: [
    { id: id + '_01', type: 'dialogue', map: 'town', lines: [line(who, `Placeholder: ${who}'s introduction begins.`)] },
    { id: id + '_02', type: 'goto', map: 'town', objective: { id: 'o_' + id, text: 'PLACEHOLDER OBJECTIVE' }, dest: { cell: [5, 10] } },
    { id: id + '_03', type: 'day', day: 4 },
    { id: id + '_04', type: 'dialogue', map: 'town', lines: [line(who, 'Placeholder: a few days later.')] },
    { id: id + '_05', type: 'day', day: INTRO_DAYS },
    { id: id + '_06', type: 'dialogue', map: 'town', lines: [line(who, 'Placeholder: the introduction ends.')] },
  ] };
}
const school = { id: SCHOOL, chapter: 'school', track: 'shared', steps: [
  { id: 's01_01', type: 'dialogue', map: 'town', lines: [
    ...ALL.map(who => line(who, `Placeholder: only the ${who} player sees this line.`, { pov: who })),
    line('QUEEN', { ...Object.fromEntries(ALL.map(who => [who, `Placeholder: wording for the ${who} player.`])) }),
    line('JACK', 'Placeholder: every player sees this line.'),
  ] },
  { id: 's01_02', type: 'goto', map: 'town', objective: { id: 'o_s01', text: 'PLACEHOLDER OBJECTIVE' }, dest: { cell: [5, 10] } },
  { id: 's01_03', type: 'dialogue', map: 'town', lines: [line('DEUCE', 'Placeholder: the shared test scene ends.')] },
] };

export const SEQUENCES = {
  ...Object.fromEntries(ALL.map(who => [INTRO[who], intro(who)])),
  [INTRO.ACE]: ACE_INTRO,
  [INTRO.QUEEN]: QUEEN_INTRO,
  [INTRO.JACK]: JACK_INTRO,
  [INTRO.DEUCE]: DEUCE_INTRO,
  [SCHOOL]: SCHOOL_S01,
  // every expression in turn, then lines with no portrait (?storydemo=faces)
  faces: {
    id: 'faces', chapter: 'demo',
    steps: [{ id: 'all', type: 'dialogue', map: 'town', lines: [
      ...Object.entries(FACES).flatMap(([who, list]) => list.map(face => ({ who, face, text: `Expression: ${face}.` }))),
      { text: 'Narration has no name and no portrait.' },
      { who: 'SHOPKEEPER', text: 'Neither does anyone who is not one of the four.' },
    ] }],
  },
  demo: {
    id: 'demo', chapter: 'demo',
    steps: [
      { id: 'hello', type: 'dialogue', map: 'town', lines: [
        { who: 'ACE', text: 'Placeholder line one. This box can hold a whole conversation.' },
        { who: 'QUEEN', face: 'confident', text: 'Placeholder line two, from a different speaker.' },
        { who: 'ACE', face: 'serious', text: 'Pick an answer. The game remembers which one you chose.', choices: [
          { text: 'Placeholder answer: bold', flag: 'demoBold', reply: [{ who: 'JACK', face: 'smug', text: 'You chose the bold answer.' }] },
          { text: 'Placeholder answer: careful', flag: 'demoCareful', reply: [{ who: 'DEUCE', face: 'nervous', text: 'You chose the careful answer.' }] },
        ] },
        { who: 'ACE', face: 'happy', text: 'Now follow the objective on the left.' },
      ] },
      { id: 'find', type: 'goto', map: 'town', objective: { id: 'demo.find', text: 'FIND YOUR FRIENDS' }, dest: { cell: [5, 10] } },
      { id: 'found', type: 'dialogue', map: 'town', lines: [
        { who: 'QUEEN', face: 'happy', text: 'Placeholder: you reached the marker.' },
        { who: 'JACK', face: 'amused', if: 'demoBold', text: 'Placeholder: this line only shows after the bold answer.' },
        { who: 'DEUCE', face: 'happy', if: 'demoCareful', text: 'Placeholder: this line only shows after the careful answer.' },
      ] },
      { id: 'meet', type: 'goto', map: 'town', objective: { id: 'demo.meet', text: 'MEET THE CREW' }, dest: { cell: [2, 14] }, press: 'TALK TO THE CREW' },
      { id: 'crew', type: 'dialogue', map: 'town', lines: [
        { who: 'JACK', face: 'serious', text: 'Placeholder: that step waited for a button press.' },
        { who: 'ACE', face: 'shocked', text: 'Placeholder: next comes a scene transition.' },
      ] },
      { id: 'later', type: 'transition', map: 'town', title: 'PLACEHOLDER: LATER', to: { cell: [4, 4] } },
      { id: 'look', type: 'goto', map: 'town', objective: { id: 'demo.look', text: 'INVESTIGATE THE ACADEMY' }, dest: { cell: [11, 9] } },
      { id: 'fight', type: 'battle', map: 'town', objective: { id: 'demo.fight', text: 'DEFEAT THE SHADOW' }, foes: ['monitor'], lv: 1 },
      { id: 'after', type: 'dialogue', map: 'town', lines: [
        { who: 'DEUCE', face: 'determined', text: 'Placeholder: the story fight is over and the sequence continues.' },
      ] },
      { id: 'prize', type: 'reward', map: 'town', yen: 500 },
      { id: 'end', type: 'dialogue', map: 'town', lines: [
        { who: 'ACE', text: 'Placeholder demo complete. Free roam is back to normal.' },
      ] },
    ],
  },
};
