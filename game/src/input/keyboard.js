// Keyboard input: verb hotkeys, hotspot cycling, panels, dialogue choices, menus and arrow-key walking.
import { VERBS } from '../core/config.js';
import { startNewGame } from '../core/game.js';
import { cycleHotspotFocus } from '../world/hotspots.js';
import { walkTo } from '../world/walker.js';
import { advanceDialogue, chooseDialogueOption, currentLine } from '../systems/dialogue.js';
import { unlockAudio, toggleMute } from '../audio/synth.js';
import {
  selectVerb, toggleJournal, togglePauseMenu, requestHint, cycleSatchelSelection,
  chooseTitleItem, choosePauseItem, actOnFocusedHotspot,
} from './commands.js';
import { titleMenuItems } from '../ui/titleScreen.js';
import { pauseMenuItems } from '../ui/pauseMenu.js';

const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1] };

function onTitleKey(game, key) {
  const items = titleMenuItems(game);
  if (key === 'ArrowDown') game.ui.titleIndex = (game.ui.titleIndex + 1) % items.length;
  else if (key === 'ArrowUp') game.ui.titleIndex = (game.ui.titleIndex + items.length - 1) % items.length;
  else if (key === 'Enter' || key === ' ') chooseTitleItem(game, items[game.ui.titleIndex].id);
}

function onPauseKey(game, key) {
  const items = pauseMenuItems();
  if (key === 'ArrowDown') game.ui.menuIndex = (game.ui.menuIndex + 1) % items.length;
  else if (key === 'ArrowUp') game.ui.menuIndex = (game.ui.menuIndex + items.length - 1) % items.length;
  else if (key === 'Enter' || key === ' ') choosePauseItem(game, items[game.ui.menuIndex].id);
  else if (key === 'Escape') togglePauseMenu(game);
}

function onDialogueKey(game, key) {
  const line = currentLine(game);
  if (!line) return;
  if (key === 'Escape') game.dialogue = null;
  else if (line.choices.length) {
    const n = Number(key);
    if (n >= 1 && n <= line.choices.length) chooseDialogueOption(game, n - 1);
    if (key === 'ArrowDown') game.dialogue.choiceHover = (game.dialogue.choiceHover + 1) % line.choices.length;
    if (key === 'ArrowUp') game.dialogue.choiceHover = (game.dialogue.choiceHover + line.choices.length - 1) % line.choices.length;
    if ((key === 'Enter' || key === ' ') && game.dialogue.choiceHover >= 0) chooseDialogueOption(game, game.dialogue.choiceHover);
  } else if (key === 'Enter' || key === ' ') advanceDialogue(game);
}

function onPlayKey(game, key, event) {
  const verb = VERBS.find((v) => v.key === key);
  if (verb) return selectVerb(game, verb.id);
  if (key === 'Tab') {
    event.preventDefault();
    cycleHotspotFocus(game, event.shiftKey ? -1 : 1);
    return;
  }
  if (key === 'Enter') return actOnFocusedHotspot(game);
  if (key === ' ') {
    event.preventDefault();
    game.ui.revealAll = true;
    return;
  }
  const lower = key.length === 1 ? key.toLowerCase() : key;
  if (lower === 'i') return cycleSatchelSelection(game);
  if (lower === 'j') return toggleJournal(game);
  if (lower === 'h') return requestHint(game);
  if (lower === 'm') return toggleMute();
  if (key === 'Escape') return togglePauseMenu(game);
  const dir = ARROWS[key] || ARROWS[lower];
  if (dir) {
    event.preventDefault();
    walkTo(game, game.walker.x + dir[0] * 90, game.walker.y + dir[1] * 40);
  }
}

export function bindKeyboard(game) {
  window.addEventListener('keydown', (event) => {
    unlockAudio();
    const key = event.key;
    if (key === 'Tab' || key === ' ') event.preventDefault();
    if (game.screen === 'title') return onTitleKey(game, key);
    if (game.screen === 'ending') {
      if (key === 'r' || key === 'R' || key === 'Enter') startNewGame(game);
      return;
    }
    if (game.ui.menuOpen) return onPauseKey(game, key);
    if (game.dialogue) return onDialogueKey(game, key);
    onPlayKey(game, key, event);
  });
  window.addEventListener('keyup', (event) => {
    if (event.key === ' ') game.ui.revealAll = false;
  });
}
