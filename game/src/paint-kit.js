// paint-kit.js — shared flat-illustration brushes for every Twin Postcards scene.
// All scenes are drawn with these primitives on a 560x460 panel, so the two
// pictures share one hand-painted style and only the planted changes differ.

export const PANEL_W = 560;
export const PANEL_H = 460;
export const INK = 'rgba(38,32,54,0.55)';

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
export function fillRR(c, x, y, w, h, r, color) {
  rr(c, x, y, w, h, r);
  c.fillStyle = color;
  c.fill();
}
export function disc(c, x, y, r, color) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = color;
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
  c.fillStyle = color;
  c.fill();
}
export function tri(c, x1, y1, x2, y2, x3, y3, color) {
  c.beginPath();
  c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  c.fillStyle = color;
  c.fill();
}
export function poly(c, pts, color) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  c.fillStyle = color;
  c.fill();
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
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL_W, h);
}
export function shadow(c, x, y, rx) {
  ellipse(c, x, y, rx, rx * 0.22, 'rgba(30,25,60,0.18)');
}
export function sun(c, x, y, r, color = '#ffd94d') {
  disc(c, x, y, r * 1.45, 'rgba(255,214,90,0.30)');
  disc(c, x, y, r, color);
  disc(c, x - r * 0.3, y - r * 0.3, r * 0.35, 'rgba(255,255,255,0.55)');
}
export function cloud(c, x, y, s = 1, color = '#ffffff') {
  c.fillStyle = color;
  for (const [dx, dy, r] of [[-34, 6, 20], [-12, -6, 26], [14, -4, 23], [34, 7, 17]]) {
    c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); c.fill();
  }
  fillRR(c, x - 48 * s, y + 2 * s, 96 * s, 18 * s, 9 * s, color);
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
  fillRR(c, x, y, w, h, 4, wall);
  poly(c, [[x - 8, y + 4], [x + w / 2, y - h * 0.42], [x + w + 8, y + 4]], roof);
  fillRR(c, x + w / 2 - 11, y + h - 44, 22, 44, 8, '#6b4a35');
  disc(c, x + w / 2 + 6, y + h - 22, 3, '#ffd94d');
}
export function tree(c, x, y, s = 1, leaf = '#3f9e57', trunk = '#7a5238') {
  fillRR(c, x - 7 * s, y - 58 * s, 14 * s, 62 * s, 6 * s, trunk);
  for (const [dx, dy, r] of [[-30, -78, 30], [0, -104, 38], [30, -78, 30], [0, -66, 34]]) {
    disc(c, x + dx * s, y + dy * s, r * s, leaf);
  }
  disc(c, x - 14 * s, y - 96 * s, 16 * s, 'rgba(255,255,255,0.18)');
}
export function pine(c, x, y, s = 1, color = '#2e6e5e') {
  fillRR(c, x - 5 * s, y - 22 * s, 10 * s, 24 * s, 3 * s, '#6b4a35');
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 10) * s, top = y - (96 - i * 26) * s;
    tri(c, x - w / 2, top + 44 * s, x + w / 2, top + 44 * s, x, top, color);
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
  line(c, x - 4 * s, y - 34 * s, x - 9 * s, y, pants, 9 * s);
  line(c, x + 4 * s, y - 34 * s, x + 10 * s, y, pants, 9 * s);
  fillRR(c, x - 13 * s, y - 66 * s, 26 * s, 36 * s, 10 * s, shirt);
  line(c, x - 12 * s, y - 60 * s, x - 24 * s, y - 38 * s, skin, 8 * s);
  line(c, x + 12 * s, y - 60 * s, x + 24 * s, y - 42 * s, skin, 8 * s);
  disc(c, x, y - 78 * s, 13 * s, skin);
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
  ellipse(c, x, y - 14 * s, 20 * s, 15 * s, fur);           // body
  disc(c, x + 16 * s, y - 30 * s, 13 * s, fur);              // head
  tri(c, x + 6 * s, y - 40 * s, x + 10 * s, y - 52 * s, x + 15 * s, y - 41 * s, fur);
  tri(c, x + 18 * s, y - 42 * s, x + 24 * s, y - 52 * s, x + 27 * s, y - 39 * s, fur);
  c.beginPath(); c.arc(x - 22 * s, y - 22 * s, 13 * s, Math.PI * 0.4, Math.PI * 1.5);
  c.strokeStyle = fur; c.lineWidth = 6 * s; c.lineCap = 'round'; c.stroke(); // tail
  disc(c, x + 12 * s, y - 31 * s, 1.8 * s, '#33304a');
  disc(c, x + 20 * s, y - 31 * s, 1.8 * s, '#33304a');
  if (bow) {
    tri(c, x + 16 * s, y - 44 * s, x + 5 * s, y - 50 * s, x + 6 * s, y - 38 * s, bow);
    tri(c, x + 16 * s, y - 44 * s, x + 27 * s, y - 50 * s, x + 26 * s, y - 38 * s, bow);
    disc(c, x + 16 * s, y - 44 * s, 3.4 * s, bow);
  }
}
export function dog(c, x, y, s, fur = '#c98d5a') {
  ellipse(c, x, y - 20 * s, 26 * s, 16 * s, fur);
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
  c.fillStyle = color;
  c.fillText(str, x, y);
}
