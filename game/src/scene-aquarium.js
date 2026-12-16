// scene-aquarium.js — "The Big Tank": turtle, octopus and sunken treasure.
import { fish, star, disc, ellipse, tri, line, fillRR, shadow , ring } from './paint-kit.js';

export const aquarium = {
  id: 'aquarium', name: 'The Big Tank', short: 'Big Tank', place: 'the aquarium', time: 170,
  diffs: [
    { x: 150, y: 138, r: 38, hx: 52, hy: 40, hdx: 8, label: 'the lead fish turned pink' },
    { x: 292, y: 196, r: 54, hx: 102, hy: 80, label: 'the turtle shell turned purple-spotted' },
    { x: 484, y: 104, r: 40, hx: 58, hy: 40, hdx: -8, label: 'the little submarine light went out' },
    { x: 424, y: 196, r: 36, hx: 40, hy: 72, hdy: -6, label: 'a column of bubbles appeared' },
    { x: 58, y: 262, r: 42, hx: 74, hy: 100, hdx: 6, label: 'the coral changed colour' },
    { x: 132, y: 368, r: 44, hx: 62, hy: 52, hdy: -6, label: 'the octopus swam away' },
    { x: 332, y: 422, r: 34, hx: 42, hy: 44, hdy: -8, label: 'the starfish vanished' },
    { x: 462, y: 384, r: 44, hx: 58, hy: 74, hdy: -18, label: 'the treasure chest slammed shut' },
    { x: 228, y: 300, r: 34, hx: 44, hy: 58, label: 'the seahorse turned pink' },
    { x: 238, y: 424, r: 32, hx: 62, hy: 46, hdy: -6, label: 'a red crab scuttled in' },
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
    enrich(c, v, t);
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

// enrich — revision detail: background fish silhouettes, rock arch, anemones,
// extra coral and seaweed, sand ripples and coin trails. Planted changes:
// the seahorse colour and the crab (v1 only).
function enrich(c, v, t) {
  // distant fish silhouettes + plankton sparkle
  for (const [fx, fy, s, dir] of [[70, 60, 0.55, 1], [180, 44, 0.45, 1], [392, 52, 0.5, -1], [500, 190, 0.55, -1], [60, 330, 0.5, 1]])
    fish(c, fx + Math.sin(t + fx) * 4, fy, s, 'rgba(20,70,110,0.55)', dir);
  for (let i = 0; i < 36; i++) disc(c, 14 + ((i * 83) % 532), 18 + ((i * 59) % 400), 2.2, 'rgba(220,245,255,0.5)');
  // rock arch outline, back centre (kept clear of chest and starfish)
  c.beginPath(); c.arc(360, 438, 72, Math.PI, 0);
  c.strokeStyle = 'rgba(16,64,96,0.55)'; c.lineWidth = 24; c.stroke();
  c.beginPath(); c.arc(360, 438, 72, Math.PI, 0);
  c.strokeStyle = 'rgba(255,255,255,0.14)'; c.lineWidth = 5; c.stroke();
  // extra coral + anemones + seaweed clusters
  coral(c, 516, 436, '#ff8fab', 0.75);
  coral(c, 168, 440, '#12b5a5', 0.6);
  for (const [ax, ay, col] of [[96, 428, '#ff5d8f'], [300, 442, '#b388eb'], [404, 448, '#ffb703']]) {
    ellipse(c, ax, ay, 20, 11, col);
    for (let i = 0; i < 7; i++) {
      const a = Math.PI + (i / 6) * Math.PI;
      line(c, ax, ay - 4, ax + Math.cos(a) * 20, ay - 4 + Math.sin(a) * 18, col, 4.5);
      disc(c, ax + Math.cos(a) * 20, ay - 4 + Math.sin(a) * 18, 3.6, '#ffffff');
    }
  }
  for (const wx of [120, 386, 470]) seaweed(c, wx, 446, t + wx);
  // more foreground fish, both ways
  fish(c, 96, 226, 0.7, '#7ac7f0', 1);
  fish(c, 486, 330, 0.75, '#ffd94d', -1);
  fish(c, 330, 282, 0.6, '#ff8fab', -1);
  jelly(c, 66, 120 + Math.cos(t * 1.3) * 5);
  // sand ripples, pebbles, coin trail from the chest
  c.strokeStyle = 'rgba(190,160,105,0.65)'; c.lineWidth = 3; c.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    c.beginPath(); c.arc(36 + i * 62, 446 - (i % 3) * 8, 22, Math.PI * 1.08, Math.PI * 1.62); c.stroke();
  }
  for (let i = 0; i < 8; i++) disc(c, 404 - i * 17, 444 - (i % 2) * 7, 6.5, '#ffd94d');
  for (const [px, py] of [[150, 448], [286, 452], [500, 420]]) ellipse(c, px, py, 13, 7, '#b9c6d6');
  shell(c, 356, 446); shell(c, 64, 448);
  star(c, 168, 420, 15, '#12b5a5');
  // seahorse among the seaweed (colour change)
  seahorse(c, 228, 300 + Math.sin(t * 1.6) * 4, v === 0 ? '#ffb703' : '#ff5d8f');
  // red crab on the sand (scuttles in)
  if (v === 1) crab(c, 238, 432);
  else { ellipse(c, 238, 442, 30, 8, 'rgba(190,160,105,0.6)'); shell(c, 238, 440); }
  // diver's helmet prop, far corner
  disc(c, 42, 396, 24, '#c9a86a');
  disc(c, 42, 396, 15, '#8a6a1d');
  disc(c, 42, 396, 11, '#bfe6f7');
  fillRR(c, 20, 416, 44, 10, 5, '#a8843e');
}
function seahorse(c, x, y, color) {
  c.strokeStyle = color; c.lineCap = 'round';
  c.lineWidth = 17;
  c.beginPath(); c.moveTo(x + 6, y - 34);
  c.quadraticCurveTo(x + 26, y - 6, x + 8, y + 22);
  c.quadraticCurveTo(x - 8, y + 44, x - 24, y + 34);
  c.stroke();
  c.lineWidth = 9;
  c.beginPath(); c.arc(x - 26, y + 26, 11, 0.4, Math.PI * 1.9); c.stroke(); // curled tail
  disc(c, x + 4, y - 40, 15, color); // head
  fillRR(c, x + 12, y - 46, 26, 11, 5, color); // snout
  disc(c, x + 2, y - 44, 3.2, '#22304a');
  for (let i = 0; i < 4; i++) tri(c, x - 8, y - 30 + i * 17, x - 24, y - 22 + i * 17, x - 6, y - 14 + i * 17, color);
  ellipse(c, x - 16, y - 2, 15, 8, 'rgba(255,255,255,0.55)'); // fin
  for (const dy of [-22, -4, 14]) line(c, x - 2, y + dy, x + 18, y + dy + 4, 'rgba(120,70,10,0.45)', 4);
  disc(c, x - 4, y - 56, 6, color); disc(c, x + 8, y - 58, 5, color); // coronet
}
function crab(c, x, y) {
  shadow(c, x, y + 16, 46);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    line(c, x + s * 30, y + 2 + i * 5, x + s * (52 + i * 5), y + 14 + i * 3, '#d13a3a', 7);
  }
  ellipse(c, x, y, 38, 24, '#e14b5a');
  ellipse(c, x, y - 7, 28, 15, '#ff6b6b');
  for (const s of [-1, 1]) { // big claws
    line(c, x + s * 32, y - 10, x + s * 50, y - 30, '#d13a3a', 10);
    disc(c, x + s * 54, y - 36, 16, '#e14b5a');
    tri(c, x + s * 54, y - 36, x + s * 74, y - 50, x + s * 66, y - 28, '#e14b5a');
  }
  line(c, x - 10, y - 20, x - 13, y - 38, '#d13a3a', 5);
  line(c, x + 10, y - 20, x + 13, y - 38, '#d13a3a', 5);
  disc(c, x - 13, y - 41, 7, '#ffffff'); disc(c, x + 13, y - 41, 7, '#ffffff');
  disc(c, x - 13, y - 41, 3.2, '#22304a'); disc(c, x + 13, y - 41, 3.2, '#22304a');
  c.beginPath(); c.arc(x, y + 2, 10, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = '#8a1f2a'; c.lineWidth = 3.5; c.stroke();
}

