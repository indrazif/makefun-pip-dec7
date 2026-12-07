# The Fog of Kopi Hill

![bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg) ![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/indrazif/makefun-pip-dec7/rank.svg) ![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/indrazif/makefun-pip-dec7/reward.svg)

An original point and click mystery for the make.fun bounty **[Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000)**.

## The story

It is the night before the Harvest Roast in Kopi Hill, a coffee village in the Javanese highlands. The old roaster Pak Darto went up the trail at dusk to pick the first red cherries, and the *kabut kopi* (the coffee fog) swallowed the path behind him. Ayu, the village courier in a yellow raincoat, has until dawn to find him, so the village can roast together.

Four hand-painted rooms: **Village Square**, **Darto's Roastery**, **Misty Ravine** and **Hilltop Watch Post**. Three characters remember what you have done: Bu Sari at the warung, Bimo the goat boy, and Pak Darto himself.

## Systems

- Verb bar (Look / Take / Use / Talk), with hover labels such as "Use Oil Lamp with Matches"
- Satchel inventory with drawn item icons and item-on-item combining (trail map halves, lamp + matches)
- Branching dialogue trees with portraits; choices unlock from what you have found and who you have met
- A story-driven puzzle chain from the warung to the summit kentongan drum
- Journal with nine objectives that tick off, plus three hidden golden cherries
- Two-step hint system (a nudge first, then the answer), counted in the final stats
- Score, play time, room trail map, chapter title cards and "puzzle solved" toasts
- Autosave and Continue through localStorage, a title screen, a pause menu, and an ending with stats and Play Again
- All art is painted procedurally on canvas; all sound is synthesised with WebAudio. No assets, no network.

## Controls

| Input | Action |
| --- | --- |
| Left click | walk / act with the current verb |
| Right click | look |
| 1 2 3 4 | Look, Take, Use, Talk |
| Tab / Shift+Tab, Enter | cycle hotspots, act on the focused one |
| Space (hold) | reveal every hotspot |
| I | cycle the selected satchel item |
| J / H | journal / hint |
| Arrows or WASD | walk |
| M / Esc | mute / menu (save, quit to title) |

## Screenshots

1. `screenshots/1-cover.jpg`: Village Square, with Bu Sari's dialogue, labelled hotspots, the journal and the satchel
2. `screenshots/2-combine.jpg`: Darto's Roastery, the shed unlocked and "Use Oil Lamp with Matches"
3. `screenshots/3-dialogue.jpg`: Misty Ravine, Bimo's branching dialogue in the fog
4. `screenshots/4-ending.jpg`: the fog lifts, with final stats and Play Again

## Layout

- `game/index.html` + `game/src/`: the game (plain ES modules)
  - `core/`: config, state, rng, game loop
  - `paint/`: brush helpers, characters, portraits, item icons
  - `scenes/`: one file per room (backdrop painting + hotspots)
  - `world/`: rooms, hotspots, walker, scene renderer
  - `systems/`: puzzles, inventory, dialogue, journal, hints, score, save, interactions, feedback
  - `ui/`: HUD, control panel, dialogue box, journal panel, overlays, title, ending, pause menu
  - `input/`: mouse, keyboard, shared commands
  - `audio/synth.js`: WebAudio sound effects
  - `shots.js`: deterministic screenshot states (`?shot=cover|combine|dialogue|ending`)
- `main.ts`: copies `game/` and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json`
- `vendor/makefun-game.ts`: the kit's dossier library, unchanged

Play locally by serving `game/` with any static server and opening it in desktop Chrome.

## License

MIT
