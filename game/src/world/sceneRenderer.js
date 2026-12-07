// Draws the current room: cached painted backdrop, animated layers, Ayu with depth scaling, foreground fog.
import { SCENE_H } from '../core/config.js';
import { currentRoom } from './rooms.js';
import { depthScale } from './walker.js';
import { drawAyu } from '../paint/characters.js';
import { drawItemIcon } from '../paint/items.js';

const backdropCache = new Map();

function backdropFor(room, state) {
  const key = room.cacheKey(state);
  let canvas = backdropCache.get(key);
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = SCENE_H;
    room.paintBackdrop(canvas.getContext('2d'), state);
    backdropCache.set(key, canvas);
  }
  return canvas;
}

export function drawRoomScene(ctx, game, t) {
  const room = currentRoom(game);
  const w = game.walker;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 1280, SCENE_H);
  ctx.clip();
  ctx.drawImage(backdropFor(room, game.state), 0, 0);
  room.paintBehind(ctx, game, t);
  const scale = depthScale(room, w.y);
  drawAyu(ctx, w.x, w.y, scale, w.facing, w.phase, t);
  if (game.state.inv.includes('litLamp')) {
    drawItemIcon(ctx, 'litLamp', w.x + w.facing * 34 * scale, w.y - 72 * scale, 40 * scale);
  }
  room.paintFront(ctx, game, t);
  ctx.restore();
}
