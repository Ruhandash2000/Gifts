import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PressedBloom } from './flora/Botanicals';

interface IntroFilmProps {
  onStartAudio: () => void;
  onToggleAudio: () => void;
  isMuted: boolean;
  onComplete: () => void;
}

const FILM_SRC = '/intro/film.mp4';
const POSTER_SRC = '/intro/poster.webp';
const LAP_BOOK_SRC = '/intro/final-lap.webp';

// Pixel-exact album cover rectangle for the iPhone-safe 720 x 1280 binary film (9:16)
const ART_W = 720;
const ART_H = 1280;
const PAGE_RECT = {
  x: 219,
  y: 590,
  w: 279,
  h: 386,
};

function computeCoverBox(vw: number, vh: number) {
  // Matches the video/image framing: full-bleed object-cover on mobile (< 768px),
  // centered 9:16 frame (width = 56.25svh) on desktop (>= 768px).
  const frameW = vw >= 768 ? Math.min(vw, vh * (ART_W / ART_H)) : vw;
  const frameX = (vw - frameW) / 2;
  const s = Math.max(frameW / ART_W, vh / ART_H);
  return {
    x: frameX + (frameW - ART_W * s) / 2 + PAGE_RECT.x * s,
    y: (vh - ART_H * s) / 2 + PAGE_RECT.y * s,
    w: PAGE_RECT.w * s,
    h: PAGE_RECT.h * s,
  };
}

/**
 * Theatrical hand-drawn graphite & ink-wash intro film:
 * 1. Calm warm-paper "Tap to begin" over the softly visible first frame
 * 2. Smooth 24fps 9:16 hand-drawn animated film synced with ambient piano
 * 3. Dissolves into the overhead lap view (`08-opening-closed.webp`) where
 *    tapping/swiping the album swings open a 3D linen cover, blooms the
 *    monochrome scene into warm watercolour, and expands straight into the Main Album.
 */
export function IntroFilm({
  onStartAudio,
  onToggleAudio,
  isMuted,
  onComplete,
}: IntroFilmProps) {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const swipeStartXRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const [showPrompt, setShowPrompt] = useState(false);
  const [started, setStarted] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [canSkip, setCanSkip] = useState(false);
  const [filmEnded, setFilmEnded] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [sheetExpanding, setSheetExpanding] = useState(false);
  const [fadingOutFilm, setFadingOutFilm] = useState(false);

  const [viewport, setViewport] = useState(() => ({
    vw: typeof window !== 'undefined' ? window.innerWidth : 390,
    vh: typeof window !== 'undefined' ? window.innerHeight : 844,
  }));

  const finishOnce = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    const onResize = () => setViewport({ vw: window.innerWidth, vh: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Preload the overhead lap book image quietly so the ending dissolve is instant
  useEffect(() => {
    const img = new Image();
    img.src = LAP_BOOK_SRC;
    const t = window.setTimeout(() => setShowPrompt(true), 600);
    return () => window.clearTimeout(t);
  }, []);

  // Quiet Skip after 3s
  useEffect(() => {
    if (!started) return;
    const t = window.setTimeout(() => setCanSkip(true), 3000);
    return () => window.clearTimeout(t);
  }, [started]);

  // Pause/resume video cleanly when browser tab is hidden/shown
  useEffect(() => {
    const onVis = () => {
      const v = videoRef.current;
      if (!v || !started || filmEnded) return;
      if (document.hidden) {
        v.pause();
      } else {
        v.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [started, filmEnded]);

  const handleStart = () => {
    if (started) return;
    onStartAudio();
    setStarted(true);
    if (prefersReduced) {
      setFilmEnded(true);
      return;
    }
    const v = videoRef.current;
    if (v) {
      setIsBuffering(true);
      // Do NOT set v.currentTime = 0 before play on iOS Safari — it triggers a seek stall.
      const playPromise = v.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => setIsBuffering(false))
          .catch(() => {
            setIsBuffering(false);
            setFilmEnded(true);
          });
      }
    }
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || filmEnded || !v.duration) return;
    // Hand off seamlessly on the final frame with zero visual cut
    if (v.duration - v.currentTime <= 0.15) {
      setFilmEnded(true);
    }
  };

  const handleOpenBook = () => {
    if (bookOpen) return;
    setBookOpen(true);
    window.setTimeout(() => {
      setSheetExpanding(true);
      setFadingOutFilm(true);
    }, 1350);
    window.setTimeout(finishOnce, 2550);
  };

  const handleSkip = () => {
    videoRef.current?.pause();
    setFadingOutFilm(true);
    window.setTimeout(finishOnce, 500);
  };

  const coverBox = useMemo(
    () => computeCoverBox(viewport.vw, viewport.vh),
    [viewport.vw, viewport.vh]
  );

  const expandScale =
    Math.max(viewport.vw / Math.max(1, coverBox.w), viewport.vh / Math.max(1, coverBox.h)) * 1.1;
  const expandX = viewport.vw / 2 - (coverBox.x + coverBox.w / 2);
  const expandY = viewport.vh / 2 - (coverBox.y + coverBox.h / 2);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: fadingOutFilm ? 0 : 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 select-none overflow-hidden bg-[#F4F1EA]"
      style={{ height: '100svh' }}
    >
      {/* Hand-drawn 0/1 binary film:
          - Mobile (<768px): full-bleed 9:16 edge-to-edge screen-to-body ratio
          - Desktop (>=768px): centered 9:16 Full HD binary canvas seamlessly flanked
            by a subtle ambient warm-paper 0/1 texture across the full 16:9 widescreen */}
      <div className="relative flex h-full w-full items-center justify-center bg-[#F4F1EA]">
        {/* Desktop widescreen ambient warm-paper 0/1 wings */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 hidden overflow-hidden font-mono text-[9px] leading-[11px] tracking-[2px] text-[#5C5852]/[0.075] select-none md:block"
        >
          {Array.from({ length: 110 }).map((_, i) => (
            <div key={i} className="whitespace-nowrap">
              {'010011010110010010101100100101101001011001010011010110100101011001010110100101011001011010010110010100110101101001010110010101101001010110010110100101100101001101011010010101100101011010010101'.slice(
                (i * 7) % 40
              )}
            </div>
          ))}
        </div>

        <video
          ref={videoRef}
          src={FILM_SRC}
          poster={POSTER_SRC}
          playsInline
          muted
          preload="metadata"
          onPlaying={() => setIsBuffering(false)}
          onWaiting={() => setIsBuffering(true)}
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => setFilmEnded(true)}
          onError={() => setFilmEnded(true)}
          className="relative z-10 h-full w-full object-cover md:max-w-[56.25svh] md:shadow-[0_0_90px_rgba(244,241,234,0.95)]"
        />

        {/* Quiet buffering indicator only if mobile network is slow */}
        {started && isBuffering && !filmEnded && (
          <div className="font-ui pointer-events-none fixed bottom-8 left-1/2 z-30 -translate-x-1/2 rounded-full bg-[#F4F1EA]/90 px-4 py-1.5 text-[0.68rem] uppercase tracking-[0.2em] text-[#5C5852]">
            Loading…
          </div>
        )}

        {/* Subtle warm paper grain overlay */}
        <div className="film-grain pointer-events-none fixed inset-0 z-10 opacity-[0.03]" />
      </div>

      {/* Pre-start calm title overlay over softly visible first frame */}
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
            className="fixed inset-0 z-30 flex flex-col items-center justify-center bg-[#F4F1EA]/55 px-6 text-center backdrop-blur-[2px] focus:outline-none"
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

      {/* Final Scene: Overhead lap album (`08-opening-closed.webp`) + Interactive 3D Cover + Watercolour Bloom */}
      <AnimatePresence>
        {started && filmEnded && (
          <motion.div
            key="lap-book-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="book-stage fixed inset-0 z-30 flex items-center justify-center overflow-hidden bg-[#F4F1EA]"
          >
            {/* Exact final frame of the film — zero visual jump */}
            <motion.img
              src={LAP_BOOK_SRC}
              alt=""
              aria-hidden="true"
              animate={{
                opacity: sheetExpanding ? 0 : 1,
                filter: bookOpen ? 'sepia(0.18) saturate(1.25)' : 'none',
              }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none h-full w-full object-cover md:max-w-[56.25svh]"
            />

            {/* Soft watercolour colour bloom sweeping outward from the flower album */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{
                opacity: bookOpen ? 0.86 : 0,
                scale: bookOpen ? 2.3 : 0.3,
              }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none fixed inset-0 origin-center"
              style={{
                background:
                  'radial-gradient(circle at 50% 51%, rgba(251,249,244,0.35) 0%, rgba(168,135,127,0.46) 28%, rgba(232,201,169,0.5) 55%, rgba(138,143,126,0.38) 80%, rgba(244,241,234,0.7) 100%)',
                mixBlendMode: 'multiply',
              }}
            />

            {/* Interactive album mapped onto the exact cover coordinates */}
            <motion.div
              style={{
                position: 'fixed',
                left: coverBox.x,
                top: coverBox.y,
                width: coverBox.w,
                height: coverBox.h,
                transformStyle: 'preserve-3d',
              }}
              animate={{
                x: sheetExpanding ? expandX : 0,
                y: sheetExpanding ? expandY : 0,
                scale: sheetExpanding ? expandScale : 1,
              }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={handleOpenBook}
              onPointerDown={(e) => {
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
              className="cursor-pointer focus:outline-none"
            >
              {/* Inner blank warm-paper page that expands to fill the screen */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: bookOpen || sheetExpanding ? 1 : 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 rounded-[2px] bg-[#F4F1EA]"
                style={{
                  boxShadow: 'inset 12px 0 24px -16px rgba(30,29,27,0.22)',
                }}
              />

              {/* 3D hinged linen cover swinging open from the left spine */}
              {!prefersReduced && (
                <motion.div
                  initial={{ rotateY: 0, opacity: 0 }}
                  animate={{
                    rotateY: bookOpen ? -142 : 0,
                    opacity: sheetExpanding ? 0 : bookOpen ? 0.98 : 0,
                  }}
                  transition={{
                    rotateY: { duration: 1.25, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className="book-cover-hinge absolute inset-0 flex items-center justify-center rounded-[2px] border border-[#5C5852]/30"
                  style={{
                    background: 'linear-gradient(135deg, #EDE8DE 0%, #E2DCD2 100%)',
                    boxShadow: '2px 8px 24px rgba(20,19,18,0.18)',
                  }}
                >
                  <PressedBloom size={44} />
                </motion.div>
              )}
            </motion.div>

            {/* Quiet high-contrast prompt below the album */}
            {!bookOpen && (
              <motion.button
                type="button"
                onClick={handleOpenBook}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 0.94, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="font-ui fixed bottom-12 left-1/2 z-40 inline-flex min-h-[48px] -translate-x-1/2 items-center rounded-full bg-[#F4F1EA]/90 px-6 text-[0.72rem] uppercase tracking-[0.22em] text-[#1E1D1B] shadow-sm backdrop-blur-sm"
              >
                Tap album to open
              </motion.button>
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
        className="font-ui fixed right-4 top-4 z-50 inline-flex h-12 min-w-[48px] items-center justify-center rounded-full bg-[#F4F1EA]/70 px-3 text-[0.72rem] uppercase tracking-[0.16em] text-[#5C5852] backdrop-blur-sm transition-colors hover:text-[#1E1D1B]"
      >
        {isMuted ? '♪ off' : '♪ on'}
      </button>

      {/* Quiet Skip button after 3s */}
      {started && canSkip && !bookOpen && (
        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSkip();
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.78 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="font-ui fixed bottom-6 right-5 z-50 inline-flex h-12 min-w-[48px] items-center justify-center rounded-full bg-[#F4F1EA]/70 px-4 text-[0.72rem] uppercase tracking-[0.2em] text-[#5C5852] backdrop-blur-sm"
        >
          Skip
        </motion.button>
      )}
    </motion.div>
  );
}
