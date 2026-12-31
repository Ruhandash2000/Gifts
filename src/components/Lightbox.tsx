import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PHOTO_CAPTION_BY_ID, type AlbumPhoto } from '../content/album';
import { GIFT_PAGES } from '../content/gifts';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
} from './Icons';

const GIFT_CAPTION_BY_ID: Record<string, string> = Object.fromEntries(
  GIFT_PAGES.flatMap((p) => (p.photos ?? []).map((ph) => [ph.id, p.quoteBn]))
);

interface LightboxProps {
  photos: AlbumPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBn(n: number): string {
  return String(n)
    .padStart(2, '0')
    .replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
}

export function Lightbox({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastTapRef = useRef<number>(0);
  const pushedHistoryRef = useRef(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null;
  const photo = activeIndex !== null ? photos[activeIndex] : null;
  const caption = photo
    ? PHOTO_CAPTION_BY_ID[photo.id] ?? GIFT_CAPTION_BY_ID[photo.id] ?? ''
    : '';

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  // Focus management for accessibility when modal opens
  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    }
  }, [isOpen]);

  // Mobile back button closes lightbox instead of leaving the album
  useEffect(() => {
    if (!isOpen) return;
    window.history.pushState({ lightbox: true }, '');
    pushedHistoryRef.current = true;

    const onPop = () => {
      pushedHistoryRef.current = false;
      onClose();
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      if (pushedHistoryRef.current) {
        pushedHistoryRef.current = false;
      }
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    if (pushedHistoryRef.current) {
      pushedHistoryRef.current = false;
      window.history.back();
    } else {
      onClose();
    }
  };

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, activeIndex, photos.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || activeIndex === null || zoomed) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dy) > 75 && Math.abs(dy) > Math.abs(dx)) {
      handleClose();
    } else if (dx < -55) {
      onChangeIndex((activeIndex + 1) % photos.length);
    } else if (dx > 55) {
      onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
    }
  };

  const handlePhotoTap = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 320) {
      setZoomed((z) => !z);
    }
    lastTapRef.current = now;
  };

  return (
    <AnimatePresence>
      {isOpen && photo && activeIndex !== null && (
        <motion.div
          key="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Full screen photograph viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#141312] px-4 py-4 text-[#F4F1EA]"
          style={{
            paddingTop: 'max(16px, env(safe-area-inset-top))',
            paddingBottom: 'max(16px, env(safe-area-inset-bottom))',
          }}
        >
          {/* Top bar: Bengali counter, Zoom button, Close button */}
          <div className="z-20 flex w-full max-w-[680px] items-center justify-between">
            <span lang="bn" className="text-[0.82rem] text-[#D9D4CA]/85" style={{ lineHeight: 1.3 }}>
              {toBn(activeIndex + 1)} / {toBn(photos.length)}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className="ui-lift inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F1EA]/20 bg-[#F4F1EA]/10 text-[#F4F1EA] hover:bg-[#F4F1EA]/20"
              >
                {zoomed ? <MinusIcon size={15} /> : <PlusIcon size={15} />}
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label="Close photograph"
                className="ui-lift inline-flex h-10 min-w-[52px] items-center justify-center gap-1.5 rounded-full border border-[#E07474]/55 bg-[#A63A3A]/30 px-4 text-[0.8rem] font-medium text-[#FFE8E8] shadow-[0_4px_14px_-4px_rgba(166,58,58,0.45)] hover:border-[#E07474]/85 hover:bg-[#A63A3A]/45 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E07474]"
              >
                <CloseIcon size={14} />
                <span lang="bn" style={{ lineHeight: 1.2 }}>
                  বন্ধ
                </span>
              </button>
            </div>
          </div>

          {/* Center Photo Stage with double-tap / double-click zoom */}
          <div className="relative flex flex-1 w-full max-w-[820px] items-center justify-center overflow-hidden py-3">
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: zoomed ? 1.95 : 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={handlePhotoTap}
              onDoubleClick={() => setZoomed((z) => !z)}
              className={`flex max-h-[68svh] max-w-[90vw] items-center justify-center ${
                zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <img
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                className="max-h-[68svh] max-w-[90vw] object-contain"
              />
            </motion.div>
          </div>

          {/* Bottom bar: Bengali caption + accessible Prev / Next arrows on BOTH mobile & desktop */}
          <div className="z-20 flex w-full max-w-[540px] flex-col items-center gap-3">
            {caption && (
              <p
                lang="bn"
                className="max-w-[360px] text-center text-[0.88rem] text-[#F4F1EA]/85"
                style={{ lineHeight: 1.65 }}
              >
                {caption}
              </p>
            )}
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
                aria-label="Previous photograph"
                className="ui-lift inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F1EA]/25 bg-[#F4F1EA]/10 text-[#F4F1EA] hover:bg-[#F4F1EA]/22"
              >
                <ChevronLeftIcon size={18} />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
                aria-label="Next photograph"
                className="ui-lift inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F1EA]/25 bg-[#F4F1EA]/10 text-[#F4F1EA] hover:bg-[#F4F1EA]/22"
              >
                <ChevronRightIcon size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
