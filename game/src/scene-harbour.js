// scene-harbour.js — "Harbour Morning": lighthouse, sailboats and a quay cat.
import { skyGrad, sun, cloud, bird, pennant, windowPane, house, lampPost, person, cat, crate, barrel, disc, ellipse, tri, poly, line, fillRR, shadow } from './paint-kit.js';

export const harbour = {
  id: 'harbour', name: 'Harbour Morning', place: 'the harbour', time: 180,
  diffs: [
    { x: 82, y: 72, r: 42, label: 'the sun shrank and turned orange' },
    { x: 300, y: 64, r: 44, hx: 82, hy: 42, label: 'a cloud drifted away' },
    { x: 478, y: 195, r: 48, hx: 42, hy: 118, hdy: 30, label: 'the lighthouse changed its stripes' },
    { x: 255, y: 282, r: 46, hx: 56, hy: 72, hdy: 22, label: 'the big sail turned purple' },
    { x: 392, y: 112, r: 32, label: 'an extra gull joined the flock' },
    { x: 150, y: 150, r: 34, label: 'the house flag vanished' },
    { x: 118, y: 408, r: 36, label: 'a barrel rolled away' },
    { x: 362, y: 410, r: 36, label: 'the quay cat turned black' },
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
