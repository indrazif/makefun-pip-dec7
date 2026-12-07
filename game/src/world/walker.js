// Ayu's walking: point-to-point movement clamped to the room's floor band, with a callback on arrival.
import { currentRoom } from './rooms.js';
import { playSfx } from '../audio/synth.js';

const SPEED = 330;

export function createWalker() {
  return { x: 760, y: 500, target: null, onArrive: null, facing: 1, phase: 0 };
}

export function clampToFloor(room, x, y) {
  const f = room.walk;
  return { x: Math.min(f.x1, Math.max(f.x0, x)), y: Math.min(f.y1, Math.max(f.y0, y)) };
}

export function walkTo(game, x, y, onArrive = null) {
  const p = clampToFloor(currentRoom(game), x, y);
  game.walker.target = p;
  game.walker.onArrive = onArrive;
}

export function updateWalker(game, dt) {
  const w = game.walker;
  if (!w.target) {
    w.phase = 0;
    return;
  }
  const dx = w.target.x - w.x;
  const dy = w.target.y - w.y;
  const dist = Math.hypot(dx, dy);
  const step = SPEED * dt;
  if (dist <= step) {
    w.x = w.target.x;
    w.y = w.target.y;
    w.target = null;
    const done = w.onArrive;
    w.onArrive = null;
    if (done) done();
    return;
  }
  w.x += (dx / dist) * step;
  w.y += (dy / dist) * step;
  if (Math.abs(dx) > 2) w.facing = dx > 0 ? 1 : -1;
  const before = Math.floor(w.phase / Math.PI);
  w.phase += dt * 11;
  if (Math.floor(w.phase / Math.PI) !== before) playSfx('step');
}

export function depthScale(room, y) {
  const f = room.walk;
  const u = (y - f.y0) / Math.max(1, f.y1 - f.y0);
  return 0.86 + u * 0.22;
}
