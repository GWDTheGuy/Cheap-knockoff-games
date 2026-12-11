// ⛔ SPOILERS ⛔ DEUCE's introduction. Do not read this file if you want to play the game.

const D = (face, text, extra) => ({ who: 'DEUCE', face, text, ...extra });
const G = (text, extra) => ({ who: 'Grandpa Gen', text, ...extra });
const FU = (text, extra) => ({ who: 'Grandma Fumi', text, ...extra });
const C = (text, extra) => ({ who: 'Coach Obata', text, ...extra });
const V = (text, extra) => ({ who: '???', text, ...extra });
const N = (text, extra) => ({ text, ...extra });
const pick = (face, text, choices) => D(face, text, { choices });

const cast = {
  gen: { name: 'Grandpa Gen', h: 1.66, model: 'civ', tint: 0x4a6a8a },
  fumi: { name: 'Grandma Fumi', h: 1.5, model: 'woman', tint: 0xb89aa0 },
  obata: { name: 'Coach Obata', h: 1.74, model: 'woman', tint: 0xd8d0c0 },
  kid: { name: 'Girl', h: 1.2, model: 'child', tint: 0x9a6aa0 },
};
const at = (map, npc, x, y, extra) => ({ map, npc, id: (extra && extra.id) || npc, at: [x, y], ...extra });
const look = (map, id, x, y, label, talk, extra) => ({ map, id, at: [x, y], label, talk, ...extra });

const SEQ = [];
const step = (type, data) => SEQ.push({ id: 'i_deuce_' + (101 + SEQ.length), type, ...data });
const say = (map, lines, scene) => step('dialogue', { map, lines, ...(scene && { scene }) });
const go = (map, cell, text, press, scene) => step('goto', { map, objective: { id: 'o_i_deuce_' + (101 + SEQ.length), text }, dest: { cell }, ...(press && { press }), ...(scene && { scene }) });
const cut = (map, cell, title, scene) => step('transition', { map, to: { cell }, ...(title && { title }), ...(scene && { scene }) });

// ---------------------------------------------------------------- the house
const cards = look('st_d1', 'd1_cards', 3.4, 1.5, 'THE DECK ON THE DESK', [
  N('A worn deck of cards held together by a rubber band that has gone yellow. He deals himself a hand without looking, the way other people crack their knuckles.'),
  N('Fifty-three cards. No, fifty-two. There should be a fifty-third.'),
  D('confused', 'Where did the joker go? I never lost a joker.'),
  N('He counts again. Fifty-two. His chest tightens in the exact shape of a missing thing, and he cannot say what it was.'),
]);
const brace = look('st_d1', 'd1_brace', 1.5, 2.7, 'THE KNEE BRACE', [
  N('Under the loose floorboard, where Grandma never sweeps: a neoprene brace, a bag of ice, a folded note from the sports doctor.'),
  N('"Rest. Six weeks. Do not run on hard surface until review." The review date is long past.'),
  D('nervous', 'If I say it, they cancel the scholarship. If I don\'t say it, I run on it. It\'s only a click, anyway.'),
  N('He puts the brace back and presses the board flat with his heel, as if it could hear.'),
]);
const radio = look('st_d1', 'd1_radio', 9.4, 1.5, 'THE RADIO', [
  N('A transistor radio, always on, volume just above a murmur. Grandma says it is for the weather report.'),
  N('He once turned it off to see what would happen. In forty seconds he was on the porch with his heart going and the door wide open.'),
  D('nervous', 'I just like to know what the sea is doing.'),
]);
const photo = look('st_d1', 'd1_family', 10, 2.6, 'THE FAMILY PHOTOGRAPH', [
  N('A boat in a harbour, a man in a yellow jacket, a woman holding a very small boy up to the camera. The date on the frame is nine years ago.'),
  N('He knows what the weather did to the boat. He never looks at this picture directly. He looks at the frame, which is safer.'),
  D('sad', 'Hi, Mum. Hi, Dad. I got into the school.'),
]);
const fumiHome = at('st_d1', 'fumi', 7.6, 2.4, {
  talk: [
    FU('Eat, Dee. You are all elbows and ambition.'),
    D('happy', 'I had two rice balls.'),
    FU('I counted three. Your grandfather had the other one. Do not tell him I told.'),
  ],
  again: [FU('Elbows. Eat.')],
});
const cardGame = look('st_d1', 'd1_game', 8, 1.5, 'PLAY GRANDPA A HAND', [
  N('A cracked cribbage board and the cards, in a tin on the table. Grandpa Gen insists on one hand of whatever he picks, every night.'),
  G('Sit. One hand. Loser dries the dishes.'),
  pick('neutral', 'He deals. Dee looks at the cards for a long time.', [
    { text: 'Play fast and aggressive', flag: 'f_d_fast', reply: [G('You run at the table like it owes you money.'), D('happy', 'It does.'), G('Hah. Take the point.')] },
    { text: 'Play slow and patient', flag: 'f_d_slow', reply: [G('Who taught you to wait?'), D('neutral', 'You did. You just never watch.'), G('...Hm.')] },
  ]),
  N('He wins by a single point and does not say so. Grandpa dries the dishes anyway, which has never happened before.'),
]);
const shed = look('st_d1', 'd1_chart', 7.4, 7.2, 'THE TIDE CHART', [
  N('Gen Ivers kept this chart for forty-one years as a ferryman. Every day the same careful hand: height, wind, remarks.'),
  N('Eleven days ago the entries stop. There is a pencil note in the margin, small and shaky: "ask Fumi to ring about the results."'),
  D('confused', 'What results?'),
]);
const envelope = look('st_d1', 'd1_clinic', 10, 8.2, 'AN ENVELOPE UNDER THE TACKLE BOX', [
  N('A thick envelope, very clean among the oily tools. A clinic crest in the corner. It has been opened and resealed with tape.'),
  N('He lifts the flap with a fingernail, then stops. Reading his grandfather\'s letters is not a thing he does.'),
  D('nervous', 'He\'d tell me. He would. If it were anything.'),
  N('He lays it down exactly as he found it. Everything about the house is slightly too careful today.'),
]);
const gen = at('st_d1', 'gen', 8.4, 7.6, {
  talk: [
    G('There\'s the champion. Hold the line, I need three hands for this.'),
    D('happy', 'You only have two. And a boat.'),
    G('The boat holds the third.'),
  ],
  again: [G('Hold the line, boy.')],
});
const fumiKitchen = at('st_d1', 'fumi', 4.6, 7.6, { id: 'fumi_k' });

// ---------------------------------------------------------------- the beach and the school
const coach = at('st_d3', 'obata', 4.4, 3.4, {
  talk: [
    C('Ivers. Stop looking at the track like it insulted you.'),
    D('nervous', 'I\'m looking at the hurdles.'),
    C('You are looking at my clipboard. Nothing on it will surprise you.'),
  ],
  again: [C('Water. Drink it.')],
});
const hurdles = look('st_d3', 'd3_hurdles', 7, 2.2, 'THE OLD HURDLES', [
  N('Painted white. Chipped red where the tape has come off. He has jumped these a thousand times, and the landing is the only thing he never thinks about.'),
  D('determined', 'They look a lot lower from here than they do when I\'m running.'),
]);
const trophy = look('st_d3', 'd3_board', 2.6, 1.4, 'THE RECORD BOARD', [
  N('Hand-painted names, in chronological order. Somewhere near the bottom: IVERS, D. His own, from last spring.'),
  N('Further up, a top time from ten years ago with the name scraped off, the board bare and pale where it was. Nobody in the club remembers who ran it.'),
  D('confused', 'It\'s a really good time. ...Why do I feel like I know who ran it?'),
]);
const buoy = look('st_d2', 'd2_buoy', 14, 5.2, 'THE FAR BUOY', [
  N('A rust-red buoy, half-buried at the end of the beach, where the tide has taken the sand away. He is expected to touch it and turn.'),
  D('happy', 'Hello, buoy. Ready for your daily humiliation?'),
]);
const shell = look('st_d2', 'd2_shell', 9, 4.6, 'A GLASS-GREEN SEA BEAN', [
  N('Between the stones, a small, smooth bead of sea glass: green, with a tiny chip taken out of one side.'),
  N('He rolls it between his fingers and, for no reason at all, pockets it. It is warm, as if someone had just put it down.'),
  D('confused', 'Why do I want to give this to somebody?'),
]);
const fisherman = look('st_d2', 'd2_nets', 4.4, 1.8, 'THE DRYING NETS', [
  N('Nets hang along the sea wall like laundry. The old fishermen have already gone out. The gulls are working through the rest.'),
  D('neutral', 'Grandpa had the strongest hands. I used to think he was a giant.'),
]);

// ---------------------------------------------------------------- the pier
const pier = look('st_d3', 'd3_timetable', 14.6, 1.6, 'THE FERRY TIMETABLE', [
  N('Two departures a day. The first has been pencilled out, and a smaller note added: "Back in 9, probably."'),
  D('happy', 'That\'s the harbour way of saying "when it\'s done".'),
]);

// ================= DAY 1 — the house
const home = [fumiHome, cards, brace, radio, photo, cardGame];
say('st_d1', [
  N('A small town on the southern coast. The harbour is a quarter of a kilometre from the front step and, on a quiet day, the sound of it comes all the way up the stairs.'),
  FU('Dee! Down you come. Your rice is getting cold.'),
  D('happy', 'Grandma, it\'s six in the morning.'),
  FU('And at six in the morning one does not lie in bed.'),
  N('Dee Ivers is sixteen, built like a sprinter, and cannot sit still in a room with the door shut. He pushes the sliding door open with his foot, just to hear the sea.'),
  D('happy', 'Morning, ocean. Morning, Gen.'),
  FU('Your grandfather is in the shed already. Fussing. Don\'t distract him.'),
  pick('neutral', 'Grandma slides a second bowl across.', [
    { text: '"Thanks, Grandma. You\'re the best."', flag: 'f_d_thanks', reply: [FU('I am merely the cook.'), D('happy', 'You\'re the only reason I\'m alive.'), FU('You\'ve been saying that since you were seven.')] },
    { text: '"Is Grandpa okay? He seems quiet."', flag: 'f_d_ask', reply: [FU('He is thinking about the ferry timetable. He is always thinking about the ferry timetable.'), N('She says it very fast. She does not look up from the rice.')] },
  ]),
  FU('After breakfast, would you pack the lunchboxes with me? Practice, before the real thing.'),
], home);
go('st_d1', [3.6, 7.4], 'HELP GRANDMA IN THE KITCHEN', 'GO TO THE KITCHEN', [fumiKitchen]);
say('st_d1', [
  N('Rice, nori, pickled plum, a small tin of salt. Fumi packs a lunchbox the way other people defuse bombs.'),
  FU('Two boxes. One for the ferry, one for the night train. Practice tonight. The real packing is in a week.'),
  FU('First: what goes in the corner?'),
  pick('neutral', 'The little space in the corner of a lunchbox is a matter of principle.', [
    { text: 'A pickled plum', flag: 'f_d_plum', reply: [FU('Sour. Practical. It wakes you up.'), D('happy', 'And it\'s the colour of the sunrise.'), FU('You think of that after your grandfather says it.')] },
    { text: 'A sweet egg roll', flag: 'f_d_egg', reply: [FU('Of course.'), D('happy', 'Something to look forward to is a medical need.'), FU('Then you\'ll have two.')] },
    { text: 'Whatever she wants', flag: 'f_d_any', reply: [FU('That is not an answer.'), D('nervous', 'I don\'t want to get it wrong.'), FU('There is no wrong. It\'s rice.')] },
  ]),
  N('She fills the second box exactly the same, without being asked, and sets it to one side.'),
  D('confused', 'Why two?'),
  FU('You will be hungry. That is all.'),
  N('Her hands are trembling very slightly as she closes the lid. Dee has never seen that before and decides he did not see it now.'),
], [fumiKitchen]);

// ================= DAY 3 — the beach, the track
step('day', { day: 3 });
const shore = [fisherman, shell, buoy];
cut('st_d2', [3, 1.6], 'WEDNESDAY — SHORE ROAD', shore);
say('st_d2', [
  C('...and it\'s a straight run from the steps to the buoy and back. I will time you. I will not be generous.'),
  N('Coach Obata\'s voice comes from the little phone strapped to his arm. She is at the school; he is at the beach. The scholarship board wants "remote conditioning logs".'),
  D('happy', 'Straight run. Got it.'),
  C('And Ivers. If the knee hurts, you stop.'),
  D('nervous', 'It doesn\'t hurt.'),
  C('That was not the question I asked.'),
], shore);
go('st_d2', [14, 5.2], 'RUN TO THE FAR BUOY', 'TOUCH THE BUOY', shore);
say('st_d2', [
  N('The sand is hard-packed at the waterline. The air tastes of salt and diesel. His lungs open up like windows.'),
  D('happy', 'Eleven point four. Beat that, old man.'),
  N('He catches himself grinning. It lasts. For forty seconds, nothing is missing at all.'),
  pick('happy', 'The way back is the same distance as the way out. It is never the same distance.', [
    { text: 'Sprint it all out', flag: 'f_d_sprint', reply: [N('He tears down the beach. Halfway, something in his right knee clicks like a bolt turning. He does not slow down.'), D('nervous', '(That was just the sand.)')] },
    { text: 'Hold something back', flag: 'f_d_pace', reply: [N('He eases off a touch, and loses nothing.'), D('neutral', 'Fast and sensible. Don\'t tell Coach it was sensible.')] },
  ]),
], shore);
go('st_d2', [3, 1.6], 'RUN BACK TO THE STEPS', 'FINISH THE RUN', [fisherman, shell]);
say('st_d2', [
  N('The steps. A trickle of sweat on his neck. He does the stretches Coach taught him and ignores the one she said to do twice.'),
  C('Thirty-one seconds off your best, Ivers. It\'s a hard surface. Want to explain that?'),
  D('nervous', 'Sand drag.'),
  C('Sand does not click.'),
  D('neutral', '...You can hear that?'),
  C('The phone is not a toy, Ivers. I can hear everything. Come to the school after lunch.'),
], [fisherman, shell]);
const field = [coach, hurdles, trophy];
cut('st_d3', [4, 4], 'AFTERNOON — THE SCHOOL GROUNDS', field);
go('st_d3', [4.4, 3.8], 'REPORT TO COACH OBATA', 'TALK TO THE COACH', field);
say('st_d3', [
  C('Sit.'),
  D('nervous', 'I\'m fine standing.'),
  C('Sit, Ivers.'),
  N('She kneels, takes his right leg in both hands, and presses with two thumbs. He does not flinch. That is the problem.'),
  C('Swelling under the cap. Old. Not from this morning.'),
  pick('nervous', 'She is looking at him, not at the knee.', [
    { text: '"It\'s nothing. Just a click."', flag: 'f_d_deny', reply: [C('I\'ve coached forty years of liars. You are the first one who looks sorry about it.'), D('nervous', 'Please don\'t report it. If I\'m off the team—'), C('If you\'re off the team, you\'re off a fast road with a bad leg. That\'s all I\'m saying.')] },
    { text: '"I\'ve been hiding it. I\'m sorry."', flag: 'f_d_admit', reply: [C('...Thank you.'), D('sad', 'You\'re not mad?'), C('I\'m furious. Mostly at the people who left you alone with it.')] },
  ]),
  C('You have a bag of ice in your sports bag. I put it there. Use it.'),
  C('And Ivers. At Hoshimi there is a physio. Go on day one. Not week two. Day one.'),
  D('determined', 'Day one. Promise.'),
  C('A promise is a thing you keep, not a thing you say.'),
  N('He has no idea why that sentence goes through him the way it does, like a pin through paper.'),
], field);

// ================= DAY 5 — the event
step('day', { day: 5 });
const eve = [at('st_d1', 'gen', 8.6, 7.7, { id: 'gen_shed' }), fumiHome];
cut('st_d1', [9, 6.6], 'FRIDAY — THE LAST DAY AT HOME', eve);
go('st_d1', [8.8, 7.4], 'GO TO THE BOAT SHED', 'SEE GRANDPA', eve);
say('st_d1', [
  N('The shed smells of tar and rope. Gen is on one knee beside the little skiff, one hand on the gunwale, the other holding a paintbrush up against the light.'),
  G('Dee. Look. Underline of the hull. See? Better than new.'),
  D('happy', 'It\'s a perfect job, Grandpa.'),
  G('It has to be. I won\'t be around to fix—'),
  N('The paintbrush falls out of his hand. It rolls in a lazy circle on the planks. It is the quietest sound in the world.'),
  D('nervous', 'Grandpa?'),
  N('Gen puts one hand flat to his chest, and the colour leaves his face like a tide going out. He folds slowly sideways onto the sawdust.'),
  D('nervous', 'GRANDPA!'),
  N('The radio is playing in the house. There is no one else for four hundred metres.'),
  N('Dee has never been so fast in his life. He is already through the door.'),
], eve);
cut('st_d2', [17, 1.6], null, [at('st_d2', 'obata', 13, 2.2, { id: 'coach_road', talk: [C('Ivers! Where—'), D('nervous', 'Grandpa. Boat shed. Ring the ambulance.'), C('Go. Go!')], again: [C('I\'m ringing!')] })]);
go('st_d2', [3, 1.6], 'RUN FOR THE CLINIC', 'KEEP RUNNING', [at('st_d2', 'obata', 13, 2.2, { id: 'coach_road' })]);
say('st_d2', [
  N('The shore road, the harbour wall, the long white curve of the beach. Everything stretches out like a held breath.'),
  D('nervous', 'Please. Please. Please.'),
  N('Something goes in his right knee. It is not a click. It is a door slamming. The sand comes up to meet him and the sky wheels over once.'),
  D('sad', 'No. No, no, no. Not now. Get up.'),
  N('He is on his hands and one knee in the sand, forty metres from the clinic door, and he cannot stand. The sea goes on being the sea.'),
  V('You said you\'d come back.'),
  N('A very small voice, close by, not afraid, not accusing. Almost relieved.'),
  D('confused', 'Who—'),
  N('There is nobody on the beach. A single sea-glass bead glints in the sand where his fist is, warm to the touch.'),
  V('You said. You promised.'),
  D('determined', 'I\'ll come back. I\'ll come back, I swear it. Just let me get up.'),
  N('He does not know why he says it. His whole body does.'),
  N('He drags himself up on one leg, and the clinic doors open, and two nurses are already running past him toward the shore road with a stretcher.'),
], [at('st_d2', 'obata', 13, 2.2, { id: 'coach_road' })]);
cut('st_d1', [3, 5.2], 'THAT EVENING', [fumiHome]);
say('st_d1', [
  N('The house is far too quiet. Fumi has not turned the radio on. Dee has put it on himself, and then off, and then on again.'),
  FU('He is stable. The doctors say he is stubborn. That was already established.'),
  D('sad', 'I should have asked about the letter. The clinic. I saw it. I was afraid to ask.'),
  FU('Yes. So was I.'),
  N('She is not crying. She sits very straight, looking at her folded hands, like someone arranging something very heavy.'),
  FU('A heart. A small repair. It is not nothing, but it is something a man can live with. He asked me not to tell you until after.'),
  D('nervous', 'After what?'),
  FU('After you had gone. He wanted you to go as if nothing were wrong.'),
  pick('sad', 'Everything in Dee wants to run. The ferry. The clinic. Anywhere.', [
    { text: '"I\'m not going. Not now."', flag: 'f_d_stay', reply: [FU('You will.'), D('nervous', 'Grandma—'), FU('He would never forgive me. Or you. Go to the school. Run for him. He will watch.')] },
    { text: '"Then tell me everything. All of it."', flag: 'f_d_tell', reply: [FU('Then sit. This will take the whole pot of tea.'), N('She tells him. It takes a long time. He holds the cup with both hands and does not look away once.')] },
  ]),
  FU('Go to the hospital in the morning. Say goodbye. Properly. Then go.'),
], [fumiHome]);
step('day', { day: 6 });
say('st_d1', [
  N('A hospital bed on wheels is not a thing Gen Ivers has ever taken to. He is sitting bolt upright, with a clean tide chart on the blanket and a rope-knot practice board across his lap.'),
  G('Come to gloat?'),
  D('sad', 'You scared me to death, old man.'),
  G('I scared myself. I\'ll admit it. Don\'t tell Fumi I admitted it.'),
  D('nervous', 'I should stay.'),
  G('Dee.'),
  N('The old ferryman has never once spoken to him as anything but an equal.'),
  G('Forty-one years I took people across that water to where they needed to be. Never once did I keep them on the dock. Don\'t you dare make me the dock.'),
  D('sad', '...'),
  G('You\'ll go. You\'ll run. And on the day you decide to come home, you will come home. That is how it works. That is the only way it works.'),
  D('determined', 'I\'ll come back. I\'m not saying it to be nice. I\'m saying it because I—'),
  N('He stops, because it is the second time this week he has said those words and the second time they have come out of him from somewhere else.'),
  G('There. You see? Even you know it\'s true.'),
], [fumiHome]);

// ================= DAY 7 — the departure
step('day', { day: 7 });
const leave = [pier, at('st_d3', 'fumi', 15.2, 3.4, {
  id: 'fumi_pier',
  talk: [
    FU('Two lunchboxes. One for the ferry. One for the night train.'),
    D('confused', 'Grandma, the ferry is forty minutes.'),
    FU('Then the first one is for Gen\'s afternoon visit. I have decided to feed him vegetables in your absence.'),
    D('happy', 'Poor man.'),
  ],
  again: [FU('Two boxes. Do not lose them.')],
})];
cut('st_d3', [14, 2.8], 'MONDAY — THE FERRY PIER', leave);
go('st_d3', [15, 3.4], 'SAY GOODBYE TO GRANDMA', 'WALK TO GRANDMA', leave);
say('st_d3', [
  N('A grey morning. The ferry is a squat white boat with a green stripe, idling and breathing steam. A handful of commuters, a goat in a crate. Fumi has come all the way down in her good coat.'),
  FU('Here. Hold them level.'),
  N('Two lunchboxes, in cloth, knotted in a way Dee does not know. She tucks the second one into the top of his bag herself.'),
  D('nervous', 'Grandma. Is the second one for someone else?'),
  FU('For whoever you meet first. You will know when.'),
  D('confused', 'How will I—'),
  FU('You will know. You will always know when someone is hungry. You were that kind of child.'),
  N('She pats his cheek, once, hard, the way she does when she is trying very hard not to do anything else.'),
  FU('Go. You will miss the boat.'),
  D('sad', 'Tell Grandpa—'),
  FU('He knows.'),
  N('The deck rumbles. The rope falls. The pier slides away behind a fan of white water, and the little woman in the good coat does not wave. She stands, with both hands on her bag, and watches until the water takes her.'),
  N('He stays at the rail until the harbour is a thin line, a single glint, a thought.'),
  N('At dusk, a night train. A seat by the window, a thermos, a brown paper bag. He opens the second lunchbox on his lap and looks at it for a long time.'),
  D('neutral', 'I\'ll come back. I\'ll bring someone. I swear it on all of it.'),
  N('He eats half. He leaves half, wrapped, in the box, without knowing why.'),
], leave);
cut('town', [5, 10], 'TOKYO', []);

export const DEUCE_INTRO = { id: 'i_deuce', chapter: 'intro', track: 'own', cast, steps: SEQ };
