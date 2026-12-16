// scene-train.js — "Elmwood Platform": a train, a conductor and pigeons.
import { skyGrad, sun, cloud, windowPane, clockFace, lampPost, person, disc, ellipse, tri, poly, line, fillRR, shadow, text } from './paint-kit.js';

export const train = {
  id: 'train', name: 'Elmwood Platform', place: 'the platform', time: 150,
  diffs: [
    { x: 112, y: 118, r: 40, label: 'the station sign arrow flipped' },
    { x: 292, y: 92, r: 36, label: 'the station clock tells a new time' },
    { x: 70, y: 238, r: 38, label: 'the platform lamp went out' },
    { x: 279, y: 256, r: 36, label: 'a passenger left the window' },
    { x: 438, y: 262, r: 54, hx: 108, hy: 94, hdx: 18, hdy: 9, label: 'the carriage changed colour' },
    { x: 150, y: 392, r: 38, label: 'a suitcase was taken away' },
    { x: 252, y: 356, r: 40, label: 'the conductor swapped his hat' },
    { x: 436, y: 420, r: 34, label: 'an extra pigeon landed' },
  ],
  draw(c, v, t) {
    skyGrad(c, '#a5dcf7', '#eef9ff', 280);
    sun(c, 506, 50, 24);
    cloud(c, 120, 46, 0.8); cloud(c, 380, 38, 0.65);
    // hills
    poly(c, [[0, 240], [110, 160], [230, 240]], '#8fc7a8');
    poly(c, [[330, 240], [450, 150], [560, 240]], '#7ab894');
    // station building, left
    fillRR(c, 8, 150, 176, 158, 6, '#f2e3c6');
    poly(c, [[-4, 154], [196, 154], [96, 104]], '#c65b4e');
    windowPane(c, 30, 196, 28, 38); windowPane(c, 78, 196, 28, 38);
    fillRR(c, 128, 222, 38, 86, 16, '#6b4a35');
    // hanging sign with arrow (flips)
    fillRR(c, 46, 92, 132, 46, 9, '#33504a');
    text(c, 'ELMWOOD', 112, 108, 19, '#ffe9a8');
    const dir = v === 0 ? 1 : -1;
    line(c, 112 - dir * 26, 126, 112 + dir * 26, 126, '#ffd94d', 6);
    tri(c, 112 + dir * 26, 117, 112 + dir * 26, 135, 112 + dir * 44, 126, '#ffd94d');
    line(c, 70, 92, 70, 76, '#3c4457', 4); line(c, 154, 92, 154, 76, '#3c4457', 4);
    // clock on a post
    line(c, 292, 308, 292, 118, '#3c4457', 7);
    if (v === 0) clockFace(c, 292, 92, 25, (9 / 12) * Math.PI * 2, 0);
    else clockFace(c, 292, 92, 25, (3.5 / 12) * Math.PI * 2, (30 / 60) * Math.PI * 2);
    // platform + track
    c.fillStyle = '#cfc4ae'; c.fillRect(0, 308, 560, 92);
    c.fillStyle = '#f7d154'; c.fillRect(0, 308, 560, 8);
    c.fillStyle = '#8a7a63'; c.fillRect(0, 400, 560, 60);
    for (let i = 0; i < 10; i++) fillRR(c, 8 + i * 58, 418, 40, 10, 3, '#6b5638');
    line(c, 0, 416, 560, 416, '#d7dde6', 5);
    line(c, 0, 440, 560, 440, '#d7dde6', 5);
    // the train (right carriage changes colour)
    shadow(c, 380, 404, 190);
    carriage(c, 196, 196, 168, '#12a594', v === 0);
    carriage(c, 368, 196, 176, v === 0 ? '#12a594' : '#e14b5a', false);
    // steam puffs
    const puff = Math.sin(t * 2.2) * 3;
    ellipse(c, 210, 168 + puff, 20, 13, 'rgba(255,255,255,0.9)');
    ellipse(c, 240, 150 - puff, 26, 16, 'rgba(255,255,255,0.8)');
    ellipse(c, 278, 136 + puff, 20, 12, 'rgba(255,255,255,0.65)');
    // lamp (lit vs out)
    lampPost(c, 70, 342, v === 0, 1.0);
    // luggage
    if (v === 0) suitcase(c, 150, 392, '#e14b5a');
    suitcase(c, 104, 400, '#3a6ea5');
    fillRR(c, 196, 372, 40, 30, 7, '#ffb703'); // hatbox
    ellipse(c, 216, 372, 20, 7, '#ffcf4d');
    // conductor
    shadow(c, 252, 448, 32);
    person(c, 252, 448, 1.02, '#f2c49b', '#2e4a7a', '#2e2a3a', v === 0 ? '#2e4a7a' : '#ffd94d');
    disc(c, 278, 404, 7, '#ffd94d'); // whistle / watch
    // waiting passenger with newspaper
    person(c, 330, 446, 0.96, '#8a5a3b', '#ff8fab', '#5b4a8a');
    fillRR(c, 344, 388, 34, 26, 3, '#ffffff');
    line(c, 349, 396, 373, 396, '#9aa5b5', 3); line(c, 349, 403, 373, 403, '#9aa5b5', 3);
    // pigeons
    pigeon(c, 392, 428); pigeon(c, 486, 434, -1);
    if (v === 1) pigeon(c, 436, 420);
    // flower tubs
    for (const tx of [36, 516]) {
      poly(c, [[tx - 20, 386], [tx + 20, 386], [tx + 14, 414], [tx - 14, 414]], '#b5651d');
      disc(c, tx - 10, 380, 9, '#57b96a'); disc(c, tx + 8, 376, 10, '#57b96a');
      disc(c, tx - 8, 372, 6, '#ff5d8f'); disc(c, tx + 10, 368, 6, '#ffd94d');
    }
  },
};

function carriage(c, x, y, w, color, withPassenger) {
  fillRR(c, x, y, w, 150, 18, color);
  fillRR(c, x, y, w, 26, 13, 'rgba(255,255,255,0.85)');
  fillRR(c, x, y + 108, w, 16, 6, 'rgba(0,0,0,0.18)');
  for (let i = 0; i < 3; i++) {
    const wx = x + 18 + i * ((w - 36) / 3);
    fillRR(c, wx, y + 40, 42, 48, 9, '#dff4ff');
    fillRR(c, wx, y + 40, 42, 48, 9, 'rgba(0,0,0,0)');
    tri(c, wx + 4, y + 84, wx + 26, y + 44, wx + 38, y + 44, 'rgba(255,255,255,0.55)');
  }
  if (withPassenger) { // waving passenger in the middle window
    const px = x + 18 + (w - 36) / 3 + 21;
    disc(c, px, y + 62, 13, '#f2c49b');
    c.beginPath(); c.arc(px, y + 58, 13, Math.PI, Math.PI * 2); c.fillStyle = '#4a3428'; c.fill();
    disc(c, px - 4.5, y + 63, 1.9, '#33304a'); disc(c, px + 4.5, y + 63, 1.9, '#33304a');
    line(c, px + 10, y + 78, px + 22, y + 58, '#f2c49b', 7);
    fillRR(c, px - 13, y + 74, 26, 16, 6, '#ffb703');
  }
  for (const dx of [34, w - 34]) {
    disc(c, x + dx, y + 162, 19, '#33304a');
    disc(c, x + dx, y + 162, 8, '#9aa5b5');
  }
}
function suitcase(c, x, y, color) {
  shadow(c, x, y + 26, 36);
  fillRR(c, x - 32, y - 22, 64, 48, 9, color);
  line(c, x - 14, y - 22, x - 14, y + 26, 'rgba(0,0,0,0.25)', 7);
  line(c, x + 14, y - 22, x + 14, y + 26, 'rgba(0,0,0,0.25)', 7);
  c.beginPath(); c.arc(x, y - 22, 13, Math.PI, Math.PI * 2);
  c.strokeStyle = '#6b4a35'; c.lineWidth = 6; c.stroke();
  fillRR(c, x + 16, y - 8, 18, 12, 3, '#ffe9a8'); // luggage tag
}
function pigeon(c, x, y, dir = 1) {
  ellipse(c, x, y - 12, 17, 12, '#9aa5b5');
  disc(c, x + dir * 15, y - 24, 8.5, '#6b7a90');
  tri(c, x + dir * 22, y - 24, x + dir * 31, y - 21, x + dir * 22, y - 19, '#ffb703');
  disc(c, x + dir * 17, y - 26, 1.8, '#22304a');
  ellipse(c, x - dir * 3, y - 13, 10, 7, '#7d8ca3');
  tri(c, x - dir * 15, y - 14, x - dir * 28, y - 20, x - dir * 26, y - 6, '#6b7a90');
  line(c, x - 4, y - 2, x - 4, y + 4, '#e14b5a', 3);
  line(c, x + 5, y - 2, x + 5, y + 4, '#e14b5a', 3);
}
