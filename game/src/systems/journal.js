// The quest journal: ordered objectives, each ticked by a condition on the save state.

export const OBJECTIVES = [
  { id: 'ask', text: 'Ask Bu Sari what happened', done: (s) => s.flags.metSari },
  { id: 'key', text: "Find Darto's spare key", done: (s) => s.flags.keyFound },
  { id: 'shed', text: "Open the roastery shed", done: (s) => s.flags.shedOpen },
  { id: 'lamp', text: 'Light the old oil lamp', done: (s) => s.flags.lampLit },
  { id: 'map', text: 'Piece the trail map together', done: (s) => s.flags.mapJoined },
  { id: 'fog', text: 'Cut through the ravine fog', done: (s) => s.flags.fogCleared },
  { id: 'bridge', text: 'Mend the bamboo bridge', done: (s) => s.flags.bridgeFixed },
  { id: 'darto', text: 'Find Pak Darto', done: (s) => s.flags.metDarto },
  { id: 'drum', text: 'Sound the kentongan at dawn', done: (s) => s.flags.ended },
];

// Done objectives, the next three open ones, and a "???" placeholder for anything further.
export function journalEntries(state) {
  const rows = [];
  let openShown = 0;
  for (const o of OBJECTIVES) {
    const done = Boolean(o.done(state));
    if (done) rows.push({ text: o.text, done: true });
    else if (openShown < 3) {
      rows.push({ text: o.text, done: false, current: openShown === 0 });
      openShown += 1;
    } else {
      rows.push({ text: '? ? ?', done: false, hidden: true });
    }
  }
  return rows;
}

export function objectivesDone(state) {
  return OBJECTIVES.filter((o) => o.done(state)).length;
}

export function firstOpenObjective(state) {
  return OBJECTIVES.find((o) => !o.done(state)) || null;
}
