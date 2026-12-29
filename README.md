# Hammer & House — a curling duel

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/AKASHUKE/hammer-and-house-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/AKASHUKE/hammer-and-house-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

Entry for the make.fun bounty `best-curling-game-20261228-2125`
("Make the best curling game", $100 across 50 places, closes
2027-01-04T21:25:00Z). Verified free before entering: `entry_fee: null`.

A complete top-down curling match in one static HTML file: you throw the red
stones against an AI house skip throwing yellow, over **4 ends, 8 stones each
per end**, alternating deliveries. No network requests, no libraries, no
assets — every pixel is canvas-drawn and every sound is synthesised with
WebAudio.

## Play

Open `game/index.html` in a desktop browser. That's it — it runs offline.

- **Aim** with the mouse (the dotted line previews the stone's path, curl
  included), fine-tune with `←` / `→`.
- **Weight** (power) with `↑` / `↓` or the mouse wheel — the meter labels
  guard / draw / firm / takeout weight, with a tick at draw weight.
- **Curl** with `A` / `D`: in-turn and out-turn bend the stone sideways, more
  sharply as it slows, just like real ice.
- **Deliver** with the button or `Enter`.
- **Sweep** by holding the mouse button or `Space` while your stone slides:
  the broom comes down, a brush trail streaks the ice behind it, friction
  drops and the line straightens — carry a draw deeper or hold it off a guard.
- `M` toggles sound (stone rumble, collision clacks, scoring chime).

## Rules implemented

- Full sheet markings: hack, hog line, tee line, back line, and the house
  (12-foot, 8-foot, 4-foot rings and the button).
- Stones that fail to cross the hog line, slide through the back, or leave the
  side of the sheet are removed from play.
- Real stone physics: ice friction, curl that grows as the stone slows,
  near-elastic stone-to-stone collisions with spin transfer, guards, raises
  and takeouts all emerge from the simulation.
- Scoring: only the team with the stone closest to the button scores, one
  point per stone nearer than the opponent's best. A blank end scores nobody.
- **Hammer**: the team throwing last each end. The scoring team gives the
  hammer up; a blank end keeps it where it is. The HUD always shows the
  current end, both scores, who holds the hammer (🔨), stones remaining, and
  who is currently counting.
- The AI skip reads the house: it draws to the button, puts up guards, and
  calls takeouts on your counting stone, with human-ish aim and weight error.
- After 4 ends the match is decided; one click starts a fresh match.

Tip: with the hammer, blanking an end on purpose keeps last stone — sometimes
the smartest shot is the one that scores nothing.

## Layout

- `main.ts` — Node 22 entrypoint at the repo root; copies `game/` and
  `screenshots/` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and writes
  `dossier.json` via the vendored make.fun library.
- `game/index.html` — the whole game (HTML/CSS/JS inline, static, offline).
  `?shot=1` … `?shot=4` load preset scenes used for the screenshots.
- `screenshots/` — four real renders of the game (aiming a draw, sweeping
  mid-delivery, a crowded house, match point).
- `vendor/makefun-game.ts` — copied unchanged from the make.fun game kit.
- OSI license: MIT (see `LICENSE`).

## Run the entrypoint locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/game/, out/screenshots/ and out/dossier.json
```
