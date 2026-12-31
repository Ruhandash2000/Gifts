export type StoryPhase =
  | 'stillness'
  | 'establish'
  | 'waiting'
  | 'approaching'
  | 'handover'
  | 'holding'
  | 'leaving'
  | 'lap-await-open'
  | 'opening-bloom';

export interface Ripple {
  x: number; // world normalized 0..1 (in virtual scene space)
  y: number;
  age: number;
  maxAge: number;
  maxRadius: number;
  strength: number;
}

export interface Petal {
  x: number; // world px relative to scene width
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  size: number;
  swayPhase: number;
  alpha: number;
  colorMix: number; // 0 muted rose, 1 slightly brighter
}

export interface Bird {
  x: number; // normalized 0..1 across scene
  y: number; // normalized sky height
  speed: number;
  wingPhase: number;
  wingSpeed: number;
  glideTimer: number;
  scale: number;
  layer: 'far' | 'mid';
}

export interface Cloud {
  x: number; // normalized -0.3..1.3
  y: number; // normalized 0.05..0.38
  width: number;
  height: number;
  speed: number;
  seed: number;
  alpha: number;
  layer: 0 | 1 | 2 | 3;
}

export interface WorldState {
  time: number;
  dt: number;
  width: number;
  height: number;
  phase: StoryPhase;
  phaseTime: number;
  storyTime: number;

  // Camera
  camX: number; // normalized offset
  camY: number;
  camZoom: number;
  parallaxX: number; // user pointer parallax -1..1
  parallaxY: number;
  targetParallaxX: number;
  targetParallaxY: number;

  // Wind physics
  windBase: number;
  windGust: number;
  windImpulse: number; // decayed user swipe wind
  windValue: number; // combined effective wind force

  // 0 = monochrome graphite/ink-wash (+ muted rose tree blossoms)
  // 1 = full warm sunset & botanical watercolour bloom
  bloom: number;
  bloomTarget: number;

  // Characters
  boyProgress: number; // 0 = far path, 1 = beside bench
  boyDirection: 1 | -1; // 1 = walking toward bench, -1 = walking away
  boyWalking: boolean;
  boyWalkCycle: number; // phase in radians
  boyTurnProgress: number; // 0 = facing front/3-quarter, 1 = facing back
  handoverProgress: number; // 0..1 arms extending & passing album
  hasAlbum: 'boy' | 'passing' | 'girl';
  girlHeadTurn: number; // -1 = left over lake, 0 = forward, +1 = right toward path

  // Dynamic elements
  ripples: Ripple[];
  petals: Petal[];
  birds: Bird[];
  clouds: Cloud[];
}

export interface SceneMetrics {
  /** Base coordinate space for consistent framing across phone & desktop */
  horizonY: number;
  bankTopY: number;
  bankBottomY: number;
  benchX: number;
  benchY: number;
  unit: number; // responsive scale unit
  lakeLeftX: number;
  lakeRightX: number;
}
