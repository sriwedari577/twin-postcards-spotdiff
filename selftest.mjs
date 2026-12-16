// selftest.mjs — headless proof that Twin Postcards is complete and fair.
// Run: node selftest.mjs   (imports the game's own pure modules; no DOM)
import { SCENES, DIFFS_PER_SCENE, TOTAL_DIFFS } from './game/src/scenes.js';
import { PANEL_W, PANEL_H } from './game/src/paint-kit.js';
import {
  createGame, startScene, markAt, useHint, tick, leftCount, MAX_MISTAKES,
  comboBonus, toggleZoom, FIND_POINTS,
} from './game/src/game-state.js';
import { drawBoard, buttonsFor, lensCenter, lensToPanel, lensFurniture, ZOOM_SCALE, LENS_R, PANEL_X, PANEL_Y } from './game/src/render-board.js';
import { poseForShot, SHOT_TIME } from './game/src/shots.js';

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
    get: (t, p) => (p in t ? t[p] : (p === 'createLinearGradient' || p === 'createRadialGradient')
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

{
  // Combo meter rules: chained finds pay a growing bonus, a miss breaks
  // the chain, and the best chain is remembered.
  check('combo bonus ladder x1..x6 = 0/25/50/75/100/100',
    [1, 2, 3, 4, 5, 6].map(comboBonus).join('/') === '0/25/50/75/100/100');
  const g = createGame(11);
  const diffs = SCENES[0].diffs;
  let paid = 0;
  for (let i = 0; i < 3; i++) { const before = g.score; markAt(g, diffs[i].x, diffs[i].y, 0, i); paid += g.score - before; }
  check('three chained finds pay 100+125+150 and build combo x3',
    paid === 375 && g.streak === 3 && g.lastBonus === 50 && g.bestCombo === 3, `paid=${paid} streak=${g.streak}`);
  check('combo is named in the find message', /COMBO ×3 \+50/.test(g.message), g.message);
  check('a miss breaks the combo chain',
    markAt(g, 280, 440, 0, 9) === 'miss' && g.streak === 0 && g.lastBonus === 0 && g.bestCombo === 3);
  const before = g.score;
  markAt(g, diffs[3].x, diffs[3].y, 1, 10);
  check('first find after a miss pays flat points again', g.score - before === FIND_POINTS && g.streak === 1);
  startScene(g, 1);
  check('starting a scene resets combo and zoom', g.streak === 0 && g.zoom === false);
}
{
  // Zoom lenses: toggle state, button presence, and click mapping through
  // the glass (centre maps to the focus, offsets divide by the scale,
  // clicks outside the glass do not map).
  const g = createGame(5);
  check('zoom starts off, toggles on and off',
    g.zoom === false && toggleZoom(g) === true && g.zoom === true && toggleZoom(g) === false);
  check('ZOOM button sits on the middle rail',
    buttonsFor(g).some((b) => b.id === 'zoom' && b.label === 'ZOOM'));
  const focus = { x: 362, y: 410 };
  const ctr = lensCenter(1, focus);
  const centre = lensToPanel(1, focus, ctr);
  check('lens centre click marks the focus point',
    Math.abs(centre.x - focus.x) < 0.01 && Math.abs(centre.y - focus.y) < 0.01);
  const off = lensToPanel(1, focus, { x: ctr.x + ZOOM_SCALE * 20, y: ctr.y - ZOOM_SCALE * 10 });
  check('lens offset click divides by the zoom scale',
    Math.abs(off.x - (focus.x + 20)) < 0.01 && Math.abs(off.y - (focus.y - 10)) < 0.01);
  check('click outside the glass does not map through the lens',
    lensToPanel(1, focus, { x: ctr.x + LENS_R + 30, y: ctr.y }) === null);
  const edge = lensCenter(0, { x: 4, y: 4 });
  check('lens stays inside its postcard at the corners',
    edge.x - LENS_R >= PANEL_X[0] && edge.y - LENS_R >= PANEL_Y);
  // Marking through the lens finds the enlarged diff, not the one beneath.
  const g2 = createGame(5); toggleZoom(g2);
  const cat = SCENES[0].diffs[7];
  const mapped = lensToPanel(1, { x: cat.x, y: cat.y }, lensCenter(1, { x: cat.x, y: cat.y }));
  check('clicking the enlarged cat through the lens rings it',
    markAt(g2, mapped.x, mapped.y, 1, 1) === 'found' && g2.found.has(7));
  // Lens furniture and blank glass at the corners belong to the lens:
  // main.js swallows those clicks instead of marking the panel beneath.
  const corner = lensToPanel(0, { x: 4, y: 4 }, { x: edge.x - 80, y: edge.y });
  check('corner glass click maps off-panel (swallowed, no heart lost)',
    corner !== null && corner.x < 0);
  check('lens label and handle are furniture, panel centre is not',
    lensFurniture(1, focus, { x: ctr.x, y: ctr.y - LENS_R }) === true
    && lensFurniture(1, focus, { x: ctr.x + LENS_R * 0.62 + 18, y: ctr.y + LENS_R * 0.62 + 18 }) === true
    && lensFurniture(1, focus, { x: PANEL_X[1] + 60, y: PANEL_Y + 60 }) === false);
}
{
  // Board smoke-draw: every screenshot pose (cover has zoom lenses up and
  // combo x3) renders the full board without throwing on a stub canvas.
  const stubCtx = () => new Proxy({}, {
    get: (t, p) => (p in t ? t[p] : (p === 'createLinearGradient' || p === 'createRadialGradient')
      ? () => ({ addColorStop() {} }) : () => {}),
    set: (t, p, v) => { t[p] = v; return true; },
  });
  let drew = true;
  for (const name of ['start', 'play', 'garden', 'end']) {
    try { drawBoard(stubCtx(), poseForShot(name, 1), SHOT_TIME, null); }
    catch (err) { drew = false; console.log(`    board draw error ${name}: ${err.message}`); }
  }
  const cover = poseForShot('start', 1);
  check('all 4 shot poses draw the full board without throwing', drew);
  check('cover pose: zoom lenses up, combo x3, 7 left',
    cover.zoom === true && cover.streak === 3 && leftCount(cover) === 7);
}

console.log(`SELFTEST ${pass}/${pass + fail} ${fail === 0 ? 'ALL PASS' : 'FAILURES PRESENT'}`);
process.exit(fail === 0 ? 0 : 1);
