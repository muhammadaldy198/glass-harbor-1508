// main.js — Glass Harbor game loop: input, thrust and drift, scan, landing, modes.
import { WORLDS } from './catalog.js';
import { createExpedition, spendFuel, addLog, lightLighthouse } from './state.js';
import { drawSpaceView } from './render-space.js';
import { drawAtlasView } from './render-atlas.js';
import { drawSurfaceView } from './render-surface.js';
import { drawHarborView } from './render-harbor.js';
import { playScanPing, playDiscoveryChord, playHarborBell } from './audio.js';

// The expedition begins mid-voyage, four lights already burning behind the ship.
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createExpedition();
const keys = new Set();
let mouse = { x: 900, y: 300 };
let lastDiscoveryAt = 0;

const hashMode = location.hash.replace('#','');
if (['space','atlas','surface','harbor'].includes(hashMode)) state.mode = hashMode;
if (hashMode === 'surface') { state.rover.x = 430; state.rover.y = 548; }

function setMode(mode) {
  state.mode = mode;
  if (mode === 'harbor') playHarborBell();
  document.querySelectorAll('#modes button').forEach(button => {
    button.style.background = button.dataset.mode === mode ? '#164a6e' : '';
  });
}
document.querySelectorAll('#modes button').forEach(button => {
  button.addEventListener('click', () => setMode(button.dataset.mode));
});
addEventListener('keydown', event => {
  keys.add(event.key.toLowerCase());
  if (event.key === '1') setMode('space');
  if (event.key === '2' || event.key.toLowerCase() === 'm') setMode('atlas');
  if (event.key === '3' || event.key.toLowerCase() === 'l') landOnNearestWorld();
  if (event.key === '4' || event.key.toLowerCase() === 'h') setMode('harbor');
  if (event.key === ' ') { event.preventDefault(); scanAhead(); }
});
addEventListener('keyup', event => keys.delete(event.key.toLowerCase()));
canvas.addEventListener('mousemove', event => {
  const rect = canvas.getBoundingClientRect();
  mouse.x = (event.clientX - rect.left) * 1280 / rect.width;
  mouse.y = (event.clientY - rect.top) * 720 / rect.height;
});
canvas.addEventListener('click', () => scanAhead());

function nearestWorld() {
  return WORLDS.map(world => ({ world, dist: Math.hypot(world.x-state.ship.x, world.y-state.ship.y) }))
    .sort((a,b) => a.dist-b.dist)[0];
}
function scanAhead() {
  if (state.mode === 'surface') {
    state.data += 6; state.alloy += 3;
    state.message = 'Sample taken: crystal orchard, +6 Data, +3 Alloy.';
    addLog(state, `Day ${state.day} — Noor surface: crystal sample logged.`);
    playDiscoveryChord(); return;
  }
  state.scan = 0.01;
  playScanPing();
  const near = nearestWorld();
  state.scanTarget = `${near.world.name} — ${near.world.kind}`;
  state.message = `Scan answers: ${near.world.name}, ${near.world.note}. Route fuel ${near.world.fuel}.`;
  const now = performance.now();
  if (near.dist < 190 && now - lastDiscoveryAt > 4000) {
    lastDiscoveryAt = now;
    state.data += 10; state.sitesFound += 1;
    addLog(state, `Day ${state.day} — ${near.world.name}: ${near.world.note}, +10 Data.`);
    playDiscoveryChord();
  }
}
function landOnNearestWorld() {
  const near = nearestWorld();
  spendFuel(state, 4);
  state.surfaceWorld = near.world.name;
  state.message = `Landed on ${near.world.name}. Rover Moth is rolling.`;
  addLog(state, `Day ${state.day} — landed on ${near.world.name}.`);
  if (near.world.name === 'Noor' && state.lightsLit < 5) lightLighthouse(state, 'Noor');
  setMode('surface');
}
function updateShip() {
  const ship = state.ship;
  ship.angle = Math.atan2(mouse.y-ship.y, mouse.x-ship.x);
  const thrusting = keys.has('w') || keys.has('arrowup');
  ship.thrust = thrusting ? 1 : 0;
  if (thrusting) {
    ship.vx += Math.cos(ship.angle) * 0.055;
    ship.vy += Math.sin(ship.angle) * 0.055;
    if (Math.random() < 0.06) spendFuel(state, 1);
  }
  if (keys.has('a') || keys.has('arrowleft')) ship.vx -= 0.035;
  if (keys.has('d') || keys.has('arrowright')) ship.vx += 0.035;
  if (keys.has('s') || keys.has('arrowdown')) { ship.vx *= 0.94; ship.vy *= 0.94; }
  ship.vx *= 0.995; ship.vy *= 0.995;
  ship.x = Math.max(40, Math.min(1240, ship.x + ship.vx));
  ship.y = Math.max(210, Math.min(590, ship.y + ship.vy));
  if (state.scan > 0) { state.scan += 0.018; if (state.scan > 1) state.scan = 0; }
}
function updateRover() {
  const rover = state.rover;
  if (keys.has('a') || keys.has('arrowleft')) rover.x -= 3.2;
  if (keys.has('d') || keys.has('arrowright')) rover.x += 3.2;
  if (keys.has('w') || keys.has('arrowup')) rover.y -= 1.6;
  if (keys.has('s') || keys.has('arrowdown')) rover.y += 1.6;
  rover.x = Math.max(70, Math.min(760, rover.x));
  rover.y = Math.max(500, Math.min(640, rover.y));
}
function frame(time) {
  if (state.mode === 'space') { updateShip(); drawSpaceView(ctx, state, time); }
  else if (state.mode === 'atlas') drawAtlasView(ctx, state);
  else if (state.mode === 'surface') { updateRover(); drawSurfaceView(ctx, state); }
  else drawHarborView(ctx, state);
  if (state.won || state.lost) {
    ctx.fillStyle = 'rgba(4,8,20,0.72)'; ctx.fillRect(290,270,700,170);
    ctx.strokeStyle = '#ffd98a'; ctx.strokeRect(290,270,700,170);
    ctx.fillStyle = '#ffffff'; ctx.font = '700 34px Georgia,serif'; ctx.textAlign = 'center';
    ctx.fillText(state.won ? 'ALL NINE LIGHTS BURN' : 'THE BELT KEEPS THE SHIP', 640, 345);
    ctx.font = '17px Georgia,serif'; ctx.fillText(state.message, 640, 385);
    ctx.textAlign = 'left';
  }
  requestAnimationFrame(frame);
}
setMode(state.mode);
requestAnimationFrame(frame);
