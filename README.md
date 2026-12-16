# Twin Postcards — Spot 10 Differences in 10 Hand-Painted Places

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sriwedari577/twin-postcards-spotdiff/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sriwedari577/twin-postcards-spotdiff/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Two postcards of the same place sit side by side — but 10 sneaky changes
hide in the right-hand one. A lighthouse swaps its stripes, a quay cat
turns black, a treasure chest slams shut, an owl lands on a branch.
Ring every change before the clock and your five hearts run out.

Every place is densely furnished — foreground props, midground characters
and background detail — so the changes hide in a living scene, not on an
empty backdrop. Each change is big and high-contrast: things vanish,
appear, swap colour, shrink, or change state. The paintings are shaded
like gouache on paper: lit tops, deeper feet, soft shadows, brush bands
and a paper grain over every postcard.

## The ten places

1. **Harbour Morning** (200s) — lighthouse, sailboats, a kite, a fishing cat
2. **Market Square** (195s) — stalls, bunting, a clock tower, a market cat
3. **The Corner Bakery** (190s) — bread shelves, cakes, a teapot, a window cat
4. **Garden Party** (185s) — fountain, picnic blanket, a gnome, a hedgehog
5. **Sunny Farmyard** (180s) — barn, windmill, a cow, a tractor, hens
6. **Elmwood Platform** (175s) — a train, a conductor, a hot-air balloon
7. **The Big Tank** (170s) — a turtle, an octopus, a seahorse, sunken treasure
8. **Lantern Lane Fair** (165s) — ferris wheel, lanterns, popcorn, balloons
9. **The Cosy Library** (160s) — bookcases, a fireplace, a globe, a reading cat
10. **Cabin in the Snow** (155s) — aurora, a snowman, a fox, an owl

100 differences in all. Later places give you less time, and every scene
earns up to three stars.

## How to play

- **Click either picture** to ring a change — found rings appear on both.
  Clicking anywhere on a changed element counts, not just its centre.
- Wrong clicks cost a heart; five mistakes (or an empty clock) end the hunt,
  and the missed changes are revealed with dashed rings.
- **H / HINT** pulses a ring around one hiding change (−10 seconds, 3 per place).
- **F / FLICKER** blinks the right picture between versions so changes pop.
- **Z / ZOOM** raises twin magnifier lenses — one over each postcard at the
  same spot, enlarging the original and the changed detail side by side.
  The lenses follow your pointer or keyboard cursor, and clicking through
  the glass rings exactly what you see enlarged.
- Keyboard: **arrow keys** move the magnifier ring, **Tab** swaps picture,
  **Enter** marks, **1–9, 0** jump to a place, **R** restarts, **M** mutes.
- **Combo meter:** chain finds without a miss and the bonus climbs
  (×2 +25, ×3 +50, ×4 +75, ×5+ +100 per find); a miss breaks the chain.
  Leftover time also converts to score.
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
node selftest.mjs      # 97 checks: diff geometry, campaign, combo, zoom
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in bundle + dossier
```

## Layout

- `game/index.html` + `game/src/` — the game (one job per file:
  `paint-kit.js` brushes, ten `scene-*.js` paintings, `game-state.js`
  rules, `render-board.js` board, `audio.js` synth, `shots.js` poses,
  `main.js` input wiring)
- `main.ts` — copies `game/` + `screenshots/` out and writes `dossier.json`
- `vendor/makefun-game.ts` — the kit library, unchanged
- `screenshots/` — four real renders, cover first
- `LICENSE` — MIT

Original art, names and sounds, drawn from scratch with canvas primitives.
