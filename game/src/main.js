// Entry point: creates the game, wires input, runs the frame loop, and serves screenshot states.
import { createGame, updateGame, renderGame } from './core/game.js';
import { bindMouse } from './input/mouse.js';
import { bindKeyboard } from './input/keyboard.js';
import { applyShot, shotNameFromUrl } from './shots.js';

const canvas = document.getElementById('screen');
const game = createGame(canvas);
window.kopiHill = game;

const shot = shotNameFromUrl();
if (shot && applyShot(game, shot)) {
  renderGame(game);
  document.body.dataset.ready = '1';
} else {
  bindMouse(game);
  bindKeyboard(game);
  canvas.focus();
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    updateGame(game, dt);
    renderGame(game);
    document.body.dataset.ready = '1';
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
