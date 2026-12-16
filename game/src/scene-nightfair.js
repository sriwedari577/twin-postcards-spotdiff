// scene-nightfair.js — "Lantern Lane Fair": ferris wheel, stalls and popcorn.
import { person, dog, cat, crate, barrel, disc, ellipse, tri, poly, line, fillRR, shadow, star, heart, text, bunting } from './paint-kit.js';

export const nightfair = {
  id: 'nightfair', name: 'Lantern Lane Fair', short: 'Night Fair', place: 'the night fair', time: 165,
  diffs: [
    { x: 96, y: 72, r: 44, hx: 54, hy: 54, label: 'a firework burst over the lane' },
    { x: 496, y: 64, r: 36, hx: 40, hy: 44, hdx: 6, label: 'the full moon became a crescent' },
    { x: 137, y: 150, r: 32, hx: 36, hy: 44, label: 'a hanging lantern changed colour' },
    { x: 280, y: 150, r: 92, hx: 100, hy: 100, label: 'the ferris wheel cabins turned gold' },
    { x: 108, y: 262, r: 48, hx: 98, hy: 58, hdx: -6, label: 'the noodle stall awning turned green' },
    { x: 452, y: 228, r: 38, hx: 58, hy: 76, hdy: -18, label: 'the balloon bunch floated away' },
    { x: 356, y: 336, r: 40, hx: 62, hy: 72, hdy: -10, label: 'the popcorn turned into candyfloss' },
    { x: 300, y: 388, r: 36, hx: 40, hy: 54, hdy: 6, label: 'the fairgoer swapped her hat' },
    { x: 210, y: 392, r: 38, hx: 44, hy: 48, hdy: 4, label: 'the fair cat turned black' },
    { x: 92, y: 422, r: 36, hx: 58, hy: 46, label: 'the little dog wandered off' },
  ],
  draw(c, v, t) {
    const g = c.createLinearGradient(0, 0, 0, 460);
    g.addColorStop(0, '#241f5e'); g.addColorStop(0.6, '#3d2f7a'); g.addColorStop(1, '#6b3a7a');
    c.fillStyle = g; c.fillRect(0, 0, 560, 460);
    for (let i = 0; i < 70; i++) disc(c, 10 + ((i * 149) % 540), 10 + ((i * 71) % 210), i % 6 === 0 ? 2.6 : 1.6, 'rgba(255,255,255,0.9)');
    if (v === 1) firework(c, 96, 72);
    else { star(c, 60, 120, 10, '#ffe9a8'); star(c, 140, 46, 8, '#ffd94d'); }
    // moon
    disc(c, 496, 64, 42, 'rgba(255,240,200,0.22)');
    disc(c, 496, 64, 29, '#fdf3d0');
    disc(c, 487, 55, 5.5, 'rgba(220,200,160,0.7)'); disc(c, 505, 76, 7, 'rgba(220,200,160,0.6)');
    if (v === 1) disc(c, 513, 53, 25, '#2b2568');
    // rooftops silhouette
    poly(c, [[0, 250], [0, 170], [60, 132], [128, 170], [128, 250]], '#2e2766');
    poly(c, [[432, 250], [432, 176], [496, 138], [560, 176], [560, 250]], '#2e2766');
    for (const [wx, wy] of [[28, 196], [78, 196], [28, 232], [462, 202], [512, 202], [512, 236]])
      fillRR(c, wx, wy, 22, 28, 4, '#ffe9a8');
    // ferris wheel behind the lane
    ferris(c, 280, 150, v === 0 ? '#ff5d8f' : '#ffb703', t);
    // lantern strings (one lantern is the planted change)
    lanternString(c, 6, 96, 268, 62, v);
    lanternString(c, 292, 62, 554, 96, -1);
    bunting(c, 10, 168, 210, 140, ['#ff5d8f', '#ffd94d', '#12b5a5', '#7ac7f0'], 16);
    bunting(c, 350, 140, 550, 168, ['#ffd94d', '#ff5d8f', '#7ac7f0', '#12b5a5'], 16);
    // cobbled lane
    c.fillStyle = '#4a3a6e'; c.fillRect(0, 330, 560, 130);
    c.fillStyle = '#5b4a8a'; c.fillRect(0, 330, 560, 14);
    for (let row = 0; row < 4; row++)
      for (let i = 0; i < 9; i++)
        ellipse(c, 34 + i * 62 + (row % 2) * 28, 356 + row * 30, 24, 8, 'rgba(255,220,160,0.16)');
    // noodle stall, left
    stall(c, 108, v === 0 ? '#e14b5a' : '#2f9e57', 'NOODLES');
    person(c, 108, 356, 0.92, '#f2c49b', '#ffffff', '#e14b5a', '#ffffff');
    for (const bx of [52, 84, 136, 168]) { // steaming bowls
      ellipse(c, bx, 322, 17, 9, '#7ac7f0'); ellipse(c, bx, 318, 14, 6, '#ffe9a8');
      c.beginPath(); c.moveTo(bx - 4, 306); c.quadraticCurveTo(bx + 4, 296, bx - 2, 286);
      c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3; c.stroke();
    }
    lanternPost(c, 196, 392, '#ff5d8f');
    // games stall, right
    stall(c, 452, '#3a6ea5', 'RING TOSS');
    for (let i = 0; i < 4; i++) { // bottles
      fillRR(c, 392 + i * 38, 292, 16, 34, 6, ['#12b5a5', '#ff5d8f', '#ffd94d', '#7ac7f0'][i]);
      fillRR(c, 397 + i * 38, 282, 6, 12, 3, '#e8f7ff');
    }
    for (const [rx, ry, col] of [[404, 300, '#e14b5a'], [480, 312, '#ffd94d']]) {
      c.beginPath(); c.arc(rx, ry, 15, 0, Math.PI * 2);
      c.strokeStyle = col; c.lineWidth = 6; c.stroke();
    }
    if (v === 0) balloons(c, 452, 228);
    else line(c, 452, 330, 452, 262, 'rgba(255,255,255,0.5)', 2.5);
    // popcorn cart, centre-right
    popcornCart(c, 356, 392, v === 0);
    // fairgoers
    person(c, 300, 452, 1.0, '#8a5a3b', '#ffd94d', '#e14b5a', v === 0 ? '#e14b5a' : '#12b5a5');
    person(c, 248, 446, 0.78, '#f2c49b', '#7ac7f0', '#2e4a7a'); // child
    disc(c, 272, 404, 14, '#ff5d8f'); // child's candyfloss
    line(c, 266, 414, 258, 432, '#e8dcc4', 4);
    person(c, 512, 450, 0.95, '#f2c49b', '#12b5a5', '#3d2f7a', '#ffd94d');
    // cat on a crate + dog
    crate(c, 178, 404, 64, 48);
    shadow(c, 210, 410, 34);
    cat(c, 204, 404, 1.05, v === 0 ? '#f59e42' : '#2e2a3a', '#e14b5a');
    if (v === 0) { shadow(c, 92, 446, 38); dog(c, 86, 444, 1.0, '#c98d5a'); }
    barrel(c, 36, 392, 0.9, '#7a4a8a'); crate(c, 486, 398, 52, 40, '#8a5a7a');
    heart(c, 160, 250, 0.9, '#ff5d8f'); star(c, 404, 196, 12, '#ffd94d');
  },
};

function firework(c, x, y) {
  const cols = ['#ffd94d', '#ff5d8f', '#7ac7f0', '#12b5a5'];
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8, r1 = 14, r2 = 34 + (i % 2) * 10;
    line(c, x + Math.cos(a) * r1, y + Math.sin(a) * r1, x + Math.cos(a) * r2, y + Math.sin(a) * r2, cols[i % 4], 4);
    disc(c, x + Math.cos(a) * (r2 + 6), y + Math.sin(a) * (r2 + 6), 3.4, cols[i % 4]);
  }
  disc(c, x, y, 7, '#ffffff');
}
function ferris(c, x, y, cabinColor, t) {
  line(c, x, y, x - 62, 330, '#8d93c9', 9); line(c, x, y, x + 62, 330, '#8d93c9', 9);
  line(c, x - 62, 330, x + 62, 330, '#8d93c9', 7);
  c.beginPath(); c.arc(x, y, 92, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(255,233,168,0.9)'; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.arc(x, y, 66, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(255,233,168,0.45)'; c.lineWidth = 3.5; c.stroke();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + 0.4;
    const cx = x + Math.cos(a) * 92, cy = y + Math.sin(a) * 92;
    line(c, x, y, cx, cy, 'rgba(200,205,255,0.7)', 3.5);
    fillRR(c, cx - 17, cy - 4, 34, 28, 9, i % 2 ? cabinColor : '#7ac7f0');
    fillRR(c, cx - 17, cy - 4, 34, 10, 5, 'rgba(255,255,255,0.75)');
    disc(c, cx, cy + 12, 4, '#ffe9a8');
  }
  for (let i = 0; i < 24; i++) {
    const a = i * Math.PI / 12 + Math.sin(t * 2 + i) * 0.01;
    disc(c, x + Math.cos(a) * 92, y + Math.sin(a) * 92, 3.6, ['#ffd94d', '#ff5d8f', '#12b5a5'][i % 3]);
  }
  disc(c, x, y, 15, '#ffd94d'); star(c, x, y, 11, '#e14b5a');
}
function lantern(c, x, y, color, s = 1) {
  disc(c, x, y, 24 * s, 'rgba(255,220,140,0.30)');
  ellipse(c, x, y, 17 * s, 21 * s, color);
  for (const dx of [-9, 0, 9]) {
    c.beginPath(); c.ellipse(x + dx * s, y, 6 * s, 20 * s, 0, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(120,40,40,0.45)'; c.lineWidth = 2.2 * s; c.stroke();
  }
  fillRR(c, x - 8 * s, y - 26 * s, 16 * s, 7 * s, 3 * s, '#8a5a1d');
  line(c, x, y + 21 * s, x, y + 34 * s, '#ffd94d', 3.5 * s);
  disc(c, x, y + 37 * s, 4 * s, '#ffd94d');
}
function lanternString(c, x1, y1, x2, y2, variant) {
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 56, x2, y2);
  c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2.5; c.stroke();
  const cols = ['#ff5d8f', '#ffd94d', '#12b5a5', '#ff8c1a', '#7ac7f0'];
  for (let i = 0; i < 5; i++) {
    const tt = (i + 0.5) / 5;
    const bx = (1 - tt) * (1 - tt) * x1 + 2 * (1 - tt) * tt * ((x1 + x2) / 2) + tt * tt * x2;
    const by = (1 - tt) * (1 - tt) * y1 + 2 * (1 - tt) * tt * (Math.max(y1, y2) + 56) + tt * tt * y2;
    line(c, bx, by, bx, by + 12, 'rgba(255,255,255,0.6)', 2.5);
    // the middle-left lantern (i=2 on the left string) is the planted change
    const isDiff = variant !== -1 && i === 2;
    lantern(c, bx, by + 34, isDiff ? (variant === 0 ? '#ff5d8f' : '#12b5a5') : cols[i % 5], 0.92);
  }
}
function stall(c, cx, awningColor, label) {
  shadow(c, cx, 398, 96);
  line(c, cx - 82, 392, cx - 82, 262, '#5b3a5e', 8);
  line(c, cx + 82, 392, cx + 82, 262, '#5b3a5e', 8);
  fillRR(c, cx - 92, 326, 184, 64, 7, '#6b4a7a');
  fillRR(c, cx - 92, 326, 184, 15, 7, '#8a6a9e');
  for (let i = 0; i < 6; i++) {
    c.fillStyle = i % 2 ? '#ffffff' : awningColor;
    const sx = cx - 96 + i * 32;
    poly(c, [[sx, 228], [sx + 32, 228], [sx + 28, 262], [sx + 4, 262]], i % 2 ? '#ffffff' : awningColor);
    disc(c, sx + 16, 264, 10, i % 2 ? '#ffffff' : awningColor);
  }
  fillRR(c, cx - 100, 218, 200, 12, 6, '#5b3a5e');
  fillRR(c, cx - 62, 196, 124, 26, 13, '#ffd94d');
  text(c, label, cx, 210, 17, '#5b3a10');
  for (let i = 0; i < 7; i++) disc(c, cx - 78 + i * 26, 272, 5, ['#ffd94d', '#ff5d8f', '#12b5a5'][i % 3]);
}
function balloons(c, x, y) {
  const cols = ['#ff5d8f', '#ffd94d', '#12b5a5', '#7ac7f0', '#b388eb'];
  const pos = [[-34, -34], [0, -52], [34, -34], [-18, -6], [20, -4]];
  pos.forEach(([dx, dy], i) => {
    line(c, x, y + 66, x + dx, y + dy + 26, 'rgba(255,255,255,0.65)', 2);
    ellipse(c, x + dx, y + dy, 21, 27, cols[i]);
    ellipse(c, x + dx - 7, y + dy - 9, 6, 10, 'rgba(255,255,255,0.55)');
  });
  disc(c, x, y + 68, 6, '#ffd94d');
}
function popcornCart(c, x, groundY, isPopcorn) {
  shadow(c, x, groundY + 8, 62);
  fillRR(c, x - 52, groundY - 74, 104, 66, 10, '#e14b5a');
  fillRR(c, x - 52, groundY - 74, 104, 16, 8, '#ffffff');
  text(c, isPopcorn ? 'POPCORN' : 'CANDY', x, groundY - 30, 16, '#ffffff');
  fillRR(c, x - 40, groundY - 142, 80, 68, 9, 'rgba(210,240,250,0.55)');
  if (isPopcorn) {
    for (let i = 0; i < 22; i++)
      disc(c, x - 32 + ((i * 29) % 66), groundY - 88 - ((i * 17) % 44), 9, i % 3 ? '#fff3c4' : '#ffd94d');
  } else {
    disc(c, x - 18, groundY - 112, 26, '#ff8fab'); disc(c, x + 18, groundY - 118, 24, '#ff5d8f');
    disc(c, x, groundY - 96, 22, '#ffb3c2');
    line(c, x - 18, groundY - 88, x - 18, groundY - 74, '#e8dcc4', 5);
    line(c, x + 18, groundY - 94, x + 18, groundY - 74, '#e8dcc4', 5);
  }
  fillRR(c, x - 46, groundY - 152, 92, 13, 6, '#8a2a3a');
  disc(c, x - 34, groundY - 2, 17, '#33304a'); disc(c, x - 34, groundY - 2, 7, '#ffd94d');
  disc(c, x + 38, groundY - 2, 17, '#33304a'); disc(c, x + 38, groundY - 2, 7, '#ffd94d');
  line(c, x + 52, groundY - 56, x + 76, groundY - 76, '#8a6a4a', 6);
}
function lanternPost(c, x, groundY, color) {
  line(c, x, groundY, x, groundY - 118, '#3c3357', 7);
  line(c, x - 26, groundY - 118, x + 26, groundY - 118, '#3c3357', 6);
  lantern(c, x - 26, groundY - 92, color, 0.8);
  lantern(c, x + 26, groundY - 92, '#ffd94d', 0.8);
}
