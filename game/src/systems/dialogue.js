// Dialogue engine: walks a tree from data/dialogues.js, resolving text, gated choices and effects.
import { DIALOGUES } from '../data/dialogues.js';
import { DIALOGUE_EFFECTS } from './puzzles.js';
import { playSfx } from '../audio/synth.js';

export function startDialogue(game, treeId) {
  const tree = DIALOGUES[treeId];
  if (!tree) return;
  game.ui.narration = null;
  game.dialogue = { treeId, nodeId: null, choiceHover: -1 };
  enterNode(game, tree.start(game.state));
}

function enterNode(game, nodeId) {
  const d = game.dialogue;
  if (!d) return;
  if (nodeId === null || nodeId === undefined) {
    game.dialogue = null;
    return;
  }
  const node = DIALOGUES[d.treeId].nodes[nodeId];
  d.nodeId = nodeId;
  d.shownAt = game.time;
  if (node.effect && DIALOGUE_EFFECTS[node.effect]) DIALOGUE_EFFECTS[node.effect](game);
  playSfx('blip');
}

export function currentLine(game) {
  const d = game.dialogue;
  if (!d) return null;
  const node = DIALOGUES[d.treeId].nodes[d.nodeId];
  const text = typeof node.text === 'function' ? node.text(game.state) : node.text;
  const choices = (node.choices || []).filter((c) => !c.when || c.when(game.state));
  return { who: node.who, text, choices, node };
}

export function advanceDialogue(game) {
  const line = currentLine(game);
  if (!line) return;
  if (line.choices.length) return;
  enterNode(game, line.node.next ?? null);
}

export function chooseDialogueOption(game, index) {
  const line = currentLine(game);
  if (!line || !line.choices[index]) return;
  game.state.choicesMade += 1;
  enterNode(game, line.choices[index].next);
}

export function isInDialogue(game) {
  return game.dialogue !== null;
}
