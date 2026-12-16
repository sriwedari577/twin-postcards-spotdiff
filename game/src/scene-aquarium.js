// scene-aquarium.js — "The Big Tank": turtle, octopus and sunken treasure.
import { fish, star, disc, ellipse, tri, line, fillRR, shadow } from './paint-kit.js';

export const aquarium = {
  id: 'aquarium', name: 'The Big Tank', place: 'the aquarium', time: 145,
  diffs: [
    { x: 150, y: 138, r: 38, label: 'the lead fish turned pink' },
    { x: 292, y: 196, r: 54, hx: 102, hy: 80, label: 'the turtle shell turned purple-spotted' },
    { x: 484, y: 104, r: 40, label: 'the little submarine light went out' },
    { x: 424, y: 196, r: 36, label: 'a column of bubbles appeared' },
    { x: 58, y: 262, r: 42, hx: 60, hy: 96, hdx: -6, label: 'the coral changed colour' },
    { x: 132, y: 368, r: 44, label: 'the octopus swam away' },
    { x: 332, y: 422, r: 34, label: 'the starfish vanished' },
    { x: 462, y: 384, r: 44, hx: 58, hy: 74, hdy: -18, label: 'the treasure chest slammed shut' },
  ],
  draw(c, v, t) {
    const g = c.createLinearGradient(0, 0, 0, 460);
    g.addColorStop(0, '#1b7fb8'); g.addColorStop(0.6, '#14608f'); g.addColorStop(1, '#0d4a70');
    c.fillStyle = g; c.fillRect(0, 0, 560, 460);
    // light rays from the surface
    c.fillStyle = 'rgba(190,235,255,0.13)';
    for (const rx of [60, 190, 330, 460]) poly2(c, [[rx, 0], [rx + 46, 0], [rx + 96, 460], [rx + 6, 460]]);
    // distant rock silhouettes
    ellipse(c, 60, 430, 130, 90, 'rgba(10,50,80,0.55)');
    ellipse(c, 520, 440, 140, 100, 'rgba(10,50,80,0.55)');
    // sandy floor
    c.beginPath(); c.moveTo(0, 404);
    c.quadraticCurveTo(150, 384, 290, 402);
    c.quadraticCurveTo(430, 420, 560, 398);
    c.lineTo(560, 460); c.lineTo(0, 460); c.closePath();
    c.fillStyle = '#ecd9a8'; c.fill();
    for (let i = 0; i < 16; i++) disc(c, 24 + ((i * 67) % 520), 424 + ((i * 23) % 28), 3.5, 'rgba(180,150,95,0.6)');
    // seaweed
    for (const wx of [206, 232, 512, 30]) seaweed(c, wx, 420, t);
    // fish school (lead fish changes colour)
    fish(c, 150, 138, 1.25, v === 0 ? '#ff8c1a' : '#ff5d8f', 1);
    fish(c, 96, 104, 0.85, '#ffb703', 1);
    fish(c, 208, 102, 0.8, '#ffd94d', 1);
    fish(c, 92, 178, 0.75, '#ff8c1a', 1);
    fish(c, 404, 300, 0.9, '#7ac7f0', -1);
    fish(c, 462, 268, 0.7, '#b388eb', -1);
    fish(c, 356, 338, 0.65, '#ffb703', -1);
    // turtle, centre stage
    turtle(c, 292, 196 + Math.sin(t * 1.4) * 4, v === 0 ? '#3f9e57' : '#8b5cf6');
    // little submarine, top right (porthole light)
    submarine(c, 484, 104, v === 0);
    // bubble column (appears)
    if (v === 1) for (let i = 0; i < 6; i++) {
      const by = 252 - i * 26, bx = 424 + Math.sin(i * 1.7) * 9;
      c.beginPath(); c.arc(bx, by, 6 + (i % 3) * 3, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(220,245,255,0.9)'; c.lineWidth = 2.5; c.stroke();
      disc(c, bx - 3, by - 3, 2, 'rgba(255,255,255,0.9)');
    }
    // a few stray bubbles elsewhere, same in both
    for (const [bx, by, br] of [[250, 96, 6], [266, 72, 8], [120, 250, 5], [500, 330, 7]]) {
      c.beginPath(); c.arc(bx, by, br, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(220,245,255,0.75)'; c.lineWidth = 2.5; c.stroke();
    }
    // coral garden, left (changes colour)
    coral(c, 58, 330, v === 0 ? '#ff7b9c' : '#12b5a5');
    coral(c, 252, 428, '#ffb703', 0.7);
    // octopus
    if (v === 0) octopus(c, 132, 368);
    // starfish + shells
    if (v === 0) star(c, 332, 422, 24, '#ff8c1a');
    star(c, 420, 436, 16, '#ff5d8f');
    shell(c, 196, 438); shell(c, 512, 442);
    // treasure chest (open vs shut)
    shadow(c, 462, 430, 58);
    chest(c, 462, 404, v === 0);
    // jellyfish drifting, same in both
    jelly(c, 330, 84 + Math.sin(t * 1.1) * 5);
  },
};

function poly2(c, pts) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fill();
}
function seaweed(c, x, groundY, t) {
  c.strokeStyle = '#2f9e57'; c.lineWidth = 9; c.lineCap = 'round';
  for (const dx of [-12, 0, 12]) {
    c.beginPath(); c.moveTo(x + dx, groundY);
    c.quadraticCurveTo(x + dx + Math.sin(t * 1.6 + dx) * 10, groundY - 52, x + dx + Math.cos(t * 1.3 + dx) * 14, groundY - 96);
    c.stroke();
  }
}
function turtle(c, x, y, shellColor) {
  ellipse(c, x - 62, y + 34, 30, 13, '#57b96a');   // back flipper
  ellipse(c, x + 58, y + 38, 32, 13, '#57b96a');   // front flipper
  ellipse(c, x, y, 86, 58, shellColor);
  ellipse(c, x, y - 6, 66, 42, 'rgba(255,255,255,0.16)');
  for (const [dx, dy, r] of [[0, -14, 24], [-42, 8, 18], [42, 8, 18], [-20, -34, 15], [22, -34, 15], [0, 22, 17]])
    disc(c, x + dx, y + dy, r, 'rgba(20,60,40,0.28)');
  disc(c, x + 96, y - 18, 24, '#7ac74f');          // head
  disc(c, x + 104, y - 24, 3.4, '#22304a');
  c.beginPath(); c.arc(x + 104, y - 12, 8, 0.2, 1.6);
  c.strokeStyle = '#2e6e3e'; c.lineWidth = 3; c.stroke();
  disc(c, x + 92, y - 8, 6, 'rgba(255,150,170,0.7)'); // cheek
}
function submarine(c, x, y, lit) {
  ellipse(c, x, y, 56, 30, '#ffb703');
  fillRR(c, x - 16, y - 46, 32, 22, 8, '#ffb703');
  line(c, x, y - 46, x, y - 62, '#8a6a1d', 5);
  disc(c, x + 8, y - 62, 6, '#e14b5a');
  tri(c, x - 52, y, x - 76, y - 22, x - 76, y + 22, '#e09a00');
  for (const dx of [-28, 2, 32]) {
    disc(c, x + dx, y - 2, 11, '#8a6a1d');
    disc(c, x + dx, y - 2, 8, lit ? '#ffe9a8' : '#33506e');
  }
  if (lit) disc(c, x + 2, y - 2, 20, 'rgba(255,233,168,0.35)');
}
function coral(c, x, groundY, color, s = 1) {
  c.strokeStyle = color; c.lineCap = 'round';
  const branch = (bx, by, len, ang, w) => {
    const ex = bx + Math.sin(ang) * len, ey = by - Math.cos(ang) * len;
    c.lineWidth = w; c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey); c.stroke();
    disc(c, ex, ey, w * 0.62, color);
    if (len > 26 * s) { branch(ex, ey, len * 0.68, ang - 0.5, w * 0.72); branch(ex, ey, len * 0.68, ang + 0.5, w * 0.72); }
  };
  branch(x, groundY, 62 * s, 0, 15 * s);
  branch(x - 26 * s, groundY, 44 * s, -0.35, 12 * s);
  branch(x + 26 * s, groundY, 48 * s, 0.35, 12 * s);
}
function octopus(c, x, y) {
  c.strokeStyle = '#b388eb'; c.lineWidth = 13; c.lineCap = 'round';
  for (const dx of [-34, -12, 12, 34]) {
    c.beginPath(); c.moveTo(x + dx * 0.7, y + 22);
    c.quadraticCurveTo(x + dx * 1.5, y + 44, x + dx * 1.7, y + 26); c.stroke();
  }
  c.beginPath(); c.arc(x, y + 8, 42, Math.PI, 0); c.closePath();
  c.fillStyle = '#c39bf5'; c.fill();
  fillRR(c, x - 42, y + 2, 84, 24, 10, '#c39bf5');
  disc(c, x - 15, y - 8, 5, '#22304a'); disc(c, x + 15, y - 8, 5, '#22304a');
  disc(c, x - 26, y + 4, 7, 'rgba(255,150,190,0.75)'); disc(c, x + 26, y + 4, 7, 'rgba(255,150,190,0.75)');
  c.beginPath(); c.arc(x, y + 2, 9, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = '#5b3a8a'; c.lineWidth = 3.5; c.stroke();
  for (const [dx, dy] of [[-20, -28], [4, -36], [24, -24]]) disc(c, x + dx, y + dy, 5, 'rgba(255,255,255,0.5)');
}
function chest(c, x, y, open) {
  fillRR(c, x - 46, y - 18, 92, 46, 8, '#8a5a36');
  line(c, x - 20, y - 18, x - 20, y + 28, '#5f4630', 8);
  line(c, x + 20, y - 18, x + 20, y + 28, '#5f4630', 8);
  if (open) {
    c.save(); c.translate(x - 46, y - 18); c.rotate(-0.62);
    fillRR(c, 0, -30, 92, 30, 12, '#a9743f');
    line(c, 26, -30, 26, 0, '#5f4630', 8); line(c, 66, -30, 66, 0, '#5f4630', 8);
    c.restore();
    for (let i = 0; i < 7; i++) disc(c, x - 32 + i * 11, y - 24 - (i % 2) * 8, 8, '#ffd94d');
    disc(c, x - 8, y - 36, 7, '#ff5d8f'); disc(c, x + 16, y - 34, 7, '#12b5a5');
    star(c, x + 2, y - 44, 10, '#ffe9a8');
  } else {
    c.beginPath(); c.arc(x, y - 16, 46, Math.PI, 0); c.closePath();
    c.fillStyle = '#a9743f'; c.fill();
    line(c, x - 20, y - 52, x - 20, y - 16, '#5f4630', 8);
    line(c, x + 20, y - 52, x + 20, y - 16, '#5f4630', 8);
  }
  fillRR(c, x - 10, y - 22, 20, 24, 5, '#ffd94d');
  disc(c, x, y - 12, 4.5, '#8a6a1d');
}
function shell(c, x, y) {
  c.beginPath(); c.arc(x, y, 15, Math.PI, 0); c.closePath();
  c.fillStyle = '#ffd9e8'; c.fill();
  for (const a of [-0.7, -0.35, 0, 0.35, 0.7])
    line(c, x, y, x + Math.sin(a) * 15, y - Math.cos(a) * 15, 'rgba(200,120,160,0.7)', 2.5);
}
function jelly(c, x, y) {
  c.beginPath(); c.arc(x, y, 24, Math.PI, 0); c.closePath();
  c.fillStyle = 'rgba(255,150,200,0.75)'; c.fill();
  c.strokeStyle = 'rgba(255,150,200,0.8)'; c.lineWidth = 4; c.lineCap = 'round';
  for (const dx of [-16, -6, 6, 16]) {
    c.beginPath(); c.moveTo(x + dx, y + 2);
    c.quadraticCurveTo(x + dx + 6, y + 20, x + dx, y + 38); c.stroke();
  }
  disc(c, x - 7, y - 10, 2.6, '#7a2a52'); disc(c, x + 7, y - 10, 2.6, '#7a2a52');
}
