// Player-facing feedback: Ayu's spoken narration line and the "puzzle solved" toast banner.

export function say(game, text, who = 'ayu', seconds) {
  const duration = seconds ?? Math.min(7, 2.2 + text.length / 22);
  game.ui.narration = { text, who, until: game.time + duration };
}

export function toast(game, title, detail = '') {
  game.ui.toast = { title, detail, born: game.time, until: game.time + 2.8 };
}

export function clearFeedback(game) {
  game.ui.narration = null;
  game.ui.toast = null;
}
