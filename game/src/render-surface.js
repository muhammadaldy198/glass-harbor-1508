// render-surface.js — the Surface view: rover on Noor, ruins, crystals and finds.
import { SURFACE_FINDS } from './catalog.js';
import { drawStarfield, drawHud, panel } from './render-shared.js';
export function drawSurfaceView(ctx, state) {
  drawStarfield(ctx, 1280, 720, 31);
  ctx.fillStyle = '#ffffff'; ctx.font = '700 32px Georgia,serif';
  ctx.fillText(`${state.surfaceWorld.toUpperCase()} SURFACE — rover survey`, 330, 56);
  const sky = ctx.createLinearGradient(0,80,0,520);
  sky.addColorStop(0,'rgba(46,127,217,0.0)'); sky.addColorStop(1,'rgba(79,174,109,0.35)');
  ctx.fillStyle = sky; ctx.fillRect(0,80,1280,460);
  ctx.fillStyle = '#ffe9b0'; ctx.beginPath(); ctx.arc(1090,150,44,0,7); ctx.fill();
  ctx.fillStyle = 'rgba(255,233,176,0.25)'; ctx.beginPath(); ctx.arc(1090,150,78,0,7); ctx.fill();
  const ridge = (base, amp, color, seed) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0,720);
    for (let x = 0; x <= 1280; x += 40) ctx.lineTo(x, base + Math.sin(x/140+seed)*amp + Math.sin(x/47+seed*2)*amp*0.35);
    ctx.lineTo(1280,720); ctx.closePath(); ctx.fill();
  };
  ridge(430, 46, '#1d3a5f', 2);
  ridge(510, 34, '#24503e', 5);
  ridge(590, 22, '#173d2c', 9);
  for (let i = 0; i < 26; i++) {
    const x = 40 + i*49, y = 560 + ((i*53)%90);
    ctx.strokeStyle = '#7fe0a8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-8,y-34-(i%4)*9); ctx.moveTo(x,y); ctx.lineTo(x+9,y-28-(i%3)*11); ctx.stroke();
    ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(x, y-40-(i%4)*9, 4, 0, 7); ctx.fill();
  }
  ctx.fillStyle = '#cfd8e8';
  ctx.fillRect(880, 400, 26, 150); ctx.fillRect(940, 430, 20, 120); ctx.fillRect(862, 388, 118, 18);
  ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(921, 372, 15, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.font = '700 15px Georgia,serif';
  ctx.fillText('ruined observatory · lighthouse 5', 800, 350);
  for (let i = 0; i < 9; i++) {
    const x = 150+i*46, y = 640-((i*29)%36);
    ctx.fillStyle = i%2 ? '#57e8dc' : '#bfe3f2';
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+10,y-34-(i%3)*12); ctx.lineTo(x+21,y); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#d8fff8'; ctx.font = '600 14px Georgia,serif';
  ctx.fillText('crystal orchard', 170, 596);
  const rover = state.rover;
  ctx.save(); ctx.translate(rover.x, rover.y);
  ctx.fillStyle = '#e8f2ff'; ctx.beginPath(); ctx.roundRect(-42,-30,84,34,9); ctx.fill();
  ctx.fillStyle = '#2e7fd9'; ctx.beginPath(); ctx.roundRect(-24,-52,44,26,7); ctx.fill();
  ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(28,-34); ctx.lineTo(62,-58); ctx.stroke();
  ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(66,-60,7,0,7); ctx.fill();
  for (const wx of [-30,0,30]) {
    ctx.fillStyle = '#16233d'; ctx.beginPath(); ctx.arc(wx,8,15,0,7); ctx.fill();
    ctx.strokeStyle = '#a8d8f0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(wx,8,8,0,7); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = '#ffffff'; ctx.font = '700 15px Georgia,serif';
  ctx.fillText('rover Moth — WASD drives, SPACE samples', rover.x-110, rover.y-84);
  panel(ctx, 820, 470, 444, 234, 'SURFACE FINDS');
  SURFACE_FINDS.forEach((find, i) => {
    ctx.fillStyle = '#ffffff'; ctx.font = '600 16px Georgia,serif';
    ctx.fillText(`✓ ${find}`, 838, 524 + i*42);
  });
  drawHud(ctx, state);
}
