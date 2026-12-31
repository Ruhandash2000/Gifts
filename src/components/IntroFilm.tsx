import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  createWorldState,
  injectWindImpulse,
  renderWorld,
  setStoryPhase,
  spawnRipple,
  stepWorld,
} from '../cinema/engine';
import type { StoryPhase, WorldState } from '../cinema/types';
import { PressedBloom } from './flora/Botanicals';

interface IntroFilmProps {
  onStartAudio: () => void;
  onToggleAudio: () => void;
  isMuted: boolean;
  onComplete: () => void;
}

/**
 * 100% live, interactive, 60fps procedural hand-drawn graphite & ink-wash cinema.
 * - Moving sky & multi-layer ink-wash clouds
 * - Realistic perspective rippling river with tap-to-ripple interactivity
 * - Flocks of articulated flying birds
 * - Physics-driven weeping willow, grasses, hair & wind-blown petals
 * - Full biomechanical walking boy & expressive seated girl
 * - Interactive 3D clothbound album that blooms the entire monochrome world
 *   into warm sunset watercolour before seamlessly expanding into the Main Album!
 */
export function IntroFilm({
  onStartAudio,
  onToggleAudio,
  isMuted,
  onComplete,
}: IntroFilmProps) {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const worldRef = useRef<WorldState | null>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const swipeStartXRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const [showPrompt, setShowPrompt] = useState(false);
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState<StoryPhase>('stillness');
  const [canSkip, setCanSkip] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [sheetExpanding, setSheetExpanding] = useState(false);
  const [fadingOutFilm, setFadingOutFilm] = useState(false);

  const finishOnce = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  // Show "Tap to begin" after a calm pause
  useEffect(() => {
    const t = window.setTimeout(() => setShowPrompt(true), 650);
    return () => window.clearTimeout(t);
  }, []);

  // Show Skip & subtle interactive hint after start
  useEffect(() => {
    if (!started) return;
    const tSkip = window.setTimeout(() => setCanSkip(true), 2500);
    const tHintOn = window.setTimeout(() => setShowHint(true), 900);
    const tHintOff = window.setTimeout(() => setShowHint(false), 7500);
    return () => {
      window.clearTimeout(tSkip);
      window.clearTimeout(tHintOn);
      window.clearTimeout(tHintOff);
    };
  }, [started]);

  // Main 60fps canvas animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!worldRef.current) {
        worldRef.current = createWorldState(w, h);
      } else {
        worldRef.current.width = w;
        worldRef.current.height = h;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let last = performance.now();
    let lastPhase: StoryPhase = 'stillness';

    const tick = (now: number) => {
      const state = worldRef.current;
      if (state) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!document.hidden) {
          const nextPhase = stepWorld(state, prefersReduced ? dt * 0.65 : dt);
          if (nextPhase !== lastPhase) {
            lastPhase = nextPhase;
            setPhase(nextPhase);
          }
          renderWorld(ctx, state);
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced]);

  const handleStart = () => {
    if (started) return;
    onStartAudio();
    setStarted(true);
    if (worldRef.current) {
      setStoryPhase(worldRef.current, 'establish');
      setPhase('establish');
    }
  };

  // Pointer & touch interactivity: tap water for ripples, drag/swipe for wind + parallax
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!started || !worldRef.current) return;
    const nx = e.clientX / Math.max(1, window.innerWidth);
    const ny = e.clientY / Math.max(1, window.innerHeight);
    lastPointerRef.current = { x: nx, y: ny };
    spawnRipple(worldRef.current, nx, Math.max(0.49, Math.min(0.66, ny)), 0.85);
    setShowHint(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!worldRef.current) return;
    const nx = e.clientX / Math.max(1, window.innerWidth);
    const ny = e.clientY / Math.max(1, window.innerHeight);
    worldRef.current.targetParallaxX = (nx - 0.5) * 1.4;
    worldRef.current.targetParallaxY = (ny - 0.5) * 1.1;

    if (lastPointerRef.current) {
      const dx = nx - lastPointerRef.current.x;
      if (Math.abs(dx) > 0.004) {
        injectWindImpulse(worldRef.current, dx);
      }
      if (e.buttons === 1 && ny > 0.47 && ny < 0.67 && Math.random() < 0.35) {
        spawnRipple(worldRef.current, nx, ny, 0.52);
      }
    }
    lastPointerRef.current = { x: nx, y: ny };
  };

  const handlePointerUp = () => {
    lastPointerRef.current = null;
  };

  const handleOpenBook = () => {
    if (bookOpen) return;
    setBookOpen(true);
    if (worldRef.current) {
      setStoryPhase(worldRef.current, 'opening-bloom');
      worldRef.current.bloomTarget = 1;
    }
    // Let the 3D cover open & full watercolour bloom sweep across the living park
    window.setTimeout(() => {
      setSheetExpanding(true);
      setFadingOutFilm(true);
    }, 1350);
    window.setTimeout(finishOnce, 2550);
  };

  const handleSkip = () => {
    setFadingOutFilm(true);
    if (worldRef.current) {
      worldRef.current.bloomTarget = 1;
    }
    window.setTimeout(finishOnce, 520);
  };

  const isLapStage = phase === 'lap-await-open' || phase === 'opening-bloom';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: fadingOutFilm ? 0 : 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="fixed inset-0 z-40 select-none overflow-hidden bg-[#F4F1EA] touch-none"
      style={{ height: '100svh' }}
    >
      {/* Live 60fps hand-drawn graphite & ink-wash world */}
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        aria-label="Animated lakeside park scene"
      />

      {/* Subtle static paper grain overlay */}
      <div className="film-grain fixed inset-0 z-10 opacity-[0.04]" />

      {/* Pre-start calm title overlay floating over the gently breathing live park */}
      <AnimatePresence>
        {!started && (
          <motion.button
            key="start-overlay"
            type="button"
            onClick={handleStart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Tap to begin"
            className="fixed inset-0 z-30 flex flex-col items-center justify-center bg-[#F4F1EA]/42 px-6 text-center backdrop-blur-[1.5px] focus:outline-none"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: showPrompt ? 1 : 0, y: showPrompt ? 0 : 12 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-5"
            >
              <h1 className="font-display text-[2.3rem] font-light tracking-[0.05em] text-[#1E1D1B] sm:text-[2.7rem]">
                Pressed Flowers
              </h1>
              <span className="h-px w-11 bg-[#5C5852]/40" aria-hidden="true" />
              <span className="font-ui inline-flex min-h-[48px] items-center text-[0.76rem] uppercase tracking-[0.24em] text-[#5C5852]">
                Tap to begin
              </span>
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Subtle interactive hint after starting */}
      <AnimatePresence>
        {started && showHint && !isLapStage && (
          <motion.p
            key="interact-hint"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 0.72, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-ui pointer-events-none fixed bottom-8 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap text-[0.68rem] uppercase tracking-[0.2em] text-[#5C5852]"
          >
            Touch water · Swipe for wind
          </motion.p>
        )}
      </AnimatePresence>

      {/* Interactive 3D Linen Album & Watercolour Bloom Handover */}
      <AnimatePresence>
        {isLapStage && (
          <motion.div
            key="lap-book-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="book-stage fixed inset-0 z-30 flex flex-col items-center justify-center bg-[#F4F1EA]/25 px-6"
          >
            {/* Soft watercolour bloom halo radiating outward from the book as it opens */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{
                opacity: bookOpen ? 0.78 : 0,
                scale: bookOpen ? 2.4 : 0.3,
              }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none fixed inset-0 origin-center"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(251,249,244,0.4) 0%, rgba(168,135,127,0.42) 28%, rgba(232,201,169,0.46) 56%, rgba(138,143,126,0.34) 82%, rgba(244,241,234,0.65) 100%)',
                mixBlendMode: 'multiply',
              }}
            />

            {/* Interactive 3D album */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{
                scale: sheetExpanding ? 5.2 : 1,
                y: sheetExpanding ? 0 : 0,
              }}
              transition={{
                duration: sheetExpanding ? 1.25 : 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleOpenBook();
              }}
              onPointerDown={(e) => {
                e.stopPropagation();
                swipeStartXRef.current = e.clientX;
              }}
              onPointerUp={(e) => {
                if (
                  swipeStartXRef.current !== null &&
                  Math.abs(e.clientX - swipeStartXRef.current) > 25
                ) {
                  handleOpenBook();
                }
                swipeStartXRef.current = null;
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleOpenBook();
              }}
              aria-label="Open album"
              className="relative h-[280px] w-[212px] cursor-pointer focus:outline-none sm:h-[320px] sm:w-[242px]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Inner warm cotton paper page */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center rounded-[2px] border border-[#D9D4CA] bg-[#F4F1EA] shadow-[0_18px_42px_-18px_rgba(20,19,18,0.28)]"
                style={{
                  boxShadow:
                    'inset 12px 0 24px -16px rgba(30,29,27,0.22), 0 18px 42px -18px rgba(20,19,18,0.28)',
                }}
              />

              {/* Hinged linen front cover with single faded-rose pressed flower */}
              <motion.div
                animate={{ rotateY: bookOpen ? -145 : 0 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                className="book-cover-hinge absolute inset-0 flex flex-col items-center justify-center rounded-[2px] border border-[#5C5852]/30"
                style={{
                  background: 'linear-gradient(135deg, #ECE7DC 0%, #E1DAD0 100%)',
                  boxShadow: '2px 8px 24px rgba(20,19,18,0.18)',
                }}
              >
                <div className="absolute bottom-2 left-3 top-2 w-px bg-[#5C5852]/20" />
                <PressedBloom size={52} />
              </motion.div>
            </motion.div>

            {/* Quiet prompt beneath the album */}
            {!bookOpen && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 0.92, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="font-ui mt-8 rounded-full bg-[#F4F1EA]/85 px-4 py-1.5 text-[0.72rem] uppercase tracking-[0.22em] text-[#5C5852] backdrop-blur-sm"
              >
                Tap to open
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sound toggle (top-right, >=48px target) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleAudio();
        }}
        aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
        className="font-ui fixed right-4 top-4 z-50 inline-flex h-12 min-w-[48px] items-center justify-center rounded-full px-3 text-[0.72rem] uppercase tracking-[0.16em] text-[#5C5852] transition-colors hover:text-[#1E1D1B]"
      >
        {isMuted ? '♪ off' : '♪ on'}
      </button>

      {/* Quiet Skip button after 2.5s */}
      {started && canSkip && !bookOpen && (
        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSkip();
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.72 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="font-ui fixed bottom-6 right-5 z-50 inline-flex h-12 min-w-[48px] items-center justify-center px-3 text-[0.72rem] uppercase tracking-[0.2em] text-[#5C5852]"
        >
          Skip
        </motion.button>
      )}
    </motion.div>
  );
}
