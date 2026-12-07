// The save-able game state: everything that must survive a reload lives here.

export function createSaveState() {
  return {
    room: 'square',
    px: 760,
    py: 500,
    facing: 1,
    inv: [],
    flags: {},
    awarded: {},
    score: 0,
    hintsUsed: 0,
    elapsed: 0,
    cherries: 0,
    roomsSeen: { square: true },
    choicesMade: 0,
    actions: 0,
  };
}

export function isFlagSet(state, name) {
  return Boolean(state.flags[name]);
}

export function setFlag(state, name, value = true) {
  state.flags[name] = value;
}
