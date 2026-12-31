import { clamp, easeInOutSine, hash1D, lerp, smoothstep } from './noise';
import { drawSeatedGirl, drawWalkingBoy } from './renderCharacters';
import {
  drawBenchBack,
  drawBenchBackrest,
  drawBirds,
  drawDistantHillsAndTrees,
  drawPetals,
  drawRipplingLake,
  drawShoreAndPath,
  drawSkyAndClouds,
  drawWeepingWillow,
  getSceneMetrics,
} from './renderEnvironment';
import type { Bird, Cloud, Petal, StoryPhase, WorldState } from './types';

function createInitialClouds(): Cloud[] {
  const layers: Array<{ count: number; layer: 0 | 1 | 2 | 3; yMin: number; yMax: number; speed: number; alpha: number }> = [
    { count: 3, layer: 0, yMin: 0.08, yMax: 0.16, speed: 0.004, alpha: 0.34 },
    { count: 3, layer: 1, yMin: 0.14, yMax: 0.24, speed: 0.007, alpha: 0.42 },
    { count: 3, layer: 2, yMin: 0.22, yMax: 0.31, speed: 0.011, alpha: 0.36 },
    { count: 2, layer: 3, yMin: 0.28, yMax: 0.36, speed: 0.015, alpha: 0.3 },
  ];
  const clouds: Cloud[] = [];
  let idx = 0;
  for (const cfg of layers) {
    for (let i = 0; i < cfg.count; i++) {
      clouds.push({
        x: (i / cfg.count) * 1.2 - 0.1 + hash1D(idx * 3.7) * 0.22,
        y: lerp(cfg.yMin, cfg.yMax, hash1D(idx * 9.1)),
        width: lerp(0.24, 0.42, hash1D(idx * 5.4)),
        height: lerp(28, 48, hash1D(idx * 7.8)),
        speed: cfg.speed * (0.85 + hash1D(idx * 2.3) * 0.35),
        seed: idx * 13.7 + 1.4,
        alpha: cfg.alpha,
        layer: cfg.layer,
      });
      idx++;
    }
  }
  return clouds;
}

function createInitialBirds(): Bird[] {
  const birds: Bird[] = [];
  // Distant flock (5)
  for (let i = 0; i < 5; i++) {
    birds.push({
      x: 0.12 + i * 0.045 + hash1D(i * 4.1) * 0.04,
      y: 0.17 + hash1D(i * 7.3) * 0.09,
      speed: 0.012 + hash1D(i * 2.7) * 0.006,
      wingPhase: hash1D(i * 5.9) * Math.PI * 2,
      wingSpeed: 4.5 + hash1D(i * 3.1) * 1.5,
      glideTimer: hash1D(i * 6.4) > 0.65 ? 1.5 : 0,
      scale: 0.72 + hash1D(i * 8.2) * 0.35,
      layer: 'far',
    });
  }
  // Closer birds (3)
  for (let i = 0; i < 3; i++) {
    birds.push({
      x: 0.52 + i * 0.16,
      y: 0.14 + hash1D(i * 11.2 + 5) * 0.11,
      speed: 0.02 + hash1D(i * 9.8) * 0.009,
      wingPhase: hash1D(i * 4.3 + 2) * Math.PI * 2,
      wingSpeed: 3.6 + hash1D(i * 2.1) * 1.1,
      glideTimer: i === 1 ? 1.2 : 0,
      scale: 0.85 + hash1D(i * 3.9) * 0.3,
      layer: 'mid',
    });
  }
  return birds;
}

function createInitialPetals(width: number, height: number): Petal[] {
  const petals: Petal[] = [];
  for (let i = 0; i < 12; i++) {
    petals.push({
      x: hash1D(i * 8.7) * width,
      y: hash1D(i * 3.3) * height * 0.72,
      vx: 14 + hash1D(i * 5.1) * 18,
      vy: 16 + hash1D(i * 6.9) * 16,
      rot: hash1D(i * 2.2) * Math.PI * 2,
      vRot: (hash1D(i * 4.8) - 0.5) * 2.4,
      size: 3.2 + hash1D(i * 7.5) * 2.4,
      swayPhase: hash1D(i * 9.4) * Math.PI * 2,
      alpha: 0.55 + hash1D(i * 3.7) * 0.3,
      colorMix: hash1D(i * 1.9),
    });
  }
  return petals;
}

export function createWorldState(width: number, height: number): WorldState {
  return {
    time: 0,
    dt: 0.016,
    width,
    height,
    phase: 'stillness',
    phaseTime: 0,
    storyTime: 0,

    camX: 0,
    camY: 0,
    camZoom: 1,
    parallaxX: 0,
    parallaxY: 0,
    targetParallaxX: 0,
    targetParallaxY: 0,

    windBase: 0.25,
    windGust: 0,
    windImpulse: 0,
    windValue: 0.25,

    bloom: 0,
    bloomTarget: 0,

    boyProgress: 0,
    boyDirection: 1,
    boyWalking: false,
    boyWalkCycle: 0,
    boyTurnProgress: 0,
    handoverProgress: 0,
    hasAlbum: 'boy',
    girlHeadTurn: 0,

    ripples: [
      { x: 0.34, y: 0.56, age: 0.8, maxAge: 3.2, maxRadius: 42, strength: 0.45 },
    ],
    petals: createInitialPetals(width, height),
    birds: createInitialBirds(),
    clouds: createInitialClouds(),
  };
}

export function spawnRipple(state: WorldState, normX: number, normY: number, strength = 0.72) {
  if (state.ripples.length > 14) state.ripples.shift();
  state.ripples.push({
    x: clamp(normX, 0.02, 0.85),
    y: clamp(normY, 0.49, 0.675),
    age: 0,
    maxAge: 2.8 + Math.random() * 0.9,
    maxRadius: 48 + Math.random() * 22,
    strength,
  });
}

export function injectWindImpulse(state: WorldState, dxNorm: number) {
  state.windImpulse = clamp(state.windImpulse + dxNorm * 2.8, -1.6, 2.2);
  // Occasionally shake a loose faded-rose petal off the willow tree
  if (Math.abs(dxNorm) > 0.015 && state.petals.length < 22) {
    state.petals.push({
      x: state.width * (0.08 + Math.random() * 0.32),
      y: state.height * (0.28 + Math.random() * 0.18),
      vx: 30 + dxNorm * 260,
      vy: 14 + Math.random() * 18,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 3.4,
      size: 3.5 + Math.random() * 2.2,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.78,
      colorMix: 0.4 + Math.random() * 0.5,
    });
  }
}

export function setStoryPhase(state: WorldState, phase: StoryPhase) {
  if (state.phase === phase) return;
  state.phase = phase;
  state.phaseTime = 0;
}

/**
 * Story timeline (continuous real-time seconds after user taps "Begin"):
 *  0.0 ->  3.5s : establish    (sky/birds glide down to park & seated girl)
 *  3.5 ->  7.5s : waiting      (she looks left over river, then right to path)
 *  7.5 -> 15.5s : approaching  (boy walks step-by-step down the curving path)
 * 15.5 -> 19.5s : handover     (arms extend, album passes from him to her)
 * 19.5 -> 21.8s : holding      (she looks at album; he pauses & lowers hands)
 * 21.8 -> 28.0s : leaving      (he turns & walks away; she watches him go)
 * 28.0+        : lap-await-open (interactive 3D book awaits tap/swipe to bloom & open)
 */
export function stepWorld(state: WorldState, dtRaw: number): StoryPhase {
  const dt = Math.min(0.05, Math.max(0.001, dtRaw));
  state.dt = dt;
  state.time += dt;
  state.phaseTime += dt;

  // Wind physics (natural rolling gusts + user swipe impulse)
  state.windGust =
    Math.sin(state.time * 0.52) * 0.28 +
    Math.sin(state.time * 1.17 + 1.4) * 0.16;
  state.windImpulse *= Math.exp(-dt * 1.8);
  state.windValue = state.windBase + state.windGust + state.windImpulse;

  // Smooth pointer parallax
  state.parallaxX = lerp(state.parallaxX, state.targetParallaxX, dt * 4.2);
  state.parallaxY = lerp(state.parallaxY, state.targetParallaxY, dt * 4.2);

  // Smooth watercolour bloom transition
  state.bloom = lerp(state.bloom, state.bloomTarget, dt * 2.1);

  // Advance clouds continuously
  const cloudWind = 1 + Math.max(-0.4, state.windValue * 0.65);
  for (const c of state.clouds) {
    c.x += c.speed * cloudWind * dt;
    if (c.x > 1.32) c.x = -0.32;
  }

  // Advance birds with realistic flap/glide cycles
  for (const b of state.birds) {
    b.x += b.speed * (1 + state.windValue * 0.18) * dt;
    b.wingPhase += b.wingSpeed * dt;
    b.glideTimer -= dt;
    if (b.glideTimer < -2.6 - Math.random() * 1.5) {
      b.glideTimer = 1.1 + Math.random() * 1.4;
    }
    if (b.x > 1.16) {
      b.x = -0.14;
      b.y = 0.11 + Math.random() * 0.16;
    }
  }

  // Advance water ripples & spawn occasional subtle ambient ripple
  for (let i = state.ripples.length - 1; i >= 0; i--) {
    state.ripples[i].age += dt;
    if (state.ripples[i].age >= state.ripples[i].maxAge) {
      state.ripples.splice(i, 1);
    }
  }
  if (Math.random() < dt * 0.35) {
    spawnRipple(state, 0.12 + Math.random() * 0.48, 0.52 + Math.random() * 0.12, 0.32);
  }

  // Advance free-floating wind-blown petals
  const bloomExtra = state.bloomTarget > 0.5 ? 1.5 : 1;
  for (const p of state.petals) {
    p.swayPhase += dt * 1.8;
    p.x += (p.vx + state.windValue * 34 + Math.sin(p.swayPhase) * 14) * dt * bloomExtra;
    p.y += (p.vy + Math.cos(p.swayPhase * 0.7) * 6) * dt * bloomExtra;
    p.rot += p.vRot * dt;
    // Petal touching lake spawns a delicate ripple!
    const normY = p.y / Math.max(1, state.height);
    if (normY > 0.54 && normY < 0.63 && Math.random() < dt * 0.18) {
      spawnRipple(state, p.x / Math.max(1, state.width), normY, 0.25);
    }
    if (p.y > state.height + 20 || p.x > state.width + 40) {
      p.x = -20 + Math.random() * state.width * 0.45;
      p.y = state.height * (0.12 + Math.random() * 0.25);
    }
    if (p.x < -50) {
      p.x = state.width + 20;
    }
  }

  // Story progression (paused only on 'stillness', 'lap-await-open', 'opening-bloom')
  if (
    state.phase !== 'stillness' &&
    state.phase !== 'lap-await-open' &&
    state.phase !== 'opening-bloom'
  ) {
    state.storyTime += dt;
    const t = state.storyTime;

    if (t < 3.5) {
      setStoryPhase(state, 'establish');
      const p = smoothstep(0, 3.5, t);
      state.camY = lerp(-0.075, 0, p);
      state.camZoom = lerp(1.06, 1.0, p);
      state.girlHeadTurn = lerp(0, -0.45, p);
      state.boyProgress = 0;
      state.boyWalking = false;
      state.boyTurnProgress = 0;
      state.hasAlbum = 'boy';
      state.handoverProgress = 0;
    } else if (t < 7.5) {
      setStoryPhase(state, 'waiting');
      const p = (t - 3.5) / 4.0;
      state.camY = 0;
      state.camZoom = lerp(1.0, 1.025, easeInOutSine(p));
      // Girl looks left over water, then quietly turns right toward the path
      state.girlHeadTurn = p < 0.45 ? lerp(-0.45, -0.85, p / 0.45) : lerp(-0.85, 0.85, (p - 0.45) / 0.55);
      state.boyProgress = 0;
      state.boyWalking = false;
      state.boyTurnProgress = 0;
      state.hasAlbum = 'boy';
      state.handoverProgress = 0;
    } else if (t < 15.5) {
      setStoryPhase(state, 'approaching');
      const p = (t - 7.5) / 8.0;
      state.camZoom = lerp(1.025, 1.06, easeInOutSine(p));
      state.camX = lerp(0, 0.015, p);
      state.girlHeadTurn = 0.88;
      state.boyProgress = easeInOutSine(p);
      state.boyDirection = 1;
      state.boyWalking = true;
      state.boyWalkCycle += dt * 6.4;
      state.boyTurnProgress = 0;
      state.hasAlbum = 'boy';
      state.handoverProgress = 0;
    } else if (t < 19.5) {
      setStoryPhase(state, 'handover');
      const p = (t - 15.5) / 4.0;
      state.camZoom = lerp(1.06, 1.09, smoothstep(0, 1, p));
      state.boyProgress = 1;
      state.boyWalking = false;
      state.boyTurnProgress = 0;
      state.girlHeadTurn = 0.92;
      if (p < 0.55) {
        state.handoverProgress = smoothstep(0, 0.55, p);
        state.hasAlbum = 'passing';
      } else {
        state.handoverProgress = 1 - smoothstep(0.65, 1.0, p);
        state.hasAlbum = 'girl';
      }
    } else if (t < 21.8) {
      setStoryPhase(state, 'holding');
      const p = (t - 19.5) / 2.3;
      state.boyProgress = 1;
      state.boyWalking = false;
      state.handoverProgress = 0;
      state.hasAlbum = 'girl';
      state.boyTurnProgress = smoothstep(0.35, 0.95, p);
      state.girlHeadTurn = lerp(0.85, 0.12, smoothstep(0, 0.7, p));
    } else if (t < 28.0) {
      setStoryPhase(state, 'leaving');
      const p = (t - 21.8) / 6.2;
      state.camZoom = lerp(1.09, 1.01, easeInOutSine(p));
      state.camX = lerp(0.015, 0, p);
      state.boyProgress = 1 - easeInOutSine(p) * 0.96;
      state.boyDirection = -1;
      state.boyWalking = p < 0.94;
      if (state.boyWalking) state.boyWalkCycle += dt * 5.8;
      state.boyTurnProgress = 1;
      state.hasAlbum = 'girl';
      state.handoverProgress = 0;
      // She looks up right to watch him leave, then settles down toward the album
      state.girlHeadTurn = p < 0.65 ? lerp(0.15, 0.9, p / 0.65) : lerp(0.9, 0.1, (p - 0.65) / 0.35);
    } else {
      setStoryPhase(state, 'lap-await-open');
      state.boyWalking = false;
      state.hasAlbum = 'girl';
    }
  } else if (state.phase === 'stillness') {
    // Gentle living preview right behind "Tap to begin"
    state.camY = -0.025;
    state.camZoom = 1.02;
    state.girlHeadTurn = Math.sin(state.time * 0.32) * 0.25;
  } else if (state.phase === 'opening-bloom') {
    state.bloomTarget = 1;
    state.camZoom = lerp(state.camZoom, 1.08, dt * 1.4);
  }

  return state.phase;
}

export function renderWorld(ctx: CanvasRenderingContext2D, state: WorldState) {
  const { width: w, height: h } = state;
  const m = getSceneMetrics(w, h);

  ctx.clearRect(0, 0, w, h);

  ctx.save();
  // Apply subtle camera zoom + vertical drift + interactive touch parallax
  const cx = w * 0.5;
  const cy = h * 0.5;
  const px = state.parallaxX * 14 + state.camX * w;
  const py = state.parallaxY * 10 + state.camY * h;
  ctx.translate(cx + px, cy + py);
  ctx.scale(state.camZoom, state.camZoom);
  ctx.translate(-cx, -cy);

  // Layer 1: Sky, breathing low sun & drifting ink-wash clouds
  drawSkyAndClouds(ctx, state, m);

  // Layer 2: Distant misty hills & swaying trees
  drawDistantHillsAndTrees(ctx, state, m);

  // Layer 3: Rippling river/lake with sun reflections & interactive ripples
  drawRipplingLake(ctx, state, m);

  // Layer 4: Flying articulated birds
  drawBirds(ctx, state, m);

  // Layer 5: Shoreline, curving gravel path, wind-swaying grasses
  drawShoreAndPath(ctx, state, m);

  // Layer 6: Boy behind the bench when far away (depth-sorted along path)
  const boyBehindBench = state.boyProgress < 0.72;
  if (boyBehindBench) {
    drawWalkingBoy(ctx, state, m);
  }

  // Layer 7: Wooden park bench & seated breathing girl
  drawBenchBack(ctx, state, m);
  drawSeatedGirl(ctx, state, m);
  drawBenchBackrest(ctx, state, m);

  // Layer 8: Boy right beside the bench when close
  if (!boyBehindBench) {
    drawWalkingBoy(ctx, state, m);
  }

  // Layer 9: Foreground weeping willow with physics-swaying fronds & faded-rose blossoms
  drawWeepingWillow(ctx, state, m);

  // Layer 10: Free-floating wind-blown petals
  drawPetals(ctx, state, m);

  ctx.restore();
}
