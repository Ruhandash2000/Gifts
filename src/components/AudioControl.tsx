import { useEffect, useRef, useState } from 'react';
import { AMBIENT_TRACKS } from '../hooks/useAmbientAudio';
import {
  MinusIcon,
  MusicNoteIcon,
  PlusIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from './Icons';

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
        className={`ui-lift font-ui inline-flex h-10 min-w-[48px] items-center justify-center gap-2 rounded-full px-4 text-[0.75rem] font-medium focus:outline-none focus-visible:ring-1 ${
          isMuted
            ? 'btn-close-red focus-visible:ring-[var(--danger)]'
            : 'glass-pill text-[var(--charcoal)] hover:border-[var(--accent)] focus-visible:ring-[var(--accent)]'
        }`}
      >
        {isMuted ? (
          <VolumeOffIcon size={15} className="text-[var(--danger)]" />
        ) : (
          <VolumeOnIcon size={15} className="text-[var(--accent)]" />
        )}
        <span lang="bn" style={{ lineHeight: 1.2 }}>
          {isMuted ? 'বন্ধ' : toBnPct(volume)}
        </span>
      </button>

      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute right-0 top-12 z-50 w-60 rounded-[12px] border border-[var(--hairline-strong)] bg-[#FBF9F4] p-4 shadow-[var(--shadow-elevated)] ring-1 ring-inset ring-white/80"
        >
          {/* Header + Mute toggle */}
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
            <span lang="bn" className="text-[0.8rem] text-[var(--graphite)]" style={{ lineHeight: 1.4 }}>
              ভলিউম ({isMuted ? '০%' : toBnPct(volume)})
            </span>
            <button
              type="button"
              onClick={onToggleMute}
              lang="bn"
              className={`ui-lift rounded-full px-3 py-1 text-[0.75rem] font-medium ${
                isMuted
                  ? 'border border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'btn-close-red'
              }`}
              style={{ lineHeight: 1.3 }}
            >
              {isMuted ? 'চালু করো' : 'বন্ধ করো'}
            </button>
          </div>

          {/* Volume - / slider / + */}
          <div className="mb-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onVolumeChange(Math.max(0, volume - 0.05))}
              aria-label="ভলিউম কমাও"
              className="ui-lift inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--hairline)] bg-[#F4F1EA] text-[var(--charcoal)] hover:border-[var(--accent)]"
            >
              <MinusIcon size={13} />
            </button>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={isMuted ? 0 : Math.round(volume * 100)}
              onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
              aria-label="ভলিউম স্লাইডার"
              className="h-1.5 w-full cursor-pointer accent-[var(--accent)]"
            />
            <button
              type="button"
              onClick={() => onVolumeChange(Math.min(1, volume + 0.05))}
              aria-label="ভলিউম বাড়াও"
              className="ui-lift inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--hairline)] bg-[#F4F1EA] text-[var(--charcoal)] hover:border-[var(--accent)]"
            >
              <PlusIcon size={13} />
            </button>
          </div>

          {/* Two tracks switcher */}
          <div className="grid grid-cols-2 gap-2 border-t border-[var(--hairline)] pt-4">
            {AMBIENT_TRACKS.map((t) => {
              const active = trackIndex === t.index;
              return (
                <button
                  key={t.index}
                  type="button"
                  onClick={() => onSelectTrack(t.index)}
                  lang="bn"
                  className={`ui-lift inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.75rem] ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--charcoal)]'
                      : 'border-[var(--hairline)] bg-[#FBF9F4] text-[var(--graphite)] hover:border-[var(--accent)]'
                  }`}
                  style={{ lineHeight: 1.3 }}
                >
                  {active && <MusicNoteIcon size={12} className="text-[var(--accent)]" />}
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
