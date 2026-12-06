# PHANTOM PROTOCOL: Crimson Mask

A 3D phantom-thief heist RPG for the browser: sneak through the Gilded Hotel, ambush its guards, and fight them in stylish turn-based battles. Play solo with a crew of four, team up with up to 3 friends, or settle things 1v1 in the Back-Room Duel.

**Play:** <https://gwdtheguy.github.io/Cheap-knockoff-games/phantom-protocol/>

## How it plays

- **The heist.** Explore the Gilded Hotel: Grand Lobby, Grand Hall, Ballroom, Portrait Gallery, Wine Cellar, Kitchens and a safe room. Guards patrol with a vision cone. Stay out of sight, slide into cover, dodge the laser grids, and keep the **HEAT** meter down. Strongboxes hold gilt, and the save table in the safe room heals your crew and runs a shop. THE PROPRIETOR waits at the top with the Crimson Mask.
- **Ambush.** Sneak up behind a guard and press **F** to start the fight with the first move. If a guard catches you, they get it instead.
- **Battles.** Every thief has an **Echo** (a summoned alter ego with elemental skills), a melee weapon, and a gun with limited ammo.
  - **ENCORE!** Hit a weakness or land a critical and the target is staggered, and you get another action.
  - **RELAY** Spend that extra action to hand the turn to a teammate who hasn't acted yet. Each relay in a chain boosts damage and healing.
  - **FULL HOUSE** Stagger every foe and the whole crew can finish them in one all-in attack, with a splash screen.
  - **SHAKEDOWN** Or talk to a staggered foe instead. Answer its question the way it likes, then demand its **Echo card** (it joins your deck), its gilt, or an item.
- **Crew.** ACE ♠ (Leader, VESPER: curse and slash), QUEEN ♥ (Acrobat, PYRA: fire and wind), JACK ♣ (Brawler, TEMPEST: electric and strike), DEUCE ♦ (Tactician, GLACIA: ice, healing and buffs).

## Multiplayer

Peer-to-peer through [PeerJS](https://peerjs.com): no server of your own is needed.

1. One player clicks **HOST**, then shares the 6-letter room code (**COPY CODE**).
2. Friends type the code and click **JOIN RAID**. Each player picks a different thief.
3. **Co-op raid (2 to 4 players):** everyone explores the same hotel. When anyone starts a fight, every crew member within about 22 m is pulled into the same battle. Each human controls their own thief, AI companions fill the empty seats, and a RELAY can pass the turn to another human.
4. **Back-Room Duel:** pick BACK-ROOM DUEL before hosting. The first player to join is the opponent. Both thieves fight at level 10.

The host's browser runs the game rules and the guards, so the host should stay connected for the whole session.

## Controls

The on-screen glyphs switch automatically between keyboard, Xbox and PlayStation layouts.

| Action | Keyboard / mouse | Xbox | PlayStation |
|---|---|---|---|
| Move / camera | WASD / mouse (click to lock the pointer) | Left / right stick | Left / right stick |
| Dash | Shift | RT / LS click | R2 / L3 |
| Jump | Space | Y | △ |
| Take cover | C | B | ○ |
| Ambush / open / interact | F | A | ✕ |
| Pause menu | Esc | Menu | Options |
| Music on/off | M | View | Share |
| Fullscreen | F11 or the ⛶ button | | |

In battle:

| Command | Keyboard | Xbox | PlayStation |
|---|---|---|---|
| Echo skills | W | Y | △ |
| Melee | D | B | ○ |
| Gun | A | X | □ |
| Guard | S | A | ✕ |
| Item | Q | LB | L1 |
| Tactics (Relay / Escape) | E | RB | R1 |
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
- `assets/models/wraith.glb`: Hollow Butler and Croupier Wraith.
- `assets/models/hound.glb`: Gilt Hound.
- `assets/models/robot.glb`: Bellhop Unit and THE PROPRIETOR.

## Credits

The game design, code, characters, UI, music (procedural acid jazz) and sound effects are original. Three.js and PeerJS are MIT-licensed.

All 3D models are CC0 (public domain). They were trimmed to the animations the game uses and re-exported in Blender:

- `thief.glb` and `wraith.glb`: from the *Zombie Apocalypse Kit* by [Quaternius](https://quaternius.com)
- `hound.glb`: from the *Ultimate Animated Animal Pack* by [Quaternius](https://quaternius.com)
- `robot.glb`: *RobotExpressive* by Tomás Laulhé ([Quaternius](https://quaternius.com)), from the [three.js examples](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/RobotExpressive)

This is an original game inspired by the stylish phantom-thief JRPG genre. It does not use any other game's names, characters, art or music.
