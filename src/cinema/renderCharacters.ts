import { lerp, mixHex } from './noise';
import { getPathPoint } from './renderEnvironment';
import type { SceneMetrics, WorldState } from './types';

function drawSmallAlbum(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  rot: number,
  bloom: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = mixHex('#ECE8DF', '#F3EDE3', bloom);
  ctx.strokeStyle = mixHex('#383530', '#4A4038', bloom);
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, 1.5);
  ctx.fill();
  ctx.stroke();

  // Subtle spine
  ctx.strokeStyle = mixHex('#7D776E', '#8C7A6B', bloom, 0.7);
  ctx.beginPath();
  ctx.moveTo(-w * 0.34, -h / 2 + 1);
  ctx.lineTo(-w * 0.34, h / 2 - 1);
  ctx.stroke();

  // Tiny faded-rose pressed flower motif on the cover
  ctx.fillStyle = mixHex('#A8877F', '#CE8C86', bloom, 0.9);
  ctx.beginPath();
  ctx.arc(w * 0.06, -h * 0.04, Math.max(1.8, w * 0.14), 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8A8F7E';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(w * 0.06, h * 0.08);
  ctx.lineTo(w * 0.04, h * 0.3);
  ctx.stroke();
  ctx.restore();
}

/**
 * The seated young woman facing the river from the wooden park bench.
 * Features breathing shoulders, 14 wind-rippling hair strands, expressive
 * head turns (looking left over the water, then right toward the path),
 * and articulated arms that rise smoothly to receive the album.
 */
export function drawSeatedGirl(
  ctx: CanvasRenderingContext2D,
  state: WorldState,
  m: SceneMetrics
) {
  const { time, windValue, bloom, girlHeadTurn, handoverProgress, hasAlbum } = state;
  const u = m.unit;
  const breathe = Math.sin(time * 1.45) * 1.4 * u;
  const bx = m.benchX - 4 * u;
  const by = m.benchY - 18 * u;

  ctx.save();
  ctx.translate(bx, by);

  // Subtle flat shoes beneath the bench
  ctx.fillStyle = mixHex('#383530', '#4A3F39', bloom);
  ctx.beginPath();
  ctx.ellipse(-7 * u, 21 * u, 5.2 * u, 2.5 * u, 0.1, 0, Math.PI * 2);
  ctx.ellipse(6 * u, 21 * u, 5.2 * u, 2.5 * u, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Calves / ankles softly drawn
  ctx.fillStyle = mixHex('#E7E2D8', '#E5CFC2', bloom);
  ctx.strokeStyle = mixHex('#433F3A', '#56473F', bloom, 0.85);
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.roundRect(-9.5 * u, 6 * u, 5 * u, 14 * u, 2);
  ctx.roundRect(3.5 * u, 6 * u, 5 * u, 14 * u, 2);
  ctx.fill();
  ctx.stroke();

  // Modest monochrome midi dress skirt draped on the bench seat (slight wind flutter)
  const hemFlutter = windValue * 3.5 * u;
  ctx.fillStyle = mixHex('#DBD6CC', '#DDD1C8', bloom);
  ctx.strokeStyle = mixHex('#2E2B27', '#403731', bloom);
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(-14 * u, -10 * u);
  ctx.lineTo(14 * u, -10 * u);
  ctx.quadraticCurveTo(20 * u + hemFlutter * 0.5, 4 * u, 19 * u + hemFlutter, 11 * u);
  ctx.quadraticCurveTo(0, 14 * u, -18 * u + hemFlutter * 0.6, 11 * u);
  ctx.quadraticCurveTo(-19 * u, 3 * u, -14 * u, -10 * u);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Torso (gently leaning right during handover)
  const lean = handoverProgress * 0.08 + girlHeadTurn * 0.025;
  ctx.save();
  ctx.translate(0, -10 * u);
  ctx.rotate(lean);

  ctx.fillStyle = mixHex('#E2DDD4', '#E5D8CE', bloom);
  ctx.strokeStyle = mixHex('#2B2824', '#3E352E', bloom);
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(-12 * u, 0);
  ctx.quadraticCurveTo(-15 * u, -24 * u + breathe, -10 * u, -34 * u + breathe);
  ctx.lineTo(10 * u, -34 * u + breathe);
  ctx.quadraticCurveTo(15 * u, -24 * u + breathe, 12 * u, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Soft shoulder/waist dress folds
  ctx.strokeStyle = mixHex('#757068', '#857367', bloom, 0.45);
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(-5 * u, -2 * u);
  ctx.quadraticCurveTo(-6 * u, -16 * u, -4 * u, -26 * u + breathe);
  ctx.moveTo(5 * u, -2 * u);
  ctx.quadraticCurveTo(6 * u, -16 * u, 4 * u, -26 * u + breathe);
  ctx.stroke();

  // Right articulated arm (reaches smoothly outward to accept the album)
  const reach = handoverProgress;
  const shoulderX = 11 * u;
  const shoulderY = -28 * u + breathe;
  const handX = lerp(16, 46, reach) * u;
  const handY = lerp(-4, -22, reach) * u;
  const elbowX = lerp(18, 30, reach) * u;
  const elbowY = lerp(-15, -18, reach) * u;

  ctx.strokeStyle = mixHex('#E2DDD4', '#E5D8CE', bloom);
  ctx.lineWidth = 6.5 * u;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(shoulderX, shoulderY);
  ctx.quadraticCurveTo(elbowX, elbowY, handX, handY);
  ctx.stroke();

  ctx.strokeStyle = mixHex('#2E2B27', '#403731', bloom);
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(shoulderX + 2 * u, shoulderY - 2 * u);
  ctx.quadraticCurveTo(elbowX + 2 * u, elbowY - 2 * u, handX, handY - 2 * u);
  ctx.stroke();

  // Small delicate hand
  ctx.fillStyle = mixHex('#EBE6DC', '#EAD6C8', bloom);
  ctx.beginPath();
  ctx.ellipse(handX + 2 * u, handY, 3.8 * u, 2.6 * u, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // If she holds the album, draw it resting gently in her lap/hands
  if (hasAlbum === 'girl') {
    drawSmallAlbum(ctx, 10 * u, -11 * u + breathe * 0.5, 19 * u, 13 * u, -0.14, bloom);
  }

  // Head (turns gently left over river -> forward -> right toward approaching boy)
  const headX = girlHeadTurn * 2.5 * u;
  const headY = -44 * u + breathe;
  ctx.fillStyle = mixHex('#EAE5DC', '#EAD5C6', bloom);
  ctx.strokeStyle = mixHex('#2B2824', '#3D342D', bloom);
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.ellipse(headX, headY, 9.2 * u, 10.8 * u, girlHeadTurn * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Back of long dark hair + 14 individual wind-rippling strands
  ctx.fillStyle = mixHex('#302D2A', '#312622', bloom);
  ctx.beginPath();
  ctx.ellipse(headX - girlHeadTurn * 1.2 * u, headY - 2.2 * u, 10.4 * u, 10.4 * u, 0, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 14; i++) {
    const f = (i / 13) * 2 - 1;
    const sx = headX + f * 8.8 * u;
    const sy = headY - 3 * u;
    const len = (24 + Math.cos(f * 1.4) * 11) * u;
    const wave =
      Math.sin(time * 2.1 + i * 0.55) * 3.2 * u +
      windValue * (7 + Math.abs(f) * 3.5) * u;
    ctx.strokeStyle =
      i % 3 === 0
        ? mixHex('#4B4640', '#4D3D36', bloom, 0.85)
        : mixHex('#262320', '#271E1A', bloom, 0.92);
    ctx.lineWidth = Math.max(1.2, 2.2 * u);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + wave * 0.5, sy + len * 0.55, sx + wave, sy + len);
    ctx.stroke();
  }

  ctx.restore();
  ctx.restore();
}

/**
 * The young man walking along the exact S-curving gravel path.
 * Uses full articulated 2-segment leg kinematics (hip -> knee -> ankle -> shoe),
 * vertical stride bob, arm swing, wind-tousled wavy middle-parted dark hair,
 * artistic diagonal charcoal-scribbled face when approaching, and a clean
 * back-view turnaround when walking away into the distance!
 */
export function drawWalkingBoy(
  ctx: CanvasRenderingContext2D,
  state: WorldState,
  m: SceneMetrics
) {
  const {
    width: w,
    height: h,
    time,
    windValue,
    bloom,
    boyProgress,
    boyWalking,
    boyWalkCycle,
    boyTurnProgress,
    handoverProgress,
    hasAlbum,
  } = state;

  const pt = getPathPoint(boyProgress, w, h, m);
  const u = m.unit * pt.scale;
  const x = pt.x;
  const groundY = pt.y;

  const strideAmp = boyWalking ? 1 : 0;
  const bob = boyWalking ? Math.abs(Math.sin(boyWalkCycle)) * -3.8 * u : 0;
  const isFacingBack = boyTurnProgress > 0.5;

  ctx.save();
  ctx.translate(x, groundY);

  // Dynamic soft sunset ground shadow cast to the right
  ctx.fillStyle = mixHex('#4A4640', '#3F3931', bloom, 0.22);
  ctx.beginPath();
  ctx.ellipse(18 * u, 2 * u, 22 * u, 6.5 * u, 0.16, 0, Math.PI * 2);
  ctx.fill();

  const hipY = -48 * u + bob;

  // --- Articulated 2-segment legs (Left & Right) ---
  const drawLeg = (phaseOffset: number, side: -1 | 1) => {
    const phase = boyWalkCycle + phaseOffset;
    const swing = Math.sin(phase) * strideAmp;
    const lift = Math.max(0, Math.cos(phase)) * strideAmp;

    const hipX = side * 6.8 * u;
    // Perspective depth stride scaled by path direction
    const strideSpan = 10.5 * u * swing;
    const footX = hipX + strideSpan * (isFacingBack ? 0.55 : 0.72);
    const footY = -lift * 5.5 * u;
    const kneeX = lerp(hipX, footX, 0.5) + side * 0.8 * u;
    const kneeY = lerp(hipY, footY, 0.52) - lift * 3.2 * u;

    // Dark tailored trousers
    ctx.strokeStyle = mixHex('#43403B', '#3E4145', bloom);
    ctx.lineWidth = 10.2 * u;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(hipX, hipY);
    ctx.lineTo(kneeX, kneeY);
    ctx.lineTo(footX, footY - 3 * u);
    ctx.stroke();

    // Subtle graphite pant highlight/outline
    ctx.strokeStyle = mixHex('#24221F', '#232629', bloom, 0.65);
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(hipX + side * 4.5 * u, hipY);
    ctx.lineTo(kneeX + side * 4 * u, kneeY);
    ctx.lineTo(footX + side * 3.5 * u, footY - 3 * u);
    ctx.stroke();

    // Understated shoe
    ctx.fillStyle = mixHex('#262421', '#2B2420', bloom);
    ctx.beginPath();
    ctx.ellipse(
      footX + (isFacingBack ? 0 : -2.2 * u),
      footY,
      5.8 * u,
      2.8 * u,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
  };

  drawLeg(Math.PI, -1);
  drawLeg(0, 1);

  // --- Torso (rolled-sleeve light collared shirt) ---
  const shoulderY = -88 * u + bob;
  const torsoSway = boyWalking ? Math.sin(boyWalkCycle) * 0.025 : 0;

  ctx.save();
  ctx.rotate(torsoSway);

  // Shirt silhouette
  ctx.fillStyle = mixHex('#EFECE4', '#F3EDE3', bloom);
  ctx.strokeStyle = mixHex('#2B2824', '#38302A', bloom);
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(-12.5 * u, hipY + 3 * u);
  ctx.lineTo(-16.5 * u, shoulderY + 5 * u);
  ctx.quadraticCurveTo(0, shoulderY - 2 * u, 16.5 * u, shoulderY + 5 * u);
  ctx.lineTo(12.5 * u, hipY + 3 * u);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dark belt
  ctx.fillStyle = mixHex('#2F2C28', '#3A2E25', bloom);
  ctx.fillRect(-12.5 * u, hipY + 1 * u, 25 * u, 3.6 * u);

  // Front placket & subtle collar when facing front/three-quarter
  if (!isFacingBack) {
    ctx.strokeStyle = mixHex('#7D776E', '#8E8478', bloom, 0.7);
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(-1 * u, shoulderY + 2 * u);
    ctx.lineTo(-1 * u, hipY + 1 * u);
    ctx.stroke();
  }

  // --- Arms (swing during walk, reach smoothly to offer album during handover) ---
  const armSwing = boyWalking ? Math.sin(boyWalkCycle) * 8 * u : 0;

  // Offering left arm (reaches toward the seated girl during handover)
  const offerReach = isFacingBack ? 0 : handoverProgress;
  const lShX = -15.5 * u;
  const lShY = shoulderY + 8 * u;
  const lHandX = lerp(-18, -42, offerReach) * u + armSwing * 0.4;
  const lHandY = lerp(hipY + 4 * u, shoulderY + 24 * u, offerReach);

  ctx.strokeStyle = mixHex('#EFECE4', '#F3EDE3', bloom);
  ctx.lineWidth = 7.4 * u;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(lShX, lShY);
  ctx.lineTo(lerp(lShX, lHandX, 0.55), lerp(lShY, lHandY, 0.55));
  ctx.stroke();

  ctx.strokeStyle = mixHex('#EBE5DA', '#E9D3C3', bloom);
  ctx.lineWidth = 5.4 * u;
  ctx.beginPath();
  ctx.moveTo(lerp(lShX, lHandX, 0.55), lerp(lShY, lHandY, 0.55));
  ctx.lineTo(lHandX, lHandY);
  ctx.stroke();

  // Right arm (holds album lightly against side while walking if hasAlbum === 'boy')
  const rShX = 15.5 * u;
  const rShY = shoulderY + 8 * u;
  const rHandX = 18 * u - armSwing * 0.4;
  const rHandY = hipY + 4 * u + (boyWalking ? Math.cos(boyWalkCycle) * 2 * u : 0);

  ctx.strokeStyle = mixHex('#EFECE4', '#F3EDE3', bloom);
  ctx.lineWidth = 7.4 * u;
  ctx.beginPath();
  ctx.moveTo(rShX, rShY);
  ctx.lineTo(lerp(rShX, rHandX, 0.55), lerp(rShY, rHandY, 0.55));
  ctx.stroke();

  ctx.strokeStyle = mixHex('#EBE5DA', '#E9D3C3', bloom);
  ctx.lineWidth = 5.4 * u;
  ctx.beginPath();
  ctx.moveTo(lerp(rShX, rHandX, 0.55), lerp(rShY, rHandY, 0.55));
  ctx.lineTo(rHandX, rHandY);
  ctx.stroke();

  // Album in his hands while walking or passing
  if (hasAlbum === 'boy' || hasAlbum === 'passing') {
    const ax = hasAlbum === 'passing' ? lerp(lHandX, -48 * u, handoverProgress) : rHandX - 1 * u;
    const ay = hasAlbum === 'passing' ? lHandY : rHandY + 1 * u;
    drawSmallAlbum(ctx, ax, ay, 18 * u, 13 * u, hasAlbum === 'passing' ? -0.08 : 0.14, bloom);
  }

  // --- Head: wavy middle-parted dark hair + charcoal-scribbled face ---
  const headY = shoulderY - 12 * u;

  // Neck
  ctx.fillStyle = mixHex('#EAE4D9', '#E6CFC0', bloom);
  ctx.fillRect(-3.8 * u, shoulderY - 5 * u, 7.6 * u, 8 * u);

  // Head silhouette
  ctx.fillStyle = mixHex('#EDE7DC', '#E8D2C2', bloom);
  ctx.strokeStyle = mixHex('#292622', '#393028', bloom);
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.ellipse(0, headY, 9.6 * u, 11.4 * u, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Artistic diagonal charcoal scribble strokes obscuring his face (when NOT facing back)
  if (!isFacingBack) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, headY + 1.5 * u, 8.8 * u, 8.8 * u, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = mixHex('#1E1D1B', '#231E1A', bloom, 0.88);
    ctx.lineWidth = Math.max(0.95, 1.35 * u);
    for (let i = -7; i <= 7; i++) {
      ctx.beginPath();
      ctx.moveTo(-10 * u, headY + (i * 2.1 + 6) * u);
      ctx.lineTo(10 * u, headY + (i * 2.1 - 6) * u);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Wavy, medium-length, middle-parted dark hair swaying gently in the breeze
  const hairWind = windValue * 3.8 * u + Math.sin(time * 2.8 + boyWalkCycle) * 1.2 * u;
  ctx.fillStyle = mixHex('#2A2724', '#2C221D', bloom);

  if (isFacingBack) {
    // Full back-of-head wavy dark hair
    ctx.beginPath();
    ctx.ellipse(0, headY - 1 * u, 11.2 * u, 11.8 * u, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Softly middle-parted wavy curtains framing sides of face
    ctx.beginPath();
    ctx.moveTo(0, headY - 10 * u);
    ctx.quadraticCurveTo(-8 * u + hairWind * 0.4, headY - 14 * u, -13 * u + hairWind, headY - 4 * u);
    ctx.quadraticCurveTo(-13.5 * u + hairWind, headY + 4 * u, -8.8 * u + hairWind * 0.6, headY + 4 * u);
    ctx.quadraticCurveTo(-7 * u, headY - 5 * u, 0, headY - 8 * u);
    ctx.quadraticCurveTo(7 * u, headY - 5 * u, 8.8 * u + hairWind * 0.6, headY + 4 * u);
    ctx.quadraticCurveTo(13.5 * u + hairWind, headY + 4 * u, 13 * u + hairWind, headY - 4 * u);
    ctx.quadraticCurveTo(8 * u + hairWind * 0.4, headY - 14 * u, 0, headY - 10 * u);
    ctx.closePath();
    ctx.fill();
  }

  // Loose wind-tousled hair wisps
  ctx.strokeStyle = mixHex('#201E1B', '#231A15', bloom, 0.85);
  ctx.lineWidth = Math.max(0.9, 1.3 * u);
  ctx.beginPath();
  ctx.moveTo(-7 * u, headY - 9 * u);
  ctx.quadraticCurveTo(-12 * u + hairWind, headY - 12 * u, -14 * u + hairWind * 1.4, headY - 7 * u);
  ctx.moveTo(6 * u, headY - 9 * u);
  ctx.quadraticCurveTo(11 * u + hairWind, headY - 12 * u, 13 * u + hairWind * 1.4, headY - 6 * u);
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}
