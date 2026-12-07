// Overlays that announce progress: the "puzzle solved" toast, the chapter title card and the cursor label.
import { FONT_UI, FONT_TITLE, PALETTE } from '../core/config.js';
import { fillRoundRect } from '../paint/brush.js';
import { ROOMS, chapterNumber } from '../world/rooms.js';
import { outlinedText } from './text.js';

export function drawToast(ctx, game, t) {
  const toast = game.ui.toast;
  if (!toast || t > toast.until) return;
  const age = t - toast.born;
  const slide = Math.min(1, age * 5);
  const y = 70 + (1 - slide) * -40;
  ctx.font = `bold 26px ${FONT_UI}`;
  const titleW = ctx.measureText(toast.title).width;
  ctx.font = `bold 15px ${FONT_UI}`;
  const detailW = ctx.measureText(toast.detail).width;
  ctx.font = `bold 26px ${FONT_UI}`;
  const w = Math.max(titleW, detailW, 160) + 90;
  const x = 470 - w / 2;
  fillRoundRect(ctx, x, y, w, 62, 14, 'rgba(63,125,75,0.96)', '#c9f2b8', 3);
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(x + 34, y + 31, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3f7d4b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 26, y + 31);
  ctx.lineTo(x + 32, y + 38);
  ctx.lineTo(x + 43, y + 24);
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.fillText(toast.title, x + 62, y + 32);
  ctx.font = `bold 15px ${FONT_UI}`;
  ctx.fillStyle = '#dff7d0';
  ctx.fillText(toast.detail, x + 62, y + 52);
}

export function drawChapterCard(ctx, game, t, force = false) {
  const card = game.ui.chapter;
  if (!card || (!force && t > card.until)) return;
  const age = force ? 1 : t - card.born;
  const fade = force ? 1 : Math.min(1, age * 2, (card.until - t) * 2);
  ctx.save();
  ctx.globalAlpha = Math.max(0, fade);
  const cx = 470;
  const g = ctx.createLinearGradient(cx - 420, 0, cx + 420, 0);
  g.addColorStop(0, 'rgba(14,11,22,0)');
  g.addColorStop(0.15, 'rgba(14,11,22,0.9)');
  g.addColorStop(0.85, 'rgba(14,11,22,0.9)');
  g.addColorStop(1, 'rgba(14,11,22,0)');
  ctx.fillStyle = g;
  ctx.fillRect(cx - 420, 58, 840, 150);
  ctx.textAlign = 'center';
  ctx.font = `bold 60px ${FONT_TITLE}`;
  outlinedText(ctx, 'THE FOG OF KOPI HILL', cx, 128, PALETTE.gold, '#2a1a0a', 8);
  ctx.font = `bold 24px ${FONT_UI}`;
  outlinedText(ctx, `Chapter ${chapterNumber(card.roomId)}: ${ROOMS[card.roomId].name}`, cx, 174, PALETTE.text, '#1a1020', 5);
  ctx.textAlign = 'left';
  ctx.restore();
}

export function drawCursorLabel(ctx, game) {
  const text = game.ui.cursorText;
  if (!text) return;
  const m = game.ui.mouse;
  ctx.font = `bold 19px ${FONT_UI}`;
  const w = ctx.measureText(text).width + 24;
  const x = Math.min(1276 - w, Math.max(4, m.x + 18));
  const y = Math.min(530, Math.max(56, m.y + 16));
  fillRoundRect(ctx, x, y, w, 32, 10, 'rgba(255,248,230,0.96)', '#3a2a1a', 2);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText(text, x + 12, y + 22);
}

export function drawPointer(ctx, game) {
  const m = game.ui.mouse;
  if (!m.inside) return;
  ctx.save();
  ctx.translate(m.x, m.y);
  ctx.strokeStyle = game.ui.hover ? PALETTE.gold : '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 9, 0, Math.PI * 2);
  ctx.moveTo(-15, 0);
  ctx.lineTo(-5, 0);
  ctx.moveTo(5, 0);
  ctx.lineTo(15, 0);
  ctx.moveTo(0, -15);
  ctx.lineTo(0, -5);
  ctx.moveTo(0, 5);
  ctx.lineTo(0, 15);
  ctx.stroke();
  ctx.restore();
}
