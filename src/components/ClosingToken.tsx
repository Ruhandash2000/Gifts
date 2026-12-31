import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CLOSING_TOKEN } from '../content/album';
import { PressedBloom } from './flora/Botanicals';

interface ClosingTokenProps {
  onReplay: () => void;
}

/**
 * Quiet keepsake token tucked at the very end of the album.
 * Tap the pressed-flower seal to gently unfold and read the note inside.
 */
export function ClosingToken({ onReplay }: ClosingTokenProps) {
  const [opened, setOpened] = useState(false);

  return (
    <section className="mx-auto flex max-w-[520px] flex-col items-center px-6 pb-28 pt-20 text-center">
      <div className="mb-10 h-px w-12 bg-[#D9D4CA]" aria-hidden="true" />

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            key="token-sealed"
            type="button"
            onClick={() => setOpened(true)}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -6 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group flex min-h-[180px] w-full max-w-[300px] flex-col items-center justify-center gap-4 border border-[#D9D4CA] bg-[#FBF9F4] px-8 py-10 shadow-[0_12px_32px_-16px_rgba(20,19,18,0.14)] transition-transform duration-500 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#A8877F]"
          >
            <PressedBloom size={44} className="transition-transform duration-700 group-hover:scale-105" />
            <span className="font-display text-[1.25rem] font-normal tracking-[0.02em] text-[#1E1D1B]">
              {CLOSING_TOKEN.sealedLabel}
            </span>
            <span className="font-ui text-[0.7rem] uppercase tracking-[0.22em] text-[#5C5852]">
              {CLOSING_TOKEN.sealedHint}
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="token-open"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-[380px] flex-col items-center border border-[#D9D4CA] bg-[#FBF9F4] px-8 py-12 shadow-[0_16px_40px_-18px_rgba(20,19,18,0.16)]"
          >
            <PressedBloom size={38} className="mb-6 opacity-90" />
            <div className="space-y-4">
              {CLOSING_TOKEN.lines.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.15 + i * 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-serif-body text-[1.06rem] leading-[1.75] text-[#1E1D1B]"
                >
                  {line}
                </motion.p>
              ))}
            </div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="font-display mt-8 text-[1.1rem] italic text-[#5C5852]"
            >
              {CLOSING_TOKEN.signature}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={onReplay}
        className="font-ui mt-16 inline-flex min-h-[48px] items-center justify-center px-4 text-[0.7rem] uppercase tracking-[0.22em] text-[#5C5852] transition-colors hover:text-[#1E1D1B]"
      >
        Replay film
      </button>
    </section>
  );
}
