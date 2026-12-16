// scene-farm.js — "Sunny Farmyard": barn, windmill, cow, tractor and hens.
import { skyGrad, sun, cloud, bird, tree, flower, person, dog, cat, crate, barrel, disc, ellipse, tri, poly, line, fillRR, shadow, text } from './paint-kit.js';

export const farm = {
  id: 'farm', name: 'Sunny Farmyard', short: 'Farmyard', place: 'the farmyard', time: 180,
  diffs: [
    { x: 76, y: 70, r: 38, hx: 50, hy: 50, label: 'the sun shrank and turned orange' },
    { x: 452, y: 118, r: 46, hx: 66, hy: 66, label: 'the windmill sails turned teal' },
    { x: 56, y: 252, r: 38, hx: 48, hy: 70, hdy: 6, label: 'the scarecrow swapped his hat' },
    { x: 180, y: 272, r: 42, hx: 58, hy: 66, label: 'the barn doors swung open' },
    { x: 356, y: 298, r: 46, hx: 104, hy: 64, hdx: 12, label: 'the cow turned chocolate-brown' },
    { x: 250, y: 368, r: 36, hx: 48, hy: 48, label: 'a round hay bale rolled away' },
    { x: 118, y: 416, r: 38, hx: 72, hy: 54, hdy: -8, label: 'the pig left its mud puddle' },
    { x: 286, y: 428, r: 32, hx: 40, hy: 36, hdy: -6, label: 'an extra hen joined the flock' },
    { x: 470, y: 392, r: 48, hx: 94, hy: 70, hdy: -16, label: 'the tractor turned red' },
    { x: 356, y: 116, r: 34, hx: 42, hy: 52, hdy: 10, label: 'a kite appeared over the field' },
  ],
  draw(c, v, t) {
    skyGrad(c, '#7ec8f2', '#e8f7ff', 300);
    if (v === 0) sun(c, 76, 70, 32); else sun(c, 76, 70, 22, '#ff9a3d');
    cloud(c, 196, 52, 0.85); cloud(c, 392, 44, 0.7); cloud(c, 520, 150, 0.6);
    bird(c, 250, 96, 0.9); bird(c, 282, 78, 0.7); bird(c, 150, 128, 0.8);
    if (v === 1) kite(c, 356, 116);
    // rolling hills + distant tree line
    poly(c, [[0, 268], [140, 196], [300, 268]], '#8fc7a8');
    poly(c, [[280, 268], [430, 188], [560, 268]], '#7ab894');
    for (const [tx, ty, s] of [[36, 252, 0.7], [316, 244, 0.8], [540, 250, 0.75], [248, 232, 0.6]])
      tree(c, tx, ty, s, '#4e9e57');
    // windmill, back right
    windmill(c, 452, 268, v === 0 ? '#e14b5a' : '#12a594');
    // silo behind the barn
    fillRR(c, 262, 150, 52, 150, 8, '#c9cedb');
    poly(c, [[258, 154], [288, 116], [318, 154]], '#8d93a5');
    for (let i = 0; i < 4; i++) line(c, 262, 186 + i * 32, 314, 186 + i * 32, 'rgba(90,100,120,0.5)', 4);
    line(c, 288, 150, 288, 300, 'rgba(90,100,120,0.35)', 4);
    // barn, centre-left
    shadow(c, 180, 348, 118);
    fillRR(c, 84, 216, 192, 128, 6, '#c0392b');
    for (let i = 0; i < 6; i++) line(c, 96 + i * 32, 220, 96 + i * 32, 340, 'rgba(120,30,25,0.45)', 4);
    poly(c, [[72, 222], [180, 146], [288, 222]], '#8a4a3a');
    poly(c, [[72, 222], [180, 146], [288, 222], [262, 222], [180, 166], [98, 222]], '#a85f47');
    fillRR(c, 156, 172, 48, 42, 6, '#fff8ec'); // hay loft window
    line(c, 180, 172, 180, 214, '#c0392b', 5); line(c, 156, 193, 204, 193, '#c0392b', 5);
    disc(c, 180, 140, 7, '#ffd94d'); line(c, 180, 146, 180, 128, '#5b4a3a', 4);
    tri(c, 180, 128, 204, 134, 180, 140, '#e14b5a'); // weather-vane flag
    cat(c, 118, 196, 0.8, '#2e2a3a', '#ffd94d'); // barn cat on the roof edge
    if (v === 0) { // doors shut, white X brace
      fillRR(c, 138, 248, 84, 96, 5, '#a93226');
      line(c, 142, 252, 218, 340, '#fff8ec', 7); line(c, 218, 252, 142, 340, '#fff8ec', 7);
      line(c, 180, 248, 180, 344, '#7a241c', 6);
    } else { // doors swung open onto hay and darkness
      fillRR(c, 138, 248, 84, 96, 5, '#4a2c20');
      ellipse(c, 180, 330, 36, 18, '#f2c230'); ellipse(c, 164, 316, 24, 14, '#ffd94d');
      poly(c, [[138, 248], [104, 262], [104, 344], [138, 344]], '#a93226');
      poly(c, [[222, 248], [256, 262], [256, 344], [222, 344]], '#a93226');
      line(c, 108, 268, 134, 338, '#fff8ec', 6); line(c, 252, 268, 226, 338, '#fff8ec', 6);
    }
    text(c, 'SUNNY ACRES', 180, 234, 16, '#ffe9a8');
    // field + crop rows
    c.fillStyle = '#7ac74f'; c.fillRect(0, 300, 560, 160);
    c.fillStyle = '#93d96b'; c.fillRect(0, 300, 560, 22);
    for (let i = 0; i < 7; i++) line(c, 330 + i * 34, 460, 356 + i * 26, 330, 'rgba(70,140,60,0.5)', 7);
    for (let i = 0; i < 26; i++) disc(c, 18 + ((i * 83) % 530), 336 + ((i * 47) % 112), 3, 'rgba(255,255,255,0.55)');
    // fence across the yard
    for (let i = 0; i < 12; i++) fillRR(c, 306 + i * 22, 322, 10, 52, 4, '#f3e5cf');
    fillRR(c, 300, 336, 260, 8, 4, '#e2cda6'); fillRR(c, 300, 356, 260, 8, 4, '#e2cda6');
    // cow in the paddock
    shadow(c, 356, 348, 72);
    cow(c, 356, 338, v === 0 ? '#ffffff' : '#8a5a36', v === 0 ? '#33304a' : '#5f3d22');
    // scarecrow, far left
    scarecrow(c, 56, 356, v === 0 ? '#ffb703' : '#7c3aed');
    // hay bale
    if (v === 0) hayBale(c, 250, 368);
    hayBale(c, 392, 428, 0.8);
    // pig + mud
    ellipse(c, 118, 438, 74, 20, '#a9743f'); ellipse(c, 118, 434, 58, 15, '#c08d58');
    if (v === 0) pig(c, 118, 428);
    else { ellipse(c, 96, 432, 16, 7, '#8a5a36'); ellipse(c, 142, 438, 13, 6, '#8a5a36'); }
    // hens
    hen(c, 232, 436, '#ffffff'); hen(c, 332, 446, '#e8b06a');
    if (v === 1) hen(c, 286, 434, '#e14b5a');
    for (let i = 0; i < 8; i++) disc(c, 220 + i * 16, 452 - (i % 3) * 4, 3, '#ffd94d');
    // tractor, front right
    shadow(c, 470, 446, 86);
    tractor(c, 470, 438, v === 0 ? '#2f9e57' : '#e14b5a');
    // farmer + dog + props foreground
    person(c, 196, 452, 0.9, '#f2c49b', '#3a6ea5', '#5b4a3a', '#ffb703');
    dog(c, 52, 450, 0.85, '#ffffff');
    crate(c, 16, 372, 46, 36); barrel(c, 300, 392, 0.85, '#7a9e57');
    for (let i = 0; i < 6; i++) flower(c, 420 + i * 24, 352, 0.8, ['#ff5d8f', '#ffd94d', '#b388eb'][i % 3]);
    void t;
  },
};

function kite(c, x, y) {
  poly(c, [[x, y - 34], [x + 26, y], [x, y + 40], [x - 26, y]], '#ff5d8f');
  poly(c, [[x, y - 34], [x + 26, y], [x, y]], '#ffd94d');
  poly(c, [[x, y + 40], [x - 26, y], [x, y]], '#12b5a5');
  c.beginPath(); c.moveTo(x, y + 40); c.quadraticCurveTo(x - 18, y + 72, x + 6, y + 100);
  c.strokeStyle = 'rgba(60,60,90,0.7)'; c.lineWidth = 2.5; c.stroke();
  for (const [dx, dy] of [[-8, 58], [2, 78], [-2, 96]]) tri(c, x + dx - 8, y + dy, x + dx + 8, y + dy, x + dx, y + dy + 12, '#e14b5a');
}
function windmill(c, x, groundY, sailColor) {
  poly(c, [[x - 34, groundY], [x - 16, groundY - 118], [x + 16, groundY - 118], [x + 34, groundY]], '#e8dcc4');
  fillRR(c, x - 12, groundY - 52, 24, 52, 10, '#6b4a35');
  const cy = groundY - 150;
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + 0.5;
    const ex = x + Math.cos(a) * 62, ey = cy + Math.sin(a) * 62;
    line(c, x, cy, ex, ey, '#8a6a4a', 6);
    const px = Math.cos(a + Math.PI / 2) * 15, py = Math.sin(a + Math.PI / 2) * 15;
    poly(c, [[x + Math.cos(a) * 22, cy + Math.sin(a) * 22], [ex, ey], [ex + px, ey + py],
             [x + Math.cos(a) * 22 + px, cy + Math.sin(a) * 22 + py]], sailColor);
  }
  disc(c, x, cy, 11, '#5b4a3a'); disc(c, x, cy, 5, '#ffd94d');
}
function cow(c, x, y, body, patch) {
  for (const dx of [-46, -26, 30, 50]) line(c, x + dx, y - 34, x + dx, y, body, 13);
  for (const dx of [-46, -26, 30, 50]) fillRR(c, x + dx - 8, y - 8, 16, 9, 3, '#33304a');
  ellipse(c, x, y - 56, 68, 38, body);
  ellipse(c, x - 30, y - 66, 24, 17, patch); ellipse(c, x + 26, y - 44, 20, 14, patch);
  ellipse(c, x + 2, y - 84, 17, 11, patch);
  ellipse(c, x - 6, y - 24, 17, 12, '#ffb3c2'); // udder
  disc(c, x + 76, y - 76, 25, body);
  ellipse(c, x + 88, y - 58, 18, 13, '#ffb3c2'); // muzzle
  disc(c, x + 82, y - 60, 3.4, '#8a4a5a'); disc(c, x + 95, y - 60, 3.4, '#8a4a5a');
  disc(c, x + 70, y - 84, 3.6, '#22304a');
  ellipse(c, x + 54, y - 92, 13, 7, body); ellipse(c, x + 96, y - 94, 13, 7, body); // ears
  line(c, x + 62, y - 98, x + 54, y - 112, '#e8dcc4', 6); line(c, x + 88, y - 100, x + 96, y - 114, '#e8dcc4', 6);
  c.beginPath(); c.moveTo(x - 66, y - 72); c.quadraticCurveTo(x - 82, y - 40, x - 76, y - 12);
  c.strokeStyle = body; c.lineWidth = 8; c.lineCap = 'round'; c.stroke();
  disc(c, x - 76, y - 10, 8, patch);
  fillRR(c, x + 52, y - 58, 30, 9, 4, '#e14b5a'); disc(c, x + 67, y - 44, 7, '#ffd94d'); // collar + bell
}
function scarecrow(c, x, y, hat) {
  line(c, x, y, x, y - 104, '#8a6a4a', 8);
  line(c, x - 40, y - 82, x + 40, y - 92, '#8a6a4a', 7);
  fillRR(c, x - 20, y - 96, 40, 54, 9, '#3a6ea5'); // shirt
  for (let i = 0; i < 3; i++) line(c, x - 20, y - 82 + i * 16, x + 20, y - 82 + i * 16, 'rgba(255,255,255,0.5)', 4);
  line(c, x - 20, y - 84, x - 44, y - 76, '#3a6ea5', 13); line(c, x + 20, y - 88, x + 44, y - 98, '#3a6ea5', 13);
  for (const [hx, hy] of [[-46, -74], [46, -100]]) for (let i = 0; i < 4; i++)
    line(c, x + hx, y + hy, x + hx + (i - 1.5) * 7, y + hy + 16, '#f2c230', 3.5);
  disc(c, x, y - 112, 19, '#f2d8a8'); // sack head
  disc(c, x - 6, y - 115, 2.6, '#33304a'); disc(c, x + 6, y - 115, 2.6, '#33304a');
  c.beginPath(); c.arc(x, y - 106, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = '#33304a'; c.lineWidth = 2.5; c.stroke();
  ellipse(c, x, y - 128, 30, 8, hat); fillRR(c, x - 17, y - 150, 34, 24, 7, hat);
  fillRR(c, x - 17, y - 132, 34, 8, 3, 'rgba(0,0,0,0.25)');
  disc(c, x + 34, y - 104, 8, '#33304a'); tri(c, x + 41, y - 104, x + 52, y - 101, x + 41, y - 98, '#ffb703'); // crow
  ellipse(c, x + 26, y - 98, 11, 8, '#33304a');
}
function hayBale(c, x, y, s = 1) {
  shadow(c, x, y + 30 * s, 38 * s);
  disc(c, x, y, 34 * s, '#f2c230');
  for (const r of [26, 18, 10]) {
    c.beginPath(); c.arc(x, y, r * s, 0.4, 5.4);
    c.strokeStyle = 'rgba(180,130,30,0.75)'; c.lineWidth = 4 * s; c.stroke();
  }
  disc(c, x, y, 4 * s, '#c98d1d');
}
function pig(c, x, y) {
  for (const dx of [-30, -14, 22, 38]) line(c, x + dx, y - 16, x + dx, y + 8, '#f2a0b5', 10);
  ellipse(c, x, y - 30, 50, 30, '#ffb3c2');
  disc(c, x + 52, y - 40, 24, '#ffb3c2');
  ellipse(c, x + 72, y - 36, 12, 10, '#f28bab');
  disc(c, x + 68, y - 36, 2.8, '#8a4a5a'); disc(c, x + 76, y - 36, 2.8, '#8a4a5a');
  disc(c, x + 46, y - 48, 3.2, '#22304a');
  tri(c, x + 34, y - 58, x + 44, y - 74, x + 50, y - 56, '#f28bab');
  c.beginPath(); c.arc(x - 56, y - 42, 10, 0, Math.PI * 1.7);
  c.strokeStyle = '#f28bab'; c.lineWidth = 5; c.stroke(); // curly tail
  ellipse(c, x - 12, y - 44, 15, 10, 'rgba(160,110,70,0.55)'); // mud splodge
  disc(c, x + 18, y - 22, 8, 'rgba(160,110,70,0.5)');
}
function hen(c, x, y, color) {
  ellipse(c, x, y - 16, 21, 16, color);
  disc(c, x + 19, y - 32, 11, color);
  disc(c, x + 15, y - 44, 6, '#e14b5a'); disc(c, x + 23, y - 45, 6, '#e14b5a');
  tri(c, x + 29, y - 32, x + 40, y - 28, x + 29, y - 24, '#ffb703');
  disc(c, x + 21, y - 34, 2.2, '#22304a');
  ellipse(c, x - 3, y - 18, 13, 9, 'rgba(0,0,0,0.12)');
  tri(c, x - 19, y - 22, x - 34, y - 38, x - 30, y - 12, color);
  line(c, x - 5, y - 2, x - 5, y + 8, '#ffb703', 3.5); line(c, x + 7, y - 2, x + 7, y + 8, '#ffb703', 3.5);
}
function tractor(c, x, y, body) {
  fillRR(c, x - 62, y - 66, 96, 40, 12, body); // bonnet
  fillRR(c, x - 62, y - 66, 96, 14, 7, 'rgba(255,255,255,0.35)');
  fillRR(c, x + 22, y - 118, 58, 92, 12, body); // cab frame
  fillRR(c, x + 30, y - 110, 42, 52, 8, '#dff4ff');
  disc(c, x + 51, y - 84, 13, '#f2c49b'); // driver
  ellipse(c, x + 51, y - 96, 17, 6, '#ffb703'); fillRR(c, x + 40, y - 108, 22, 13, 5, '#ffb703');
  disc(c, x + 47, y - 85, 2, '#33304a'); disc(c, x + 56, y - 85, 2, '#33304a');
  fillRR(c, x + 16, y - 128, 70, 14, 7, body);
  line(c, x - 48, y - 66, x - 48, y - 104, '#33304a', 8); // exhaust
  ellipse(c, x - 48, y - 112, 12, 8, 'rgba(255,255,255,0.85)');
  ellipse(c, x - 38, y - 126, 15, 10, 'rgba(255,255,255,0.65)');
  disc(c, x - 56, y - 48, 10, '#ffe9a8'); // headlamp
  disc(c, x - 38, y - 22, 27, '#33304a'); disc(c, x - 38, y - 22, 13, '#ffd94d'); disc(c, x - 38, y - 22, 5, '#33304a');
  disc(c, x + 48, y - 34, 40, '#33304a'); disc(c, x + 48, y - 34, 20, '#ffd94d'); disc(c, x + 48, y - 34, 7, '#33304a');
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    line(c, x + 48 + Math.cos(a) * 34, y - 34 + Math.sin(a) * 34, x + 48 + Math.cos(a) * 42, y - 34 + Math.sin(a) * 42, '#22203a', 7);
  }
}
function sunflowerRow(c, x, groundY) {
  for (const [dx, s] of [[0, 1], [-26, 0.8]]) {
    line(c, x + dx, groundY, x + dx, groundY - 78 * s, '#3f8e4f', 6);
    ellipse(c, x + dx - 13 * s, groundY - 40 * s, 14 * s, 7 * s, '#57b96a');
    const hy = groundY - 90 * s;
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5;
      ellipse(c, x + dx + Math.cos(a) * 18 * s, hy + Math.sin(a) * 18 * s, 10 * s, 6 * s, '#ffb703');
    }
    disc(c, x + dx, hy, 15 * s, '#7a4a21');
  }
}
