// Save and continue through localStorage. Failures (private mode, quota) are ignored quietly.
import { SAVE_KEY } from '../core/config.js';
import { createSaveState } from '../core/state.js';

export function saveGame(state) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return { ...createSaveState(), ...JSON.parse(raw) };
  } catch {
    return null;
  }
}

export function hasSavedGame() {
  return loadGame() !== null;
}

export function clearSavedGame() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    /* storage unavailable */
  }
}
