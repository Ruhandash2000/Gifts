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
import {
  GIFT_PAGES,
  GIFT_PHOTOS,
  GIFTS_DIVIDER,
  type GiftPage,
} from '../content/gifts';
import { BinaryAmbientBackdrop } from './BinaryAmbientBackdrop';
import { AudioControl } from './AudioControl';
import { FlowerLogo } from './flora/FlowerLogo';
import { PressedBloom } from './flora/Botanicals';
import { ClosingToken } from './ClosingToken';
import { GiftVideoPage } from './GiftVideoPage';
import { Lightbox } from './Lightbox';
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';

const ALL_LIGHTBOX_PHOTOS: AlbumPhoto[] = [...ALBUM_PHOTOS, ...GIFT_PHOTOS];

interface AlbumProps {
  onReplay: () => void;
  onToggleAudio: () => void;
  onVolumeChange: (v: number) => void;
  onSelectTrack: (idx: number) => void;
  onVideoAudioStart: () => void;
  onVideoAudioStop: () => void;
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
      ? {
          rotateY: -148,
          x: -4,
          opacity: 1,
          scale: 1,
          zIndex: 28,
          boxShadow: '28px 6px 46px -10px rgba(20,19,18,0.34)',
        }
      : {
          rotateY: 0,
          x: 0,
          opacity: 1,
          scale: 0.994,
          zIndex: 5,
          boxShadow: '0 0 0 rgba(20,19,18,0)',
        },
  center: {
    rotateY: 0,
    x: 0,
    opacity: 1,
    scale: 1,
    zIndex: 12,
    boxShadow: '0 0 0 rgba(20,19,18,0)',
    transition: { duration: 0.78, ease: PAGE_EASE },
  },
  exit: (dir: number) =>
    dir > 0
      ? {
          rotateY: -152,
          x: -6,
          opacity: 0,
          scale: 1,
          zIndex: 30,
          boxShadow: '32px 12px 54px -10px rgba(20,19,18,0.4)',
          transition: {
            rotateY: { duration: 0.78, ease: [0.3, 0.02, 0.2, 1] as const },
            opacity: { duration: 0.24, delay: 0.54, ease: 'easeOut' as const },
            x: { duration: 0.78, ease: PAGE_EASE },
            boxShadow: { duration: 0.6, ease: 'easeOut' as const },
          },
        }
      : {
          rotateY: 0,
          x: 0,
          opacity: 0.96,
          scale: 0.994,
          zIndex: 5,
          boxShadow: '0 0 0 rgba(20,19,18,0)',
          transition: { duration: 0.58, ease: PAGE_EASE },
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
      className={`ui-lift group block rounded-[5px] border border-[var(--hairline-strong)] bg-[#FFFFFF] p-2 pb-4 text-left shadow-[var(--shadow-soft)] ring-1 ring-inset ring-[var(--hairline)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] ${className}`}
    >
      <div className="photo-gloss overflow-hidden rounded-[2px] border border-[#1A1917]/10 bg-[#ECE8DF]">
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
    <div className="flex h-full w-full flex-col justify-between p-4 sm:p-6">
      {/* Top chapter header with subtle rose marker, token seal, & bordered page-number badge */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--hairline)] pb-2.5">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/75"
          />
          <span lang="bn" className="text-[0.82rem] text-[var(--charcoal)]/85" style={{ lineHeight: 1.35 }}>
            {page.chapter}
          </span>
          {hasChapterToken && tokenMeta && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenChapterToken(page.chapter);
              }}
              className="ui-lift seal-glow inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/45 bg-[var(--accent-soft)] px-3 py-0.5 text-[0.72rem] font-medium text-[var(--accent)] hover:border-[var(--accent)]"
            >
              <span aria-hidden="true">✿</span>
              <span lang="bn" style={{ lineHeight: 1.2 }}>
                {tokenMeta.label}
              </span>
            </button>
          )}
        </div>
        <span
          lang="bn"
          className="inline-flex min-w-[28px] items-center justify-center rounded-full border border-[var(--hairline)] bg-[#F4F1EA]/90 px-2 py-0.5 text-[0.72rem] text-[var(--graphite)]"
          style={{ lineHeight: 1.2 }}
        >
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

      {/* Clean, crisp Bengali caption on warm cotton paper — padded clear of page curl */}
      <div className="border-t border-[var(--hairline)] px-6 pt-3 text-center sm:px-8">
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
  onVideoAudioStart,
  onVideoAudioStop,
  onPageTurn,
  isMuted,
  volume,
  trackIndex,
  revealed,
}: AlbumProps) {
  const prefersReduced = useReducedMotion();
  const giftsDividerIndex = ALBUM_PAGES.length + 1;
  const giftsStartIndex = ALBUM_PAGES.length + 2;
  const giftsEndIndex = giftsStartIndex + GIFT_PAGES.length - 1;
  const totalPages = giftsEndIndex + 2; // 0 = Opening, 1..63 = Photos, 64 = Gifts Divider, 65..91 = Gifts, 92 = Closing Token
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeTokenChapter, setActiveTokenChapter] = useState<string | null>(null);
  const [dragTilt, setDragTilt] = useState(0);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const swipeStartRef = useRef<{ x: number; y: number; active: boolean } | null>(null);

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

  // Preload neighboring pages for zero-lag flipping across all photos & gifts
  useEffect(() => {
    const neighbors = [pageIndex - 1, pageIndex + 1, pageIndex + 2];
    for (const idx of neighbors) {
      if (idx >= 1 && idx <= ALBUM_PAGES.length) {
        ALBUM_PAGES[idx - 1].photos.forEach((ph) => {
          const img = new Image();
          img.src = ph.src;
        });
      } else if (idx >= giftsStartIndex && idx <= giftsEndIndex) {
        const gp = GIFT_PAGES[idx - giftsStartIndex];
        gp.photos?.forEach((ph) => {
          const img = new Image();
          img.src = ph.src;
        });
        if (gp.video) {
          const img = new Image();
          img.src = gp.video.poster;
        }
      }
    }
  }, [pageIndex, giftsStartIndex, giftsEndIndex]);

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
  const currentGiftPage: GiftPage | null =
    pageIndex >= giftsStartIndex && pageIndex <= giftsEndIndex
      ? GIFT_PAGES[pageIndex - giftsStartIndex]
      : null;

  const ambient = useMemo(() => {
    if (currentAlbumPage) {
      return {
        primary: currentAlbumPage.bgPrimary,
        secondary: currentAlbumPage.bgSecondary,
        accent: currentAlbumPage.accent,
      };
    }
    if (currentGiftPage) {
      return {
        primary: currentGiftPage.bgPrimary,
        secondary: currentGiftPage.bgSecondary,
        accent: currentGiftPage.accent,
      };
    }
    return { primary: '#EDE7DC', secondary: '#E5D8D1', accent: '#8F655D' };
  }, [currentAlbumPage, currentGiftPage]);

  const currentChapterLabel = useMemo(() => {
    if (pageIndex === 0) return 'শুরুর পাতা';
    if (currentAlbumPage) return currentAlbumPage.chapter;
    if (pageIndex === giftsDividerIndex || currentGiftPage) return 'তোমার দেওয়া উপহার';
    return 'শেষ পাতা';
  }, [pageIndex, currentAlbumPage, giftsDividerIndex, currentGiftPage]);

  const openLightboxById = useCallback((photoId: string) => {
    const idx = ALL_LIGHTBOX_PHOTOS.findIndex((p) => p.id === photoId);
    if (idx >= 0) setLightboxIndex(idx);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button, input, a')) return;
    swipeStartRef.current = { x: e.clientX, y: e.clientY, active: true };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const start = swipeStartRef.current;
    if (!start || !start.active) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dy) > Math.abs(dx) * 1.4 && Math.abs(dy) > 14) {
      start.active = false;
      setDragTilt(0);
      return;
    }
    // Live physical page-lift tilt following the finger
    if (dx < 0 && pageIndex < totalPages - 1) {
      const ratio = Math.min(1, Math.abs(dx) / 180);
      setDragTilt(-ratio * 26);
    } else if (dx > 0 && pageIndex > 0) {
      const ratio = Math.min(1, dx / 180);
      setDragTilt(ratio * 10);
    } else {
      setDragTilt(0);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    setDragTilt(0);
    if (!start || !start.active) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy) * 1.1) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handlePointerCancel = () => {
    swipeStartRef.current = null;
    setDragTilt(0);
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

      {/* Delicate drifting rose petals in the quiet ambient backdrop */}
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          {[
            { left: '10%', delay: '0s', dur: '17s', size: 12 },
            { left: '28%', delay: '-6s', dur: '20s', size: 10 },
            { left: '74%', delay: '-11s', dur: '18s', size: 12 },
            { left: '89%', delay: '-3s', dur: '22s', size: 11 },
          ].map((pt, i) => (
            <svg
              key={i}
              viewBox="0 0 16 20"
              width={pt.size}
              height={Math.round(pt.size * 1.25)}
              className="ambient-petal absolute top-0"
              style={{
                left: pt.left,
                animationDelay: pt.delay,
                animationDuration: pt.dur,
              }}
            >
              <path
                d="M8 1 C13 4, 15 11, 8 19 C1 11, 3 4, 8 1 Z"
                fill={ambient.accent}
                opacity="0.45"
              />
            </svg>
          ))}
        </div>
      )}

      {/* Top minimal header — aligned to exact book width, custom flower emblem instead of text */}
      <header
        className={`relative z-20 flex items-center justify-between pt-4 sm:pt-6 ${columnWidthClass}`}
      >
        <button
          type="button"
          onClick={() => goToPage(0)}
          aria-label="Go to opening page"
          className="ui-lift glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full hover:border-[var(--accent)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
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
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className="book-stage relative z-10 flex w-full flex-1 items-center justify-center py-2 touch-pan-y"
      >
        <div className={`relative h-[min(73svh,610px)] sm:h-[min(75svh,660px)] ${columnWidthClass}`}>
          {/* Soft warm breathing glow aura behind the book */}
          <div
            aria-hidden="true"
            className="book-aura pointer-events-none absolute -inset-8 -z-10 rounded-[28px] blur-3xl transition-colors duration-1000"
            style={{
              background: `radial-gradient(circle at 50% 45%, ${ambient.accent}33 0%, ${ambient.secondary}44 45%, transparent 75%)`,
            }}
          />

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

          {/* Book base sheet — own 3D perspective so turning leaf visibly lifts in 3D space */}
          <div
            className="surface-elevated relative h-full w-full bg-[#FBF9F4]"
            style={{ perspective: '1250px', transformStyle: 'preserve-3d' }}
          >
            {/* Subtle clothbound left spine crease + delicate hand-bound stitch marks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-30 w-5 rounded-l-[2px]"
              style={{
                background:
                  'linear-gradient(90deg, rgba(30,29,27,0.14) 0%, rgba(30,29,27,0.04) 38%, rgba(255,255,255,0.24) 60%, transparent 100%)',
              }}
            >
              <div className="spine-stitches absolute inset-y-6 left-[5px] w-[1.5px]" />
            </div>

            {/* 3D Animated Turning Page with live drag-lift + dynamic lighting shadow */}
            <AnimatePresence initial={false} custom={direction} mode="sync">
              <motion.div
                key={pageIndex}
                custom={direction}
                variants={prefersReduced ? undefined : pageVariants}
                initial={prefersReduced ? { opacity: 0 } : 'enter'}
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : dragTilt !== 0
                      ? {
                          rotateY: dragTilt,
                          zIndex: 18,
                          boxShadow:
                            dragTilt < 0
                              ? `${Math.round(Math.abs(dragTilt) * 0.9)}px 6px 28px -10px rgba(20,19,18,0.28)`
                              : '0 0 0 rgba(20,19,18,0)',
                          transition: { duration: 0.06, ease: 'linear' },
                        }
                      : 'center'
                }
                exit={prefersReduced ? { opacity: 0 } : 'exit'}
                style={{
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
                className="absolute inset-0 rounded-[6px]"
              >
                {/* Physical BACK side of the turning cotton paper sheet (visible past 90deg!) */}
                <div
                  aria-hidden="true"
                  style={{
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    background:
                      'linear-gradient(90deg, #E8E2D6 0%, #F4F0E7 32%, #EFEAE0 88%, #E2DBD0 100%)',
                  }}
                  className="pointer-events-none absolute inset-0 rounded-[6px] border border-[var(--hairline)]"
                />

                {/* Physical FRONT face of the page */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  className="relative h-full w-full overflow-hidden rounded-[6px] bg-[#FBF9F4]"
                >
                {/* Dynamic fold lighting gradient that appears while dragging/turning */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
                  style={{
                    opacity: dragTilt < -2 ? Math.min(0.45, Math.abs(dragTilt) / 55) : 0,
                    background:
                      'linear-gradient(90deg, rgba(30,29,27,0.16) 0%, rgba(255,255,255,0.18) 45%, rgba(30,29,27,0.12) 100%)',
                  }}
                />

                {/* Page 0: Opening Dedication with Stationery Frame & Refined Bengali Typography */}
                {pageIndex === 0 && (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <div
                      aria-hidden="true"
                      className="corner-ticks pointer-events-none absolute inset-4 rounded-[4px] border border-[var(--hairline-strong)]"
                    />
                    <FlowerLogo size={80} className="mb-6" />
                    <span
                      lang="bn"
                      className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3.5 py-1 text-[0.75rem] text-[var(--accent)]"
                      style={{ lineHeight: 1.3 }}
                    >
                      {OPENING_DEDICATION.eyebrowBn}
                    </span>
                    <span aria-hidden="true" className="my-4 h-px w-8 bg-[var(--hairline-strong)]" />
                    <p
                      lang="bn"
                      className="font-display max-w-[272px] text-[1.25rem] text-[var(--charcoal)]"
                      style={{ lineHeight: 1.6, textWrap: 'balance' }}
                    >
                      {OPENING_DEDICATION.titleBn}
                    </p>
                    <p
                      lang="bn"
                      className="mt-2 max-w-[280px] text-[0.94rem] text-[var(--graphite)]"
                      style={{ lineHeight: 1.8, textWrap: 'balance' }}
                    >
                      {OPENING_DEDICATION.subtitleBn}
                    </p>
                    <button
                      type="button"
                      onClick={goNext}
                      className="ui-lift glass-pill mt-8 inline-flex h-11 items-center gap-2 rounded-full px-6 text-[0.875rem] text-[var(--charcoal)] hover:border-[var(--accent)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
                    >
                      <span lang="bn" style={{ lineHeight: 1.2 }}>
                        পাতা উল্টাও
                      </span>
                      <ArrowRightIcon size={15} className="text-[var(--accent)]" />
                    </button>
                    <span
                      lang="bn"
                      className="mt-4 text-[0.75rem] text-[var(--graphite)]/80"
                      style={{ lineHeight: 1.4 }}
                    >
                      {OPENING_DEDICATION.hintBn}
                    </span>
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

                {/* Dedicated Divider Page: তোমার দেওয়া উপহার */}
                {pageIndex === giftsDividerIndex && (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <div
                      aria-hidden="true"
                      className="corner-ticks pointer-events-none absolute inset-4 rounded-[4px] border border-[var(--hairline-strong)]"
                    />
                    <PressedBloom size={52} className="mb-6" />
                    <span
                      lang="bn"
                      className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3.5 py-1 text-[0.75rem] text-[var(--accent)]"
                      style={{ lineHeight: 1.3 }}
                    >
                      {GIFTS_DIVIDER.eyebrowBn}
                    </span>
                    <span aria-hidden="true" className="my-4 h-px w-8 bg-[var(--hairline-strong)]" />
                    <h2
                      lang="bn"
                      className="font-display text-[1.45rem] font-normal text-[var(--charcoal)]"
                      style={{ lineHeight: 1.45 }}
                    >
                      {GIFTS_DIVIDER.titleBn}
                    </h2>
                    <p
                      lang="bn"
                      className="mt-4 max-w-[280px] text-[0.94rem] text-[var(--graphite)]"
                      style={{ lineHeight: 1.85, textWrap: 'balance' }}
                    >
                      {GIFTS_DIVIDER.subtitleBn}
                    </p>
                    <button
                      type="button"
                      onClick={goNext}
                      className="ui-lift glass-pill mt-8 inline-flex h-11 items-center gap-2 rounded-full px-6 text-[0.875rem] text-[var(--charcoal)] hover:border-[var(--accent)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
                    >
                      <span lang="bn" style={{ lineHeight: 1.2 }}>
                        {GIFTS_DIVIDER.ctaBn}
                      </span>
                      <ArrowRightIcon size={15} className="text-[var(--accent)]" />
                    </button>
                  </div>
                )}

                {/* Curated Gift Photo & Video Pages */}
                {currentGiftPage && currentGiftPage.layout === 'video' && currentGiftPage.video && (
                  <GiftVideoPage
                    chapter={currentGiftPage.chapter}
                    displayPageNumber={toBnNumber(pageIndex + 1)}
                    video={currentGiftPage.video}
                    quoteBn={currentGiftPage.quoteBn}
                    onVideoAudioStart={onVideoAudioStart}
                    onVideoAudioStop={onVideoAudioStop}
                  />
                )}

                {currentGiftPage && currentGiftPage.layout !== 'video' && currentGiftPage.photos && (
                  <PhotoPageContent
                    page={{
                      pageNumber: pageIndex + 1,
                      chapter: currentGiftPage.chapter,
                      layout: currentGiftPage.layout,
                      photos: currentGiftPage.photos,
                      quoteBn: currentGiftPage.quoteBn,
                      bgPrimary: currentGiftPage.bgPrimary,
                      bgSecondary: currentGiftPage.bgSecondary,
                      accent: currentGiftPage.accent,
                    }}
                    displayPageNumber={pageIndex + 1}
                    onOpenPhoto={openLightboxById}
                    onOpenChapterToken={() => {}}
                  />
                )}

                {/* Final Page: Closing Keepsake Token */}
                {pageIndex === totalPages - 1 && <ClosingToken onReplay={onReplay} />}

                {/* Subtle tactile page-corner curl on bottom-right with clean paper backing above frame */}
                {pageIndex < totalPages - 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goNext();
                    }}
                    aria-label="পরের পাতায় যাও"
                    className="group absolute bottom-0 right-0 z-30 h-11 w-11 cursor-pointer overflow-hidden focus:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 block h-7 w-7 bg-[#FBF9F4]"
                      style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 block h-6 w-6 origin-bottom-right transition-all duration-300 group-hover:h-8 group-hover:w-8"
                      style={{
                        background:
                          'linear-gradient(135deg, transparent 48%, rgba(217,212,202,0.75) 49%, #EFEBE2 53%, #E4DDD1 100%)',
                        boxShadow: '-2px -2px 6px rgba(20,19,18,0.1)',
                      }}
                    />
                  </button>
                )}
                </div>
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
                    className="relative flex w-full max-w-[304px] flex-col items-center rounded-[12px] border border-[var(--hairline-strong)] bg-[#FBF9F4] p-7 text-center shadow-[var(--shadow-elevated)]"
                  >
                    <div
                      aria-hidden="true"
                      className="corner-ticks pointer-events-none absolute inset-3 rounded-[6px] border border-[var(--hairline)]"
                    />
                    <PressedBloom size={34} className="mb-3" />
                    <span
                      lang="bn"
                      className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-0.5 text-[0.75rem] text-[var(--accent)]"
                      style={{ lineHeight: 1.3 }}
                    >
                      {activeTokenChapter}
                    </span>
                    <p
                      lang="bn"
                      className="mt-4 text-[0.94rem] text-[var(--charcoal)]"
                      style={{ lineHeight: 1.85, textWrap: 'balance' }}
                    >
                      {activeToken.note}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTokenChapter(null)}
                      className="ui-lift btn-close-red relative z-10 mt-6 inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[0.76rem] font-medium focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--danger)]"
                    >
                      <CloseIcon size={13} />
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

      {/* Bottom frosted water-glass floating footer dock */}
      <footer
        className={`relative z-20 flex flex-col items-center pb-4 pt-2 sm:pb-6 ${columnWidthClass}`}
      >
        <div className="glass-pill flex w-full items-center justify-between gap-4 rounded-full px-2 py-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={pageIndex === 0}
            aria-label="Previous page"
            className="ui-lift inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--hairline)] bg-[#FBF9F4]/90 text-[var(--charcoal)] shadow-[var(--shadow-soft)] hover:border-[var(--accent)] disabled:opacity-30 focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
          >
            <ChevronLeftIcon size={18} />
          </button>

          {/* Glossy progress track with soft glowing thumb, live chapter tooltip & Bengali page counter */}
          <div className="relative flex flex-1 flex-col items-center gap-1">
            {isScrubbing && (
              <div
                lang="bn"
                className="glass-pill pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[0.72rem] text-[var(--charcoal)]"
                style={{ lineHeight: 1.25 }}
              >
                {toBnNumber(pageIndex + 1)} · {currentChapterLabel}
              </div>
            )}
            <div className="relative flex h-5 w-full items-center">
              <div className="h-[3px] w-full rounded-full bg-[#1A1917]/12">
                <div
                  className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FFFFFF] bg-[var(--accent)] transition-all duration-300"
                style={{
                  left: `${progressPct}%`,
                  boxShadow: '0 0 10px rgba(143, 101, 93, 0.55)',
                }}
              />
              <input
                type="range"
                min={0}
                max={totalPages - 1}
                value={pageIndex}
                onPointerDown={() => setIsScrubbing(true)}
                onPointerUp={() => setIsScrubbing(false)}
                onPointerCancel={() => setIsScrubbing(false)}
                onBlur={() => setIsScrubbing(false)}
                onChange={(e) => goToPage(Number(e.target.value))}
                aria-label="Jump to album page"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </div>
            <span
              lang="bn"
              className="text-[0.72rem] text-[var(--graphite)]"
              style={{ lineHeight: 1.25 }}
            >
              পৃষ্ঠা {toBnNumber(pageIndex + 1)} / {toBnNumber(totalPages)}
            </span>
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={pageIndex === totalPages - 1}
            aria-label="Next page"
            className="ui-lift inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--hairline)] bg-[#FBF9F4]/90 text-[var(--charcoal)] shadow-[var(--shadow-soft)] hover:border-[var(--accent)] disabled:opacity-30 focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
          >
            <ChevronRightIcon size={18} />
          </button>
        </div>
      </footer>

      <Lightbox
        photos={ALL_LIGHTBOX_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
