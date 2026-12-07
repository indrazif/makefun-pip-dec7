// Full-body character painters. Each draws with feet at (x, y); scale 1 is about 190 px tall.
import { softShadow } from './brush.js';

function limb(ctx, x0, y0, x1, y1, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function rimLight(ctx, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

export function drawAyu(ctx, x, y, s, facing, walkPhase, t) {
  const swing = Math.sin(walkPhase) * 14;
  const bob = Math.abs(Math.sin(walkPhase)) * 3 + Math.sin(t * 2) * 0.8;
  softShadow(ctx, x, y, 34 * s, 8 * s);
  ctx.save();
  ctx.translate(x, y - bob * s);
  ctx.scale(s * facing, s);
  // legs and boots
  limb(ctx, -8, -60, -8 + swing * 0.6, -8, 11, '#2b2a3a');
  limb(ctx, 8, -60, 8 - swing * 0.6, -8, 11, '#24233a');
  ctx.fillStyle = '#5a2f1d';
  ctx.fillRect(-16 + swing * 0.6, -12, 18, 12);
  ctx.fillRect(-2 - swing * 0.6, -12, 18, 12);
  // raincoat body
  ctx.fillStyle = '#f2b51e';
  ctx.beginPath();
  ctx.moveTo(-22, -130);
  ctx.quadraticCurveTo(-34, -80, -30, -52);
  ctx.lineTo(30, -52);
  ctx.quadraticCurveTo(34, -80, 22, -130);
  ctx.closePath();
  ctx.fill();
  rimLight(ctx, '#fff2b0', 0.5);
  ctx.fillStyle = '#d99a12';
  ctx.fillRect(-2, -128, 4, 74);
  ctx.fillStyle = '#7a4a1e';
  for (let i = 0; i < 3; i++) ctx.fillRect(4, -118 + i * 20, 5, 5);
  // satchel strap and bag
  limb(ctx, -18, -128, 20, -70, 5, '#6b3f22');
  ctx.fillStyle = '#8a5530';
  ctx.fillRect(12, -82, 24, 22);
  ctx.fillStyle = '#6b3f22';
  ctx.fillRect(12, -82, 24, 8);
  // arms
  limb(ctx, -20, -122, -26 - swing * 0.5, -78, 10, '#e8a817');
  limb(ctx, 20, -122, 26 + swing * 0.5, -80, 10, '#e8a817');
  ctx.fillStyle = '#c98b5a';
  ctx.beginPath();
  ctx.arc(-26 - swing * 0.5, -74, 5, 0, Math.PI * 2);
  ctx.arc(26 + swing * 0.5, -76, 5, 0, Math.PI * 2);
  ctx.fill();
  // red scarf
  ctx.fillStyle = '#c8323a';
  ctx.fillRect(-16, -136, 32, 9);
  ctx.beginPath();
  ctx.moveTo(-12, -130);
  ctx.lineTo(-20 - Math.sin(t * 3) * 3, -104);
  ctx.lineTo(-8, -106);
  ctx.closePath();
  ctx.fill();
  // head and hood
  ctx.fillStyle = '#d29a6a';
  ctx.beginPath();
  ctx.ellipse(2, -156, 17, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1d1520';
  ctx.beginPath();
  ctx.ellipse(-2, -166, 17, 10, -0.2, Math.PI, Math.PI * 2.05);
  ctx.fill();
  ctx.fillStyle = '#f2b51e';
  ctx.beginPath();
  ctx.arc(0, -160, 25, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(28, -140, 18, -134);
  ctx.lineTo(-18, -134);
  ctx.quadraticCurveTo(-28, -142, -24, -156);
  ctx.closePath();
  ctx.globalAlpha = 1;
  ctx.fill();
  ctx.fillStyle = '#d29a6a';
  ctx.beginPath();
  ctx.ellipse(4, -152, 13, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1d1520';
  ctx.fillRect(-8, -168, 26, 7);
  ctx.fillRect(8, -154, 4, 4);
  ctx.fillRect(15, -154, 3, 4);
  ctx.fillStyle = '#a5524a';
  ctx.fillRect(10, -144, 6, 2);
  ctx.restore();
}

export function drawBuSari(ctx, x, y, s, t) {
  const breathe = Math.sin(t * 1.6) * 1.5;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // kebaya blouse (drawn from the waist up; the counter hides the rest)
  ctx.fillStyle = '#2f7a74';
  ctx.beginPath();
  ctx.moveTo(-34, 0);
  ctx.quadraticCurveTo(-38, -60 - breathe, -24, -92);
  ctx.lineTo(24, -92);
  ctx.quadraticCurveTo(38, -60 - breathe, 34, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f1e2c4';
  ctx.beginPath();
  ctx.moveTo(-10, -92);
  ctx.lineTo(0, -50);
  ctx.lineTo(10, -92);
  ctx.fill();
  ctx.fillStyle = '#e7c46a';
  for (let i = 0; i < 4; i++) ctx.fillRect(-2, -80 + i * 14, 4, 4);
  // arms pouring coffee
  limb(ctx, -28, -84, -48, -40, 12, '#2f7a74');
  limb(ctx, 28, -84, 46, -50 + Math.sin(t * 1.2) * 4, 12, '#2f7a74');
  ctx.fillStyle = '#b07a52';
  ctx.beginPath();
  ctx.arc(-48, -38, 7, 0, Math.PI * 2);
  ctx.arc(46, -48 + Math.sin(t * 1.2) * 4, 7, 0, Math.PI * 2);
  ctx.fill();
  // head, headscarf
  ctx.fillStyle = '#b07a52';
  ctx.beginPath();
  ctx.ellipse(0, -112, 18, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#9c2f45';
  ctx.beginPath();
  ctx.arc(0, -114, 25, Math.PI * 1.02, Math.PI * 1.98);
  ctx.quadraticCurveTo(30, -96, 20, -86);
  ctx.lineTo(16, -100);
  ctx.quadraticCurveTo(14, -128, 0, -128);
  ctx.quadraticCurveTo(-14, -128, -16, -100);
  ctx.lineTo(-20, -86);
  ctx.quadraticCurveTo(-30, -96, -25, -114);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e7c46a';
  ctx.fillRect(-20, -130, 40, 4);
  ctx.fillStyle = '#1d1520';
  ctx.fillRect(-8, -114, 4, 3);
  ctx.fillRect(5, -114, 4, 3);
  ctx.strokeStyle = '#6d3a2a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -104, 6, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.restore();
}

export function drawBimo(ctx, x, y, s, t, brave) {
  const shiver = brave ? 0 : Math.sin(t * 22) * 1.2;
  softShadow(ctx, x, y, 30 * s, 7 * s);
  ctx.save();
  ctx.translate(x + shiver, y);
  ctx.scale(s, s);
  // sitting on a rock: knees up
  limb(ctx, -10, -40, 14, -46, 10, '#3b4a6b');
  limb(ctx, 14, -46, 16, -8, 9, '#3b4a6b');
  limb(ctx, 2, -40, 24, -44, 10, '#34425f');
  limb(ctx, 24, -44, 28, -8, 9, '#34425f');
  ctx.fillStyle = '#2a1c14';
  ctx.fillRect(10, -10, 14, 8);
  ctx.fillRect(22, -10, 14, 8);
  // sarong-wrapped body
  ctx.fillStyle = '#c0533a';
  ctx.beginPath();
  ctx.moveTo(-18, -96);
  ctx.lineTo(18, -96);
  ctx.lineTo(16, -40);
  ctx.lineTo(-20, -38);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#7d2f22';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-18, -88 + i * 14);
    ctx.lineTo(17, -86 + i * 14);
    ctx.stroke();
  }
  // arms hugging knees
  limb(ctx, -14, -90, 10, -54, 8, '#a5683f');
  limb(ctx, 14, -90, 22, -56, 8, '#a5683f');
  // head with peci cap
  ctx.fillStyle = '#a5683f';
  ctx.beginPath();
  ctx.arc(0, -112, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1d1520';
  ctx.fillRect(-15, -134, 30, 13);
  ctx.fillRect(-6, -114, 4, brave ? 3 : 5);
  ctx.fillRect(5, -114, 4, brave ? 3 : 5);
  ctx.strokeStyle = '#5a2f1d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (brave) ctx.arc(1, -106, 5, 0.2, Math.PI - 0.2);
  else ctx.arc(1, -100, 5, Math.PI + 0.3, Math.PI * 2 - 0.3);
  ctx.stroke();
  ctx.restore();
}

export function drawGoat(ctx, x, y, s, t) {
  softShadow(ctx, x, y, 34 * s, 6 * s);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#e9e2d3';
  ctx.beginPath();
  ctx.ellipse(0, -36, 34, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  for (const lx of [-22, -12, 14, 24]) limb(ctx, lx, -24, lx, 0, 6, '#cfc6b4');
  const nod = Math.sin(t * 1.3) * 4;
  ctx.fillStyle = '#e9e2d3';
  ctx.beginPath();
  ctx.ellipse(36, -52 + nod, 12, 10, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6d5a43';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(30, -64 + nod, 8, Math.PI, Math.PI * 1.7);
  ctx.stroke();
  ctx.fillStyle = '#1d1520';
  ctx.fillRect(38, -56 + nod, 3, 3);
  ctx.fillStyle = '#d8cfbd';
  ctx.beginPath();
  ctx.moveTo(42, -46 + nod);
  ctx.lineTo(44, -36 + nod);
  ctx.lineTo(39, -44 + nod);
  ctx.fill();
  ctx.restore();
}

export function drawDarto(ctx, x, y, s, t, relieved) {
  softShadow(ctx, x, y, 40 * s, 8 * s);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // one leg stretched out (twisted ankle), one bent
  limb(ctx, -6, -34, 50, -10, 12, '#4a3b2a');
  ctx.fillStyle = '#efe2c0';
  ctx.fillRect(42, -20, 16, 14);
  limb(ctx, 4, -34, 20, -54, 12, '#433526');
  limb(ctx, 20, -54, 24, -8, 11, '#433526');
  // body in batik shirt
  ctx.fillStyle = '#6b4a8a';
  ctx.beginPath();
  ctx.moveTo(-24, -110);
  ctx.lineTo(18, -110);
  ctx.lineTo(16, -34);
  ctx.lineTo(-26, -32);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e7c46a';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(-14 + (i % 2) * 18, -96 + Math.floor(i / 2) * 22, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // arms: one on knee, one waving when relieved
  limb(ctx, -20, -102, -34, -60, 10, '#6b4a8a');
  const wave = relieved ? Math.sin(t * 6) * 10 : 0;
  limb(ctx, 14, -102, relieved ? 38 : 22, relieved ? -140 + wave : -58, 10, '#6b4a8a');
  // head: grey hair, moustache, caping hat
  ctx.fillStyle = '#9a6a45';
  ctx.beginPath();
  ctx.ellipse(-4, -128, 17, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8d2c8';
  ctx.fillRect(-14, -120, 22, 5);
  ctx.fillStyle = '#c9a25a';
  ctx.beginPath();
  ctx.moveTo(-52, -136);
  ctx.lineTo(-4, -170);
  ctx.lineTo(44, -136);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6a32';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#1d1520';
  ctx.fillRect(-12, -132, 4, 3);
  ctx.fillRect(2, -132, 4, 3);
  ctx.restore();
}

export function drawCat(ctx, x, y, s, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const breathe = Math.sin(t * 1.4) * 1.5;
  ctx.fillStyle = '#e08a3c';
  ctx.beginPath();
  ctx.ellipse(0, -12, 26, 12 + breathe, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-24, -18, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-32, -24);
  ctx.lineTo(-30, -36);
  ctx.lineTo(-24, -27);
  ctx.moveTo(-20, -27);
  ctx.lineTo(-15, -36);
  ctx.lineTo(-14, -22);
  ctx.fill();
  ctx.strokeStyle = '#e08a3c';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(24, -10);
  ctx.quadraticCurveTo(40, -6 + Math.sin(t) * 4, 34, -24);
  ctx.stroke();
  ctx.strokeStyle = '#a85a22';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-6 + i * 10, -22);
    ctx.lineTo(-2 + i * 10, -6);
    ctx.stroke();
  }
  ctx.strokeStyle = '#1d1520';
  ctx.beginPath();
  ctx.moveTo(-30, -18);
  ctx.lineTo(-26, -18);
  ctx.moveTo(-21, -18);
  ctx.lineTo(-17, -18);
  ctx.stroke();
  ctx.restore();
}
