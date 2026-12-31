import { useCallback, useEffect, useRef, useState } from 'react';

const AUDIO_SRC = '/audio/ambient.m4a';
const TARGET_VOLUME = 0.52;
const FADE_MS = 2000;

/**
 * Starts ambient instrumental audio strictly inside a user tap handler
 * so mobile browsers permit playback. Gracefully no-ops if no audio file
 * is present yet at `/audio/ambient.m4a`.
 */
export function useAmbientAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const availableRef = useRef(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const stopFade = () => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  };

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(AUDIO_SRC);
      audio.loop = true;
      audio.preload = 'none';
      audio.volume = 0;
      audio.addEventListener('error', () => {
        availableRef.current = false;
        setIsPlaying(false);
      });
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const fadeTo = useCallback((target: number, durationMs = FADE_MS) => {
    const audio = audioRef.current;
    if (!audio) return;
    stopFade();
    const startVol = audio.volume;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));
      if (t < 1) {
        fadeFrameRef.current = requestAnimationFrame(step);
      } else {
        fadeFrameRef.current = null;
        if (target === 0 && audio.muted === false) {
          audio.pause();
        }
      }
    };
    fadeFrameRef.current = requestAnimationFrame(step);
  }, []);

  const start = useCallback(() => {
    setHasStarted(true);
    if (!availableRef.current) return;
    const audio = ensureAudio();
    audio.muted = false;
    setIsMuted(false);
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
          fadeTo(TARGET_VOLUME, FADE_MS);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [ensureAudio, fadeTo]);

  const toggleMute = useCallback(() => {
    if (!availableRef.current) return;
    const audio = ensureAudio();
    if (!hasStarted || audio.paused) {
      start();
      return;
    }
    if (isMuted) {
      audio.muted = false;
      setIsMuted(false);
      setIsPlaying(true);
      fadeTo(TARGET_VOLUME, 600);
    } else {
      setIsMuted(true);
      fadeTo(0, 450);
    }
  }, [ensureAudio, fadeTo, hasStarted, isMuted, start]);

  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio || !hasStarted) return;
      if (document.hidden) {
        stopFade();
        audio.pause();
      } else if (!isMuted && availableRef.current) {
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            fadeTo(TARGET_VOLUME, 800);
          })
          .catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      stopFade();
      audioRef.current?.pause();
    };
  }, [fadeTo, hasStarted, isMuted]);

  return { isPlaying, isMuted, hasStarted, start, toggleMute };
}
