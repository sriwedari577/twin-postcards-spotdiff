// paint-kit.js — shared hand-painted brushes for every Twin Postcards scene.
// All scenes are drawn with these primitives on a 560x460 panel, so the two
// pictures share one style and only the planted changes differ. Every brush
// shades its shape (lit top-left, deeper bottom-right, soft ink edge) and a
// deterministic paper grain finishes each panel, so the postcards read as
// gouache on paper rather than flat vector shapes. Shading is identical in
// both variants of a scene: it can never fake or hide a difference.

export const PANEL_W = 560;
export const PANEL_H = 460;
export const INK = 'rgba(38,32,54,0.55)';

// Lighten (amt>0) or deepen (amt<0) a #rrggbb colour; rgba() passes through.
export function shade(color, amt) {
  const m = /^#([0-9a-f]{6})$/i.exec(color || '');
  if (!m) return color;
  const n = parseInt(m[1], 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(amt >= 0 ? v + (255 - v) * amt : v * (1 + amt))));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
// Deterministic 0..1 hash for texture speckles (same in both panels, always).
function hash(i) { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
export function fillRR(c, x, y, w, h, r, color) {
  rr(c, x, y, w, h, r);
  if (h >= 10 && /^#/.test(color)) {
    const g = c.createLinearGradient(x, y, x + w * 0.35, y + h);
    g.addColorStop(0, shade(color, 0.14));
    g.addColorStop(0.55, color);
    g.addColorStop(1, shade(color, -0.16));
    c.fillStyle = g;
  } else c.fillStyle = color;
  c.fill();
  if (h >= 16 && w >= 18) { // top gloss + foot shade, clipped to the shape
    c.save(); rr(c, x, y, w, h, r); c.clip();
    c.fillStyle = 'rgba(255,255,255,0.13)'; c.fillRect(x, y, w, h * 0.34);
    c.fillStyle = 'rgba(24,18,48,0.10)'; c.fillRect(x, y + h * 0.78, w, h * 0.22);
    c.restore();
  }
}
export function disc(c, x, y, r, color) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  if (r >= 7 && /^#/.test(color)) {
    const g = c.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.15, x, y, r * 1.05);
    g.addColorStop(0, shade(color, 0.22));
    g.addColorStop(0.6, color);
    g.addColorStop(1, shade(color, -0.18));
    c.fillStyle = g;
  } else c.fillStyle = color;
  c.fill();
}
export function ring(c, x, y, r, color, width = 3) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
export function ellipse(c, x, y, rx, ry, color) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (rx >= 9 && /^#/.test(color)) {
    const g = c.createRadialGradient(x - rx * 0.35, y - ry * 0.45, rx * 0.12, x, y, rx * 1.05);
    g.addColorStop(0, shade(color, 0.20));
    g.addColorStop(0.62, color);
    g.addColorStop(1, shade(color, -0.17));
    c.fillStyle = g;
  } else c.fillStyle = color;
  c.fill();
}
function shadedPath(c, pts, color) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (/^#/.test(color)) {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const g = c.createLinearGradient(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
    g.addColorStop(0, shade(color, 0.15));
    g.addColorStop(0.55, color);
    g.addColorStop(1, shade(color, -0.17));
    c.fillStyle = g;
  } else c.fillStyle = color;
  c.fill();
  c.strokeStyle = 'rgba(38,32,54,0.20)'; c.lineWidth = 2; c.lineJoin = 'round'; c.stroke();
}
export function tri(c, x1, y1, x2, y2, x3, y3, color) {
  shadedPath(c, [[x1, y1], [x2, y2], [x3, y3]], color);
}
export function poly(c, pts, color) {
  shadedPath(c, pts, color);
}
export function line(c, x1, y1, x2, y2, color, width = 3) {
  c.beginPath();
  c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.stroke();
}
export function skyGrad(c, top, bottom, h = PANEL_H) {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(0.72, bottom);
  g.addColorStop(1, shade(bottom, 0.10));
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL_W, h);
  // broad horizontal brush bands, like loaded gouache strokes
  for (let i = 0; i < 7; i++) {
    c.fillStyle = i % 2 ? 'rgba(255,255,255,0.07)' : 'rgba(30,40,90,0.06)';
    c.fillRect(0, (h / 7) * i + hash(i + 40) * 8, PANEL_W, h / 14);
  }
}
export function shadow(c, x, y, rx) {
  ellipse(c, x, y + 2, rx * 1.12, rx * 0.26, 'rgba(30,25,60,0.13)');
  ellipse(c, x, y, rx, rx * 0.22, 'rgba(30,25,60,0.24)');
}
// Paper grain + vignette over a finished panel (panel coordinates). The
// speckle field is fixed, so both postcards get byte-identical texture.
export function paperGrain(c) {
  for (let i = 0; i < 420; i++) {
    const x = hash(i) * PANEL_W, y = hash(i + 900) * PANEL_H;
    c.fillStyle = i % 3 ? 'rgba(255,252,240,0.09)' : 'rgba(28,22,52,0.085)';
    c.fillRect(x, y, 2.4, 1.5);
  }
  for (let i = 0; i < 26; i++) { // faint dry-brush streaks
    const y = hash(i + 1800) * PANEL_H;
    c.fillStyle = 'rgba(255,255,255,0.06)';
    c.fillRect(hash(i + 2700) * 380, y, 90 + hash(i + 3600) * 120, 3);
  }
  const v = c.createRadialGradient(PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.52, PANEL_W / 2, PANEL_H / 2, PANEL_W * 0.72);
  v.addColorStop(0, 'rgba(20,14,44,0)');
  v.addColorStop(1, 'rgba(20,14,44,0.21)');
  c.fillStyle = v;
  c.fillRect(0, 0, PANEL_W, PANEL_H);
}
export function sun(c, x, y, r, color = '#ffd94d') {
  disc(c, x, y, r * 1.45, 'rgba(255,214,90,0.30)');
  disc(c, x, y, r, color);
  disc(c, x - r * 0.3, y - r * 0.3, r * 0.35, 'rgba(255,255,255,0.55)');
}
export function cloud(c, x, y, s = 1, color = '#ffffff') {
  // shaded underbelly first, then lit puffs on top
  ellipse(c, x, y + 13 * s, 50 * s, 15 * s, 'rgba(120,150,190,0.35)');
  for (const [dx, dy, r] of [[-34, 6, 20], [-12, -6, 26], [14, -4, 23], [34, 7, 17]])
    disc(c, x + dx * s, y + dy * s, r * s, color);
  fillRR(c, x - 48 * s, y + 2 * s, 96 * s, 18 * s, 9 * s, color);
  ellipse(c, x - 14 * s, y - 12 * s, 26 * s, 11 * s, 'rgba(255,255,255,0.65)');
}
export function bird(c, x, y, s = 1, color = '#33506e') {
  c.beginPath();
  c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.strokeStyle = color;
  c.lineWidth = 3 * s;
  c.lineCap = 'round';
  c.stroke();
}
export function pennant(c, x, y, color, dir = 1, len = 34) {
  line(c, x, y - 26, x, y + 16, '#5b4a3a', 4);
  tri(c, x, y - 26, x + dir * len, y - 17, x, y - 8, color);
}
export function windowPane(c, x, y, w, h, lit = '#ffe9a8', frame = '#ffffff') {
  fillRR(c, x - 3, y - 3, w + 6, h + 6, 4, frame);
  fillRR(c, x, y, w, h, 2, lit);
  line(c, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(c, x, y + h / 2, x + w, y + h / 2, frame, 3);
  tri(c, x + 3, y + h - 3, x + w * 0.55, y + 3, x + w * 0.8, y + 3, 'rgba(255,255,255,0.35)');
}
export function house(c, x, y, w, h, wall, roof) {
  shadow(c, x + w / 2, y + h + 4, w * 0.58);
  fillRR(c, x, y, w, h, 4, wall);
  c.fillStyle = 'rgba(24,18,48,0.13)'; c.fillRect(x + w * 0.72, y + 4, w * 0.28 - 2, h - 6); // side shade
  c.strokeStyle = 'rgba(90,60,40,0.16)'; c.lineWidth = 2; // faint brick courses
  for (let by = y + 16; by < y + h - 6; by += 15) { c.beginPath(); c.moveTo(x + 5, by); c.lineTo(x + w - 5, by); c.stroke(); }
  poly(c, [[x - 8, y + 4], [x + w / 2, y - h * 0.42], [x + w + 8, y + 4]], roof);
  poly(c, [[x + w / 2, y - h * 0.42], [x + w + 8, y + 4], [x + w / 2, y + 4]], 'rgba(24,18,48,0.16)'); // roof shade
  fillRR(c, x + w / 2 - 11, y + h - 44, 22, 44, 8, '#6b4a35');
  disc(c, x + w / 2 + 6, y + h - 22, 3, '#ffd94d');
}
export function tree(c, x, y, s = 1, leaf = '#3f9e57', trunk = '#7a5238') {
  shadow(c, x, y + 4 * s, 42 * s);
  fillRR(c, x - 7 * s, y - 58 * s, 14 * s, 62 * s, 6 * s, trunk);
  line(c, x, y - 52 * s, x - 22 * s, y - 82 * s, trunk, 7 * s);
  line(c, x, y - 56 * s, x + 24 * s, y - 86 * s, trunk, 7 * s);
  for (const [dx, dy, r] of [[-30, -72, 30], [30, -72, 30], [0, -60, 34]])
    disc(c, x + dx * s, y + dy * s, r * s, shade(leaf, -0.16)); // dark under-canopy
  for (const [dx, dy, r] of [[-30, -82, 29], [0, -106, 38], [30, -82, 29], [0, -70, 33]])
    disc(c, x + dx * s, y + dy * s, r * s, leaf);
  for (let i = 0; i < 22; i++) { // leaf speckles, fixed pattern
    const a = hash(i + x) * Math.PI * 2, d = hash(i + 60 + y) * 46 * s;
    disc(c, x + Math.cos(a) * d, y - 84 * s + Math.sin(a) * d * 0.72, 3.2 * s,
      i % 3 ? 'rgba(255,255,220,0.20)' : 'rgba(10,60,30,0.22)');
  }
  disc(c, x - 16 * s, y - 108 * s, 17 * s, 'rgba(255,255,255,0.20)');
}
export function pine(c, x, y, s = 1, color = '#2e6e5e') {
  fillRR(c, x - 5 * s, y - 22 * s, 10 * s, 24 * s, 3 * s, '#6b4a35');
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 10) * s, top = y - (96 - i * 26) * s;
    tri(c, x - w / 2, top + 44 * s, x + w / 2, top + 44 * s, x, top, i % 2 ? shade(color, 0.08) : color);
    tri(c, x, top, x + w / 2, top + 44 * s, x, top + 44 * s, 'rgba(10,40,34,0.20)');
  }
}
export function lampPost(c, x, y, lit = true, s = 1) {
  line(c, x, y, x, y - 92 * s, '#3c4457', 6 * s);
  if (lit) disc(c, x, y - 104 * s, 26 * s, 'rgba(255,220,120,0.45)');
  disc(c, x, y - 104 * s, 12 * s, lit ? '#ffe9a8' : '#9aa5b5');
  ring(c, x, y - 104 * s, 12 * s, '#3c4457', 3 * s);
  tri(c, x - 15 * s, y - 112 * s, x + 15 * s, y - 112 * s, x, y - 128 * s, '#3c4457');
}
export function person(c, x, y, s, skin, shirt, pants, hat = null) {
  // y = feet. Simple cheerful figure, ~86*s tall.
  shadow(c, x, y + 3 * s, 24 * s);
  line(c, x - 4 * s, y - 34 * s, x - 9 * s, y, shade(pants, -0.12), 9 * s);
  line(c, x + 4 * s, y - 34 * s, x + 10 * s, y, pants, 9 * s);
  ellipse(c, x - 10 * s, y + 1 * s, 8 * s, 3.6 * s, '#3c3348'); // shoes
  ellipse(c, x + 11 * s, y + 1 * s, 8 * s, 3.6 * s, '#3c3348');
  fillRR(c, x - 13 * s, y - 66 * s, 26 * s, 36 * s, 10 * s, shirt);
  c.fillStyle = 'rgba(24,18,48,0.14)'; c.fillRect(x + 4 * s, y - 64 * s, 8 * s, 32 * s);
  line(c, x - 12 * s, y - 60 * s, x - 24 * s, y - 38 * s, skin, 8 * s);
  line(c, x + 12 * s, y - 60 * s, x + 24 * s, y - 42 * s, skin, 8 * s);
  disc(c, x, y - 78 * s, 13 * s, skin);
  disc(c, x - 8 * s, y - 73 * s, 3.4 * s, 'rgba(255,120,130,0.45)'); // cheeks
  disc(c, x + 8 * s, y - 73 * s, 3.4 * s, 'rgba(255,120,130,0.45)');
  disc(c, x - 4.5 * s, y - 79 * s, 1.8 * s, '#33304a');
  disc(c, x + 4.5 * s, y - 79 * s, 1.8 * s, '#33304a');
  c.beginPath(); c.arc(x, y - 74 * s, 5.5 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = '#33304a'; c.lineWidth = 2 * s; c.stroke();
  if (hat) {
    ellipse(c, x, y - 88 * s, 17 * s, 5 * s, hat);
    fillRR(c, x - 11 * s, y - 102 * s, 22 * s, 15 * s, 6 * s, hat);
  } else {
    c.beginPath(); c.arc(x, y - 82 * s, 13 * s, Math.PI, Math.PI * 2);
    c.fillStyle = '#4a3428'; c.fill();
  }
}
export function cat(c, x, y, s, fur, bow = null) {
  shadow(c, x + 4 * s, y + 2 * s, 30 * s);
  ellipse(c, x, y - 14 * s, 20 * s, 15 * s, fur);           // body
  ellipse(c, x + 3 * s, y - 8 * s, 13 * s, 8 * s, 'rgba(255,255,255,0.28)'); // belly light
  disc(c, x + 16 * s, y - 30 * s, 13 * s, fur);              // head
  tri(c, x + 6 * s, y - 40 * s, x + 10 * s, y - 52 * s, x + 15 * s, y - 41 * s, fur);
  tri(c, x + 18 * s, y - 42 * s, x + 24 * s, y - 52 * s, x + 27 * s, y - 39 * s, fur);
  c.beginPath(); c.arc(x - 22 * s, y - 22 * s, 13 * s, Math.PI * 0.4, Math.PI * 1.5);
  c.strokeStyle = fur; c.lineWidth = 6 * s; c.lineCap = 'round'; c.stroke(); // tail
  disc(c, x + 12 * s, y - 31 * s, 1.8 * s, '#33304a');
  disc(c, x + 20 * s, y - 31 * s, 1.8 * s, '#33304a');
  disc(c, x + 16 * s, y - 27 * s, 1.7 * s, '#ff8fab'); // nose
  line(c, x + 22 * s, y - 27 * s, x + 31 * s, y - 29 * s, 'rgba(60,55,80,0.55)', 1.4 * s); // whiskers
  line(c, x + 22 * s, y - 25 * s, x + 31 * s, y - 23 * s, 'rgba(60,55,80,0.55)', 1.4 * s);
  line(c, x + 10 * s, y - 27 * s, x + 2 * s, y - 29 * s, 'rgba(60,55,80,0.55)', 1.4 * s);
  if (bow) {
    tri(c, x + 16 * s, y - 44 * s, x + 5 * s, y - 50 * s, x + 6 * s, y - 38 * s, bow);
    tri(c, x + 16 * s, y - 44 * s, x + 27 * s, y - 50 * s, x + 26 * s, y - 38 * s, bow);
    disc(c, x + 16 * s, y - 44 * s, 3.4 * s, bow);
  }
}
export function dog(c, x, y, s, fur = '#c98d5a') {
  shadow(c, x + 2 * s, y + 2 * s, 36 * s);
  ellipse(c, x, y - 20 * s, 26 * s, 16 * s, fur);
  ellipse(c, x - 8 * s, y - 26 * s, 11 * s, 8 * s, shade(fur, -0.22)); // saddle patch
  ellipse(c, x + 6 * s, y - 12 * s, 14 * s, 7 * s, 'rgba(255,255,255,0.30)');
  disc(c, x + 26 * s, y - 34 * s, 14 * s, fur);
  ellipse(c, x + 20 * s, y - 40 * s, 6 * s, 12 * s, '#a06a3e'); // ear
  disc(c, x + 30 * s, y - 36 * s, 2 * s, '#33304a');
  disc(c, x + 39 * s, y - 30 * s, 3.4 * s, '#33304a');          // nose
  for (const dx of [-16, -6, 12, 20]) line(c, x + dx * s, y - 12 * s, x + dx * s, y, fur, 7 * s);
  c.beginPath(); c.arc(x - 30 * s, y - 34 * s, 12 * s, Math.PI * 0.9, Math.PI * 1.9);
  c.strokeStyle = fur; c.lineWidth = 6 * s; c.lineCap = 'round'; c.stroke();
  fillRR(c, x + 14 * s, y - 28 * s, 16 * s, 6 * s, 3 * s, '#e14b5a'); // collar
}
export function crate(c, x, y, w, h, color = '#b07a45') {
  fillRR(c, x, y, w, h, 4, color);
  line(c, x + 3, y + 3, x + w - 3, y + h - 3, 'rgba(90,55,25,0.55)', 4);
  line(c, x + w - 3, y + 3, x + 3, y + h - 3, 'rgba(90,55,25,0.55)', 4);
  rr(c, x, y, w, h, 4); c.strokeStyle = 'rgba(90,55,25,0.7)'; c.lineWidth = 3; c.stroke();
}
export function barrel(c, x, y, s = 1, color = '#9a6a42') {
  fillRR(c, x - 20 * s, y - 52 * s, 40 * s, 52 * s, 10 * s, color);
  ellipse(c, x, y - 52 * s, 20 * s, 7 * s, '#c08d58');
  line(c, x - 20 * s, y - 38 * s, x + 20 * s, y - 38 * s, '#5f4630', 5 * s);
  line(c, x - 20 * s, y - 14 * s, x + 20 * s, y - 14 * s, '#5f4630', 5 * s);
}
export function flower(c, x, y, s, petal, center = '#ffd94d') {
  line(c, x, y, x, y - 22 * s, '#3f8e4f', 3.5 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    disc(c, x + Math.cos(a) * 8 * s, y - 28 * s + Math.sin(a) * 8 * s, 6.5 * s, petal);
  }
  disc(c, x, y - 28 * s, 5 * s, center);
  disc(c, x - 1.6 * s, y - 29.6 * s, 1.3 * s, 'rgba(120,70,10,0.7)');
  disc(c, x + 1.8 * s, y - 26.8 * s, 1.3 * s, 'rgba(120,70,10,0.7)');
}
export function bunting(c, x1, y1, x2, y2, colors, sag = 26, flagColorAt = null) {
  const n = 9;
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  c.strokeStyle = 'rgba(60,50,80,0.6)'; c.lineWidth = 2.5; c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    const col = flagColorAt && flagColorAt(i) ? flagColorAt(i) : colors[i % colors.length];
    tri(c, bx - 11, by, bx + 11, by, bx, by + 24, col);
  }
}
export function clockFace(c, x, y, r, hourAngle, minAngle) {
  disc(c, x, y, r + 5, '#3c4457');
  disc(c, x, y, r, '#fff8e8');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(c, x + Math.sin(a) * (r - 6), y - Math.cos(a) * (r - 6), 2.2, '#3c4457');
  }
  line(c, x, y, x + Math.sin(hourAngle) * r * 0.55, y - Math.cos(hourAngle) * r * 0.55, '#33304a', 5);
  line(c, x, y, x + Math.sin(minAngle) * r * 0.8, y - Math.cos(minAngle) * r * 0.8, '#e14b5a', 4);
  disc(c, x, y, 4, '#33304a');
}
export function awning(c, x, y, w, stripeA, stripeB) {
  const n = 6, sw = w / n;
  for (let i = 0; i < n; i++) {
    c.fillStyle = i % 2 ? stripeB : stripeA;
    c.beginPath();
    c.moveTo(x + i * sw, y);
    c.lineTo(x + (i + 1) * sw, y);
    c.lineTo(x + (i + 1) * sw - 4, y + 30);
    c.arc(x + i * sw + sw / 2 - 2, y + 30, sw / 2 - 2, 0, Math.PI, false);
    c.lineTo(x + i * sw + 4, y + 30);
    c.closePath(); c.fill();
  }
  fillRR(c, x - 4, y - 8, w + 8, 10, 4, '#6b4a35');
}
export function fish(c, x, y, s, color, dir = 1) {
  ellipse(c, x, y, 26 * s, 14 * s, color);
  ellipse(c, x + dir * 2 * s, y + 6 * s, 19 * s, 7 * s, 'rgba(255,255,255,0.35)'); // belly
  for (let i = 0; i < 3; i++) { // scale arcs
    c.beginPath(); c.arc(x + dir * (-8 + i * 9) * s, y - 2 * s, 6 * s, -1.2, 1.2);
    c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 2 * s; c.stroke();
  }
  tri(c, x - dir * 22 * s, y, x - dir * 40 * s, y - 14 * s, x - dir * 40 * s, y + 14 * s, color);
  disc(c, x + dir * 14 * s, y - 3 * s, 3 * s, '#22304a');
  c.beginPath(); c.arc(x + dir * 6 * s, y, 10 * s, -1.1, 1.1);
  c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3 * s; c.stroke();
}
export function star(c, x, y, r, color) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath();
  c.fillStyle = color;
  c.fill();
}
export function heart(c, x, y, s, color) {
  c.beginPath();
  c.moveTo(x, y + 12 * s);
  c.bezierCurveTo(x - 20 * s, y - 4 * s, x - 12 * s, y - 18 * s, x, y - 7 * s);
  c.bezierCurveTo(x + 12 * s, y - 18 * s, x + 20 * s, y - 4 * s, x, y + 12 * s);
  c.fillStyle = color;
  c.fill();
}
export function text(c, str, x, y, size, color, align = 'center', weight = 800) {
  c.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  if (size >= 19) { c.fillStyle = 'rgba(16,12,38,0.28)'; c.fillText(str, x, y + 2); }
  c.fillStyle = color;
  c.fillText(str, x, y);
}
