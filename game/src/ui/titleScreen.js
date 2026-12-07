// Title screen: a painted misty panorama, the game logo and the New Game / Continue / Controls menu.
import { FONT_UI, FONT_TITLE, PALETTE } from '../core/config.js';
import { verticalGradient, mountainRidge, starField, fogBand, fillRoundRect, coffeeBush, radialGlow } from '../paint/brush.js';
import { drawAyu } from '../paint/characters.js';
import { outlinedText } from './text.js';

export function titleMenuItems(game) {
  const items = [{ id: 'new', label: 'New Game' }];
  if (game.hasSave) items.unshift({ id: 'continue', label: 'Continue' });
  items.push({ id: 'controls', label: game.ui.showControls ? 'Hide Controls' : 'Controls' });
  return items.map((it, i) => ({ ...it, x: 120, y: 360 + i * 70, w: 300, h: 56 }));
}

export function drawTitleScreen(ctx, game, t) {
  verticalGradient(ctx, 0, 0, 1280, 720, [[0, '#121838'], [0.5, '#3a4a7e'], [0.8, '#b07a86'], [1, '#e8a87a']]);
  starField(ctx, 9, 160, 1280, 300, 0.9);
  mountainRidge(ctx, 61, 420, 160, 300, '#3d4874');
  mountainRidge(ctx, 62, 500, 110, 200, '#2a3456');
  fogBand(ctx, t, 430, 120, 0.35, 10, 31);
  mountainRidge(ctx, 63, 600, 80, 160, '#18203a');
  for (let i = 0; i < 9; i++) coffeeBush(ctx, 560 + i * 80, 650, 80, 200 + i, '#16301e', '#8a2228');
  radialGlow(ctx, 900, 600, 160, 'rgba(255,190,100,0.8)', 0.35);
  drawAyu(ctx, 900, 690, 1.5, -1, 0, t);
  fogBand(ctx, t, 640, 80, 0.25, 16, 32);

  ctx.textAlign = 'left';
  ctx.font = `bold 92px ${FONT_TITLE}`;
  outlinedText(ctx, 'The Fog of', 110, 170, PALETTE.text, '#1a1020', 10);
  outlinedText(ctx, 'Kopi Hill', 110, 270, PALETTE.gold, '#2a1a0a', 10);
  ctx.font = `bold 22px ${FONT_UI}`;
  outlinedText(ctx, 'A point and click mystery in a Javanese coffee village', 116, 318, PALETTE.mist, '#1a1020', 5);

  const items = titleMenuItems(game);
  items.forEach((it, i) => {
    const on = game.ui.titleIndex === i;
    fillRoundRect(ctx, it.x, it.y, it.w, it.h, 14, on ? PALETTE.gold : 'rgba(22,19,31,0.85)', on ? '#fff3c4' : PALETTE.panelEdge, 3);
    ctx.fillStyle = on ? PALETTE.ink : PALETTE.text;
    ctx.font = `bold 26px ${FONT_UI}`;
    ctx.fillText(it.label, it.x + 28, it.y + 37);
  });

  if (game.ui.showControls) drawControlsCard(ctx);
  ctx.font = `15px ${FONT_UI}`;
  ctx.fillStyle = 'rgba(246,239,224,0.7)';
  ctx.fillText('Enter / click to choose  -  Up/Down to move', 120, 700);
}

function drawControlsCard(ctx) {
  const x = 470;
  const y = 350;
  fillRoundRect(ctx, x, y, 380, 250, 14, 'rgba(22,19,31,0.92)', PALETTE.gold, 3);
  const rows = [
    ['Click', 'walk / act with verb'],
    ['Right-click', 'look'],
    ['1 2 3 4', 'Look Take Use Talk'],
    ['Tab', 'cycle hotspots'],
    ['Space', 'reveal all hotspots'],
    ['I / J / H', 'satchel / journal / hint'],
    ['Esc', 'menu, save, mute'],
  ];
  rows.forEach(([k, v], i) => {
    ctx.font = `bold 17px ${FONT_UI}`;
    ctx.fillStyle = PALETTE.gold;
    ctx.fillText(k, x + 20, y + 38 + i * 31);
    ctx.font = `17px ${FONT_UI}`;
    ctx.fillStyle = PALETTE.text;
    ctx.fillText(v, x + 150, y + 38 + i * 31);
  });
}
