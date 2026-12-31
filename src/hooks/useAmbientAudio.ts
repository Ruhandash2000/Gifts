import { useCallback, useEffect, useRef, useState } from 'react';

const AUDIO_SRC = '/audio/ambient.m4a';
const TARGET_VOLUME = 0.55;
const FADE_MS = 1800;

/**
 * Mobile & iOS-Safari-safe ambient audio controller.
 * - Starts strictly inside a user tap handler so iOS Safari unlocks playback.
 * - Uses `muted` + `pause()` directly for mute toggle (since iOS ignores programmatic `audio.volume`).
 */
export function useAmbientAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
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
      audio.setAttribute('playsinline', 'true');
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const fadeInDesktop = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    stopFade();
    // On desktop browsers where volume is writable, ramp gently from 0 -> TARGET_VOLUME.
    // On iOS Safari, volume is read-only (stays 1.0) so playback still works cleanly.
    try {
      audio.volume = 0.05;
    } catch {
      return;
    }
    const startTime = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / FADE_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      try {
        audio.volume = Math.max(0.05, Math.min(1, 0.05 + (TARGET_VOLUME - 0.05) * eased));
      } catch {
        return;
      }
      if (t < 1) {
        fadeFrameRef.current = requestAnimationFrame(step);
      } else {
        fadeFrameRef.current = null;
      }
    };
    fadeFrameRef.current = requestAnimationFrame(step);
  }, []);

  const start = useCallback(() => {
    setHasStarted(true);
    const audio = ensureAudio();
    audio.muted = false;
    setIsMuted(false);
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        setIsPlaying(true);
        fadeInDesktop();
      }).catch(() => {
        setIsPlaying(false);
      });
    }
  }, [ensureAudio, fadeInDesktop]);

  const toggleMute = useCallback(() => {
    const audio = ensureAudio();
    if (!hasStarted || audio.paused) {
      start();
      return;
    }
    if (isMuted) {
      audio.muted = false;
      setIsMuted(false);
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      stopFade();
      audio.muted = true;
      audio.pause();
      setIsMuted(true);
      setIsPlaying(false);
    }
  }, [ensureAudio, hasStarted, isMuted, start]);

  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio || !hasStarted) return;
      if (document.hidden) {
        stopFade();
        audio.pause();
      } else if (!isMuted) {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      stopFade();
      audioRef.current?.pause();
    };
  }, [hasStarted, isMuted]);

  return { isPlaying, isMuted, hasStarted, start, toggleMute };
}
