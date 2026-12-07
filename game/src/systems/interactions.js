// Verb resolution: walks Ayu to a hotspot, then runs its handler or a fitting fallback line.
import { say } from './feedback.js';
import { combineItems, describeItem, itemName } from './inventory.js';
import { walkTo } from '../world/walker.js';
import { enterRoom } from '../world/rooms.js';
import { playSfx } from '../audio/synth.js';
import { saveGame } from './save.js';

const FALLBACKS = {
  look: (h) => `Just ${h.name.toLowerCase()}. Nothing more to it.`,
  take: () => 'That will not fit in my satchel, and it is not mine anyway.',
  use: (h, item) => (item ? `Using ${itemName(item)} on that does nothing useful.` : 'I poke at it. Nothing happens.'),
  talk: () => 'It does not answer. Most things do not.',
};

export function verbSentence(verb, hotspotName, item) {
  if (verb === 'use' && item) return `Use ${itemName(item)} with ${hotspotName}`;
  if (verb === 'look') return `Look at ${hotspotName}`;
  if (verb === 'talk') return `Talk to ${hotspotName}`;
  if (verb === 'take') return `Take ${hotspotName}`;
  return `Use ${hotspotName}`;
}

export function actOnHotspot(game, verb, hotspot) {
  const item = verb === 'use' ? game.ui.selectedItem : null;
  game.ui.selectedItem = verb === 'use' ? null : game.ui.selectedItem;
  walkTo(game, hotspot.stand.x, hotspot.stand.y, () => runVerb(game, verb, hotspot, item));
}

export function runVerb(game, verb, hotspot, item) {
  game.state.actions += 1;
  game.walker.facing = hotspot.x + hotspot.w / 2 >= game.walker.x ? 1 : -1;
  if (hotspot.exit && verb !== 'look') return tryExit(game, hotspot);
  const handler = hotspot[verb];
  if (typeof handler === 'string') say(game, handler);
  else if (typeof handler === 'function') handler(game, item);
  else if (hotspot.exit) tryExit(game, hotspot);
  else say(game, FALLBACKS[verb](hotspot, item));
  saveGame(game.state);
}

export function tryExit(game, hotspot) {
  const reason = hotspot.blocked ? hotspot.blocked(game.state) : null;
  if (reason) {
    playSfx('fail');
    return say(game, reason);
  }
  const from = game.state.room;
  enterRoom(game, hotspot.exit, from);
}

export function actOnItem(game, verb, itemId) {
  if (verb === 'look') return describeItem(game, itemId);
  const held = game.ui.selectedItem;
  if (held && held !== itemId) return combineItems(game, held, itemId);
  if (verb === 'talk') return say(game, `Hello, ${itemName(itemId)}. It keeps its secrets.`);
  game.ui.verb = 'use';
  game.ui.selectedItem = held === itemId ? null : itemId;
  playSfx('click');
}
