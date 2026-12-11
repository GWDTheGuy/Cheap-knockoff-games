// ⛔ SPOILERS ⛔ JACK's introduction. Do not read this file if you want to play the game.

const J = (face, text, extra) => ({ who: 'JACK', face, text, ...extra });
const S = (text, extra) => ({ who: 'Sawa', text, ...extra });
const F = (text, extra) => ({ who: 'Father', text, ...extra });
const U = (text, extra) => ({ who: 'Ueda', text, ...extra });
const N = (text, extra) => ({ text, ...extra });
const pick = (face, text, choices) => J(face, text, { choices });

const cast = {
  sawa: { name: 'Sawa', h: 1.58, model: 'woman', tint: 0x4a5a6a },
  father: { name: 'Father', h: 1.78, model: 'civ', tint: 0x23232c },
  ueda: { name: 'Ueda', h: 1.66, model: 'civ', tint: 0x7a6a50 },
};
const at = (map, npc, x, y, extra) => ({ map, npc, id: (extra && extra.id) || npc, at: [x, y], ...extra });
const look = (map, id, x, y, label, talk, extra) => ({ map, id, at: [x, y], label, talk, ...extra });

const SEQ = [];
const step = (type, data) => SEQ.push({ id: 'i_jack_' + (101 + SEQ.length), type, ...data });
const say = (map, lines, scene) => step('dialogue', { map, lines, ...(scene && { scene }) });
const go = (map, cell, text, press, scene) => step('goto', { map, objective: { id: 'o_i_jack_' + (101 + SEQ.length), text }, dest: { cell }, ...(press && { press }), ...(scene && { scene }) });
const cut = (map, cell, title, scene) => step('transition', { map, to: { cell }, ...(title && { title }), ...(scene && { scene }) });

// ---------------------------------------------------------------- the house
const plan = look('st_j1', 'j1_plan', 3, 1.3, 'READ THE TIMETABLE', [
  N('A year planner in his father\'s hand, framed like a diploma. Every hour is a block. Every block has a colour.'),
  N('Age 18: medical school. Age 23: residency. Age 29: marriage, "suitable". Age 40: the board.'),
  J('serious', 'There is no square for anything I would choose.'),
]);
const notes = look('st_j1', 'j1_notes', 4.6, 1.6, 'THE LOCKED DRAWER', [
  N('Under a false bottom: a stack of pages in small, fast handwriting. Stage directions. Entrances. A cast list of four.'),
  N('The title page carries a name that is not his. A pen name, with a flourish.'),
  J('smug', 'Jun Okabe has never written a line of dialogue in his life. Ask anyone.'),
  N('He smooths the top page flat, the way you would settle a sleeping animal, and locks it away again.'),
]);
const letter = look('st_j1', 'j1_letter', 1.6, 2.6, 'THE UNSENT LETTER', [
  N('A reply from a theatre school in Tokyo. "We were pleased to receive your application." It is dated two months ago.'),
  N('The envelope has been opened, read until the creases went soft, and hidden inside a hymnbook.'),
  J('serious', 'Applying was the brave part. The rest is bookkeeping.'),
]);
const sawaHall = at('st_j1', 'sawa', 6.6, 5.2, {
  talk: [
    S('Your jacket. And do not slouch in the front hall; he can see the hall from the study.'),
    J('amused', 'Does he have a periscope as well?'),
    S('He has Mr. Hirai, who has a very good memory.'),
  ],
  again: [S('Posture, Master Jun.')],
});
const dining = look('st_j1', 'j1_seats', 8.2, 1.6, 'THE SEATING CARDS', [
  N('Place cards in silver holders. His is at the left of the empty head chair, where he can be watched.'),
  N('Someone has already written in the guest of honour: a surgeon, a trustee, a man whose name appears on a wing of the clinic.'),
  J('serious', 'A dinner for a family of three, and the seating is political.'),
]);

// ---------------------------------------------------------------- the tea room
const teaMaster = at('st_j1', 'sawa', 4.6, 7.6, { id: 'sawa_tea' });
const ritual = look('st_j1', 'j1_scroll', 1.5, 7.3, 'THE HANGING SCROLL', [
  N('A single line of brushwork. "Ichi-go ichi-e": one time, one meeting.'),
  J('neutral', 'Mother\'s. She wrote it the year she stopped talking to me about anything else.'),
]);
const garden = look('st_j1', 'j1_koi', 5.0, 8.2, 'THE GARDEN BEYOND THE PAPER', [
  N('A stone basin, a carp pond the size of a table, a bamboo spout that nods every nine seconds. He has never timed it before.'),
  N('Nine. He counts a full minute of it. His shoulders come down by about an inch.'),
]);

// ---------------------------------------------------------------- the study
const studyDesk = look('st_j1', 'j1_ledger', 8.4, 7.2, 'THE LEDGER ON THE DESK', [
  N('Donation tables, line after line, in his father\'s fine accounting hand. A foundation, a board, a group of clinics. Numbers with a lot of zeros.'),
  J('serious', 'He pays for a school and then sends me to it. That is not a gift. That is a lease.'),
]);

// ---------------------------------------------------------------- temple lane
const ueda = at('st_j2', 'ueda', 3.2, 1.6, {
  talk: [
    U('Young Okabe! Back from the temple steps already? That is a record.'),
    J('amused', 'I walked a very straight line today. Please tell no one.'),
    U('I\'ve put aside the new anthology you asked for. Third shelf, behind the dictionaries, where respectable fathers don\'t look.'),
  ],
  again: [U('Third shelf. Dictionaries.')],
});
const yard = at('st_j2', 'sawa', 13, 3.4, { id: 'sawa_lane', talk: [S('I am not following you. I am shopping in the same direction.'), J('amused', 'You\'re carrying nothing.'), S('I am shopping very slowly.')], again: [S('Slowly.')] });
const noticeBoard = look('st_j2', 'j2_board', 11, 4.4, 'THE NOTICE BOARD', [
  N('Festival dates, lost-cat posters, a poster for a free health clinic: his father\'s foundation, in clean white and green.'),
  N('The paper smells faintly of the glue and, under it, something sharper. The smell he can place with his eyes closed.'),
  J('shocked', '...'),
  N('His hand goes to the stone wall. For a moment the lane tilts and a long, bright corridor lies over it, with a trolley in the middle.'),
  J('serious', 'Breathe. It is a poster. It is only a poster.'),
]);
const writing = look('st_j2', 'j2_bench', 8.4, 2.4, 'WRITE ON THE TEMPLE BENCH', [
  N('Nobody comes here before noon. He takes out the small notebook and uncaps the pen.'),
  pick('neutral', 'A scene he has avoided for a month. Two people, a closed door, one of them lying.', [
    { text: 'Let the liar get away with it', flag: 'f_j_liar', reply: [J('smug', 'Honest people are dull on stage. Let him win the act.'), N('The sentence comes out clean and a little frightening.')] },
    { text: 'Let the door open', flag: 'f_j_door', reply: [J('serious', 'If it never opens, nobody learns anything.'), N('He writes the stage direction twice and underlines it.')] },
  ]),
  N('Forty minutes go by. A woodpecker, a temple bell, one page. It is the happiest forty minutes of the year.'),
], { y: 1.4 });
const lantern = look('st_j2', 'j2_stone', 12.6, 1.6, 'THE STONE LANTERN', [
  N('A fox carved into the base, pointing down the lane. Someone has left a paper crane in its paws.'),
  J('amused', 'Even the temple thinks I should leave.'),
]);

// ---------------------------------------------------------------- the station
const driver = look('st_j3', 'j3_car', 2.6, 1.6, 'THE WAITING CAR', [
  N('The black car idles with its door open. The driver looks at the sky with great discipline.'),
  J('smug', 'He has been told not to let me out of his sight, and told not to look as if he were.'),
]);
const stationMaster = look('st_j3', 'j3_ticket', 7.8, 4.7, 'THE TICKET MACHINE', [
  N('A grey machine that takes coins. Jun has not carried coins since he was twelve.'),
  N('He finds three, stuck in the lining of his coat from a long-ago errand. It is exactly enough.'),
  J('amused', 'I bought my own ticket. Put that in the minutes.'),
]);

// ================= DAY 1 — the house
const hall = [sawaHall, plan, notes, letter];
say('st_j1', [
  N('Kanazawa. The house has forty rooms and one weather: perfectly maintained quiet.'),
  S('Master Jun. Breakfast at seven, as ever. Your father will address you at the table. He asked that you not speak first.'),
  J('smug', 'How kind of him to schedule my silence.'),
  S('He also asked me not to repeat that sort of remark.'),
  N('Sawa has run the house since before he was born. She has never once been caught smiling, and never once been caught not trying to.'),
  J('neutral', 'Is it all packed?'),
  S('Two cases. One with textbooks. One with the rest. And the box you asked me not to open.'),
  pick('neutral', 'She did not say what was in the box. She did not need to.', [
    { text: '"Thank you, Sawa."', flag: 'f_j_thanks', reply: [S('I have not done anything, Master Jun.'), J('neutral', 'Exactly. Thank you.')] },
    { text: '"Did you read it?"', flag: 'f_j_read', reply: [S('I do not read other people\'s private pages. I did look at the stage directions. For tidiness.'), J('amused', 'And?'), S('Too many people leave through the left door.')] },
  ]),
  S('Your mother is in the tea room. She asked for you at nine.'),
], hall);
go('st_j1', [3.4, 7.4], 'GO TO THE TEA ROOM', 'ENTER THE TEA ROOM', [teaMaster, ritual, garden]);
say('st_j1', [
  N('Tatami, paper, one ink scroll, a single flower. His mother has laid out the utensils herself and is not in the room. A note is pinned under the whisk: "Sawa will serve. I am unwell. Do it properly."'),
  J('serious', 'Of course. She would rather the ritual went unwitnessed than imperfect.'),
  S('Please kneel, Master Jun. Whisk, scoop, hot water. Wait for the boil to settle. I will tell you when.'),
  N('The kettle rattles as it comes up. Sawa lifts one finger.'),
  pick('neutral', 'The water is nearly ready. What does Jun do?', [
    { text: 'Pour now, firmly', flag: 'f_j_tea_fast', reply: [S('Too soon. The leaf scorches.'), J('amused', 'It will taste of my life.'), S('Which is bitter, yes.')] },
    { text: 'Wait for her nod', flag: 'f_j_tea_wait', reply: [S('...Now.'), N('The pour is perfect. The bowl is warm and quiet.'), S('Your mother pours like that. You never realise you are doing it.')] },
    { text: 'Count the bamboo spout', flag: 'f_j_tea_count', reply: [N('Nine seconds, nine seconds. Sawa watches him count.'), S('That is not in the manual.'), J('neutral', 'It is in mine.')] },
  ]),
  N('He drinks. It is the one cup of tea in the house that nobody is judging.'),
  S('Your father\'s car has come back early. He is in the front hall.'),
], [teaMaster, ritual, garden]);
go('st_j1', [6.6, 5.2], 'MEET YOUR FATHER IN THE HALL', 'GREET HIM', [sawaHall, at('st_j1', 'father', 9.4, 5.2, { id: 'father_hall' })]);
say('st_j1', [
  F('Jun.'),
  J('neutral', 'Father.'),
  N('Seiichiro Okabe does not raise his voice. In the clinic wings that carry his name, they say that a room goes quiet without his having made a sound.'),
  F('You leave the day after tomorrow. The Hoshimi board will expect you at the ceremony. Their chairman and I have spoken.'),
  J('neutral', 'You mean: you have written my name on the invitation.'),
  F('I mean: I made the arrangements. As I always have.'),
  pick('serious', 'He means it kindly. That is what makes it so difficult to answer.', [
    { text: '"Thank you for the arrangements."', flag: 'f_j_polite', reply: [F('Good.'), N('It is the first time all week he has looked at his son directly. It lasts a second.')] },
    { text: '"I will go. Not for the reasons you think."', flag: 'f_j_edge', reply: [F('What reasons do I think?'), J('smug', 'That you picked the school. I picked the exit.'), N('His father does not answer. In forty years of marriage his mother has never seen that look. Jun has seen it twice.')] },
  ]),
  F('Dinner will be formal, Friday. You will wear the grey.'),
  N('He is already moving on. The conversation has been entered into a ledger.'),
], [sawaHall, at('st_j1', 'father', 9.4, 5.2, { id: 'father_hall' })]);

// ================= DAY 3 — the lane
step('day', { day: 3 });
const lane = [ueda, yard, noticeBoard, writing, lantern];
cut('st_j2', [3, 5.2], 'WEDNESDAY — THE TEMPLE LANE', lane);
say('st_j2', [
  N('Moss, wet stone, a vending machine that has been out of tea for three summers. Nobody has ever followed him into this street, and he has chosen to believe that this means he is free.'),
  S('I am not following you.'),
  J('amused', 'I did not say a word.'),
  S('Your face said it.'),
], lane);
go('st_j2', [3.2, 2.4], 'VISIT THE BOOKSHOP', 'GO INSIDE', lane);
say('st_j2', [
  U('Master Okabe. I have the volume you wanted. Also the one you pretended not to want.'),
  J('smug', 'I never pretend. I am just discreet.'),
  U('Mm. There is a small press anthology in the window. One of the playwrights has your sense of timing.'),
  J('shocked', 'Which one?'),
  U('The pseudonym with the flourish. Sold nine copies. Eight to a retired actress who writes to the editor every week. The ninth was a girl from the university in a green scarf. She asked for more.'),
  N('Jun has spent four months not thinking about who might have bought a page of his. Nine copies. He is, for a moment, completely unable to speak.'),
  pick('neutral', 'Ueda is pretending to straighten a shelf.', [
    { text: '"Tell the green scarf the next one is better."', flag: 'f_j_next', reply: [U('You are very confident for a boy who does not exist.'), J('smug', 'It is the only confidence I can afford.')] },
    { text: '"Do not tell anyone you sold it."', flag: 'f_j_hush', reply: [U('Sir, I have sold books to your father for twenty years. I tell nobody anything.'), N('The old man smiles, for a very short moment, the way someone smiles who has been saving something up.')] },
  ]),
  U('Take the third shelf. Behind the dictionaries.'),
], lane);
go('st_j2', [11, 3.4], 'WALK TO THE TEMPLE YARD', 'ENTER THE YARD', lane);
say('st_j2', [
  N('A temple bell sounds from somewhere over the roofs. The yard smells of cedar and cold stone.'),
  J('neutral', 'Sawa. Is the car late, or are we?'),
  S('We are early. You wished to see the lane. It is very nice.'),
  J('amused', 'Am I under arrest?'),
  S('You are under supervision. The words are slightly different. The paperwork is identical.'),
  N('She stands a respectful twenty feet away, not looking at him, not leaving.'),
], lane);
go('st_j2', [3, 5.2], 'LEAVE THE LANE', 'HEAD BACK', [ueda, yard]);
say('st_j2', [
  N('At the lane\'s mouth a white van is double-parked. Green stripe, a cross. The driver is unloading boxes with the foundation\'s logo.'),
  N('The smell reaches him before the sound: floor polish, a sweetness beneath it, a sharp metallic note, like a clean wound.'),
  J('shocked', '...No.'),
  N('Jun walks, very straight, to the corner, and puts a hand on the cold wall. His breath is fast and shallow, and a numbered ceiling swims overhead.'),
  S('Master Jun?'),
  J('serious', 'It is nothing. The paint.'),
  N('Sawa has served this family for twenty-nine years and she can tell a lie from a spill.'),
  S('Of course. The paint. Shall I carry the books?'),
  J('neutral', '...Please.'),
], [yard]);

// ================= DAY 5 — the dinner, the study
step('day', { day: 5 });
const dinner = [at('st_j1', 'father', 8.6, 2.6, { id: 'father_dinner' }), at('st_j1', 'sawa', 6.4, 5.6, { id: 'sawa_serve' }), dining];
cut('st_j1', [9, 4.6], 'FRIDAY — THE FAREWELL DINNER', dinner);
go('st_j1', [7.6, 1.8], 'TAKE YOUR SEAT AT THE TABLE', 'SIT DOWN', dinner);
say('st_j1', [
  N('Candles, lacquered trays, a guest of honour the colour of old paper. Sawa serves without a sound. Nobody has asked Jun a question yet.'),
  F('To my son. A farewell, and a beginning.'),
  N('Glasses. A murmur from the trustee on his right. His father produces a single folded sheet.'),
  F('I have had the schedule drawn up. With the school\'s cooperation. I will read the outline, for the benefit of our guests.'),
  F('Entrance, Hoshimi Academy, medicine track. Graduation, top three. University. Residency, my own clinics. Marriage at twenty-nine, to a family I have already begun speaking with. Executive board at thirty-five. Chair at forty.'),
  N('Applause, the polite kind, the kind you give to a very good rehearsal.'),
  J('serious', '...'),
  N('The paper trembles slightly in his own hand. It is a very good schedule. It is, in every particular, what a loving man who has never been refused would write.'),
  pick('angry', 'Every face turns to him. Sawa has stopped pouring.', [
    { text: 'Bow, and say nothing', flag: 'f_j_bow', reply: [N('He bows from the waist, beautifully. The tablecloth hides his clenched hand.'), F('Well. That is settled, then.'), J('serious', '(No. Nothing is settled.)')] },
    { text: '"I am grateful. I would like to be asked."', flag: 'f_j_asked', reply: [F('Asked what?'), J('neutral', 'Anything. The year. The subject. The wife.'), N('The trustee examines his napkin. His father folds the sheet once, exactly, along the old crease.'), F('We will discuss this in the study. Not before guests.')] },
    { text: '"I am sorry. I have a prior engagement."', flag: 'f_j_theatre', reply: [F('Which is?'), J('smug', 'The rest of my life. It is rather booked.'), N('Somebody laughs. It is cut off very quickly. His father does not blink.')] },
  ]),
  F('Eat, Jun. The soup is cooling.'),
  N('He eats. It is excellent soup. He tastes nothing at all.'),
], dinner);
// later that night: the study
const night = [studyDesk, at('st_j1', 'sawa', 6.6, 5.6, { id: 'sawa_night' })];
go('st_j1', [8.4, 7.5], 'LATER: THE STUDY IS EMPTY. GO IN.', 'SLIP INTO THE STUDY', night);
say('st_j1', [
  N('After midnight. Forty rooms and not a footstep. The door to the study is never locked, because nobody in this house would dare.'),
  J('serious', 'One look. Just one. Find out what I am worth on paper.'),
  N('The lamp on the desk is off. The cabinet behind it has a key in it, left there by a man who has never had a key stolen.'),
], night);
go('st_j1', [9.4, 8.2], 'OPEN THE FILING CABINET', 'LOOK THROUGH THE FILES', night);
say('st_j1', [
  N('Foundation papers. Board minutes. A thin grey folder, with a clinic stamp on the tab and a child\'s name in careful ink: "OKABE, JUN (7)".'),
  N('And below it, in smaller print: "4-02".'),
  J('shocked', 'Seven years old. I was seven.'),
  N('He opens it. A photograph clipped to the first page: a small boy in a hospital gown, hands tied with soft straps, looking straight at the camera with an expression Jun recognises from mirrors.'),
  J('shocked', 'I do not remember this.'),
  N('A line of typed notes below the photo. "Responsive to isolation. Memory effacement partial. Parental consent: guardian signed." And a signature he knows from every report card.'),
  N('Down the corridor, a door slides open.'),
  F('...Sawa? Is the study lamp on?'),
  S('No, sir. Shall I bring the tea?'),
  N('Footsteps. Closer. A light across the corridor floor.'),
  pick('shocked', 'He has about eight seconds.', [
    { text: 'Close the folder, step behind the curtain', flag: 'f_j_curtain', reply: [N('Velvet, heavy, smelling of cedar. Through the gap he watches his father stand in the doorway for a long time.'), F('Hm.'), N('The lamp does not come on. The footsteps retreat. He breathes again.')] },
    { text: 'Put the folder back and stand at the window', flag: 'f_j_window', reply: [N('His father enters. Jun is at the window with his back to the room, looking at the dark garden like someone who could not sleep.'), F('You are up late.'), J('serious', 'Nerves, Father.'), F('Go to bed. Tomorrow is a long day.'), N('He has not once looked at the cabinet. Jun walks out on legs he cannot feel.')] },
    { text: 'Slip it under his coat and walk out the other door', flag: 'f_j_take', reply: [N('The folder is warm against his ribs. He pulls the second door shut with two fingers.'), S('Master Jun.'), N('Sawa is in the corridor with a tray of tea. She looks at his coat, and at the dark study, and at his face.'), S('I did not see you. I brought tea for no one.'), J('neutral', '...Thank you.')] },
  ]),
], night);

// ================= DAY 7 — the departure
step('day', { day: 7 });
const leave = [driver, stationMaster];
cut('st_j3', [3.6, 1.6], 'MONDAY — THE ROAD TO THE STATION', leave);
say('st_j3', [
  N('The black car purrs along the river road. Jun has not spoken since the gate. In the rear mirror the driver glances, glances away.'),
  J('neutral', 'Stop the car.'),
  N('The driver pretends not to hear. It is the first time in seventeen years anyone has ignored him successfully.'),
  J('serious', 'Stop the car. Please.'),
  N('It stops. The engine ticks. The street is empty except for a vending machine and a small, shabby station building at the bottom of the hill.'),
], leave);
go('st_j3', [3.4, 1.4], 'GET OUT OF THE CAR', 'GET OUT', leave);
say('st_j3', [
  N('The driver stands beside the door. He has a very official face on, and a wife who is expecting a baby in two weeks.'),
  J('neutral', 'Tell my father I asked you to stop. Tell him you could not refuse me.'),
  N('The driver looks at the ground, then at the boy, then, for the first time, at the boy as a person.'),
  N('"Sir, he will ask where you are."'),
  J('amused', 'Tell him I am taking the slower train. He will understand. In about a decade.'),
  N('He takes his case. Sawa has already placed in it a flask of tea, a clean notebook, and the folded theatre-school letter, on top.'),
], leave);
go('st_j3', [7.8, 4.4], 'BUY YOUR OWN TICKET', 'WALK TO THE PLATFORM', leave);
say('st_j3', [
  N('The platform is a stone strip with a single bench and a view of the river. A local train, two carriages, pulls in at ten past eight.'),
  J('serious', 'I will find out what I was. I will find out what he paid for.'),
  J('neutral', 'And I will write it down, and I will not apologise for the stage directions.'),
  N('He takes a window seat. The train pulls out past the temple lane and the tower of the family clinic, white against the morning.'),
  N('He does not look back. He does look, once, at the reflection in the glass, to see whether anyone is following.'),
  N('Nobody is.'),
], leave);
cut('town', [5, 10], 'TOKYO', []);

export const JACK_INTRO = { id: 'i_jack', chapter: 'intro', track: 'own', cast, steps: SEQ };
