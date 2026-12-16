// scene-library.js — "The Cosy Library": shelves, a fireplace and a reading cat.
import { cat, disc, ellipse, tri, poly, line, fillRR, shadow, heart, star, text, clockFace } from './paint-kit.js';

const BOOK_COLS = ['#e14b5a', '#ffb703', '#12a594', '#3a6ea5', '#b388eb', '#ff8fab', '#7ac74f'];

export const library = {
  id: 'library', name: 'The Cosy Library', short: 'Library', place: 'the library', time: 160,
  diffs: [
    { x: 92, y: 86, r: 38, hx: 54, hy: 70, hdy: -4, label: 'the window curtains turned teal' },
    { x: 190, y: 96, r: 36, hx: 40, hy: 42, label: 'the painting swapped sun for moon' },
    { x: 292, y: 84, r: 36, label: 'the library clock tells a new time' },
    { x: 520, y: 96, r: 40, hx: 42, hy: 72, hdy: 10, label: 'the hanging plant vanished' },
    { x: 108, y: 208, r: 40, hx: 66, hy: 52, label: 'a giant red book left the shelf' },
    { x: 452, y: 218, r: 40, hx: 52, hy: 64, label: 'the globe turned pink' },
    { x: 140, y: 384, r: 40, hx: 66, hy: 56, label: 'the reading cat turned grey' },
    { x: 262, y: 410, r: 36, hx: 52, hy: 48, hdy: -14, label: 'a teapot appeared on the table' },
    { x: 388, y: 372, r: 44, hx: 62, hy: 66, label: 'the fireplace went out' },
    { x: 500, y: 336, r: 36, hx: 42, hy: 72, hdy: -24, label: 'the floor lamp shade turned pink' },
  ],
  draw(c, v, t) {
    // warm panelled wall + wooden floor
    c.fillStyle = '#7a4a3a'; c.fillRect(0, 0, 560, 368);
    for (let i = 0; i < 8; i++) fillRR(c, i * 72 + 8, 14, 56, 340, 8, 'rgba(255,210,160,0.10)');
    c.fillStyle = '#9a6a42'; c.fillRect(0, 368, 560, 92);
    for (let i = 0; i < 9; i++) line(c, i * 66, 368, i * 66 - 30, 460, 'rgba(90,55,25,0.5)', 4);
    line(c, 0, 368, 560, 368, 'rgba(60,35,20,0.7)', 6);
    // rug with border pattern
    ellipse(c, 280, 424, 238, 40, '#a9324a');
    ellipse(c, 280, 424, 212, 32, '#c94a62');
    ellipse(c, 280, 424, 150, 21, '#e8a87c');
    for (let i = 0; i < 12; i++) disc(c, 84 + i * 36, 424 + Math.sin(i * 1.7) * 18, 5, '#ffd94d');
    // arched window, top left, with curtains
    fillRR(c, 48, 26, 88, 128, 40, '#f3e5cf');
    fillRR(c, 56, 34, 72, 112, 34, '#2c2a5e');
    for (let i = 0; i < 14; i++) disc(c, 64 + ((i * 37) % 56), 44 + ((i * 29) % 92), 2, 'rgba(255,255,255,0.9)');
    disc(c, 104, 62, 13, '#fdf3d0'); disc(c, 111, 57, 11, '#2c2a5e');
    line(c, 92, 34, 92, 146, '#f3e5cf', 6);
    const curtain = v === 0 ? '#e14b5a' : '#12a594';
    poly(c, [[48, 26], [76, 26], [64, 154], [48, 154]], curtain);
    poly(c, [[136, 26], [108, 26], [120, 154], [136, 154]], curtain);
    fillRR(c, 42, 18, 100, 12, 6, '#8a5a1d');
    disc(c, 42, 24, 8, '#ffd94d'); disc(c, 142, 24, 8, '#ffd94d');
    fillRR(c, 44, 150, 96, 10, 5, '#8a5a1d');
    // painting: sun vs moon
    fillRR(c, 152, 56, 76, 80, 6, '#8a5a1d');
    fillRR(c, 159, 63, 62, 66, 4, v === 0 ? '#bfe6f7' : '#2c2a5e');
    if (v === 0) {
      disc(c, 190, 92, 17, '#ffd94d');
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        line(c, 190 + Math.cos(a) * 21, 92 + Math.sin(a) * 21, 190 + Math.cos(a) * 28, 92 + Math.sin(a) * 28, '#ffb703', 4);
      }
      poly(c, [[159, 129], [184, 106], [204, 129]], '#57b96a');
      poly(c, [[190, 129], [208, 112], [221, 129]], '#3f9e57');
    } else {
      disc(c, 190, 92, 17, '#fdf3d0'); disc(c, 199, 86, 14, '#2c2a5e');
      star(c, 172, 78, 7, '#ffe9a8'); star(c, 210, 112, 6, '#ffd94d'); star(c, 176, 116, 5, '#ffffff');
      poly(c, [[159, 129], [184, 108], [204, 129]], '#3d3a6e');
      poly(c, [[190, 129], [208, 114], [221, 129]], '#2e2766');
    }
    // wall clock
    if (v === 0) clockFace(c, 292, 84, 29, (4 / 12) * Math.PI * 2, 0);
    else clockFace(c, 292, 84, 29, (9.5 / 12) * Math.PI * 2, (30 / 60) * Math.PI * 2);
    // hanging plant, top right
    if (v === 0) hangingPlant(c, 520, 84);
    else line(c, 520, 0, 520, 52, '#8a6a4a', 4);
    // bookcase left (giant red book is the planted change)
    bookcase(c, 24, 176, 168, 190, v);
    // bookcase centre-back
    bookcase(c, 212, 140, 150, 226, -1);
    text(c, 'READ', 287, 128, 17, '#ffe9a8');
    // ladder leaning on the centre shelves
    ladder(c, 386, 366);
    // globe on a stand, right
    shadow(c, 452, 292, 44);
    line(c, 452, 288, 452, 252, '#8a5a1d', 8);
    poly(c, [[424, 292], [480, 292], [466, 272], [438, 272]], '#6b4a35');
    disc(c, 452, 214, 42, v === 0 ? '#3a9bc6' : '#ff8fab');
    ellipse(c, 436, 196, 18, 12, v === 0 ? '#57b96a' : '#e14b5a');
    ellipse(c, 468, 228, 15, 11, v === 0 ? '#7ac74f' : '#ffd94d');
    ellipse(c, 458, 188, 10, 8, v === 0 ? '#57b96a' : '#12b5a5');
    c.beginPath(); c.arc(452, 214, 46, -0.9, 1.9);
    c.strokeStyle = '#c9a86a'; c.lineWidth = 5; c.stroke();
    disc(c, 438, 198, 8, 'rgba(255,255,255,0.45)');
    // armchair + reading cat, bottom left
    armchair(c, 140, 432);
    cat(c, 134, 392, 1.1, v === 0 ? '#f59e42' : '#8d93a5', '#12b5a5');
    fillRR(c, 96, 404, 40, 10, 4, '#e14b5a'); // open book by the cat
    fillRR(c, 98, 398, 36, 8, 3, '#fff8ec');
    // side table + teapot (appears)
    shadow(c, 262, 448, 52);
    ellipse(c, 262, 410, 52, 13, '#8a5a36');
    line(c, 238, 416, 232, 450, '#6b4a35', 7); line(c, 286, 416, 292, 450, '#6b4a35', 7);
    line(c, 262, 418, 262, 450, '#6b4a35', 7);
    fillRR(c, 224, 392, 34, 9, 4, '#3a6ea5'); fillRR(c, 228, 383, 28, 9, 4, '#e14b5a'); // book stack
    disc(c, 292, 402, 10, '#ffffff'); disc(c, 292, 400, 7, '#a9743f'); // cocoa mug
    if (v === 1) teapot(c, 262, 408);
    else { disc(c, 262, 402, 11, '#ffffff'); heart(c, 262, 402, 0.55, '#ff5d8f'); }
    // fireplace, right of centre
    fireplace(c, 388, 448, v === 0, t);
    // floor lamp, far right
    line(c, 500, 448, 500, 332, '#3c4457', 7);
    ellipse(c, 500, 450, 26, 8, '#3c4457');
    disc(c, 500, 316, 40, 'rgba(255,224,140,0.35)');
    poly(c, [[468, 332], [532, 332], [516, 288], [484, 288]], v === 0 ? '#ffd94d' : '#ff5d8f');
    disc(c, 500, 330, 10, '#ffe9a8');
    // book stacks + candles + owl statue foreground
    bookStack(c, 52, 452); bookStack(c, 332, 456, 0.85);
    owl(c, 196, 366);
    for (const [cx, cy] of [[372, 300], [404, 300]]) {
      fillRR(c, cx - 5, cy - 26, 10, 26, 3, '#fff8ec');
      ellipse(c, cx, cy - 34, 5, 9, '#ffb703');
    }
    // garland of paper stars under the ceiling
    for (let i = 0; i < 11; i++) {
      const gx = 30 + i * 50, gy = 12 + Math.sin(i * 1.1) * 5;
      star(c, gx, gy, 9, ['#ffd94d', '#ff8fab', '#12b5a5'][i % 3]);
    }
  },
};

function bookRow(c, x, y, w, seed, skipGiant) {
  let bx = x + 6, i = seed;
  while (bx < x + w - 20) {
    const bw = 13 + ((i * 7) % 9), bh = 40 + ((i * 11) % 14);
    if (skipGiant && bx > x + w / 2 - 30 && bx < x + w / 2 + 10) { bx += bw + 3; i++; continue; }
    fillRR(c, bx, y - bh, bw, bh, 3, BOOK_COLS[i % BOOK_COLS.length]);
    fillRR(c, bx + 2, y - bh + 6, bw - 4, 5, 2, 'rgba(255,255,255,0.65)');
    bx += bw + 3; i++;
  }
}
function bookcase(c, x, y, w, h, variant) {
  shadow(c, x + w / 2, y + h + 6, w / 2);
  fillRR(c, x, y, w, h, 7, '#6b4a35');
  fillRR(c, x + 8, y + 8, w - 16, h - 16, 5, '#54382a');
  const rows = 3, rh = (h - 24) / rows;
  for (let r = 0; r < rows; r++) {
    const shelfY = y + 14 + (r + 1) * rh;
    const isGiantRow = variant !== -1 && r === 0;
    bookRow(c, x + 10, shelfY - 6, w - 20, r * 7 + x, isGiantRow && variant === 1);
    if (isGiantRow && variant === 0) { // the giant red book, centre of the top shelf
      fillRR(c, x + w / 2 - 24, shelfY - 62, 48, 56, 5, '#d81f3a');
      fillRR(c, x + w / 2 - 24, shelfY - 62, 10, 56, 4, '#a11228');
      star(c, x + w / 2 + 4, shelfY - 34, 13, '#ffd94d');
      fillRR(c, x + w / 2 - 8, shelfY - 18, 30, 6, 3, 'rgba(255,255,255,0.8)');
    }
    if (isGiantRow && variant === 1) // empty gap with a leaning neighbour
      poly(c, [[x + w / 2 - 6, shelfY - 6], [x + w / 2 + 12, shelfY - 6], [x + w / 2 + 30, shelfY - 52], [x + w / 2 + 14, shelfY - 56]], '#12a594');
    fillRR(c, x + 8, shelfY - 6, w - 16, 8, 3, '#8a5a36');
  }
  // little treasures on the shelves
  disc(c, x + w - 26, y + 34, 11, '#ffd94d');
  heart(c, x + 28, y + h - 40, 0.8, '#ff5d8f');
}
function ladder(c, x, groundY) {
  line(c, x, groundY, x - 34, 150, '#a9743f', 9);
  line(c, x + 44, groundY, x + 10, 150, '#a9743f', 9);
  for (let i = 0; i < 6; i++) {
    const tt = i / 5, ly = groundY - 26 - tt * (groundY - 196);
    line(c, x - tt * 34 + 2, ly, x + 44 - tt * 34 - 2, ly, '#c08d58', 7);
  }
}
function hangingPlant(c, x, topY) {
  line(c, x, 0, x, topY, '#8a6a4a', 4);
  poly(c, [[x - 24, topY], [x + 24, topY], [x + 16, topY + 34], [x - 16, topY + 34]], '#c65b4e');
  fillRR(c, x - 26, topY - 8, 52, 12, 5, '#a84a3e');
  for (const [dx, dy, r] of [[-20, -18, 15], [0, -28, 18], [20, -18, 15], [-8, -8, 13], [12, -6, 12]])
    disc(c, x + dx, topY + dy, r, '#3f9e57');
  for (const dx of [-22, 0, 22]) { // trailing vines
    c.beginPath(); c.moveTo(x + dx, topY + 30);
    c.quadraticCurveTo(x + dx + 8, topY + 58, x + dx - 4, topY + 82);
    c.strokeStyle = '#3f8e4f'; c.lineWidth = 4; c.stroke();
    disc(c, x + dx + 4, topY + 52, 6, '#57b96a'); disc(c, x + dx - 4, topY + 80, 6, '#57b96a');
  }
  disc(c, x - 14, topY - 24, 5, '#ff8fab'); disc(c, x + 16, topY - 14, 5, '#ffd94d');
}
function armchair(c, x, groundY) {
  shadow(c, x, groundY + 8, 78);
  fillRR(c, x - 72, groundY - 108, 144, 96, 26, '#12a594');
  fillRR(c, x - 56, groundY - 92, 112, 66, 20, '#17c2b2');
  fillRR(c, x - 84, groundY - 66, 34, 62, 16, '#0a8a7d');
  fillRR(c, x + 50, groundY - 66, 34, 62, 16, '#0a8a7d');
  fillRR(c, x - 52, groundY - 44, 104, 34, 14, '#ffd94d'); // cushion
  for (const dx of [-58, 58]) line(c, x + dx, groundY - 6, x + dx, groundY + 8, '#6b4a35', 9);
  disc(c, x - 34, groundY - 74, 6, 'rgba(255,255,255,0.5)');
  disc(c, x + 30, groundY - 60, 6, 'rgba(255,255,255,0.5)');
}
function teapot(c, x, y) {
  ellipse(c, x, y - 18, 30, 22, '#e14b5a');
  tri(c, x - 26, y - 26, x - 48, y - 40, x - 24, y - 12, '#c93a4a'); // spout
  c.beginPath(); c.arc(x + 34, y - 20, 14, -1.2, 1.2);
  c.strokeStyle = '#c93a4a'; c.lineWidth = 7; c.stroke(); // handle
  ellipse(c, x, y - 40, 14, 6, '#c93a4a');
  disc(c, x, y - 47, 6, '#ffd94d');
  disc(c, x - 10, y - 22, 5, 'rgba(255,255,255,0.6)'); disc(c, x + 12, y - 14, 4, 'rgba(255,255,255,0.6)');
  c.beginPath(); c.moveTo(x - 44, y - 46); c.quadraticCurveTo(x - 36, y - 58, x - 44, y - 68);
  c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 3.5; c.stroke();
}
function fireplace(c, x, groundY, lit, t) {
  shadow(c, x, groundY + 6, 76);
  fillRR(c, x - 66, groundY - 148, 132, 148, 8, '#9a5a4a');
  for (let r = 0; r < 6; r++) for (let i = 0; i < 4; i++)
    fillRR(c, x - 62 + i * 33 + (r % 2) * 14, groundY - 142 + r * 23, 27, 17, 3, 'rgba(255,220,200,0.22)');
  fillRR(c, x - 78, groundY - 162, 156, 18, 7, '#8a5a36'); // mantel
  fillRR(c, x - 40, groundY - 96, 80, 96, 34, '#33241e'); // firebox
  line(c, x - 26, groundY - 14, x + 24, groundY - 26, '#6b4a35', 13);
  line(c, x + 26, groundY - 12, x - 20, groundY - 28, '#54382a', 12);
  if (lit) {
    const fl = Math.sin(t * 7) * 4;
    poly(c, [[x - 26, groundY - 18], [x, groundY - 88 + fl], [x + 26, groundY - 18]], '#ff7b1c');
    poly(c, [[x - 16, groundY - 18], [x + 2, groundY - 66 - fl], [x + 17, groundY - 18]], '#ffb703');
    poly(c, [[x - 8, groundY - 18], [x, groundY - 46 + fl], [x + 9, groundY - 18]], '#ffe9a8');
    disc(c, x, groundY - 52, 44, 'rgba(255,170,60,0.22)');
    for (const [dx, dy] of [[-18, -96], [10, -108], [24, -84]]) disc(c, x + dx, groundY + dy, 3.4, '#ffd94d');
  } else {
    ellipse(c, x, groundY - 20, 30, 11, '#8d93a5');
    ellipse(c, x - 12, groundY - 28, 16, 8, '#aab3c5');
    c.beginPath(); c.moveTo(x + 6, groundY - 34); c.quadraticCurveTo(x + 16, groundY - 58, x + 4, groundY - 80);
    c.strokeStyle = 'rgba(200,210,225,0.8)'; c.lineWidth = 4; c.stroke();
  }
  // mantel treasures: clock + framed heart + stockings
  disc(c, x, groundY - 182, 17, '#fff8ec'); disc(c, x, groundY - 182, 17, 'rgba(0,0,0,0)');
  c.beginPath(); c.arc(x, groundY - 182, 17, 0, Math.PI * 2);
  c.strokeStyle = '#8a5a1d'; c.lineWidth = 4; c.stroke();
  line(c, x, groundY - 182, x, groundY - 194, '#33304a', 3.5);
  line(c, x, groundY - 182, x + 9, groundY - 178, '#e14b5a', 3);
  heart(c, x - 48, groundY - 182, 0.9, '#ff5d8f');
  star(c, x + 48, groundY - 182, 12, '#ffd94d');
}
function bookStack(c, x, groundY, s = 1) {
  const cols = ['#3a6ea5', '#e14b5a', '#12a594', '#ffb703'];
  cols.forEach((col, i) => {
    fillRR(c, x - (34 - i * 4) * s, groundY - (i + 1) * 13 * s, (68 - i * 8) * s, 12 * s, 4, col);
    fillRR(c, x - (30 - i * 4) * s, groundY - (i + 1) * 13 * s + 3, (20) * s, 5 * s, 2, 'rgba(255,255,255,0.7)');
  });
}
function owl(c, x, y) {
  ellipse(c, x, y - 22, 19, 24, '#8a6a9e');
  ellipse(c, x, y - 14, 12, 15, '#e8dcc4');
  disc(c, x - 8, y - 36, 8, '#ffffff'); disc(c, x + 8, y - 36, 8, '#ffffff');
  disc(c, x - 8, y - 36, 3.6, '#22304a'); disc(c, x + 8, y - 36, 3.6, '#22304a');
  tri(c, x - 4, y - 28, x + 4, y - 28, x, y - 21, '#ffb703');
  tri(c, x - 16, y - 42, x - 10, y - 54, x - 4, y - 44, '#8a6a9e');
  tri(c, x + 16, y - 42, x + 10, y - 54, x + 4, y - 44, '#8a6a9e');
  ellipse(c, x - 19, y - 20, 7, 15, '#6b4a8a'); ellipse(c, x + 19, y - 20, 7, 15, '#6b4a8a');
}
