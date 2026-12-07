// Low-level canvas painting helpers used by every scene painter.
import { makeRng, smoothNoise1D } from '../core/rng.js';

export function verticalGradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function radialGlow(ctx, x, y, r, color, alpha = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}

export function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function fillRoundRect(ctx, x, y, w, h, r, fill, stroke, lineWidth = 2) {
  roundRectPath(ctx, x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export function mountainRidge(ctx, seed, baseY, amplitude, roughness, color, width = 1280) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, baseY + amplitude * 2);
  for (let x = 0; x <= width; x += 8) {
    const n = smoothNoise1D(x / roughness, seed) * 0.7 + smoothNoise1D(x / (roughness / 3), seed + 9) * 0.3;
    ctx.lineTo(x, baseY - n * amplitude);
  }
  ctx.lineTo(width, baseY + amplitude * 2);
  ctx.lineTo(width, 2000);
  ctx.lineTo(0, 2000);
  ctx.closePath();
  ctx.fill();
}

export function starField(ctx, seed, count, w, h, alpha) {
  const rng = makeRng(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = rng() * w;
    const y = rng() * h;
    ctx.globalAlpha = alpha * (0.3 + rng() * 0.7);
    ctx.fillStyle = '#fff8e0';
    ctx.fillRect(x, y, rng() < 0.1 ? 2 : 1, rng() < 0.1 ? 2 : 1);
  }
  ctx.restore();
}

export function speckle(ctx, seed, x, y, w, h, count, colors, size = 2) {
  const rng = makeRng(seed);
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    const s = size * (0.5 + rng());
    ctx.fillRect(x + rng() * w, y + rng() * h, s, s * 0.7);
  }
}

export function woodPlanks(ctx, x, y, w, h, plankW, base, seam, seed = 1, vertical = true) {
  const rng = makeRng(seed);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const span = vertical ? w : h;
  for (let p = 0; p < span; p += plankW) {
    const shade = (rng() - 0.5) * 0.18;
    ctx.fillStyle = shade > 0 ? `rgba(255,230,190,${shade})` : `rgba(0,0,0,${-shade})`;
    if (vertical) ctx.fillRect(x + p, y, plankW, h);
    else ctx.fillRect(x, y + p, w, plankW);
    ctx.fillStyle = seam;
    if (vertical) ctx.fillRect(x + p, y, 2, h);
    else ctx.fillRect(x, y + p, w, 2);
  }
  ctx.restore();
}

export function fogBand(ctx, t, y, height, alpha, speed, seed, color = '220,228,240', width = 1280) {
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const phase = ((t * speed + i * 211 + seed * 97) % (width + 600)) - 300;
    const cy = y + height * (0.2 + 0.6 * smoothNoise1D(i * 1.7, seed));
    const r = height * (0.9 + 0.5 * smoothNoise1D(i * 2.3, seed + 3));
    const g = ctx.createRadialGradient(phase, cy, 0, phase, cy, r * 2.2);
    g.addColorStop(0, `rgba(${color},${alpha})`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(phase - r * 2.2, cy - r * 2.2, r * 4.4, r * 4.4);
  }
  ctx.restore();
}

export function softShadow(ctx, x, y, rx, ry, alpha = 0.35) {
  ctx.save();
  ctx.fillStyle = `rgba(10,6,20,${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function coffeeBush(ctx, x, y, size, seed, leaf = '#2f5e3a', berry = '#c8323a') {
  const rng = makeRng(seed);
  for (let i = 0; i < 14; i++) {
    const a = rng() * Math.PI * 2;
    const d = rng() * size * 0.6;
    ctx.fillStyle = i % 3 === 0 ? '#3d7548' : leaf;
    ctx.beginPath();
    ctx.ellipse(x + Math.cos(a) * d, y - size * 0.5 + Math.sin(a) * d * 0.6, size * 0.32, size * 0.18, a, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = berry;
    ctx.beginPath();
    ctx.arc(x + (rng() - 0.5) * size, y - size * 0.5 + (rng() - 0.5) * size * 0.6, size * 0.06, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function hangingLamp(ctx, x, y, glow, color = '#ffb347') {
  ctx.strokeStyle = '#2a1c14';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y - 30);
  ctx.lineTo(x, y);
  ctx.stroke();
  ctx.fillStyle = '#3a2618';
  ctx.fillRect(x - 9, y, 18, 4);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y + 14, 10, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2618';
  ctx.fillRect(x - 7, y + 24, 14, 4);
  radialGlow(ctx, x, y + 14, 90, color, glow);
}

export function cobbleGround(ctx, seed, y0, y1, base, light, dark) {
  verticalGradient(ctx, 0, y0, 1280, y1 - y0, [[0, dark], [1, base]]);
  const rng = makeRng(seed);
  for (let row = y0; row < y1; row += 14) {
    const depth = (row - y0) / (y1 - y0);
    const stoneW = 18 + depth * 36;
    for (let x = -rng() * stoneW; x < 1280; x += stoneW) {
      ctx.fillStyle = rng() < 0.5 ? light : dark;
      ctx.globalAlpha = 0.18 + rng() * 0.2;
      ctx.beginPath();
      ctx.ellipse(x, row + 6, stoneW * 0.42, 5 + depth * 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}
