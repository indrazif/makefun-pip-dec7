// Ending screen: sunrise over the cleared valley, the villagers' festival, and the run's statistics.
import { FONT_UI, FONT_TITLE, PALETTE, MAX_SCORE, CHERRY_TOTAL } from '../core/config.js';
import { verticalGradient, mountainRidge, radialGlow, fillRoundRect, coffeeBush, hangingLamp } from '../paint/brush.js';
import { drawAyu, drawDarto, drawBuSari, drawBimo, drawGoat } from '../paint/characters.js';
import { drawItemIcon } from '../paint/items.js';
import { outlinedText, formatClock } from './text.js';
import { objectivesDone, OBJECTIVES } from '../systems/journal.js';

export const RESTART_BUTTON = { x: 820, y: 600, w: 300, h: 60 };

function rankTitle(s) {
  if (s.score >= MAX_SCORE && s.hintsUsed === 0) return 'Master Roaster';
  if (s.score >= 130) return 'Fog Walker';
  if (s.score >= 100) return 'Trusted Courier';
  return 'Brave Apprentice';
}

function paintSunrise(ctx, t) {
  verticalGradient(ctx, 0, 0, 1280, 720, [[0, '#4a6aa6'], [0.45, '#f0b48a'], [0.7, '#ffd890'], [1, '#6a8a4a']]);
  radialGlow(ctx, 640, 380, 420, 'rgba(255,230,160,0.9)', 0.8);
  ctx.fillStyle = '#fff2c0';
  ctx.beginPath();
  ctx.arc(640, 380, 70, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,190,0.35)';
  ctx.lineWidth = 6;
  for (let i = 0; i < 12; i++) {
    const a = Math.PI + (i / 11) * Math.PI + Math.sin(t * 0.5) * 0.02;
    ctx.beginPath();
    ctx.moveTo(640 + Math.cos(a) * 90, 380 + Math.sin(a) * 90);
    ctx.lineTo(640 + Math.cos(a) * 400, 380 + Math.sin(a) * 400);
    ctx.stroke();
  }
  mountainRidge(ctx, 71, 400, 90, 260, '#7a7aa0');
  mountainRidge(ctx, 72, 460, 70, 200, '#4a6a5a');
  ctx.fillStyle = '#3e6a3a';
  ctx.fillRect(0, 520, 1280, 200);
  for (let i = 0; i < 16; i++) coffeeBush(ctx, 20 + i * 84, 560, 80, 300 + i, '#2e5a32', '#d93a3a');
  for (let i = 0; i < 6; i++) hangingLamp(ctx, 120 + i * 210, 470, 0.25, i % 2 ? '#ff7a5a' : '#ffd060');
}

export function drawEndingScreen(ctx, game, t) {
  const s = game.state;
  paintSunrise(ctx, t);
  drawBuSari(ctx, 150, 690, 1.1, t);
  drawDarto(ctx, 320, 690, 1.1, t, true);
  drawAyu(ctx, 480, 690, 1.25, -1, 0, t);
  drawBimo(ctx, 600, 690, 1, t, true);
  drawGoat(ctx, 680, 690, 0.9, t);

  ctx.textAlign = 'center';
  ctx.font = `bold 76px ${FONT_TITLE}`;
  outlinedText(ctx, 'THE FOG LIFTS', 640, 110, PALETTE.gold, '#2a1a0a', 10);
  ctx.font = `bold 26px ${FONT_UI}`;
  outlinedText(ctx, 'The Harvest Roast begins at dawn. Kopi Hill drinks together.', 640, 156, PALETTE.text, '#1a1020', 6);
  ctx.textAlign = 'left';

  const px = 790;
  const py = 196;
  fillRoundRect(ctx, px, py, 460, 480, 18, 'rgba(22,19,31,0.9)', PALETTE.gold, 4);
  ctx.font = `bold 30px ${FONT_TITLE}`;
  ctx.fillStyle = PALETTE.gold;
  ctx.fillText('Journey Complete', px + 28, py + 46);
  ctx.font = `bold 20px ${FONT_UI}`;
  ctx.fillStyle = PALETTE.accent;
  ctx.fillText(`Rank: ${rankTitle(s)}`, px + 28, py + 80);
  const rows = [
    ['Score', `${s.score} / ${MAX_SCORE}`],
    ['Time', formatClock(s.elapsed)],
    ['Hints used', String(s.hintsUsed)],
    ['Golden cherries', `${s.cherries} / ${CHERRY_TOTAL}`],
    ['Objectives', `${objectivesDone(s)} / ${OBJECTIVES.length}`],
    ['Choices made', String(s.choicesMade)],
  ];
  rows.forEach(([k, v], i) => {
    const y = py + 124 + i * 44;
    ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.08)';
    ctx.fillRect(px + 20, y - 28, 420, 40);
    ctx.font = `22px ${FONT_UI}`;
    ctx.fillStyle = PALETTE.muted;
    ctx.fillText(k, px + 32, y);
    ctx.font = `bold 24px ${FONT_UI}`;
    ctx.fillStyle = PALETTE.text;
    ctx.textAlign = 'right';
    ctx.fillText(v, px + 428, y);
    ctx.textAlign = 'left';
  });
  for (let i = 0; i < CHERRY_TOTAL; i++) {
    ctx.globalAlpha = i < s.cherries ? 1 : 0.25;
    drawItemIcon(ctx, 'cherry', px + 330 + i * 40, py + 74, 40);
  }
  ctx.globalAlpha = 1;
  const b = RESTART_BUTTON;
  fillRoundRect(ctx, b.x, b.y, b.w, b.h, 14, PALETTE.gold, '#fff3c4', 3);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 26px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.fillText('Play Again  [R]', b.x + b.w / 2, b.y + 39);
  ctx.textAlign = 'left';
}
