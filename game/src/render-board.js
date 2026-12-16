// render-board.js — draws the whole Twin Postcards board on one 1280x720 canvas:
// poster header with the big LEFT counter, the two postcard panels, found rings,
// hint pulses, scene chips and the win / lose cards.
import { PANEL_W, PANEL_H, rr, fillRR, disc, ring, ellipse, line, text, star, heart, paperGrain } from './paint-kit.js';
import { SCENES, DIFFS_PER_SCENE } from './scenes.js';
import { MAX_MISTAKES, leftCount, sceneOf, comboBonus } from './game-state.js';

// Twin zoom lenses: one over each postcard at the same panel point, so the
// original and the changed detail can be compared enlarged, side by side.
export const ZOOM_SCALE = 1.9;
export const LENS_R = 84;
export function lensCenter(panel, focus) {
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  return {
    x: clamp(PANEL_X[panel] + focus.x, PANEL_X[panel] + LENS_R, PANEL_X[panel] + PANEL_W - LENS_R),
    y: clamp(PANEL_Y + focus.y, PANEL_Y + LENS_R, PANEL_Y + PANEL_H - LENS_R),
  };
}
// Map a click inside a lens back to the panel point it magnifies, so a
// click through the glass rings exactly what the player sees enlarged.
export function lensToPanel(panel, focus, view) {
  const c = lensCenter(panel, focus);
  if (Math.hypot(view.x - c.x, view.y - c.y) > LENS_R) return null;
  return {
    x: focus.x + (view.x - c.x) / ZOOM_SCALE,
    y: focus.y + (view.y - c.y) / ZOOM_SCALE,
  };
}
// The lens furniture (name label + handle) sits over the picture; clicks
// on it belong to the lens, never to the panel beneath, so they must not
// mark (and cost a heart) by falling through.
export function lensFurniture(panel, focus, view) {
  const c = lensCenter(panel, focus);
  if (view.x >= c.x - 52 && view.x <= c.x + 52
    && view.y >= c.y - LENS_R - 15 && view.y <= c.y - LENS_R + 15) return true;
  const ax = c.x + LENS_R * 0.62, ay = c.y + LENS_R * 0.62;
  const bx = ax + 36, by = ay + 36;
  const t = Math.max(0, Math.min(1,
    ((view.x - ax) * (bx - ax) + (view.y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
  return Math.hypot(view.x - (ax + t * (bx - ax)), view.y - (ay + t * (by - ay))) <= 13;
}
function variantFor(game, panel, now) {
  if (panel === 1 && game.flicker && game.phase === 'play')
    return Math.floor(now / 0.45) % 2 === 0 ? 1 : 0;
  return panel;
}

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_Y = 118;
export const PANEL_X = [36, 684];

const CREAM = '#fff6e8';
const CORAL = '#ff5d5d';
const GOLD = '#ffd94d';
const TEAL = '#12b5a5';

export function chipRect(i) {
  return { x: 16 + i * 126, y: 630, w: 118, h: 56 };
}
export function buttonsFor(game) {
  const side = [
    { id: 'hint', x: 600, y: 180, w: 80, h: 50, label: 'HINT', sub: `${game.hintsLeft} left · H` },
    { id: 'zoom', x: 600, y: 237, w: 80, h: 50, label: 'ZOOM', sub: game.zoom ? 'ON · Z' : 'lens · Z' },
    { id: 'flicker', x: 600, y: 294, w: 80, h: 50, label: 'FLICKER', sub: game.flicker ? 'ON · F' : 'compare · F' },
    { id: 'sound', x: 600, y: 351, w: 80, h: 50, label: 'SOUND', sub: game.muted ? 'off · M' : 'on · M' },
    { id: 'restart', x: 600, y: 408, w: 80, h: 50, label: 'RESTART', sub: 'scene · R' },
  ];
  if (game.phase === 'won' || game.phase === 'champion')
    side.push({ id: 'next', x: 520, y: 404, w: 240, h: 56, label: game.phase === 'champion' ? 'PLAY AGAIN' : 'NEXT POSTCARD ▸', sub: '' });
  if (game.phase === 'lost')
    side.push({ id: 'retry', x: 520, y: 404, w: 240, h: 56, label: 'TRY AGAIN ▸', sub: '' });
  return side;
}

const confetti = [];
export function burstConfetti(x, y, n = 26) {
  const colors = [CORAL, GOLD, TEAL, '#ff8fab', '#7ac7f0'];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 190;
    confetti.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 130, life: 1, color: colors[i % colors.length], rot: Math.random() * 6 });
  }
}

export function drawBoard(c, game, now, cursor) {
  // backdrop: deep plum with a soft vignette of postcard dots
  const bg = c.createLinearGradient(0, 0, 0, VIEW_H);
  bg.addColorStop(0, '#2a2560'); bg.addColorStop(1, '#1b1842');
  c.fillStyle = bg; c.fillRect(0, 0, VIEW_W, VIEW_H);
  c.fillStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < 90; i++) disc(c, (i * 173) % VIEW_W, (i * 97) % VIEW_H, 3, 'rgba(255,255,255,0.05)');

  drawHeader(c, game, now);
  drawPanel(c, game, 0, now);
  drawPanel(c, game, 1, now);
  if (game.zoom && game.phase === 'play') drawLenses(c, game, now, cursor);
  drawMiddleRail(c, game, now);
  drawMessage(c, game);
  drawChips(c, game);
  text(c, 'Click either picture to ring a change · Z zoom lens · H hint · F flicker-compare · Arrows + Enter mark · 1–9, 0 choose a place',
    VIEW_W / 2, 704, 17.5, 'rgba(255,246,232,0.75)', 'center', 600);
  stepConfetti(c);
  if (cursor && game.phase === 'play' && !game.zoom) drawCursor(c, cursor, now);
  if (game.phase !== 'play') drawEndCard(c, game, now);
}

function drawHeader(c, game, now) {
  text(c, 'TWIN POSTCARDS', 36, 40, 46, CREAM, 'left', 900);
  text(c, 'Spot 10 differences in 10 hand-painted places', 38, 80, 20, GOLD, 'left', 700);
  // the big counter pill — the first thing a glance should land on
  const left = leftCount(game);
  fillRR(c, 512, 14, 256, 66, 33, left === 0 ? TEAL : CORAL);
  ring(c, 640, 47, 0, CORAL, 0);
  text(c, left === 0 ? 'ALL FOUND!' : `${left} LEFT`, 640, 42, left === 0 ? 35 : 44, '#ffffff', 'center', 900);
  for (let i = 0; i < DIFFS_PER_SCENE; i++) {
    const dx = 640 + (i - 4.5) * 22;
    disc(c, dx, 68, 7, i < game.found.size ? '#ffffff' : 'rgba(255,255,255,0.35)');
    if (i < game.found.size) text(c, '✓', dx, 68.5, 10, CORAL, 'center', 900);
  }
  // timer + hearts + score, right
  const secs = Math.max(0, Math.ceil(game.timeLeft));
  const urgent = game.phase === 'play' && secs <= 30;
  const pulse = urgent ? 1 + Math.sin(now * 8) * 0.06 : 1;
  c.save(); c.translate(856, 47); c.scale(pulse, pulse);
  fillRR(c, -72, -30, 144, 60, 30, urgent ? CORAL : 'rgba(255,255,255,0.12)');
  text(c, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`, 0, 2, 34, urgent ? '#ffffff' : CREAM, 'center', 900);
  c.restore();
  for (let i = 0; i < MAX_MISTAKES; i++)
    heart(c, 944 + i * 27, 38, 0.8, i < MAX_MISTAKES - game.mistakes ? CORAL : 'rgba(255,255,255,0.22)');
  text(c, 'hearts', 998, 64, 15, 'rgba(255,246,232,0.7)', 'center', 600);
  const scoreText = `SCORE ${game.score.toLocaleString('en-US')}`;
  text(c, scoreText, 1244, 38, scoreText.length <= 9 ? 25 : scoreText.length <= 11 ? 22 : 19, GOLD, 'right', 900);
  text(c, sceneOf(game).name, 1244, 70, 18, 'rgba(255,246,232,0.85)', 'right', 700);
  // timer bar
  const frac = Math.max(0, game.timeLeft / sceneOf(game).time);
  fillRR(c, 36, 98, 1208, 9, 4.5, 'rgba(255,255,255,0.14)');
  fillRR(c, 36, 98, 1208 * frac, 9, 4.5, urgent ? CORAL : TEAL);
}

function drawPanel(c, game, panel, now) {
  const x = PANEL_X[panel];
  const scene = sceneOf(game);
  const variant = variantFor(game, panel, now);
  // postcard frame
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  fillRR(c, x - 8, PANEL_Y - 8, PANEL_W + 16, PANEL_H + 16, 18, '#ffffff');
  c.restore();
  c.save();
  rr(c, x, PANEL_Y, PANEL_W, PANEL_H, 12); c.clip();
  c.translate(x, PANEL_Y);
  scene.draw(c, variant, now);
  paperGrain(c); // gouache-on-paper finish, identical on both postcards
  // found rings on both pictures
  for (const i of game.found) {
    const d = scene.diffs[i];
    const pop = game.lastFind && Math.hypot(d.x - game.lastFind.x, d.y - game.lastFind.y) < 1
      ? Math.max(0, 1 - (now - game.lastFind.at) * 2.2) : 0;
    const r = d.r + pop * 16;
    ring(c, d.x, d.y, r, 'rgba(255,255,255,0.95)', 11);
    ring(c, d.x, d.y, r, CORAL, 6);
    disc(c, d.x + r * 0.72, d.y - r * 0.72, 13, TEAL);
    text(c, '✓', d.x + r * 0.72, d.y - r * 0.72 + 1, 16, '#ffffff', 'center', 900);
  }
  // hint pulse
  if (game.hintIndex >= 0 && now < game.hintUntil && game.phase === 'play') {
    const d = scene.diffs[game.hintIndex];
    const r = d.r + 8 + Math.sin(now * 7) * 7;
    ring(c, d.x, d.y, r, 'rgba(70,45,0,0.55)', 10);
    c.setLineDash([12, 9]);
    ring(c, d.x, d.y, r, GOLD, 6);
    c.setLineDash([]);
    star(c, d.x, d.y - r - 14, 13, GOLD);
  }
  // on a loss, reveal what was missed
  if (game.phase === 'lost') {
    scene.diffs.forEach((d, i) => {
      if (game.found.has(i)) return;
      c.setLineDash([8, 8]);
      ring(c, d.x, d.y, d.r, 'rgba(60,60,90,0.85)', 5);
      c.setLineDash([]);
    });
  }
  // miss X
  if (game.lastMiss && game.lastMiss.panel === panel && now - game.lastMiss.at < 0.8) {
    const { x: mx, y: my } = game.lastMiss;
    const a = 1 - (now - game.lastMiss.at) / 0.8;
    line(c, mx - 15, my - 15, mx + 15, my + 15, `rgba(225,40,60,${a})`, 8);
    line(c, mx + 15, my - 15, mx - 15, my + 15, `rgba(225,40,60,${a})`, 8);
  }
  // floating combo points over the latest find
  if (game.lastFind && game.lastBonus > 0 && now - game.lastFind.at < 1.4 && game.phase === 'play') {
    const a = Math.max(0, 1 - (now - game.lastFind.at) / 1.4);
    const py = Math.max(30, game.lastFind.y - 58 - (now - game.lastFind.at) * 22);
    c.globalAlpha = a;
    fillRR(c, game.lastFind.x - 62, py - 17, 124, 34, 17, '#ff8c1a');
    text(c, `COMBO ×${game.streak} +${game.lastBonus}`, game.lastFind.x, py + 1, 17, '#ffffff', 'center', 900);
    c.globalAlpha = 1;
  }
  c.restore();
  // stamp label
  const label = panel === 0 ? 'ORIGINAL' : game.flicker && game.phase === 'play' ? 'FLICKER!' : 'CHANGED?';
  fillRR(c, x + 14, PANEL_Y + 12, panel === 0 ? 118 : 124, 34, 17, panel === 0 ? TEAL : CORAL);
  text(c, label, x + 14 + (panel === 0 ? 59 : 62), PANEL_Y + 30, 19, '#ffffff', 'center', 900);
}

function drawMiddleRail(c, game, now) {
  disc(c, 640, 150, 27, GOLD);
  text(c, 'VS', 640, 152, 24, '#5b3a10', 'center', 900);
  for (const b of buttonsFor(game)) {
    if (b.id === 'next' || b.id === 'retry') continue;
    const active = (b.id === 'flicker' && game.flicker) || (b.id === 'zoom' && game.zoom)
      || (b.id === 'hint' && game.hintIndex >= 0 && now < game.hintUntil);
    const disabled = b.id === 'hint' && game.hintsLeft <= 0;
    fillRR(c, b.x, b.y, b.w, b.h, 13, active ? GOLD : 'rgba(255,255,255,0.13)');
    const ink = active ? '#5b3a10' : CREAM;
    if (b.id === 'zoom') { // magnifier glyph, drawn not typed
      ring(c, b.x + b.w / 2 - 3, b.y + 13, 7.5, ink, 3.5);
      line(c, b.x + b.w / 2 + 2, b.y + 18, b.x + b.w / 2 + 8, b.y + 23, ink, 4);
    } else {
      text(c, b.id === 'hint' ? '?' : b.id === 'flicker' ? '◐' : b.id === 'sound' ? '♪' : '↻',
        b.x + b.w / 2, b.y + 15, 19, ink, 'center', 900);
    }
    text(c, b.label, b.x + b.w / 2, b.y + 33, 12.5, disabled ? 'rgba(255,246,232,0.4)' : ink, 'center', 900);
    text(c, b.sub, b.x + b.w / 2, b.y + 45, 10.5, active ? 'rgba(91,58,16,0.8)' : 'rgba(255,246,232,0.65)', 'center', 600);
  }
  drawComboMeter(c, game, now);
}

// The combo meter: chain finds without a miss and the bonus climbs.
// Always on screen (grey at x0) so the depth is visible at a glance.
function drawComboMeter(c, game, now) {
  const streak = game.streak;
  const hot = streak >= 2;
  const pulse = hot ? 1 + Math.sin(now * 6) * 0.04 : 1;
  c.save(); c.translate(640, 522); c.scale(pulse, pulse); c.translate(-640, -522);
  fillRR(c, 598, 468, 84, 108, 15, hot ? '#ff8c1a' : 'rgba(255,255,255,0.13)');
  text(c, 'COMBO', 640, 484, 14, hot ? '#ffffff' : 'rgba(255,246,232,0.8)', 'center', 900);
  text(c, `×${streak}`, 640, 510, 34, hot ? '#ffffff' : CREAM, 'center', 900);
  for (let i = 0; i < 5; i++) {
    const filled = i < Math.min(streak, 5);
    disc(c, 640 + (i - 2) * 15, 534, 5.5,
      filled ? (hot ? '#ffffff' : GOLD) : 'rgba(255,255,255,0.28)');
  }
  const next = comboBonus(streak + 1);
  text(c, streak === 0 ? 'chain finds!' : `next +${next} pts`, 640, 554, streak === 0 ? 11 : 12,
    hot ? '#ffffff' : 'rgba(255,246,232,0.75)', 'center', 800);
  text(c, `${game.found.size}/10 ringed`, 640, 569, 10.5,
    hot ? 'rgba(255,255,255,0.9)' : 'rgba(255,246,232,0.55)', 'center', 600);
  c.restore();
}

// Twin magnifier lenses over both postcards at the focus point. The scene
// is re-drawn enlarged inside each glass; clicks map back through
// lensToPanel, so the lens never disturbs marking.
function drawLenses(c, game, now, cursor) {
  const focus = cursor ? { x: cursor.x, y: cursor.y } : game.zoomFocus;
  const scene = sceneOf(game);
  for (let panel = 0; panel < 2; panel++) {
    const ctr = lensCenter(panel, focus);
    // handle first, under the glass rim
    line(c, ctr.x + LENS_R * 0.62, ctr.y + LENS_R * 0.62, ctr.x + LENS_R * 0.62 + 36, ctr.y + LENS_R * 0.62 + 36, '#3c3348', 17);
    line(c, ctr.x + LENS_R * 0.62, ctr.y + LENS_R * 0.62, ctr.x + LENS_R * 0.62 + 36, ctr.y + LENS_R * 0.62 + 36, GOLD, 9);
    c.save();
    c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
    disc(c, ctr.x, ctr.y, LENS_R, '#ffffff');
    c.restore();
    c.save();
    c.beginPath(); c.arc(ctr.x, ctr.y, LENS_R - 3, 0, Math.PI * 2); c.clip();
    c.translate(ctr.x, ctr.y); c.scale(ZOOM_SCALE, ZOOM_SCALE); c.translate(-focus.x, -focus.y);
    scene.draw(c, variantFor(game, panel, now), now);
    paperGrain(c);
    for (const i of game.found) {
      const d = scene.diffs[i];
      ring(c, d.x, d.y, d.r, 'rgba(255,255,255,0.95)', 11);
      ring(c, d.x, d.y, d.r, CORAL, 6);
    }
    c.restore();
    // glass: rim, crosshair, highlight sweep
    ring(c, ctr.x, ctr.y, LENS_R, '#3c3348', 7);
    ring(c, ctr.x, ctr.y, LENS_R - 5, GOLD, 3.5);
    line(c, ctr.x - 13, ctr.y, ctr.x + 13, ctr.y, 'rgba(60,51,72,0.55)', 3);
    line(c, ctr.x, ctr.y - 13, ctr.x, ctr.y + 13, 'rgba(60,51,72,0.55)', 3);
    c.beginPath(); c.arc(ctr.x, ctr.y, LENS_R - 16, Math.PI * 1.08, Math.PI * 1.42);
    c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 9; c.lineCap = 'round'; c.stroke();
    fillRR(c, ctr.x - 52, ctr.y - LENS_R - 15, 104, 30, 15, panel === 0 ? TEAL : CORAL);
    text(c, panel === 0 ? 'ORIGINAL 2×' : 'CHANGED 2×', ctr.x, ctr.y - LENS_R, 15, '#ffffff', 'center', 900);
  }
}

function drawMessage(c, game) {
  fillRR(c, 240, 586, 800, 38, 19, 'rgba(255,255,255,0.12)');
  text(c, game.message, VIEW_W / 2, 606, 21, CREAM, 'center', 700);
}

function drawChips(c, game) {
  SCENES.forEach((scene, i) => {
    const r = chipRect(i);
    const current = i === game.sceneIndex;
    fillRR(c, r.x, r.y, r.w, r.h, 14, current ? GOLD : 'rgba(255,255,255,0.12)');
    text(c, `${(i + 1) % 10}. ${scene.short}`, r.x + r.w / 2, r.y + 20, 15, current ? '#5b3a10' : CREAM, 'center', 800);
    if (game.completed[i]) {
      for (let s = 0; s < 3; s++)
        star(c, r.x + r.w / 2 + (s - 1) * 26, r.y + 42, 10, s < game.stars[i] ? '#ff9a1f' : 'rgba(120,120,140,0.5)');
    } else {
      text(c, `${scene.time}s · 10 changes`, r.x + r.w / 2, r.y + 42, 12.5,
        current ? 'rgba(91,58,16,0.85)' : 'rgba(255,246,232,0.65)', 'center', 600);
    }
  });
}

function drawCursor(c, cursor, now) {
  const x = PANEL_X[cursor.panel] + cursor.x;
  const y = PANEL_Y + cursor.y;
  const r = 26 + Math.sin(now * 5) * 3;
  ring(c, x, y, r, 'rgba(255,255,255,0.9)', 7);
  ring(c, x, y, r, '#7c3aed', 4);
  line(c, x - r - 8, y, x - 8, y, '#7c3aed', 4);
  line(c, x + 8, y, x + r + 8, y, '#7c3aed', 4);
  line(c, x, y - r - 8, x, y - 8, '#7c3aed', 4);
  line(c, x, y + 8, x, y + r + 8, '#7c3aed', 4);
}

function drawEndCard(c, game, now) {
  const won = game.phase === 'won' || game.phase === 'champion';
  c.fillStyle = 'rgba(20,16,48,0.45)';
  c.fillRect(0, PANEL_Y - 10, VIEW_W, PANEL_H + 20);
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  fillRR(c, 410, 188, 460, 302, 26, CREAM);
  c.restore();
  const title = game.phase === 'champion' ? '★ POSTCARD CHAMPION! ★'
    : won ? '★ ALL 10 FOUND! ★' : 'SO CLOSE…';
  text(c, title, 640, 236, game.phase === 'champion' ? 32 : 38, '#2a2560', 'center', 900);
  if (won) {
    for (let s = 0; s < 3; s++) {
      const pop = 1 + Math.max(0, Math.sin(now * 3 + s)) * 0.08;
      star(c, 640 + (s - 1) * 74, 292, 30 * pop, s < game.stars[game.sceneIndex] ? '#ffb703' : '#d8d2c4');
    }
  }
  const lines = game.phase === 'champion'
    ? ['Every postcard solved — 100 changes ringed!', `Final score ${game.score.toLocaleString('en-US')}`]
    : won
      ? [`${sceneOf(game).name} solved with ${Math.ceil(game.timeLeft)}s to spare`,
         `${game.mistakes} mistake${game.mistakes === 1 ? '' : 's'} · score ${game.score.toLocaleString('en-US')}`]
      : [`${game.found.size} of 10 ringed in ${sceneOf(game).place}.`,
         'The dashed rings show what hid from you.'];
  lines.forEach((ln, i) => text(c, ln, 640, (won ? 342 : 318) + i * 32, 21, '#4a4468', 'center', 700));
  for (const b of buttonsFor(game)) {
    if (b.id !== 'next' && b.id !== 'retry') continue;
    fillRR(c, b.x, b.y, b.w, b.h, 29, CORAL);
    text(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 23, '#ffffff', 'center', 900);
  }
}

function stepConfetti(c) {
  for (let i = confetti.length - 1; i >= 0; i--) {
    const p = confetti[i];
    p.x += p.vx / 60; p.y += p.vy / 60; p.vy += 5.2; p.life -= 0.016; p.rot += 0.2;
    if (p.life <= 0) { confetti.splice(i, 1); continue; }
    c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
    c.globalAlpha = Math.min(1, p.life * 1.6);
    c.fillStyle = p.color; c.fillRect(-5, -3, 10, 6);
    c.restore();
  }
  c.globalAlpha = 1;
}
