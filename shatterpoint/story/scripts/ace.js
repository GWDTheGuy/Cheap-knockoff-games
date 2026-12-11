// ⛔ SPOILERS ⛔ ACE's introduction. Do not read this file if you want to play the game.

// Kai (ACE), his portrait faces, everyone else by name, and narration without a name.
const K = (face, text, extra) => ({ who: 'ACE', face, text, ...extra });
const T = (text, extra) => ({ who: 'Mrs. Tsuda', text, ...extra });
const R = (text, extra) => ({ who: 'Riku', text, ...extra });
const H = (text, extra) => ({ who: 'Hamada', text, ...extra });
const N = (text, extra) => ({ text, ...extra });
const pick = (face, text, choices) => K(face, text, { choices });

const cast = {
  tsuda: { name: 'Mrs. Tsuda', h: 1.62, look: { coat: 0x6a4a58, coat2: 0xd8cbb0, pants: 0x33303a, boots: 0x2a2220, gloves: 0x6a4a58, hair: 0x8a847e, skin: null, arms: true } },
  riku: { name: 'Riku', h: 1.2, look: { coat: 0xe0a020, coat2: 0x2f6a8a, pants: 0x39455a, boots: 0xb02a20, gloves: 0xe0a020, hair: 0x2a1a12, skin: null, arms: false } },
  hamada: { name: 'Hamada', h: 1.84, look: { coat: 0x2f5a40, coat2: 0xd8a020, pants: 0x2a2c30, boots: 0x3a2a1a, gloves: 0x8a6a30, hair: 0x50504c, skin: null, arms: true } },
};

// ---- things on the map. `talk` is optional and never moves the story on.
const at = (map, npc, x, y, extra) => ({ map, npc, id: extra && extra.id || npc, at: [x, y], ...extra });
const look = (map, id, x, y, label, talk, extra) => ({ map, id, at: [x, y], label, talk, ...extra });

const photoWall = look('st_a1', 'a1_photo', 1, 3, 'LOOK AT THE CALENDAR', [
  N('A diner calendar from a fish wholesaler. Someone has circled one date in red, hard enough to tear the paper.'),
  K('serious', 'The bus. Seven days.'),
]);
const register = look('st_a1', 'a1_register', 1, 2.7, 'LOOK AT THE REGISTER', [
  N('The old register sticks on the second drawer. Everyone in the house knows how to open it.'),
  K('sad', '...Forty-two thousand. I said I\'d have it back before I go.'),
]);
const vending = look('st_a1', 'a1_vend', 13.8, 6, 'CHECK THE VENDING MACHINE', [
  N('Hot coffee, cold coffee, corn soup. One button is worn white.'),
  K('neutral', 'Corn soup. He pretends he hates it.'),
], { y: 2.7 });
const scooter = look('st_a1', 'a1_scooter', 12, 10, 'LOOK AT THE VAN', [
  N('A delivery van on four flat tyres. Chalk drawings cover the side: a ship, a very large cat, a tall stick man holding a small one\'s hand.'),
  K('neutral', 'He made my legs too long.'),
]);
const tin = look('st_a1', 'a1_tin', 8.9, 1.8, 'COUNT THE TIN', [
  N('A cookie tin with a dented lid. Notes folded in quarters, then a layer of coins.'),
  K('serious', 'Dorm deposit. Bus. Two months of eating, if the eating is rice.'),
  N('Underneath the money lies a photograph. Face down.'),
]);

const tsudaDay1 = at('st_a1', 'tsuda', 3.3, 2.2, {
  talk: [
    T('What. You look like you\'re about to say something. Don\'t, I\'m counting.'),
    K('neutral', 'You\'re wiping the counter.'),
    T('I count while I wipe. Some of us can do two things.'),
    pick('neutral', '...', [
      { text: '"Your knee\'s worse this week."', reply: [
        T('My knee is fifty-eight years old. It\'s allowed opinions.'),
        K('annoyed', 'Who\'s going to carry the gas canisters?'),
        T('Whoever I can bully into it. I managed before you, boy. Badly, but I managed.'),
      ] },
      { text: '"Thanks for dinner."', reply: [
        T('...'), T('Don\'t do that. It makes it sound like you\'re leaving.'), K('sad', 'I am leaving.'), T('Then do it later. Not at my counter.'),
      ] },
    ]),
  ],
  again: [T('Still counting.')],
});
const rikuDay1 = at('st_a1', 'riku', 7, 2.4, {});

const hamadaDay1 = at('st_a2', 'hamada', 3.6, 9, {
  talk: [
    H('Forklift\'s mine. You touch it, you\'re fired. You\'re already leaving, so I\'ll fire you retroactively.'),
    K('neutral', 'Can you do that?'),
    H('I can do anything on night shift. Nobody\'s awake to stop me.'),
  ],
  again: [H('Crates don\'t check themselves, Arata.')],
});
const radio = look('st_a2', 'a2_radio', 1, 7.7, 'LISTEN TO THE RADIO', [
  N('A late programme, half static. "...a fourth case this month of a resident unable to recognise members of their own household..."'),
  K('serious', 'Tokyo again.'),
  N('"...doctors stress there is no cause for—" Hamada\'s boot finds the dial from across the room. It becomes a ballad.'),
]);
const lockers = look('st_a2', 'a2_locker', 7, 7.7, 'OPEN YOUR LOCKER', [
  N('Work gloves. A spare shirt. A flyer for the night bus, folded and unfolded until the creases went soft.'),
]);

const SEQ = [];
const step = (type, data) => SEQ.push({ id: 'i_ace_' + (101 + SEQ.length), type, ...data });
const say = (map, lines, scene) => step('dialogue', { map, lines, ...(scene && { scene }) });
const go = (map, cell, text, press, scene) => step('goto', { map, objective: { id: 'o_i_ace_' + (101 + SEQ.length), text }, dest: { cell }, ...(press && { press }), ...(scene && { scene }) });
const cut = (map, cell, title, scene) => step('transition', { map, to: { cell }, ...(title && { title }), ...(scene && { scene }) });

// ================= DAY 1: closing time
say('st_a1', [
  N('Kitakyushu. A little after nine. The last customer has gone and left a coin under the bowl, as if the diner might be offended otherwise.'),
  T('Arata. Sit.'),
  K('neutral', 'I\'ve got a shift at ten.'),
  T('It\'s nine-ten. You can spare me the part of your life that isn\'t crates.'),
  N('She slides an envelope along the counter. It has been opened and closed so often that the flap has given up.'),
  T('Eight days it\'s been up in that room. I clean in there. I\'m not blind.'),
  K('annoyed', 'You read it.'),
  T('I read the outside. Dormitory place, Hoshimi Academy, Tokyo. Outsides are public.'),
  N('Inside, there is also a photograph. A small girl in front of a station sign, squinting, one sock down.'),
  T('And no sender.'),
  K('serious', 'No.'),
  T('A stranger sends a boy a school, a bed and a picture of a child. You know what that sounds like?'),
  K('serious', 'It sounds like someone knows where she was.'),
  pick('neutral', 'She waits. The counter cloth does not move.', [
    { text: '"I have to look."', flag: 'f_a_look', reply: [
      T('Have to.'), K('serious', 'If I don\'t, I\'ll be looking anyway. From here.'),
      T('...Yes. I suppose you would.'),
    ] },
    { text: '"It\'s only school."', flag: 'f_a_school', reply: [
      T('Don\'t hand me that. You\'ve never wanted "only school" in your life.'),
      K('annoyed', '...It\'s Hina.'), T('I know it\'s Hina. I wanted to hear you not lie to me.'),
    ] },
  ]),
  T('Then take your brother his dinner. He says he isn\'t hungry, which means he\'s heard something.'),
  K('neutral', 'He\'s not my brother.'),
  T('Tell him that. Go on. I want to watch you try.'),
], [tsudaDay1, rikuDay1, photoWall, register, vending, scooter, tin]);

go('st_a1', [7, 2.4], 'TAKE RIKU HIS DINNER', 'GIVE RIKU HIS DINNER', [tsudaDay1, rikuDay1, photoWall, register, vending, scooter, tin]);

say('st_a1', [
  N('Upstairs smells of laundry and the grill below. An eight-year-old is lying on his stomach, drawing with great hostility.'),
  R('I\'m not hungry.'),
  K('neutral', 'It\'s fried rice.'),
  R('...I\'m a bit not hungry.'),
  K('neutral', 'And one of these.'),
  N('A melon bread, still in its paper. Kai has two. He always has two, and one goes back in his pocket.'),
  R('Why do you always buy two?'),
  K('serious', 'They\'re cheaper.'),
  R('They\'re not. It says one hundred and thirty yen. I can read.'),
  K('annoyed', 'Eat your rice.'),
  R('Natsuki at school says when people go to Tokyo they get a new family there and forget the old one.'),
  K('neutral', 'Natsuki thinks whales are fish.'),
  R('Are you going to?'),
  pick('neutral', 'The pencil has stopped.', [
    { text: '"Go? Yes. Forget? No."', flag: 'f_a_honest', reply: [
      R('You can\'t promise about forgetting. Forgetting\'s not on purpose.'),
      K('shocked', '...Who told you that?'), R('Nobody. It\'s just true.'),
    ] },
    { text: '"Eat first. We\'ll talk."', flag: 'f_a_dodge', reply: [
      R('That\'s what grown-ups say.'), K('annoyed', 'Good. Practise obeying it.'), R('You\'re not even a grown-up. You can\'t buy beer.'),
    ] },
  ]),
  R('Mama Tsuda says the tin under your bed is for the bus.'),
  K('shocked', 'Mama Tsuda says a lot.'),
  R('I put sixty yen in it. So there\'s some of me on the bus.'),
  N('Kai looks at the wall for some time. There is nothing on the wall.'),
  K('sad', '...Don\'t put money in other people\'s tins.'),
  R('You\'re welcome.'),
]);

go('st_a1', [14, 6], 'HEAD OUT FOR THE NIGHT SHIFT', 'GO TO PIER 4', [tsudaDay1, rikuDay1, vending, scooter, photoWall]);
cut('st_a2', [2, 10], 'PIER 4', [hamadaDay1, radio, lockers]);

say('st_a2', [
  H('Look who found the time. Tags are wrong on three pallets and the day shift swears it was ghosts.'),
  K('neutral', 'Was it?'),
  H('It was Morita. Read each tag, tell me what\'s actually sitting there. Cold store last, you\'ll lose your fingers.'),
  K('neutral', 'Overtime?'),
  H('Kid, you\'ve asked me about overtime every night since spring. What happens if I say no one day?'),
  K('serious', 'I ask the next day.'),
  H('...Yeah. Get going.'),
]);
go('st_a2', [1, 2], 'CHECK THE FIRST PALLET', 'CHECK THE TAG');
say('st_a2', [N('The tag says tinned mackerel. It is tinned mackerel. One down.')]);
go('st_a2', [7, 3], 'CHECK THE SECOND PALLET', 'CHECK THE TAG');
say('st_a2', [
  N('The tag says printer paper. Behind the shrink-wrap: forty identical white boxes with a pale blue ripple on each.'),
  N('"LULL — rest easy. Sleep companion, starter set."'),
  K('neutral', 'Not paper.'),
]);
go('st_a2', [15, 2], 'CHECK THE COLD STORE', 'CHECK THE TAG');
say('st_a2', [
  N('Frozen squid, correctly labelled. The compressor cycles off.'),
  N('For a moment the silence is very large, and it smells of something sharp and clean that has nothing to do with squid.'),
  K('shocked', '...'),
  N('The compressor starts again. Kai finds that he is holding the door frame, and lets go of it.'),
  K('annoyed', 'Need to sleep.'),
]);
go('st_a2', [3.6, 9], 'REPORT TO HAMADA', 'TALK TO HAMADA');
say('st_a2', [
  H('Verdict?'),
  K('neutral', 'Mackerel\'s mackerel. The paper is forty boxes of some sleep thing.'),
  H('Lull. My sister\'s got one. Says she hasn\'t had a bad dream since June.'),
  H('Says a lot less in general, actually. Anyway.'),
  H('Tsuda tells me you\'re off on the night bus.'),
  K('annoyed', 'Does she tell everyone everything?'),
  H('Only people with forklifts. Listen. There\'s a full-time spot here in April. Real wage. Insurance. I\'d put your name on it.'),
  pick('neutral', 'It is exactly what he wanted, one year ago.', [
    { text: '"I can\'t. Thank you."', flag: 'f_a_decline', reply: [
      H('Didn\'t think so. Offer was for my conscience.'), K('neutral', 'Is your conscience all right now?'), H('Never better. It\'s very small.'),
    ] },
    { text: '"Hold it for me?"', flag: 'f_a_hold', reply: [
      H('Till April. After that it goes to Morita, and the mackerel will suffer.'), K('neutral', '...Understood.'),
    ] },
  ]),
  H('Three people to a pallet, Arata. You always try to lift your end and half of theirs.'),
  K('neutral', 'It goes faster.'),
  H('Till your back goes. Then it\'s slower for everybody. Clock out.'),
]);

// ================= DAY 3: an ordinary morning
step('day', { day: 3 });
const tsudaDay3 = at('st_a1', 'tsuda', 12.6, 3, {
  talk: [
    N('She is hanging washing in the yard, pegging each sock as though it owes her money.'),
    T('Hand me those. No, the small ones.'),
    T('When you came to me you slept in your shoes. Did you know that?'),
    K('neutral', 'I remember the shoes.'),
    T('Four months. I stopped arguing after one. Figured a boy who wants to be ready to run should be allowed to, until he finds out nobody\'s coming.'),
    K('sad', 'Somebody did come. Once.'),
    T('...Peg.'),
  ],
  again: [T('Peg or move.')],
});
const rikuDay3 = at('st_a1', 'riku', 3.2, 2.7, {});
const kitchen = look('st_a1', 'a1_kitchen', 1, 1.8, 'LOOK IN THE PAN', [
  N('Mrs. Tsuda\'s pan, black from decades. She says it has never been washed with soap and that anyone who tries will be found in the harbour.'),
]);
const day3 = [tsudaDay3, rikuDay3, vending, scooter, photoWall, kitchen, tin];

cut('st_a1', [7, 3], 'TWO DAYS LATER', day3);
say('st_a1', [
  N('Kai comes downstairs after four hours of sleep to find Riku at the counter with a split lip and the expression of a political prisoner.'),
  R('Don\'t ask.'),
  K('serious', 'Who?'),
  R('That\'s asking.'),
  K('serious', 'Name.'),
  R('So you can go to his house? You can\'t. You won\'t be here next time.'),
  N('That one lands. Riku watches it land and looks sorry, and also not.'),
  K('neutral', '...You eaten?'),
  R('No.'),
  K('neutral', 'Omelette?'),
  R('The sweet one or your one?'),
]);
go('st_a1', [1.2, 2.4], 'MAKE RIKU BREAKFAST', 'COOK');
say('st_a1', [
  pick('neutral', 'Three eggs, a splash of stock, the black pan.', [
    { text: 'Sweet, the way he likes it', flag: 'f_a_sweet', reply: [N('Two spoons of sugar. It browns fast. Kai folds it three times without looking.')] },
    { text: 'Make him make it', flag: 'f_a_teach', reply: [
      K('neutral', 'Here. You hold the pan.'), R('I\'m not allowed.'), K('neutral', 'You are on Saturdays from now on. Tilt it. Slower.'),
      N('The result is shaped like a country nobody has discovered. Riku regards it with total awe.'),
    ] },
  ]),
  R('It was Daiki. He said you were only here because somebody paid Mama Tsuda, and now somebody\'s paying more.'),
  K('serious', 'And you hit him.'),
  R('You hit people who say things.'),
  N('Kai has done it twice in this house and once in front of him.'),
  pick('sad', 'The boy is waiting to hear that he did well.', [
    { text: '"I was wrong to."', flag: 'f_a_wrong', reply: [
      R('No you weren\'t. You won.'), K('serious', 'I got moved to a different school. That\'s what I won.'), R('...Oh.'),
    ] },
    { text: '"Next time, tell Tsuda."', flag: 'f_a_tell', reply: [
      R('You never tell her anything.'), K('annoyed', 'Be better than me. It\'s not a high bar.'),
    ] },
    { text: '"Did you keep your thumb outside?"', flag: 'f_a_thumb', reply: [
      R('Yes!'), K('happy', 'Good. Don\'t do it again.'), R('You smiled.'), K('annoyed', 'I did not.'),
    ] },
  ]),
]);
go('st_a1', [12.6, 3], 'HELP IN THE BACK YARD', 'TALK TO MRS. TSUDA', day3);
say('st_a1', [
  T('Shut the door. He listens.'),
  T('The register is forty-two thousand short and my accountant is me.'),
  K('serious', '...I was going to put it back. Friday. Hamada pays Friday.'),
  T('I know you were. You\'ve been writing it on the inside of the drawer.'),
  K('shocked', 'You saw that.'),
  T('I\'m not angry about the money. I\'m angry you didn\'t ask. Do you think I\'d have said no?'),
  K('serious', 'I think you couldn\'t afford to say yes.'),
  T('That was for me to find out. Not for you to decide for me.'),
  N('Wind moves the washing. Neither of them looks at the other.'),
  T('And what\'s this you told me last week. "I won\'t be coming back."'),
  K('serious', 'It\'s cleaner. You can give the bed to another kid.'),
  T('Cleaner.'),
  T('I have had eleven children through that room. Not one of them has been clean.'),
  pick('sad', 'She has her back to him now, pegging something that is already pegged.', [
    { text: '"I don\'t know if I\'ll find her."', flag: 'f_a_doubt', reply: [
      T('No. You don\'t. And if you do, she may be a girl with homework and a family and no use for a rescuer.'),
      K('annoyed', 'She was crying.'), T('She was five. What is she now?'), N('He has no answer. He has never once pictured her taller.'),
    ] },
    { text: '"You should want me gone. I\'m a cost."', flag: 'f_a_cost', reply: [
      T('Say that again and I\'ll hit you with the peg basket.'),
      T('Children are a cost. I looked at the price. I\'m a grown woman, I\'m allowed to buy things.'),
    ] },
  ]),
  T('Bring back the money Friday. The other thing, you can bring back whenever you like.'),
]);

// ================= DAY 5: the seawall, and after
step('day', { day: 5 });
const rikuWall = at('st_a3', 'riku', 6, 2, {});
const light = look('st_a3', 'a3_light', 7, 1.2, 'LOOK AT THE BEACON', [
  N('A red harbour light on a thin pole. It blinks every four seconds. Riku counts it when he can\'t sleep.'),
]);
const stop = look('st_a3', 'a3_stop', 14.4, 2.2, 'READ THE TIMETABLE', [
  N('Night coach to Tokyo, via everywhere. Departs 22:40. Fourteen hours, if the driver believes in himself.'),
]);
cut('st_a3', [2, 3], 'SEAWALL', [rikuWall, light, stop]);
say('st_a3', [
  N('Friday. The money is back in the second drawer. Evening, and the ships are only their own lights.'),
  R('Which way is Tokyo?'),
  K('neutral', 'Behind you.'),
  R('Then why are we looking at the sea?'),
  K('neutral', 'It\'s better to look at.'),
  R('If you find your real sister, am I the fake one? Brother. Fake brother.'),
]);
go('st_a3', [6, 2], 'SIT WITH RIKU', 'SIT DOWN');
say('st_a3', [
  N('The concrete still holds the day\'s heat. Kai gives the question the time it takes the beacon to blink five times.'),
  K('neutral', 'She used to hold the back of my shirt. Not my hand. My shirt.'),
  R('Why?'),
  K('sad', 'So my hands were free.'),
  R('For what?'),
  K('serious', 'Getting food. Getting past people.'),
  R('You were little.'),
  K('serious', 'Somebody had to be big.'),
  N('Riku thinks about this. Then he takes hold of the back of Kai\'s shirt, to see how it works.'),
  R('Like that?'),
  K('shocked', '...Yeah.'),
  R('Take me with you.'),
  pick('sad', 'The small fist does not let go.', [
    { text: '"No. You\'re staying with Tsuda."', flag: 'f_a_no', reply: [
      R('You didn\'t even think.'), K('serious', 'I thought about it for eight days.'), R('Without asking me.'),
    ] },
    { text: '"I\'ll send for you."', flag: 'f_a_lie', reply: [
      R('When?'), K('neutral', '...Later.'), R('That\'s the no one.'),
    ] },
  ]),
  N('He lets go of the shirt. They walk home without talking, Riku three steps ahead the entire way.'),
]);

step('day', { day: 6 });
const emptyBed = look('st_a1', 'a1_bed', 6.9, 2.6, 'SEARCH THE ROOM', [
  N('The blanket is folded. Riku has never in his life folded anything.'),
]);
cut('st_a1', [7, 3], 'PAST MIDNIGHT', [at('st_a1', 'tsuda', 3.3, 2.2, {}), vending, scooter]);
say('st_a1', [
  N('Kai wakes at 00:50 because the house is breathing wrong. The other futon is flat.'),
  T('He\'s not in the toilet. Not in the yard. His shoes are gone.'),
  T('I\'m phoning the police.'),
  K('shocked', 'No police.'),
  T('This is not about what happened to you.'),
  K('serious', 'If they find him wandering at night they\'ll write it down. They\'ll decide this house can\'t keep him.'),
  N('She holds the phone. She has had this exact argument with herself, and he can see her lose it.'),
  T('One hour. Then I call, and you can hate me until you\'re old.'),
], [at('st_a1', 'tsuda', 3.3, 2.2, {}), vending, scooter]);
const searching = [at('st_a1', 'tsuda', 3.3, 2.2, { talk: [T('I\'ll ring the neighbours. Go. Go!')] }), vending, scooter, emptyBed];
go('st_a1', [7, 2.4], 'FIND OUT WHAT RIKU TOOK', 'SEARCH THE ROOM', searching);
say('st_a1', [
  N('His school bag is here. His library book is here.'),
  N('Under Kai\'s futon, the space where the tin was is a clean rectangle in the dust.'),
  K('shocked', 'The tin.'),
  N('He isn\'t wandering. He\'s going somewhere that costs money.'),
]);
go('st_a1', [14, 6], 'FOLLOW HIM TO PIER 4', 'RUN');
const hamadaNight = at('st_a2', 'hamada', 3.6, 9, {});
const crumb = look('st_a2', 'a2_wrap', 3, 3, 'PICK UP THE PAPER', [
  N('A melon bread wrapper. Folded into a square, the way Kai folds them.'),
]);
cut('st_a2', [2, 10], 'PIER 4 — 01:15', [hamadaNight, crumb]);
say('st_a2', [
  H('A kid? Little, yellow jacket? He asked me what time the Tokyo coach goes.'),
  H('I figured he was somebody\'s, waiting in a car—'),
  K('annoyed', 'You figured.'),
  H('...Yeah. I did. He cut through the stacks. Take the torch.'),
  H('And take me. Two pairs of eyes.'),
  pick('serious', 'Hamada is already reaching for his jacket.', [
    { text: '"Check the water side."', flag: 'f_a_help', reply: [H('On it. Shout if you find him. Actually shout, don\'t just nod at the dark.')] },
    { text: '"I\'m faster alone."', flag: 'f_a_alone', reply: [H('Sure you are.'), H('I\'m going to check the water side anyway. You don\'t get a vote on my legs.')] },
  ]),
], [crumb]);
go('st_a2', [3, 3], 'SEARCH THE STACKS', 'LOOK CLOSER', [crumb]);
say('st_a2', [
  N('A melon bread wrapper, folded into a small square. Kai folds them like that.'),
  K('serious', 'He came through here.'),
]);
go('st_a2', [15, 2], 'CHECK THE COLD STORE', 'OPEN THE DOOR', []);
say('st_a2', [
  N('The door seal parts with a kiss. Sharp, clean air.'),
  N('There are no pallets. There is a long green floor with a yellow line down the middle, and doors, and a night lamp low on the wall.'),
  N('At the far end somebody very small is sitting with their back to a door, humming.'),
  K('shocked', 'Riku?'),
  N('The somebody looks up. It is not Riku. The wristband is too big, and the face is one Kai sees in mirrors that are old and far away.'),
  { who: '???', text: 'You said she could go.' },
  K('shocked', '...What?'),
  { who: '???', text: 'You said it. I heard you.' },
  N('The compressor slams on. Squid. Frost. His own breath, very loud.'),
  K('annoyed', 'No. Not now. Not now, I\'m busy.'),
]);
go('st_a2', [16, 10], 'GET OUT THE BACK WAY', null, []);

const rikuStop = at('st_a3', 'riku', 15.6, 1.8, {});
cut('st_a3', [9, 3], 'BUS STOP', [rikuStop, light, stop]);
go('st_a3', [15.6, 1.8], 'FIND RIKU', 'GO TO HIM');
say('st_a3', [
  N('Yellow jacket. He is asleep sitting up under the shelter, the cookie tin in his lap and both arms around it.'),
  N('Two melon breads sit on the bench beside him. Both unopened.'),
  K('sad', '...'),
  R('Mm. Is it the bus?'),
  K('neutral', 'It left at twenty-two forty.'),
  R('I know. There\'s another one tomorrow. I was early.'),
  R('I got two. So you couldn\'t say there wasn\'t enough.'),
  pick('sad', 'The hour is almost up.', [
    { text: '"You scared me."', flag: 'f_a_scared', reply: [
      R('You don\'t get scared.'), K('serious', 'I do. I get it all at once, afterwards. This is afterwards.'),
    ] },
    { text: '"Do you know what could have happened?"', flag: 'f_a_angry', reply: [
      R('Yes. You\'d have gone without me.'), K('annoyed', 'That is not the—'), N('It is, to him, the only thing that could have happened.'),
    ] },
  ]),
  R('You decide everything and then you tell me after.'),
  R('Did anyone ever do that to you?'),
  K('shocked', '...'),
  N('Somewhere a very small voice says: you said she could go. Kai holds quite still until it is only the sea.'),
  pick('sad', 'Ask him, this time.', [
    { text: '"What do you want me to do?"', flag: 'f_a_ask', reply: [
      R('...I want you not to go.'), K('sad', 'I\'m going. What else do you want?'),
      N('Riku considers the second-best thing for a long while.'),
      R('Ring on Sundays. Not texts. The phone. And you have to listen to all of it, even the boring parts.'),
      K('neutral', 'All of it.'), R('There are a lot of boring parts.'),
    ] },
    { text: '"I can\'t take you. I\'m sorry."', flag: 'f_a_sorry', reply: [
      R('...'), R('You never said sorry about it before. You just said no.'), K('sad', 'I should have said this one.'),
      R('Then ring on Sundays.'), K('neutral', 'Sundays.'),
    ] },
  ]),
  N('Boots on gravel. Hamada, soaked to the knee from the water side, bends over with his hands on his thighs.'),
  H('Found him. Good. I\'ve been looking at floating rubbish and having a heart attack for each piece.'),
  K('neutral', '...Thank you.'),
  H('What was that? Say it again, I want to record it.'),
  K('annoyed', 'No.'),
  N('Kai carries Riku home on his back. Halfway there he lets Hamada carry the tin.'),
]);

// ================= DAY 7: the night coach
step('day', { day: 7 });
const farewell = [
  at('st_a3', 'tsuda', 14.4, 3.2, { talk: [
    T('Stand up straight. They\'ll think I raised you folded.'),
    T('There\'s a clinic at that school. Use it. You don\'t, I know you don\'t. Use it anyway.'),
  ], again: [T('Straight.')] }),
  at('st_a3', 'riku', 15.6, 2, { talk: [
    R('Sundays.'), K('neutral', 'Sundays.'), R('Seven o\'clock. Not seven-oh-one.'),
  ], again: [R('Seven.')] }),
  at('st_a3', 'hamada', 12.6, 2.6, { talk: [
    H('Don\'t read anything into me being here. I was passing.'), K('neutral', 'At ten at night. With a bag of food.'), H('I pass very thoroughly.'),
  ] }),
  light, stop,
];
cut('st_a3', [3, 3], 'TWO NIGHTS LATER', farewell);
say('st_a3', [N('The coach is due at 22:40. Three people are already at the stop, pretending to have arrived separately.')], farewell);
go('st_a3', [14.6, 2.6], 'GO TO THE BUS STOP', 'BOARD THE COACH', farewell);
say('st_a3', [
  N('Headlights swing along the seawall. The coach sighs to a stop and opens its door on a smell of vinyl.'),
  T('Rice balls. Don\'t eat them all before Hiroshima.'),
  K('neutral', 'You never pack anything.'),
  T('Then be surprised quietly.'),
  N('Kai takes out the tin. Inside: what is left after the fare and the deposit. He kneels and puts it in Riku\'s arms.'),
  R('That\'s your eating money.'),
  K('neutral', 'It\'s your telephone money. Sundays are expensive.'),
  R('What will you eat?'),
  K('neutral', 'I\'ll...'),
  N('He stops. The old answer is "I\'ll manage." Tsuda has one eyebrow up, waiting for it.'),
  pick('neutral', '...', [
    { text: '"...I\'ll ask, if I run short."', flag: 'f_a_asked', reply: [
      T('Say that again.'), K('annoyed', 'Once was the offer.'), N('She turns to inspect the timetable for a surprisingly long time.'),
    ] },
    { text: '"I\'ll manage."', flag: 'f_a_manage', reply: [
      T('You\'ll ring me before you manage anything. That\'s not a request.'), K('neutral', '...All right.'),
    ] },
  ]),
  R('Here.'),
  N('One melon bread, slightly flattened.'),
  R('You can have one. I\'m keeping the other. So you only need to buy one now.'),
  K('shocked', '...'),
  K('sad', 'Okay.'),
  N('He gets on. He takes a window seat on the sea side, then moves to the other side, where he can see them.'),
  N('Riku runs alongside as far as the red light. Then there is only the road.'),
  N('The photograph is in his shirt pocket. A girl, a station sign, one sock down.'),
  K('serious', 'Tokyo. Who sent you, and what do they get out of it?'),
]);
cut('town', [5, 10], 'TOKYO', []);

export const ACE_INTRO = { id: 'i_ace', chapter: 'intro', track: 'own', cast, steps: SEQ };
