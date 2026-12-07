// Deterministic screenshot states, selected with ?shot=cover|combine|dialogue|ending.
// Each builds a believable mid-game save, freezes animation time and draws one still frame.
import { createSaveState } from './core/state.js';
import { SCORE_TABLE } from './systems/score.js';
import { ROOMS } from './world/rooms.js';

function stateWith(room, flags, inv, extra = {}) {
  const s = createSaveState();
  s.room = room;
  for (const f of flags) s.flags[f] = true;
  s.inv = inv;
  Object.assign(s, extra);
  for (const key of extra.awards || []) {
    s.awarded[key] = true;
    s.score += SCORE_TABLE[key.startsWith('cherry') ? 'cherry' : key] || 0;
  }
  delete s.awards;
  return s;
}

const SHOTS = {
  cover(game) {
    game.state = stateWith('square', ['metSari', 'gotMatches', 'heardMap', 'mapWestTaken', 'ropeTaken', 'cherry_cat'], ['matches', 'mapWest', 'rope', 'cherry'], {
      cherries: 1,
      elapsed: 263,
      roomsSeen: { square: true, roastery: true },
      awards: ['meetSari', 'gotMatches', 'mapWest', 'rope', 'cherry_cat'],
    });
    game.walker.x = 905;
    game.walker.y = 532;
    game.walker.facing = -1;
    game.ui.revealAll = true;
    game.ui.journalOpen = true;
    game.ui.chapter = { roomId: 'square', born: 0, until: 0 };
    game.ui.chapterPinned = true;
    game.dialogue = { treeId: 'sari', nodeId: 'help', choiceHover: -1 };
    game.ui.verb = 'talk';
    game.ui.mouse = { x: 318, y: 318, inside: true };
    game.ui.hover = null;
    game.ui.cursorText = 'Talk to Bu Sari';
    game.ui.forceHover = 'busari';
    game.time = 2.2;
  },
  combine(game) {
    game.state = stateWith('roastery', ['metSari', 'gotMatches', 'mapWestTaken', 'ropeTaken', 'keyFound', 'shedOpen', 'suppliesTaken', 'cherry_cat', 'cherry_rack'],
      ['matches', 'mapWest', 'rope', 'oilLamp', 'mapEast', 'cherry'], {
        cherries: 2,
        elapsed: 498,
        roomsSeen: { square: true, roastery: true },
        awards: ['meetSari', 'gotMatches', 'mapWest', 'rope', 'brassKey', 'shedOpen', 'shedSupplies', 'cherry_cat', 'cherry_rack'],
      });
    game.walker.x = 1000;
    game.walker.y = 500;
    game.walker.facing = -1;
    game.ui.revealAll = true;
    game.ui.verb = 'use';
    game.ui.selectedItem = 'oilLamp';
    game.ui.hoverItem = 'matches';
    game.ui.mouse = { x: 392, y: 650, inside: true };
    game.ui.cursorText = 'Use Oil Lamp with Matches';
    game.ui.narration = { who: 'ayu', text: "Darto's oil lamp, full of oil but cold. One of Bu Sari's matches should wake it up.", until: 99 };
    game.ui.toast = { title: 'Shed unlocked!', detail: '+10 points  -  found Oil Lamp + Map Half (east)', born: 0, until: 99 };
    game.time = 3.1;
  },
  dialogue(game) {
    game.state = stateWith('ravine', ['metSari', 'gotMatches', 'mapWestTaken', 'ropeTaken', 'keyFound', 'shedOpen', 'suppliesTaken', 'lampLit', 'mapJoined', 'metBimo', 'sariFritters', 'cherry_cat', 'cherry_rack'],
      ['matches', 'rope', 'litLamp', 'trailMap', 'cherry'], {
        cherries: 2,
        elapsed: 742,
        hintsUsed: 1,
        roomsSeen: { square: true, roastery: true, ravine: true },
        awards: ['meetSari', 'gotMatches', 'mapWest', 'rope', 'brassKey', 'shedOpen', 'shedSupplies', 'lampLit', 'mapJoined', 'metBimo', 'cherry_cat', 'cherry_rack'],
      });
    game.walker.x = 360;
    game.walker.y = 530;
    game.walker.facing = -1;
    game.ui.journalOpen = false;
    game.dialogue = { treeId: 'bimo', nodeId: 'hub', choiceHover: 2 };
    game.ui.mouse = { x: 400, y: 470, inside: false };
    game.time = 4.4;
  },
  ending(game) {
    const all = ['meetSari', 'gotMatches', 'mapWest', 'rope', 'brassKey', 'shedOpen', 'shedSupplies', 'lampLit', 'mapJoined', 'metBimo', 'fogCleared', 'gotMallet', 'bridgeFixed', 'metDarto', 'knowsRhythm', 'ending', 'cherry_cat', 'cherry_rack', 'cherry_bamboo'];
    game.state = stateWith('hilltop', ['metSari', 'gotMatches', 'keyFound', 'shedOpen', 'lampLit', 'mapJoined', 'fogCleared', 'bridgeFixed', 'metDarto', 'ended', 'bimoBrave', 'dartoRelieved'], [], {
      cherries: 3,
      elapsed: 867,
      hintsUsed: 1,
      choicesMade: 17,
      roomsSeen: { square: true, roastery: true, ravine: true, hilltop: true },
      awards: all,
    });
    game.screen = 'ending';
    game.time = 5;
  },
};

export function shotNameFromUrl() {
  return new URLSearchParams(location.search).get('shot');
}

export function applyShot(game, name) {
  const build = SHOTS[name];
  if (!build) return false;
  game.screen = 'play';
  build(game);
  if (game.ui.forceHover) game.ui.hover = ROOMS[game.state.room].hotspots.find((h) => h.id === game.ui.forceHover) || null;
  game.frozen = true;
  document.body.dataset.shot = name;
  return true;
}
