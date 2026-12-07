// WebAudio synthesised sound effects and a soft night ambience. No audio files are loaded.

let ctx = null;
let master = null;
let muted = false;

export function unlockAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  startAmbience();
}

export function toggleMute() {
  muted = !muted;
  if (master) master.gain.value = muted ? 0 : 0.5;
  return muted;
}

export function isMuted() {
  return muted;
}

function tone(freq, start, length, type = 'sine', volume = 0.3, slideTo = null) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + length);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(master);
  osc.start(start);
  osc.stop(start + length + 0.05);
}

function noiseBurst(start, length, volume, lowpass) {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * length), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let seed = 7;
  for (let i = 0; i < data.length; i++) {
    seed = (seed * 16807) % 2147483647;
    data[i] = (seed / 2147483647) * 2 - 1;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = lowpass;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  src.connect(filter).connect(gain).connect(master);
  src.start(start);
}

function bambooKnock(start, long) {
  tone(long ? 196 : 262, start, long ? 0.7 : 0.25, 'triangle', 0.45, long ? 150 : 220);
  noiseBurst(start, 0.06, 0.3, 1800);
}

const SOUNDS = {
  click: (t) => tone(880, t, 0.05, 'square', 0.06),
  blip: (t) => tone(620, t, 0.06, 'triangle', 0.08, 700),
  pickup: (t) => {
    tone(523, t, 0.12, 'triangle', 0.2);
    tone(784, t + 0.08, 0.18, 'triangle', 0.2);
  },
  combine: (t) => {
    [392, 523, 659, 784].forEach((f, i) => tone(f, t + i * 0.07, 0.25, 'sine', 0.2));
  },
  chime: (t) => {
    tone(1046, t, 0.6, 'sine', 0.15);
    tone(1568, t + 0.05, 0.5, 'sine', 0.08);
  },
  fail: (t) => tone(220, t, 0.25, 'sawtooth', 0.08, 160),
  step: (t) => noiseBurst(t, 0.05, 0.08, 600),
  door: (t) => {
    noiseBurst(t, 0.25, 0.25, 400);
    tone(110, t, 0.3, 'square', 0.08, 80);
  },
  meow: (t) => tone(700, t, 0.35, 'sawtooth', 0.06, 420),
  drum: (t) => bambooKnock(t, false),
  kentongan: (t) => {
    [0, 0.8, 1.6].forEach((d) => bambooKnock(t + d, true));
    [2.4, 2.7].forEach((d) => bambooKnock(t + d, false));
  },
  sunrise: (t) => {
    [262, 330, 392, 523, 659].forEach((f, i) => tone(f, t + i * 0.18, 1.4, 'sine', 0.12));
  },
};

export function playSfx(name) {
  if (!ctx || muted || !SOUNDS[name]) return;
  SOUNDS[name](ctx.currentTime + 0.01);
}

function startAmbience() {
  // A low wind of filtered noise plus sparse cricket chirps.
  const length = 4;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let seed = 11;
  for (let i = 0; i < data.length; i++) {
    seed = (seed * 16807) % 2147483647;
    data[i] = ((seed / 2147483647) * 2 - 1) * 0.5;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 320;
  const gain = ctx.createGain();
  gain.gain.value = 0.05;
  src.connect(filter).connect(gain).connect(master);
  src.start();
  setInterval(() => {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 3; i++) tone(4200, t + i * 0.07, 0.04, 'sine', 0.015);
  }, 2300);
}
