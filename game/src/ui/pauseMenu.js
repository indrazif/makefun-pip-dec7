// Pause menu (Esc): resume, save, mute, return to title.
import { FONT_UI, FONT_TITLE, PALETTE } from '../core/config.js';
import { fillRoundRect } from '../paint/brush.js';
import { isMuted } from '../audio/synth.js';

export function pauseMenuItems() {
  const labels = [
    { id: 'resume', label: 'Resume' },
    { id: 'save', label: 'Save Game' },
    { id: 'mute', label: isMuted() ? 'Sound: Off' : 'Sound: On' },
    { id: 'title', label: 'Quit to Title' },
  ];
  return labels.map((l, i) => ({ ...l, x: 490, y: 200 + i * 72, w: 300, h: 58 }));
}

export function drawPauseMenu(ctx, game) {
  ctx.fillStyle = 'rgba(8,6,14,0.66)';
  ctx.fillRect(0, 0, 1280, 560);
  fillRoundRect(ctx, 450, 110, 380, 410, 18, 'rgba(22,19,31,0.96)', PALETTE.gold, 3);
  ctx.font = `bold 36px ${FONT_TITLE}`;
  ctx.fillStyle = PALETTE.gold;
  ctx.textAlign = 'center';
  ctx.fillText('Paused', 640, 166);
  pauseMenuItems().forEach((it, i) => {
    const on = game.ui.menuIndex === i;
    fillRoundRect(ctx, it.x, it.y, it.w, it.h, 12, on ? PALETTE.gold : '#3a3046', on ? '#fff3c4' : PALETTE.panelEdge, 2);
    ctx.fillStyle = on ? PALETTE.ink : PALETTE.text;
    ctx.font = `bold 24px ${FONT_UI}`;
    ctx.fillText(it.label, 640, it.y + 38);
  });
  ctx.textAlign = 'left';
}
