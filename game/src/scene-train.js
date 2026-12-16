// scene-train.js — "Elmwood Platform": a train, a conductor and pigeons.
import { skyGrad, sun, cloud, windowPane, clockFace, lampPost, person, disc, ellipse, tri, poly, line, fillRR, shadow, text , bird, tree, crate, cat, dog } from './paint-kit.js';

export const train = {
  id: 'train', name: 'Elmwood Platform', short: 'Platform', place: 'the platform', time: 175,
  diffs: [
    { x: 112, y: 118, r: 40, label: 'the station sign arrow flipped' },
    { x: 292, y: 92, r: 36, label: 'the station clock tells a new time' },
    { x: 70, y: 238, r: 38, label: 'the platform lamp went out' },
    { x: 279, y: 256, r: 36, label: 'a passenger left the window' },
    { x: 438, y: 262, r: 54, hx: 112, hy: 98, hdx: 18, hdy: 9, label: 'the carriage changed colour' },
    { x: 150, y: 392, r: 38, label: 'a suitcase was taken away' },
    { x: 252, y: 356, r: 40, label: 'the conductor swapped his hat' },
    { x: 436, y: 420, r: 34, hx: 48, hy: 36, hdx: 10, label: 'an extra pigeon landed' },
    { x: 440, y: 70, r: 36, hx: 48, hy: 62, label: 'the hot-air balloon turned teal' },
    { x: 196, y: 152, r: 32, hx: 42, hy: 52, label: 'the hanging basket turned yellow' },
  ],
  draw(c, v, t) {
    skyGrad(c, '#a5dcf7', '#eef9ff', 280);
    sun(c, 506, 50, 24);
    cloud(c, 120, 46, 0.8); cloud(c, 380, 38, 0.65);
    // hills
    poly(c, [[0, 240], [110, 160], [230, 240]], '#8fc7a8');
    poly(c, [[330, 240], [450, 150], [560, 240]], '#7ab894');
    // station building, left
    fillRR(c, 8, 150, 176, 158, 6, '#f2e3c6');
    poly(c, [[-4, 154], [196, 154], [96, 104]], '#c65b4e');
    windowPane(c, 30, 196, 28, 38); windowPane(c, 78, 196, 28, 38);
    fillRR(c, 128, 222, 38, 86, 16, '#6b4a35');
    // hanging sign with arrow (flips)
    fillRR(c, 46, 92, 132, 46, 9, '#33504a');
    text(c, 'ELMWOOD', 112, 108, 19, '#ffe9a8');
    const dir = v === 0 ? 1 : -1;
    line(c, 112 - dir * 26, 126, 112 + dir * 26, 126, '#ffd94d', 6);
    tri(c, 112 + dir * 26, 117, 112 + dir * 26, 135, 112 + dir * 44, 126, '#ffd94d');
    line(c, 70, 92, 70, 76, '#3c4457', 4); line(c, 154, 92, 154, 76, '#3c4457', 4);
    // clock on a post
    line(c, 292, 308, 292, 118, '#3c4457', 7);
    if (v === 0) clockFace(c, 292, 92, 25, (9 / 12) * Math.PI * 2, 0);
    else clockFace(c, 292, 92, 25, (3.5 / 12) * Math.PI * 2, (30 / 60) * Math.PI * 2);
    // platform + track
    c.fillStyle = '#cfc4ae'; c.fillRect(0, 308, 560, 92);
    c.fillStyle = '#f7d154'; c.fillRect(0, 308, 560, 8);
    c.fillStyle = '#8a7a63'; c.fillRect(0, 400, 560, 60);
    for (let i = 0; i < 10; i++) fillRR(c, 8 + i * 58, 418, 40, 10, 3, '#6b5638');
    line(c, 0, 416, 560, 416, '#d7dde6', 5);
    line(c, 0, 440, 560, 440, '#d7dde6', 5);
    // the train (right carriage changes colour)
    shadow(c, 380, 404, 190);
    carriage(c, 196, 196, 168, '#12a594', v === 0);
    carriage(c, 368, 196, 176, v === 0 ? '#12a594' : '#e14b5a', false);
    // steam puffs
    const puff = Math.sin(t * 2.2) * 3;
    ellipse(c, 210, 168 + puff, 20, 13, 'rgba(255,255,255,0.9)');
    ellipse(c, 240, 150 - puff, 26, 16, 'rgba(255,255,255,0.8)');
    ellipse(c, 278, 136 + puff, 20, 12, 'rgba(255,255,255,0.65)');
    // lamp (lit vs out)
    lampPost(c, 70, 342, v === 0, 1.0);
    // luggage
    if (v === 0) suitcase(c, 150, 392, '#e14b5a');
    suitcase(c, 104, 400, '#3a6ea5');
    fillRR(c, 196, 372, 40, 30, 7, '#ffb703'); // hatbox
    ellipse(c, 216, 372, 20, 7, '#ffcf4d');
    // conductor
    shadow(c, 252, 448, 32);
    person(c, 252, 448, 1.02, '#f2c49b', '#2e4a7a', '#2e2a3a', v === 0 ? '#2e4a7a' : '#ffd94d');
    disc(c, 278, 404, 7, '#ffd94d'); // whistle / watch
    // waiting passenger with newspaper
    person(c, 330, 446, 0.96, '#8a5a3b', '#ff8fab', '#5b4a8a');
    fillRR(c, 344, 388, 34, 26, 3, '#ffffff');
    line(c, 349, 396, 373, 396, '#9aa5b5', 3); line(c, 349, 403, 373, 403, '#9aa5b5', 3);
    // pigeons
    pigeon(c, 392, 428); pigeon(c, 486, 434, -1);
    if (v === 1) pigeon(c, 436, 420);
    // flower tubs
    for (const tx of [36, 516]) {
      poly(c, [[tx - 20, 386], [tx + 20, 386], [tx + 14, 414], [tx - 14, 414]], '#b5651d');
      disc(c, tx - 10, 380, 9, '#57b96a'); disc(c, tx + 8, 376, 10, '#57b96a');
      disc(c, tx - 8, 372, 6, '#ff5d8f'); disc(c, tx + 10, 368, 6, '#ffd94d');
    }
    enrich(c, v, t);
  },
};

function carriage(c, x, y, w, color, withPassenger) {
  fillRR(c, x, y, w, 150, 18, color);
  fillRR(c, x, y, w, 26, 13, 'rgba(255,255,255,0.85)');
  fillRR(c, x, y + 108, w, 16, 6, 'rgba(0,0,0,0.18)');
  for (let i = 0; i < 3; i++) {
    const wx = x + 18 + i * ((w - 36) / 3);
    fillRR(c, wx, y + 40, 42, 48, 9, '#dff4ff');
    fillRR(c, wx, y + 40, 42, 48, 9, 'rgba(0,0,0,0)');
    tri(c, wx + 4, y + 84, wx + 26, y + 44, wx + 38, y + 44, 'rgba(255,255,255,0.55)');
  }
  if (withPassenger) { // waving passenger in the middle window
    const px = x + 18 + (w - 36) / 3 + 21;
    disc(c, px, y + 62, 13, '#f2c49b');
    c.beginPath(); c.arc(px, y + 58, 13, Math.PI, Math.PI * 2); c.fillStyle = '#4a3428'; c.fill();
    disc(c, px - 4.5, y + 63, 1.9, '#33304a'); disc(c, px + 4.5, y + 63, 1.9, '#33304a');
    line(c, px + 10, y + 78, px + 22, y + 58, '#f2c49b', 7);
    fillRR(c, px - 13, y + 74, 26, 16, 6, '#ffb703');
  }
  for (const dx of [34, w - 34]) {
    disc(c, x + dx, y + 162, 19, '#33304a');
    disc(c, x + dx, y + 162, 8, '#9aa5b5');
  }
}
function suitcase(c, x, y, color) {
  shadow(c, x, y + 26, 36);
  fillRR(c, x - 32, y - 22, 64, 48, 9, color);
  line(c, x - 14, y - 22, x - 14, y + 26, 'rgba(0,0,0,0.25)', 7);
  line(c, x + 14, y - 22, x + 14, y + 26, 'rgba(0,0,0,0.25)', 7);
  c.beginPath(); c.arc(x, y - 22, 13, Math.PI, Math.PI * 2);
  c.strokeStyle = '#6b4a35'; c.lineWidth = 6; c.stroke();
  fillRR(c, x + 16, y - 8, 18, 12, 3, '#ffe9a8'); // luggage tag
}
function pigeon(c, x, y, dir = 1) {
  ellipse(c, x, y - 12, 17, 12, '#9aa5b5');
  disc(c, x + dir * 15, y - 24, 8.5, '#6b7a90');
  tri(c, x + dir * 22, y - 24, x + dir * 31, y - 21, x + dir * 22, y - 19, '#ffb703');
  disc(c, x + dir * 17, y - 26, 1.8, '#22304a');
  ellipse(c, x - dir * 3, y - 13, 10, 7, '#7d8ca3');
  tri(c, x - dir * 15, y - 14, x - dir * 28, y - 20, x - dir * 26, y - 6, '#6b7a90');
  line(c, x - 4, y - 2, x - 4, y + 4, '#e14b5a', 3);
  line(c, x + 5, y - 2, x + 5, y + 4, '#e14b5a', 3);
}

// enrich — revision detail: hilltop houses and trees, signal gantry, bench,
// luggage trolley, posters and track texture. Planted changes: the hot-air
// balloon colour and the hanging basket colour.
function enrich(c, v, t) {
  // hilltop houses, trees, birds
  house2(c, 238, 196, 46, 36, '#ffe9c9', '#c65b4e');
  house2(c, 420, 188, 42, 34, '#d9ecff', '#3a6ea5');
  for (const [tx, ty, s] of [[206, 222, 0.62], [382, 214, 0.7], [492, 222, 0.6]])
    tree(c, tx, ty, s, '#4e9e57');
  bird(c, 196, 70, 0.8); bird(c, 330, 52, 0.7);
  cloud(c, 516, 128, 0.55, 'rgba(255,255,255,0.9)');
  // hot-air balloon drifting over the hills (colour change)
  const bx = 440, by = 70 + Math.sin(t * 1.2) * 3;
  const balloonCol = v === 0 ? '#e14b5a' : '#12a594';
  ellipse(c, bx, by, 34, 40, balloonCol);
  ellipse(c, bx, by, 17, 40, 'rgba(255,255,255,0.55)');
  ellipse(c, bx - 24, by, 10, 34, 'rgba(255,217,77,0.8)');
  ellipse(c, bx + 24, by, 10, 34, 'rgba(255,217,77,0.8)');
  line(c, bx - 16, by + 36, bx - 11, by + 56, '#6b4a35', 3.5);
  line(c, bx + 16, by + 36, bx + 11, by + 56, '#6b4a35', 3.5);
  fillRR(c, bx - 14, by + 56, 28, 20, 5, '#b07a45');
  disc(c, bx, by + 52, 7, '#f2c49b'); // tiny pilot
  // station building dressing: posters, flower boxes, canopy valance
  fillRR(c, 22, 252, 40, 52, 4, '#7ac7f0');
  disc(c, 42, 270, 11, '#ffd94d'); poly(c, [[22, 304], [42, 284], [62, 304]], '#57b96a');
  text(c, 'SEASIDE', 42, 298, 9.5, '#ffffff');
  fillRR(c, 72, 252, 40, 52, 4, '#ff8fab');
  heart2(c, 92, 274, 1.0, '#e14b5a'); text(c, 'TEA ROOM', 92, 298, 9.5, '#ffffff');
  for (const fx of [44, 92]) {
    fillRR(c, fx - 14, 236, 30, 10, 4, '#8a5a36');
    disc(c, fx - 6, 234, 5.5, '#ff5d8f'); disc(c, fx + 6, 232, 5.5, '#ffd94d');
  }
  for (let i = 0; i < 9; i++) tri(c, 8 + i * 20, 150, 28 + i * 20, 150, 18 + i * 20, 166, i % 2 ? '#e14b5a' : '#ffffff');
  // hanging flower basket from the canopy edge (colour change)
  line(c, 196, 118, 196, 136, '#5b4a3a', 4);
  poly(c, [[172, 152], [220, 152], [210, 180], [182, 180]], '#8a5a36');
  const basketCol = v === 0 ? '#ff5d8f' : '#ffd94d';
  for (const [dx, dy] of [[-16, -8], [0, -15], [16, -8], [-8, 1], [9, 1]]) {
    disc(c, 196 + dx, 152 + dy, 11, '#3f9e57');
    disc(c, 196 + dx, 148 + dy, 7, basketCol);
  }
  // signal gantry, far right
  line(c, 540, 308, 540, 196, '#3c4457', 8);
  fillRR(c, 522, 168, 36, 62, 9, '#2e2a3a');
  disc(c, 540, 184, 9, '#e14b5a'); disc(c, 540, 206, 9, '#2f9e57');
  disc(c, 540, 206, 14, 'rgba(80,220,130,0.35)');
  // bench with a waiting cat + newspaper
  fillRR(c, 24, 356, 92, 12, 5, '#8a5a36');
  fillRR(c, 24, 330, 92, 10, 5, '#a9743f');
  line(c, 32, 368, 32, 392, '#5b4a3a', 7); line(c, 108, 368, 108, 392, '#5b4a3a', 7);
  cat(c, 56, 356, 0.85, '#f59e42', '#12b5a5');
  fillRR(c, 84, 342, 28, 20, 3, '#ffffff');
  line(c, 88, 349, 108, 349, '#9aa5b5', 3); line(c, 88, 355, 108, 355, '#9aa5b5', 3);
  dog(c, 302, 458, 0.7, '#ffffff');
  // platform texture: paving seams, puddle, fallen leaves
  for (let i = 0; i < 10; i++) line(c, i * 60 + 8, 318, i * 60, 398, 'rgba(140,125,100,0.4)', 3);
  ellipse(c, 404, 388, 40, 9, 'rgba(140,200,240,0.65)');
  ellipse(c, 392, 386, 16, 4, 'rgba(255,255,255,0.7)');
  for (let i = 0; i < 12; i++) ellipse(c, 24 + ((i * 89) % 512), 330 + ((i * 37) % 62), 6, 3.5, ['#e8a87c', '#d98e6a', '#f2c230'][i % 3]);
  // track ballast + grass tufts
  for (let i = 0; i < 26; i++) disc(c, 14 + ((i * 67) % 532), 406 + ((i * 23) % 46), 3.4, 'rgba(220,215,205,0.55)');
  for (const gx of [70, 238, 356, 508]) {
    line(c, gx, 458, gx - 6, 442, '#57b96a', 4); line(c, gx + 8, 458, gx + 14, 444, '#3f8e4f', 4);
  }
  // carriage dressing: route boards + door outlines
  for (const cx of [280, 456]) {
    fillRR(c, cx - 44, 206, 88, 20, 9, '#ffffff');
    text(c, cx === 280 ? 'ELMWOOD' : 'SEASIDE', cx, 217, 13, '#2e4a7a');
  }
}
function house2(c, x, y, w, h, wall, roof) {
  fillRR(c, x, y, w, h, 4, wall);
  poly(c, [[x - 6, y + 3], [x + w / 2, y - h * 0.45], [x + w + 6, y + 3]], roof);
  fillRR(c, x + w / 2 - 8, y + h - 26, 16, 26, 6, '#6b4a35');
  fillRR(c, x + 7, y + 10, 12, 14, 3, '#ffe9a8');
  fillRR(c, x + w - 19, y + 10, 12, 14, 3, '#ffe9a8');
}
function heart2(c, x, y, s, color) {
  c.beginPath();
  c.moveTo(x, y + 12 * s);
  c.bezierCurveTo(x - 20 * s, y - 4 * s, x - 12 * s, y - 18 * s, x, y - 7 * s);
  c.bezierCurveTo(x + 12 * s, y - 18 * s, x + 20 * s, y - 4 * s, x, y + 12 * s);
  c.fillStyle = color; c.fill();
}

