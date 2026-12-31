import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BinaryAmbientBackdrop } from './BinaryAmbientBackdrop';
import { AudioControl } from './AudioControl';
import { PressedBloom } from './flora/Botanicals';
import { FlowerLogo } from './flora/FlowerLogo';

interface IntroFilmProps {
  onStartAudio: () => void;
  onToggleAudio: () => void;
  onVolumeChange: (v: number) => void;
  onSelectTrack: (idx: number) => void;
  onPageTurn: () => void;
  isMuted: boolean;
  volume: number;
  trackIndex: number;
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

export function IntroFilm({
  onStartAudio,
  onToggleAudio,
  onVolumeChange,
  onSelectTrack,
  onPageTurn,
  isMuted,
  volume,
  trackIndex,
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

  useEffect(() => {
    const img = new Image();
    img.src = LAP_BOOK_SRC;
    const t = window.setTimeout(() => setShowPrompt(true), 500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!started) return;
    const t = window.setTimeout(() => setCanSkip(true), 2500);
    return () => window.clearTimeout(t);
  }, [started]);

  useEffect(() => {
    const onVis = () => {
      const v = videoRef.current;
      if (!v || !started || filmEnded) return;
      if (document.hidden) v.pause();
      else v.play().catch(() => {});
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
      const p = v.play();
      if (p && typeof p.then === 'function') {
        p.then(() => setIsBuffering(false)).catch(() => {
          setIsBuffering(false);
          setFilmEnded(true);
        });
      }
    }
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || filmEnded || !v.duration) return;
    if (v.duration - v.currentTime <= 0.15) {
      setFilmEnded(true);
    }
  };

  const handleOpenBook = () => {
    if (bookOpen) return;
    onPageTurn();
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
    window.setTimeout(finishOnce, 480);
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
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 select-none overflow-hidden bg-[#F4F1EA]"
      style={{ height: '100svh' }}
    >
      {/* Living coloured 01 ambient canvas across desktop wings (eliminates blank desktop voids) */}
      <BinaryAmbientBackdrop
        bgPrimary="#F4F1EA"
        bgSecondary="#EAE2D6"
        accent="#A8877F"
        intensity={0.85}
      />

      {/* Centered 9:16 portrait 0/1 film */}
      <div className="relative z-10 flex h-full w-full items-center justify-center">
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
          className="relative z-10 h-full w-full object-cover md:max-w-[56.25svh] md:[mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_88%,transparent_100%)]"
        />

        {started && isBuffering && !filmEnded && (
          <div className="font-ui pointer-events-none fixed bottom-8 left-1/2 z-30 -translate-x-1/2 rounded-full border border-[#D9D4CA] bg-[#FBF9F4] px-4 py-1.5 text-[0.68rem] uppercase tracking-[0.2em] text-[#5C5852] shadow-sm">
            Loading…
          </div>
        )}
      </div>

      {/* Pre-start overlay: Custom botanical flower logo + crisp Begin pill (no "Pressed Flower" text!) */}
      <AnimatePresence>
        {!started && (
          <motion.div
            key="start-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            onClick={handleStart}
            className="fixed inset-0 z-30 flex cursor-pointer flex-col items-center justify-center bg-[#F4F1EA]/62 px-6 text-center backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: showPrompt ? 1 : 0, y: showPrompt ? 0 : 12 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-6"
            >
              <FlowerLogo size={84} />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStart();
                }}
                className="ui-lift font-ui inline-flex min-h-[48px] items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[#FBF9F4] px-8 text-[0.75rem] font-medium uppercase tracking-[0.22em] text-[var(--charcoal)] shadow-[var(--shadow-soft)] hover:border-[var(--accent)]"
              >
                Begin
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Final Scene: Exact final frame + interactive 3D cover + watercolour bloom */}
      <AnimatePresence>
        {started && filmEnded && (
          <motion.div
            key="lap-book-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="book-stage fixed inset-0 z-30 flex items-center justify-center overflow-hidden"
          >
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
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: bookOpen || sheetExpanding ? 1 : 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 rounded-[2px] bg-[#FBF9F4]"
                style={{
                  boxShadow: 'inset 12px 0 24px -16px rgba(30,29,27,0.22)',
                }}
              />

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

            {!bookOpen && (
              <motion.button
                type="button"
                onClick={handleOpenBook}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="ui-lift font-ui fixed bottom-12 left-1/2 z-40 inline-flex min-h-[48px] -translate-x-1/2 items-center rounded-full border border-[var(--hairline-strong)] bg-[#FBF9F4] px-8 text-[0.75rem] font-medium uppercase tracking-[0.22em] text-[var(--charcoal)] shadow-[var(--shadow-soft)] hover:border-[var(--accent)]"
              >
                Open album
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sound, volume & track selector — wrapped in fixed container so relative popover anchors cleanly */}
      <div
        className="fixed z-50"
        style={{
          top: 'max(1rem, env(safe-area-inset-top))',
          right: 'max(1rem, env(safe-area-inset-right))',
        }}
      >
        <AudioControl
          isMuted={isMuted}
          volume={volume}
          trackIndex={trackIndex}
          onToggleMute={onToggleAudio}
          onVolumeChange={onVolumeChange}
          onSelectTrack={onSelectTrack}
        />
      </div>

      {/* Crisp bordered Skip pill after 2.5s */}
      {started && canSkip && !bookOpen && (
        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSkip();
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="ui-lift font-ui fixed bottom-6 right-4 z-50 inline-flex h-10 min-w-[48px] items-center justify-center rounded-full border border-[var(--hairline)] bg-[#FBF9F4] px-4 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-[var(--charcoal)] shadow-[var(--shadow-soft)] hover:border-[var(--accent)]"
        >
          Skip
        </motion.button>
      )}
    </motion.div>
  );
}
