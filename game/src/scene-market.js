// scene-market.js — "Market Square": stalls, bunting, a clock tower and a dog.
import { skyGrad, sun, cloud, bird, windowPane, awning, bunting, clockFace, person, dog, crate, disc, ellipse, tri, line, fillRR, shadow, flower } from './paint-kit.js';

export const market = {
  id: 'market', name: 'Market Square', place: 'the market', time: 170,
  diffs: [
    { x: 280, y: 62, r: 36, label: 'the middle bunting flag changed colour' },
    { x: 280, y: 140, r: 38, label: 'the tower clock tells a new time' },
    { x: 108, y: 232, r: 50, hx: 98, hy: 52, label: 'the fruit stall awning turned green' },
    { x: 108, y: 338, r: 42, hx: 98, hy: 46, label: 'the apples became oranges' },
    { x: 452, y: 342, r: 38, label: 'a pumpkin appeared on the stall' },
    { x: 332, y: 408, r: 38, hx: 64, hy: 54, hdx: -14, hdy: -14, label: 'the market dog wandered off' },
    { x: 408, y: 232, r: 36, label: 'the balloon changed colour' },
    { x: 486, y: 150, r: 36, label: 'the window flower box vanished' },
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
