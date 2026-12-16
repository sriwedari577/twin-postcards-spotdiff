// main.js — boots Twin Postcards: canvas loop, mouse + keyboard input,
// scene chips and buttons. All rules live in game-state.js, all drawing
// in render-board.js; this file only wires people to them.
import { createGame, startScene, markAt, useHint, tick, nextSceneIndex, sceneOf } from './game-state.js';
import { SCENES } from './scenes.js';
import { drawBoard, buttonsFor, chipRect, burstConfetti, VIEW_W, VIEW_H, PANEL_X, PANEL_Y } from './render-board.js';
import { PANEL_W, PANEL_H } from './paint-kit.js';
import { poseForShot, SHOT_TIME } from './shots.js';
import * as sfx from './audio.js';

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed')) || 1;
const shot = params.get('shot');
const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');

let game = shot ? poseForShot(shot, seed) : createGame(seed);
const sceneParam = Number(params.get('scene'));
if (!shot && Number.isInteger(sceneParam) && sceneParam >= 1 && sceneParam <= SCENES.length)
  startScene(game, sceneParam - 1);

const cursor = { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false };
let lastStamp = performance.now();

function nowSeconds() {
  return shot ? SHOT_TIME : performance.now() / 1000;
}

function frame(stamp) {
  const dt = Math.min(0.05, (stamp - lastStamp) / 1000);
  lastStamp = stamp;
  if (!shot) tick(game, dt);
  drawBoard(ctx, game, nowSeconds(), cursor.visible ? cursor : null);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

function toView(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}
const inside = (p, r) => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;

function doMark(panel, x, y) {
  const before = game.phase;
  const result = markAt(game, x, y, panel, nowSeconds());
  if (result === 'found') {
    sfx.playFind(game.streak);
    burstConfetti(PANEL_X[panel] + x, PANEL_Y + y, 18);
    if (game.phase !== before) { sfx.playWin(); burstConfetti(VIEW_W / 2, 300, 90); }
  } else if (result === 'miss') {
    sfx.playMiss();
    if (game.phase === 'lost') sfx.playLose();
  }
  return result;
}

function pressButton(id) {
  if (id === 'hint') {
    if (useHint(game, nowSeconds()) >= 0) sfx.playHint();
    else if (game.hintsLeft <= 0) game.message = 'No hints left in this place — trust your eyes!';
  } else if (id === 'flicker') {
    game.flicker = !game.flicker;
    game.message = game.flicker
      ? 'Flicker-compare on — watch the right picture blink!'
      : 'Flicker-compare off.';
    sfx.playClick();
  } else if (id === 'sound') {
    game.muted = !game.muted;
    sfx.setMuted(game.muted);
    if (!game.muted) sfx.playClick();
  } else if (id === 'restart' || id === 'retry') {
    startScene(game, game.sceneIndex);
    sfx.playClick();
  } else if (id === 'next') {
    if (game.phase === 'champion') {
      const fresh = createGame(seed);
      fresh.muted = game.muted;
      game = fresh;
    } else {
      startScene(game, nextSceneIndex(game));
    }
    sfx.playClick();
  }
}

canvas.addEventListener('pointerdown', (event) => {
  const p = toView(event);
  // On the win/lose card the middle-rail buttons sit hidden beneath it, so
  // only the card's own NEXT / TRY AGAIN button may take the click.
  for (const b of buttonsFor(game)) {
    if (game.phase !== 'play' && b.id !== 'next' && b.id !== 'retry') continue;
    if (inside(p, b)) { pressButton(b.id); return; }
  }
  for (let i = 0; i < SCENES.length; i++)
    if (inside(p, chipRect(i))) { startScene(game, i); sfx.playClick(); return; }
  for (let panel = 0; panel < 2; panel++) {
    const x = p.x - PANEL_X[panel], y = p.y - PANEL_Y;
    if (x >= 0 && x <= PANEL_W && y >= 0 && y <= PANEL_H) {
      cursor.panel = panel; cursor.x = x; cursor.y = y;
      doMark(panel, x, y);
      return;
    }
  }
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 48 : 18;
  if (key.startsWith('arrow')) {
    cursor.visible = true;
    if (key === 'arrowleft') cursor.x = Math.max(8, cursor.x - step);
    if (key === 'arrowright') cursor.x = Math.min(PANEL_W - 8, cursor.x + step);
    if (key === 'arrowup') cursor.y = Math.max(8, cursor.y - step);
    if (key === 'arrowdown') cursor.y = Math.min(PANEL_H - 8, cursor.y + step);
    event.preventDefault();
  } else if (key === 'tab') {
    cursor.visible = true;
    cursor.panel = 1 - cursor.panel;
    event.preventDefault();
  } else if (key === 'enter' || key === ' ') {
    cursor.visible = true;
    if (game.phase === 'play') doMark(cursor.panel, cursor.x, cursor.y);
    else pressButton(game.phase === 'lost' ? 'retry' : 'next');
    event.preventDefault();
  } else if (key === 'h') pressButton('hint');
  else if (key === 'f') pressButton('flicker');
  else if (key === 'm') pressButton('sound');
  else if (key === 'r') pressButton('restart');
  else if (/^[0-9]$/.test(key)) { const idx = (Number(key) + 9) % 10; if (idx < SCENES.length) { startScene(game, idx); sfx.playClick(); } }
});

// A tiny handle for the maker's own checks; harmless in play.
window.__twinPostcards = { get game() { return game; }, sceneOf };
