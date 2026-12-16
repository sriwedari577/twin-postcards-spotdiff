// shots.js — deterministic screenshot poses (?shot=start|play|garden|end).
// Each pose freezes the clock and pre-rings a few finds, so the cover shows
// exactly what the game is: two pictures, rings on found changes, several
// still hiding, and the big counter of how many remain.
import { createGame, startScene, markAt, useHint } from './game-state.js';
import { SCENES } from './scenes.js';

export const SHOT_TIME = 12.0; // frozen animation clock for stills

function ringFirst(game, count, picks) {
  for (const i of picks.slice(0, count)) {
    const d = SCENES[game.sceneIndex].diffs[i];
    markAt(game, d.x, d.y, 0, SHOT_TIME - 4);
  }
}

export function poseForShot(name, seed = 1) {
  const game = createGame(seed);
  if (name === 'start') {
    // Cover: Harbour Morning, 3 ringed, 5 still hiding.
    startScene(game, 0);
    game.score = 320;
    ringFirst(game, 3, [2, 3, 7]);
    game.timeLeft = 154;
    game.message = 'Found it — the quay cat turned black. 5 left!';
  } else if (name === 'play') {
    // Market Square mid-hunt with a hint ring pulsing.
    startScene(game, 1);
    game.completed[0] = true; game.stars[0] = 3;
    game.score = 1480;
    ringFirst(game, 3, [2, 4, 5]);
    game.timeLeft = 107;
    game.hintsLeft = 3;
    game.hintIndex = 6;
    game.hintUntil = SHOT_TIME + 99;
    game.hintsLeft = 2;
    game.message = 'Hint: watch the pulsing ring (−10s).';
  } else if (name === 'garden') {
    // Garden Party with flicker-compare switched on.
    startScene(game, 3);
    game.completed[0] = game.completed[1] = game.completed[2] = true;
    game.stars[0] = 3; game.stars[1] = 2; game.stars[2] = 3;
    game.score = 3960;
    ringFirst(game, 2, [0, 4]);
    game.timeLeft = 121;
    game.flicker = true;
    game.message = 'Flicker-compare on — watch the right picture blink!';
  } else if (name === 'end') {
    // The Big Tank solved: win card over a fully ringed pair.
    startScene(game, 5);
    for (let i = 0; i < 5; i++) { game.completed[i] = true; game.stars[i] = i % 2 ? 2 : 3; }
    game.score = 5210;
    game.timeLeft = 63;
    ringFirst(game, 8, [0, 1, 2, 3, 4, 5, 6, 7]);
    game.message = 'All 8 found in the aquarium!';
  }
  return game;
}

export { useHint };
