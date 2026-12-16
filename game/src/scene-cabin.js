// scene-cabin.js — "Cabin in the Snow": dusk, a snowman and a visiting fox.
import { pine, disc, ellipse, tri, poly, line, fillRR, shadow, star , person, cat, text } from './paint-kit.js';

export const cabin = {
  id: 'cabin', name: 'Cabin in the Snow', short: 'Snow Cabin', place: 'the snowy cabin', time: 155,
  diffs: [
    { x: 86, y: 76, r: 42, label: 'the full moon became a crescent' },
    { x: 306, y: 68, r: 34, label: 'a bright new star appeared' },
    { x: 368, y: 138, r: 40, hx: 68, hy: 66, hdx: 10, hdy: -24, label: 'the chimney smoke stopped' },
    { x: 252, y: 292, r: 38, hx: 48, hy: 48, label: 'the cabin window went dark' },
    { x: 492, y: 282, r: 40, hx: 36, hy: 52, hdy: -6, label: 'a young pine sprouted' },
    { x: 132, y: 396, r: 40, hx: 80, hy: 56, hdx: 10, label: 'the fox trotted away' },
    { x: 336, y: 410, r: 40, hx: 56, hy: 32, hdy: -4, label: 'the sled changed colour' },
    { x: 448, y: 356, r: 44, label: 'the snowman swapped his scarf' },
    { x: 160, y: 222, r: 34, hx: 46, hy: 52, label: 'an owl landed on the branch' },
    { x: 228, y: 418, r: 32, hx: 40, hy: 62, hdy: -18, label: 'the path lantern went out' },
  ],
  draw(c, v, t) {
    const g = c.createLinearGradient(0, 0, 0, 330);
    g.addColorStop(0, '#2c2a5e'); g.addColorStop(0.65, '#5b4a8a'); g.addColorStop(1, '#c96f8f');
    c.fillStyle = g; c.fillRect(0, 0, 560, 460);
    // stars (same field both panels, one bright newcomer)
    for (let i = 0; i < 42; i++) {
      const sx = 14 + ((i * 137) % 532), sy = 14 + ((i * 61) % 190);
      disc(c, sx, sy, i % 5 === 0 ? 2.6 : 1.6, 'rgba(255,255,255,0.85)');
    }
    if (v === 1) star(c, 306, 68, 17, '#ffe9a8');
    // moon: full vs crescent
    disc(c, 86, 76, 44, 'rgba(255,240,200,0.22)');
    disc(c, 86, 76, 31, '#fdf3d0');
    disc(c, 76, 66, 6, 'rgba(220,200,160,0.7)'); disc(c, 96, 88, 8, 'rgba(220,200,160,0.6)');
    if (v === 1) disc(c, 104, 64, 27, '#37336b');
    // snowy peaks
    poly(c, [[-20, 330], [110, 168], [240, 330]], '#6b6fa8');
    poly(c, [[76, 212], [110, 168], [146, 212], [126, 200], [110, 216], [94, 200]], '#ffffff');
    poly(c, [[330, 330], [468, 178], [580, 330]], '#5d619c');
    poly(c, [[436, 218], [468, 178], [502, 218], [484, 206], [468, 222], [452, 206]], '#ffffff');
    // snowfield
    c.beginPath(); c.moveTo(0, 322);
    c.quadraticCurveTo(160, 302, 320, 322);
    c.quadraticCurveTo(460, 340, 560, 324);
    c.lineTo(560, 460); c.lineTo(0, 460); c.closePath();
    c.fillStyle = '#eef4fb'; c.fill();
    for (let i = 0; i < 12; i++) disc(c, 30 + ((i * 89) % 510), 356 + ((i * 41) % 88), 3, 'rgba(170,195,225,0.8)');
    // pines framing the cabin
    pine(c, 44, 356, 1.5, '#2e5e54'); pine(c, 96, 344, 1.1, '#35705f');
    pine(c, 520, 350, 1.45, '#2e5e54');
    if (v === 1) pine(c, 492, 330, 0.95, '#3f8e6e');
    for (const [sx, sy] of [[44, 300], [520, 292]]) ellipse(c, sx, sy, 20, 8, 'rgba(255,255,255,0.85)');
    // cabin
    shadow(c, 280, 392, 118);
    fillRR(c, 196, 262, 168, 122, 8, '#8a5a36');
    for (let i = 0; i < 5; i++) line(c, 200, 286 + i * 24, 360, 286 + i * 24, 'rgba(90,55,25,0.55)', 4);
    poly(c, [[182, 268], [280, 196], [378, 268]], '#6b4a35');
    poly(c, [[182, 268], [280, 196], [378, 268], [356, 268], [280, 214], [204, 268]], '#ffffff');
    // chimney + smoke
    fillRR(c, 332, 182, 30, 52, 5, '#9a5a4a');
    fillRR(c, 328, 176, 38, 12, 5, '#ffffff');
    if (v === 0) {
      const drift = Math.sin(t * 1.5) * 3;
      ellipse(c, 352 + drift, 158, 15, 11, 'rgba(255,255,255,0.9)');
      ellipse(c, 366 - drift, 134, 20, 14, 'rgba(255,255,255,0.75)');
      ellipse(c, 386 + drift, 108, 26, 17, 'rgba(255,255,255,0.55)');
    }
    // door + wreath + window (lit vs dark)
    fillRR(c, 300, 300, 46, 84, 18, '#5f4630');
    disc(c, 336, 344, 4.5, '#ffd94d');
    c.beginPath(); c.arc(323, 322, 13, 0, Math.PI * 2);
    c.strokeStyle = '#2f9e57'; c.lineWidth = 8; c.stroke();
    disc(c, 323, 310, 4.5, '#e14b5a'); disc(c, 312, 330, 4.5, '#e14b5a'); disc(c, 334, 330, 4.5, '#e14b5a');
    fillRR(c, 222, 262, 60, 60, 7, '#ffffff');
    fillRR(c, 228, 268, 48, 48, 5, v === 0 ? '#ffd94d' : '#33506e');
    line(c, 252, 268, 252, 316, '#ffffff', 5);
    line(c, 228, 292, 276, 292, '#ffffff', 5);
    if (v === 0) disc(c, 252, 292, 42, 'rgba(255,214,90,0.28)');
    // string lights along the eaves
    for (let i = 0; i < 9; i++) {
      const lx = 196 + i * 21, ly = 262 - Math.abs(i - 4) * -2 + Math.sin(i) * 2;
      disc(c, lx, ly + 8, 5, ['#ff5d8f', '#ffd94d', '#12b5a5', '#7ac7f0'][i % 4]);
    }
    // woodpile
    for (let r2 = 0; r2 < 3; r2++) for (let i = 0; i < 4 - (r2 === 2 ? 1 : 0); i++) {
      const lx = 392 + i * 24 + r2 * 8, ly = 372 - r2 * 20;
      disc(c, lx, ly, 11, '#c08d58'); disc(c, lx, ly, 5.5, '#e8c39a');
    }
    // fox
    if (v === 0) { shadow(c, 132, 424, 42); fox(c, 132, 420); }
    // sled (changes colour)
    shadow(c, 336, 434, 56);
    sled(c, 336, 424, v === 0 ? '#e14b5a' : '#3a6ea5');
    // snowman (scarf swap)
    shadow(c, 448, 436, 44);
    snowman(c, 448, 432, v === 0 ? '#e14b5a' : '#2f9e57');
    // footprints
    for (let i = 0; i < 5; i++) ellipse(c, 238 + i * 26, 420 + (i % 2) * 12, 8, 4.5, 'rgba(170,195,225,0.9)');
    enrich(c, v, t);
  },
};

function fox(c, x, y) {
  ellipse(c, x, y - 24, 34, 19, '#e8762c');
  disc(c, x + 34, y - 44, 17, '#e8762c');
  tri(c, x + 22, y - 56, x + 26, y - 76, x + 34, y - 58, '#e8762c');
  tri(c, x + 38, y - 58, x + 46, y - 76, x + 50, y - 54, '#e8762c');
  poly(c, [[x + 40, y - 52], [x + 62, y - 38], [x + 40, y - 30]], '#ffffff'); // muzzle
  disc(c, x + 60, y - 39, 3.6, '#22304a');
  disc(c, x + 36, y - 47, 2.6, '#22304a');
  ellipse(c, x + 6, y - 14, 22, 11, '#ffffff'); // chest/belly
  for (const dx of [-20, -8, 18, 28]) line(c, x + dx, y - 12, x + dx, y, '#c65b1d', 8);
  // big tail with white tip
  c.beginPath(); c.moveTo(x - 30, y - 30);
  c.quadraticCurveTo(x - 66, y - 44, x - 70, y - 14);
  c.quadraticCurveTo(x - 48, y - 2, x - 28, y - 12);
  c.closePath(); c.fillStyle = '#e8762c'; c.fill();
  disc(c, x - 66, y - 18, 11, '#ffffff');
}
function sled(c, x, y, color) {
  line(c, x - 52, y + 6, x + 52, y + 6, '#8a5a36', 6);
  c.beginPath(); c.arc(x + 52, y - 2, 12, Math.PI * 0.4, Math.PI * 1.3);
  c.strokeStyle = '#8a5a36'; c.lineWidth = 6; c.stroke();
  for (const dx of [-36, 0, 36]) line(c, x + dx, y + 4, x + dx, y - 14, '#6b4a35', 6);
  fillRR(c, x - 52, y - 26, 104, 14, 7, color);
  for (let i = 0; i < 4; i++) line(c, x - 38 + i * 26, y - 26, x - 38 + i * 26, y - 12, 'rgba(255,255,255,0.55)', 5);
  line(c, x + 52, y - 20, x + 78, y - 34, '#c9a86a', 4); // pull rope
}
function snowman(c, x, y, scarf) {
  disc(c, x, y - 30, 34, '#ffffff');
  disc(c, x, y - 82, 25, '#ffffff');
  disc(c, x, y - 118, 18, '#ffffff');
  disc(c, x - 6, y - 122, 2.6, '#22304a'); disc(c, x + 6, y - 122, 2.6, '#22304a');
  tri(c, x, y - 118, x + 26, y - 112, x, y - 110, '#ff8c1a'); // carrot
  for (const dy of [-88, -72, -40, -22]) disc(c, x, y + dy, 3.6, '#22304a');
  // scarf: band + hanging tail
  fillRR(c, x - 20, y - 104, 40, 13, 6, scarf);
  fillRR(c, x + 8, y - 94, 14, 34, 6, scarf);
  line(c, x + 11, y - 62, x + 11, y - 54, scarf, 4);
  line(c, x + 18, y - 62, x + 18, y - 54, scarf, 4);
  // stick arms
  line(c, x - 22, y - 86, x - 52, y - 108, '#6b4a35', 5);
  line(c, x - 44, y - 100, x - 54, y - 118, '#6b4a35', 4);
  line(c, x + 22, y - 86, x + 50, y - 104, '#6b4a35', 5);
  line(c, x + 42, y - 98, x + 52, y - 114, '#6b4a35', 4);
  // bobble hat
  c.beginPath(); c.arc(x, y - 130, 18, Math.PI, 0); c.closePath();
  c.fillStyle = '#3a6ea5'; c.fill();
  fillRR(c, x - 19, y - 134, 38, 9, 4, '#2e4a7a');
  disc(c, x, y - 150, 7, '#ffffff');
}

// enrich — revision detail: aurora, forest layers, fence, skis, mailbox,
// snow drifts and a bundled-up visitor. Planted changes: the owl (v1 only)
// and the path lantern going out.
function enrich(c, v, t) {
  // aurora ribbons
  for (const [off, col] of [[0, 'rgba(80,255,190,0.20)'], [26, 'rgba(120,200,255,0.16)'], [52, 'rgba(200,140,255,0.13)']]) {
    c.beginPath();
    c.moveTo(120, 30 + off);
    c.quadraticCurveTo(300, 86 + off + Math.sin(t * 0.7) * 8, 540, 18 + off);
    c.lineTo(540, 52 + off);
    c.quadraticCurveTo(300, 118 + off, 120, 64 + off);
    c.closePath(); c.fillStyle = col; c.fill();
  }
  // distant forest silhouette rows
  pine(c, 150, 352, 1.0, '#2e5e54');
  ellipse(c, 150, 306, 17, 7, 'rgba(255,255,255,0.85)');
  // owl on a branch from the left pines (lands in v1)
  line(c, 104, 248, 196, 232, '#5b4232', 9);
  line(c, 150, 240, 176, 216, '#5b4232', 6);
  ellipse(c, 150, 234, 34, 8, 'rgba(255,255,255,0.9)');
  if (v === 1) owlC(c, 160, 238);
  else { disc(c, 160, 224, 6, '#e14b5a'); disc(c, 176, 220, 5, '#ffd94d'); }
  // cabin dressing: icicles, curtains + cat silhouette, skis, wreath lights
  for (let i = 0; i < 9; i++) {
    const ix = 196 + i * 21;
    tri(c, ix, 268, ix + 9, 268, ix + 4, 292 + (i % 3) * 8, 'rgba(210,240,255,0.9)');
  }
  poly(c, [[228, 268], [244, 268], [238, 316], [228, 316]], 'rgba(225,75,90,0.85)');
  poly(c, [[276, 268], [260, 268], [266, 316], [276, 316]], 'rgba(225,75,90,0.85)');
  if (v === 0) cat(c, 246, 316, 0.62, '#5b4232');
  for (const [sx, col] of [[372, '#e14b5a'], [384, '#12a594']]) {
    line(c, sx, 384, sx - 14, 296, col, 7);
    c.beginPath(); c.arc(sx - 16, 292, 9, Math.PI * 0.9, Math.PI * 1.9);
    c.strokeStyle = col; c.lineWidth = 6; c.stroke();
  }
  line(c, 398, 384, 382, 306, '#8a6a4a', 4); line(c, 410, 384, 396, 310, '#8a6a4a', 4);
  // mailbox + sign
  line(c, 516, 452, 516, 398, '#6b4a35', 7);
  fillRR(c, 492, 368, 52, 34, 14, '#e14b5a');
  fillRR(c, 492, 368, 52, 12, 6, '#ffffff');
  text(c, 'POST', 518, 392, 12, '#ffffff');
  line(c, 544, 376, 544, 356, '#ffd94d', 5); disc(c, 544, 352, 6, '#ffd94d');
  // snow drifts, snowballs, rabbit tracks
  for (const [dx, dy, r] of [[70, 452, 62], [300, 458, 74], [500, 456, 58], [196, 392, 40]])
    ellipse(c, dx, dy, r, 15, 'rgba(255,255,255,0.85)');
  disc(c, 402, 440, 15, '#ffffff'); disc(c, 428, 446, 11, '#ffffff'); disc(c, 382, 448, 10, '#ffffff');
  for (let i = 0; i < 6; i++) ellipse(c, 40 + i * 30, 428 + (i % 2) * 14, 7, 4, 'rgba(170,195,225,0.95)');
  // path lantern (goes out)
  line(c, 228, 452, 228, 396, '#3c4457', 7);
  line(c, 210, 396, 246, 396, '#3c4457', 6);
  if (v === 0) disc(c, 228, 418, 34, 'rgba(255,220,120,0.45)');
  fillRR(c, 212, 398, 32, 40, 8, '#3c4457');
  fillRR(c, 217, 403, 22, 30, 6, v === 0 ? '#ffe9a8' : '#57637a');
  if (v === 0) { ellipse(c, 228, 420, 6, 10, '#ffb703'); }
  tri(c, 208, 400, 248, 400, 228, 382, '#3c4457');
  ellipse(c, 228, 384, 17, 6, 'rgba(255,255,255,0.9)');
  // falling snow sparkle (frozen in stills by the shot clock)
  for (let i = 0; i < 30; i++) {
    const sx = (i * 97 + Math.sin(t + i) * 6 + 560) % 560;
    const sy = (i * 61 + t * 14) % 460;
    disc(c, sx, sy, 2.6, 'rgba(255,255,255,0.85)');
  }
}
function owlC(c, x, y) {
  ellipse(c, x, y - 26, 24, 30, '#8a6a4a');
  ellipse(c, x, y - 16, 15, 19, '#e8dcc4');
  disc(c, x - 10, y - 44, 11, '#ffffff'); disc(c, x + 10, y - 44, 11, '#ffffff');
  disc(c, x - 10, y - 44, 5, '#22304a'); disc(c, x + 10, y - 44, 5, '#22304a');
  disc(c, x - 8, y - 46, 1.8, '#ffffff'); disc(c, x + 12, y - 46, 1.8, '#ffffff');
  tri(c, x - 5, y - 34, x + 5, y - 34, x, y - 26, '#ffb703');
  tri(c, x - 20, y - 50, x - 12, y - 66, x - 4, y - 52, '#8a6a4a');
  tri(c, x + 20, y - 50, x + 12, y - 66, x + 4, y - 52, '#8a6a4a');
  ellipse(c, x - 24, y - 24, 9, 19, '#6b4f33'); ellipse(c, x + 24, y - 24, 9, 19, '#6b4f33');
  for (const dy of [-24, -14, -4]) {
    disc(c, x - 7, y + dy, 2.6, '#c9a86a'); disc(c, x + 7, y + dy, 2.6, '#c9a86a');
  }
  line(c, x - 10, y + 2, x - 10, y + 8, '#ffb703', 4.5);
  line(c, x + 10, y + 2, x + 10, y + 8, '#ffb703', 4.5);
  fillRR(c, x - 14, y - 60, 28, 9, 4, '#e14b5a'); // tiny scarf
  fillRR(c, x + 6, y - 52, 10, 20, 4, '#e14b5a');
}

