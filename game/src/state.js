// state.js — expedition state: ship, resources, discoveries and the route decision.
import { FINDS } from './catalog.js';
export function createExpedition() {
  return {
    mode: 'space', day: 37, daysLeft: 23,
    fuel: 86, fuelMax: 120, oxygen: 74, hull: 91, data: 142, alloy: 38,
    lightsLit: 4, lightsTotal: 9, worldsCharted: 6, sitesFound: 11,
    ship: { x: 600, y: 390, vx: 0.55, vy: -0.22, angle: -0.35, thrust: 0 },
    rover: { x: 300, y: 520, vx: 0, vy: 0 },
    scan: 0, scanTarget: 'Noor — garden world',
    selected: 'Noor', surfaceWorld: 'Noor', routeFuel: 26, routeVerdict: 'SAFE — arrive with 60 fuel',
    log: [...FINDS],
    message: 'Scanner answering: Noor sings back in chords.',
    paused: false, won: false, lost: false,
  };
}
export function spendFuel(state, amount) {
  state.fuel = Math.max(0, state.fuel - amount);
  if (state.fuel === 0) { state.lost = true; state.message = 'Tanks dry. The belt keeps the ship.'; }
}
export function addLog(state, line) {
  state.log.push(line);
  if (state.log.length > 6) state.log.shift();
}
export function lightLighthouse(state, worldName) {
  state.lightsLit = Math.min(state.lightsTotal, state.lightsLit + 1);
  addLog(state, `Day ${state.day} — ${worldName}: lighthouse ${state.lightsLit} of 9 lit.`);
  if (state.lightsLit >= state.lightsTotal) { state.won = true; state.message = 'All nine lights burn. The Star-Chart is home.'; }
}
