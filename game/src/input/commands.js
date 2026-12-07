// Player commands shared by mouse and keyboard: verbs, panels, menus, scene and satchel clicks.
import { SCENE_H } from '../core/config.js';
import { startNewGame, continueGame, returnToTitle, effectiveVerb } from '../core/game.js';
import { hotspotAt, focusedHotspot } from '../world/hotspots.js';
import { walkTo } from '../world/walker.js';
import { actOnHotspot, actOnItem } from '../systems/interactions.js';
import { describeItem } from '../systems/inventory.js';
import { advanceDialogue, chooseDialogueOption } from '../systems/dialogue.js';
import { choiceRects } from '../ui/dialogueBox.js';
import { useHint } from '../systems/hints.js';
import { saveGame } from '../systems/save.js';
import { say } from '../systems/feedback.js';
import { playSfx, toggleMute } from '../audio/synth.js';
import { VERB_BUTTONS, INVENTORY_SLOTS, SIDE_BUTTONS, inside } from '../ui/layout.js';
import { titleMenuItems } from '../ui/titleScreen.js';
import { pauseMenuItems } from '../ui/pauseMenu.js';
import { RESTART_BUTTON } from '../ui/endingScreen.js';

export function selectVerb(game, verbId) {
  game.ui.verb = game.ui.verb === verbId ? null : verbId;
  if (verbId !== 'use') game.ui.selectedItem = null;
  playSfx('click');
}

export function toggleJournal(game) {
  game.ui.journalOpen = !game.ui.journalOpen;
  playSfx('click');
}

export function togglePauseMenu(game) {
  if (game.dialogue) {
    game.dialogue = null;
    return;
  }
  game.ui.menuOpen = !game.ui.menuOpen;
  game.ui.menuIndex = 0;
  playSfx('click');
}

export function requestHint(game) {
  useHint(game);
}

export function cycleSatchelSelection(game) {
  const inv = game.state.inv;
  if (!inv.length) return say(game, 'My satchel is empty, apart from crumbs.');
  const at = inv.indexOf(game.ui.selectedItem);
  const next = inv[(at + 1) % inv.length];
  game.ui.selectedItem = next;
  game.ui.verb = 'use';
  playSfx('click');
}

export function chooseTitleItem(game, id) {
  playSfx('click');
  if (id === 'continue') continueGame(game);
  else if (id === 'new') startNewGame(game);
  else if (id === 'controls') game.ui.showControls = !game.ui.showControls;
}

export function choosePauseItem(game, id) {
  playSfx('click');
  if (id === 'resume') game.ui.menuOpen = false;
  else if (id === 'save') {
    saveGame(game.state);
    game.ui.menuOpen = false;
    say(game, 'Progress saved. Grandmother would approve.');
  } else if (id === 'mute') toggleMute();
  else if (id === 'title') returnToTitle(game);
}

export function actOnFocusedHotspot(game) {
  const h = focusedHotspot(game);
  if (!h) return;
  actOnHotspot(game, effectiveVerb(game, h), h);
  game.ui.verb = null;
}

export function handlePrimaryClick(game, x, y) {
  const ui = game.ui;
  if (game.screen === 'title') {
    const hit = titleMenuItems(game).find((it) => inside(it, x, y));
    if (hit) chooseTitleItem(game, hit.id);
    return;
  }
  if (game.screen === 'ending') {
    if (inside(RESTART_BUTTON, x, y)) startNewGame(game);
    return;
  }
  if (ui.menuOpen) {
    const hit = pauseMenuItems().find((it) => inside(it, x, y));
    if (hit) choosePauseItem(game, hit.id);
    return;
  }
  if (game.dialogue) {
    const choice = choiceRects(game).find((r) => inside(r, x, y));
    if (choice) chooseDialogueOption(game, choice.index);
    else if (!choiceRects(game).length) advanceDialogue(game);
    return;
  }
  if (game.pendingEnding > 0) return;
  if (y < SCENE_H) return handleSceneClick(game, x, y);
  handlePanelClick(game, x, y);
}

function handleSceneClick(game, x, y) {
  const h = hotspotAt(game, x, y);
  game.ui.focusIndex = -1;
  if (h) {
    actOnHotspot(game, effectiveVerb(game, h), h);
    game.ui.verb = null;
    return;
  }
  walkTo(game, x, y);
}

function handlePanelClick(game, x, y) {
  const verb = VERB_BUTTONS.find((b) => inside(b, x, y));
  if (verb) return selectVerb(game, verb.id);
  const slot = INVENTORY_SLOTS.find((s) => inside(s, x, y));
  if (slot) {
    const id = game.state.inv[slot.index];
    if (id) actOnItem(game, game.ui.verb || 'use', id);
    if (game.ui.verb === 'look') game.ui.verb = null;
    return;
  }
  const side = SIDE_BUTTONS.find((b) => inside(b, x, y));
  if (!side) return;
  if (side.id === 'journal') toggleJournal(game);
  else if (side.id === 'hint') requestHint(game);
  else if (side.id === 'menu') togglePauseMenu(game);
}

export function handleSecondaryClick(game, x, y) {
  if (game.screen !== 'play' || game.dialogue || game.ui.menuOpen) return;
  if (y < SCENE_H) {
    const h = hotspotAt(game, x, y);
    if (h) actOnHotspot(game, 'look', h);
    else game.ui.selectedItem = null;
    return;
  }
  const slot = INVENTORY_SLOTS.find((s) => inside(s, x, y));
  const id = slot ? game.state.inv[slot.index] : null;
  if (id) describeItem(game, id);
  else game.ui.selectedItem = null;
}

export function updatePointerHover(game, x, y) {
  const ui = game.ui;
  ui.mouse.x = x;
  ui.mouse.y = y;
  ui.mouse.inside = true;
  const slot = y >= SCENE_H ? INVENTORY_SLOTS.find((s) => inside(s, x, y)) : null;
  ui.hoverItem = slot ? game.state.inv[slot.index] || null : null;
  if (y < SCENE_H && hotspotAt(game, x, y)) ui.focusIndex = -1;
  if (game.screen === 'title') {
    const i = titleMenuItems(game).findIndex((it) => inside(it, x, y));
    if (i >= 0) ui.titleIndex = i;
  }
  if (ui.menuOpen) {
    const i = pauseMenuItems().findIndex((it) => inside(it, x, y));
    if (i >= 0) ui.menuIndex = i;
  }
  if (game.dialogue) {
    const r = choiceRects(game).find((c) => inside(c, x, y));
    game.dialogue.choiceHover = r ? r.index : -1;
  }
}
