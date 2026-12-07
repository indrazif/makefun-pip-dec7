// Room 4: the hilltop watch post at first light, above a sea of fog. The kentongan drum hangs in the hut.
import { verticalGradient, radialGlow, mountainRidge, speckle, woodPlanks, fogBand, coffeeBush } from '../paint/brush.js';
import { drawDarto } from '../paint/characters.js';
import { soundKentongan } from '../systems/puzzles.js';
import { startDialogue } from '../systems/dialogue.js';
import { say } from '../systems/feedback.js';

function paintDawnSky(ctx) {
  verticalGradient(ctx, 0, 0, 1280, 420, [[0, '#2a3a6e'], [0.45, '#8a7aa6'], [0.75, '#f0a87a'], [1, '#ffd48a']]);
  radialGlow(ctx, 300, 330, 260, 'rgba(255,220,140,0.9)', 0.7);
  ctx.fillStyle = '#ffe8b0';
  ctx.beginPath();
  ctx.arc(300, 330, 44, Math.PI, 0);
  ctx.fill();
  mountainRidge(ctx, 51, 310, 60, 260, '#7a6a8e');
  mountainRidge(ctx, 52, 340, 40, 200, '#6a5a7e');
  // sea of fog
  verticalGradient(ctx, 0, 320, 1280, 120, [[0, 'rgba(255,236,220,0.85)'], [1, 'rgba(220,200,210,0.9)']]);
}

function paintSummit(ctx) {
  ctx.fillStyle = '#3e5a3a';
  ctx.beginPath();
  ctx.moveTo(0, 440);
  ctx.quadraticCurveTo(640, 380, 1280, 420);
  ctx.lineTo(1280, 560);
  ctx.lineTo(0, 560);
  ctx.closePath();
  ctx.fill();
  verticalGradient(ctx, 0, 410, 1280, 150, [[0, 'rgba(255,210,150,0.25)'], [1, 'rgba(20,30,20,0.4)']]);
  speckle(ctx, 53, 0, 430, 1280, 130, 300, ['#4e6e44', '#2e4a2a', '#6a8a4e'], 4);
  coffeeBush(ctx, 1180, 440, 110, 54);
  coffeeBush(ctx, 80, 450, 90, 55);
}

function paintWatchHut(ctx) {
  ctx.fillStyle = '#4a2e1a';
  ctx.fillRect(780, 180, 12, 270);
  ctx.fillRect(990, 180, 12, 270);
  woodPlanks(ctx, 760, 400, 260, 20, 26, '#7a5232', '#3a2416', 81);
  ctx.fillStyle = '#c9a25a';
  ctx.beginPath();
  ctx.moveTo(740, 196);
  ctx.lineTo(890, 110);
  ctx.lineTo(1040, 196);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6a32';
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.moveTo(760 + i * 24, 196);
    ctx.lineTo(890, 112);
    ctx.stroke();
  }
}

function paintKentongan(ctx, swing) {
  // a hollow bamboo log with a slit, hanging from the ridge beam
  ctx.save();
  ctx.translate(886, 196);
  ctx.rotate(swing);
  ctx.translate(-886, -196);
  ctx.strokeStyle = '#3a2416';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(886, 196);
  ctx.lineTo(886, 220);
  ctx.stroke();
  verticalGradient(ctx, 862, 220, 50, 170, [[0, '#c9a25a'], [1, '#8a6a32']]);
  ctx.fillStyle = '#2a1a10';
  ctx.fillRect(880, 250, 12, 110);
  ctx.strokeStyle = '#6a4a22';
  for (const y of [232, 300, 378]) {
    ctx.beginPath();
    ctx.moveTo(862, y);
    ctx.lineTo(912, y);
    ctx.stroke();
  }
  ctx.restore();
}

function paintBasket(ctx) {
  verticalGradient(ctx, 600, 450, 80, 40, [[0, '#b08a4a'], [1, '#6a4a22']]);
  ctx.strokeStyle = '#5a3a1a';
  ctx.lineWidth = 2;
  for (let x = 606; x < 680; x += 10) {
    ctx.beginPath();
    ctx.moveTo(x, 450);
    ctx.lineTo(x + 4, 490);
    ctx.stroke();
  }
  speckle(ctx, 57, 604, 438, 72, 14, 40, ['#d93a3a', '#b02a2a', '#ff5a4a'], 7);
}

export const hilltop = {
  id: 'hilltop',
  name: 'Hilltop Watch Post',
  mapLabel: 'Hilltop',
  walk: { x0: 70, x1: 1200, y0: 462, y1: 548 },
  spawns: { default: { x: 110, y: 510 }, ravine: { x: 110, y: 510 } },
  cacheKey: () => 'ht',

  paintBackdrop(ctx) {
    paintDawnSky(ctx);
    paintSummit(ctx);
    paintWatchHut(ctx);
    paintBasket(ctx);
  },

  paintBehind(ctx, game, t) {
    drawDarto(ctx, 480, 486, 1, t, game.state.flags.dartoRelieved);
    const swing = game.state.flags.ended ? Math.sin(t * 8) * 0.15 : Math.sin(t * 0.8) * 0.03;
    paintKentongan(ctx, swing);
  },

  paintFront(ctx, game, t) {
    fogBand(ctx, t, 340, 70, 0.35, 6, 21, '255,236,226');
    fogBand(ctx, t, 520, 40, 0.1, 12, 22, '255,236,226');
  },

  hotspots: [
    {
      id: 'darto', name: 'Pak Darto', x: 420, y: 320, w: 150, h: 170, stand: { x: 590, y: 510 }, verb: 'talk',
      look: 'Pak Darto, master roaster, sitting with one ankle wrapped in his own headcloth. Smiling anyway.',
      talk: (g) => startDialogue(g, 'darto'),
      take: 'I could carry him, maybe, if he were a much smaller roaster.',
      use: (g, item) => item === 'cherry'
        ? say(g, 'Pak Darto: "Golden cherries! The luck beans! Hold them for the roast, child."', 'darto')
        : say(g, 'Pak Darto: "Very kind. Now go wake the village."', 'darto'),
    },
    {
      id: 'kentongan', name: 'Kentongan Drum', x: 850, y: 200, w: 76, h: 200, stand: { x: 880, y: 490 }, verb: 'use',
      look: 'The kentongan, a hollow bamboo slit drum. Its voice carries to every terrace in the valley.',
      take: 'It is tied to the hut with a knot older than me.',
      use: (g, item) => {
        if (item === 'mallet') return soundKentongan(g);
        if (item) return say(g, 'That would make a sad little clonk. I need a proper mallet.');
        return say(g, 'I knock with my knuckles. Ow. A mallet would be wiser.');
      },
    },
    {
      id: 'basket', name: 'Cherry Basket', x: 596, y: 430, w: 90, h: 64, stand: { x: 660, y: 515 }, verb: 'look',
      look: 'The first cherries of the harvest, red as lanterns at a wedding.',
      take: 'Those are for the roast. Darto would chase me, even hopping.',
    },
    {
      id: 'view', name: 'Sea of Fog', x: 60, y: 260, w: 360, h: 130, stand: { x: 260, y: 500 }, verb: 'look',
      look: 'The whole valley sleeps under a sea of fog. Somewhere down there, Bu Sari is pouring coffee.',
      take: 'I would need a very big jar.',
    },
    {
      id: 'toRavine', name: 'Back to the Ravine', x: 0, y: 440, w: 70, h: 120, stand: { x: 70, y: 512 }, exit: 'ravine',
      look: 'The trail back down across the bridge.',
    },
  ],
};
