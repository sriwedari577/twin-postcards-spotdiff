// audio.js — tiny WebAudio synth: chimes, thuds and a win fanfare.
// No audio files, nothing loaded; sounds are made from oscillators only.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensureCtx();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playFind(streak = 1) {
  const base = 660 + Math.min(5, streak - 1) * 70;
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.36, 'triangle', 0.12);
}
export function playMiss() {
  tone(160, 0, 0.22, 'square', 0.07);
  tone(120, 0.05, 0.26, 'square', 0.06);
}
export function playHint() {
  tone(1180, 0, 0.18, 'triangle', 0.12);
  tone(1560, 0.1, 0.24, 'triangle', 0.1);
}
export function playClick() { tone(520, 0, 0.08, 'triangle', 0.08); }
export function playWin() {
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.16));
}
export function playLose() {
  [392, 349, 311, 262].forEach((f, i) => tone(f, i * 0.17, 0.4, 'sine', 0.14));
}
