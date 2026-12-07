// Room registry and room transitions (spawn point, first-visit chapter card, autosave).
import { square } from '../scenes/square.js';
import { roastery } from '../scenes/roastery.js';
import { ravine } from '../scenes/ravine.js';
import { hilltop } from '../scenes/hilltop.js';
import { ROOM_ORDER } from '../core/config.js';
import { saveGame } from '../systems/save.js';
import { playSfx } from '../audio/synth.js';

export const ROOMS = { square, roastery, ravine, hilltop };

export function currentRoom(game) {
  return ROOMS[game.state.room];
}

export function chapterNumber(roomId) {
  return ROOM_ORDER.indexOf(roomId) + 1;
}

export function enterRoom(game, roomId, fromId = 'default') {
  const room = ROOMS[roomId];
  const spawn = room.spawns[fromId] || room.spawns.default;
  const firstVisit = !game.state.roomsSeen[roomId];
  game.state.room = roomId;
  game.state.roomsSeen[roomId] = true;
  game.walker.x = spawn.x;
  game.walker.y = spawn.y;
  game.walker.target = null;
  game.walker.onArrive = null;
  game.ui.focusIndex = -1;
  game.ui.hover = null;
  if (firstVisit || fromId === 'default') showChapterCard(game, roomId);
  playSfx('step');
  saveGame(game.state);
}

export function showChapterCard(game, roomId) {
  game.ui.chapter = { roomId, born: game.time, until: game.time + 3.5 };
}
