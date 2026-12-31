import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ALBUM_PAGES,
  ALBUM_PHOTOS,
  OPENING_DEDICATION,
  type AlbumPage,
  type AlbumPhoto,
} from '../content/album';
import { ChapterLeaf, PressedBloom } from './flora/Botanicals';
import { ClosingToken } from './ClosingToken';
import { Lightbox } from './Lightbox';

interface AlbumProps {
  onReplay: () => void;
  onToggleAudio: () => void;
  isMuted: boolean;
  revealed: boolean;
}

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBnNumber(n: number): string {
  return String(n)
    .padStart(2, '0')
    .replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
}

const PAGE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const pageVariants = {
  enter: (dir: number) =>
    dir < 0
      ? { rotateY: -92, opacity: 0.35, scale: 1, zIndex: 20 }
      : { rotateY: 0, opacity: 0.55, scale: 0.985, zIndex: 5 },
  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
    zIndex: 10,
    transition: { duration: 0.68, ease: PAGE_EASE },
  },
  exit: (dir: number) =>
    dir > 0
      ? {
          rotateY: -98,
          opacity: 0.08,
          scale: 1,
          zIndex: 25,
          transition: { duration: 0.68, ease: PAGE_EASE },
        }
      : {
          rotateY: 0,
          opacity: 0.45,
          scale: 0.985,
          zIndex: 5,
          transition: { duration: 0.55, ease: PAGE_EASE },
        },
};

function MattedPrint({
  photo,
  onOpen,
  className = '',
  imgClassName = '',
}: {
  photo: AlbumPhoto;
  onOpen: (photoId: string) => void;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onOpen(photo.id);
      }}
      aria-label={`View ${photo.alt} full screen`}
      className={`group block bg-[#FFFFFF] p-1.5 pb-3.5 text-left shadow-[0_6px_22px_-10px_rgba(20,19,18,0.28)] ring-1 ring-[#D9D4CA]/60 transition-transform duration-500 active:scale-[0.985] focus:outline-none ${className}`}
    >
      <div className="overflow-hidden bg-[#ECE8DF]">
        <img
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          decoding="async"
          className={`block w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] ${imgClassName}`}
        />
      </div>
    </button>
  );
}

function PhotoPageContent({
  page,
  onOpenPhoto,
}: {
  page: AlbumPage;
  onOpenPhoto: (id: string) => void;
}) {
  return (
    <div className="flex h-full w-full flex-col justify-between px-5 pb-5 pt-4 sm:px-7 sm:pb-6 sm:pt-5">
      {/* Top chapter header */}
      <div className="flex items-center justify-between border-b border-[#D9D4CA]/60 pb-2">
        <span
          lang="bn"
          className="text-[0.74rem] text-[#5C5852]"
          style={{ lineHeight: 1.4 }}
        >
          {page.chapter}
        </span>
        <span lang="bn" className="text-[0.72rem] text-[#5C5852]/80" style={{ lineHeight: 1.4 }}>
          {toBnNumber(page.pageNumber)}
        </span>
      </div>

      {/* Photo composition area */}
      <div className="my-auto flex flex-1 items-center justify-center py-3">
        {page.layout === 'single' && (
          <MattedPrint
            photo={page.photos[0]}
            onOpen={onOpenPhoto}
            className="w-[82%] max-w-[285px]"
            imgClassName="max-h-[37svh] sm:max-h-[41svh]"
          />
        )}

        {page.layout === 'duo-side' && (
          <div className="grid w-full grid-cols-2 items-center gap-3">
            <MattedPrint
              photo={page.photos[0]}
              onOpen={onOpenPhoto}
              className="-rotate-[0.8deg]"
              imgClassName="aspect-[3/4] max-h-[32svh]"
            />
            <MattedPrint
              photo={page.photos[1]}
              onOpen={onOpenPhoto}
              className="translate-y-2 rotate-[0.9deg]"
              imgClassName="aspect-[3/4] max-h-[32svh]"
            />
          </div>
        )}

        {page.layout === 'duo-staggered' && (
          <div className="relative flex w-full flex-col gap-2.5">
            <div className="flex justify-start pl-1">
              <MattedPrint
                photo={page.photos[0]}
                onOpen={onOpenPhoto}
                className="w-[62%] -rotate-[1.1deg]"
                imgClassName="aspect-[4/3] max-h-[21svh]"
              />
            </div>
            <div className="-mt-4 flex justify-end pr-1">
              <MattedPrint
                photo={page.photos[1]}
                onOpen={onOpenPhoto}
                className="w-[64%] rotate-[1.1deg]"
                imgClassName="aspect-[4/3] max-h-[21svh]"
              />
            </div>
          </div>
        )}
      </div>

      {/* Poetic Bengali quote + optional English literary echo */}
      <div className="border-t border-[#D9D4CA]/55 pt-3 text-center">
        <p
          lang="bn"
          className="mx-auto max-w-[340px] text-[0.92rem] text-[#1E1D1B] sm:text-[0.98rem]"
          style={{ lineHeight: 1.78 }}
        >
          {page.quoteBn}
        </p>
        {page.quoteEn && (
          <p className="font-display mt-1.5 text-[0.82rem] italic text-[#5C5852]">
            {page.quoteEn}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Interactive 3D Page-Flipping Keepsake Album Book:
 * - Page 0: Opening dedication
 * - Pages 1..63: All 101 photographs across 8 Bengali chapters with unique quotes
 * - Page 64: Closing Keepsake Token + Replay film
 * - Dynamic ambient backdrop smoothly shifts its colour palette to match each page's photo(s)!
 */
export function Album({ onReplay, onToggleAudio, isMuted, revealed }: AlbumProps) {
  const prefersReduced = useReducedMotion();
  const totalPages = ALBUM_PAGES.length + 2; // 0 = Opening, 1..63 = Photos, 64 = Token
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const goToPage = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(totalPages - 1, next));
      if (clamped === pageIndex) return;
      setDirection(clamped > pageIndex ? 1 : -1);
      setPageIndex(clamped);
    },
    [pageIndex, totalPages]
  );

  const goNext = useCallback(() => goToPage(pageIndex + 1), [goToPage, pageIndex]);
  const goPrev = useCallback(() => goToPage(pageIndex - 1), [goToPage, pageIndex]);

  // Preload next 2 pages and previous 1 page for instant zero-lag flipping across all 101 photos
  useEffect(() => {
    const indicesToPreload = [pageIndex - 1, pageIndex + 1, pageIndex + 2];
    for (const idx of indicesToPreload) {
      const albumPage = idx >= 1 && idx <= ALBUM_PAGES.length ? ALBUM_PAGES[idx - 1] : null;
      if (albumPage) {
        albumPage.photos.forEach((p) => {
          const img = new Image();
          img.src = p.src;
        });
      }
    }
  }, [pageIndex]);

  // Desktop arrow-key navigation (paused while Lightbox is open)
  useEffect(() => {
    if (!revealed || lightboxIndex !== null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [revealed, lightboxIndex, goNext, goPrev]);

  const currentAlbumPage =
    pageIndex >= 1 && pageIndex <= ALBUM_PAGES.length ? ALBUM_PAGES[pageIndex - 1] : null;

  // Dynamic ambient backdrop colour derived directly from the current open page's photograph(s)
  const ambient = useMemo(() => {
    if (!currentAlbumPage) {
      return { primary: '#EDE7DC', secondary: '#E5D8D1', accent: '#A8877F' };
    }
    return {
      primary: currentAlbumPage.bgPrimary,
      secondary: currentAlbumPage.bgSecondary,
      accent: currentAlbumPage.accent,
    };
  }, [currentAlbumPage]);

  const openLightboxById = useCallback((photoId: string) => {
    const idx = ALBUM_PHOTOS.findIndex((p) => p.id === photoId);
    if (idx >= 0) setLightboxIndex(idx);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handlePointerCancel = () => {
    swipeStartRef.current = null;
  };

  const progressPct = (pageIndex / Math.max(1, totalPages - 1)) * 100;

  return (
    <div
      className="relative flex h-[100svh] w-full flex-col items-center justify-between overflow-hidden select-none transition-colors duration-1000"
      style={{
        backgroundColor: ambient.primary,
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {/* Dynamic soft watercolour ambient gradient matching the active page's photo palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle at 22% 18%, ${ambient.secondary} 0%, transparent 56%), radial-gradient(circle at 80% 82%, ${ambient.secondary} 0%, transparent 60%)`,
          opacity: 0.85,
        }}
      />

      {/* Subtle static film grain across the ambient table */}
      <div className="film-grain pointer-events-none fixed inset-0 z-0 opacity-[0.035]" />

      {/* Top minimal header bar (in the ambient space above the book) */}
      <header className="relative z-20 flex w-full max-w-[560px] items-center justify-between px-5 pt-4 sm:pt-6">
        <span className="font-display text-[1rem] tracking-[0.06em] text-[#1E1D1B]/80">
          Pressed Flowers
        </span>
        {revealed && (
          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={isMuted ? 'Unmute music' : 'Mute music'}
            className="font-ui inline-flex h-11 min-w-[48px] items-center justify-center rounded-full bg-[#FBF9F4]/90 px-3 text-[0.7rem] uppercase tracking-[0.16em] text-[#5C5852] shadow-sm transition-colors hover:text-[#1E1D1B]"
          >
            {isMuted ? '♪ off' : '♪ on'}
          </button>
        )}
      </header>

      {/* Center Stage: Physical Keepsake Album Book framed by the colour-matched backdrop */}
      <main
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className="book-stage relative z-10 flex flex-1 w-full items-center justify-center px-4 py-2 touch-pan-y"
      >
        <div className="relative h-[min(73svh,610px)] w-[min(89vw,395px)] sm:h-[min(76svh,670px)] sm:w-[min(84vw,465px)]">
          {/* Stacked physical paper thickness on the right edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[7px] bottom-[5px] top-[5px] w-[7px] rounded-r-[3px] border border-l-0 border-[#D9D4CA] bg-gradient-to-r from-[#ECE7DC] via-[#FBF9F4] to-[#E2DBD0] shadow-md"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[3px] bottom-[2px] top-[2px] w-[4px] rounded-r-[2px] border border-l-0 border-[#D9D4CA]/80 bg-[#F4F1EA]"
          />

          {/* Book base sheet & shadow */}
          <div className="relative h-full w-full rounded-[3px] rounded-l-[2px] bg-[#FBF9F4] shadow-[0_24px_60px_-24px_rgba(20,19,18,0.34),0_6px_18px_-8px_rgba(20,19,18,0.14)] ring-1 ring-[#D9D4CA]/80">
            {/* Subtle clothbound left spine crease */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-30 w-5 rounded-l-[2px]"
              style={{
                background:
                  'linear-gradient(90deg, rgba(30,29,27,0.12) 0%, rgba(30,29,27,0.03) 38%, rgba(255,255,255,0.22) 60%, transparent 100%)',
              }}
            />

            {/* 3D Animated Turning Page (WebKit / iOS Safari GPU-safe mode="sync") */}
            <AnimatePresence initial={false} custom={direction} mode="sync">
              <motion.div
                key={pageIndex}
                custom={direction}
                variants={prefersReduced ? undefined : pageVariants}
                initial={prefersReduced ? { opacity: 0 } : 'enter'}
                animate={prefersReduced ? { opacity: 1 } : 'center'}
                exit={prefersReduced ? { opacity: 0 } : 'exit'}
                style={{
                  transformOrigin: 'left center',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  willChange: 'transform, opacity',
                }}
                className="absolute inset-0 overflow-hidden rounded-[3px] bg-[#FBF9F4]"
              >
                {/* Page 0: Opening Dedication */}
                {pageIndex === 0 && (
                  <div className="flex h-full w-full flex-col items-center justify-center px-8 text-center">
                    <PressedBloom size={52} className="mb-6" />
                    <span className="font-ui text-[0.66rem] uppercase tracking-[0.26em] text-[#5C5852]">
                      {OPENING_DEDICATION.eyebrow}
                    </span>
                    <h1 className="font-display mt-3 text-[2.2rem] font-light tracking-[0.03em] text-[#1E1D1B] sm:text-[2.5rem]">
                      {OPENING_DEDICATION.title}
                    </h1>
                    <ChapterLeaf className="my-5 opacity-80" />
                    <p
                      lang="bn"
                      className="max-w-[290px] text-[0.98rem] text-[#5C5852]"
                      style={{ lineHeight: 1.85 }}
                    >
                      {OPENING_DEDICATION.subtitleBn}
                    </p>
                    <button
                      type="button"
                      onClick={goNext}
                      className="font-ui mt-10 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#D9D4CA] bg-[#F4F1EA] px-6 text-[0.7rem] uppercase tracking-[0.22em] text-[#1E1D1B] transition-colors hover:border-[#A8877F]"
                    >
                      Turn page <span aria-hidden="true">→</span>
                    </button>
                  </div>
                )}

                {/* Pages 1..63: All 101 Curated Photographs */}
                {currentAlbumPage && (
                  <PhotoPageContent page={currentAlbumPage} onOpenPhoto={openLightboxById} />
                )}

                {/* Final Page (Page 64): Closing Keepsake Token */}
                {pageIndex === totalPages - 1 && <ClosingToken onReplay={onReplay} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Bottom tactile page-turner & progress bar (floating cleanly in ambient margin) */}
      <footer className="relative z-20 flex w-full max-w-[440px] flex-col items-center gap-2 px-5 pb-5 pt-1 sm:pb-6">
        <div className="flex w-full items-center justify-between gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={pageIndex === 0}
            aria-label="Previous page"
            className="font-ui inline-flex h-12 min-w-[48px] items-center justify-center rounded-full bg-[#FBF9F4]/90 px-4 text-lg text-[#1E1D1B] shadow-sm transition-opacity disabled:opacity-30"
          >
            ‹
          </button>

          {/* Interactive thin progress scrubber + page counter */}
          <div className="flex flex-1 flex-col items-center gap-1.5">
            <div className="relative flex w-full items-center">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#1E1D1B]/15">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: ambient.accent,
                  }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={totalPages - 1}
                value={pageIndex}
                onChange={(e) => goToPage(Number(e.target.value))}
                aria-label="Jump to album page"
                className="absolute inset-0 h-8 w-full cursor-pointer opacity-0"
              />
            </div>
            <span lang="bn" className="text-[0.7rem] text-[#5C5852]" style={{ lineHeight: 1.2 }}>
              পৃষ্ঠা {toBnNumber(pageIndex + 1)} / {toBnNumber(totalPages)}
            </span>
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={pageIndex === totalPages - 1}
            aria-label="Next page"
            className="font-ui inline-flex h-12 min-w-[48px] items-center justify-center rounded-full bg-[#FBF9F4]/90 px-4 text-lg text-[#1E1D1B] shadow-sm transition-opacity disabled:opacity-30"
          >
            ›
          </button>
        </div>
      </footer>

      <Lightbox
        photos={ALBUM_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
