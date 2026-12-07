// Hotspots: visibility, hit-testing, Tab focus cycling and the glowing outlines with name labels.
import { currentRoom } from './rooms.js';
import { fillRoundRect, roundRectPath } from '../paint/brush.js';
import { FONT_UI, PALETTE } from '../core/config.js';

export function visibleHotspots(game) {
  return currentRoom(game).hotspots.filter((h) => !h.when || h.when(game.state));
}

export function hotspotAt(game, x, y) {
  const list = visibleHotspots(game);
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function cycleHotspotFocus(game, direction = 1) {
  const list = visibleHotspots(game);
  if (!list.length) return null;
  const n = list.length;
  game.ui.focusIndex = ((game.ui.focusIndex + direction) % n + n) % n;
  const h = list[game.ui.focusIndex];
  game.ui.hover = h;
  return h;
}

export function focusedHotspot(game) {
  const list = visibleHotspots(game);
  return game.ui.focusIndex >= 0 ? list[game.ui.focusIndex % list.length] : null;
}

function drawLabel(ctx, h, strong) {
  const label = h.exit ? `${h.name}  >` : h.name;
  ctx.font = `bold ${strong ? 20 : 18}px ${FONT_UI}`;
  const w = ctx.measureText(label).width + 26;
  const cx = Math.min(1270 - w / 2, Math.max(10 + w / 2, h.x + h.w / 2));
  const y = Math.max(60, h.y - 36);
  fillRoundRect(ctx, cx - w / 2, y, w, 32, 16, strong ? PALETTE.gold : 'rgba(22,19,31,0.88)', strong ? '#3a2a1a' : PALETTE.gold, 2);
  ctx.fillStyle = strong ? PALETTE.ink : PALETTE.text;
  ctx.textAlign = 'center';
  ctx.fillText(label, cx, y + 23);
  ctx.textAlign = 'left';
}

function drawOutline(ctx, h, t, strong) {
  ctx.save();
  roundRectPath(ctx, h.x, h.y, h.w, h.h, 14);
  ctx.setLineDash(strong ? [] : [10, 7]);
  ctx.lineDashOffset = -t * 30;
  ctx.lineWidth = strong ? 4 : 3;
  ctx.strokeStyle = h.exit ? PALETTE.accent : PALETTE.gold;
  ctx.shadowColor = h.exit ? PALETTE.accent : PALETTE.gold;
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.fillStyle = strong ? 'rgba(242,193,78,0.10)' : 'rgba(242,193,78,0.05)';
  ctx.fill();
  ctx.restore();
}

export function drawHotspotHighlights(ctx, game, t) {
  const hover = game.ui.hover;
  const list = game.ui.revealAll ? visibleHotspots(game) : hover ? [hover] : [];
  // While a conversation box fills the lower scene, skip labels that would be cut off beneath it.
  const talking = Boolean(game.dialogue);
  const shown = list.filter((h) => !talking || h === hover || h.y - 36 < 330);
  for (const h of shown) drawOutline(ctx, h, t, h === hover);
  for (const h of shown) drawLabel(ctx, h, h === hover);
}
