import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CLOSING_TOKEN } from '../content/album';
import { PressedBloom } from './flora/Botanicals';

interface ClosingTokenProps {
  onReplay: () => void;
}

/**
 * Quiet keepsake token tucked onto the final page of the physical album book.
 * Tap the pressed-flower seal to gently unfold and read the note inside.
 */
export function ClosingToken({ onReplay }: ClosingTokenProps) {
  const [opened, setOpened] = useState(false);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-5 py-6 text-center">
      <div className="mb-6 h-px w-10 bg-[#D9D4CA]" aria-hidden="true" />

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            key="token-sealed"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpened(true);
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -4 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="group flex min-h-[168px] w-full max-w-[260px] flex-col items-center justify-center gap-3 border border-[#D9D4CA] bg-[#F4F1EA]/70 px-6 py-8 shadow-[0_10px_28px_-14px_rgba(20,19,18,0.14)] transition-transform duration-500 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#A8877F]"
          >
            <PressedBloom size={40} className="transition-transform duration-700 group-hover:scale-105" />
            <span className="font-display text-[1.2rem] font-normal tracking-[0.02em] text-[#1E1D1B]">
              {CLOSING_TOKEN.sealedLabel}
            </span>
            <span className="font-ui text-[0.66rem] uppercase tracking-[0.22em] text-[#5C5852]">
              {CLOSING_TOKEN.sealedHint}
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="token-open"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-[310px] flex-col items-center border border-[#D9D4CA] bg-[#F4F1EA]/85 px-6 py-8 shadow-[0_12px_32px_-16px_rgba(20,19,18,0.14)]"
          >
            <PressedBloom size={32} className="mb-4 opacity-90" />
            <div className="space-y-3">
              {CLOSING_TOKEN.lines.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.12 + i * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-serif-body text-[0.96rem] leading-[1.68] text-[#1E1D1B]"
                >
                  {line}
                </motion.p>
              ))}
            </div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="font-display mt-5 text-[1.05rem] italic text-[#5C5852]"
            >
              {CLOSING_TOKEN.signature}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onReplay();
        }}
        className="font-ui mt-8 inline-flex min-h-[48px] items-center justify-center px-4 text-[0.68rem] uppercase tracking-[0.22em] text-[#5C5852] transition-colors hover:text-[#1E1D1B]"
      >
        Replay film
      </button>
    </div>
  );
}
