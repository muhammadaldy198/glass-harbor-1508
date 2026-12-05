// render-space.js — the Explore view: ship, worlds, sites, scan ring and route line.
import { WORLDS, SITES } from './catalog.js';
import { drawStarfield, drawHud, drawPlanet, drawShip, panel, wrapText } from './render-shared.js';
export function drawSpaceView(ctx, state, time) {
  drawStarfield(ctx, 1280, 720, 11);
  ctx.strokeStyle = 'rgba(120,180,230,0.20)'; ctx.lineWidth = 1;
  for (const world of WORLDS) {
    ctx.beginPath(); ctx.arc(640, 380, Math.hypot(world.x-640, world.y-380), 0, 7); ctx.stroke();
  }
  const noor = WORLDS.find(w => w.name === 'Noor');
  ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2.5; ctx.setLineDash([9,7]);
  ctx.beginPath(); ctx.moveTo(state.ship.x, state.ship.y); ctx.lineTo(noor.x, noor.y); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffd98a'; ctx.font = '700 15px Georgia,serif';
  ctx.fillText(`route to Noor · ${state.routeFuel} fuel · SAFE`, 620, 452);
  for (const world of WORLDS) {
    drawPlanet(ctx, world, world.name === 'Noor' ? 1.25 : 0.92);
    ctx.fillStyle = '#ffffff'; ctx.font = '700 16px Georgia,serif'; ctx.textAlign = 'center';
    ctx.fillText(world.name, world.x, world.y + world.r + 24);
    ctx.fillStyle = '#a8d8f0'; ctx.font = '12.5px Georgia,serif';
    ctx.fillText(world.kind, world.x, world.y + world.r + 41);
    ctx.textAlign = 'left';
  }
  for (const site of SITES) {
    const pulse = 5 + Math.sin(time/280 + site.x) * 2;
    ctx.strokeStyle = '#7fe0a8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(site.x, site.y, pulse+5, 0, 7); ctx.stroke();
    ctx.fillStyle = '#d8ffe8'; ctx.beginPath(); ctx.arc(site.x, site.y, 3.5, 0, 7); ctx.fill();
    ctx.font = '600 12.5px Georgia,serif'; ctx.fillText(site.name, site.x+12, site.y+4);
  }
  if (state.scan > 0) {
    ctx.strokeStyle = `rgba(87,232,220,${0.85-state.scan*0.6})`; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(state.ship.x, state.ship.y, 40 + state.scan*300, 0, 7); ctx.stroke();
  }
  drawShip(ctx, state.ship, 1.35);
  drawHud(ctx, state);
  panel(ctx, 16, 606, 760, 98, 'OBJECTIVE — wake 9 Lighthouses, bring the Star-Chart home in 60 days');
  ctx.fillStyle = '#ffffff'; ctx.font = '16px Georgia,serif';
  wrapText(ctx, state.message, 30, 656, 730, 20, 2);
  ctx.fillStyle = '#a8d8f0'; ctx.font = '13.5px Georgia,serif';
  ctx.fillText('WASD / arrows thrust & drift · mouse aims · SPACE scan · L land · M atlas · H harbor', 30, 692);
}
