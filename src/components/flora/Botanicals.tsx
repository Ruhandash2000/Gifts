import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Tiny 1px botanical leaf mark replacing heavy ornamental dividers.
 */
export function ChapterLeaf({ className = '' }: { className?: string }) {
  return (
    <svg
      width="22"
      height="14"
      viewBox="0 0 22 14"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 12C6 10.5 11 5.5 20 2"
        stroke="#8A8F7E"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M11.5 6.5C11.2 3.8 13.2 2.2 15.8 2.2C15.2 4.8 13.6 6.2 11.5 6.5Z"
        stroke="#8A8F7E"
        strokeWidth="0.9"
        fill="rgba(138, 143, 126, 0.14)"
      />
    </svg>
  );
}

/**
 * Single restrained faded-rose pressed bloom used sparingly on the Flowers
 * interlude page and the Closing Keepsake Token seal.
 */
export function PressedBloom({
  size = 56,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size * 1.35}
      viewBox="0 0 56 76"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Stem */}
      <path
        d="M28 28C27.5 41 28.5 55 26 72"
        stroke="#8A8F7E"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      {/* Left tiny leaf */}
      <path
        d="M27.5 48C22 45 19.5 42.5 18 40C21.5 40 25 42 27.5 46"
        stroke="#8A8F7E"
        strokeWidth="0.95"
        fill="rgba(138, 143, 126, 0.14)"
        strokeLinejoin="round"
      />
      {/* Right tiny leaf */}
      <path
        d="M28 54C33.5 51.5 36.5 49 38 46.5C34 46.5 30.5 48.5 28 52"
        stroke="#8A8F7E"
        strokeWidth="0.95"
        fill="rgba(138, 143, 126, 0.14)"
        strokeLinejoin="round"
      />
      {/* Five muted faded-rose petals */}
      <g fill="rgba(168, 135, 127, 0.34)" stroke="#A8877F" strokeWidth="0.85">
        <ellipse cx="28" cy="14" rx="5.6" ry="7.6" />
        <ellipse cx="36.2" cy="20" rx="5.4" ry="7.2" transform="rotate(66 36.2 20)" />
        <ellipse cx="33.2" cy="28.4" rx="5.2" ry="7" transform="rotate(140 33.2 28.4)" />
        <ellipse cx="22.8" cy="28.4" rx="5.2" ry="7" transform="rotate(-140 22.8 28.4)" />
        <ellipse cx="19.8" cy="20" rx="5.4" ry="7.2" transform="rotate(-66 19.8 20)" />
      </g>
      <circle cx="28" cy="22.4" r="2.6" fill="#A8877F" opacity="0.68" />
    </svg>
  );
}

/**
 * Bookmark progress stem along the right margin that quietly lengthens
 * as she scrolls through the album.
 */
export function GrowingMarginStem() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-3 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center sm:flex md:right-6"
    >
      <div className="relative h-28 w-px bg-[#D9D4CA]/60">
        <motion.div
          style={{ scaleY, transformOrigin: 'top center' }}
          className="h-full w-full bg-[#8A8F7E]"
        />
      </div>
      <div className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A8877F]/65" />
    </div>
  );
}
