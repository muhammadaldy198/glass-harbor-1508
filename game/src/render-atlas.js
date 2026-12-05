// render-atlas.js — the Atlas view: sector chart, routes, contracts and fuel verdicts.
import { WORLDS, SITES, CONTRACTS } from './catalog.js';
import { drawStarfield, drawHud, drawPlanet, panel } from './render-shared.js';
export function drawAtlasView(ctx, state) {
  drawStarfield(ctx, 1280, 720, 23);
  ctx.fillStyle = '#ffffff'; ctx.font = '700 34px Georgia,serif';
  ctx.fillText('ATLAS OF THE SHATTERED BELT', 330, 58);
  ctx.fillStyle = '#a8d8f0'; ctx.font = '16px Georgia,serif';
  ctx.fillText('9 worlds · 6 named sites · every route priced in fuel before you commit', 330, 84);
  ctx.strokeStyle = 'rgba(140,200,240,0.45)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < WORLDS.length-1; i++) {
    ctx.beginPath(); ctx.moveTo(WORLDS[i].x, WORLDS[i].y*0.68+86); ctx.lineTo(WORLDS[i+1].x, WORLDS[i+1].y*0.68+86); ctx.stroke();
  }
  for (const world of WORLDS) {
    const shifted = { ...world, y: world.y * 0.68 + 86, r: world.r * 0.55 };
    drawPlanet(ctx, shifted, 1);
    ctx.fillStyle = '#ffffff'; ctx.font = '700 15px Georgia,serif'; ctx.textAlign = 'center';
    ctx.fillText(world.name, shifted.x, shifted.y + shifted.r + 22);
    ctx.fillStyle = '#ffd98a'; ctx.font = '12.5px Georgia,serif';
    ctx.fillText(`${world.fuel} fuel · ${world.note}`, shifted.x, shifted.y + shifted.r + 39);
    ctx.textAlign = 'left';
  }
  for (const site of SITES) {
    ctx.fillStyle = '#7fe0a8'; ctx.beginPath(); ctx.arc(site.x, site.y*0.68+86, 4, 0, 7); ctx.fill();
    ctx.font = '12px Georgia,serif'; ctx.fillText(`${site.name} ${site.reward}`, site.x+9, site.y*0.68+90);
  }
  panel(ctx, 16, 470, 430, 234, 'CONTRACTS');
  CONTRACTS.forEach((contract, i) => {
    ctx.fillStyle = contract.state === 'done' ? '#7fe0a8' : '#ffffff';
    ctx.font = '600 16px Georgia,serif';
    ctx.fillText(`${contract.state === 'done' ? '✓' : '○'} ${contract.name}`, 32, 524 + i*42);
    ctx.fillStyle = '#a8d8f0'; ctx.font = '13.5px Georgia,serif';
    ctx.fillText(`pay: ${contract.pay} · ${contract.state}`, 52, 544 + i*42);
  });
  panel(ctx, 470, 470, 430, 234, 'ROUTE DECISION');
  ctx.fillStyle = '#ffffff'; ctx.font = '700 20px Georgia,serif';
  ctx.fillText(`Ship → Noor: ${state.routeFuel} fuel`, 490, 530);
  ctx.fillStyle = '#7fe0a8'; ctx.font = '700 17px Georgia,serif';
  ctx.fillText(state.routeVerdict, 490, 560);
  ctx.fillStyle = '#cfe8ff'; ctx.font = '15px Georgia,serif';
  ctx.fillText('Detour via Comet Orchard: +12 fuel, +1 day.', 490, 596);
  ctx.fillText('Direct via Storm Anvil: hull risk, saves 2 days.', 490, 624);
  ctx.fillText('Fuel and days make every route a decision.', 490, 660);
  drawHud(ctx, state);
}
