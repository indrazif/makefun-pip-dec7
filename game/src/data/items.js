// Every collectable object, what Ayu says when she looks at it, and which pairs combine.

export const ITEMS = {
  matches: { name: 'Matches', desc: "Bu Sari's red matchbox. Seven matches left. Seven chances." },
  mapWest: { name: 'Map Half (west)', desc: 'The west half of the trail map. The path stops at a jagged tear.' },
  mapEast: { name: 'Map Half (east)', desc: 'The east half: a ravine, a bridge, and a little drum drawn on the summit.' },
  trailMap: { name: 'Trail Map', desc: 'Both halves together. The red path climbs: roastery, ravine bridge, hilltop watch post.' },
  rope: { name: 'Well Rope', desc: 'Coir rope, still damp. Long enough to lash a plank or two.' },
  brassKey: { name: 'Brass Key', desc: 'A brass key that smells of dark roast. It was buried in green beans.' },
  oilLamp: { name: 'Oil Lamp', desc: "Pak Darto's old glass oil lamp. Full of oil, but cold." },
  litLamp: { name: 'Lit Lamp', desc: 'A warm, steady flame. The fog seems to lean away from it.' },
  mallet: { name: 'Kentongan Mallet', desc: "Bimo's bamboo mallet, polished by nervous hands." },
  cherry: { name: 'Golden Cherries', desc: 'Rare golden coffee cherries. The festival elders will want these.' },
};

// Pairs are written in alphabetical order; lookups sort the two ids first.
export const RECIPES = {
  'mapEast+mapWest': 'joinTrailMap',
  'matches+oilLamp': 'lightOilLamp',
};

export const COMBINE_QUIPS = [
  'Ayu holds them together. They do not become friends.',
  'That would make a very confused souvenir.',
  'No. The story does not go that way.',
  'Pak Darto would laugh at that idea. Kindly, but loudly.',
];

export function recipeFor(a, b) {
  const key = [a, b].sort().join('+');
  return RECIPES[key] || null;
}
