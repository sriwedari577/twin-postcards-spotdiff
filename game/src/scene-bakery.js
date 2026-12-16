// scene-bakery.js — "The Corner Bakery": shelves of bread, cakes and a cat.
import { cat, disc, ellipse, tri, poly, line, fillRR, shadow, heart, star, text } from './paint-kit.js';

export const bakery = {
  id: 'bakery', name: 'The Corner Bakery', place: 'the bakery', time: 165,
  diffs: [
    { x: 88, y: 92, r: 40, label: 'the shop sign swapped croissant for pretzel' },
    { x: 280, y: 66, r: 38, label: 'the lamp shade turned pink' },
    { x: 388, y: 96, r: 34, label: 'the menu heart became a star' },
    { x: 150, y: 216, r: 36, label: 'the sweet jar changed flavour' },
    { x: 282, y: 192, r: 38, label: 'a loaf left the shelf' },
    { x: 472, y: 168, r: 40, label: 'the window cat turned grey' },
    { x: 432, y: 282, r: 52, hx: 62, hy: 90, hdy: -26, label: 'the celebration cake lost a tier' },
    { x: 206, y: 306, r: 36, label: 'an extra cupcake appeared' },
  ],
  draw(c, v, t) {
    // warm wall + chequered floor
    c.fillStyle = '#f7e3c2'; c.fillRect(0, 0, 560, 368);
    for (let i = 0; i < 10; i++) fillRR(c, i * 58 + 6, 18, 44, 330, 8, 'rgba(230,190,140,0.35)');
    for (let r2 = 0; r2 < 3; r2++) for (let i = 0; i < 10; i++)
      if ((i + r2) % 2) { c.fillStyle = '#d98e6a'; c.fillRect(i * 56, 368 + r2 * 31, 56, 31); }
      else { c.fillStyle = '#f3d9b8'; c.fillRect(i * 56, 368 + r2 * 31, 56, 31); }
    // hanging sign (croissant vs pretzel)
    line(c, 88, 0, 88, 44, '#6b4a35', 4);
    disc(c, 88, 92, 46, '#fff8ec'); disc(c, 88, 92, 46, 'rgba(0,0,0,0)');
    c.beginPath(); c.arc(88, 92, 46, 0, Math.PI * 2); c.strokeStyle = '#b5651d'; c.lineWidth = 6; c.stroke();
    if (v === 0) croissant(c, 88, 92); else pretzel(c, 88, 92);
    text(c, 'BAKES', 88, 152, 17, '#8a5a36');
    // pendant lamp
    line(c, 280, 0, 280, 34, '#3c4457', 4);
    disc(c, 280, 78, 34, 'rgba(255,224,140,0.4)');
    tri(c, 246, 78, 314, 78, 280, 34, v === 0 ? '#12a594' : '#ff5d8f');
    disc(c, 280, 80, 11, '#ffe9a8');
    // menu board
    fillRR(c, 338, 52, 100, 92, 8, '#33504a');
    fillRR(c, 346, 60, 84, 76, 5, '#3f655c');
    text(c, 'TODAY', 388, 74, 15, '#ffe9a8');
    if (v === 0) heart(c, 388, 98, 1.15, '#ff5d8f'); else star(c, 388, 96, 17, '#ffd94d');
    for (let i = 0; i < 3; i++) line(c, 358, 118 + i * 9, 418 - i * 14, 118 + i * 9, 'rgba(255,255,255,0.75)', 3.5);
    // arched window with cat
    fillRR(c, 446, 62, 96, 150, 44, '#ffffff');
    fillRR(c, 454, 70, 80, 134, 38, '#bfe6f7');
    disc(c, 512, 96, 14, '#ffd94d');
    ellipse(c, 482, 104, 22, 10, '#ffffff'); ellipse(c, 500, 112, 18, 8, '#ffffff');
    line(c, 494, 72, 494, 204, '#ffffff', 6);
    fillRR(c, 440, 202, 108, 12, 5, '#b5651d');
    shadow(c, 468, 204, 30);
    cat(c, 462, 202, 1.0, v === 0 ? '#f59e42' : '#8d93a5', '#e14b5a');
    // shelves of bread
    shelf(c, 196); shelf(c, 262);
    loaf(c, 196, 188); loaf(c, 238, 188);
    if (v === 0) loaf(c, 282, 188);
    loaf(c, 326, 188, '#c98d5a'); loaf(c, 366, 188);
    roll(c, 204, 254); roll(c, 240, 254, '#e8b06a'); roll(c, 278, 254);
    roll(c, 316, 254, '#e8b06a'); roll(c, 352, 254); roll(c, 386, 254, '#e8b06a');
    // sweet jars, left counter run
    jar(c, 56, 262, '#7ac74f'); jar(c, 104, 262, '#ffb703'); jar(c, 152, 262, v === 0 ? '#e14b5a' : '#12b5a5');
    tri(c, 36, 276, 36, 294, 52, 276, '#8a5a36'); tri(c, 188, 276, 188, 294, 172, 276, '#8a5a36');
    fillRR(c, 24, 262, 176, 14, 5, '#b5651d');
    // main counter
    shadow(c, 300, 442, 240);
    fillRR(c, 44, 344, 472, 96, 10, '#a9743f');
    fillRR(c, 34, 330, 492, 24, 10, '#e8c39a');
    for (let i = 0; i < 5; i++) fillRR(c, 70 + i * 92, 368, 64, 52, 8, 'rgba(120,75,40,0.45)');
    // goodies on the counter
    cupcake(c, 110, 330, '#ff8fab');
    if (v === 1) cupcake(c, 206, 330, '#7ac74f');
    cupcake(c, 160, 330, '#b388eb');
    loaf(c, 292, 322); roll(c, 340, 324, '#e8b06a');
    // celebration cake on a stand
    line(c, 432, 330, 432, 306, '#8d93a5', 6);
    ellipse(c, 432, 330, 44, 8, '#c9cedb');
    cakeTier(c, 432, 306, 78, '#ff8fab');
    cakeTier(c, 432, 272, 58, '#ffd9e8');
    if (v === 0) cakeTier(c, 432, 244, 40, '#ff8fab');
    const topY = v === 0 ? 222 : 250;
    disc(c, 432, topY, 9, '#e14b5a'); line(c, 432, topY - 8, 438, topY - 16, '#3f8e4f', 3);
    // bunting of paper flags under the ceiling
    for (let i = 0; i < 12; i++) {
      const fx = 16 + i * 46, fy = 8 + Math.sin(i * 0.9) * 4;
      tri(c, fx, fy, fx + 26, fy, fx + 13, fy + 22, ['#e14b5a', '#ffb703', '#12a594', '#ff8fab'][i % 4]);
    }
    void t;
  },
};

function shelf(c, y) {
  fillRR(c, 172, y, 238, 12, 5, '#b5651d');
  tri(c, 186, y + 12, 186, y + 30, 204, y + 12, '#8a5a36');
  tri(c, 396, y + 12, 396, y + 30, 378, y + 12, '#8a5a36');
}
function loaf(c, x, y, color = '#e0a458') {
  ellipse(c, x, y - 12, 26, 17, color);
  for (const dx of [-12, 0, 12]) line(c, x + dx - 5, y - 24, x + dx + 5, y - 14, 'rgba(150,90,35,0.7)', 3.5);
}
function roll(c, x, y, color = '#eec27f') {
  disc(c, x, y - 12, 15, color);
  c.beginPath(); c.arc(x, y - 12, 8, 0.4, 4.6); c.strokeStyle = 'rgba(150,90,35,0.65)'; c.lineWidth = 3; c.stroke();
}
function jar(c, x, y, candy) {
  fillRR(c, x - 21, y - 62, 42, 62, 10, 'rgba(210,240,250,0.75)');
  for (let i = 0; i < 8; i++) disc(c, x - 14 + (i % 3) * 14, y - 14 - Math.floor(i / 3) * 16, 7.5, candy);
  fillRR(c, x - 24, y - 74, 48, 14, 6, '#b5651d');
  disc(c, x, y - 80, 6, '#8a5a36');
}
function cupcake(c, x, y, frosting) {
  poly(c, [[x - 17, y - 24], [x + 17, y - 24], [x + 12, y], [x - 12, y]], '#e8b06a');
  for (const dx of [-8, 0, 8]) line(c, x + dx, y - 22, x + dx * 0.7, y - 3, 'rgba(150,90,35,0.55)', 3);
  disc(c, x - 11, y - 28, 10, frosting); disc(c, x + 11, y - 28, 10, frosting); disc(c, x, y - 38, 11, frosting);
  disc(c, x, y - 50, 6, '#e14b5a');
}
function cakeTier(c, cx, baseY, w, color) {
  fillRR(c, cx - w / 2, baseY - 30, w, 30, 7, color);
  fillRR(c, cx - w / 2, baseY - 30, w, 11, 6, '#ffffff');
  for (let i = 0; i < 4; i++) disc(c, cx - w / 2 + 12 + i * ((w - 24) / 3), baseY - 12, 4, '#e14b5a');
}
function croissant(c, x, y) {
  c.beginPath(); c.arc(x, y + 6, 26, Math.PI * 1.05, Math.PI * 1.95);
  c.strokeStyle = '#e0a458'; c.lineWidth = 19; c.lineCap = 'round'; c.stroke();
  for (const a of [1.25, 1.5, 1.75]) {
    const px = x + Math.cos(a * Math.PI) * 26, py = y + 6 + Math.sin(a * Math.PI) * 26;
    line(c, px - 6, py - 6, px + 6, py + 6, 'rgba(150,90,35,0.7)', 3.5);
  }
}
function pretzel(c, x, y) {
  c.beginPath(); c.arc(x, y, 24, 0, Math.PI * 2);
  c.strokeStyle = '#b5651d'; c.lineWidth = 13; c.stroke();
  line(c, x - 17, y - 14, x + 17, y + 16, '#b5651d', 12);
  line(c, x + 17, y - 14, x - 17, y + 16, '#c9742c', 12);
  for (const [dx, dy] of [[-14, -18], [10, -22], [18, 6], [-18, 10], [0, 0]])
    disc(c, x + dx, y + dy, 2.6, '#ffffff');
}
