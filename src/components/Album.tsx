import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ALBUM_PAGES,
  ALBUM_PHOTOS,
  CHAPTER_TOKENS,
  OPENING_DEDICATION,
  type AlbumPage,
  type AlbumPhoto,
} from '../content/album';
import { BinaryAmbientBackdrop } from './BinaryAmbientBackdrop';
import { AudioControl } from './AudioControl';
import { FlowerLogo } from './flora/FlowerLogo';
import { PressedBloom } from './flora/Botanicals';
import { ClosingToken } from './ClosingToken';
import { Lightbox } from './Lightbox';

interface AlbumProps {
  onReplay: () => void;
  onToggleAudio: () => void;
  onVolumeChange: (v: number) => void;
  onSelectTrack: (idx: number) => void;
  onPageTurn: () => void;
  isMuted: boolean;
  volume: number;
  trackIndex: number;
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
    transition: { duration: 0.65, ease: PAGE_EASE },
  },
  exit: (dir: number) =>
    dir > 0
      ? {
          rotateY: -98,
          opacity: 0.08,
          scale: 1,
          zIndex: 25,
          transition: { duration: 0.65, ease: PAGE_EASE },
        }
      : {
          rotateY: 0,
          opacity: 0.45,
          scale: 0.985,
          zIndex: 5,
          transition: { duration: 0.52, ease: PAGE_EASE },
        },
};

// Map which album page index (1-based inside ALBUM_PAGES) is the first page of each chapter
const CHAPTER_START_PAGES = new Set<number>();
{
  const seen = new Set<string>();
  for (const p of ALBUM_PAGES) {
    if (!seen.has(p.chapter)) {
      seen.add(p.chapter);
      CHAPTER_START_PAGES.add(p.pageNumber);
    }
  }
}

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
      className={`group block bg-[#FFFFFF] p-1.5 pb-3 text-left shadow-[0_8px_24px_-12px_rgba(20,19,18,0.28)] ring-1 ring-[#D9D4CA]/70 transition-transform duration-500 active:scale-[0.985] focus:outline-none ${className}`}
    >
      <div className="overflow-hidden bg-[#ECE8DF]">
        <img
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          decoding="async"
          className={`block w-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-[1.02] ${imgClassName}`}
        />
      </div>
    </button>
  );
}

function PhotoPageContent({
  page,
  displayPageNumber,
  onOpenPhoto,
  onOpenChapterToken,
}: {
  page: AlbumPage;
  displayPageNumber: number;
  onOpenPhoto: (id: string) => void;
  onOpenChapterToken: (chapter: string) => void;
}) {
  const hasChapterToken =
    CHAPTER_START_PAGES.has(page.pageNumber) && Boolean(CHAPTER_TOKENS[page.chapter]);
  const tokenMeta = CHAPTER_TOKENS[page.chapter];

  return (
    <div className="flex h-full w-full flex-col justify-between px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
      {/* Top chapter header with synced page number & optional interactive chapter token seal */}
      <div className="flex items-center justify-between gap-2 border-b border-[#D9D4CA]/65 pb-2.5">
        <div className="flex items-center gap-2">
          <span lang="bn" className="text-[0.78rem] text-[#5C5852]" style={{ lineHeight: 1.35 }}>
            {page.chapter}
          </span>
          {hasChapterToken && tokenMeta && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenChapterToken(page.chapter);
              }}
              className="inline-flex items-center gap-1 rounded-full border border-[#A8877F]/50 bg-[#F4F1EA] px-2.5 py-0.5 text-[0.68rem] text-[#7D5D55] transition-colors hover:border-[#A8877F] hover:bg-[#EFE7E2]"
            >
              <span aria-hidden="true">✿</span>
              <span lang="bn" style={{ lineHeight: 1.2 }}>
                {tokenMeta.label}
              </span>
            </button>
          )}
        </div>
        <span lang="bn" className="text-[0.74rem] text-[#5C5852]/80" style={{ lineHeight: 1.35 }}>
          {toBnNumber(displayPageNumber)}
        </span>
      </div>

      {/* Photo composition area — portrait-respecting slots so faces & bouquets NEVER crop */}
      <div className="my-auto flex flex-1 items-center justify-center py-3">
        {page.layout === 'single' && (
          <MattedPrint
            photo={page.photos[0]}
            onOpen={onOpenPhoto}
            className="w-[84%] max-w-[300px]"
            imgClassName="max-h-[40svh] sm:max-h-[44svh]"
          />
        )}

        {page.layout === 'duo-side' && (
          <div className="grid w-full grid-cols-2 items-center gap-3">
            <MattedPrint
              photo={page.photos[0]}
              onOpen={onOpenPhoto}
              className="-rotate-[0.7deg]"
              imgClassName="aspect-[3/4] max-h-[38svh]"
            />
            <MattedPrint
              photo={page.photos[1]}
              onOpen={onOpenPhoto}
              className="translate-y-2 rotate-[0.7deg]"
              imgClassName="aspect-[3/4] max-h-[38svh]"
            />
          </div>
        )}

        {page.layout === 'duo-staggered' && (
          <div className="grid w-full grid-cols-2 items-center gap-3">
            <MattedPrint
              photo={page.photos[0]}
              onOpen={onOpenPhoto}
              className="-translate-y-2 -rotate-[1deg]"
              imgClassName="aspect-[3/4] max-h-[38svh]"
            />
            <MattedPrint
              photo={page.photos[1]}
              onOpen={onOpenPhoto}
              className="translate-y-3 rotate-[1deg]"
              imgClassName="aspect-[3/4] max-h-[38svh]"
            />
          </div>
        )}
      </div>

      {/* Clean, crisp Bengali caption on warm cotton paper */}
      <div className="border-t border-[#D9D4CA]/60 pt-3 text-center">
        <p
          lang="bn"
          className="mx-auto max-w-[340px] text-[0.94rem] text-[#1E1D1B] sm:text-[1rem]"
          style={{ lineHeight: 1.78, textWrap: 'balance' }}
        >
          {page.quoteBn}
        </p>
      </div>
    </div>
  );
}

export function Album({
  onReplay,
  onToggleAudio,
  onVolumeChange,
  onSelectTrack,
  onPageTurn,
  isMuted,
  volume,
  trackIndex,
  revealed,
}: AlbumProps) {
  const prefersReduced = useReducedMotion();
  const totalPages = ALBUM_PAGES.length + 2; // 0 = Opening, 1..63 = Photos, 64 = Token
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeTokenChapter, setActiveTokenChapter] = useState<string | null>(null);

  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const goToPage = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(totalPages - 1, next));
      if (clamped === pageIndex) return;
      onPageTurn();
      setActiveTokenChapter(null);
      setDirection(clamped > pageIndex ? 1 : -1);
      setPageIndex(clamped);
    },
    [onPageTurn, pageIndex, totalPages]
  );

  const goNext = useCallback(() => goToPage(pageIndex + 1), [goToPage, pageIndex]);
  const goPrev = useCallback(() => goToPage(pageIndex - 1), [goToPage, pageIndex]);

  // Preload neighboring pages for zero-lag flipping across all 101 photos
  useEffect(() => {
    const neighbors = [pageIndex - 1, pageIndex + 1, pageIndex + 2];
    for (const idx of neighbors) {
      const p = idx >= 1 && idx <= ALBUM_PAGES.length ? ALBUM_PAGES[idx - 1] : null;
      if (p) {
        p.photos.forEach((ph) => {
          const img = new Image();
          img.src = ph.src;
        });
      }
    }
  }, [pageIndex]);

  // Desktop arrow keys (skip if range slider is focused to prevent double-jump)
  useEffect(() => {
    if (!revealed || lightboxIndex !== null) return;
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;
      if (e.key === 'Escape' && activeTokenChapter) {
        setActiveTokenChapter(null);
        return;
      }
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [revealed, lightboxIndex, activeTokenChapter, goNext, goPrev]);

  const currentAlbumPage =
    pageIndex >= 1 && pageIndex <= ALBUM_PAGES.length ? ALBUM_PAGES[pageIndex - 1] : null;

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

  const progressRatio = pageIndex / Math.max(1, totalPages - 1);
  const progressPct = progressRatio * 100;
  // Physical right-edge stack thins out to 0 on the final page; left stack builds gently
  const rightStackPx = Math.round((1 - progressRatio) * 7);
  const leftStackPx = Math.round(progressRatio * 5);

  const activeToken = activeTokenChapter ? CHAPTER_TOKENS[activeTokenChapter] : null;

  // Shared column width locks Header, Book, and Footer into 100% alignment on both 390px and 1440px!
  const columnWidthClass = 'w-[min(90vw,400px)] sm:w-[460px]';

  return (
    <div
      className="relative flex h-[100svh] w-full flex-col items-center justify-between overflow-hidden select-none"
      style={{
        backgroundColor: ambient.primary,
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {/* Living organic coloured 0/1 ambient backdrop synchronized with each page's photo */}
      <BinaryAmbientBackdrop
        bgPrimary={ambient.primary}
        bgSecondary={ambient.secondary}
        accent={ambient.accent}
      />

      {/* Subtle static film grain */}
      <div className="film-grain pointer-events-none fixed inset-0 z-0 opacity-[0.025]" />

      {/* Top minimal header — aligned to exact book width, custom flower emblem instead of text */}
      <header
        className={`relative z-20 flex items-center justify-between pt-3 sm:pt-5 ${columnWidthClass}`}
      >
        <button
          type="button"
          onClick={() => goToPage(0)}
          aria-label="Go to opening page"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D9D4CA]/80 bg-[#FBF9F4] shadow-sm transition-transform hover:scale-105"
        >
          <FlowerLogo size={26} />
        </button>

        {revealed && (
          <AudioControl
            isMuted={isMuted}
            volume={volume}
            trackIndex={trackIndex}
            onToggleMute={onToggleAudio}
            onVolumeChange={onVolumeChange}
            onSelectTrack={onSelectTrack}
          />
        )}
      </header>

      {/* Center Stage: Physical Keepsake Album Book */}
      <main
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className="book-stage relative z-10 flex w-full flex-1 items-center justify-center py-2 touch-pan-y"
      >
        <div className={`relative h-[min(73svh,610px)] sm:h-[min(75svh,660px)] ${columnWidthClass}`}>
          {/* Dynamic physical stacked paper edges: left grows as read, right thins to 0 at the end */}
          {leftStackPx > 0 && (
            <div
              aria-hidden="true"
              style={{ width: `${leftStackPx}px`, left: `-${leftStackPx}px` }}
              className="pointer-events-none absolute bottom-[4px] top-[4px] rounded-l-[2px] border border-r-0 border-[#D9D4CA] bg-gradient-to-l from-[#ECE7DC] to-[#E0D9CE] transition-all duration-500"
            />
          )}
          {rightStackPx > 0 && (
            <div
              aria-hidden="true"
              style={{ width: `${rightStackPx}px`, right: `-${rightStackPx}px` }}
              className="pointer-events-none absolute bottom-[4px] top-[4px] rounded-r-[3px] border border-l-0 border-[#D9D4CA] bg-gradient-to-r from-[#ECE7DC] via-[#FBF9F4] to-[#E2DBD0] shadow-md transition-all duration-500"
            />
          )}

          {/* Book base sheet */}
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
                {/* Page 0: Opening Dedication with Custom Flower Logo */}
                {pageIndex === 0 && (
                  <div className="flex h-full w-full flex-col items-center justify-center px-8 text-center">
                    <FlowerLogo size={88} className="mb-6" />
                    <p
                      lang="bn"
                      className="max-w-[270px] text-[1.02rem] text-[#1E1D1B]"
                      style={{ lineHeight: 1.85, textWrap: 'balance' }}
                    >
                      {OPENING_DEDICATION.subtitleBn}
                    </p>
                    <button
                      type="button"
                      onClick={goNext}
                      className="mt-9 inline-flex h-11 items-center gap-2 rounded-full border border-[#D9D4CA] bg-[#F4F1EA] px-6 text-[0.84rem] text-[#1E1D1B] transition-colors hover:border-[#A8877F]"
                    >
                      <span lang="bn" style={{ lineHeight: 1.2 }}>
                        পাতা উল্টাও
                      </span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                )}

                {/* Pages 1..63: All 101 Curated Photographs */}
                {currentAlbumPage && (
                  <PhotoPageContent
                    page={currentAlbumPage}
                    displayPageNumber={pageIndex + 1}
                    onOpenPhoto={openLightboxById}
                    onOpenChapterToken={(ch) => setActiveTokenChapter(ch)}
                  />
                )}

                {/* Final Page (Page 64): Closing Keepsake Token */}
                {pageIndex === totalPages - 1 && <ClosingToken onReplay={onReplay} />}
              </motion.div>
            </AnimatePresence>

            {/* Interactive Chapter Keepsake Token overlay inside the book */}
            <AnimatePresence>
              {activeToken && activeTokenChapter && (
                <motion.div
                  key="chapter-token-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  onClick={() => setActiveTokenChapter(null)}
                  className="absolute inset-0 z-40 flex items-center justify-center rounded-[3px] bg-[#1E1D1B]/35 p-6 backdrop-blur-[2px]"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 6 }}
                    transition={{ duration: 0.4, ease: PAGE_EASE }}
                    onClick={(e) => e.stopPropagation()}
                    className="flex w-full max-w-[300px] flex-col items-center border border-[#D9D4CA] bg-[#FBF9F4] px-6 py-7 text-center shadow-xl"
                  >
                    <PressedBloom size={34} className="mb-3" />
                    <span lang="bn" className="text-[0.75rem] text-[#A8877F]" style={{ lineHeight: 1.3 }}>
                      {activeTokenChapter}
                    </span>
                    <p
                      lang="bn"
                      className="mt-3 text-[0.94rem] text-[#1E1D1B]"
                      style={{ lineHeight: 1.82 }}
                    >
                      {activeToken.note}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTokenChapter(null)}
                      className="mt-5 inline-flex h-9 items-center rounded-full border border-[#D9D4CA] bg-[#F4F1EA] px-4 text-[0.76rem] text-[#5C5852] transition-colors hover:text-[#1E1D1B]"
                    >
                      <span lang="bn" style={{ lineHeight: 1.2 }}>
                        বন্ধ করো
                      </span>
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Bottom tactile page-turner — exact same width as Header & Book, visible slider thumb, solid disabled buttons */}
      <footer
        className={`relative z-20 flex flex-col items-center gap-2 pb-4 pt-1 sm:pb-6 ${columnWidthClass}`}
      >
        <div className="flex w-full items-center justify-between gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={pageIndex === 0}
            aria-label="Previous page"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D9D4CA] bg-[#FBF9F4] text-lg text-[#1E1D1B] shadow-sm transition-colors hover:border-[#A8877F] disabled:text-[#1E1D1B]/25"
          >
            ‹
          </button>

          {/* Interactive progress scrubber with visible thumb dot & Bengali page counter */}
          <div className="flex flex-1 flex-col items-center gap-1.5">
            <div className="relative flex h-6 w-full items-center">
              <div className="h-[3px] w-full rounded-full bg-[#1E1D1B]/15">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: ambient.accent,
                  }}
                />
              </div>
              {/* Visible circular scrubber thumb */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FBF9F4] shadow-sm transition-all duration-300"
                style={{
                  left: `${progressPct}%`,
                  backgroundColor: ambient.accent,
                }}
              />
              <input
                type="range"
                min={0}
                max={totalPages - 1}
                value={pageIndex}
                onChange={(e) => goToPage(Number(e.target.value))}
                aria-label="Jump to album page"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </div>
            <span
              lang="bn"
              className="rounded-full bg-[#FBF9F4]/90 px-3 py-0.5 text-[0.72rem] text-[#5C5852]"
              style={{ lineHeight: 1.3 }}
            >
              পৃষ্ঠা {toBnNumber(pageIndex + 1)} / {toBnNumber(totalPages)}
            </span>
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={pageIndex === totalPages - 1}
            aria-label="Next page"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D9D4CA] bg-[#FBF9F4] text-lg text-[#1E1D1B] shadow-sm transition-colors hover:border-[#A8877F] disabled:text-[#1E1D1B]/25"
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
