import { useEffect, useRef, useState } from 'react';
import { AMBIENT_TRACKS } from '../hooks/useAmbientAudio';

export interface AudioControlProps {
  isMuted: boolean;
  volume: number;
  trackIndex: number;
  onToggleMute: () => void;
  onVolumeChange: (v: number) => void;
  onSelectTrack: (idx: number) => void;
  className?: string;
}

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBnPct(v: number): string {
  return `${Math.round(v * 100)}`.replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]) + '%';
}

export function AudioControl({
  isMuted,
  volume,
  trackIndex,
  onToggleMute,
  onVolumeChange,
  onSelectTrack,
  className = '',
}: AudioControlProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDocDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onDocDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDocDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-label="শব্দ ও ভলিউম কন্ট্রোল"
        className="font-ui inline-flex h-10 min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-[#D9D4CA]/85 bg-[#FBF9F4] px-3.5 text-[0.68rem] tracking-[0.08em] text-[#1E1D1B] shadow-sm transition-colors hover:border-[#A8877F]"
      >
        <span>{isMuted ? '♪ off' : `♪ ${toBnPct(volume)}`}</span>
      </button>

      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute right-0 top-12 z-50 w-56 rounded-xl border border-[#D9D4CA] bg-[#FBF9F4] p-3.5 shadow-[0_16px_40px_-14px_rgba(20,19,18,0.28)]"
        >
          {/* Header + Mute toggle */}
          <div className="mb-2.5 flex items-center justify-between">
            <span lang="bn" className="text-[0.76rem] text-[#5C5852]">
              ভলিউম ({isMuted ? '০%' : toBnPct(volume)})
            </span>
            <button
              type="button"
              onClick={onToggleMute}
              lang="bn"
              className="rounded-full border border-[#D9D4CA] bg-[#F4F1EA] px-2.5 py-0.5 text-[0.68rem] text-[#1E1D1B] transition-colors hover:border-[#A8877F]"
            >
              {isMuted ? 'চালু করো' : 'বন্ধ করো'}
            </button>
          </div>

          {/* Volume - / slider / + */}
          <div className="mb-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onVolumeChange(Math.max(0, volume - 0.05))}
              aria-label="ভলিউম কমাও"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D9D4CA] bg-[#F4F1EA] text-sm text-[#1E1D1B] hover:border-[#A8877F]"
            >
              −
            </button>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={isMuted ? 0 : Math.round(volume * 100)}
              onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
              aria-label="ভলিউম স্লাইডার"
              className="h-1.5 w-full cursor-pointer accent-[#A8877F]"
            />
            <button
              type="button"
              onClick={() => onVolumeChange(Math.min(1, volume + 0.05))}
              aria-label="ভলিউম বাড়াও"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D9D4CA] bg-[#F4F1EA] text-sm text-[#1E1D1B] hover:border-[#A8877F]"
            >
              +
            </button>
          </div>

          {/* Two tracks switcher */}
          <div className="grid grid-cols-2 gap-1.5 border-t border-[#D9D4CA]/65 pt-2.5">
            {AMBIENT_TRACKS.map((t) => {
              const active = trackIndex === t.index;
              return (
                <button
                  key={t.index}
                  type="button"
                  onClick={() => onSelectTrack(t.index)}
                  lang="bn"
                  className={`rounded-full border px-2.5 py-1 text-[0.72rem] transition-colors ${
                    active
                      ? 'border-[#A8877F] bg-[#EFE7E2] text-[#1E1D1B]'
                      : 'border-[#D9D4CA]/80 bg-[#FBF9F4] text-[#5C5852] hover:border-[#A8877F]'
                  }`}
                >
                  {active ? `♪ ${t.label}` : t.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
