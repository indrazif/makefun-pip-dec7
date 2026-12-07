// Journal panel: a parchment page of objectives with ticked boxes and the golden cherry tally.
import { FONT_UI, FONT_TITLE, PALETTE, CHERRY_TOTAL } from '../core/config.js';
import { fillRoundRect } from '../paint/brush.js';
import { journalEntries, objectivesDone, OBJECTIVES } from '../systems/journal.js';
import { drawItemIcon } from '../paint/items.js';

export const JOURNAL_RECT = { x: 990, y: 196, w: 278, h: 352 };

function checkBox(ctx, x, y, done, current) {
  fillRoundRect(ctx, x, y, 22, 22, 4, done ? '#3f7d4b' : '#fff8e6', current ? '#c8323a' : '#6a5032', 2);
  if (!done) return;
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 11);
  ctx.lineTo(x + 9, y + 17);
  ctx.lineTo(x + 19, y + 4);
  ctx.stroke();
}

export function drawJournal(ctx, game) {
  const r = JOURNAL_RECT;
  const s = game.state;
  fillRoundRect(ctx, r.x + 6, r.y + 8, r.w, r.h, 14, 'rgba(0,0,0,0.35)');
  fillRoundRect(ctx, r.x, r.y, r.w, r.h, 14, PALETTE.parchment, '#8a6a3a', 4);
  ctx.fillStyle = '#c8323a';
  ctx.fillRect(r.x + 24, r.y, 18, 46);
  ctx.font = `bold 26px ${FONT_TITLE}`;
  ctx.fillStyle = PALETTE.parchmentInk;
  ctx.fillText('Journal', r.x + 50, r.y + 34);
  ctx.font = `bold 14px ${FONT_UI}`;
  ctx.fillStyle = '#7a5a32';
  ctx.fillText(`${objectivesDone(s)}/${OBJECTIVES.length} done`, r.x + 182, r.y + 32);
  ctx.fillStyle = '#b89a6a';
  ctx.fillRect(r.x + 14, r.y + 46, r.w - 28, 2);
  const rows = journalEntries(s);
  rows.forEach((row, i) => {
    const y = r.y + 56 + i * 28;
    checkBox(ctx, r.x + 14, y, row.done, row.current);
    ctx.font = `${row.current ? 'bold ' : ''}15px ${FONT_UI}`;
    ctx.fillStyle = row.hidden ? '#a89270' : row.done ? '#7a6a52' : PALETTE.parchmentInk;
    ctx.fillText(row.text, r.x + 44, y + 16);
    if (row.done) {
      ctx.fillStyle = 'rgba(122,106,82,0.8)';
      ctx.fillRect(r.x + 44, y + 10, ctx.measureText(row.text).width, 2);
    }
  });
  const by = r.y + r.h - 36;
  ctx.fillStyle = '#b89a6a';
  ctx.fillRect(r.x + 16, by - 8, r.w - 32, 2);
  drawItemIcon(ctx, 'cherry', r.x + 34, by + 16, 40);
  ctx.font = `bold 17px ${FONT_UI}`;
  ctx.fillStyle = PALETTE.parchmentInk;
  ctx.fillText(`Golden cherries ${s.cherries}/${CHERRY_TOTAL}`, r.x + 62, by + 22);
}
