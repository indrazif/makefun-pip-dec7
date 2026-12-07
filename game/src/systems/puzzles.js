// The puzzle chain. Each solver is one story beat; dialogue effects are routed here too.
import { setFlag } from '../core/state.js';
import { addItem, removeItem, hasItem } from './inventory.js';
import { say, toast } from './feedback.js';
import { awardOnce } from './score.js';
import { playSfx } from '../audio/synth.js';

const flags = (game) => game.state.flags;

export function takeMapFromBoard(game) {
  if (flags(game).mapWestTaken) return say(game, 'Only the festival poster is left: "HARVEST ROAST AT DAWN".');
  setFlag(game.state, 'mapWestTaken');
  addItem(game, 'mapWest');
  awardOnce(game, 'mapWest', 'Found: Map Half (west)');
  say(game, "Half a trail map, torn right through the ravine. Pak Darto's handwriting.");
}

export function takeRopeFromWell(game) {
  if (flags(game).ropeTaken) return say(game, 'The bucket sits on the rim now. It looks relieved.');
  setFlag(game.state, 'ropeTaken');
  addItem(game, 'rope');
  awardOnce(game, 'rope', 'Found: Well Rope');
  say(game, 'I unhook the bucket and coil the rope. Sorry, well.');
}

export function digKeyFromSacks(game) {
  if (flags(game).keyFound) return say(game, 'Green beans all the way down. I already found the treasure.');
  if (!flags(game).gotMatches) return say(game, 'Sacks of green coffee. Heavy, dusty, and probably not hiding anything. Probably.');
  setFlag(game.state, 'keyFound');
  addItem(game, 'brassKey');
  awardOnce(game, 'brassKey', 'Found: Brass Key');
  say(game, "Elbow-deep in beans... got it! A brass key, right where Bu Sari said only a roaster would dig.");
}

export function unlockShed(game) {
  if (flags(game).shedOpen) return say(game, 'The shed is already open.');
  setFlag(game.state, 'shedOpen');
  removeItem(game, 'brassKey');
  playSfx('door');
  awardOnce(game, 'shedOpen', 'Shed unlocked!');
  say(game, 'The padlock clunks open. Shelves of tins, a lamp, and paper.');
}

export function takeShedSupplies(game) {
  if (!flags(game).shedOpen) return say(game, 'Locked tight. A brass padlock, polished by worry.');
  if (flags(game).suppliesTaken) return say(game, 'Empty shelves and the smell of a hundred roasts.');
  setFlag(game.state, 'suppliesTaken');
  addItem(game, 'oilLamp');
  addItem(game, 'mapEast');
  awardOnce(game, 'shedSupplies', 'Found: Oil Lamp + Map Half (east)');
  say(game, 'An oil lamp and the other half of the trail map, folded under a tin of sugar.');
}

export function joinTrailMap(game) {
  removeItem(game, 'mapWest');
  removeItem(game, 'mapEast');
  addItem(game, 'trailMap');
  setFlag(game.state, 'mapJoined');
  playSfx('combine');
  awardOnce(game, 'mapJoined', 'Combined: Trail Map!');
  say(game, 'The tear lines up perfectly. The trail climbs past the roastery to a ravine bridge, then the summit.');
}

export function lightOilLamp(game) {
  removeItem(game, 'oilLamp');
  addItem(game, 'litLamp');
  setFlag(game.state, 'lampLit');
  playSfx('combine');
  awardOnce(game, 'lampLit', 'Combined: Lit Lamp!');
  say(game, 'One match, one patient breath... the wick catches. Warm light, at last.');
}

export function clearFogWithLamp(game) {
  if (flags(game).fogCleared) return say(game, 'The fog keeps a polite distance from the flame.');
  setFlag(game.state, 'fogCleared');
  setFlag(game.state, 'bimoBrave');
  playSfx('chime');
  awardOnce(game, 'fogCleared', 'The fog parts!');
  say(game, 'I raise the lamp. The fog peels back like a curtain: the bridge is there, missing one plank.');
}

export function repairBridge(game) {
  if (flags(game).bridgeFixed) return say(game, 'The lashed plank holds. Mostly.');
  if (!flags(game).fogCleared) return say(game, 'I can not even see where the planks are. I need light first.');
  setFlag(game.state, 'bridgeFixed');
  removeItem(game, 'rope');
  playSfx('door');
  awardOnce(game, 'bridgeFixed', 'Bridge repaired!');
  say(game, 'I lash a loose bamboo pole across the gap with the well rope. Tight knots. Grandmother knots.');
}

export function receiveMallet(game) {
  if (flags(game).gotMallet) return;
  setFlag(game.state, 'gotMallet');
  addItem(game, 'mallet');
  awardOnce(game, 'gotMallet', 'Received: Kentongan Mallet');
}

export function soundKentongan(game) {
  if (!flags(game).knowsRhythm) {
    playSfx('drum');
    return say(game, 'One timid knock. But which rhythm calls the village? Pak Darto will know.');
  }
  setFlag(game.state, 'ended');
  awardOnce(game, 'ending', 'Three long, two short!');
  playSfx('kentongan');
  say(game, 'DONG... DONG... DONG... tok-tok! The rhythm rolls down the valley.');
  game.pendingEnding = 3.2;
}

export function findGoldenCherry(game, spotId, where) {
  const key = `cherry_${spotId}`;
  if (flags(game)[key]) return say(game, `Nothing else hiding ${where}.`);
  setFlag(game.state, key);
  game.state.cherries += 1;
  addItem(game, 'cherry');
  awardOnce(game, 'cherry', `Golden Cherry ${game.state.cherries}/3`, key);
  say(game, `A golden coffee cherry, hiding ${where}! The elders call them luck beans.`);
}

export const PUZZLE_SOLVERS = { joinTrailMap, lightOilLamp };

// Effects named by dialogue nodes.
export const DIALOGUE_EFFECTS = {
  meetSari(game) {
    setFlag(game.state, 'metSari');
    awardOnce(game, 'meetSari');
  },
  hearAboutMap(game) {
    setFlag(game.state, 'heardMap');
  },
  giveMatches(game) {
    if (flags(game).gotMatches) return;
    setFlag(game.state, 'gotMatches');
    addItem(game, 'matches');
    awardOnce(game, 'gotMatches', 'Received: Matches');
  },
  promiseFritters(game) {
    setFlag(game.state, 'sariFritters');
  },
  meetBimo(game) {
    setFlag(game.state, 'metBimo');
    awardOnce(game, 'metBimo');
  },
  hearAboutPlank(game) {
    setFlag(game.state, 'heardPlank');
  },
  clearFog(game) {
    clearFogWithLamp(game);
  },
  askForMallet(game) {
    if (flags(game).bimoBrave) receiveMallet(game);
  },
  tellFritters(game) {
    setFlag(game.state, 'toldFritters');
    setFlag(game.state, 'bimoBrave');
    toast(game, 'Bimo feels braver', 'He remembers Bu Sari\'s promise');
  },
  meetDarto(game) {
    setFlag(game.state, 'metDarto');
    setFlag(game.state, 'dartoRelieved');
    awardOnce(game, 'metDarto');
  },
  learnRhythm(game) {
    setFlag(game.state, 'knowsRhythm');
    awardOnce(game, 'knowsRhythm', 'Learned: the kentongan rhythm');
  },
};

export function hasLight(game) {
  return hasItem(game, 'litLamp');
}
