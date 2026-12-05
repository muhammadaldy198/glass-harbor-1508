// render-harbor.js — the Harbor view: Glass Harbor dock, ship and refit choices.
import { REFITS } from './catalog.js';
import { drawStarfield, drawHud, drawPlanet, drawShip, panel } from './render-shared.js';
export function drawHarborView(ctx, state) {
  drawStarfield(ctx, 1280, 720, 41);
  drawPlanet(ctx, { x:180, y:560, r:150, hue:'#3fa7c9', ring:false }, 1);
  ctx.fillStyle = '#ffffff'; ctx.font = '700 34px Georgia,serif';
  ctx.fillText('GLASS HARBOR — refit dock', 380, 58);
  ctx.fillStyle = '#a8d8f0'; ctx.font = '16px Georgia,serif';
  ctx.fillText('Spend Data and Alloy. Every refit changes the next route.', 380, 84);
  ctx.strokeStyle = '#57c8e8'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(640, 330, 190, 0.35, 5.9); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,217,138,0.8)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(640, 330, 214, 0.5, 5.7); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i/12*Math.PI*2 + 0.3;
    const x = 640+Math.cos(a)*190, y = 330+Math.sin(a)*190;
    ctx.fillStyle = i%3 ? '#dff3ff' : '#ffd98a';
    ctx.beginPath(); ctx.arc(x,y,7,0,7); ctx.fill();
    ctx.strokeStyle = 'rgba(140,200,240,0.6)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(640+Math.cos(a)*120, 330+Math.sin(a)*120); ctx.stroke();
  }
  drawShip(ctx, { x:640, y:330, angle:-0.2, thrust:1 }, 2.6);
  ctx.fillStyle = '#ffffff'; ctx.font = '700 17px Georgia,serif'; ctx.textAlign = 'center';
  ctx.fillText('your ship, held in the glass ring', 640, 560);
  ctx.textAlign = 'left';
  REFITS.forEach((refit, i) => {
    const x = 36 + (i%3)*416, y = 586 + Math.floor(i/3)*62;
    panel(ctx, x, y, 396, 54, '');
    ctx.fillStyle = '#ffd98a'; ctx.font = '700 16px Georgia,serif';
    ctx.fillText(`${i+1}. ${refit.name}`, x+14, y+23);
    ctx.fillStyle = '#cfe8ff'; ctx.font = '13.5px Georgia,serif';
    ctx.fillText(`${refit.effect} · ${refit.cost}`, x+14, y+43);
  });
  drawHud(ctx, state);
}
