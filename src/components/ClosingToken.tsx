import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CLOSING_TOKEN } from '../content/album';
import { PressedBloom } from './flora/Botanicals';
import { RotateCcwIcon } from './Icons';

interface ClosingTokenProps {
  onReplay: () => void;
}

export function ClosingToken({ onReplay }: ClosingTokenProps) {
  const [opened, setOpened] = useState(false);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
      {/* Subtle stationery inner hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[6px] border border-[var(--hairline)]"
      />

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            key="token-sealed"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpened(true);
            }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -4 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="ui-lift group relative flex min-h-[208px] w-full max-w-[280px] flex-col items-center justify-center gap-4 rounded-[6px] border border-[var(--hairline)] bg-[#F4F1EA]/90 p-8 shadow-[var(--shadow-soft)] hover:border-[var(--accent)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-[4px] border border-[var(--hairline)]"
            />
            <PressedBloom
              size={44}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <span
              lang="bn"
              className="font-display text-[1.25rem] text-[var(--charcoal)]"
              style={{ lineHeight: 1.4 }}
            >
              {CLOSING_TOKEN.sealedLabel}
            </span>
            <span
              lang="bn"
              className="rounded-full border border-[var(--hairline)] bg-[#FBF9F4] px-4 py-1 text-[0.75rem] text-[var(--graphite)]"
              style={{ lineHeight: 1.3 }}
            >
              {CLOSING_TOKEN.sealedHint}
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="token-open"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-[320px] flex-col items-center rounded-[6px] border border-[var(--hairline)] bg-[#F4F1EA]/95 p-6 shadow-[var(--shadow-soft)] sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-[4px] border border-[var(--hairline)]"
            />
            <PressedBloom size={34} className="mb-4 opacity-95" />

            <div className="space-y-4">
              {CLOSING_TOKEN.lines.map((line, i) => (
                <motion.p
                  key={i}
                  lang="bn"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 + i * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={
                    i === CLOSING_TOKEN.lines.length - 1
                      ? 'font-display pt-2 text-[1.06rem] text-[var(--charcoal)]'
                      : 'text-[0.94rem] text-[var(--charcoal)]'
                  }
                  style={{ lineHeight: 1.8, textWrap: 'balance' }}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-6 flex flex-col items-center gap-2"
            >
              <span aria-hidden="true" className="h-px w-8 bg-[var(--hairline-strong)]" />
              <span
                lang="bn"
                className="font-display text-[1.06rem] text-[var(--graphite)]"
                style={{ lineHeight: 1.4 }}
              >
                {CLOSING_TOKEN.signature}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onReplay();
        }}
        className="ui-lift relative z-10 mt-6 inline-flex h-10 items-center gap-2 rounded-full border border-[var(--hairline)] bg-[#FBF9F4] px-6 text-[0.8rem] text-[var(--graphite)] shadow-[var(--shadow-soft)] hover:border-[var(--accent)] hover:text-[var(--charcoal)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
      >
        <RotateCcwIcon size={14} />
        <span lang="bn" style={{ lineHeight: 1.2 }}>
          আবার শুরু থেকে
        </span>
      </button>
    </div>
  );
}
