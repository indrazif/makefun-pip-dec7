// Dialogue box with speaker portrait, name tag, wrapped line and numbered branching choices.
// Also draws Ayu's short narration line when no conversation is open.
import { FONT_UI, PALETTE } from '../core/config.js';
import { fillRoundRect } from '../paint/brush.js';
import { drawPortrait, speakerName } from '../paint/portraits.js';
import { currentLine } from '../systems/dialogue.js';
import { wrapLines } from './text.js';

export const DIALOGUE_BOX = { x: 16, w: 930, bottom: 548 };

// Each conversation sits on the side of the screen away from the speaker, so both characters stay visible.
const BOX_SIDES = { sari: { x: 16, w: 800 }, bimo: { x: 520, w: 744 }, darto: { x: 520, w: 744 } };

function boxFor(game) {
  return (game.dialogue && BOX_SIDES[game.dialogue.treeId]) || DIALOGUE_BOX;
}

export function choiceRects(game) {
  const line = currentLine(game);
  if (!line || !line.choices.length) return [];
  const box = boxFor(game);
  const top = DIALOGUE_BOX.bottom - 12 - line.choices.length * 38;
  return line.choices.map((c, i) => ({ index: i, x: box.x + 160, y: top + i * 38, w: box.w - 176, h: 34 }));
}

function boxFrame(ctx, y, h, box = DIALOGUE_BOX) {
  fillRoundRect(ctx, box.x, y, box.w, h, 16, 'rgba(18,14,26,0.93)', PALETTE.gold, 3);
}

function nameTag(ctx, name, x, y) {
  ctx.font = `bold 20px ${FONT_UI}`;
  const w = ctx.measureText(name).width + 28;
  fillRoundRect(ctx, x, y, w, 32, 10, PALETTE.gold, '#3a2a1a', 2);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText(name, x + 14, y + 23);
}

export function drawDialogue(ctx, game, t) {
  const line = currentLine(game);
  if (!line) return;
  const box = boxFor(game);
  ctx.font = `21px ${FONT_UI}`;
  const textLines = wrapLines(ctx, line.text, box.w - 186);
  const choices = choiceRects(game);
  const textH = textLines.length * 29;
  const h = Math.max(132, 46 + textH + (choices.length ? choices.length * 38 + 14 : 30));
  const y = DIALOGUE_BOX.bottom - h;
  boxFrame(ctx, y, h, box);
  drawPortrait(ctx, line.who, box.x + 18, y + 20, 120, t, game.state.flags);
  nameTag(ctx, speakerName(line.who).toUpperCase(), box.x + 160, y - 14);
  ctx.font = `21px ${FONT_UI}`;
  ctx.fillStyle = PALETTE.text;
  textLines.forEach((l, i) => ctx.fillText(l, box.x + 162, y + 46 + i * 29));
  if (!choices.length) {
    ctx.font = `bold 15px ${FONT_UI}`;
    ctx.fillStyle = PALETTE.muted;
    const blink = Math.sin(t * 5) > -0.3 ? 'click or Space to continue >' : '';
    ctx.fillText(blink, box.x + box.w - 250, y + h - 14);
    return;
  }
  const hover = game.dialogue.choiceHover;
  for (const r of choices) {
    const c = line.choices[r.index];
    const on = r.index === hover;
    fillRoundRect(ctx, r.x, r.y, r.w, r.h, 8, on ? 'rgba(242,193,78,0.95)' : 'rgba(60,48,74,0.9)', on ? '#fff3c4' : '#6a5a7a', 2);
    ctx.font = `bold 19px ${FONT_UI}`;
    ctx.fillStyle = on ? PALETTE.ink : PALETTE.gold;
    ctx.fillText(`${r.index + 1}.`, r.x + 12, r.y + 24);
    ctx.fillStyle = on ? PALETTE.ink : PALETTE.text;
    ctx.font = `19px ${FONT_UI}`;
    ctx.fillText(c.text, r.x + 44, r.y + 24);
  }
}

export function drawNarration(ctx, game, t) {
  const n = game.ui.narration;
  if (!n || t > n.until) return;
  ctx.font = `21px ${FONT_UI}`;
  const lines = wrapLines(ctx, n.text, DIALOGUE_BOX.w - 140).slice(0, 3);
  const h = 40 + lines.length * 28;
  const y = DIALOGUE_BOX.bottom - h;
  boxFrame(ctx, y, h);
  drawPortrait(ctx, n.who, DIALOGUE_BOX.x + 14, y + (h - 88) / 2, 88, t, game.state.flags);
  nameTag(ctx, speakerName(n.who).toUpperCase(), DIALOGUE_BOX.x + 118, y - 14);
  ctx.font = `21px ${FONT_UI}`;
  ctx.fillStyle = PALETTE.text;
  lines.forEach((l, i) => ctx.fillText(l, DIALOGUE_BOX.x + 120, y + 42 + i * 28));
}
