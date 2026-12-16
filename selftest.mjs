// selftest.mjs — headless proof that Twin Postcards is complete and fair.
// Run: node selftest.mjs   (imports the game's own pure modules; no DOM)
import { SCENES, DIFFS_PER_SCENE, TOTAL_DIFFS } from './game/src/scenes.js';
import { PANEL_W, PANEL_H } from './game/src/paint-kit.js';
import {
  createGame, startScene, markAt, useHint, tick, leftCount, MAX_MISTAKES,
} from './game/src/game-state.js';

let pass = 0, fail = 0;
function check(name, ok, detail = '') {
  if (ok) { pass++; console.log(`  PASS ${name}`); }
  else { fail++; console.log(`  FAIL ${name} ${detail}`); }
}

console.log('Twin Postcards selftest');
check('10 scenes', SCENES.length === 10, `got ${SCENES.length}`);
check('100 differences in total', TOTAL_DIFFS === 100);
check('scene ids and chip names unique',
  new Set(SCENES.map((s) => s.id)).size === 10 && new Set(SCENES.map((s) => s.short)).size === 10);
check('time budgets shrink scene by scene',
  SCENES.every((s, i) => i === 0 || s.time < SCENES[i - 1].time));

for (const scene of SCENES) {
  check(`${scene.name}: exactly ${DIFFS_PER_SCENE} diffs`, scene.diffs.length === DIFFS_PER_SCENE);
  check(`${scene.name}: every diff in-bounds with its ring`,
    scene.diffs.every((d) => d.x - d.r >= 0 && d.x + d.r <= PANEL_W && d.y - d.r >= 0 && d.y + d.r <= PANEL_H),
    JSON.stringify(scene.diffs.filter((d) => d.x - d.r < 0 || d.x + d.r > PANEL_W || d.y - d.r < 0 || d.y + d.r > PANEL_H)));
  let minGap = Infinity;
  for (let i = 0; i < scene.diffs.length; i++)
    for (let j = i + 1; j < scene.diffs.length; j++) {
      const a = scene.diffs[i], b = scene.diffs[j];
      minGap = Math.min(minGap, Math.hypot(a.x - b.x, a.y - b.y) - (a.r + b.r) * 0.72);
    }
  check(`${scene.name}: rings do not swallow each other (min slack ${minGap.toFixed(0)}px)`, minGap > 0);
  check(`${scene.name}: every diff labelled + drawable`, scene.diffs.every((d) => d.label.length > 8) && typeof scene.draw === 'function');
  check(`${scene.name}: sane time budget ${scene.time}s`, scene.time >= 140 && scene.time <= 210);
  check(`${scene.name}: every ring at least 28px and labels unique`,
    scene.diffs.every((d) => d.r >= 28) && new Set(scene.diffs.map((d) => d.label)).size === scene.diffs.length);
}

// Play a whole campaign through the real marking rules.
{
  const game = createGame(42);
  let allFound = true;
  for (let s = 0; s < SCENES.length; s++) {
    startScene(game, s);
    for (const d of SCENES[s].diffs)
      if (markAt(game, d.x, d.y, s % 2, 1) !== 'found') allFound = false;
    if (leftCount(game) !== 0) allFound = false;
  }
  check('campaign: all 100 diffs findable by clicking their centres', allFound);
  check('campaign: ends as champion', game.phase === 'champion', game.phase);
  check('campaign: score accumulated', game.score > 100 * 100, String(game.score));
}
{
  const game = createGame(7);
  const d = SCENES[0].diffs[0];
  check('click on right picture finds', markAt(game, d.x, d.y, 1, 1) === 'found');
  check('re-click is free (already)', markAt(game, d.x, d.y, 0, 2) === 'already' && game.mistakes === 0);
  check('counter drops to 9', leftCount(game) === 9);
  let misses = 0;
  for (let i = 0; i < MAX_MISTAKES; i++) if (markAt(game, 280, 440, 0, 3 + i) === 'miss') misses++;
  check('wrong clicks cost hearts and lose at 5', misses === MAX_MISTAKES && game.phase === 'lost');
}
{
  const game = createGame(99);
  const before = game.timeLeft;
  const hinted = useHint(game, 5);
  check('hint points at an unfound diff and costs 10s',
    hinted >= 0 && !game.found.has(hinted) && game.timeLeft === before - 10);
  tick(game, game.timeLeft + 1);
  check('clock running out loses the scene', game.phase === 'lost' && game.timeLeft === 0);
}
{
  // Determinism: same seed, same hint sequence.
  const seq = (seed) => {
    const g = createGame(seed); const out = [];
    for (let i = 0; i < 3; i++) { out.push(useHint(g, i)); g.hintIndex = -1; }
    return out.join(',');
  };
  check('seeded hints are deterministic', seq(123) === seq(123), `${seq(123)} vs ${seq(123)}`);
}


{
  // Smoke-draw every scene, both variants, on a recording stub canvas:
  // catches typos/missing imports that would blank a panel in the browser.
  const stubCtx = () => new Proxy({}, {
    get: (t, p) => (p in t ? t[p] : p === 'createLinearGradient'
      ? () => ({ addColorStop() {} }) : () => {}),
    set: (t, p, v) => { t[p] = v; return true; },
  });
  let drew = true;
  for (const scene of SCENES) for (const v of [0, 1]) {
    try { scene.draw(stubCtx(), v, 3.3); }
    catch (err) { drew = false; console.log(`    draw error ${scene.id} v${v}: ${err.message}`); }
  }
  check('all 10 scenes draw both variants without throwing', drew);
}

{
  // Hit zones follow the whole changed element, not just the drawn ring:
  // clicking the lighthouse base / carriage far end / sunflower head counts,
  // while empty sky far from every change still costs a heart.
  const spots = [
    [0, 478, 332, 'lighthouse base'], [5, 535, 330, 'carriage far end'],
    [3, 492, 202, 'sunflower head'], [6, 205, 196, 'turtle shell edge'],
    [1, 24, 232, 'market awning edge'], [4, 540, 380, 'tractor far wheel'],
    [7, 280, 66, 'ferris wheel top cabin'], [8, 452, 170, 'globe top edge'],
    [9, 160, 222, 'owl on the branch'], [2, 520, 96, 'hanging plant vines'],
  ];
  let hits = true;
  for (const [scene, x, y, name] of spots) {
    const g = createGame(3); startScene(g, scene);
    if (markAt(g, x, y, 1, 1) !== 'found') { hits = false; console.log(`    hit-zone miss: ${name}`); }
  }
  check('clicking anywhere on a changed element counts', hits);
  const g = createGame(3);
  check('empty sky still misses', markAt(g, 478, 40, 1, 1) === 'miss' && g.mistakes === 1);
}

{
  // Reviser fairness fixes (pixel-audit driven): drawn rings must enclose
  // the changed element (ferris cabins on the rim, the fairgoer's hat, the
  // fair cat, hanging-plant foliage, the firework burst), and hit zones
  // must cover element extremities (sun glow edge, cow head, plant tops)
  // without stealing a neighbouring diff's centre click.
  const ringCovers = [
    [7, 3, 280, 66, 'ferris top cabin inside its ring'],
    [7, 7, 300, 358, 'fairgoer hat inside its ring'],
    [7, 8, 210, 365, 'fair cat inside its ring'],
    [7, 0, 140, 72, 'firework tip inside its ring'],
    [2, 8, 520, 30, 'bakery plant foliage inside its ring'],
    [8, 3, 520, 66, 'library plant foliage inside its ring'],
  ];
  let rings = true;
  for (const [scene, idx, x, y, name] of ringCovers) {
    const d = SCENES[scene].diffs[idx];
    if (Math.hypot(x - d.x, y - d.y) > d.r) { rings = false; console.log(`    ring miss: ${name}`); }
  }
  check('drawn rings enclose the changed element', rings);
  const edgeSpots = [
    [0, 130, 72, 'harbour sun glow edge'], [4, 455, 280, 'cow head'],
    [4, 175, 400, 'pig snout edge'], [2, 520, 20, 'bakery plant top'],
    [8, 520, 50, 'library plant top'], [7, 140, 72, 'firework tip'],
    [6, 185, 340, 'octopus tentacle edge'], [6, 280, 430, 'crab claw edge'],
  ];
  let edges = true;
  for (const [scene, x, y, name] of edgeSpots) {
    const g = createGame(3); startScene(g, scene);
    if (markAt(g, x, y, 1, 1) !== 'found') { edges = false; console.log(`    edge miss: ${name}`); }
  }
  check('element extremities are clickable', edges);
  let centres = true;
  SCENES.forEach((scene, s) => scene.diffs.forEach((d, i) => {
    const g = createGame(3); startScene(g, s);
    if (markAt(g, d.x, d.y, 0, 1) !== 'found' || !g.found.has(i)) centres = false;
  }));
  check('every diff centre finds that exact diff (no stealing)', centres);
}

console.log(`SELFTEST ${pass}/${pass + fail} ${fail === 0 ? 'ALL PASS' : 'FAILURES PRESENT'}`);
process.exit(fail === 0 ? 0 : 1);
