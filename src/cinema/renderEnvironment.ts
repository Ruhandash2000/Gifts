import { fbm1D, hash1D, lerp, mixHex } from './noise';
import type { SceneMetrics, WorldState } from './types';

/** Compute responsive layout metrics that frame both phones and desktops cleanly */
export function getSceneMetrics(w: number, h: number): SceneMetrics {
  const unit = Math.min(w / 420, h / 780) * 1.04;
  return {
    horizonY: h * 0.49,
    bankTopY: h * 0.64,
    bankBottomY: h * 0.84,
    benchX: w * 0.46,
    benchY: h * 0.665,
    unit,
    lakeLeftX: -w * 0.08,
    lakeRightX: w * 0.78,
  };
}

/**
 * Exact curving gravel path spline from distant shore (s = 0)
 * to right beside the wooden bench (s = 1).
 * Both the drawn path and the boy's biomechanical feet share this exact spline!
 */
export function getPathPoint(
  s: number,
  w: number,
  h: number,
  m: SceneMetrics
): { x: number; y: number; scale: number; halfWidth: number } {
  const t = Math.max(0, Math.min(1.18, s));
  // Non-linear perspective ease so distance compresses naturally near the horizon
  const p = Math.pow(t, 1.55);
  const startX = w * 0.82;
  const ctrlX = w * 0.88;
  const endX = m.benchX + m.unit * 86;

  const startY = m.horizonY + h * 0.045;
  const ctrlY = h * 0.59;
  const endY = m.benchY + m.unit * 14;

  const inv = 1 - p;
  const x = inv * inv * startX + 2 * inv * p * ctrlX + p * p * endX;
  const y = inv * inv * startY + 2 * inv * p * ctrlY + p * p * endY;
  const scale = lerp(0.24, 1.02, p);
  const halfWidth = lerp(m.unit * 10, m.unit * 46, p);
  return { x, y, scale, halfWidth };
}

export function drawSkyAndClouds(
  ctx: CanvasRenderingContext2D,
  state: WorldState,
  m: SceneMetrics
) {
  const { width: w, height: h, bloom, time } = state;

  // Sky gradient: warm cotton paper -> golden sunset blush during bloom
  const skyGrad = ctx.createLinearGradient(0, 0, 0, m.horizonY + h * 0.06);
  skyGrad.addColorStop(0, mixHex('#F4F1EA', '#C9CFD2', bloom));
  skyGrad.addColorStop(0.42, mixHex('#F2EEE5', '#E3CBBF', bloom));
  skyGrad.addColorStop(0.76, mixHex('#EDE7DC', '#EED3B6', bloom));
  skyGrad.addColorStop(1, mixHex('#E7E0D3', '#F2DEC2', bloom));
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-w * 0.2, -h * 0.2, w * 1.4, m.horizonY + h * 0.28);

  // Soft low setting sun (left-center horizon)
  const sunX = w * 0.34;
  const sunY = m.horizonY - h * 0.035;
  const sunPulse = 1 + Math.sin(time * 0.7) * 0.025;
  const sunGlow = ctx.createRadialGradient(
    sunX,
    sunY,
    m.unit * 6,
    sunX,
    sunY,
    m.unit * 185 * sunPulse
  );
  sunGlow.addColorStop(0, mixHex('#FBF9F4', '#FFF1D9', bloom, 0.92));
  sunGlow.addColorStop(0.32, mixHex('#EFEAE0', '#F2C9A5', bloom, 0.52));
  sunGlow.addColorStop(0.68, mixHex('#EAE3D6', '#E4B2A5', bloom, 0.2));
  sunGlow.addColorStop(1, 'rgba(244, 241, 234, 0)');
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, m.unit * 190 * sunPulse, 0, Math.PI * 2);
  ctx.fill();

  // Crisp subtle sun disc
  ctx.fillStyle = mixHex('#FBF9F4', '#FFF5E4', bloom, 0.85);
  ctx.beginPath();
  ctx.arc(sunX, sunY, m.unit * 26, 0, Math.PI * 2);
  ctx.fill();

  // 4 parallax ink-wash drifting cloud layers
  for (const c of state.clouds) {
    const cx = c.x * w;
    const cy = c.y * h + Math.sin(time * 0.22 + c.seed) * 2.5;
    const cw = c.width * w;
    const ch = c.height * m.unit;

    ctx.save();
    ctx.translate(cx, cy);
    const cloudColor =
      c.layer % 2 === 0
        ? mixHex('#CFC9BE', '#E9D2C4', bloom, c.alpha * (0.9 + bloom * 0.35))
        : mixHex('#DFD9CE', '#F2E5D8', bloom, c.alpha * (0.95 + bloom * 0.25));
    ctx.fillStyle = cloudColor;

    // Multi-lobe painterly ink-wash cloud silhouette
    const lobes = 5;
    ctx.beginPath();
    ctx.ellipse(0, 0, cw * 0.45, ch * 0.48, 0, 0, Math.PI * 2);
    for (let i = 0; i < lobes; i++) {
      const f = (i - (lobes - 1) / 2) / (lobes / 2);
      const lx = f * cw * 0.38;
      const ly = -ch * (0.12 + hash1D(c.seed + i * 3.1) * 0.35) + Math.abs(f) * ch * 0.14;
      const rx = cw * (0.18 + hash1D(c.seed + i * 7.4) * 0.12);
      const ry = ch * (0.34 + hash1D(c.seed + i * 5.2) * 0.24);
      ctx.moveTo(lx + rx, ly);
      ctx.ellipse(lx, ly, rx, ry, 0, 0, Math.PI * 2);
    }
    ctx.fill();

    // Soft graphite underside contour
    ctx.strokeStyle = mixHex('#A6A095', '#C7A79B', bloom, c.alpha * 0.42);
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(-cw * 0.48, ch * 0.22);
    ctx.quadraticCurveTo(0, ch * 0.36, cw * 0.46, ch * 0.2);
    ctx.stroke();
    ctx.restore();
  }
}

export function drawDistantHillsAndTrees(
  ctx: CanvasRenderingContext2D,
  state: WorldState,
  m: SceneMetrics
) {
  const { width: w, bloom, time, windValue } = state;

  // Far misty treeline / hills
  ctx.fillStyle = mixHex('#CFCBC3', '#A6AF9F', bloom, 0.58);
  ctx.beginPath();
  ctx.moveTo(-w * 0.15, m.horizonY + 4);
  const steps = 42;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = lerp(-w * 0.15, w * 1.15, t);
    const mound = fbm1D(t * 9.2 + 1.3, 3);
    const crown = Math.sin(t * 36) * 2.5 + mound * 38 * m.unit;
    ctx.lineTo(x, m.horizonY - crown - 6 * m.unit);
  }
  ctx.lineTo(w * 1.15, m.horizonY + 6);
  ctx.closePath();
  ctx.fill();

  // Mid-distance swaying trees along the far bank
  const treeDefs = [
    { x: 0.58, h: 48, r: 22, seed: 1.2 },
    { x: 0.65, h: 58, r: 26, seed: 2.7 },
    { x: 0.72, h: 44, r: 20, seed: 4.1 },
    { x: 0.88, h: 72, r: 34, seed: 5.9 },
    { x: 0.96, h: 86, r: 40, seed: 7.3 },
    { x: 0.08, h: 54, r: 26, seed: 8.6 },
  ];

  for (const tr of treeDefs) {
    const tx = w * tr.x;
    const ty = m.horizonY + 4 * m.unit;
    const sway =
      Math.sin(time * 1.15 + tr.seed) * (2.5 + windValue * 6) * m.unit +
      windValue * 5 * m.unit;

    // Trunk
    ctx.strokeStyle = mixHex('#6F6B64', '#6E5F54', bloom, 0.65);
    ctx.lineWidth = Math.max(1.2, 2.2 * m.unit);
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + sway * 0.25, ty - tr.h * 0.45 * m.unit, tx + sway * 0.6, ty - tr.h * 0.75 * m.unit);
    ctx.stroke();

    // Soft multi-puff canopy
    const cy = ty - tr.h * 0.78 * m.unit;
    const rad = tr.r * m.unit;
    ctx.fillStyle = mixHex('#B8B4AC', '#8C9B7C', bloom, 0.68);
    ctx.beginPath();
    ctx.ellipse(tx + sway, cy, rad, rad * 0.82, 0, 0, Math.PI * 2);
    ctx.ellipse(tx + sway - rad * 0.48, cy + rad * 0.22, rad * 0.68, rad * 0.56, 0, 0, Math.PI * 2);
    ctx.ellipse(tx + sway + rad * 0.5, cy + rad * 0.16, rad * 0.72, rad * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Graphite canopy accent stroke
    ctx.strokeStyle = mixHex('#6A6660', '#5E6E52', bloom, 0.32);
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(tx + sway, cy, rad * 0.92, Math.PI * 1.05, Math.PI * 1.92);
    ctx.stroke();
  }
}

export function drawRipplingLake(
  ctx: CanvasRenderingContext2D,
  state: WorldState,
  m: SceneMetrics
) {
  const { width: w, height: h, time, bloom, windValue, ripples } = state;
  const lakeBottomY = m.bankTopY + h * 0.04;

  // Water base gradient
  const waterGrad = ctx.createLinearGradient(0, m.horizonY, 0, lakeBottomY);
  waterGrad.addColorStop(0, mixHex('#E7E2D8', '#E9D3BE', bloom));
  waterGrad.addColorStop(0.28, mixHex('#D8D3C9', '#B9C4C0', bloom));
  waterGrad.addColorStop(0.68, mixHex('#C8C3B9', '#8EA3A2', bloom));
  waterGrad.addColorStop(1, mixHex('#B9B4AA', '#7A8E8C', bloom));
  ctx.fillStyle = waterGrad;
  ctx.fillRect(-w * 0.15, m.horizonY, w * 1.3, lakeBottomY - m.horizonY + 8);

  // Shimmering inverted sun path reflection
  const sunX = w * 0.34;
  const bands = 24;
  for (let i = 0; i < bands; i++) {
    const t = i / bands;
    const y = lerp(m.horizonY + 3, lakeBottomY - 6, Math.pow(t, 1.35));
    const waveOffset = Math.sin(time * (1.8 + t * 1.2) + i * 1.7) * (6 + t * 18) * m.unit;
    const bw = lerp(22, 86, t) * m.unit * (0.75 + 0.35 * Math.sin(time * 2.4 + i));
    const alpha = lerp(0.55, 0.18, t);
    ctx.fillStyle = mixHex('#FBF9F4', '#FFEED4', bloom, alpha);
    ctx.fillRect(sunX + waveOffset - bw / 2, y, bw, Math.max(1.2, lerp(1.1, 3.2, t) * m.unit));
  }

  // Soft undulating dark reflections of far shore trees
  for (let i = 0; i < 16; i++) {
    const t = i / 16;
    const rx = lerp(w * 0.02, w * 0.78, t);
    const len = (18 + hash1D(i * 9.3) * 32) * m.unit;
    const ry = m.horizonY + 6 + hash1D(i * 4.7) * (lakeBottomY - m.horizonY) * 0.55;
    const sway = Math.sin(time * 1.5 + i * 1.9 + windValue) * 9 * m.unit;
    ctx.strokeStyle = mixHex('#8C8880', '#5E726B', bloom, 0.22);
    ctx.lineWidth = 1.2 + hash1D(i * 2.1) * 1.5;
    ctx.beginPath();
    ctx.moveTo(rx + sway - len * 0.5, ry);
    ctx.lineTo(rx + sway + len * 0.5, ry);
    ctx.stroke();
  }

  // 64 perspective horizontal moving wave ripples
  ctx.lineCap = 'round';
  for (let i = 0; i < 64; i++) {
    const depth = (i + 0.5) / 64;
    const y = lerp(m.horizonY + 4, lakeBottomY - 4, Math.pow(depth, 1.4));
    const speed = (10 + depth * 28) * (0.65 + windValue * 0.5);
    const baseLen = lerp(14, 62, depth) * m.unit;
    const xRaw = ((hash1D(i * 17.3) * (w + 180) + time * speed) % (w + 180)) - 90;
    const waveY = Math.sin(time * 2.2 + i * 0.9) * (0.8 + depth * 1.6);
    const isHighlight = i % 3 === 0;

    ctx.strokeStyle = isHighlight
      ? mixHex('#FBF9F4', '#FCEAD6', bloom, lerp(0.28, 0.48, depth))
      : mixHex('#7A756D', '#4A605E', bloom, lerp(0.14, 0.28, depth));
    ctx.lineWidth = lerp(0.65, 1.55, depth);
    ctx.beginPath();
    ctx.moveTo(xRaw, y + waveY);
    ctx.quadraticCurveTo(xRaw + baseLen * 0.5, y - waveY, xRaw + baseLen, y + waveY * 0.5);
    ctx.stroke();
  }

  // Interactive & ambient expanding water ripples
  for (const r of ripples) {
    const p = r.age / r.maxAge;
    if (p >= 1) continue;
    const rx = r.x * w;
    const ry = r.y * h;
    const ease = 1 - Math.pow(1 - p, 2.2);
    const rad = ease * r.maxRadius * m.unit;
    const alpha = (1 - p) * r.strength;

    for (let ring = 0; ring < 3; ring++) {
      const rr = rad - ring * 9 * m.unit;
      if (rr <= 2) continue;
      const ringAlpha = alpha * (1 - ring * 0.28);
      ctx.strokeStyle = mixHex('#FBF9F4', '#FFF3DF', bloom, ringAlpha * 0.78);
      ctx.lineWidth = Math.max(0.8, (1.8 - ring * 0.35) * m.unit);
      ctx.beginPath();
      ctx.ellipse(rx, ry, rr, rr * 0.26, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = mixHex('#5E5A54', '#3E5554', bloom, ringAlpha * 0.32);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.ellipse(rx, ry + 1.5, rr * 0.98, rr * 0.24, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

export function drawBirds(
  ctx: CanvasRenderingContext2D,
  state: WorldState,
  m: SceneMetrics
) {
  const { width: w, height: h, bloom } = state;

  for (const b of state.birds) {
    const px = b.x * w;
    const py = b.y * h + Math.sin(b.wingPhase * 0.45) * 4 * b.scale;
    const span = (b.layer === 'far' ? 8 : 13) * b.scale * m.unit;
    const isGliding = b.glideTimer > 0;
    const flap = isGliding ? Math.sin(b.wingPhase * 0.3) * 0.18 : Math.sin(b.wingPhase);
    const wingTipY = flap * span * 0.56;
    const midY = -span * 0.18 + flap * span * 0.16;

    ctx.save();
    ctx.strokeStyle =
      b.layer === 'far'
        ? mixHex('#4F4C46', '#46413C', bloom, 0.48)
        : mixHex('#2B2926', '#2A2520', bloom, 0.72);
    ctx.lineWidth = (b.layer === 'far' ? 1.0 : 1.45) * Math.max(0.85, m.unit * 0.85);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Articulated two-joint gull/swallow wings
    ctx.beginPath();
    ctx.moveTo(px - span, py + wingTipY);
    ctx.quadraticCurveTo(px - span * 0.48, py + midY, px, py);
    ctx.quadraticCurveTo(px + span * 0.48, py + midY, px + span, py + wingTipY);
    ctx.stroke();

    // Faint body dot on closer birds
    if (b.layer === 'mid') {
      ctx.fillStyle = mixHex('#2B2926', '#2A2520', bloom, 0.65);
      ctx.beginPath();
      ctx.ellipse(px, py + 0.8, 2.1 * b.scale * m.unit, 1.1 * b.scale * m.unit, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

export function drawShoreAndPath(
  ctx: CanvasRenderingContext2D,
  state: WorldState,
  m: SceneMetrics
) {
  const { width: w, height: h, bloom, time, windValue } = state;

  // Grassy shoreline bank
  const bankGrad = ctx.createLinearGradient(0, m.bankTopY - 12, 0, h);
  bankGrad.addColorStop(0, mixHex('#D7D2C7', '#9CA988', bloom));
  bankGrad.addColorStop(0.35, mixHex('#E4DFD5', '#B5BE9B', bloom));
  bankGrad.addColorStop(1, mixHex('#EFECE4', '#CDD1B8', bloom));
  ctx.fillStyle = bankGrad;
  ctx.beginPath();
  ctx.moveTo(-w * 0.15, m.bankTopY + 12 * m.unit);
  ctx.quadraticCurveTo(w * 0.25, m.bankTopY - 8 * m.unit, w * 0.56, m.bankTopY + 4 * m.unit);
  ctx.quadraticCurveTo(w * 0.72, m.horizonY + h * 0.08, w * 0.92, m.horizonY + h * 0.02);
  ctx.lineTo(w * 1.15, m.horizonY + h * 0.02);
  ctx.lineTo(w * 1.15, h * 1.15);
  ctx.lineTo(-w * 0.15, h * 1.15);
  ctx.closePath();
  ctx.fill();

  // Gentle shoreline lapping foam line
  ctx.strokeStyle = mixHex('#FBF9F4', '#F8EDE0', bloom, 0.55);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    const x = lerp(-w * 0.05, w * 0.7, t);
    const lap = Math.sin(time * 2.1 + t * 12) * 1.8;
    const y = m.bankTopY + Math.sin(t * Math.PI) * -6 * m.unit + 6 * m.unit + lap;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // S-curving gravel path (built from the exact same spline the boy walks!)
  const leftEdge: Array<{ x: number; y: number }> = [];
  const rightEdge: Array<{ x: number; y: number }> = [];
  const steps = 32;
  for (let i = 0; i <= steps; i++) {
    const s = (i / steps) * 1.16;
    const pt = getPathPoint(s, w, h, m);
    leftEdge.push({ x: pt.x - pt.halfWidth, y: pt.y });
    rightEdge.push({ x: pt.x + pt.halfWidth, y: pt.y });
  }

  ctx.fillStyle = mixHex('#ECE7DC', '#E4D8C6', bloom, 0.95);
  ctx.beginPath();
  ctx.moveTo(leftEdge[0].x, leftEdge[0].y);
  for (let i = 1; i < leftEdge.length; i++) ctx.lineTo(leftEdge[i].x, leftEdge[i].y);
  for (let i = rightEdge.length - 1; i >= 0; i--) ctx.lineTo(rightEdge[i].x, rightEdge[i].y);
  ctx.closePath();
  ctx.fill();

  // Graphite path border contours
  ctx.strokeStyle = mixHex('#8C867B', '#9D8C78', bloom, 0.46);
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  leftEdge.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
  ctx.beginPath();
  rightEdge.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();

  // Subtle pebbles along the gravel path
  ctx.fillStyle = mixHex('#9B958B', '#9C8D7B', bloom, 0.42);
  for (let i = 0; i < 42; i++) {
    const s = 0.08 + hash1D(i * 6.3) * 1.02;
    const pt = getPathPoint(s, w, h, m);
    const px = pt.x + (hash1D(i * 12.1) * 2 - 1) * pt.halfWidth * 0.82;
    const py = pt.y + (hash1D(i * 4.9) - 0.5) * 4 * m.unit;
    ctx.beginPath();
    ctx.ellipse(px, py, (1 + pt.scale * 2.2) * m.unit, (0.5 + pt.scale * 0.9) * m.unit, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dynamic wind-swaying shoreline grasses & reeds (64 individual blades)
  ctx.lineCap = 'round';
  for (let i = 0; i < 64; i++) {
    const side = i < 40 ? 'left' : 'right';
    const t = hash1D(i * 21.7);
    const gx =
      side === 'left'
        ? lerp(w * 0.02, w * 0.68, t)
        : lerp(w * 0.64, w * 0.98, t);
    const gy =
      side === 'left'
        ? m.bankTopY + (hash1D(i * 7.1) * 0.14 + 0.01) * h
        : lerp(m.horizonY + h * 0.08, m.bankBottomY, hash1D(i * 8.4));

    const bladeH = (10 + hash1D(i * 3.3) * 16) * m.unit;
    const wave = Math.sin(time * 2.2 + gx * 0.025 + i) * 3.5;
    const bend = (wave + windValue * 11) * m.unit;

    ctx.strokeStyle =
      i % 2 === 0
        ? mixHex('#6C675E', '#627350', bloom, 0.56)
        : mixHex('#88837A', '#7E8F69', bloom, 0.48);
    ctx.lineWidth = Math.max(0.8, 1.2 * m.unit);
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + bend * 0.4, gy - bladeH * 0.55, gx + bend, gy - bladeH);
    ctx.stroke();
  }

  // Two tiny fallen faded-rose petals resting near the bench base
  const fallen = [
    { x: m.benchX - 58 * m.unit, y: m.benchY + 18 * m.unit, r: 0.4 },
    { x: m.benchX - 42 * m.unit, y: m.benchY + 26 * m.unit, r: -0.35 },
  ];
  for (const fp of fallen) {
    ctx.save();
    ctx.translate(fp.x, fp.y);
    ctx.rotate(fp.r);
    ctx.fillStyle = mixHex('#A8877F', '#C48A82', bloom, 0.78);
    ctx.beginPath();
    ctx.ellipse(0, 0, 4.2 * m.unit, 2.3 * m.unit, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawBenchBack(
  ctx: CanvasRenderingContext2D,
  state: WorldState,
  m: SceneMetrics
) {
  const { bloom } = state;
  const u = m.unit;
  const x = m.benchX;
  const y = m.benchY;

  // Long slatted sunset shadow cast from left to right across the ground
  ctx.save();
  ctx.fillStyle = mixHex('#5C5852', '#4D473E', bloom, 0.16);
  ctx.beginPath();
  ctx.moveTo(x - 42 * u, y + 4 * u);
  ctx.lineTo(x + 48 * u, y + 4 * u);
  ctx.lineTo(x + 98 * u, y + 26 * u);
  ctx.lineTo(x + 8 * u, y + 26 * u);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Legs
  ctx.strokeStyle = mixHex('#3D3A35', '#4E3F35', bloom);
  ctx.lineWidth = 4.2 * u;
  ctx.lineCap = 'round';
  const legs = [-36, -24, 24, 36];
  for (const lx of legs) {
    ctx.beginPath();
    ctx.moveTo(x + lx * u, y - 16 * u);
    ctx.lineTo(x + lx * u, y + 6 * u);
    ctx.stroke();
  }

  // Wooden seat plank (bench faces away toward the lake)
  ctx.fillStyle = mixHex('#B2ABA0', '#A38C74', bloom);
  ctx.strokeStyle = mixHex('#3B3833', '#493A2E', bloom);
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.roundRect(x - 45 * u, y - 19 * u, 90 * u, 9 * u, 1.5);
  ctx.fill();
  ctx.stroke();
}

export function drawBenchBackrest(
  ctx: CanvasRenderingContext2D,
  state: WorldState,
  m: SceneMetrics
) {
  const { bloom } = state;
  const u = m.unit;
  const x = m.benchX;
  const y = m.benchY;

  // Backrest vertical uprights
  ctx.strokeStyle = mixHex('#393631', '#46372C', bloom);
  ctx.lineWidth = 3.2 * u;
  ctx.beginPath();
  ctx.moveTo(x - 32 * u, y - 18 * u);
  ctx.lineTo(x - 34 * u, y - 42 * u);
  ctx.moveTo(x + 32 * u, y - 18 * u);
  ctx.lineTo(x + 34 * u, y - 42 * u);
  ctx.stroke();

  // Two backrest slats (drawn cleanly behind girl's hair / over lower torso)
  const slats = [
    { dy: -39, h: 7.5 },
    { dy: -29, h: 7.5 },
  ];
  for (const sl of slats) {
    ctx.fillStyle = mixHex('#A69E93', '#967F68', bloom);
    ctx.strokeStyle = mixHex('#383530', '#45362B', bloom);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(x - 44 * u, y + sl.dy * u, 88 * u, sl.h * u, 1.5);
    ctx.fill();
    ctx.stroke();
  }
}

export function drawWeepingWillow(
  ctx: CanvasRenderingContext2D,
  state: WorldState,
  m: SceneMetrics
) {
  const { width: w, bloom, time, windValue } = state;
  const u = m.unit;
  const rootX = w * 0.14;
  const rootY = m.bankTopY + 58 * u;
  const trunkFlex = windValue * 6 * u;

  // Soft ink-wash canopy halo behind branches
  ctx.fillStyle = mixHex('#CBC6BC', '#98A887', bloom, 0.28);
  ctx.beginPath();
  ctx.ellipse(rootX + 42 * u + trunkFlex, rootY - 215 * u, 128 * u, 84 * u, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Expressive gnarled trunk
  ctx.fillStyle = mixHex('#68635B', '#645446', bloom);
  ctx.strokeStyle = mixHex('#2B2824', '#332A22', bloom);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(rootX - 24 * u, rootY + 12 * u);
  ctx.quadraticCurveTo(rootX - 10 * u, rootY - 35 * u, rootX - 13 * u, rootY - 110 * u);
  ctx.quadraticCurveTo(rootX - 16 * u + trunkFlex * 0.4, rootY - 175 * u, rootX + 18 * u + trunkFlex, rootY - 228 * u);
  ctx.lineTo(rootX + 34 * u + trunkFlex, rootY - 222 * u);
  ctx.quadraticCurveTo(rootX + 8 * u + trunkFlex * 0.4, rootY - 165 * u, rootX + 12 * u, rootY - 108 * u);
  ctx.quadraticCurveTo(rootX + 16 * u, rootY - 35 * u, rootX + 28 * u, rootY + 12 * u);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bark pencil grain lines
  ctx.strokeStyle = mixHex('#2D2A26', '#2E251E', bloom, 0.4);
  ctx.lineWidth = 0.85;
  for (let i = 0; i < 6; i++) {
    const ox = (i - 2.5) * 4.2 * u;
    ctx.beginPath();
    ctx.moveTo(rootX + ox, rootY + 4 * u);
    ctx.quadraticCurveTo(rootX + ox * 0.6, rootY - 75 * u, rootX + ox * 0.4 + trunkFlex * 0.3, rootY - 150 * u);
    ctx.stroke();
  }

  // Primary overarching boughs
  const boughs = [
    { cx: 45, cy: -265, ex: 118, ey: -252 },
    { cx: 68, cy: -292, ex: 174, ey: -222 },
    { cx: -22, cy: -275, ex: -62, ey: -232 },
  ];
  ctx.strokeStyle = mixHex('#433F3A', '#4B3E33', bloom);
  ctx.lineWidth = 5.2 * u;
  ctx.lineCap = 'round';
  for (const b of boughs) {
    ctx.beginPath();
    ctx.moveTo(rootX + 24 * u + trunkFlex, rootY - 220 * u);
    ctx.quadraticCurveTo(
      rootX + b.cx * u + trunkFlex * 1.1,
      rootY + b.cy * u,
      rootX + b.ex * u + trunkFlex * 1.4,
      rootY + b.ey * u
    );
    ctx.stroke();
  }

  // 42 physics-driven multi-segment hanging willow fronds
  const frondCount = 42;
  for (let i = 0; i < frondCount; i++) {
    const f = i / (frondCount - 1);
    const anchorX = rootX + lerp(-62, 178, f) * u + trunkFlex * 1.2;
    const anchorY = rootY + (-235 - Math.sin(f * Math.PI) * 48 + hash1D(i * 5.3) * 18) * u;
    const frondLen = (108 + hash1D(i * 11.7) * 125) * u;
    const phase = i * 0.65;
    const segs = 6;

    const pts: Array<{ x: number; y: number }> = [{ x: anchorX, y: anchorY }];
    let cx = anchorX;
    let cy = anchorY;
    const stepLen = frondLen / segs;

    for (let s = 1; s <= segs; s++) {
      const k = s / segs;
      const sway =
        Math.sin(time * (1.25 + k * 0.55) + phase - k * 1.4) * (4.5 + k * 10) * u +
        windValue * (9 + k * 24) * u;
      cx += sway * 0.24;
      cy += stepLen * (1 - Math.abs(windValue) * 0.06 * k);
      pts.push({ x: cx, y: cy });
    }

    // Frond stem
    ctx.strokeStyle = mixHex('#58544D', '#5D6E51', bloom, 0.58);
    ctx.lineWidth = Math.max(0.7, 1.05 * u);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let s = 1; s < pts.length; s++) {
      const prev = pts[s - 1];
      const curr = pts[s];
      ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) / 2, (prev.y + curr.y) / 2);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();

    // Fine willow leaf strokes along the frond
    for (let s = 1; s < pts.length; s++) {
      const p = pts[s];
      const side = s % 2 === 0 ? 1 : -1;
      ctx.fillStyle = mixHex('#8A857C', '#7D926B', bloom, 0.55);
      ctx.beginPath();
      ctx.ellipse(p.x + side * 3 * u, p.y, 4.4 * u, 1.6 * u, side * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Delicate muted faded-rose (#A8877F) 5-petal blossoms on select hanging fronds
    if (i % 6 === 1 || i % 9 === 4) {
      const bp = pts[Math.min(pts.length - 1, 3 + (i % 3))];
      drawBlossomCluster(ctx, bp.x, bp.y, 4.6 * u, bloom);
    }
  }
}

function drawBlossomCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  bloom: number
) {
  ctx.save();
  ctx.translate(x, y);
  const fill = mixHex('#A8877F', '#CE8C86', bloom, 0.78);
  const stroke = mixHex('#7D6059', '#995E59', bloom, 0.48);
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 0.65;
  for (let p = 0; p < 5; p++) {
    const a = (p / 5) * Math.PI * 2;
    ctx.beginPath();
    ctx.ellipse(Math.cos(a) * radius * 0.75, Math.sin(a) * radius * 0.75, radius * 0.58, radius * 0.42, a, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = mixHex('#7E5F58', '#E5C48F', bloom, 0.85);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawPetals(
  ctx: CanvasRenderingContext2D,
  state: WorldState,
  m: SceneMetrics
) {
  const { bloom } = state;
  for (const p of state.petals) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = mixHex('#A8877F', '#D4918B', Math.min(1, bloom + p.colorMix * 0.25), p.alpha);
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size * m.unit, p.size * 0.56 * m.unit, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
