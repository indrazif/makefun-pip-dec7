// Points for story progress. Each award key pays once, so replaying a step never farms score.
import { toast } from './feedback.js';

export const SCORE_TABLE = {
  meetSari: 5,
  gotMatches: 10,
  mapWest: 5,
  rope: 5,
  brassKey: 10,
  shedOpen: 10,
  shedSupplies: 5,
  lampLit: 10,
  mapJoined: 10,
  metBimo: 5,
  fogCleared: 10,
  gotMallet: 10,
  bridgeFixed: 10,
  metDarto: 5,
  knowsRhythm: 5,
  ending: 5,
  cherry: 10,
};

export function awardOnce(game, key, label, awardKey = key) {
  const s = game.state;
  if (s.awarded[awardKey]) return false;
  s.awarded[awardKey] = true;
  const points = SCORE_TABLE[key] ?? 0;
  s.score += points;
  if (label) toast(game, label, `+${points} points`);
  return true;
}
