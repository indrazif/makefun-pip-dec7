// Top bar: room name, score, play time, hints used, golden cherries and the four-room trail map.
import { FONT_UI, FONT_TITLE, PALETTE, HUD_H, ROOM_ORDER, MAX_SCORE, CHERRY_TOTAL } from '../core/config.js';
import { ROOMS, currentRoom } from '../world/rooms.js';
import { fillRoundRect } from '../paint/brush.js';
import { formatClock } from './text.js';

export function drawHud(ctx, game) {
  const s = game.state;
  const g = ctx.createLinearGradient(0, 0, 0, HUD_H);
  g.addColorStop(0, 'rgba(14,11,22,0.92)');
  g.addColorStop(1, 'rgba(14,11,22,0.70)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, HUD_H);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(0, HUD_H - 2, 1280, 2);

  ctx.font = `bold 24px ${FONT_TITLE}`;
  ctx.fillStyle = PALETTE.gold;
  ctx.fillText(currentRoom(game).name, 16, 34);

  ctx.font = `bold 18px ${FONT_UI}`;
  const stats = [
    ['SCORE', `${s.score}/${MAX_SCORE}`],
    ['TIME', formatClock(s.elapsed)],
    ['HINTS', String(s.hintsUsed)],
    ['CHERRIES', `${s.cherries}/${CHERRY_TOTAL}`],
  ];
  let x = 330;
  for (const [label, value] of stats) {
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `bold 13px ${FONT_UI}`;
    ctx.fillText(label, x, 21);
    ctx.fillStyle = PALETTE.text;
    ctx.font = `bold 19px ${FONT_UI}`;
    ctx.fillText(value, x, 43);
    x += label === 'CHERRIES' ? 110 : 118;
  }
  drawRoomMap(ctx, game, 820, 26);
}

export function drawRoomMap(ctx, game, x0, cy) {
  const step = 120;
  ctx.strokeStyle = 'rgba(242,193,78,0.6)';
  ctx.lineWidth = 3;
  ctx.setLineDash([6, 5]);
  ctx.beginPath();
  ctx.moveTo(x0 + 20, cy);
  ctx.lineTo(x0 + 20 + step * 3, cy);
  ctx.stroke();
  ctx.setLineDash([]);
  ROOM_ORDER.forEach((id, i) => {
    const seen = game.state.roomsSeen[id];
    const here = game.state.room === id;
    const x = x0 + 20 + i * step;
    const label = seen ? ROOMS[id].mapLabel : '???';
    ctx.font = `bold 14px ${FONT_UI}`;
    const w = ctx.measureText(label).width + 22;
    fillRoundRect(ctx, x - w / 2, cy - 15, w, 30, 15, here ? PALETTE.gold : seen ? '#3a3046' : '#221c2b', here ? '#fff3c4' : PALETTE.panelEdge, 2);
    ctx.fillStyle = here ? PALETTE.ink : seen ? PALETTE.text : PALETTE.muted;
    ctx.textAlign = 'center';
    ctx.fillText(label, x, cy + 5);
    ctx.textAlign = 'left';
  });
}
