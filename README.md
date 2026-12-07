# makefun-point-click-game

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Baron0224/makefun-point-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Baron0224/makefun-point-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

Bounty: https://make.fun/bounty/best-point-and-click-game-20261206-2000 — $100, 50 paid, 1st $20.

## What this is

**The Last Light of Gull Rock** — a complete, original point-and-click adventure that plays offline in a desktop browser from static files. You are Wren, the new keeper of Gull Rock lighthouse. The lamp is dark, a storm is coming, and a ship is due before dawn. Oil the lamp, clean the lens, light it.

- 3 scenes: the keeper's cottage, the cliff path, the lamp room.
- 4 collectible items (brass key, oil can, lens cloth, matches) and 4 item-based puzzles, solved from the story, not by combining everything with everything.
- 2 NPCs who remember what you did: Marta, the retired keeper, and a seagull with opinions.
- 1 ending: light the lamp and the ship sees it.
- All art is painted in code on canvas — no image, sound or font files, no network requests.

## How to play

```bash
python3 -m http.server 8080 --directory game
# open http://localhost:8080 in a desktop browser
```

Click things to look, take and use. Click an inventory item, then a hotspot, to use it there. `?shot=start|play|end` presets the game for screenshots.

## Files

- `game/index.html` — the page shell; `game/src/` holds one file per job (config, world data, rendering, input, audio, screenshot states, wiring).
- `main.ts` — entrypoint: copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the kit library.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.
- `screenshots/` — three real renders of the game.
- `shots.json` — the three screenshot states.

## License

MIT — see LICENSE.
