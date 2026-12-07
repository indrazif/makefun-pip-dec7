// Mouse input: maps CSS pixels to the 1280x720 canvas and forwards clicks and hover.
import { handlePrimaryClick, handleSecondaryClick, updatePointerHover } from './commands.js';
import { unlockAudio } from '../audio/synth.js';

function toCanvas(canvas, event) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - r.left) / r.width) * canvas.width,
    y: ((event.clientY - r.top) / r.height) * canvas.height,
  };
}

export function bindMouse(game) {
  const canvas = game.canvas;
  canvas.addEventListener('mousemove', (e) => {
    const p = toCanvas(canvas, e);
    updatePointerHover(game, p.x, p.y);
  });
  canvas.addEventListener('mouseleave', () => {
    game.ui.mouse.inside = false;
  });
  canvas.addEventListener('mousedown', (e) => {
    unlockAudio();
    canvas.focus();
    const p = toCanvas(canvas, e);
    updatePointerHover(game, p.x, p.y);
    if (e.button === 2) handleSecondaryClick(game, p.x, p.y);
    else if (e.button === 0) handlePrimaryClick(game, p.x, p.y);
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
}
