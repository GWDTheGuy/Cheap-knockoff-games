// ⛔ SPOILERS ⛔ The first day of school, shared by all four. Do not read this file if you want to play the game.
// Everyone plays this same chapter. Lines with `pov` are seen by one player only, and `text: { ACE: '...', other: '...' }`
// gives each player their own words. A hero who is not played by a person stands in as a townsperson.

const KAI = (face, text, extra) => ({ who: 'ACE', face, text, ...extra });
const MIKA = (face, text, extra) => ({ who: 'QUEEN', face, text, ...extra });
const JUN = (face, text, extra) => ({ who: 'JACK', face, text, ...extra });
const DEE = (face, text, extra) => ({ who: 'DEUCE', face, text, ...extra });
const VANE = (text, extra) => ({ who: 'Director Vane', text, ...extra });
const SHADE = (text, extra) => ({ who: 'Deputy Shade', text, ...extra });
const N = (text, extra) => ({ text, ...extra });
const mine = (pov, text, extra) => N(text, { pov, ...extra });
const pick = (who, face, text, choices) => ({ who, face, text, choices, pov: who });

const cast = {
  kai: { name: 'Kai', h: 1.76, hero: 'ACE' },
  mika: { name: 'Mika', h: 1.62, hero: 'QUEEN' },
  jun: { name: 'Jun', h: 1.74, hero: 'JACK' },
  dee: { name: 'Dee', h: 1.7, hero: 'DEUCE' },
  vane: { name: 'Director Vane', h: 1.84, model: 'civ', tint: 0x5a1a22 },
  shade: { name: 'Deputy Shade', h: 1.76, model: 'civ', tint: 0x2a2a34 },
  clerk: { name: 'Clerk', h: 1.64, model: 'woman', tint: 0x6a7a8a },
};
const at = (map, npc, x, y, extra) => ({ map, npc, id: (extra && extra.id) || npc, at: [x, y], ...extra });
const look = (map, id, x, y, label, talk, extra) => ({ map, id, at: [x, y], label, talk, ...extra });

const SEQ = [];
const step = (type, data) => SEQ.push({ id: 's01_' + (101 + SEQ.length), type, ...data });
const say = (map, lines, scene) => step('dialogue', { map, lines, ...(scene && { scene }) });
const go = (map, cell, text, press, scene) => step('goto', { map, objective: { id: 'o_s01_' + (101 + SEQ.length), text }, dest: { cell }, ...(press && { press }), ...(scene && { scene }) });
const cut = (map, cell, title, scene) => step('transition', { map, to: { cell }, ...(title && { title }), ...(scene && { scene }) });

// ------------------------------------------------------------------ station
const gate = look('st_s1', 's1_gate', 14, 3.4, 'READ THE GATE PLAQUE', [
  N('HOSHIMI ACADEMY. Below the name, a line in gold: "Every student, a place."'),
  N('Underneath, much smaller, someone has scratched a tally of four strokes and a fifth across them.'),
]);
const board = look('st_s1', 's1_board', 5.4, 1.4, 'READ THE DEPARTURES BOARD', [
  N('Every train is on time. Every train has been on time for eleven years, according to the small brass plate.'),
]);
const vendor = look('st_s1', 's1_vend', 1.4, 4.6, 'CHECK THE VENDING MACHINE', [
  N('Hot canned coffee, cold canned coffee, and one button with the label rubbed off. It dispenses nothing and is still lit.'),
]);
const station = [at('st_s1', 'kai', 3, 3.4), at('st_s1', 'dee', 5.6, 3.8), at('st_s1', 'mika', 11.6, 2.4), at('st_s1', 'jun', 12.8, 2.8), gate, board, vendor];

// ------------------------------------------------------------------ hall
const ranks = look('st_s2', 's2_ranks', 6, 1.5, 'LOOK AT THE RANK BOARD', [
  N('A tall board of brass slots, one for every student. Each holds a number. Under 1: SHIINA K. Under 2: a blank.'),
  N('There is one more slot, low down at the end, with no number and a small padlock on it.'),
]);
const hallClerk = at('st_s2', 'clerk', 11, 5.6, { talk: [{ who: 'Clerk', text: 'Please take any seat. Rank does not decide the seat. Rank decides the order of the reading.' }], again: [{ who: 'Clerk', text: 'Any seat. The reading begins at nine.' }] });
const hall = [at('st_s2', 'vane', 6.6, 2.4), at('st_s2', 'shade', 8.6, 2.4), at('st_s2', 'kai', 3, 5), at('st_s2', 'mika', 4.6, 4.2), at('st_s2', 'jun', 6, 4.2), at('st_s2', 'dee', 8, 4.8), ranks, hallClerk];

// ------------------------------------------------------------------ archive
const dust = look('st_s3', 's3_dust', 2.4, 1.6, 'LOOK AT THE DUST', [
  N('A thick, even blanket. Along one aisle it is thin, in a path the width of a trolley, and the trolley is gone.'),
]);
const files = look('st_s3', 's3_files', 11.2, 2.4, 'READ A FILE SPINE', [
  N('Grey boxes, a decade of dates, each marked in the same neat hand. One shelf, labelled with a year ten years gone, is completely empty.'),
]);
const crateTable = look('st_s3', 's3_crate', 6.4, 5.4, 'THE CRATE BY THE SHELVES', [N('A tea crate used as a table. It has been left exactly in the middle, as if someone expected visitors.')]);
const archive = [at('st_s3', 'kai', 3, 7.4), at('st_s3', 'mika', 5, 7.4), at('st_s3', 'jun', 7.4, 7.4), at('st_s3', 'dee', 4.4, 5.6), dust, files, crateTable];

// ================================================================== the morning
say('st_s1', [
  mine('ACE', 'Hoshimi Station. 7:40. Kai Arata has one bag, one letter and no real reason to be on this platform, except that someone arranged for him to be.'),
  mine('QUEEN', 'Hoshimi Station. 7:40. Mika has changed outfits three times on the train and is wearing the first one again.'),
  mine('JACK', 'Hoshimi Station. 7:40. Jun has come forty minutes early, because arriving on time would be remarked upon, and arriving late would be filed.'),
  mine('DEUCE', 'Hoshimi Station. 7:40. Dee has run the last two stops alongside the train. The conductor waved. It was a small victory.'),
  N('Dawn light. A thin cold wind off the tracks. Four people on a platform for a school that has already begun counting them.'),
], station);
go('st_s1', [4, 3.6], 'WALK DOWN THE PLATFORM', null, station);
say('st_s1', [
  N('A gust takes the white envelope from the boy\'s hand. It skates across the concrete and lands at the feet of a taller boy, who snatches it up with a grin.'),
  DEE('happy', 'Got it! Hey! You dropped—'),
  KAI('shocked', 'Give that back!'),
  N('Dee has already turned to hand it over. Kai has already decided what he is seeing. The platform is long and Kai\'s legs are longer.'),
  DEE('nervous', 'Wait! No, hang on, I\'m not—'),
  N('A hand closes on his collar. The envelope flaps between them.'),
  KAI('annoyed', 'You ran.'),
  DEE('confused', 'I was giving it back! You were shouting. I\'m a runner. It\'s what I do when people shout.'),
  pick('ACE', 'neutral', 'He is holding a stranger by the collar in front of a very interested conductor.', [
    { text: 'Let go. Take the letter. Say nothing.', flag: 'f_s1_kai_cold', reply: [N('Kai releases him as if the boy had burned him. The envelope is back in his pocket and his face has shut like a door.'), DEE('nervous', '...You\'re welcome?')] },
    { text: '"Sorry. I thought you were a thief."', flag: 'f_s1_kai_sorry', reply: [KAI('serious', 'Sorry. You ran. I... react to things that run.'), DEE('happy', 'Honestly? Fair. I am a bit of a bolt.')] },
  ]),
  mine('DEUCE', 'Dee is surprised to find his heart pounding for another reason too. He has the oddest feeling he has met this boy and that it ended badly. It isn\'t possible, so he waves it away and offers a hand.'),
  DEE('happy', 'Dee Ivers. Sprinter. Probably not a thief.'),
  KAI('neutral', '...Kai.'),
  mine('ACE', 'The grin is strange. Familiar, almost. He does not take the hand. He does not leave either.'),
], station);
go('st_s1', [11.4, 3.2], 'FOLLOW THE CROWD TO THE GATE', null, station);
say('st_s1', [
  N('The gate is a hundred metres of gravel between cherry trees that look planted for a photograph. A girl is already taking it.'),
  MIKA('happy', 'Perfect light. Hold still, please, you\'re in a very good place—'),
  N('The shutter clicks. A boy in a perfectly pressed uniform turns, in the lower corner of the frame, and looks directly into the lens.'),
  JUN('serious', 'Excuse me. You have just photographed my face.'),
  MIKA('confident', 'Not on purpose. You\'re part of the scenery.'),
  JUN('smug', 'I am a person who was walking. The scenery was behind me.'),
  mine('QUEEN', 'People who talk back to her usually do so with their faces. This one does it with grammar, and Mika finds that she is, for once, listening to the words.'),
  mine('JACK', 'It is rude of her, and politely so. It is also the first time anyone has looked at him at a distance and not seen a surname.'),
  pick('QUEEN', 'neutral', 'He is waiting for a reply. His eyebrow suggests the correct reply is already known.', [
    { text: 'Smile and delete it, in front of him.', flag: 'f_s1_mika_del', reply: [MIKA('happy', 'There. Gone. Better?'), JUN('amused', 'Immaculate. I withdraw the complaint and remain suspicious.')] },
    { text: 'Keep it and say so.', flag: 'f_s1_mika_keep', reply: [MIKA('confident', 'It\'s a good photo. I\'m keeping it.'), JUN('angry', 'It is a good photo. That is the offence.')] },
  ]),
  JUN('neutral', 'Jun Okabe.'),
  MIKA('neutral', 'Mika Sorel.'),
  N('Neither of them adds the thing they are famous for. It is the shortest introduction either of them has ever given.'),
], station);

// ================================================================== the reading
cut('st_s2', [6, 5], 'THE ENTRANCE CEREMONY', hall);
say('st_s2', [
  N('Rows of chairs. A stage with a gold curtain. A ceiling painted with a sky nobody has ever seen.'),
  VANE('Good morning, Hoshimi. I am Director Vane. In this school, no one is anonymous. You will find, I hope, that it is a comfort.'),
  N('He says it warmly. He says everything warmly. Next to him Deputy Shade holds a list and does not blink.'),
  VANE('We do things in order. Rank is order. Rank is not a judgement; it is a measurement. As of this morning, everything about you is already measured.'),
  VANE('Rank three: Okabe, Jun.'),
  JUN('serious', '(Three. Naturally.)'),
  VANE('Rank seven: Sorel, Mika.'),
  MIKA('worried', '(Seven. Of how many?)'),
  VANE('Rank one hundred and ninety-eight: Ivers, Dee.'),
  DEE('nervous', 'Is that... bad? That sounds bad.'),
  VANE('And one name without a rank, because the committee could not agree where to put him. Arata, Kai.'),
  N('Heads turn. Kai does not.'),
  KAI('serious', '...Unranked.'),
  VANE('A place waiting to be assigned. Do not look so troubled, Mr. Arata. It is the only honest number on the board.'),
  N('It is said with such perfect kindness that three of the four of them feel, simultaneously, a creeping sense of being appraised by a very patient shopkeeper.'),
  SHADE('The four of you will remain after. Your first assignment is the old archive.'),
], hall);
go('st_s2', [6, 3.4], 'REPORT TO DEPUTY SHADE', 'ANSWER THE SUMMONS', hall);
say('st_s2', [
  SHADE('A fire inspection has condemned the sub-level records. Someone must clear them before the term audit. You have been selected, together.'),
  JUN('smug', 'Selected. By rank? Because I am third and she is seventh and this is, I suspect, not a ranking exercise.'),
  SHADE('It is a group exercise.'),
  MIKA('confident', 'Four people, one dusty basement. That sounds like a very bad photograph.'),
  DEE('happy', 'I like basements! Can we get a snack first?'),
  KAI('annoyed', '...'),
  SHADE('The archive is at the end of the east corridor. You will be locked in until the shelves are done.'),
  DEE('nervous', 'Locked? As in... the door closes?'),
  SHADE('As in the door is a door.'),
  N('Dee\'s smile does not move, but he has stopped breathing quite as much.'),
], hall);

// ================================================================== the archive
cut('st_s3', [2, 7.4], 'THE OLD ARCHIVE', archive);
say('st_s3', [
  N('A long room under the school. Shelves to the ceiling. A single strip-light that flickers a little before it makes up its mind. Behind them, the door swings heavily and the lock thuds home.'),
  DEE('nervous', '...Right. It\'s fine. It\'s a closet with books.'),
  KAI('serious', 'The lock is on the outside.'),
  JUN('serious', 'The school locked four students in a basement on the first day. This will be a very short parent letter.'),
  MIKA('confident', 'Can we please not be tragic at each other. There is a job. Jun, you take the left side, I will sort the right.'),
  JUN('angry', 'You will sort the right? You have not read a single label.'),
  MIKA('angry', 'I can read a room faster than you can read a label.'),
  DEE('happy', 'Guys! Guys. We\'re all stuck. We might as well be a team. Teams are good!'),
  KAI('annoyed', 'I am not on a team.'),
  pick('ACE', 'neutral', 'The argument bounces off the shelves. Everyone is looking at Kai.', [
    { text: '"Fine. We split it up. Quickly."', flag: 'f_s1_split', reply: [KAI('neutral', 'Four zones. Twenty minutes each. Nobody touches anyone else\'s shelves.'), JUN('amused', 'Finally, someone with a system.')] },
    { text: '"I do this alone. Stay out of my aisle."', flag: 'f_s1_alone', reply: [KAI('serious', 'I work alone. It is faster.'), MIKA('confident', 'Then please do. And we will all enjoy not helping.')] },
  ]),
  N('They sort, each in their own silence, for a very long hour. Boxes slide. Dust lifts. The strip-light settles into a steady hum that is almost companionable.'),
], archive);
go('st_s3', [6.2, 5.4], 'MEET AT THE CRATE', 'GATHER AT THE CRATE', archive);
say('st_s3', [
  DEE('happy', 'Break time! I brought cards.'),
  JUN('neutral', 'You brought cards to a fire-inspection assignment.'),
  DEE('happy', 'I bring cards everywhere. Cards are a conversation you don\'t have to start.'),
  N('He sits cross-legged on the floor, rubber band off, and flips the deck out in a neat fan. His hands know it without his looking.'),
  DEE('neutral', 'Pick a suit. I\'ll deal four hands. Short game. First to lose buys snacks.'),
  mine('DEUCE', 'He counts, as he always does: fifty-two. His hands pause on the back of the pack as if they were reaching for something. He deals on.'),
  MIKA('neutral', 'I\'ll play. I\'m very good at pretending to be bad.'),
  JUN('smug', 'I play the long game. Never the short one.'),
  KAI('annoyed', 'This is a waste of time.'),
  DEE('happy', 'Come on. One hand. If you hate it, I\'ll never ask again.'),
  N('Kai looks at the fan of cards. His hand goes out, without hurry, and without looking, takes one card from the spread: the Jack of Spades.'),
  N('He slides it across the crate, face-up, and sets it down in front of Jun.'),
  KAI('neutral', '...'),
  N('Nobody says anything. The strip-light hums. It is the quietest the room has been all day.'),
  mine('ACE', 'He does not know why he did that. His hand did it. It felt like returning something.'),
  mine('QUEEN', 'Her stomach drops as though she has stepped off a kerb that is not there. Four strangers, and a card, and she has the strangest feeling that a number, somewhere, has just been said aloud.'),
  mine('JACK', 'The card is still warm from Kai\'s hand. The picture on it looks like his father at a dinner table, and then it is just a card.'),
  mine('DEUCE', 'He has dealt that deck for six years. He counts fifty-two. He looks at the Jack on the crate and, for a moment, hears a small voice say: "That\'s the right one."'),
  JUN('shocked', 'Why did you give me that?'),
  KAI('shocked', 'I don\'t know.'),
  MIKA('worried', 'Nobody move.'),
  N('Under their feet, in the floor, there is a sound like a very large door unlocking.'),
  DEE('nervous', 'That is not the floor settling.'),
  N('The boards bow. A line of light cracks across the crate, across the cards, across four faces turned up in the same startled colour. The room tips.'),
  KAI('shocked', 'GRAB ON TO SOMETHING!'),
  N('There is nothing to grab. The floor opens like a held breath finally let go, and the light that comes up out of the dark is the wrong colour, and very warm.'),
], archive);
cut('town', [5, 10], 'TO BE CONTINUED', []);

export const SCHOOL_S01 = { id: 's01', chapter: 'school', track: 'shared', cast, steps: SEQ };
