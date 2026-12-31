import { useCallback, useEffect, useRef, useState } from 'react';

export interface AmbientTrack {
  index: number;
  label: string;
  src: string;
}

export const AMBIENT_TRACKS: AmbientTrack[] = [
  { index: 0, label: 'সুর ১', src: '/audio/track-01.m4a' },
  { index: 1, label: 'সুর ২', src: '/audio/track-02.m4a' },
];

const DEFAULT_VOLUME = 0.2;

/**
 * Dual-track ambient audio controller with 20% default volume and volume slider.
 * - Starts from 0:00 synchronously inside the very first user tap handler.
 * - Automatically alternates between Track 1 and Track 2 when a track ends so
 *   one of the two songs is always playing.
 */
export function useAmbientAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trackIndexRef = useRef(0);
  const volumeRef = useRef(DEFAULT_VOLUME);
  const mutedRef = useRef(false);
  const startedRef = useRef(false);
  const duckedForVideoRef = useRef(false);

  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(AMBIENT_TRACKS[0].src);
      audio.preload = 'auto';
      audio.loop = false;
      audio.setAttribute('playsinline', 'true');
      try {
        audio.volume = volumeRef.current;
      } catch {
        // iOS Safari volume is read-only
      }
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  // Pre-warm audio element on mount so the very first tap starts immediately
  useEffect(() => {
    const audio = ensureAudio();

    const handleEnded = () => {
      const next = (trackIndexRef.current + 1) % AMBIENT_TRACKS.length;
      trackIndexRef.current = next;
      setTrackIndex(next);
      audio.src = AMBIENT_TRACKS[next].src;
      audio.currentTime = 0;
      try {
        audio.volume = volumeRef.current;
      } catch {
        // ignore
      }
      if (!mutedRef.current) {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('ended', handleEnded);
    };
  }, [ensureAudio]);

  /** Start from the very beginning (0:00) at 20% volume on first tap */
  const start = useCallback(() => {
    const audio = ensureAudio();
    startedRef.current = true;
    setHasStarted(true);
    mutedRef.current = false;
    setIsMuted(false);
    audio.muted = false;
    try {
      audio.volume = volumeRef.current;
    } catch {
      // ignore
    }
    try {
      audio.currentTime = 0;
    } catch {
      // ignore if metadata not yet loaded
    }
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [ensureAudio]);

  const setVolume = useCallback(
    (nextVol: number) => {
      const clamped = Math.max(0, Math.min(1, Number(nextVol.toFixed(2))));
      volumeRef.current = clamped;
      setVolumeState(clamped);

      const audio = ensureAudio();
      try {
        audio.volume = clamped;
      } catch {
        // ignore on iOS
      }

      if (clamped === 0) {
        mutedRef.current = true;
        setIsMuted(true);
        audio.muted = true;
      } else if (mutedRef.current) {
        mutedRef.current = false;
        setIsMuted(false);
        audio.muted = false;
        if (startedRef.current && audio.paused) {
          audio
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => {});
        }
      }
    },
    [ensureAudio],
  );

  const toggleMute = useCallback(() => {
    const audio = ensureAudio();
    if (!startedRef.current) {
      start();
      return;
    }
    if (mutedRef.current || audio.paused) {
      mutedRef.current = false;
      setIsMuted(false);
      audio.muted = false;
      if (volumeRef.current === 0) {
        volumeRef.current = DEFAULT_VOLUME;
        setVolumeState(DEFAULT_VOLUME);
      }
      try {
        audio.volume = volumeRef.current;
      } catch {
        // ignore
      }
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      mutedRef.current = true;
      setIsMuted(true);
      audio.muted = true;
      audio.pause();
      setIsPlaying(false);
    }
  }, [ensureAudio, start]);

  const selectTrack = useCallback(
    (nextIndex: number) => {
      const safe = ((nextIndex % AMBIENT_TRACKS.length) + AMBIENT_TRACKS.length) % AMBIENT_TRACKS.length;
      const audio = ensureAudio();
      trackIndexRef.current = safe;
      setTrackIndex(safe);
      startedRef.current = true;
      setHasStarted(true);
      mutedRef.current = false;
      setIsMuted(false);

      audio.src = AMBIENT_TRACKS[safe].src;
      audio.muted = false;
      audio.currentTime = 0;
      try {
        audio.volume = volumeRef.current > 0 ? volumeRef.current : DEFAULT_VOLUME;
      } catch {
        // ignore
      }
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    },
    [ensureAudio],
  );

  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio || !startedRef.current) return;
      if (document.hidden) {
        audio.pause();
      } else if (!mutedRef.current) {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      audioRef.current?.pause();
    };
  }, []);

  const pauseForVideo = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !startedRef.current || mutedRef.current || audio.paused) return;
    duckedForVideoRef.current = true;
    audio.pause();
    setIsPlaying(false);
  }, []);

  const resumeAfterVideo = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !duckedForVideoRef.current) return;
    duckedForVideoRef.current = false;
    if (!mutedRef.current && startedRef.current) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  }, []);

  return {
    isPlaying,
    isMuted,
    hasStarted,
    volume,
    trackIndex,
    tracks: AMBIENT_TRACKS,
    start,
    toggleMute,
    setVolume,
    selectTrack,
    pauseForVideo,
    resumeAfterVideo,
  };
}
