# PHANTOM PROTOCOL: Crimson Mask

A 3D phantom-thief heist RPG for the browser: sneak through a Palace, ambush its Shadows, and fight them in stylish turn-based battles. Play solo with a crew of four, team up with up to 3 friends, or settle things 1v1 in the Back-Room Duel.

**Play:** <https://gwdtheguy.github.io/Cheap-knockoff-games/phantom-protocol/>

## How it plays

- **The Palace.** Sneak through the first Palace, the Gilded Academy of Pride: Entrance Hall, Hall of Honors, Grand Auditorium, Portrait Corridor, Archive Vault, Detention Kitchens and a Safe Room. Shadows patrol with a vision cone. Stay out of sight, slide into cover, dodge the laser grids and keep the **ALERT** meter down. Strongboxes hold yen (¥) and items, and the Safe Room heals the party, runs a shop and lets you equip Spirits. Headmaster Vane, the Ruler, waits on the Throne of Pride.
- **Ambush.** Sneak up behind a Shadow and press **F** / X / □ for Player Advantage: the whole party moves first. If a Shadow spots you first, it gets Enemy Advantage instead.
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
3. **Co-op raid (2 to 4 players):** everyone explores the same Palace. When anyone starts a fight, every party member within about 22 m is pulled into the same battle. Each human controls their own thief, AI companions fill the empty seats (any player can change their Tactics), and a Pass can hand the turn to another human.
4. **Back-Room Duel:** pick BACK-ROOM DUEL before hosting. The first player to join is the opponent. Both thieves fight at level 10.

The host's browser runs the game rules and the guards, so the host should stay connected for the whole session.

## Controls

The on-screen button icons switch automatically between keyboard, Xbox and PlayStation layouts. To lock them to one layout, open **Settings** in the pause menu and pick Auto, PlayStation, Xbox or Keyboard. Sticks use a 0.18 radial deadzone.

| Action | Keyboard / mouse | Xbox | PlayStation |
|---|---|---|---|
| Move / camera | WASD / mouse (click to lock the pointer) | Left / right stick | Left / right stick |
| Dash | Shift | RT / LS click | R2 / L3 |
| Jump | Space | Y | △ |
| Take cover | C | B | ○ |
| Ambush | F | X | □ |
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
- `assets/models/wraith.glb`: Hall Monitor and Grade Wraith.
- `assets/models/hound.glb`: Ink Hound.
- `assets/models/robot.glb`: Prefect Unit and Headmaster Vane.

## Credits

The game design, code, characters, UI, music (procedural acid jazz) and sound effects are original. Three.js and PeerJS are MIT-licensed.

All 3D models are CC0 (public domain). They were trimmed to the animations the game uses and re-exported in Blender:

- `thief.glb` and `wraith.glb`: from the *Zombie Apocalypse Kit* by [Quaternius](https://quaternius.com)
- `hound.glb`: from the *Ultimate Animated Animal Pack* by [Quaternius](https://quaternius.com)
- `robot.glb`: *RobotExpressive* by Tomás Laulhé ([Quaternius](https://quaternius.com)), from the [three.js examples](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/RobotExpressive)

This is an original game inspired by the stylish phantom-thief JRPG genre. It does not use any other game's names, characters, art or music.
