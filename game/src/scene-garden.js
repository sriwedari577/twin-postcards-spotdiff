// scene-garden.js — "Garden Party": fountain, picnic blanket and a gnome.
import { skyGrad, sun, cloud, bird, tree, flower, disc, ellipse, tri, line, fillRR, shadow } from './paint-kit.js';

export const garden = {
  id: 'garden', name: 'Garden Party', place: 'the garden', time: 155,
  diffs: [
    { x: 104, y: 142, r: 50, hx: 74, hy: 80, label: 'the apples turned into plums' },
    { x: 392, y: 104, r: 34, label: 'a butterfly fluttered away' },
    { x: 432, y: 196, r: 36, label: 'a birdhouse appeared on the fence' },
    { x: 492, y: 252, r: 42, hx: 48, hy: 92, hdy: -10, label: 'the tall sunflower shrank' },
    { x: 280, y: 330, r: 42, label: 'a duck moved into the fountain' },
    { x: 148, y: 388, r: 40, label: 'the picnic cake became a watermelon' },
    { x: 348, y: 414, r: 36, label: 'the watering can vanished' },
    { x: 458, y: 360, r: 46, hx: 50, hy: 74, hdy: -24, label: 'the gnome swapped his hat' },
  ],
  draw(c, v, t) {
    skyGrad(c, '#8fd8f7', '#e6f9ff', 300);
    sun(c, 512, 52, 25);
    cloud(c, 238, 50, 0.85); cloud(c, 420, 84, 0.6);
    bird(c, 320, 70, 0.8);
    if (v === 0) butterfly(c, 392, 104 + Math.sin(t * 3) * 4, '#ff8fab');
    butterfly(c, 196, 120 + Math.cos(t * 2.4) * 4, '#7ac7f0');
    // lawn + hedge + fence
    c.fillStyle = '#7ac74f'; c.fillRect(0, 268, 560, 192);
    c.fillStyle = '#93d96b'; c.fillRect(0, 268, 560, 26);
    for (let i = 0; i < 12; i++) disc(c, 24 + i * 48, 272, 26, '#4e9e57');
    for (let i = 0; i < 9; i++) {
      fillRR(c, 356 + i * 24, 168, 13, 86, 5, '#f3e5cf');
      tri(c, 356 + i * 24, 170, 369 + i * 24, 170, 362.5 + i * 24, 156, '#f3e5cf');
    }
    fillRR(c, 350, 192, 210, 9, 4, '#e2cda6');
    fillRR(c, 350, 228, 210, 9, 4, '#e2cda6');
    if (v === 1) birdhouse(c, 432, 196);
    // apple / plum tree
    shadow(c, 104, 316, 74);
    tree(c, 104, 314, 1.55, '#3f9e57');
    const fruit = v === 0 ? '#e14b5a' : '#7c3aed';
    for (const [fx, fy] of [[62, 168], [96, 132], [138, 158], [78, 206], [126, 200], [104, 172], [148, 120], [58, 128]]) {
      disc(c, fx, fy, 10, fruit);
      disc(c, fx - 3, fy - 3, 3.2, 'rgba(255,255,255,0.6)');
      ellipse(c, fx + 7, fy - 10, 6, 3.4, '#57b96a');
    }
    // flower beds
    for (let i = 0; i < 7; i++) flower(c, 30 + i * 34, 352, 0.95, ['#ff5d8f', '#ffb703', '#b388eb'][i % 3]);
    for (let i = 0; i < 5; i++) flower(c, 392 + i * 36, 330, 0.9, ['#ff8fab', '#ffd94d', '#7ac7f0'][i % 3]);
    // sunflowers, right (the tall one shrinks)
    sunflower(c, 492, 330, v === 0 ? 1.25 : 0.62);
    sunflower(c, 530, 336, 0.9);
    // fountain, centre
    shadow(c, 280, 392, 96);
    ellipse(c, 280, 366, 92, 26, '#b9c6d6');
    ellipse(c, 280, 358, 92, 26, '#dbe7f2');
    ellipse(c, 280, 358, 76, 19, '#57b8e0');
    fillRR(c, 268, 296, 24, 58, 8, '#b9c6d6');
    ellipse(c, 280, 298, 42, 13, '#dbe7f2');
    ellipse(c, 280, 296, 33, 9, '#57b8e0');
    disc(c, 280, 282, 11, '#b9c6d6');
    c.strokeStyle = 'rgba(140,215,250,0.9)'; c.lineWidth = 4; c.lineCap = 'round';
    for (const dx of [-30, -14, 14, 30]) {
      c.beginPath(); c.moveTo(280, 274);
      c.quadraticCurveTo(280 + dx * 1.5, 292, 280 + dx * 1.9, 350); c.stroke();
    }
    if (v === 1) duck(c, 280, 352);
    // picnic blanket + food
    poly2(c, [[64, 404], [232, 404], [256, 448], [40, 448]], '#ffffff');
    for (let i = 0; i < 4; i++) poly2(c, [[64 + i * 42, 404], [85 + i * 42, 404], [94 + i * 42, 448], [61 + i * 42, 448]], 'rgba(225,75,90,0.75)');
    if (v === 0) picnicCake(c, 148, 414); else watermelon(c, 148, 416);
    disc(c, 96, 428, 13, '#ffffff'); disc(c, 96, 428, 8, '#ffd9a0');
    disc(c, 202, 428, 13, '#ffffff'); disc(c, 202, 428, 8, '#ffb3c2');
    fillRR(c, 70, 386, 34, 24, 6, '#b07a45'); // basket
    line(c, 74, 388, 87, 368, '#8a5a36', 4); line(c, 100, 388, 87, 368, '#8a5a36', 4);
    // watering can
    if (v === 0) {
      shadow(c, 348, 438, 34);
      fillRR(c, 326, 400, 44, 36, 9, '#12a594');
      tri(c, 326, 424, 300, 398, 314, 392, '#0a8a7d');
      disc(c, 306, 394, 8, '#0a8a7d');
      c.beginPath(); c.arc(348, 402, 17, Math.PI, Math.PI * 2);
      c.strokeStyle = '#0a8a7d'; c.lineWidth = 6; c.stroke();
    }
    // gnome
    shadow(c, 458, 430, 34);
    gnome(c, 458, 428, v === 0 ? '#e14b5a' : '#3a6ea5');
    // stepping stones + bee
    for (const [sx, sy] of [[268, 430], [316, 446], [404, 440]]) ellipse(c, sx, sy, 24, 9, '#cfd8e3');
    const bx = 238 + Math.sin(t * 1.8) * 14, by = 196 + Math.cos(t * 2.6) * 8;
    ellipse(c, bx, by, 11, 8, '#ffd94d');
    line(c, bx - 3, by - 7, bx - 3, by + 7, '#33304a', 4);
    line(c, bx + 4, by - 7, bx + 4, by + 7, '#33304a', 4);
    ellipse(c, bx - 2, by - 12, 8, 5, 'rgba(255,255,255,0.8)');
  },
};

function poly2(c, pts, color) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fillStyle = color; c.fill();
}
function butterfly(c, x, y, color) {
  ellipse(c, x - 13, y - 6, 14, 9, color); ellipse(c, x + 13, y - 6, 14, 9, color);
  ellipse(c, x - 11, y + 8, 11, 7, color); ellipse(c, x + 11, y + 8, 11, 7, color);
  ellipse(c, x, y, 4, 13, '#33304a');
  line(c, x, y - 12, x - 9, y - 22, '#33304a', 2.5);
  line(c, x, y - 12, x + 9, y - 22, '#33304a', 2.5);
}
function birdhouse(c, x, y) {
  fillRR(c, x - 22, y - 16, 44, 48, 5, '#ffb703');
  tri(c, x - 28, y - 14, x + 28, y - 14, x, y - 40, '#e14b5a');
  disc(c, x, y + 2, 10, '#5b4a3a');
  line(c, x - 12, y + 22, x + 12, y + 22, '#8a5a36', 5);
  disc(c, x, y + 12, 5, '#7ac7f0'); // peek-a-boo chick
}
function sunflower(c, x, groundY, s) {
  line(c, x, groundY, x, groundY - 92 * s, '#3f8e4f', 6);
  ellipse(c, x - 14 * s, groundY - 44 * s, 15 * s, 7 * s, '#57b96a');
  ellipse(c, x + 14 * s, groundY - 62 * s, 15 * s, 7 * s, '#57b96a');
  const hy = groundY - 104 * s;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    ellipse(c, x + Math.cos(a) * 20 * s, hy + Math.sin(a) * 20 * s, 11 * s, 6 * s, '#ffb703');
  }
  disc(c, x, hy, 16 * s, '#7a4a21');
  for (const [dx, dy] of [[-6, -4], [5, -6], [0, 5], [-7, 6], [7, 4]])
    disc(c, x + dx * s, hy + dy * s, 2.4 * s, '#a9743f');
}
function duck(c, x, y) {
  ellipse(c, x, y, 26, 16, '#ffd94d');
  disc(c, x + 22, y - 16, 13, '#ffd94d');
  ellipse(c, x + 36, y - 13, 10, 5.5, '#ff8c1a');
  disc(c, x + 25, y - 19, 2.4, '#33304a');
  ellipse(c, x - 4, y - 2, 15, 9, '#f2c230');
  tri(c, x - 24, y - 4, x - 38, y - 14, x - 34, y + 4, '#f2c230');
}
function picnicCake(c, x, y) {
  fillRR(c, x - 30, y - 26, 60, 26, 6, '#ff8fab');
  fillRR(c, x - 30, y - 26, 60, 10, 5, '#ffffff');
  for (const dx of [-18, 0, 18]) disc(c, x + dx, y - 32, 7, '#e14b5a');
  ellipse(c, x, y + 2, 38, 7, '#dbe7f2');
}
function watermelon(c, x, y) {
  c.beginPath(); c.arc(x, y - 8, 32, 0, Math.PI); c.closePath();
  c.fillStyle = '#2f9e57'; c.fill();
  c.beginPath(); c.arc(x, y - 8, 26, 0, Math.PI); c.closePath();
  c.fillStyle = '#ff5d73'; c.fill();
  for (const [dx, dy] of [[-14, 6], [0, 12], [14, 6], [-7, 16], [8, 17]])
    ellipse(c, x + dx, y - 8 + dy, 2.6, 4, '#33304a');
  ellipse(c, x, y + 2, 38, 7, '#dbe7f2');
}
function gnome(c, x, y, hat) {
  fillRR(c, x - 17, y - 34, 34, 34, 9, '#3a6ea5');       // coat
  ellipse(c, x, y - 38, 17, 20, '#ffffff');              // beard
  disc(c, x, y - 52, 12, '#f2c49b');                     // face
  disc(c, x, y - 47, 5, '#e8a87c');                      // nose
  tri(c, x - 18, y - 58, x + 18, y - 58, x + 4, y - 104, hat);
  disc(c, x + 4, y - 104, 6, '#ffffff');
  line(c, x - 10, y, x - 12, y + 2, '#33304a', 8);
  line(c, x + 10, y, x + 12, y + 2, '#33304a', 8);
}
