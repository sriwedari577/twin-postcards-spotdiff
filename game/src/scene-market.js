// scene-market.js — "Market Square": stalls, bunting, a clock tower and a dog.
import { skyGrad, sun, cloud, bird, windowPane, awning, bunting, clockFace, person, dog, crate, disc, ellipse, tri, line, fillRR, shadow, flower , text, cat, barrel, tree, poly } from './paint-kit.js';

export const market = {
  id: 'market', name: 'Market Square', short: 'Market', place: 'the market', time: 195,
  diffs: [
    { x: 280, y: 62, r: 36, label: 'the middle bunting flag changed colour' },
    { x: 280, y: 140, r: 38, label: 'the tower clock tells a new time' },
    { x: 108, y: 232, r: 50, hx: 98, hy: 52, label: 'the fruit stall awning turned green' },
    { x: 108, y: 338, r: 42, hx: 98, hy: 46, label: 'the apples became oranges' },
    { x: 452, y: 342, r: 38, label: 'a pumpkin appeared on the stall' },
    { x: 332, y: 408, r: 38, hx: 64, hy: 54, hdx: -14, hdy: -14, label: 'the market dog wandered off' },
    { x: 408, y: 232, r: 36, label: 'the balloon changed colour' },
    { x: 486, y: 150, r: 36, label: 'the window flower box vanished' },
    { x: 280, y: 336, r: 34, hx: 44, hy: 40, hdy: -8, label: 'the market cat wandered off' },
    { x: 206, y: 186, r: 32, label: 'the hanging basket turned yellow' },
  ],
  draw(c, v, t) {
    skyGrad(c, '#8fd0f5', '#e8f7ff', 300);
    sun(c, 56, 54, 26);
    cloud(c, 452, 48, 0.75);
    bird(c, 150, 66, 0.9); bird(c, 182, 48, 0.7);
    // back buildings
    fillRR(c, 0, 118, 150, 190, 4, '#ffd9a0');
    fillRR(c, 410, 108, 150, 200, 4, '#ffc4c4');
    tri(c, -8, 122, 158, 122, 75, 76, '#c65b4e');
    tri(c, 402, 112, 568, 112, 485, 62, '#3a6ea5');
    windowPane(c, 26, 148, 26, 34); windowPane(c, 86, 148, 26, 34);
    windowPane(c, 26, 214, 26, 34); windowPane(c, 86, 214, 26, 34);
    windowPane(c, 436, 196, 26, 34); windowPane(c, 500, 196, 26, 34);
    windowPane(c, 473, 128, 26, 32);
    if (v === 0) { // flower box under the top-right window
      fillRR(c, 466, 162, 40, 12, 4, '#8a5a36');
      flower(c, 474, 176, 0.75, '#e14b5a'); flower(c, 486, 178, 0.8, '#ff8fab'); flower(c, 498, 176, 0.75, '#ffb703');
    }
    // clock tower, centre
    fillRR(c, 238, 96, 84, 212, 5, '#f2e3c6');
    tri(c, 230, 100, 330, 100, 280, 44, '#12a594');
    disc(c, 280, 40, 6, '#ffb703');
    if (v === 0) clockFace(c, 280, 140, 27, (10.17 / 12) * Math.PI * 2, (10 / 60) * Math.PI * 2);
    else clockFace(c, 280, 140, 27, (4.67 / 12) * Math.PI * 2, (40 / 60) * Math.PI * 2);
    fillRR(c, 262, 252, 36, 56, 16, '#6b4a35');
    windowPane(c, 268, 196, 24, 30);
    // bunting across the square (middle flag is the planted change)
    bunting(c, 8, 30, 552, 30, ['#e14b5a', '#ffb703', '#12a594', '#3a6ea5'], 20,
      (i) => (i === 4 ? (v === 0 ? '#e14b5a' : '#7c3aed') : null));
    // cobbled square
    c.fillStyle = '#e6d3ae'; c.fillRect(0, 308, 560, 152);
    for (let row = 0; row < 4; row++)
      for (let i = 0; i < 9; i++)
        ellipse(c, 34 + i * 62 + (row % 2) * 28, 330 + row * 34, 24, 8, 'rgba(160,130,85,0.28)');
    // left fruit stall
    stall(c, 108, v === 0 ? '#e14b5a' : '#2f9e57');
    fruitPile(c, 74, 338, v === 0 ? '#e14b5a' : '#ff8c1a');
    fruitPile(c, 140, 342, '#ffd94d');
    crate(c, 34, 392, 52, 40); crate(c, 140, 398, 46, 36, '#c08d58');
    // right veg stall
    stall(c, 452, '#3a6ea5');
    fruitPile(c, 408, 340, '#7ac74f');
    if (v === 1) pumpkin(c, 452, 344);
    else fruitPile(c, 452, 342, '#b388eb');
    fruitPile(c, 498, 340, '#ff6b6b');
    crate(c, 470, 396, 54, 40);
    // shoppers
    person(c, 232, 438, 1.0, '#8a5a3b', '#12a594', '#5b4a8a');
    person(c, 392, 442, 0.92, '#f2c49b', '#ff8fab', '#3a6ea5');
    // balloon in the right shopper's hand
    const bob = Math.sin(t * 2) * 3;
    line(c, 414, 398, 408, 262 + bob, 'rgba(60,60,90,0.7)', 2);
    ellipse(c, 408, 232 + bob, 21, 27, v === 0 ? '#ff5d8f' : '#12b5a5');
    tri(c, 403, 258 + bob, 413, 258 + bob, 408, 266 + bob, v === 0 ? '#d13a6e' : '#0a8a7d');
    ellipse(c, 400, 220 + bob, 6, 10, 'rgba(255,255,255,0.55)');
    if (v === 0) { shadow(c, 332, 434, 38); dog(c, 326, 432, 1.05); }
    flower(c, 196, 448, 0.9, '#e14b5a'); flower(c, 216, 452, 0.8, '#ffb703');
    flower(c, 520, 450, 0.9, '#b388eb');
    enrich(c, v, t);
  },
};

function stall(c, cx, awningColor) {
  shadow(c, cx, 392, 92);
  line(c, cx - 78, 388, cx - 78, 252, '#6b4a35', 7);
  line(c, cx + 78, 388, cx + 78, 252, '#6b4a35', 7);
  fillRR(c, cx - 88, 318, 176, 58, 6, '#a9743f');
  fillRR(c, cx - 88, 318, 176, 14, 6, '#c08d58');
  awning(c, cx - 92, 222, 184, awningColor, '#ffffff');
}
function fruitPile(c, x, y, color) {
  for (const [dx, dy] of [[-24, 0], [0, -4], [24, 0], [-12, -16], [12, -16], [0, -26]]) {
    disc(c, x + dx, y + dy, 13, color);
    disc(c, x + dx - 4, y + dy - 4, 4, 'rgba(255,255,255,0.5)');
  }
}
function pumpkin(c, x, y) {
  ellipse(c, x, y - 8, 30, 24, '#ff7b1c');
  for (const dx of [-16, 0, 16]) {
    c.beginPath(); c.ellipse(x + dx, y - 8, 9, 23, 0, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(180,80,10,0.65)'; c.lineWidth = 3; c.stroke();
  }
  fillRR(c, x - 4, y - 40, 8, 14, 3, '#3f8e4f');
}

// enrich — revision detail: brickwork, shutters, stall goods, planters,
// extra shoppers' props and signage. Planted changes: the cat on its crate
// (v0 only) and the hanging basket colour.
function enrich(c, v, t) {
  // sky extras
  cloud(c, 330, 34, 0.55, 'rgba(255,255,255,0.9)');
  bird(c, 96, 108, 0.75); bird(c, 512, 92, 0.8);
  // building texture: brick courses, shutters, chimneys, shop signs
  for (let r = 0; r < 6; r++) line(c, 4, 140 + r * 30, 146, 140 + r * 30, 'rgba(190,140,90,0.35)', 3);
  for (let r = 0; r < 6; r++) line(c, 414, 130 + r * 30, 556, 130 + r * 30, 'rgba(190,110,110,0.35)', 3);
  fillRR(c, 116, 66, 18, 34, 3, '#9a5a4a'); fillRR(c, 428, 58, 18, 34, 3, '#9a5a4a');
  ellipse(c, 126, 58, 12, 8, 'rgba(255,255,255,0.85)');
  for (const [sx, sy] of [[14, 148], [122, 148], [424, 196], [538, 196]]) {
    fillRR(c, sx, sy, 12, 34, 3, '#12a594');
    for (let i = 0; i < 4; i++) line(c, sx + 2, sy + 6 + i * 8, sx + 10, sy + 6 + i * 8, 'rgba(0,0,0,0.25)', 2.5);
  }
  fillRR(c, 16, 262, 92, 24, 7, '#33504a'); text(c, 'BAKERY', 62, 275, 15, '#ffe9a8');
  fillRR(c, 452, 262, 92, 24, 7, '#7a2a4a'); text(c, 'FLOWERS', 498, 275, 15, '#ffe9a8');
  // clock tower: ivy, arched niches, weathervane
  for (let i = 0; i < 12; i++) disc(c, 244 + ((i * 13) % 26), 190 + i * 10, 8, i % 2 ? '#4e9e57' : '#57b96a');
  line(c, 280, 44, 280, 24, '#3c4457', 4); tri(c, 280, 24, 302, 29, 280, 34, '#e14b5a');
  disc(c, 280, 24, 4.5, '#ffd94d');
  // hanging flower basket on the tower (colour change)
  line(c, 206, 150, 206, 168, '#5b4a3a', 4);
  line(c, 232, 158, 206, 168, '#5b4a3a', 4);
  poly(c, [[182, 186], [230, 186], [220, 214], [192, 214]], '#8a5a36');
  const basketCol = v === 0 ? '#ff5d8f' : '#ffd94d';
  for (const [dx, dy] of [[-16, -8], [0, -14], [16, -8], [-8, 0], [9, 0]]) {
    disc(c, 206 + dx, 186 + dy, 11, '#3f9e57');
    disc(c, 206 + dx, 182 + dy, 7, basketCol);
  }
  // stall goods: jars, bread, cheese, price tags
  for (const [jx, col] of [[36, '#e14b5a'], [60, '#ffb703'], [164, '#12a594']]) {
    fillRR(c, jx, 292, 18, 28, 5, 'rgba(210,240,250,0.85)');
    disc(c, jx + 9, 308, 6.5, col); disc(c, jx + 9, 298, 5.5, col);
    fillRR(c, jx - 2, 286, 22, 8, 3, '#b5651d');
  }
  for (const [jx, col] of [[378, '#7ac74f'], [524, '#ff8fab']]) {
    fillRR(c, jx, 292, 18, 28, 5, 'rgba(210,240,250,0.85)');
    disc(c, jx + 9, 308, 6.5, col); fillRR(c, jx - 2, 286, 22, 8, 3, '#b5651d');
  }
  disc(c, 196, 330, 17, '#ffd94d'); disc(c, 196, 330, 17, 'rgba(0,0,0,0)'); // cheese wheel
  poly(c, [[196, 330], [212, 318], [212, 342]], '#fff3c4');
  for (const [tx, ty] of [[74, 366], [140, 370], [408, 368], [498, 366]]) {
    fillRR(c, tx - 14, ty - 9, 28, 18, 4, '#ffffff');
    text(c, '2', tx, ty + 1, 13, '#c0392b');
  }
  // sacks, barrels, planters, little tree
  barrel(c, 24, 452, 0.95, '#9a6a42'); barrel(c, 536, 452, 0.95, '#7a9e57');
  ellipse(c, 66, 438, 24, 19, '#d9c39a'); ellipse(c, 494, 438, 24, 19, '#d9c39a');
  line(c, 52, 424, 80, 424, '#b39a6e', 5); line(c, 480, 424, 508, 424, '#b39a6e', 5);
  for (let i = 0; i < 5; i++) flower(c, 24 + i * 26, 352, 0.75, ['#ff5d8f', '#ffd94d', '#b388eb'][i % 3]);
  // market cat on a crate, centre (vanishes)
  crate(c, 248, 352, 64, 46);
  if (v === 0) { shadow(c, 280, 358, 32); cat(c, 274, 352, 1.1, '#f59e42', '#12b5a5'); }
  else { ellipse(c, 280, 352, 26, 8, '#c08d58'); disc(c, 262, 344, 7, '#ff8fab'); disc(c, 298, 346, 7, '#ffd94d'); }
  // shoppers' baskets + a pram-side teddy on the cobbles
  poly(c, [[206, 404], [234, 404], [228, 430], [212, 430]], '#b07a45');
  disc(c, 216, 402, 8, '#e14b5a'); disc(c, 228, 400, 8, '#ffb703');
  disc(c, 448, 436, 13, '#c98d5a'); disc(c, 438, 424, 7, '#c98d5a'); disc(c, 458, 424, 7, '#c98d5a');
  ellipse(c, 448, 452, 15, 10, '#c98d5a'); disc(c, 443, 434, 2.2, '#33304a'); disc(c, 453, 434, 2.2, '#33304a');
  // pigeons pecking
  for (const [px, py] of [[176, 448], [368, 452]]) {
    ellipse(c, px, py - 10, 15, 10, '#9aa5b5'); disc(c, px + 14, py - 19, 7.5, '#6b7a90');
    tri(c, px + 20, py - 19, px + 28, py - 16, px + 20, py - 14, '#ffb703');
    line(c, px - 3, py - 1, px - 3, py + 5, '#e14b5a', 3);
  }
  void t;
}

