// The game object: screens (title, play, ending), per-frame update, and the full frame render order.
import { createSaveState } from './state.js';
import { createWalker, updateWalker } from '../world/walker.js';
import { enterRoom, ROOMS } from '../world/rooms.js';
import { hotspotAt, drawHotspotHighlights } from '../world/hotspots.js';
import { drawRoomScene } from '../world/sceneRenderer.js';
import { verbSentence } from '../systems/interactions.js';
import { itemName } from '../systems/inventory.js';
import { loadGame, hasSavedGame, saveGame, clearSavedGame } from '../systems/save.js';
import { drawHud } from '../ui/hud.js';
import { drawControlPanel } from '../ui/controlPanel.js';
import { drawDialogue, drawNarration } from '../ui/dialogueBox.js';
import { drawJournal } from '../ui/journalPanel.js';
import { drawToast, drawChapterCard, drawCursorLabel, drawPointer } from '../ui/overlays.js';
import { drawTitleScreen } from '../ui/titleScreen.js';
import { drawEndingScreen } from '../ui/endingScreen.js';
import { drawPauseMenu } from '../ui/pauseMenu.js';
import { SCENE_H } from './config.js';
import { playSfx } from '../audio/synth.js';

export function createGame(canvas) {
  return {
    canvas,
    ctx: canvas.getContext('2d'),
    screen: 'title',
    state: createSaveState(),
    walker: createWalker(),
    dialogue: null,
    pendingEnding: 0,
    time: 0,
    frozen: false,
    hasSave: hasSavedGame(),
    ui: freshUi(),
  };
}

function freshUi() {
  return {
    verb: null,
    selectedItem: null,
    hover: null,
    hoverItem: null,
    focusIndex: -1,
    revealAll: false,
    journalOpen: false,
    menuOpen: false,
    menuIndex: 0,
    titleIndex: 0,
    showControls: false,
    mouse: { x: 640, y: 300, inside: false },
    cursorText: '',
    narration: null,
    toast: null,
    chapter: null,
    chapterPinned: false,
  };
}

export function startNewGame(game) {
  clearSavedGame();
  game.state = createSaveState();
  game.dialogue = null;
  game.pendingEnding = 0;
  game.ui = { ...freshUi(), mouse: game.ui.mouse };
  game.screen = 'play';
  game.state.roomsSeen = {};
  enterRoom(game, 'square', 'default');
}

export function continueGame(game) {
  const saved = loadGame();
  if (!saved) return startNewGame(game);
  game.state = saved;
  game.dialogue = null;
  game.ui = { ...freshUi(), mouse: game.ui.mouse };
  game.screen = 'play';
  const spawn = ROOMS[saved.room].spawns.default;
  game.walker.x = saved.px ?? spawn.x;
  game.walker.y = saved.py ?? spawn.y;
  game.walker.target = null;
}

export function returnToTitle(game) {
  saveGame(game.state);
  game.hasSave = hasSavedGame();
  game.screen = 'title';
  game.ui.menuOpen = false;
  game.ui.titleIndex = 0;
}

function effectiveVerb(game, hotspot) {
  if (game.ui.selectedItem) return 'use';
  return game.ui.verb || hotspot.verb || 'look';
}

export function hoverSentence(game, hotspot) {
  if (hotspot.exit && !game.ui.selectedItem && game.ui.verb !== 'look') return `Go: ${hotspot.name}`;
  return verbSentence(effectiveVerb(game, hotspot), hotspot.name, game.ui.selectedItem);
}

export { effectiveVerb };

function refreshCursorText(game) {
  const ui = game.ui;
  if (game.dialogue || ui.menuOpen || !ui.mouse.inside) {
    ui.cursorText = '';
    return;
  }
  const { x, y } = ui.mouse;
  if (y < SCENE_H) {
    const h = hotspotAt(game, x, y);
    if (ui.focusIndex < 0 || h) ui.hover = h;
    ui.cursorText = ui.hover ? hoverSentence(game, ui.hover) : ui.selectedItem ? `Use ${itemName(ui.selectedItem)} with ...` : '';
  } else {
    ui.hover = null;
    const held = ui.selectedItem;
    const over = ui.hoverItem;
    if (over && held && over !== held) ui.cursorText = `Use ${itemName(held)} with ${itemName(over)}`;
    else if (over) ui.cursorText = ui.verb === 'look' ? `Look at ${itemName(over)}` : `Pick up ${itemName(over)} to use`;
    else ui.cursorText = '';
  }
}

export function updateGame(game, dt) {
  game.time += dt;
  if (game.screen !== 'play' || game.frozen) return;
  if (!game.ui.menuOpen) game.state.elapsed += dt;
  updateWalker(game, dt);
  game.state.px = game.walker.x;
  game.state.py = game.walker.y;
  game.state.facing = game.walker.facing;
  refreshCursorText(game);
  if (game.pendingEnding > 0) {
    game.pendingEnding -= dt;
    if (game.pendingEnding <= 0) {
      game.pendingEnding = 0;
      game.screen = 'ending';
      clearSavedGame();
      game.hasSave = false;
      playSfx('sunrise');
    }
  }
}

export function renderGame(game) {
  const ctx = game.ctx;
  const t = game.time;
  ctx.clearRect(0, 0, 1280, 720);
  if (game.screen === 'title') return drawTitleScreen(ctx, game, t);
  if (game.screen === 'ending') return drawEndingScreen(ctx, game, t);
  drawRoomScene(ctx, game, t);
  drawHotspotHighlights(ctx, game, t);
  drawHud(ctx, game);
  if (game.ui.journalOpen) drawJournal(ctx, game);
  drawChapterCard(ctx, game, t, game.ui.chapterPinned);
  drawToast(ctx, game, t);
  if (game.dialogue) drawDialogue(ctx, game, t);
  else drawNarration(ctx, game, t);
  drawControlPanel(ctx, game);
  if (game.ui.menuOpen) drawPauseMenu(ctx, game);
  drawCursorLabel(ctx, game);
  drawPointer(ctx, game);
}
