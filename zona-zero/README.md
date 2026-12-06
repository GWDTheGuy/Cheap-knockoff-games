# ZONA ZERO: Chernobog

A hardcore open-world survival game that runs in the browser. You wash up on the coast of a quarantined Eastern-European region. Scavenge, craft, treat your wounds and stay out of sight of the infected, alone or with friends over peer-to-peer co-op.

It is an original game: its own map, towns, items, weapons and characters. It ships as **one `index.html` file** plus a few optional CC0 model files in `assets/`. There is no build step, and every texture and sound is generated in code.

- **Engine:** [Three.js](https://threejs.org/) r160 (ES module import map, jsDelivr CDN)
- **Networking:** [PeerJS](https://peerjs.com/) 1.5.4 (WebRTC, loaded only when you host or join)
- **Assets:** none. Textures are drawn on canvas and audio is synthesized with the Web Audio API.

**Play now:** <https://gwdtheguy.github.io/Cheap-knockoff-games/zona-zero/>

---

## Play locally

ES modules do not load from `file://`, so serve the folder over HTTP:

```powershell
python -m http.server 8123
```

Then open <http://localhost:8123>. Any static server works, for example `npx serve`.

## Deploy to GitHub Pages

This copy already lives in the `zona-zero/` folder of a repository with Pages turned on. To host it in a repository of your own:

1. Commit `index.html` (and this README) to the root of a GitHub repository:
   ```powershell
   git add index.html README.md
   ```
   ```powershell
   git commit -m "Add ZONA ZERO: Chernobog"
   ```
   ```powershell
   git push
   ```
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Pick your branch (e.g. `main`) and the `/ (root)` folder, then click **Save**.
4. After a minute the game is live at `https://<your-user>.github.io/<repo>/`.

GitHub Pages serves over HTTPS, which WebRTC, fullscreen, pointer lock and the clipboard all need. The game needs no other files.

### Multiplayer

1. One player clicks **Host Session**. A 6-character room code appears; **Copy** puts it on the clipboard.
2. The host clicks **Deploy** to enter the world.
3. Friends type the code and click **Join**, or open `…/index.html?join=CODE` to have it filled in.

The host is authoritative for loot, zombies, wildlife, fires and weather. Clients rebuild the identical world from the host's seed and receive state snapshots, and remote players are interpolated. Text chat is proximity-based (about 60 m), and nametags show within 25 m.

Signalling goes through the free public PeerJS server. Game traffic then flows peer-to-peer over WebRTC, so a few very strict NATs or corporate networks may block joining.

---

## Controls

The on-screen prompts switch automatically between keyboard/mouse, Xbox and PlayStation glyphs, depending on which device you used last. Analog sticks use a 0.15 radial deadzone.

| Action | Keyboard / Mouse | Controller (Xbox / PlayStation) |
|---|---|---|
| Move | WASD | Left Stick |
| Sprint | Shift | L3 (toggle) |
| Walk / sneak | X (toggle) | Slight stick tilt |
| Crouch | C | B / ○ |
| Jump | Space | A / ✕ |
| Look / aim | Mouse | Right Stick |
| 1st / 3rd person | V | R3 |
| Fire / melee | Left mouse | RT / R2 |
| Aim down sights / block | Right mouse | LT / L2 |
| Interact / loot | F | X / □ |
| Reload | R | Hold X / □ |
| Cycle weapons | 1–4, H, mouse wheel | Y / △ |
| Inventory | Tab | Menu / Options |
| Map + Route Planner | M | D-Pad Up |
| Quick bandage | B | D-Pad Down |
| Quickbar cycle / use | Q / G | D-Pad Left/Right / RB |
| Flashlight / glowstick | L | LB / L1 |
| Proximity chat | Enter | keyboard only |
| Fullscreen | F11 or the ⛶ button | Pause menu → Toggle Fullscreen |
| Pause / settings | Esc | View / Share |

In menus, the D-pad or left stick moves the focus, A / ✕ selects, X / □ is the secondary action and B / ○ goes back. On the map, the right stick pans and the triggers zoom.

The mouse is captured while you play and released whenever a menu, the inventory or the map is open. Click the game to capture it again.

---

## Survival guide

- **Vitals:** Health, Blood, Food, Water and Body Temperature. Low blood drains the colour from your vision. Hunger and thirst slowly drain health.
- **Status effects:**
  - Bleeding cuts: bandage them, or use rags as a weaker fix.
  - Broken legs: craft or find a splint.
  - Hypothermia: rain and swimming make you wet. Dry off by a campfire and wear warmer clothes.
  - Shock and unconsciousness: saline helps you recover.
- **Inventory** has three columns: **Vicinity** (the ground near you), **Equipment** (clothing and backpack slots) and **Crafting / inspect**. Drag items between them, or drag one item onto another to combine them. The heavier your load, the lower your maximum stamina.
- **Weapons:** melee weapons, plus the PM-73 pistol, IZH-43 shotgun, SKS-56 and KA-74. Guns have magazines or internal loading, ammo types, recoil, bullet drop and aim-down-sights.
- **Crafting:**
  - Hand drill kit, to light a fire without matches
  - Improvised splint
  - Courier bag and improvised backpack
  - Short sticks, split from a long stick
  - Rags, cut from spare clothing
  - Campfire, for cooking and drying
- **Infected:** civilian, police and military types. The stealth meter shows how visible and how loud you are. Gunshots carry far, and one infected that spots you can pull in the others around it.
- **Smart Loot & Crafting Route Planner (M / D-Pad Up):**
  1. Pick a goal, such as Stop Bleeding, Hunter Kit or Improvised Backpack.
  2. The planner checks your inventory and finds the loot still lying in the world, weighted by spawn probability.
  3. It plots an A\* route that avoids infected hot-spots, and avoids them more strongly when you are hurt or low on ammo.
  4. You get a stop-by-stop checklist with distance, stamina and water estimates, plus 3D waypoint markers and a compass bearing.
  5. The route recalculates as things change.
- **Day/night and weather:** nights are dark, so carry a flashlight or glowsticks. Fog and rain roll in over time.

## Settings

The pause menu has mouse and stick sensitivity, invert Y, field of view, shadows on/off, view distance and master volume. Settings and your character's look are saved in `localStorage`.

## Browser support

Use a current Chrome, Edge or Firefox with WebGL2. Safari works for solo play; WebRTC co-op varies by version. On low-end integrated GPUs, turn off shadows and lower the view distance in the pause menu.

## Credits

The game design, code, procedural art and procedural audio are original. Three.js and PeerJS are MIT-licensed and loaded from public CDNs.

The 3D models in `assets/` are by [Quaternius](https://quaternius.com), released under CC0 (public domain), and were trimmed, re-oriented and converted in Blender:

- `weapons.glb`: guns from the *Ultimate Guns Pack*; axe and knife from the *Zombie Apocalypse Kit*
- `deer.glb`, `stag.glb`: from the *Ultimate Animated Animal Pack*

If a model file fails to load, the game falls back to its built-in procedural models.
