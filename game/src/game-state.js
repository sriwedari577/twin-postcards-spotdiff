// game-state.js — pure rules of Twin Postcards: marking, timer, hints, score.
// No DOM in here, so the Node selftest can play whole games headlessly.
import { SCENES, DIFFS_PER_SCENE } from './scenes.js';

export const MAX_MISTAKES = 5;
export const HINTS_PER_SCENE = 3;
export const HINT_TIME_COST = 10;
export const FIND_POINTS = 100;
// Combo: chained finds (no miss in between) pay a growing bonus on top of
// the flat find points — x1 +0, x2 +25, x3 +50, x4 +75, x5 and up +100.
export function comboBonus(streak) {
  return Math.min(100, Math.max(0, streak - 1) * 25);
}

export function seededRandom(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function createGame(seed = 1) {
  const game = {
    seed,
    rand: seededRandom(seed),
    sceneIndex: 0,
    score: 0,
    completed: SCENES.map(() => false),
    stars: SCENES.map(() => 0),
    phase: 'play', // play | won | lost | champion
    found: new Set(),
    mistakes: 0,
    hintsLeft: HINTS_PER_SCENE,
    hintIndex: -1,
    hintUntil: 0,
    timeLeft: SCENES[0].time,
    elapsed: 0,
    streak: 0, // current combo chain; a miss resets it to 0
    bestCombo: 0,
    lastBonus: 0, // combo points the latest find earned
    zoom: false, // twin magnifier lenses on/off (Z / ZOOM button)
    zoomFocus: { panel: 1, x: 362, y: 410 }, // panel coords the lenses enlarge
    message: '',
    lastFind: null, // {x, y, at, label}
    lastMiss: null, // {x, y, panel, at}
    flicker: false,
    muted: false,
  };
  startScene(game, 0);
  return game;
}

export function sceneOf(game) {
  return SCENES[game.sceneIndex];
}
export function leftCount(game) {
  return DIFFS_PER_SCENE - game.found.size;
}

export function startScene(game, index) {
  game.sceneIndex = index;
  game.found = new Set();
  game.mistakes = 0;
  game.hintsLeft = HINTS_PER_SCENE;
  game.hintIndex = -1;
  game.timeLeft = SCENES[index].time;
  game.elapsed = 0;
  game.streak = 0;
  game.lastBonus = 0;
  game.zoom = false;
  game.phase = 'play';
  game.flicker = false;
  game.lastFind = null;
  game.lastMiss = null;
  game.message = `Find 10 changes in ${SCENES[index].place} — click either picture!`;
  return game;
}

// Mark a point in panel coordinates. Returns 'found' | 'already' | 'miss' | 'over'.
export function markAt(game, x, y, panel, now = 0) {
  if (game.phase !== 'play') return 'over';
  const diffs = sceneOf(game).diffs;
  // Hit zone is an ellipse (hx/hy, optional centre offset hdx/hdy) so clicking
  // anywhere on a tall/wide changed element — lighthouse stripes, a whole
  // carriage — counts, even though the drawn ring stays snug and readable.
  let best = -1, bestDist = Infinity;
  diffs.forEach((d, i) => {
    const hx = d.hx ?? Math.max(d.r, 30), hy = d.hy ?? Math.max(d.r, 30);
    const dist = Math.hypot((x - d.x - (d.hdx ?? 0)) / hx, (y - d.y - (d.hdy ?? 0)) / hy);
    if (dist <= 1 && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0 && game.found.has(best)) {
    game.message = 'Already ringed — keep hunting!';
    return 'already';
  }
  if (best >= 0) {
    game.found.add(best);
    game.streak += 1;
    game.bestCombo = Math.max(game.bestCombo, game.streak);
    const bonus = comboBonus(game.streak);
    game.lastBonus = bonus;
    game.score += FIND_POINTS + bonus;
    game.lastFind = { x: diffs[best].x, y: diffs[best].y, at: now, label: diffs[best].label };
    if (game.hintIndex === best) game.hintIndex = -1;
    if (game.found.size === DIFFS_PER_SCENE) {
      winScene(game);
    } else {
      game.message = game.streak >= 2
        ? `Found it — ${diffs[best].label}. COMBO ×${game.streak} +${bonus}! ${leftCount(game)} left!`
        : `Found it — ${diffs[best].label}. ${leftCount(game)} left!`;
    }
    return 'found';
  }
  game.mistakes += 1;
  game.streak = 0; // a miss breaks the combo chain
  game.lastBonus = 0;
  game.lastMiss = { x, y, panel, at: now };
  if (game.mistakes >= MAX_MISTAKES) {
    game.phase = 'lost';
    game.message = 'Out of hearts! The postcards keep their secrets… this time.';
  } else {
    game.message = `No change there — ${MAX_MISTAKES - game.mistakes} hearts left.`;
  }
  return 'miss';
}

export function winScene(game) {
  const timeBonus = Math.round(game.timeLeft) * 2;
  game.score += timeBonus;
  game.completed[game.sceneIndex] = true;
  const clean = game.mistakes === 0 && game.hintsLeft === HINTS_PER_SCENE;
  game.stars[game.sceneIndex] = clean ? 3 : game.mistakes <= 2 ? 2 : 1;
  game.phase = game.completed.every(Boolean) ? 'champion' : 'won';
  game.message = `All 10 found in ${sceneOf(game).place}! +${timeBonus} time bonus.`;
}

export function nextSceneIndex(game) {
  for (let step = 1; step <= SCENES.length; step++) {
    const i = (game.sceneIndex + step) % SCENES.length;
    if (!game.completed[i]) return i;
  }
  return (game.sceneIndex + 1) % SCENES.length;
}

// Toggle the twin zoom lenses. Pure state: render-board draws them, main.js
// maps clicks through them, so marking works exactly as without zoom.
export function toggleZoom(game) {
  game.zoom = !game.zoom;
  game.message = game.zoom
    ? 'Zoom lens on — both pictures magnified. Click through it, Z hides it.'
    : 'Zoom lens off.';
  return game.zoom;
}

export function useHint(game, now = 0) {
  if (game.phase !== 'play' || game.hintsLeft <= 0) return -1;
  const unfound = sceneOf(game).diffs.map((_, i) => i).filter((i) => !game.found.has(i));
  if (!unfound.length) return -1;
  game.hintIndex = unfound[Math.floor(game.rand() * unfound.length)];
  game.hintUntil = now + 2.6;
  game.hintsLeft -= 1;
  game.timeLeft = Math.max(1, game.timeLeft - HINT_TIME_COST);
  game.message = `Hint: watch the pulsing ring (−${HINT_TIME_COST}s).`;
  return game.hintIndex;
}

export function tick(game, dt) {
  if (game.phase !== 'play') return;
  game.elapsed += dt;
  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.phase = 'lost';
    game.message = 'Time up! The postcards keep their secrets… this time.';
  }
}
