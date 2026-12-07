# SHATTERPOINT

A 3D heist RPG for the browser: live a student's week in Lanternside, sneak through a Palace, ambush its Shadows, and fight them in stylish turn-based battles. Play solo with a crew of four, team up with up to 3 friends, or settle things 1v1 in the Back-Room Duel.

**Play:** <https://gwdtheguy.github.io/Cheap-knockoff-games/phantom-protocol/>

## How it plays

- **Daily Life in Lanternside.** The game starts in town: a rooftop hideout, Classroom 2-B, the old gym, the school courtyard, Lantern Street, the Night Owl Cafe, a workshop, a clinic and the Mirror Room. A calendar (top left) counts days and two time slots: after school (daytime at weekends) and evening. Glowing markers are things to do, and each one uses up a slot:
  - **Activities** raise your five social stats (smarts, courage, craft, empathy, charm): study (after school only), train, build gear (makes Lockpicks, later Flash Bombs and Exit Charms), volunteer at the clinic (lifts the crew's mood) or work a cafe shift (evenings, pays yen). Weekends give a bonus.
  - **Bonds.** Your three crewmates keep their own weekly schedules around town. Hang out with them to raise their Bond Rank (up to 7). Each rank unlocks a battle perk (Pass Boost, Cover, Follow-up, a Bond Skill, Endure), and some ranks need one of your social stats first. Good answers lift their mood. The Safe Room's BONDS tab shows ranks, moods, fatigue and where to find everyone.
  - **Requests.** The board on Lantern Street has jobs from people in town: hunt specific Shadows in the Undertrack or the Spire for yen and items.
  - **The Mirror Room.** Fuse two Spirits into a stronger one. The result can't be above your strongest thief's level.
  - A trip to a Palace or dungeon uses up the slot you come home in and tires the crew. Sleep at the hideout (CALL IT A NIGHT) to start a new day and clear fatigue.
- **Team Vote.** Before any Palace or dungeon run the crew votes. AI crewmates vote no when they're exhausted, sulking or under-levelled, and say why. Majority wins, a tie goes to the leader, and the leader can overrule a no at a cost to the crew's mood. In co-op every player votes from their own screen; no answer within 15 seconds counts as yes.
- **Three Palaces.** The Gilded Academy of Pride (Ruler Lv6), the Neon Casino of Greed (Lv14) and the Clockwork Cathedral of Wrath (Lv24), each unlocked by beating the Ruler before it. Every Palace has a Safe Room (rest, shop, Spirits), a mid-boss guarding a wing, laser grids, strongboxes with yen (¥) and items, and a sealed gate in front of the Ruler's room: find and pull both levers to open it. Beat the Ruler, then steal the Treasure.
- **The Undertrack and the Spire.** Two endless dungeons, laid out fresh every visit from a seed: the Undertrack goes down (24 floors), the Spire goes up (30 floors). A Floor Warden seals the stairs every 4th / 5th floor, and rare Gilded Shades (8% of fights) run away with big EXP if you don't finish them fast. Leave any map at its entrance ring (or the Safe Room's WHERE TO? button) to pick where the crew goes next, including home to Lanternside.
- **Stealth.** Shadows see along a cone on the floor: blue while unaware, yellow **?** while suspicious, red **!** once they've spotted you. Press **C** / B / ○ near a crate, bench or pillar to **Take Cover**. Behind cover you are invisible to any Shadow whose line of sight the cover blocks, but one that walks round the side (flanks you) will still see you. In cover, push the stick toward another piece of cover and press **F** / X / □ to dash to it.
- **Ambush.** From cover, or from behind a Shadow, press **F** / X / □ when **AMBUSH!** shows for Player Advantage: the whole party moves first. If a Shadow spots you first, it gets Enemy Advantage instead.
- **Battles.** Every thief has a **Spirit** (a summoned rebel self with elemental skills), a melee weapon and a gun with limited ammo. Stats are HP, SP, ATK, MAG, DEF, AGI and LUK.
  - **Weak / Resist / Null / Repel / Drain.** Hitting a Weakness or landing a critical knocks the target **Down** and gives you an **EXTRA TURN!**
  - **Pass.** Hand that Extra Turn to a teammate who hasn't acted yet. Each Pass in a chain boosts their damage and healing.
  - **Team Attack.** Knock every Shadow Down and the whole party can pile in at once, with a splash screen.
  - **Negotiation.** Or talk to a downed Shadow instead. Answer its question the way it likes, then ask for its power (it becomes a Spirit you can equip), its yen, or an item.
  - **Ailments and buffs.** Fire can Burn, Ice can Freeze, Electric can Shock. Buffs (▲) and debuffs (▼) last three turns.
  - **Rulers** fight in phases: below a set HP they change their affinities, act twice and call reinforcements.
- **Tactics.** Open **TACTICS** in battle to give each AI-run teammate orders: Act Freely, Full Assault, Heal / Support (heals whoever in the party has the lowest HP%, never over-heals, cures ailments, buffs), Conserve SP, or Direct Commands (you pick their moves). Orders also live in the pause menu's Party screen.
- **Crew.** ACE ♠ (Kai Arata, VESPER: curse and slash), QUEEN ♥ (Mika Sorel, PYRA: fire and wind), JACK ♣ (Jun Okabe, TEMPEST: electric and strike), DEUCE ♦ (Dee Ivers, GLACIA: ice, bless and healing).

## Multiplayer

Peer-to-peer through [PeerJS](https://peerjs.com): no server of your own is needed.

1. One player clicks **HOST**, then shares the 6-letter room code (**COPY CODE**).
2. Friends type the code and click **JOIN RAID**. Each player picks a different thief.
3. **Co-op raid (2 to 4 players):** everyone explores the same map, from Lanternside to the Palaces. The host keeps the calendar: guests see the host's day and can do one activity per time slot. When anyone starts a fight, every party member within about 22 m is pulled into the same battle. Each human controls their own thief, AI companions fill the empty seats (any player can change their Tactics), and a Pass can hand the turn to another human.
4. **Back-Room Duel:** pick BACK-ROOM DUEL before hosting. The first player to join is the opponent. Both characters fight at level 10.

The host's browser runs the game rules and the guards, so the host should stay connected for the whole session.

## Controls

The on-screen button icons switch automatically between keyboard, Xbox and PlayStation layouts. To lock them to one layout, open **Settings** in the pause menu and pick Auto, PlayStation, Xbox or Keyboard. Sticks use a 0.18 radial deadzone.

| Action | Keyboard / mouse | Xbox | PlayStation |
|---|---|---|---|
| Move / camera | WASD / mouse (click to lock the pointer) | Left / right stick | Left / right stick |
| Dash | Shift | RT / LS click | R2 / L3 |
| Jump | Space | Y | △ |
| Take cover / leave cover | C | B | ○ |
| Ambush / dash to the next cover | F | X | □ |
| Open / interact | F or E | A | ✕ |
| Pause menu | Esc | Menu | Options |
| Music on/off | M | View | Share |
| Fullscreen | F11 or the ⛶ button | | |

In battle:

| Command | Keyboard | Xbox | PlayStation |
|---|---|---|---|
| Spirit skills | W | Y | △ |
| Melee | D | B | ○ |
| Gun | A | X | □ |
| Guard | S | A | ✕ |
| Item | Q | LB | L1 |
| Tactics (Pass / orders / Escape) | E | RB | R1 |
| Change target | ← → or Q / E | D-pad / LB / RB | D-pad / L1 / R1 |
| Confirm / back | F or Enter / Esc | A / B | ✕ / ○ |

You can also click a foe to target it.

## Running it locally

The page loads its models with `fetch`, so it must be served over HTTP. Opening the file directly does not work:

```
python -m http.server 8000
```

Then open <http://localhost:8000/phantom-protocol/>. Progress is saved in the browser (localStorage).

## Files

- `index.html`: the whole game (HTML, CSS and a JavaScript module). Three.js 0.160 and PeerJS 1.5.4 load from the jsDelivr CDN.
- `assets/models/thief.glb`: the thief rig with its weapons (knife, pistol, SMG, shotgun, barbed bat). Each crew member is recoloured from it at load time and given a mask, hair and coat tails.
- `assets/maps/town.glb`: Lanternside, the Daily Life hub, built by the same script.
- `assets/models/thief_anims.glb`: the game's own clips for the thief rig, made in Blender by `tools/build_anims.py`: Melee_Attack, Sneak_Cover, Gun_Shot, Cast_Spirit, Take_Damage, Downed and Victory.
- `assets/models/sentinel.glb`, `cardsharp.glb`, `clockwork.glb`: Shadows modelled, rigged and animated in Blender by `tools/build_shadows.py` (Idle, Walk, Run, Melee_Attack, Cast, Take_Damage, Downed, Victory). The marble Sentinel guards the Academy (Prefect Unit, Vice Principal Shade), the Cardsharp works the Casino (Chip Imp, Croupier Wraith, Pit Boss) and the Clockwork serves the Cathedral and the Spire (Gear Acolyte, Clock Knight, The Deacon, Spire Sentry).
- `assets/models/wraith.glb`, `hound.glb`, `robot.glb`: the remaining Shadows and the three Rulers.
- `assets/maps/academy.glb`, `casino.glb`, `cathedral.glb`: the three Palaces, built in Blender from the grids in `tools/ppmaps.js`. Walls, floors, trim, doorways (`door_*`), banners, neon, stained glass and every piece of cover (`cover_*`) are separate named objects; the game reads the `cover_*` boxes for stealth and collision.
- `assets/ui/crest_*.png`, `mask.png`: Palace and dungeon crests for the travel menu and the crew's mask for the title, rendered in Blender by `tools/build_emblems.py`.
- `assets/maps/kit.glb`: floor, wall, cover, pillar and stair pieces for the Undertrack and the Spire, placed by the game with instancing.
- `tools/`: rebuild the maps with `node dump_maps.mjs` then `blender -b --factory-startup --python build_map.py -- _maps.json ../assets/maps`. `node check_maps.mjs` checks that every cell is reachable, that the levers sit outside the sealed gate and that every dungeon floor has a way up. The other scripts take an output folder: `build_shadows.py -- ../assets/models`, `build_anims.py -- ../assets/models ../assets/models` (reads `thief.glb`, writes `thief_anims.glb`) and `build_emblems.py -- ../assets/ui`.

## Credits

The game design, code, characters, maps, UI, music (procedural acid jazz) and sound effects are original. The maps, the three Blender-built Shadows, the thief's extra clips and the UI emblems were generated by the Blender scripts in `tools/`. Three.js and PeerJS are MIT-licensed.

The other 3D models are CC0 (public domain). They were trimmed to the animations the game uses and re-exported in Blender:

- `thief.glb` and `wraith.glb`: from the *Zombie Apocalypse Kit* by [Quaternius](https://quaternius.com)
- `hound.glb`: from the *Ultimate Animated Animal Pack* by [Quaternius](https://quaternius.com)
- `robot.glb`: *RobotExpressive* by Tomás Laulhé ([Quaternius](https://quaternius.com)), from the [three.js examples](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/RobotExpressive)

This is an original game inspired by stylish heist JRPGs. It does not use any other game's names, characters, art or music.

## My Music

Press **ADD SOUND FOLDER** in the lobby (or Settings > MY MUSIC) and choose your folder of songs once. Songs are sorted by file name into places: title screen, town, cafe, safe rooms, Mirror Room, each dungeon, battle, boss and heist complete. They are stored only in your browser: never uploaded, never shared with other players. A folder with `.wav` sound effects works the same way: files are matched to game actions by name.
