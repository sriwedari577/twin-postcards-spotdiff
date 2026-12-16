# Twin Postcards — Spot 8 Differences in 7 Hand-Painted Places

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sriwedari577/twin-postcards-spotdiff/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sriwedari577/twin-postcards-spotdiff/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Two postcards of the same place sit side by side — but 8 sneaky changes
hide in the right-hand one. A lighthouse swaps its stripes, a quay cat
turns black, a treasure chest slams shut. Ring every change before the
clock and your five hearts run out.

## The seven places

1. **Harbour Morning** (180s) — lighthouse, sailboats, a fishing cat
2. **Market Square** (170s) — stalls, bunting, a clock tower, a dog
3. **The Corner Bakery** (165s) — bread shelves, cakes, a window cat
4. **Garden Party** (155s) — fountain, picnic blanket, a gnome
5. **Elmwood Platform** (150s) — a train, a conductor, pigeons
6. **The Big Tank** (145s) — a turtle, an octopus, sunken treasure
7. **Cabin in the Snow** (140s) — dusk, a snowman, a visiting fox

56 differences in all. Later places give you less time, and every scene
earns up to three stars.

## How to play

- **Click either picture** to ring a change — found rings appear on both.
- Wrong clicks cost a heart; five mistakes (or an empty clock) end the hunt,
  and the missed changes are revealed with dashed rings.
- **H / HINT** pulses a ring around one hiding change (−10 seconds, 3 per place).
- **F / FLICKER** blinks the right picture between versions so changes pop.
- Keyboard: **arrow keys** move the magnifier ring, **Tab** swaps picture,
  **Enter** marks, **1–7** jump to a place, **R** restarts, **M** mutes.
- Streaks of finds earn bonus points; leftover time converts to score.
- Sounds are synthesized live with WebAudio — no audio files, no network.

## Run it

Static files, no build step, fully offline:

```sh
node serve.ts          # then open http://localhost:8080
```

Useful URLs: `?seed=42` (deterministic hints), `?scene=4` (start at a place),
`?shot=start|play|garden|end` (frozen screenshot poses).

## Verify it

```sh
node selftest.mjs      # 50 checks: diff geometry, full campaign, rules
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in bundle + dossier
```

## Layout

- `game/index.html` + `game/src/` — the game (one job per file:
  `paint-kit.js` brushes, seven `scene-*.js` paintings, `game-state.js`
  rules, `render-board.js` board, `audio.js` synth, `shots.js` poses,
  `main.js` input wiring)
- `main.ts` — copies `game/` + `screenshots/` out and writes `dossier.json`
- `vendor/makefun-game.ts` — the kit library, unchanged
- `screenshots/` — four real renders, cover first
- `LICENSE` — MIT

Original art, names and sounds, drawn from scratch with canvas primitives.
