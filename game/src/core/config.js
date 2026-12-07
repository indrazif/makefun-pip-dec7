// Screen geometry, palette and fonts shared by every module.

export const W = 1280;
export const H = 720;
export const SCENE_H = 560;
export const HUD_H = 52;

export const SAVE_KEY = 'kopi-hill-fog-save-v1';

export const FONT_UI = 'Verdana, "DejaVu Sans", sans-serif';
export const FONT_TITLE = 'Georgia, "DejaVu Serif", serif';

export const PALETTE = {
  ink: '#16131f',
  panel: '#221c2b',
  panelEdge: '#5b4a3a',
  parchment: '#efe2c0',
  parchmentInk: '#3a2a1a',
  gold: '#f2c14e',
  amber: '#ff9f43',
  coffee: '#6b3f22',
  cherry: '#d93a3a',
  leaf: '#3f7d4b',
  mist: '#cfd8e6',
  text: '#f6efe0',
  muted: '#b4a990',
  accent: '#7fd1c7',
  danger: '#ff6b6b',
};

export const VERBS = [
  { id: 'look', label: 'Look', key: '1' },
  { id: 'take', label: 'Take', key: '2' },
  { id: 'use', label: 'Use', key: '3' },
  { id: 'talk', label: 'Talk', key: '4' },
];

export const ROOM_ORDER = ['square', 'roastery', 'ravine', 'hilltop'];

export const MAX_SCORE = 150;
export const CHERRY_TOTAL = 3;
