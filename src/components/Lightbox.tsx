import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { AlbumPhoto } from '../content/album';

interface LightboxProps {
  photos: AlbumPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}

export function Lightbox({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pushedHistoryRef = useRef(false);

  const isOpen = activeIndex !== null;
  const photo = activeIndex !== null ? photos[activeIndex] : null;

  // Reset zoom when changing photo
  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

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

  // Keyboard navigation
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

  // Lock body scroll while lightbox is open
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

  return (
    <AnimatePresence>
      {isOpen && photo && activeIndex !== null && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#141312] px-4 py-16 text-[#F4F1EA]"
        >
          {/* Top bar: counter & visible 48px close button */}
          <div className="fixed left-0 right-0 top-0 z-10 flex items-center justify-between px-4 py-3">
            <span className="font-ui text-[0.72rem] tracking-[0.2em] text-[#D9D4CA]/70">
              {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close photograph"
              className="font-ui inline-flex h-12 min-w-[48px] items-center justify-center px-3 text-[0.72rem] uppercase tracking-[0.2em] text-[#F4F1EA]/90 transition-opacity hover:opacity-100"
            >
              Close
            </button>
          </div>

          {/* Photo */}
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: zoomed ? 1.55 : 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setZoomed((z) => !z)}
            className="flex max-h-[80svh] max-w-[92vw] cursor-zoom-in items-center justify-center"
          >
            <img
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              className="max-h-[80svh] max-w-[92vw] object-contain"
            />
          </motion.div>

          {/* Subtle desktop side controls */}
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
            aria-label="Previous photograph"
            className="fixed left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center text-xl text-[#F4F1EA]/60 transition-colors hover:text-[#F4F1EA] sm:flex"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
            aria-label="Next photograph"
            className="fixed right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center text-xl text-[#F4F1EA]/60 transition-colors hover:text-[#F4F1EA] sm:flex"
          >
            ›
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
