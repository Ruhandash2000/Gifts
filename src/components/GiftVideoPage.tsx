import { useEffect, useRef, useState } from 'react';
import type { GiftVideo } from '../content/gifts';
import { PauseIcon, PlayIcon, VolumeOffIcon, VolumeOnIcon } from './Icons';

interface GiftVideoPageProps {
  chapter: string;
  displayPageNumber: string;
  video: GiftVideo;
  quoteBn: string;
  onVideoAudioStart: () => void;
  onVideoAudioStop: () => void;
}

export function GiftVideoPage({
  chapter,
  displayPageNumber,
  video,
  quoteBn,
  onVideoAudioStart,
  onVideoAudioStop,
}: GiftVideoPageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(!video.hasAudio);
  const [progress, setProgress] = useState(0);
  const [currentSec, setCurrentSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);

  const fmtBnTime = (sec: number) => {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = String(s % 60).padStart(2, '0');
    const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return `${m}:${r}`.replace(/\d/g, (d) => digits[Number(d)]);
  };

  // Resume ambient music cleanly if she turns the page while a video with sound is playing
  useEffect(() => {
    return () => {
      onVideoAudioStop();
    };
  }, [onVideoAudioStop]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      if (video.hasAudio && !isMuted) {
        v.muted = false;
        onVideoAudioStart();
      } else {
        v.muted = true;
      }
      v.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Fallback muted play if browser requires mute
          v.muted = true;
          setIsMuted(true);
          onVideoAudioStop();
          v.play()
            .then(() => setIsPlaying(true))
            .catch(() => {});
        });
    } else {
      v.pause();
      setIsPlaying(false);
      onVideoAudioStop();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v || !video.hasAudio) return;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    v.muted = nextMuted;
    if (isPlaying) {
      if (nextMuted) onVideoAudioStop();
      else onVideoAudioStart();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const pct = Number(e.target.value);
    v.currentTime = (pct / 100) * v.duration;
    setProgress(pct);
  };

  return (
    <div className="flex h-full w-full flex-col justify-between p-4 sm:p-6">
      {/* Top header */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--hairline)] pb-2.5">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/75"
          />
          <span lang="bn" className="text-[0.82rem] text-[var(--charcoal)]/85" style={{ lineHeight: 1.35 }}>
            {chapter}
          </span>
        </div>
        <span
          lang="bn"
          className="inline-flex min-w-[28px] items-center justify-center rounded-full border border-[var(--hairline)] bg-[#F4F1EA]/90 px-2 py-0.5 text-[0.72rem] text-[var(--graphite)]"
          style={{ lineHeight: 1.2 }}
        >
          {displayPageNumber}
        </span>
      </div>

      {/* Center matted video print */}
      <div className="flex flex-1 items-center justify-center py-4">
        <div
          onClick={(e) => {
            e.stopPropagation();
            togglePlay();
          }}
          className="relative flex w-full max-w-[292px] flex-col rounded-[6px] border border-[var(--hairline-strong)] bg-[#FFFFFF] p-2.5 pb-3 shadow-[var(--shadow-soft)] ring-1 ring-inset ring-[var(--hairline)]"
        >
          <div className="relative mx-auto w-fit max-w-full overflow-hidden rounded-[3px] border border-[#1A1917]/12 bg-[#ECE8DF]">
            <video
              ref={videoRef}
              src={video.src}
              poster={video.poster}
              playsInline
              muted={isMuted}
              preload="metadata"
              onLoadedMetadata={() => {
                const v = videoRef.current;
                if (v && Number.isFinite(v.duration)) setDurationSec(v.duration);
              }}
              onTimeUpdate={() => {
                const v = videoRef.current;
                if (v && v.duration) {
                  setCurrentSec(v.currentTime);
                  setDurationSec(v.duration);
                  setProgress((v.currentTime / v.duration) * 100);
                }
              }}
              onEnded={() => {
                setIsPlaying(false);
                setProgress(0);
                setCurrentSec(0);
                onVideoAudioStop();
              }}
              className="block max-h-[46svh] w-auto max-w-full cursor-pointer object-contain"
            />

            {/* Center play overlay when paused */}
            {!isPlaying && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#1A1917]/22">
                <span className="glass-pill inline-flex h-12 w-12 items-center justify-center rounded-full text-[var(--charcoal)]">
                  <PlayIcon size={18} className="translate-x-0.5" />
                </span>
              </div>
            )}

            {/* Top-right sound control on the video */}
            <div className="absolute right-2 top-2 z-20 flex items-center gap-1.5">
              {video.hasAudio ? (
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'ভিডিওর শব্দ চালু করো' : 'ভিডিওর শব্দ বন্ধ করো'}
                  className={`ui-lift inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-[0.7rem] font-medium ${
                    isMuted
                      ? 'btn-close-red'
                      : 'glass-pill text-[var(--charcoal)]'
                  }`}
                >
                  {isMuted ? (
                    <VolumeOffIcon size={13} className="text-[var(--danger)]" />
                  ) : (
                    <VolumeOnIcon size={13} className="text-[var(--accent)]" />
                  )}
                  <span lang="bn" style={{ lineHeight: 1.2 }}>
                    {isMuted ? 'নিঃশব্দ' : 'শব্দ'}
                  </span>
                </button>
              ) : (
                <span
                  lang="bn"
                  className="rounded-full bg-[#1A1917]/55 px-2.5 py-1 text-[0.68rem] text-[#FBF9F4]"
                  style={{ lineHeight: 1.2 }}
                >
                  নিঃশব্দ ক্লিপ
                </span>
              )}
            </div>
          </div>

          {/* Compact video controls bar right inside the mat */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-2 flex items-center gap-2 px-1"
          >
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'থামাও' : 'চালাও'}
              className="ui-lift inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--hairline)] bg-[#F4F1EA] text-[var(--charcoal)]"
            >
              {isPlaying ? <PauseIcon size={12} /> : <PlayIcon size={12} className="translate-x-[1px]" />}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={progress}
              onChange={handleSeek}
              aria-label="ভিডিওর সময়"
              className="h-1 w-full cursor-pointer accent-[var(--accent)]"
            />
            <span
              lang="bn"
              className="shrink-0 rounded-full border border-[var(--hairline)] bg-[#F4F1EA] px-2 py-0.5 text-[0.66rem] tabular-nums text-[var(--graphite)]"
              style={{ lineHeight: 1.2 }}
            >
              {fmtBnTime(currentSec)} / {fmtBnTime(durationSec)}
            </span>
          </div>
        </div>
      </div>

      {/* Matched Bengali caption — padded horizontally clear of bottom-right page curl */}
      <div className="border-t border-[var(--hairline)] px-6 pt-3 text-center sm:px-8">
        <p
          lang="bn"
          className="mx-auto max-w-[340px] text-[0.94rem] text-[var(--charcoal)] sm:text-[1rem]"
          style={{ lineHeight: 1.78, textWrap: 'balance' }}
        >
          {quoteBn}
        </p>
      </div>
    </div>
  );
}
