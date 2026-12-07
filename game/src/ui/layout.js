// Fixed rectangles of the bottom control panel, shared by drawing and click handling.
import { VERBS } from '../core/config.js';

export const PANEL_Y = 560;

export const VERB_BUTTONS = VERBS.map((v, i) => ({
  ...v,
  x: 14 + (i % 2) * 162,
  y: 572 + Math.floor(i / 2) * 74,
  w: 154,
  h: 66,
}));

export const SLOT_SIZE = 74;
export const INVENTORY_SLOTS = Array.from({ length: 8 }, (_, i) => ({ index: i, x: 352 + i * 82, y: 610, w: SLOT_SIZE, h: SLOT_SIZE }));

export const SIDE_BUTTONS = [
  { id: 'journal', label: 'Journal', key: 'J', x: 1018, y: 570, w: 248, h: 44 },
  { id: 'hint', label: 'Hint', key: 'H', x: 1018, y: 620, w: 248, h: 44 },
  { id: 'menu', label: 'Menu', key: 'Esc', x: 1018, y: 670, w: 248, h: 44 },
];

export function inside(r, x, y) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
