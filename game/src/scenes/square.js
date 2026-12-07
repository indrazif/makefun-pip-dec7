// Room 1: the village square at blue hour. Warm warung light on the left, the notice board and well beyond.
import {
  verticalGradient, radialGlow, mountainRidge, starField, speckle, woodPlanks, fogBand,
  coffeeBush, hangingLamp, cobbleGround, fillRoundRect,
} from '../paint/brush.js';
import { drawBuSari, drawCat } from '../paint/characters.js';
import { takeMapFromBoard, takeRopeFromWell, findGoldenCherry } from '../systems/puzzles.js';
import { startDialogue } from '../systems/dialogue.js';
import { say } from '../systems/feedback.js';
import { playSfx } from '../audio/synth.js';

function paintSkyAndHills(ctx) {
  verticalGradient(ctx, 0, 0, 1280, 420, [[0, '#141a3a'], [0.45, '#3a4a7e'], [0.8, '#a6788a'], [1, '#e0a07a']]);
  starField(ctx, 4, 140, 1280, 200, 0.8);
  mountainRidge(ctx, 3, 250, 120, 260, '#3d4874');
  mountainRidge(ctx, 8, 300, 90, 180, '#334064');
  verticalGradient(ctx, 0, 250, 1280, 90, [[0, 'rgba(220,210,230,0)'], [1, 'rgba(220,210,230,0.35)']]);
  mountainRidge(ctx, 15, 360, 70, 140, '#22314a');
  // coffee terraces on the near hill
  ctx.strokeStyle = 'rgba(70,120,80,0.45)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(560, 330 + i * 12);
    ctx.quadraticCurveTo(900, 300 + i * 14, 1280, 320 + i * 10);
    ctx.stroke();
  }
}

function paintWarungBack(ctx) {
  woodPlanks(ctx, 40, 190, 440, 230, 22, '#5a3622', '#3a2014', 21);
  // shelves with jars and tins
  for (let row = 0; row < 2; row++) {
    const y = 240 + row * 56;
    ctx.fillStyle = '#2e1a10';
    ctx.fillRect(60, y + 34, 400, 6);
    for (let i = 0; i < 9; i++) {
      const x = 74 + i * 44;
      const colors = ['#c98a3a', '#7fd1c7', '#d93a3a', '#efe2c0'];
      ctx.fillStyle = colors[(i + row) % 4];
      fillRoundRect(ctx, x, y + 6, 26, 28, 5, colors[(i + row) % 4]);
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.fillRect(x + 4, y + 9, 4, 20);
    }
  }
  // roof and sign
  ctx.fillStyle = '#7a2e22';
  ctx.beginPath();
  ctx.moveTo(10, 200);
  ctx.lineTo(80, 120);
  ctx.lineTo(450, 120);
  ctx.lineTo(520, 200);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4a1a14';
  ctx.lineWidth = 3;
  for (let x = 40; x < 500; x += 26) {
    ctx.beginPath();
    ctx.moveTo(x, 200);
    ctx.lineTo(x + 30, 122);
    ctx.stroke();
  }
  fillRoundRect(ctx, 140, 160, 250, 40, 6, '#efe2c0', '#3a2014', 3);
  ctx.fillStyle = '#7a2e22';
  ctx.font = 'bold 22px Georgia, "DejaVu Serif", serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG KOPI SARI', 265, 188);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#3a2014';
  ctx.fillRect(40, 200, 12, 230);
  ctx.fillRect(468, 200, 12, 230);
}

function paintNoticeBoard(ctx, state) {
  ctx.fillStyle = '#3a2416';
  ctx.fillRect(620, 260, 10, 190);
  ctx.fillRect(740, 260, 10, 190);
  woodPlanks(ctx, 605, 250, 160, 130, 18, '#7a5232', '#4a2e1a', 33, false);
  ctx.strokeStyle = '#3a2416';
  ctx.lineWidth = 5;
  ctx.strokeRect(605, 250, 160, 130);
  // festival poster
  ctx.fillStyle = '#e8d4a0';
  ctx.fillRect(618, 262, 70, 92);
  ctx.fillStyle = '#c8323a';
  ctx.beginPath();
  ctx.arc(653, 292, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6b3f22';
  ctx.fillRect(628, 318, 50, 5);
  ctx.fillRect(628, 330, 40, 5);
  ctx.fillRect(628, 342, 46, 5);
  if (!state.flags.mapWestTaken) {
    ctx.save();
    ctx.translate(722, 312);
    ctx.rotate(0.06);
    ctx.fillStyle = '#efe2c0';
    ctx.beginPath();
    ctx.moveTo(-30, -40);
    ctx.lineTo(24, -40);
    ctx.lineTo(16, -18);
    ctx.lineTo(28, 0);
    ctx.lineTo(14, 18);
    ctx.lineTo(24, 40);
    ctx.lineTo(-30, 40);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#c8323a';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-22, 30);
    ctx.quadraticCurveTo(-4, 0, 18, -6);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#d93a3a';
    ctx.beginPath();
    ctx.arc(-2, -34, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function paintWell(ctx, state) {
  ctx.fillStyle = '#3a2416';
  ctx.fillRect(910, 300, 10, 120);
  ctx.fillRect(1040, 300, 10, 120);
  ctx.fillStyle = '#5a3622';
  ctx.fillRect(900, 292, 160, 12);
  ctx.fillStyle = '#7a5232';
  ctx.fillRect(950, 304, 60, 14);
  // stone ring
  verticalGradient(ctx, 895, 380, 170, 90, [[0, '#8a8f9a'], [1, '#4a4e5a']]);
  ctx.fillStyle = '#2a2e3a';
  ctx.beginPath();
  ctx.ellipse(980, 382, 85, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  speckle(ctx, 41, 895, 384, 170, 84, 120, ['#5a5e6a', '#9aa0aa', '#3a3e4a'], 5);
  ctx.strokeStyle = 'rgba(30,30,40,0.6)';
  ctx.lineWidth = 2;
  for (let r = 0; r < 3; r++) {
    ctx.beginPath();
    ctx.moveTo(895, 410 + r * 24);
    ctx.lineTo(1065, 410 + r * 24);
    ctx.stroke();
  }
  if (!state.flags.ropeTaken) {
    ctx.strokeStyle = '#b08a4a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(980, 318);
    ctx.lineTo(980, 350);
    ctx.stroke();
    ctx.fillStyle = '#6b4a2a';
    ctx.fillRect(964, 350, 32, 26);
    ctx.strokeStyle = '#3a2416';
    ctx.strokeRect(964, 350, 32, 26);
  } else {
    ctx.fillStyle = '#6b4a2a';
    ctx.fillRect(1070, 444, 32, 26);
  }
}

function paintBenchAndPlanter(ctx, state) {
  ctx.fillStyle = '#5a3622';
  ctx.fillRect(480, 448, 130, 12);
  ctx.fillRect(490, 460, 8, 30);
  ctx.fillRect(592, 460, 8, 30);
  if (!state.flags.cherry_cat) {
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.arc(578, 482, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  // a planter with a coffee bush by the east lane
  verticalGradient(ctx, 1095, 440, 74, 52, [[0, '#a0522d'], [1, '#6a3218']]);
  coffeeBush(ctx, 1132, 446, 70, 77);
}

export const square = {
  id: 'square',
  name: 'Village Square',
  mapLabel: 'Square',
  walk: { x0: 60, x1: 1240, y0: 455, y1: 548 },
  spawns: { default: { x: 760, y: 500 }, roastery: { x: 1170, y: 505 } },
  cacheKey: (s) => `sq:${!!s.flags.mapWestTaken}:${!!s.flags.ropeTaken}:${!!s.flags.cherry_cat}`,

  paintBackdrop(ctx, state) {
    paintSkyAndHills(ctx);
    cobbleGround(ctx, 5, 420, 560, '#5a4a48', '#8a7a70', '#2e2630');
    paintWarungBack(ctx);
    paintNoticeBoard(ctx, state);
    ctx.save();
    ctx.translate(-80, 0);
    paintWell(ctx, state);
    ctx.restore();
    paintBenchAndPlanter(ctx, state);
    // path to the roastery
    ctx.fillStyle = 'rgba(200,170,130,0.25)';
    ctx.beginPath();
    ctx.moveTo(1180, 560);
    ctx.lineTo(1280, 470);
    ctx.lineTo(1280, 560);
    ctx.fill();
  },

  paintBehind(ctx, game, t) {
    const s = game.state;
    // stove steam and lamps
    for (let i = 0; i < 4; i++) {
      const p = (t * 0.4 + i * 0.25) % 1;
      ctx.fillStyle = `rgba(240,240,250,${0.25 * (1 - p)})`;
      ctx.beginPath();
      ctx.arc(110 + Math.sin(t + i) * 8, 340 - p * 90, 8 + p * 14, 0, Math.PI * 2);
      ctx.fill();
    }
    drawBuSari(ctx, 300, 392, 1.05, t);
    // counter in front of her
    woodPlanks(ctx, 30, 380, 460, 60, 30, '#8a5a32', '#5a3622', 9);
    ctx.fillStyle = '#3a2014';
    ctx.fillRect(24, 372, 472, 12);
    ctx.fillStyle = '#b87333';
    ctx.beginPath();
    ctx.ellipse(110, 362, 26, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(130, 352, 22, 6);
    ctx.fillStyle = '#efe2c0';
    for (let i = 0; i < 3; i++) fillRoundRect(ctx, 380 + i * 30, 352, 20, 20, 4, '#efe2c0');
    const flicker = 0.55 + Math.sin(t * 9) * 0.05 + Math.sin(t * 13) * 0.04;
    hangingLamp(ctx, 120, 216, flicker);
    hangingLamp(ctx, 400, 216, flicker);
    radialGlow(ctx, 260, 330, 260, 'rgba(255,170,80,0.5)', 0.6);
    drawCat(ctx, 552, 448, 1, t);
    if (!s.flags.mapWestTaken) radialGlow(ctx, 722, 312, 40, 'rgba(255,230,160,0.6)', 0.4 + Math.sin(t * 3) * 0.2);
  },

  paintFront(ctx, game, t) {
    fogBand(ctx, t, 300, 80, 0.22, 12, 2);
    fogBand(ctx, t, 520, 50, 0.12, 18, 5);
  },

  hotspots: [
    {
      id: 'busari', name: 'Bu Sari', x: 240, y: 250, w: 130, h: 140, stand: { x: 330, y: 470 }, verb: 'talk',
      look: 'Bu Sari, keeper of the warung and every secret in Kopi Hill. Her kettle has never once gone cold.',
      take: "Kidnap the warung lady? The whole village would stop drinking coffee.",
      talk: (g) => startDialogue(g, 'sari'),
      use: (g, item) => item === 'cherry'
        ? say(g, 'Bu Sari: "Golden cherries! Keep them, nak. Give them to Darto for the roast."', 'sari')
        : say(g, 'Bu Sari: "What would I do with that? Keep it, and find Darto."', 'sari'),
    },
    {
      id: 'board', name: 'Notice Board', x: 600, y: 245, w: 172, h: 140, stand: { x: 690, y: 478 }, verb: 'look',
      look: (g) => say(g, g.state.flags.mapWestTaken
        ? 'Festival poster: "HARVEST ROAST AT DAWN. Pak Darto will roast the first cherries."'
        : 'A festival poster, and half a trail map pinned beside it. The tear runs right through the ravine.'),
      take: (g) => takeMapFromBoard(g),
      use: 'I could pin something up, but nobody reads notices in the fog.',
    },
    {
      id: 'well', name: 'Old Well', x: 810, y: 290, w: 180, h: 180, stand: { x: 900, y: 490 }, verb: 'look',
      look: (g) => say(g, g.state.flags.ropeTaken ? 'The well, ropeless. It echoes my sigh back at me.' : 'An old stone well. The bucket hangs on a long coir rope.'),
      take: (g) => takeRopeFromWell(g),
      use: (g, item) => say(g, item ? 'Dropping things down the well is how legends get started. No.' : 'I lower the bucket. Cold mountain water. Refreshing, but not helpful.'),
      talk: 'Hello-o-o... the well says hello back. Just the well.',
    },
    {
      id: 'cat', name: 'Kopi the Cat', x: 485, y: 405, w: 125, h: 55, stand: { x: 548, y: 492 }, verb: 'look',
      look: (g) => say(g, g.state.flags.cherry_cat
        ? 'Kopi, the warung cat. He has seen nine harvests and cared about none.'
        : 'Kopi, the warung cat, asleep on the bench. Something gold glints under his paw.'),
      take: (g) => findGoldenCherry(g, 'cat', 'under Kopi the cat'),
      talk: (g) => { playSfx('meow'); say(g, 'Mrrrp. (Kopi opens one eye at the east path, then closes it.)'); },
      use: 'Kopi is not a tool. Kopi is a lifestyle.',
    },
    {
      id: 'toRoastery', name: 'Path to the Roastery', x: 1200, y: 240, w: 80, h: 320, stand: { x: 1235, y: 505 }, exit: 'roastery',
      look: 'The lane east leads down to Pak Darto\'s roastery yard.',
    },
  ],
};
