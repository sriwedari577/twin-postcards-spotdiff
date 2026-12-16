// scene-garden.js — "Garden Party": fountain, picnic blanket and a gnome.
import { skyGrad, sun, cloud, bird, tree, flower, disc, ellipse, tri, line, fillRR, shadow , cat, person, bunting, text, poly, star } from './paint-kit.js';

export const garden = {
  id: 'garden', name: 'Garden Party', short: 'Garden', place: 'the garden', time: 185,
  diffs: [
    { x: 104, y: 142, r: 50, hx: 74, hy: 80, label: 'the apples turned into plums' },
    { x: 392, y: 104, r: 34, label: 'a butterfly fluttered away' },
    { x: 432, y: 196, r: 36, label: 'a birdhouse appeared on the fence' },
    { x: 492, y: 252, r: 42, hx: 48, hy: 92, hdy: -10, label: 'the tall sunflower shrank' },
    { x: 280, y: 330, r: 42, label: 'a duck moved into the fountain' },
    { x: 148, y: 388, r: 40, hx: 48, hy: 42, hdy: 6, label: 'the picnic cake became a watermelon' },
    { x: 348, y: 414, r: 36, hx: 48, hy: 40, label: 'the watering can vanished' },
    { x: 458, y: 360, r: 46, hx: 50, hy: 74, hdy: -24, label: 'the gnome swapped his hat' },
    { x: 262, y: 112, r: 34, label: 'the party balloon turned teal' },
    { x: 252, y: 430, r: 28, hx: 52, hy: 40, label: 'the hedgehog shuffled away' },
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
    enrich(c, v, t);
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

// enrich — revision detail: distant hills and trees, lantern string, party
// guests, picnic extras, flower borders and lawn texture. Planted changes:
// the party balloon colour and the hedgehog (v0 only).
function enrich(c, v, t) {
  // distant hills + tree line behind the hedge
  poly(c, [[150, 272], [270, 196], [400, 272]], 'rgba(120,190,150,0.8)');
  poly(c, [[330, 272], [460, 208], [560, 272]], 'rgba(100,175,140,0.8)');
  for (const [tx, ty, s] of [[206, 262, 0.65], [318, 256, 0.75], [540, 262, 0.7]])
    tree(c, tx, ty, s, '#4e9e57');
  cloud(c, 96, 52, 0.6, 'rgba(255,255,255,0.9)');
  bird(c, 356, 132, 0.75); bird(c, 150, 196, 0.7);
  // party balloon tied to the fountain rail (colour change)
  const bob = Math.sin(t * 2.1) * 3;
  line(c, 262, 288, 262, 146 + bob, 'rgba(60,60,90,0.65)', 2.2);
  ellipse(c, 262, 112 + bob, 25, 32, v === 0 ? '#ff5d8f' : '#12b5a5');
  tri(c, 256, 142 + bob, 268, 142 + bob, 262, 150 + bob, v === 0 ? '#d13a6e' : '#0a8a7d');
  ellipse(c, 252, 98 + bob, 7, 12, 'rgba(255,255,255,0.55)');
  star(c, 262, 112 + bob, 11, '#ffffff');
  // lantern + bunting strings across the garden
  bunting(c, 116, 182, 238, 156, ['#ff5d8f', '#ffd94d', '#12b5a5', '#7ac7f0'], 18);
  for (let i = 0; i < 6; i++) {
    const lx = 368 + i * 34, ly = 120 + Math.sin(i * 1.2) * 8;
    disc(c, lx, ly, 13, 'rgba(255,224,140,0.45)');
    ellipse(c, lx, ly, 9, 12, ['#ff8fab', '#ffd94d', '#7ac7f0'][i % 3]);
  }
  // fence dressing: climbing roses + a hanging sign
  for (let i = 0; i < 10; i++) {
    disc(c, 366 + i * 20, 210 + (i % 3) * 22, 9, '#3f9e57');
    if (i % 2 === 0) disc(c, 366 + i * 20, 206 + (i % 3) * 22, 5.5, '#ff5d8f');
  }
  fillRR(c, 372, 146, 92, 26, 13, '#ffffff');
  text(c, 'PARTY!', 418, 160, 16, '#c0392b');
  // guests: a child with a bubble wand + a cat on the hedge
  person(c, 386, 398, 0.72, '#f2c49b', '#ffb703', '#e14b5a');
  line(c, 408, 362, 428, 338, '#7ac7f0', 3.5);
  for (const [bx, by, br] of [[440, 328, 9], [458, 314, 7], [424, 310, 6]]) {
    c.beginPath(); c.arc(bx, by + Math.sin(t * 2 + bx) * 3, br, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(140,210,250,0.9)'; c.lineWidth = 2.5; c.stroke();
  }
  cat(c, 196, 282, 0.9, '#8d93a5', '#e14b5a');
  // picnic extras: lemonade jug, sandwiches, book, guitar
  fillRR(c, 226, 398, 24, 30, 7, 'rgba(255,240,170,0.9)');
  disc(c, 238, 404, 8, '#ffd94d'); line(c, 250, 406, 260, 396, '#e14b5a', 4);
  for (const [sx, sy] of [[84, 412], [212, 410]]) {
    poly(c, [[sx - 14, sy], [sx + 14, sy], [sx, sy - 16]], '#ffe9c9');
    line(c, sx - 14, sy, sx + 14, sy, '#57b96a', 5);
  }
  fillRR(c, 116, 432, 34, 9, 4, '#3a6ea5'); fillRR(c, 119, 426, 28, 7, 3, '#ffffff');
  ellipse(c, 44, 392, 17, 21, '#c98d5a'); disc(c, 44, 392, 8, '#6b4a35');
  line(c, 52, 378, 74, 352, '#8a5a36', 7);
  // fountain extras: lily pads, coins, a frog
  ellipse(c, 226, 362, 17, 8, '#3f9e57'); disc(c, 222, 358, 6, '#ff8fab');
  ellipse(c, 336, 364, 15, 7, '#57b96a');
  for (let i = 0; i < 6; i++) disc(c, 252 + i * 11, 372, 3.4, '#ffd94d');
  disc(c, 316, 348, 10, '#57b96a'); disc(c, 310, 340, 5, '#57b96a'); disc(c, 322, 340, 5, '#57b96a');
  disc(c, 310, 339, 2, '#22304a'); disc(c, 322, 339, 2, '#22304a');
  // flower borders + grass tufts + mushrooms foreground
  for (let i = 0; i < 8; i++) flower(c, 22 + i * 30, 458, 0.85, ['#ff5d8f', '#ffd94d', '#b388eb', '#7ac7f0'][i % 4]);
  for (let i = 0; i < 14; i++) {
    const gx = 16 + ((i * 79) % 528), gy = 352 + ((i * 53) % 96);
    line(c, gx, gy, gx - 5, gy - 14, '#3f8e4f', 3.5);
    line(c, gx + 6, gy, gx + 11, gy - 13, '#57b96a', 3.5);
  }
  for (const [mx, my] of [[392, 452], [412, 456]]) {
    fillRR(c, mx - 5, my - 12, 10, 13, 4, '#fff3e0');
    c.beginPath(); c.arc(mx, my - 12, 15, Math.PI, 0); c.closePath();
    c.fillStyle = '#e14b5a'; c.fill();
    disc(c, mx - 6, my - 19, 3, '#ffffff'); disc(c, mx + 6, my - 16, 2.6, '#ffffff');
  }
  // hedgehog in the foreground (shuffles away)
  if (v === 0) {
    shadow(c, 252, 448, 40);
    ellipse(c, 248, 430, 38, 24, '#8a6a4a');
    for (let i = 0; i < 14; i++) {
      const a = Math.PI + (i / 13) * Math.PI;
      line(c, 248 + Math.cos(a) * 30, 430 + Math.sin(a) * 18, 248 + Math.cos(a) * 42, 430 + Math.sin(a) * 28, '#6b4f33', 4.5);
    }
    disc(c, 284, 434, 15, '#e8c39a');
    disc(c, 297, 438, 4, '#33304a'); disc(c, 282, 430, 2.8, '#22304a');
    disc(c, 276, 442, 5, 'rgba(255,150,170,0.8)');
    disc(c, 240, 408, 8, '#e14b5a'); // apple on its back
    line(c, 240, 401, 244, 394, '#3f8e4f', 3);
    line(c, 228, 450, 228, 458, '#6b4f33', 6); line(c, 262, 450, 262, 458, '#6b4f33', 6);
  } else {
    ellipse(c, 252, 446, 30, 8, 'rgba(70,140,60,0.55)');
    disc(c, 238, 440, 8, '#e14b5a'); line(c, 238, 433, 242, 426, '#3f8e4f', 3);
  }
  // extra butterflies
  for (const [bx, by, col] of [[316, 196, '#ffb703'], [96, 262, '#b388eb']]) {
    const fy = by + Math.sin(t * 3 + bx) * 4;
    ellipse(c, bx - 11, fy - 5, 12, 8, col); ellipse(c, bx + 11, fy - 5, 12, 8, col);
    ellipse(c, bx, fy, 3.5, 11, '#33304a');
  }
}

