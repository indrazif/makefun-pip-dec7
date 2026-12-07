// Two-step hints keyed to the first open journal objective: a nudge first, then the answer.
import { firstOpenObjective } from './journal.js';
import { say } from './feedback.js';
import { playSfx } from '../audio/synth.js';

const HINTS = {
  ask: ['Bu Sari runs the warung. She sees everything in this square.', 'Talk to Bu Sari behind the warung counter.'],
  key: ['Bu Sari said Darto hides his key "where only a roaster would dig".', 'Go east to the roastery and take from the coffee sacks.'],
  shed: ['A brass key is for a brass padlock.', 'Use the Brass Key on the roastery shed door, then take what is inside.'],
  lamp: ['A lamp needs a flame. Who gave you something to strike?', 'Select the Oil Lamp in the satchel and use it with the Matches.'],
  map: ['Two halves of one argument. Put them back together.', 'Use Map Half (west) with Map Half (east). The west half is on the notice board.'],
  fog: ['The ravine fog is afraid of something warm and bright.', 'Go to the ravine and use the Lit Lamp on the fog, or show it to Bimo.'],
  bridge: ['One plank is missing. Something long and twisty could lash a pole across.', 'Take the rope from the village well, then use it on the bridge.'],
  darto: ['The mended bridge leads up.', 'Cross the bridge to the hilltop and talk to Pak Darto.'],
  drum: ['You need a mallet and a rhythm.', "Ask Pak Darto about the village, get Bimo's mallet, then use it on the kentongan."],
};

export function hintFor(state) {
  const open = firstOpenObjective(state);
  if (!open) return null;
  const steps = HINTS[open.id];
  const level = state.flags[`hint_${open.id}`] ? 1 : 0;
  return { id: open.id, text: steps[level], level };
}

export function useHint(game) {
  const hint = hintFor(game.state);
  if (!hint) return say(game, 'Nothing left to puzzle over. Enjoy the sunrise.');
  game.state.hintsUsed += 1;
  game.state.flags[`hint_${hint.id}`] = true;
  playSfx('chime');
  say(game, `Hint: ${hint.text}`, 'ayu', 7);
}
