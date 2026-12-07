// Room 3: the misty ravine. A bamboo bridge vanishes into fog; Bimo shivers on a rock with his goat.
import { verticalGradient, radialGlow, mountainRidge, speckle, fogBand, fillRoundRect } from '../paint/brush.js';
import { makeRng } from '../core/rng.js';
import { drawBimo, drawGoat } from '../paint/characters.js';
import { clearFogWithLamp, repairBridge, findGoldenCherry } from '../systems/puzzles.js';
import { startDialogue } from '../systems/dialogue.js';
import { say } from '../systems/feedback.js';

function paintChasm(ctx) {
  verticalGradient(ctx, 0, 0, 1280, 560, [[0, '#1c2448'], [0.5, '#4a5a86'], [1, '#2a3050']]);
  mountainRidge(ctx, 41, 200, 90, 200, '#3a4672');
  // far cliff on the right
  ctx.fillStyle = '#26304e';
  ctx.beginPath();
  ctx.moveTo(1080, 560);
  ctx.lineTo(1100, 300);
  ctx.lineTo(1180, 250);
  ctx.lineTo(1280, 230);
  ctx.lineTo(1280, 560);
  ctx.fill();
  // the drop
  verticalGradient(ctx, 600, 400, 520, 160, [[0, 'rgba(10,12,30,0.2)'], [1, 'rgba(5,6,18,0.9)']]);
}

function paintNearCliff(ctx) {
  ctx.fillStyle = '#3a3448';
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.lineTo(560, 420);
  ctx.lineTo(700, 440);
  ctx.lineTo(760, 560);
  ctx.lineTo(0, 560);
  ctx.closePath();
  ctx.fill();
  verticalGradient(ctx, 0, 420, 760, 140, [[0, 'rgba(120,110,90,0.5)'], [1, 'rgba(40,30,30,0.2)']]);
  speckle(ctx, 43, 0, 430, 740, 120, 260, ['#4a4458', '#5a5468', '#2a2438'], 6);
  // Bimo's rock
  verticalGradient(ctx, 110, 420, 140, 60, [[0, '#6a6478'], [1, '#3a3448']]);
  ctx.fillStyle = 'rgba(0,0,0,0)';
}

function paintBambooGrove(ctx, state) {
  const rng = makeRng(44);
  for (let i = 0; i < 9; i++) {
    const x = 380 + i * 16 + rng() * 8;
    ctx.fillStyle = i % 2 ? '#3f6a3a' : '#4f7d44';
    ctx.fillRect(x, 120 + rng() * 40, 10, 320);
    ctx.fillStyle = '#2a4a28';
    for (let y = 150; y < 430; y += 44) ctx.fillRect(x - 1, y + rng() * 10, 12, 3);
  }
  for (let i = 0; i < 20; i++) {
    ctx.fillStyle = '#3d7548';
    ctx.beginPath();
    ctx.ellipse(380 + rng() * 160, 120 + rng() * 120, 22, 6, rng() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  if (!state.flags.cherry_bamboo) {
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.arc(458, 408, 6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintBridge(ctx, state) {
  const sag = (u) => 430 + Math.sin(u * Math.PI) * 40 - u * 110;
  // ropes
  ctx.strokeStyle = '#b08a5a';
  ctx.lineWidth = 4;
  for (const off of [-56, 0]) {
    ctx.beginPath();
    for (let u = 0; u <= 1.001; u += 0.05) {
      const x = 620 + u * 520;
      const y = sag(u) + off;
      if (u === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // planks
  for (let i = 0; i < 26; i++) {
    const u = i / 25;
    const missing = i >= 11 && i <= 12;
    if (missing && !state.flags.bridgeFixed) continue;
    const x = 620 + u * 520;
    const y = sag(u);
    ctx.fillStyle = missing ? '#c9a25a' : i % 2 ? '#8a6a3a' : '#9a7a4a';
    ctx.fillRect(x - 9, y - 4, 16, 14);
    ctx.strokeStyle = 'rgba(176,138,90,0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y - 56);
    ctx.lineTo(x, y);
    ctx.stroke();
  }
  if (state.flags.bridgeFixed) {
    ctx.strokeStyle = '#d8b06a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(838, sag(11 / 25) - 4);
    ctx.lineTo(868, sag(12 / 25) + 10);
    ctx.stroke();
  }
  // posts
  ctx.fillStyle = '#5a3622';
  ctx.fillRect(612, 360, 12, 80);
  ctx.fillRect(1132, 250, 12, 80);
}

export const ravine = {
  id: 'ravine',
  name: 'Misty Ravine',
  mapLabel: 'Ravine',
  walk: { x0: 60, x1: 640, y0: 462, y1: 548 },
  spawns: { default: { x: 110, y: 505 }, roastery: { x: 100, y: 505 }, hilltop: { x: 600, y: 480 } },
  cacheKey: (s) => `rv:${!!s.flags.bridgeFixed}:${!!s.flags.cherry_bamboo}`,

  paintBackdrop(ctx, state) {
    paintChasm(ctx);
    paintBambooGrove(ctx, state);
    paintBridge(ctx, state);
    paintNearCliff(ctx);
    fillRoundRect(ctx, 20, 380, 74, 30, 4, '#5a3622', '#2a1a10', 2);
    ctx.fillStyle = '#efe2c0';
    ctx.font = 'bold 13px Verdana, sans-serif';
    ctx.fillText('< YARD', 30, 400);
  },

  paintBehind(ctx, game, t) {
    const f = game.state.flags;
    drawGoat(ctx, 300, 478, 0.9, t);
    drawBimo(ctx, 178, 452, 1, t, f.bimoBrave);
  },

  paintFront(ctx, game, t) {
    const f = game.state.flags;
    const lit = game.state.inv.includes('litLamp');
    if (!f.fogCleared) {
      const wall = ctx.createLinearGradient(520, 0, 760, 0);
      wall.addColorStop(0, 'rgba(205,214,228,0)');
      wall.addColorStop(1, 'rgba(205,214,228,0.6)');
      ctx.fillStyle = wall;
      ctx.fillRect(520, 120, 760, 440);
      fogBand(ctx, t, 180, 140, 0.55, 8, 11);
      fogBand(ctx, t, 330, 120, 0.5, 14, 12);
    } else {
      fogBand(ctx, t, 470, 80, 0.3, 12, 13);
    }
    fogBand(ctx, t, 60, 100, 0.18, 6, 14);
    if (lit) {
      radialGlow(ctx, game.walker.x + 20, game.walker.y - 80, 230, 'rgba(255,190,100,0.7)', 0.45);
    }
  },

  hotspots: [
    {
      id: 'bimo', name: 'Bimo', x: 120, y: 320, w: 110, h: 140, stand: { x: 250, y: 500 }, verb: 'talk',
      look: (g) => say(g, g.state.flags.bimoBrave ? 'Bimo, sitting up straight now, chin out like a little general.' : 'Bimo the goat boy, hugging his knees and a bamboo mallet.'),
      talk: (g) => startDialogue(g, 'bimo'),
      take: 'He is a child, not luggage.',
      use: (g, item) => item === 'litLamp' ? startDialogue(g, 'bimo') : say(g, 'Bimo eyes it politely. "No thank you."'),
    },
    {
      id: 'goat', name: 'Kambing the Goat', x: 250, y: 400, w: 110, h: 80, stand: { x: 330, y: 505 }, verb: 'look',
      look: 'Kambing the goat. He is chewing something that used to be a map of somewhere.',
      talk: 'Mbeeeh. Kambing agrees with whatever I said.',
      take: 'Kambing plants his hooves. Negotiations have failed.',
    },
    {
      id: 'bamboo', name: 'Bamboo Grove', x: 370, y: 150, w: 170, h: 280, stand: { x: 455, y: 480 }, verb: 'look',
      look: (g) => say(g, g.state.flags.cherry_bamboo ? 'Tall bamboo creaking in the wind.' : 'Tall bamboo. Something round and golden is wedged at the foot of a stalk.'),
      take: (g) => findGoldenCherry(g, 'bamboo', 'among the bamboo'),
    },
    {
      id: 'fog', name: 'Wall of Fog', x: 700, y: 170, w: 360, h: 170, stand: { x: 600, y: 480 }, verb: 'look',
      when: (s) => !s.flags.fogCleared,
      look: 'Fog so thick you could spread it on toast. Somewhere inside is a bridge.',
      take: 'I grab a handful. It is very good at being nothing.',
      use: (g, item) => item === 'litLamp' ? clearFogWithLamp(g) : say(g, item ? 'The fog swallows the idea.' : 'I wave my arms. The fog waves back, smugly.'),
    },
    {
      id: 'bridge', name: 'Bamboo Bridge', x: 610, y: 340, w: 330, h: 110, stand: { x: 610, y: 470 }, verb: 'look',
      look: (g) => say(g, !g.state.flags.fogCleared
        ? 'The first planks of a bridge, then nothing but fog.'
        : g.state.flags.bridgeFixed ? 'The bridge, patched with a pole and well rope.' : 'Two planks are gone in the middle. Too wide to jump in the dark.'),
      take: 'Taking the bridge is exactly the plan. Just not in my satchel.',
      use: (g, item) => item === 'rope' ? repairBridge(g) : say(g, item ? 'That will not hold my weight.' : 'Not across that gap. I need something to lash a pole.'),
    },
    {
      id: 'toRoastery', name: 'Back to the Roastery', x: 0, y: 440, w: 70, h: 120, stand: { x: 70, y: 510 }, exit: 'roastery',
      look: 'The trail back down to the roastery yard.',
    },
    {
      id: 'toHilltop', name: 'Across to the Hilltop', x: 950, y: 220, w: 200, h: 150, stand: { x: 630, y: 470 }, exit: 'hilltop',
      blocked: (s) => (!s.flags.fogCleared ? 'I can not see where I would be stepping.' : s.flags.bridgeFixed ? null : 'Two planks are missing. I need to mend the bridge first.'),
      look: 'Across the bridge, the trail climbs to the summit watch post.',
    },
  ],
};
