// audio.js — tiny WebAudio chimes: scan ping, discovery chord, harbor bell.
let ctx = null;
function ensureContext() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, start, dur, gainValue) {
  const audio = ensureContext();
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(gainValue, audio.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + start + dur);
  osc.connect(gain).connect(audio.destination);
  osc.start(audio.currentTime + start);
  osc.stop(audio.currentTime + start + dur);
}
export function playScanPing() { tone(880, 0, 0.35, 0.05); tone(1320, 0.12, 0.3, 0.03); }
export function playDiscoveryChord() { [523, 659, 784].forEach((f, i) => tone(f, i * 0.09, 0.6, 0.045)); }
export function playHarborBell() { tone(392, 0, 1.1, 0.06); tone(587, 0.25, 0.9, 0.04); }
