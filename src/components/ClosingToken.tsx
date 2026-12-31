import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CLOSING_TOKEN } from '../content/album';
import { PressedBloom } from './flora/Botanicals';

interface ClosingTokenProps {
  onReplay: () => void;
}

export function ClosingToken({ onReplay }: ClosingTokenProps) {
  const [opened, setOpened] = useState(false);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-6 py-7 text-center">
      {/* Subtle stationery inner frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[2px] border border-[#D9D4CA]/55"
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
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -4 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex min-h-[196px] w-full max-w-[276px] flex-col items-center justify-center gap-3.5 rounded-[2px] border border-[#D9D4CA] bg-[#F4F1EA]/85 px-6 py-9 shadow-[0_12px_30px_-14px_rgba(20,19,18,0.16)] transition-transform duration-500 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#A8877F]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 border border-[#D9D4CA]/45"
            />
            <PressedBloom
              size={44}
              className="transition-transform duration-700 group-hover:scale-105"
            />
            <span
              lang="bn"
              className="font-display text-[1.18rem] text-[#1E1D1B]"
              style={{ lineHeight: 1.4 }}
            >
              {CLOSING_TOKEN.sealedLabel}
            </span>
            <span
              lang="bn"
              className="rounded-full border border-[#D9D4CA]/80 bg-[#FBF9F4] px-3.5 py-1 text-[0.74rem] text-[#5C5852]"
              style={{ lineHeight: 1.3 }}
            >
              {CLOSING_TOKEN.sealedHint}
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="token-open"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-[318px] flex-col items-center rounded-[2px] border border-[#D9D4CA] bg-[#F4F1EA]/90 px-6 py-8 shadow-[0_14px_34px_-16px_rgba(20,19,18,0.16)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 border border-[#D9D4CA]/45"
            />
            <PressedBloom size={34} className="mb-4 opacity-95" />

            <div className="space-y-3.5">
              {CLOSING_TOKEN.lines.map((line, i) => (
                <motion.p
                  key={i}
                  lang="bn"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 + i * 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={
                    i === CLOSING_TOKEN.lines.length - 1
                      ? 'font-display pt-1 text-[1.05rem] text-[#1E1D1B]'
                      : 'text-[0.94rem] text-[#2A2825]'
                  }
                  style={{ lineHeight: 1.85, textWrap: 'balance' }}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-6 flex flex-col items-center gap-2"
            >
              <span aria-hidden="true" className="h-px w-8 bg-[#C8BFB3]" />
              <span
                lang="bn"
                className="font-display text-[1.06rem] text-[#4E4A44]"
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
        className="relative z-10 mt-7 inline-flex h-10 items-center gap-2 rounded-full border border-[#D9D4CA] bg-[#FBF9F4] px-5 text-[0.78rem] text-[#5C5852] shadow-sm transition-colors hover:border-[#A8877F] hover:text-[#1E1D1B]"
      >
        <span aria-hidden="true">↺</span>
        <span lang="bn" style={{ lineHeight: 1.2 }}>
          আবার শুরু থেকে
        </span>
      </button>
    </div>
  );
}
