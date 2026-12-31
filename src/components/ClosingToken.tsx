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
    <div className="flex h-full w-full flex-col items-center justify-center px-5 py-6 text-center">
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
            className="group flex min-h-[176px] w-full max-w-[265px] flex-col items-center justify-center gap-3 border border-[#D9D4CA] bg-[#F4F1EA]/75 px-6 py-8 shadow-[0_10px_28px_-14px_rgba(20,19,18,0.14)] transition-transform duration-500 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#A8877F]"
          >
            <PressedBloom size={42} className="transition-transform duration-700 group-hover:scale-105" />
            <span lang="bn" className="text-[1.08rem] text-[#1E1D1B]">
              {CLOSING_TOKEN.sealedLabel}
            </span>
            <span lang="bn" className="text-[0.76rem] text-[#5C5852]">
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
                  lang="bn"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.12 + i * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-[0.94rem] text-[#1E1D1B]"
                  style={{ lineHeight: 1.82 }}
                >
                  {line}
                </motion.p>
              ))}
            </div>
            <motion.span
              lang="bn"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mt-5 text-[0.96rem] text-[#5C5852]"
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
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-[#D9D4CA] bg-[#F4F1EA] px-5 text-[0.8rem] text-[#5C5852] transition-colors hover:border-[#A8877F] hover:text-[#1E1D1B]"
      >
        <span aria-hidden="true">↺</span>
        <span lang="bn" style={{ lineHeight: 1.2 }}>
          আবার দেখো
        </span>
      </button>
    </div>
  );
}
