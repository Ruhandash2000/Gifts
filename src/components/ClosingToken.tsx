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

  const petals = [
    { x: -72, delay: 0.05, rot: -28, dur: 2.3 },
    { x: -34, delay: 0.16, rot: 22, dur: 2.5 },
    { x: -4, delay: 0.08, rot: -16, dur: 2.2 },
    { x: 28, delay: 0.22, rot: 34, dur: 2.6 },
    { x: 64, delay: 0.12, rot: -24, dur: 2.4 },
    { x: 86, delay: 0.28, rot: 18, dur: 2.5 },
  ];

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-y-auto p-5 text-center sm:p-6">
      {/* Gentle rose petal drift when she unseals the closing note */}
      {opened && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          {petals.map((p, idx) => (
            <motion.svg
              key={idx}
              viewBox="0 0 16 20"
              width="14"
              height="18"
              initial={{ opacity: 0, x: p.x, y: -12, rotate: 0, scale: 0.7 }}
              animate={{
                opacity: [0, 0.75, 0.65, 0],
                x: [p.x, p.x + (idx % 2 === 0 ? 18 : -18)],
                y: [-12, 260],
                rotate: [0, p.rot * 2.5],
                scale: [0.7, 1, 0.9],
              }}
              transition={{ duration: p.dur, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-16"
            >
              <path
                d="M8 1 C13 4, 15 11, 8 19 C1 11, 3 4, 8 1 Z"
                fill="#C8948D"
                opacity="0.72"
              />
            </motion.svg>
          ))}
        </div>
      )}
      {/* Subtle stationery inner hairline frame with L-shaped archival corner marks */}
      <div
        aria-hidden="true"
        className="corner-ticks pointer-events-none absolute inset-4 rounded-[4px] border border-[var(--hairline-strong)]"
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
            className="ui-lift group relative flex min-h-[208px] w-full max-w-[280px] flex-col items-center justify-center gap-4 rounded-[6px] border border-[var(--hairline-strong)] bg-[#F4F1EA]/90 p-8 shadow-[var(--shadow-soft)] hover:border-[var(--accent)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
          >
            <div
              aria-hidden="true"
              className="corner-ticks pointer-events-none absolute inset-2.5 rounded-[4px] border border-[var(--hairline)]"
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
            className="relative flex w-full max-w-[320px] flex-col items-center rounded-[6px] border border-[var(--hairline-strong)] bg-[#F4F1EA]/95 p-6 shadow-[var(--shadow-soft)] sm:p-8"
          >
            <div
              aria-hidden="true"
              className="corner-ticks pointer-events-none absolute inset-2.5 rounded-[4px] border border-[var(--hairline)]"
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
        className="ui-lift glass-pill relative z-10 mt-6 inline-flex h-10 items-center gap-2 rounded-full px-6 text-[0.8rem] text-[var(--graphite)] hover:border-[var(--accent)] hover:text-[var(--charcoal)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
      >
        <RotateCcwIcon size={14} />
        <span lang="bn" style={{ lineHeight: 1.2 }}>
          আবার শুরু থেকে
        </span>
      </button>
    </div>
  );
}
