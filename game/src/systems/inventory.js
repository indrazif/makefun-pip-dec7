// Ayu's satchel: adding, removing, selecting and combining carried items.
import { ITEMS, COMBINE_QUIPS, recipeFor } from '../data/items.js';
import { say } from './feedback.js';
import { playSfx } from '../audio/synth.js';
import { PUZZLE_SOLVERS } from './puzzles.js';

export function hasItem(game, id) {
  return game.state.inv.includes(id);
}

export function addItem(game, id) {
  if (!hasItem(game, id)) game.state.inv.push(id);
  playSfx('pickup');
}

export function removeItem(game, id) {
  game.state.inv = game.state.inv.filter((x) => x !== id);
  if (game.ui.selectedItem === id) game.ui.selectedItem = null;
}

export function itemName(id) {
  return ITEMS[id] ? ITEMS[id].name : id;
}

export function describeItem(game, id) {
  const base = ITEMS[id] ? ITEMS[id].desc : 'Hm.';
  const extra = id === 'cherry' ? ` (${game.state.cherries} found)` : '';
  say(game, base + extra);
}

export function selectItem(game, id) {
  game.ui.selectedItem = game.ui.selectedItem === id ? null : id;
  game.ui.verb = 'use';
  playSfx('click');
}

export function combineItems(game, a, b) {
  game.ui.selectedItem = null;
  if (a === b) {
    say(game, 'Combining something with itself. Very philosophical. Very useless.');
    return false;
  }
  const solver = recipeFor(a, b);
  if (solver && PUZZLE_SOLVERS[solver]) {
    PUZZLE_SOLVERS[solver](game);
    return true;
  }
  playSfx('fail');
  say(game, COMBINE_QUIPS[(a.length + b.length) % COMBINE_QUIPS.length]);
  return false;
}
