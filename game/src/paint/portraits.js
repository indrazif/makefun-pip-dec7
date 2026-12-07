// Dialogue portraits: the full-body painters reused as close-up busts inside a framed card.
import { drawAyu, drawBuSari, drawBimo, drawDarto, drawCat } from './characters.js';
import { fillRoundRect, roundRectPath, verticalGradient } from './brush.js';

const SITTERS = {
  ayu: { name: 'Ayu', headY: -156, back: ['#3d6b8a', '#1d2f45'], paint: (c, t) => drawAyu(c, 0, 0, 1, 1, 0, t) },
  sari: { name: 'Bu Sari', headY: -112, back: ['#8a4a2a', '#3a1d14'], paint: (c, t) => drawBuSari(c, 0, 0, 1, t) },
  bimo: { name: 'Bimo', headY: -112, back: ['#4a5a7a', '#1d2335'], paint: (c, t, f) => drawBimo(c, 0, 0, 1, t, f.bimoBrave) },
  darto: { name: 'Pak Darto', headY: -132, back: ['#7a6a3a', '#2e2614'], paint: (c, t, f) => drawDarto(c, 0, 0, 1, t, f.dartoRelieved) },
  cat: { name: 'Kopi the cat', headY: -18, back: ['#7a5a3a', '#2e2014'], paint: (c, t) => drawCat(c, 20, 0, 1, t) },
};

export function speakerName(who) {
  return SITTERS[who] ? SITTERS[who].name : who;
}

export function drawPortrait(ctx, who, x, y, size, t, flags = {}) {
  const sitter = SITTERS[who] || SITTERS.ayu;
  fillRoundRect(ctx, x - 4, y - 4, size + 8, size + 8, 16, '#f2c14e');
  ctx.save();
  roundRectPath(ctx, x, y, size, size, 12);
  ctx.clip();
  verticalGradient(ctx, x, y, size, size, [[0, sitter.back[0]], [1, sitter.back[1]]]);
  const zoom = size / 70;
  ctx.translate(x + size / 2, y + size * 0.42);
  ctx.scale(zoom, zoom);
  ctx.translate(0, -sitter.headY);
  sitter.paint(ctx, t, flags);
  ctx.restore();
  fillRoundRect(ctx, x, y, size, size, 12, null, 'rgba(0,0,0,0.5)', 3);
}
