// render-shared.js — starfield, panels, resource bars and the discovery log.
export function drawStarfield(ctx, w, h, seed = 7) {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#050914'); grad.addColorStop(0.55, '#0a1230'); grad.addColorStop(1, '#160f2e');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
  const nebulae = [[300,180,260,'rgba(64,90,200,0.20)'],[900,140,320,'rgba(150,70,180,0.16)'],[700,560,300,'rgba(30,160,190,0.14)'],[1150,520,220,'rgba(220,150,70,0.12)']];
  for (const [x,y,r,c] of nebulae) {
    const g = ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,c); g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill();
  }
  let s = seed * 9973;
  const rand = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 420; i++) {
    const x = rand()*w, y = rand()*h, r = rand()*1.7+0.3;
    ctx.fillStyle = `rgba(230,242,255,${0.35+rand()*0.65})`;
    ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill();
  }
}
export function panel(ctx, x, y, w, h, title) {
  ctx.fillStyle = 'rgba(6,16,36,0.88)';
  ctx.strokeStyle = 'rgba(87,200,232,0.75)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(x,y,w,h,10); ctx.fill(); ctx.stroke();
  if (title) {
    ctx.fillStyle = '#ffd98a'; ctx.font = '700 15px Georgia,serif';
    ctx.fillText(title, x+14, y+24);
  }
}
export function resourceBar(ctx, x, y, label, value, max, color) {
  ctx.fillStyle = '#cfe8ff'; ctx.font = '600 14px Georgia,serif';
  ctx.fillText(`${label} ${value}`, x, y+4);
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(x+92, y-8, 118, 11);
  ctx.fillStyle = color; ctx.fillRect(x+92, y-8, 118*Math.min(1,value/max), 11);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.strokeRect(x+92, y-8, 118, 11);
}
export function drawHud(ctx, state) {
  panel(ctx, 16, 14, 252, 176, 'GLASS HARBOR');
  ctx.fillStyle = '#ffffff'; ctx.font = '700 19px Georgia,serif';
  ctx.fillText(`Day ${state.day} of 60`, 30, 62);
  ctx.font = '14px Georgia,serif'; ctx.fillStyle = '#a8d8f0';
  ctx.fillText(`Lighthouses lit ${state.lightsLit} / ${state.lightsTotal}`, 30, 84);
  resourceBar(ctx, 30, 108, 'Fuel', state.fuel, state.fuelMax, '#ffb84d');
  resourceBar(ctx, 30, 132, 'Oxygen', state.oxygen, 100, '#57c8e8');
  resourceBar(ctx, 30, 156, 'Hull', state.hull, 100, '#7fe0a8');
  ctx.fillStyle = '#ffe9b0'; ctx.font = '600 14px Georgia,serif';
  ctx.fillText(`Data ${state.data}    Alloy ${state.alloy}`, 30, 182);
  panel(ctx, 956, 14, 308, 176, 'DISCOVERY LOG');
  ctx.font = '13.5px Georgia,serif';
  state.log.slice(-5).forEach((line, i) => {
    ctx.fillStyle = i === 4 ? '#ffffff' : '#b9d6ee';
    wrapText(ctx, line, 970, 66 + i*26, 282, 15, 2);
  });
}
export function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = text.split(' '); let line = ''; let lines = 0;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + lines*lineHeight); lines++; line = word;
      if (lines >= maxLines) return;
    } else line = test;
  }
  if (line && lines < maxLines) ctx.fillText(line, x, y + lines*lineHeight);
}
export function drawPlanet(ctx, world, scale = 1) {
  const r = world.r * scale;
  if (world.ring) {
    ctx.strokeStyle = 'rgba(240,220,170,0.85)'; ctx.lineWidth = 5*scale;
    ctx.beginPath(); ctx.ellipse(world.x, world.y, r*1.75, r*0.42, -0.32, 0, 7); ctx.stroke();
    ctx.strokeStyle = 'rgba(180,210,240,0.5)'; ctx.lineWidth = 2.5*scale;
    ctx.beginPath(); ctx.ellipse(world.x, world.y, r*2.05, r*0.5, -0.32, 0, 7); ctx.stroke();
  }
  const g = ctx.createRadialGradient(world.x-r*0.4, world.y-r*0.45, r*0.1, world.x, world.y, r*1.15);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.25, world.hue); g.addColorStop(1, '#101830');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(world.x, world.y, r, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(world.x, world.y, r, 0, 7); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.20)';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(world.x-r*0.5+i*r*0.34, world.y-r*0.35+((i*37)%Math.max(8,r)), r*0.42, r*0.13, 0.25, 0, 7);
    ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(200,235,255,0.65)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(world.x, world.y, r, 0, 7); ctx.stroke();
}
export function drawShip(ctx, ship, scale = 1) {
  ctx.save(); ctx.translate(ship.x, ship.y); ctx.rotate(ship.angle); ctx.scale(scale, scale);
  if (ship.thrust > 0) {
    const flame = ctx.createLinearGradient(-34,0,-8,0);
    flame.addColorStop(0,'rgba(255,120,40,0)'); flame.addColorStop(1,'rgba(255,190,80,0.95)');
    ctx.fillStyle = flame;
    ctx.beginPath(); ctx.moveTo(-10,-6); ctx.lineTo(-38,0); ctx.lineTo(-10,6); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#e8f2ff';
  ctx.beginPath(); ctx.moveTo(30,0); ctx.lineTo(4,-7); ctx.lineTo(-14,-19); ctx.lineTo(-9,-4); ctx.lineTo(-16,0); ctx.lineTo(-9,4); ctx.lineTo(-14,19); ctx.lineTo(4,7); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2e7fd9'; ctx.beginPath(); ctx.ellipse(10,0,11,5,0,0,7); ctx.fill();
  ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(-4,-11,3.4,0,7); ctx.arc(-4,11,3.4,0,7); ctx.fill();
  ctx.restore();
}
