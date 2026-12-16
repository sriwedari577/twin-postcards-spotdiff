// scene-harbour.js — "Harbour Morning": lighthouse, sailboats and a quay cat.
import { skyGrad, sun, cloud, bird, pennant, windowPane, house, lampPost, person, cat, crate, barrel, disc, ellipse, tri, poly, line, fillRR, shadow , text, star } from './paint-kit.js';

export const harbour = {
  id: 'harbour', name: 'Harbour Morning', short: 'Harbour', place: 'the harbour', time: 200,
  diffs: [
    { x: 82, y: 72, r: 42, hx: 52, hy: 52, label: 'the sun shrank and turned orange' },
    { x: 300, y: 64, r: 44, hx: 82, hy: 42, label: 'a cloud drifted away' },
    { x: 478, y: 195, r: 48, hx: 48, hy: 118, hdy: 30, label: 'the lighthouse changed its stripes' },
    { x: 255, y: 282, r: 46, hx: 56, hy: 72, hdy: 22, label: 'the big sail turned purple' },
    { x: 392, y: 112, r: 32, label: 'an extra gull joined the flock' },
    { x: 150, y: 150, r: 34, hx: 42, hy: 40, hdx: 10, label: 'the house flag vanished' },
    { x: 118, y: 408, r: 36, label: 'a barrel rolled away' },
    { x: 362, y: 410, r: 36, hx: 46, hy: 40, hdy: -4, label: 'the quay cat turned black' },
    { x: 208, y: 112, r: 32, hx: 42, hy: 52, hdy: 12, label: 'the red kite vanished' },
    { x: 196, y: 402, r: 32, label: 'the life ring turned teal' },
  ],
  draw(c, v, t) {
    skyGrad(c, '#7ec8f2', '#dff4ff', 260);
    if (v === 0) sun(c, 82, 72, 34); else sun(c, 82, 72, 24, '#ff9a3d');
    cloud(c, 185, 52, 0.8);
    if (v === 0) cloud(c, 300, 64, 1.05);
    cloud(c, 468, 44, 0.7);
    bird(c, 330, 118, 1); bird(c, 362, 96, 0.8);
    if (v === 1) bird(c, 392, 112, 1.05, '#e14b5a');
    // distant headland + sea
    poly(c, [[0, 252], [120, 214], [240, 252]], '#8fc7a8');
    const sea = c.createLinearGradient(0, 250, 0, 368);
    sea.addColorStop(0, '#2e9bc6'); sea.addColorStop(1, '#1b6f9e');
    c.fillStyle = sea; c.fillRect(0, 250, 560, 118);
    c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 3; c.lineCap = 'round';
    for (let i = 0; i < 14; i++) {
      const wx = 24 + ((i * 83) % 520), wy = 266 + ((i * 37) % 88);
      const off = Math.sin(t * 1.6 + i) * 4;
      c.beginPath(); c.arc(wx + off, wy, 13, Math.PI * 1.08, Math.PI * 1.72); c.stroke();
    }
    // harbour houses, left
    house(c, 18, 168, 92, 96, '#ffd9a0', '#e14b5a');
    house(c, 112, 186, 78, 78, '#bfe3ff', '#3a6ea5');
    windowPane(c, 38, 192, 24, 30); windowPane(c, 70, 192, 24, 30);
    windowPane(c, 132, 206, 22, 26); windowPane(c, 160, 206, 22, 26);
    if (v === 0) pennant(c, 150, 150, '#e14b5a', 1, 36); else line(c, 150, 124, 150, 166, '#5b4a3a', 4);
    // lighthouse, right
    shadow(c, 478, 368, 52);
    poly(c, [[448, 368], [458, 150], [498, 150], [508, 368]], '#ffffff');
    const stripe = v === 0 ? '#e14b5a' : '#12a594';
    poly(c, [[454, 300], [502, 300], [505, 340], [451, 340]], stripe);
    poly(c, [[458, 212], [498, 212], [500, 252], [456, 252]], stripe);
    poly(c, [[460, 150], [496, 150], [497, 176], [459, 176]], stripe);
    fillRR(c, 452, 128, 52, 24, 5, '#3c4457');
    disc(c, 478, 140, 10, '#ffe9a8');
    tri(c, 446, 130, 510, 130, 478, 104, '#e14b5a');
    fillRR(c, 466, 316, 24, 52, 10, '#6b4a35');
    // boats
    boat(c, 255, 330, 1.15, v === 0 ? '#ffffff' : '#8b5cf6', '#e14b5a');
    boat(c, 118, 344, 0.8, '#ffe9a8', '#3a6ea5');
    boat(c, 398, 350, 0.68, '#ffffff', '#12a594');
    disc(c, 330, 356, 10, '#e14b5a'); disc(c, 330, 356, 5, '#ffffff'); // buoy
    // quay
    c.fillStyle = '#d9b98c'; c.fillRect(0, 368, 560, 92);
    c.fillStyle = '#c4a273'; c.fillRect(0, 368, 560, 10);
    for (let i = 0; i < 8; i++) line(c, i * 74 + 20, 392, i * 74 + 58, 392, 'rgba(120,90,55,0.35)', 3);
    lampPost(c, 178, 452, false, 0.85);
    crate(c, 318, 404, 62, 48);
    crate(c, 150, 416, 48, 38, '#c08d58');
    if (v === 0) barrel(c, 118, 434, 1);
    barrel(c, 72, 440, 0.9, '#7a9e57');
    person(c, 262, 450, 0.95, '#f2c49b', '#ffb703', '#3a6ea5', '#e14b5a');
    line(c, 286, 408, 322, 372, '#6b4a35', 3.5); // fishing rod
    line(c, 322, 372, 322, 398, 'rgba(60,60,90,0.6)', 1.8);
    shadow(c, 362, 434, 34);
    cat(c, 356, 428, 1.05, v === 0 ? '#f59e42' : '#2e2a3a');
    for (const [fx, fy] of [[452, 424], [486, 438], [516, 420]]) { // fish crates' catch
      ellipse(c, fx, fy, 15, 7, '#7ec8f2'); tri(c, fx - 13, fy, fx - 22, fy - 7, fx - 22, fy + 7, '#3a6ea5');
    }
    enrich(c, v, t);
  },
};

function boat(c, x, y, s, sail, hull) {
  shadow(c, x, y + 16 * s, 52 * s);
  line(c, x, y - 96 * s, x, y, '#6b4a35', 5 * s);
  tri(c, x + 4 * s, y - 94 * s, x + 4 * s, y - 12 * s, x + 48 * s, y - 12 * s, sail);
  tri(c, x - 4 * s, y - 82 * s, x - 4 * s, y - 12 * s, x - 38 * s, y - 12 * s, 'rgba(255,255,255,0.85)');
  pennant(c, x, y - 96 * s, hull, 1, 22 * s);
  poly(c, [[x - 52 * s, y], [x + 52 * s, y], [x + 36 * s, y + 24 * s], [x - 36 * s, y + 24 * s]], hull);
  fillRR(c, x - 52 * s, y - 6 * s, 104 * s, 9 * s, 4 * s, '#ffffff');
}

// enrich — poster-dense foreground/midground/background detail (revision):
// headland cottages, extra boats, foam, quay furniture, signage. The two
// planted changes here are the kite (v0 only) and the life ring colour.
function enrich(c, v, t) {
  // sky: extra small clouds + distant gulls
  cloud(c, 408, 150, 0.5, 'rgba(255,255,255,0.85)');
  cloud(c, 60, 176, 0.45, 'rgba(255,255,255,0.8)');
  bird(c, 262, 176, 0.7); bird(c, 470, 84, 0.75); bird(c, 128, 96, 0.65);
  // kite (vanishes)
  if (v === 0) {
    const kx = 208, ky = 112 + Math.sin(t * 1.8) * 3;
    poly(c, [[kx, ky - 32], [kx + 25, ky], [kx, ky + 38], [kx - 25, ky]], '#e14b5a');
    poly(c, [[kx, ky - 32], [kx + 25, ky], [kx, ky]], '#ffd94d');
    poly(c, [[kx, ky + 38], [kx - 25, ky], [kx, ky]], '#12b5a5');
    c.beginPath(); c.moveTo(kx, ky + 38); c.quadraticCurveTo(kx - 16, ky + 66, kx + 4, ky + 88);
    c.strokeStyle = 'rgba(60,60,90,0.65)'; c.lineWidth = 2.2; c.stroke();
    for (const [dx, dy] of [[-7, 54], [1, 72]]) tri(c, kx + dx - 8, ky + dy, kx + dx + 8, ky + dy, kx + dx, ky + dy + 11, '#ff8fab');
  }
  // headland cottages + trees (background left)
  house(c, 196, 222, 44, 34, '#ffe9c9', '#c65b4e');
  windowPane(c, 212, 234, 13, 15);
  disc(c, 176, 216, 17, '#4e9e57'); disc(c, 252, 224, 14, '#57b96a');
  fillRR(c, 172, 224, 8, 22, 3, '#7a5238');
  // distant sailboats on the horizon
  for (const [bx, by, s, col] of [[330, 262, 0.42, '#ffffff'], [36, 282, 0.5, '#ffd9e8'], [520, 288, 0.45, '#ffe9a8']])
    boat(c, bx, by, s, col, '#3a6ea5');
  // sea foam + sparkle rows
  c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3; c.lineCap = 'round';
  for (let i = 0; i < 18; i++) {
    const wx = 18 + ((i * 61) % 524), wy = 300 + ((i * 29) % 58);
    c.beginPath(); c.arc(wx + Math.sin(t * 2 + i) * 3, wy, 10, Math.PI * 1.1, Math.PI * 1.7); c.stroke();
  }
  for (let i = 0; i < 10; i++) disc(c, 30 + ((i * 97) % 500), 262 + ((i * 41) % 92), 2.6, 'rgba(255,255,255,0.8)');
  // harbour houses: chimneys, flower boxes, signs, awnings
  fillRR(c, 34, 138, 16, 30, 3, '#9a5a4a'); fillRR(c, 150, 160, 14, 26, 3, '#9a5a4a');
  ellipse(c, 44, 130, 12, 8, 'rgba(255,255,255,0.85)'); ellipse(c, 56, 118, 15, 10, 'rgba(255,255,255,0.65)');
  for (const fx of [44, 76, 138, 166]) {
    fillRR(c, fx - 8, 224, 26, 9, 3, '#8a5a36');
    disc(c, fx, 222, 5.5, '#ff5d8f'); disc(c, fx + 10, 220, 5.5, '#ffd94d');
  }
  fillRR(c, 24, 238, 80, 20, 6, '#33504a'); text(c, 'FISH & CHIPS', 64, 249, 12.5, '#ffe9a8');
  // lighthouse: gallery rail, door lantern, rocks + foam at its foot
  for (let i = 0; i < 6; i++) line(c, 454 + i * 10, 128, 454 + i * 10, 116, '#3c4457', 3);
  line(c, 450, 116, 506, 116, '#3c4457', 4);
  disc(c, 478, 306, 8, 'rgba(255,224,140,0.9)'); ring2(c, 478, 306, 8, '#3c4457');
  ellipse(c, 440, 366, 30, 13, '#7d8ca3'); ellipse(c, 518, 368, 34, 14, '#6b7a90');
  ellipse(c, 478, 372, 52, 9, 'rgba(255,255,255,0.75)');
  // quay: plank seams, bollards + rope, net, buckets, signpost
  for (let i = 0; i < 12; i++) line(c, i * 48 + 12, 380, i * 48 + 4, 458, 'rgba(120,90,55,0.30)', 3);
  for (const bx of [36, 236, 428, 536]) {
    fillRR(c, bx - 8, 404, 16, 26, 6, '#3c4457'); ellipse(c, bx, 404, 11, 6, '#57637a');
  }
  c.beginPath(); c.moveTo(36, 412); c.quadraticCurveTo(136, 436, 236, 412);
  c.strokeStyle = '#c9a86a'; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.moveTo(428, 412); c.quadraticCurveTo(482, 432, 536, 412);
  c.strokeStyle = '#c9a86a'; c.lineWidth = 5; c.stroke();
  // coiled rope + buckets foreground corners
  for (const r of [20, 14, 8]) ring2(c, 508, 440, r, '#c9a86a', 5);
  bucket(c, 24, 452, '#e14b5a'); bucket(c, 410, 452, '#12a594');
  // draped fishing net over the big crate
  c.strokeStyle = 'rgba(90,110,140,0.8)'; c.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    line(c, 322 + i * 14, 404, 330 + i * 14, 452, 'rgba(90,110,140,0.8)', 2);
    line(c, 318, 412 + i * 10, 380, 406 + i * 10, 'rgba(90,110,140,0.8)', 2);
  }
  star(c, 352, 420, 9, '#ff8c1a');
  // life ring on a post (colour change)
  line(c, 196, 448, 196, 402, '#6b4a35', 7);
  disc(c, 196, 402, 27, v === 0 ? '#e14b5a' : '#12a594');
  disc(c, 196, 402, 15, '#d9b98c');
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + 0.4;
    line(c, 196 + Math.cos(a) * 15, 402 + Math.sin(a) * 15, 196 + Math.cos(a) * 27, 402 + Math.sin(a) * 27, '#ffffff', 9);
  }
  // signpost + seagull on a bollard
  line(c, 40, 452, 40, 384, '#6b4a35', 6);
  poly(c, [[40, 388], [86, 388], [96, 396], [86, 404], [40, 404]], '#33504a');
  text(c, 'PIER', 64, 397, 12, '#ffe9a8');
  gull(c, 428, 392);
  // bunting from lamp to houses
  for (let i = 0; i < 7; i++) {
    const bx = 44 + i * 22, by = 374 + Math.sin(i * 0.9) * 4;
    tri(c, bx, by, bx + 16, by, bx + 8, by + 18, ['#e14b5a', '#ffd94d', '#12b5a5'][i % 3]);
  }
}
function ring2(c, x, y, r, color, w = 3) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = color; c.lineWidth = w; c.stroke();
}
function bucket(c, x, y, color) {
  poly(c, [[x - 17, y - 30], [x + 17, y - 30], [x + 13, y], [x - 13, y]], color);
  ellipse(c, x, y - 30, 17, 6, 'rgba(255,255,255,0.55)');
  c.beginPath(); c.arc(x, y - 30, 16, Math.PI, Math.PI * 2);
  c.strokeStyle = '#57637a'; c.lineWidth = 3.5; c.stroke();
}
function gull(c, x, y) {
  ellipse(c, x, y - 12, 19, 12, '#ffffff');
  disc(c, x + 18, y - 24, 10, '#ffffff');
  tri(c, x + 27, y - 24, x + 40, y - 20, x + 27, y - 17, '#ffb703');
  disc(c, x + 20, y - 26, 2.2, '#22304a');
  ellipse(c, x - 3, y - 15, 13, 8, '#dbe7f2');
  tri(c, x - 18, y - 14, x - 34, y - 20, x - 30, y - 6, '#b9c6d6');
  line(c, x - 4, y - 2, x - 4, y + 8, '#ffb703', 3.5); line(c, x + 6, y - 2, x + 6, y + 8, '#ffb703', 3.5);
}

