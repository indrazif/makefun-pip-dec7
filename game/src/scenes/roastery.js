// Room 2: Pak Darto's roastery yard. The cold drum roaster is the focal point; the shed holds the next clues.
import {
  verticalGradient, radialGlow, mountainRidge, speckle, woodPlanks, fogBand, coffeeBush, cobbleGround, fillRoundRect,
} from '../paint/brush.js';
import { makeRng } from '../core/rng.js';
import { digKeyFromSacks, unlockShed, takeShedSupplies, findGoldenCherry } from '../systems/puzzles.js';
import { say } from '../systems/feedback.js';

function paintYardBackground(ctx) {
  verticalGradient(ctx, 0, 0, 1280, 400, [[0, '#1a2244'], [0.5, '#46557e'], [1, '#c99a86']]);
  mountainRidge(ctx, 21, 230, 100, 220, '#3a456e');
  mountainRidge(ctx, 27, 300, 70, 160, '#2a3654');
  // row of coffee trees
  for (let i = 0; i < 14; i++) coffeeBush(ctx, 30 + i * 95, 360, 90, 100 + i, '#22442c', '#9a2a30');
  cobbleGround(ctx, 23, 400, 560, '#6a5440', '#9a8064', '#33281e');
}

function paintRoastingHut(ctx) {
  ctx.fillStyle = '#3a2416';
  ctx.fillRect(150, 160, 12, 280);
  ctx.fillRect(560, 160, 12, 280);
  ctx.fillStyle = '#8a3a26';
  ctx.beginPath();
  ctx.moveTo(110, 170);
  ctx.lineTo(200, 90);
  ctx.lineTo(530, 90);
  ctx.lineTo(610, 170);
  ctx.closePath();
  ctx.fill();
  const rng = makeRng(5);
  for (let row = 0; row < 4; row++) {
    for (let x = 130 + row * 10; x < 590 - row * 10; x += 22) {
      ctx.fillStyle = rng() < 0.5 ? '#9a4630' : '#7a3020';
      ctx.fillRect(x, 156 - row * 20, 20, 12);
    }
  }
}

function paintRoaster(ctx) {
  // brick furnace base
  verticalGradient(ctx, 210, 340, 240, 100, [[0, '#8a4a32'], [1, '#5a2a1a']]);
  ctx.strokeStyle = 'rgba(40,16,10,0.5)';
  ctx.lineWidth = 2;
  for (let y = 350; y < 440; y += 16) {
    ctx.beginPath();
    ctx.moveTo(210, y);
    ctx.lineTo(450, y);
    ctx.stroke();
  }
  ctx.fillStyle = '#1a0e0a';
  fillRoundRect(ctx, 296, 384, 70, 44, 20, '#1a0e0a');
  // black drum
  verticalGradient(ctx, 220, 244, 230, 100, [[0, '#4a4a52'], [0.4, '#2a2a30'], [1, '#121216']]);
  ctx.fillStyle = '#1a1a20';
  ctx.beginPath();
  ctx.ellipse(220, 294, 22, 50, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a5a62';
  ctx.beginPath();
  ctx.ellipse(220, 294, 12, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6a6a72';
  ctx.lineWidth = 3;
  for (let x = 260; x < 450; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 246);
    ctx.lineTo(x, 342);
    ctx.stroke();
  }
  // hopper and chimney
  ctx.fillStyle = '#3a3a42';
  ctx.beginPath();
  ctx.moveTo(380, 244);
  ctx.lineTo(360, 200);
  ctx.lineTo(430, 200);
  ctx.lineTo(420, 244);
  ctx.fill();
  ctx.fillRect(470, 120, 26, 230);
  ctx.fillStyle = '#c9a25a';
  ctx.fillRect(196, 286, 30, 8);
}

function paintSacks(ctx, state) {
  const sacks = [[610, 400, 60], [680, 404, 64], [645, 362, 58], [725, 420, 50]];
  for (const [x, y, r] of sacks) {
    verticalGradient(ctx, x - r / 2, y - r / 2, r, r, [[0, '#c9a878'], [1, '#8a6a42']]);
    ctx.fillStyle = 'rgba(0,0,0,0)';
    ctx.strokeStyle = '#6a4a2a';
    ctx.lineWidth = 2;
    ctx.strokeRect(x - r / 2, y - r / 2, r, r);
    ctx.fillStyle = '#6a3a22';
    ctx.font = 'bold 11px Verdana, sans-serif';
    ctx.fillText('KOPI', x - 15, y + 4);
  }
  speckle(ctx, 61, 620, 440, 120, 20, 40, ['#6a8a4a', '#8aa05a'], 4);
  if (!state.flags.keyFound) {
    ctx.fillStyle = 'rgba(255,220,120,0.6)';
    ctx.fillRect(668, 376, 10, 4);
  }
}

function paintShed(ctx, state) {
  woodPlanks(ctx, 900, 200, 240, 260, 24, '#6a4a32', '#3a2416', 71);
  ctx.fillStyle = '#4a2a1a';
  ctx.beginPath();
  ctx.moveTo(880, 210);
  ctx.lineTo(1020, 140);
  ctx.lineTo(1160, 210);
  ctx.closePath();
  ctx.fill();
  if (state.flags.shedOpen) {
    ctx.fillStyle = '#1a0e0a';
    ctx.fillRect(960, 260, 120, 200);
    radialGlow(ctx, 1020, 340, 110, 'rgba(255,190,110,0.5)', 0.5);
    ctx.fillStyle = '#5a3622';
    ctx.fillRect(966, 300, 108, 6);
    ctx.fillRect(966, 360, 108, 6);
    for (let i = 0; i < 4; i++) fillRoundRect(ctx, 972 + i * 26, 276, 18, 24, 3, i % 2 ? '#c98a3a' : '#7fd1c7');
    if (!state.flags.suppliesTaken) {
      ctx.fillStyle = 'rgba(200,220,230,0.7)';
      ctx.beginPath();
      ctx.ellipse(1000, 344, 10, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#efe2c0';
      ctx.fillRect(1030, 340, 34, 20);
    }
    // the door swung open
    woodPlanks(ctx, 1080, 262, 46, 198, 15, '#7a5232', '#3a2416', 72);
  } else {
    woodPlanks(ctx, 960, 260, 120, 200, 20, '#7a5232', '#3a2416', 73);
    ctx.fillStyle = '#e7b43a';
    fillRoundRect(ctx, 1062, 344, 20, 24, 5, '#e7b43a', '#8a6a1a', 2);
    ctx.strokeStyle = '#e7b43a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(1072, 344, 7, Math.PI, 0);
    ctx.stroke();
  }
  fillRoundRect(ctx, 950, 222, 140, 30, 4, '#efe2c0', '#3a2014', 2);
  ctx.fillStyle = '#3a2014';
  ctx.font = 'bold 15px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText("DARTO'S - KEEP OUT", 1020, 243);
  ctx.textAlign = 'left';
}

function paintDryingRacks(ctx, state) {
  ctx.fillStyle = '#3a2416';
  ctx.fillRect(84, 400, 8, 70);
  ctx.fillRect(208, 400, 8, 70);
  for (let r = 0; r < 2; r++) {
    ctx.fillStyle = '#b08a5a';
    ctx.fillRect(76, 392 + r * 34, 148, 10);
    speckle(ctx, 80 + r, 80, 384 + r * 34, 140, 10, 70, ['#9a2a30', '#6a3a22', '#c8323a'], 5);
  }
  if (!state.flags.cherry_rack) {
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.arc(150, 388, 6, 0, Math.PI * 2);
    ctx.fill();
  }
}

export const roastery = {
  id: 'roastery',
  name: "Darto's Roastery",
  mapLabel: 'Roastery',
  walk: { x0: 60, x1: 1230, y0: 462, y1: 548 },
  spawns: { default: { x: 120, y: 505 }, square: { x: 110, y: 505 }, ravine: { x: 1160, y: 505 } },
  cacheKey: (s) => `ro:${!!s.flags.keyFound}:${!!s.flags.shedOpen}:${!!s.flags.suppliesTaken}:${!!s.flags.cherry_rack}`,

  paintBackdrop(ctx, state) {
    paintYardBackground(ctx);
    paintRoastingHut(ctx);
    paintRoaster(ctx);
    paintSacks(ctx, state);
    paintShed(ctx, state);
    paintDryingRacks(ctx, state);
  },

  paintBehind(ctx, game, t) {
    // a wisp of old smoke from the chimney
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.15 + i / 3) % 1;
      ctx.fillStyle = `rgba(200,200,215,${0.18 * (1 - p)})`;
      ctx.beginPath();
      ctx.arc(483 + p * 40, 110 - p * 90, 10 + p * 20, 0, Math.PI * 2);
      ctx.fill();
    }
    if (game.state.inv.includes('litLamp')) radialGlow(ctx, game.walker.x, game.walker.y - 90, 200, 'rgba(255,190,100,0.6)', 0.35);
  },

  paintFront(ctx, game, t) {
    fogBand(ctx, t, 330, 70, 0.2, 10, 8);
    fogBand(ctx, t, 520, 40, 0.1, 16, 9);
  },

  hotspots: [
    {
      id: 'roaster', name: 'Drum Roaster', x: 196, y: 196, w: 270, h: 240, stand: { x: 330, y: 480 }, verb: 'look',
      look: 'The great drum roaster, cold as a river stone. It is waiting for Darto and his first cherries.',
      take: 'It weighs as much as a buffalo. A buffalo made of iron.',
      use: (g, item) => say(g, item === 'matches' || item === 'litLamp'
        ? 'Firing the roaster without the first cherries is bad luck. It waits for Darto.'
        : 'I turn the crank. The empty drum groans like an old uncle getting up.'),
    },
    {
      id: 'sacks', name: 'Coffee Sacks', x: 578, y: 330, w: 180, h: 120, stand: { x: 660, y: 482 }, verb: 'look',
      look: (g) => say(g, g.state.flags.keyFound
        ? 'Green beans, freshly disturbed by yours truly.'
        : 'Sacks stencilled KOPI. One has been dug into and patted flat again. Suspicious.'),
      take: (g) => digKeyFromSacks(g),
      use: (g, item) => item ? say(g, 'Burying things in beans is Darto\'s hobby, not mine.') : digKeyFromSacks(g),
    },
    {
      id: 'shed', name: "Darto's Shed", x: 900, y: 200, w: 240, h: 262, stand: { x: 1010, y: 485 }, verb: 'look',
      look: (g) => say(g, g.state.flags.shedOpen
        ? (g.state.flags.suppliesTaken ? 'Tins, sugar, and dust. I took what matters.' : 'Inside: an oil lamp and some folded paper on the shelf.')
        : 'A sturdy shed with a brass padlock. The sign says KEEP OUT, in three underlines.'),
      take: (g) => takeShedSupplies(g),
      use: (g, item) => {
        if (item === 'brassKey') return unlockShed(g);
        if (item) return say(g, 'That does not fit the padlock.');
        return g.state.flags.shedOpen ? takeShedSupplies(g) : say(g, 'Locked. The padlock needs a brass key.');
      },
    },
    {
      id: 'racks', name: 'Drying Racks', x: 70, y: 370, w: 160, h: 100, stand: { x: 160, y: 495 }, verb: 'look',
      look: (g) => say(g, g.state.flags.cherry_rack ? 'Cherries drying in neat rows.' : 'Rows of drying cherries. One of them is not red at all. It is gold.'),
      take: (g) => findGoldenCherry(g, 'rack', 'on the drying rack'),
    },
    {
      id: 'toSquare', name: 'Back to the Square', x: 0, y: 470, w: 60, h: 90, stand: { x: 70, y: 510 }, exit: 'square',
      look: 'The lane back up to the village square.',
    },
    {
      id: 'toRavine', name: 'Trail to the Ravine', x: 1180, y: 230, w: 100, h: 330, stand: { x: 1225, y: 505 }, exit: 'ravine',
      blocked: (s) => (s.flags.mapJoined ? null : 'The trail splits five ways in the fog. Without the whole trail map I would walk in circles.'),
      look: 'A narrow trail disappears uphill into the fog.',
    },
  ],
};
