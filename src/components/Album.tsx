import { useState } from 'react';
import { motion } from 'motion/react';
import { ALBUM_BLOCKS, ALBUM_PHOTOS, type AlbumPhoto } from '../content/album';
import { ChapterLeaf, GrowingMarginStem, PressedBloom } from './flora/Botanicals';
import { ClosingToken } from './ClosingToken';
import { Lightbox } from './Lightbox';

interface AlbumProps {
  onReplay: () => void;
  onToggleAudio: () => void;
  isMuted: boolean;
  revealed: boolean;
}

function PrintFrame({
  photo,
  onOpen,
}: {
  photo: AlbumPhoto;
  onOpen: (index: number) => void;
}) {
  const index = ALBUM_PHOTOS.findIndex((p) => p.id === photo.id);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="print-mat group m-0 cursor-pointer"
      onClick={() => onOpen(index)}
    >
      <div className="overflow-hidden bg-[#ECE8DF]">
        <motion.img
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          initial={{ scale: 1.04 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="block h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.015]"
        />
      </div>
    </motion.figure>
  );
}

export function Album({ onReplay, onToggleAudio, isMuted, revealed }: AlbumProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="relative min-h-screen bg-[#F4F1EA] text-[#1E1D1B]">
      {/* Subtle static film grain across the warm paper */}
      <div className="film-grain fixed inset-0 z-0 opacity-[0.035]" />

      {/* Quiet scroll-linked bookmark stem */}
      <GrowingMarginStem />

      {/* Minimal sticky audio toggle */}
      {revealed && (
        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          className="font-ui fixed right-4 top-4 z-30 inline-flex h-12 min-w-[48px] items-center justify-center rounded-full bg-[#F4F1EA]/70 px-3 text-[0.72rem] uppercase tracking-[0.16em] text-[#5C5852] backdrop-blur-sm transition-colors hover:text-[#1E1D1B]"
        >
          {isMuted ? '♪ off' : '♪ on'}
        </button>
      )}

      <main className="relative z-10 mx-auto max-w-[580px] px-6 pt-24 sm:pt-32">
        {/* Quiet title header after seamless handover */}
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 10 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 flex flex-col items-center text-center sm:mb-28"
        >
          <span className="font-ui text-[0.68rem] uppercase tracking-[0.26em] text-[#5C5852]">
            An album, kept
          </span>
          <h1 className="font-display mt-3 text-[2.1rem] font-light tracking-[0.03em] text-[#1E1D1B] sm:text-[2.5rem]">
            Pressed Flowers
          </h1>
          <ChapterLeaf className="mt-6 opacity-80" />
        </motion.header>

        {/* Alternating print chapters */}
        <div className="space-y-24 sm:space-y-32">
          {ALBUM_BLOCKS.map((block, idx) => {
            if (block.type === 'flowers') {
              return (
                <motion.section
                  key={`flowers-${idx}`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center py-12 text-center"
                >
                  <PressedBloom size={62} />
                  <p
                    lang={block.lang}
                    className="font-display mt-6 text-[1.2rem] italic text-[#5C5852]"
                  >
                    {block.label}
                  </p>
                </motion.section>
              );
            }

            if (block.type === 'single') {
              return (
                <section key={`single-${idx}`} className="flex flex-col gap-4">
                  {block.chapter && (
                    <span className="font-ui text-[0.68rem] uppercase tracking-[0.26em] text-[#5C5852]">
                      {block.chapter}
                    </span>
                  )}
                  <PrintFrame photo={block.photo} onOpen={setLightboxIndex} />
                </section>
              );
            }

            return (
              <section key={`pair-${idx}`} className="flex flex-col gap-4">
                {block.chapter && (
                  <span className="font-ui text-[0.68rem] uppercase tracking-[0.26em] text-[#5C5852]">
                    {block.chapter}
                  </span>
                )}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5">
                  <PrintFrame photo={block.photos[0]} onOpen={setLightboxIndex} />
                  <PrintFrame photo={block.photos[1]} onOpen={setLightboxIndex} />
                </div>
              </section>
            );
          })}
        </div>

        {/* Closing Keepsake Token with the written message */}
        <ClosingToken onReplay={onReplay} />
      </main>

      <Lightbox
        photos={ALBUM_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
