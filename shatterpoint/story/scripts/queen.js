// ⛔ SPOILERS ⛔ QUEEN's introduction. Do not read this file if you want to play the game.

const Q = (face, text, extra) => ({ who: 'QUEEN', face, text, ...extra });
const M = (text, extra) => ({ who: 'Mum', text, ...extra });
const O = (text, extra) => ({ who: 'Nao', text, ...extra });
const E = (text, extra) => ({ who: 'Endo', text, ...extra });
const N = (text, extra) => ({ text, ...extra });
const pick = (face, text, choices) => Q(face, text, { choices });

const cast = {
  rei: { name: 'Mum', h: 1.68, model: 'woman', tint: 0xe8d8c0 },
  nao: { name: 'Nao', h: 1.6, model: 'woman', tint: 0xf0a0b8 },
  endo: { name: 'Endo', h: 1.78, model: 'civ', tint: 0x565a66 },
};

const at = (map, npc, x, y, extra) => ({ map, npc, id: (extra && extra.id) || npc, at: [x, y], ...extra });
const look = (map, id, x, y, label, talk, extra) => ({ map, id, at: [x, y], label, talk, ...extra });

// ---- the flat
const photos = look('st_q1', 'q1_photos', 8, 1.2, 'LOOK AT THE FRAMES', [
  N('Nine framed covers, hung level to the millimetre. The earliest is from when she was eight.'),
  Q('neutral', 'Nothing before eight. Mum says the old camera broke.'),
]);
const notebook = look('st_q1', 'q1_note', 3.2, 1.1, 'READ THE NOTEBOOK', [
  N('A small black notebook with an elastic band. Every line is dated.'),
  N('"Laughed at my own joke first — Nao liked it." "Said I was tired — people were nicer." "Do not mention the car."'),
  Q('worried', '...Why did I write that last one?'),
]);
const phone = look('st_q1', 'q1_phone', 1.4, 2, 'ANSWER YOUR MESSAGES', [
  N('Forty unread. Three of them matter.'),
  N('A girl from class: "are you really moving?? i cried"'),
  pick('neutral', 'Which Mika answers her?', [
    { text: 'The warm one', flag: 'f_q_warm', reply: [Q('happy', '"don\'t cry!! you\'ll make me cry. call me whenever."'), N('Delivered. Her face did not move at all while she typed it.')] },
    { text: 'The honest one', flag: 'f_q_true', reply: [Q('neutral', '"yeah. i\'m nervous actually."'), N('The reply takes a long time. "...oh. i didn\'t know you did that."')] },
  ]),
  N('Her agent: "Follower numbers look soft. Anything you want to tell me?"'),
  Q('worried', 'Nothing at all.'),
], { y: 1.4 });
const swingScar = look('st_q1', 'q1_mirror', 3.3, 2, 'CHECK THE MIRROR', [
  N('She lifts her fringe. A thin white line runs along the hairline, neat as a seam.'),
  Q('neutral', 'The swing in the park. I was seven.'),
  N('She has told this story so often that she can see the swing. It is red. The park near them has never had a red swing.'),
]);
const reiHome = at('st_q1', 'rei', 7, 6.6, {
  talk: [
    M('I\'ve packed your winter things on top. Don\'t unpack them, you\'ll never fold them back.'),
    Q('confident', 'It\'s Tokyo, Mum. They have shops.'),
    M('They have a lot of things in Tokyo.'),
  ],
  again: [M('On top. Winter things.')],
});

// ---- the studio
const endoStudio = at('st_q2', 'endo', 3, 3.6, {});
const naoStudio = at('st_q2', 'nao', 7.4, 2.2, {
  talk: [
    O('You look unreal today. Seriously. I hate you.'),
    Q('happy', 'You love me.'),
    O('Obviously. Can I get a picture? Just us. For the farewell post.'),
    N('Nao holds the phone high and tilts her own good side toward it. She does not check Mika\'s.'),
  ],
  again: [O('Go, go, he\'s waiting.')],
});
const laptop = look('st_q2', 'q2_laptop', 8.2, 3, 'LOOK AT THE LAPTOP', [
  N('Her own profile, open on the studio laptop. Eighty thousand and four hundred.'),
  N('She knows how many of those she paid for, to the hundred. She looks at the number the way other people look at a bruise.'),
  Q('worried', 'Close the tab. Close the tab.'),
], { y: 1.6 });
const contact = look('st_q2', 'q2_sheet', 5, 1.2, 'LOOK AT THE CONTACT SHEET', [
  N('Last year\'s shoot, thirty-six small Mikas. In thirty-five she is dazzling.'),
  N('In one she was caught between poses, looking off to the side, perfectly blank. Someone has crossed it out in red.'),
  Q('neutral', '...That one\'s the only one I recognise.'),
], { y: 1.8 });

// ---- the arcade
const naoParty = at('st_q3', 'nao', 2.4, 1.6, {});
const reiStation = at('st_q3', 'rei', 11, 7.4, {
  talk: [
    M('Lunch is in the blue bag. Eat the vegetables first, you won\'t after.'),
    M('There\'s still time to change your mind. I\'m only saying.'),
    Q('neutral', 'You\'re only saying it for the ninth time.'),
  ],
  again: [M('Blue bag.')],
});
const board = look('st_q3', 'q3_board', 8, 7.2, 'READ THE DEPARTURES', [
  N('Shinkansen for Tokyo, 09:12. Platform one. On time, like everything her mother books.'),
], { y: 2.4 });
const taxi = look('st_q3', 'q3_car', 12.4, 4.6, 'LOOK AT THE TAXI', [
  N('The driver has the front passenger seat pushed forward and empty.'),
  Q('worried', 'I\'ll walk. It\'s not far. I like walking.'),
  N('It is two kilometres, in these shoes.'),
], { y: 2.2 });

const SEQ = [];
const step = (type, data) => SEQ.push({ id: 'i_queen_' + (101 + SEQ.length), type, ...data });
const say = (map, lines, scene) => step('dialogue', { map, lines, ...(scene && { scene }) });
const go = (map, cell, text, press, scene) => step('goto', { map, objective: { id: 'o_i_queen_' + (101 + SEQ.length), text }, dest: { cell }, ...(press && { press }), ...(scene && { scene }) });
const cut = (map, cell, title, scene) => step('transition', { map, to: { cell }, ...(title && { title }), ...(scene && { scene }) });

// ================= DAY 1: home
const home = [reiHome, photos, notebook, phone, swingScar];
say('st_q1', [
  N('Kobe. A flat on the ninth floor that smells of hair spray and miso. The suitcases by the door have been open for three days.'),
  M('Mika. Dinner. And chin up when you walk, you\'re walking like a student.'),
  Q('confident', 'I am a student.'),
  M('Not on stairs, you aren\'t. Somebody always has a phone.'),
  N('Her mother used to be on posters. She still sits as though one might be taken of her.'),
  Q('neutral', 'The school sent the uniform measurements again.'),
  M('The school sends a great deal. For a place that came looking for us.'),
  pick('neutral', 'Mum is straightening chopsticks that are already straight.', [
    { text: '"You don\'t want me to go."', flag: 'f_q_blunt', reply: [
      M('I want you to be looked after.'), Q('neutral', 'That\'s not what I said.'), M('No. It\'s what I said.'),
    ] },
    { text: '"I\'ll call every night, promise."', flag: 'f_q_soothe', reply: [
      M('You\'re doing the voice.'), Q('embarrassed', 'What voice?'), M('The one you use on sponsors. I taught it to you, darling. Don\'t spend it on me.'),
    ] },
  ]),
  M('Shoot on Wednesday. Endo wants your hair off your face.'),
  Q('worried', 'The scar shows if it\'s off my face.'),
  M('Then we\'ll cover the scar.'),
  N('She says it before Mika has finished, in exactly the tone of someone who has been waiting years to say it.'),
  Q('neutral', '...Which swing was it? The red one?'),
  M('The red one. Eat.'),
], home);
go('st_q1', [2, 1.8], 'GO TO YOUR ROOM', 'SHUT THE DOOR', home);
say('st_q1', [
  N('Door shut. The face she has been wearing since breakfast comes off like a contact lens.'),
  Q('neutral', 'Hoshimi Academy. Full scholarship. For "outstanding public presence".'),
  Q('neutral', 'That\'s not a thing. Nobody gives money for that.'),
  N('Her phone buzzes. Nao: "party friday!! the whole group. you HAVE to come, it\'s for you."'),
  Q('confident', 'Of course it is.'),
], home);

// ================= DAY 3: the studio
step('day', { day: 3 });
const studio = [endoStudio, naoStudio, laptop, contact];
cut('st_q2', [8, 5], 'WEDNESDAY — STUDIO', studio);
say('st_q2', [
  N('White floor, pink paper, two lamps like small suns.'),
  E('Sorel! You\'re four minutes early. Suspicious. What have you done?'),
  Q('happy', 'Nothing yet.'),
  E('Spring campaign. Three frames. I don\'t want pretty, I\'ve got drawers of pretty. Go and stand on the mark.'),
], studio);
go('st_q2', [3, 1.8], 'STAND ON THE MARK', 'TAKE YOUR PLACE', studio);
say('st_q2', [
  E('First frame. "A girl hears good news."'),
  pick('confident', 'The shutter waits.', [
    { text: 'Hand to mouth, wide eyes', flag: 'f_q_p1a', reply: [E('Catalogue. Fine. I could have got that from a mannequin with a good agent.'), Q('embarrassed', 'Rude.')] },
    { text: 'Let it arrive slowly', flag: 'f_q_p1b', reply: [E('Oh. There. She doesn\'t believe it yet. Keep that.')] },
  ]),
  E('Second. "A girl waits for someone who is late."'),
  pick('neutral', '...', [
    { text: 'Check an invisible watch, pout', flag: 'f_q_p2a', reply: [E('Cute. Sells socks.')] },
    { text: 'Stand still and watch the door', flag: 'f_q_p2b', reply: [E('...'), E('You\'ve done that one for real, haven\'t you.'), Q('neutral', 'Everyone has.')] },
  ]),
  E('Third. And this is the one they\'re paying for. "A girl on a drive with her mother. Window down. Happy."'),
  N('An assistant pushes a car seat on a little stand into the light. Just the seat. The belt hangs from it, buckle swinging.'),
  Q('worried', 'On that?'),
  E('Sit, buckle up, laugh into the wind. Easy.'),
  N('The fan starts. The buckle clicks against the frame. It smells, impossibly, of rain and something sweet and sharp.'),
  Q('worried', 'Endo. Can we do it standing?'),
  E('It\'s a car advert, love.'),
  pick('worried', 'Everyone is looking. Nao has her phone up.', [
    { text: 'Sit down. Smile through it.', flag: 'f_q_sit', reply: [
      N('She sits. She laughs into the wind. Her hand finds the belt and does not let go of it until the lamps go off.'),
      E('Gorgeous. Terrifying, but gorgeous.'),
    ] },
    { text: '"No. Not the seat."', flag: 'f_q_refuse', reply: [
      N('Nobody in the room has heard her say it before. Including her.'),
      E('...Right. Right, lose the seat. Stand by the paper. We\'ll tell them it\'s a bus stop.'),
    ] },
  ]),
  E('That\'s us. Drink some water. You went a funny colour.'),
], studio);
go('st_q2', [7.4, 2.8], 'FIND NAO BEFORE YOU LEAVE', 'TALK TO NAO', studio);
say('st_q2', [
  O('What was that with the chair?'),
  Q('confident', 'I didn\'t like the angle.'),
  O('Sure. Hey, send me your analytics screen? I want to see what a real one looks like.'),
  pick('worried', 'Nao smiles. It is a very good smile. Mika would know.', [
    { text: '"Later."', flag: 'f_q_later', reply: [O('Later, later. You and your later.')] },
    { text: 'Show her, quickly, and take it back', flag: 'f_q_show', reply: [N('Four seconds. Nao is a fast reader.'), O('Wow. So many new ones in one night.')] },
  ]),
  O('Friday. Seven. Wear the blue thing.'),
], studio);

// ================= DAY 5: the party
step('day', { day: 5 });
const party = [naoParty, at('st_q3', 'endo', 4, 1.6, { talk: [E('I was promised cake. If anyone asks, I\'m twenty-five and nobody\'s uncle.')], again: [E('Cake.')] }), taxi];
cut('st_q3', [3, 5], 'FRIDAY — ARCADE CAFÉ', party);
go('st_q3', [3, 2.2], 'GO INTO YOUR PARTY', 'OPEN THE DOOR', party);
say('st_q3', [
  N('Paper flowers. A cake with her face on it in edible ink, slightly stretched.'),
  O('She\'s here! Everyone! The Tokyo girl!'),
  Q('happy', 'Stop it. You made a cake of my head.'),
  N('Nine people. She knows what each of them likes about her. It takes some concentration to be all of it at once.'),
  O('I made a little something too. A memory video. Look at the big screen.'),
  N('Photographs, music, birthdays. Then the music stops and it is a spreadsheet.'),
  N('Her follower count, by week. A column labelled "bought". A receipt with her initials.'),
  O('Oh my gosh. Wrong file.'),
  N('It is not the wrong file. She has not looked at the screen once. She is looking at Mika.'),
  Q('worried', '...'),
  N('Nine faces turn. Somebody laughs and stops. This is the part where she is supposed to do something.'),
  pick('worried', 'What does Mika do?', [
    { text: 'Laugh. Make it a bit.', flag: 'f_q_laugh', reply: [
      Q('happy', 'Wait, you found my receipts? I wanted an audience that never leaves early.'),
      N('They roar. It is the best thing she has done all year. Nao\'s smile stays exactly where it was and stops working.'),
      Q('neutral', '(There. Saved. Why do I feel sick?)'),
    ] },
    { text: 'Lie. Calmly.', flag: 'f_q_liar', reply: [
      Q('confident', 'The agency runs promotions. Everyone\'s does. You\'d know, if you had one.'),
      N('It lands like a slap. Half of them believe her. The other half look at their cake.'),
      O('...Wow. Okay.'),
    ] },
    { text: 'Tell the truth.', flag: 'f_q_truth', reply: [
      Q('neutral', 'Yes. I bought them. It was going down and I didn\'t know what I was if it went down.'),
      N('Silence. No one knows what to do with it; she has never given them anything like this before.'),
      O('You\'re supposed to cry or something.'),
      Q('neutral', 'You planned for crying?'),
      N('Nao looks away first.'),
    ] },
  ]),
], party);
go('st_q3', [3, 4.6], 'GET OUTSIDE', 'STEP INTO THE STREET', [naoParty, taxi]);
say('st_q3', [
  N('The arcade shutters are half down. Her ears are ringing.'),
  O('Mika. Wait.'),
  Q('angry', 'You had a slide prepared.'),
  O('You were leaving! You didn\'t even tell me yourself. Your mum told mine.'),
  Q('neutral', '...'),
  O('Three years. Did you like me, or did you just know what I wanted to hear?'),
  pick('worried', 'It is the first question tonight she has no role for.', [
    { text: '"I don\'t know how to tell the difference."', flag: 'f_q_dunno', reply: [
      O('...That\'s the worst thing you could have said.'), Q('neutral', 'It\'s the only one I haven\'t practised.'),
      N('Nao pulls her sleeves over her hands. "Text me when you get there," she says to the pavement. "Or don\'t."'),
    ] },
    { text: '"I liked you. I still do."', flag: 'f_q_liked', reply: [
      O('You\'re doing the voice.'), Q('embarrassed', 'I\'m really not.'), N('Nao looks at her for a long time, trying to hear it.'),
      O('...Okay. Maybe you\'re not.'),
    ] },
  ]),
], [naoParty, taxi]);
go('st_q3', [12.4, 4.6], 'GET HOME', 'HAIL THE TAXI', [taxi]);
say('st_q3', [
  N('She gets in the back, on the left, behind the empty seat. She always does. Tonight she notices that she always does.'),
  N('The shopfronts slide past. Her own face rides along in the window.'),
  N('Then it is a smaller face. A child, a white bandage round her head, mouth shut tight.'),
  Q('worried', 'Stop the car.'),
  N('The child in the glass puts one finger to her lips. Somewhere very far away, a voice whispers a number: "four."'),
  Q('worried', 'Stop the car, please. Stop it!'),
], [taxi]);

// ================= DAY 6: the question
step('day', { day: 6 });
const night = [at('st_q1', 'rei', 6.4, 1.6, {}), photos, notebook, swingScar];
cut('st_q1', [2, 4], 'AFTER MIDNIGHT', night);
say('st_q1', [
  N('One lamp. Mum is asleep upright on the sofa in her good blouse, having waited up. There is a glass of barley tea sweating beside her.'),
  N('It has been barley tea, and only barley tea, for as long as Mika can remember.'),
  Q('neutral', 'The albums are in her dressing room.'),
], night);
const albums = [at('st_q1', 'rei', 6.4, 1.6, {}), look('st_q1', 'q1_swing', 1.4, 7, 'LOOK AT THE PARK PHOTO', [
  N('The park near the old house. A slide, a sandpit, a bench. No swing. No place where a swing was.'),
])];
go('st_q1', [2.2, 6.7], 'SEARCH THE DRESSING ROOM', 'OPEN THE BOTTOM DRAWER', albums);
say('st_q1', [
  N('Tax folders. Old contracts. Under them, a flat envelope with no label.'),
  N('Inside: a hospital wristband, tiny. The ink has gone brown. SOREL M. — a number, 4-04 — and a clinic name that has been scratched off with a fingernail.'),
  Q('worried', 'Four.'),
  N('Behind her, the floorboard that always creaks, creaks.'),
  M('Put that down.'),
  Q('angry', 'What is it?'),
  M('You had a fever. They kept you in overnight.'),
  Q('neutral', 'You didn\'t say "what\'s what". You didn\'t even look at it.'),
  N('Her mother is very good. For a whole second nothing shows at all. Mika watches her find the next line and recognises, with horror, exactly how it is done.'),
  M('You fell off a swing.'),
  pick('angry', 'The same line. The same breath before it.', [
    { text: '"There was no swing."', flag: 'f_q_noswing', reply: [
      M('...'), M('There was a summer you didn\'t speak, Mika. Not one word. Now you speak. I will not apologise for the swing.'),
      Q('worried', 'What did I stop speaking about?'),
      N('Rei takes the envelope very gently out of her fingers. Her own hand is shaking so badly that the wristband rattles.'),
    ] },
    { text: '"Rehearse it again. I almost believed you."', flag: 'f_q_cruel', reply: [
      N('It hits harder than she meant. Her mother sits down on the floor in her good blouse, all at once, like a dropped coat.'),
      M('Yes. I have rehearsed it. Ten years.'),
      Q('worried', 'Mum...'),
    ] },
  ]),
  M('Don\'t go to Tokyo.'),
  Q('neutral', 'Is that where it was?'),
  N('No answer. That is an answer.'),
], albums);

// ================= DAY 7: platform one
step('day', { day: 7 });
const leaving = [reiStation, board, at('st_q3', 'nao', 5.4, 7.6, {
  talk: [
    O('I\'m not here. I was buying a magazine.'),
    Q('confident', 'The kiosk\'s the other way.'),
    O('...Shut up. Here. It\'s the picture from the studio.'),
    N('Not the one Nao posted. The one just after, when neither of them was ready. They both look slightly stupid. They look happy.'),
  ],
  again: [O('Don\'t make it a thing.')],
})];
cut('st_q3', [1.5, 7.4], 'MONDAY — PLATFORM ONE', leaving);
say('st_q3', [
  N('Nine o\'clock. Wind off the tracks. Her mother has not slept and has applied her face with great precision.'),
  N('There is time to say goodbye properly, if anyone knows how.'),
], leaving);
go('st_q3', [10.2, 7.4], 'GO TO YOUR MOTHER', 'SAY GOODBYE', leaving);
say('st_q3', [
  M('I could ring the school. Say you\'re ill.'),
  Q('neutral', 'You could. You won\'t. You need the money.'),
  M('...Yes. I do.'),
  N('It may be the first plain sentence they have exchanged since the weekend.'),
  M('Are you going to look for it?'),
  pick('neutral', 'The train is sliding in, white and very long.', [
    { text: '"Yes. And I\'ll tell you what I find."', flag: 'f_q_tell', reply: [
      M('I know what you\'ll find.'), Q('neutral', 'Then you can tell me first. Whenever you like.'),
    ] },
    { text: '"I haven\'t decided."', flag: 'f_q_undecided', reply: [M('Liar.'), Q('confident', 'Learned from the best.')] },
    { text: '"Come with me."', flag: 'f_q_come', reply: [
      M('...'), M('If I go back there I won\'t be able to stand up, darling. And somebody has to answer your emails.'),
    ] },
  ]),
  N('She takes the notebook out, finds the next empty line, and holds the pencil over it.'),
  Q('neutral', 'What people like about me.'),
  N('For once nothing comes. She snaps the band shut with the line still empty.'),
  N('She takes her seat by the window. The doors close.'),
  N('Her mother does not wave. She walks beside the carriage, then walks faster, in heels, mouth moving, saying something that the glass keeps for itself.'),
  Q('worried', '...What? Mum, I can\'t hear you.'),
  N('Then the platform ends.'),
  Q('neutral', 'Four-oh-four. Fine. Let\'s see who in Tokyo has been rehearsing.'),
], leaving);
cut('town', [5, 10], 'TOKYO', []);

export const QUEEN_INTRO = { id: 'i_queen', chapter: 'intro', track: 'own', cast, steps: SEQ };
