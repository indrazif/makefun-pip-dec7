// Item icons for the satchel strip, drawn centred in a square of the given size.

const ICONS = {
  matches(ctx) {
    ctx.fillStyle = '#c8323a';
    ctx.fillRect(-26, -16, 52, 34);
    ctx.fillStyle = '#f2c14e';
    ctx.fillRect(-26, -4, 52, 10);
    ctx.fillStyle = '#efe2c0';
    ctx.fillRect(-14, -30, 4, 18);
    ctx.fillRect(-4, -34, 4, 22);
    ctx.fillStyle = '#7a1d1d';
    ctx.beginPath();
    ctx.arc(-12, -31, 4, 0, Math.PI * 2);
    ctx.arc(-2, -35, 4, 0, Math.PI * 2);
    ctx.fill();
  },
  mapWest(ctx) {
    mapPiece(ctx, -1);
  },
  mapEast(ctx) {
    mapPiece(ctx, 1);
  },
  trailMap(ctx) {
    ctx.fillStyle = '#efe2c0';
    ctx.fillRect(-30, -24, 60, 48);
    ctx.strokeStyle = '#8a6a3a';
    ctx.lineWidth = 2;
    ctx.strokeRect(-30, -24, 60, 48);
    ctx.strokeStyle = '#c8323a';
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(-22, 16);
    ctx.quadraticCurveTo(-4, 6, 0, -4);
    ctx.quadraticCurveTo(8, -14, 22, -16);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#c8323a';
    ctx.font = 'bold 16px Verdana, sans-serif';
    ctx.fillText('X', 16, -10);
  },
  rope(ctx) {
    ctx.strokeStyle = '#b08a4a';
    ctx.lineWidth = 7;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(0, 4 - i * 6, 26 - i * 4, 14 - i * 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = '#7a5a2a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, 6);
    ctx.lineTo(30, 26);
    ctx.stroke();
  },
  brassKey(ctx) {
    ctx.strokeStyle = '#e7b43a';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(-14, 0, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#e7b43a';
    ctx.fillRect(-2, -4, 34, 8);
    ctx.fillRect(20, 4, 6, 10);
    ctx.fillRect(28, 4, 4, 7);
  },
  oilLamp(ctx) {
    lampBody(ctx, false);
  },
  litLamp(ctx) {
    const g = ctx.createRadialGradient(0, -6, 0, 0, -6, 34);
    g.addColorStop(0, 'rgba(255,210,110,0.9)');
    g.addColorStop(1, 'rgba(255,160,60,0)');
    ctx.fillStyle = g;
    ctx.fillRect(-34, -40, 68, 68);
    lampBody(ctx, true);
  },
  mallet(ctx) {
    ctx.save();
    ctx.rotate(-0.6);
    ctx.fillStyle = '#c9a25a';
    ctx.fillRect(-4, -8, 8, 40);
    ctx.fillStyle = '#7a8a3a';
    ctx.fillRect(-16, -30, 32, 24);
    ctx.strokeStyle = '#4a5a22';
    ctx.lineWidth = 2;
    ctx.strokeRect(-16, -30, 32, 24);
    ctx.restore();
  },
  cherry(ctx) {
    ctx.strokeStyle = '#3f7d4b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-8, -6);
    ctx.quadraticCurveTo(0, -30, 10, -26);
    ctx.moveTo(10, -4);
    ctx.lineTo(8, -24);
    ctx.stroke();
    for (const [cx, cy] of [[-10, 4], [10, 6]]) {
      const g = ctx.createRadialGradient(cx - 4, cy - 4, 1, cx, cy, 13);
      g.addColorStop(0, '#fff3a8');
      g.addColorStop(0.4, '#f2c14e');
      g.addColorStop(1, '#b07a12');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.fill();
    }
  },
};

function mapPiece(ctx, side) {
  ctx.fillStyle = '#efe2c0';
  ctx.beginPath();
  ctx.moveTo(-side * 26, -24);
  ctx.lineTo(side * 6, -24);
  ctx.lineTo(side * -2, -10);
  ctx.lineTo(side * 8, 2);
  ctx.lineTo(side * -4, 12);
  ctx.lineTo(side * 4, 24);
  ctx.lineTo(-side * 26, 24);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = '#c8323a';
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(-side * 20, 14);
  ctx.quadraticCurveTo(-side * 8, 0, side * 2, -6);
  ctx.stroke();
  ctx.setLineDash([]);
}

function lampBody(ctx, lit) {
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(-14, 14, 28, 8);
  ctx.fillStyle = lit ? 'rgba(255,220,140,0.85)' : 'rgba(190,210,220,0.5)';
  ctx.beginPath();
  ctx.ellipse(0, -2, 13, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 3;
  ctx.stroke();
  if (lit) {
    ctx.fillStyle = '#ff9f43';
    ctx.beginPath();
    ctx.ellipse(0, 2, 4, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(-10, -24, 20, 6);
  ctx.beginPath();
  ctx.arc(0, -28, 9, Math.PI, 0);
  ctx.stroke();
}

export function drawItemIcon(ctx, id, x, y, size) {
  const paint = ICONS[id];
  if (!paint) return;
  ctx.save();
  ctx.translate(x, y);
  const k = size / 76;
  ctx.scale(k, k);
  paint(ctx);
  ctx.restore();
}
