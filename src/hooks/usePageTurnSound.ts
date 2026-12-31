import { useCallback, useRef } from 'react';

/**
 * Synthesizes a soft, tactile cotton-paper page-turn sound via Web Audio API.
 * Each turn varies pitch subtly by +/-2% (0.98..1.02) so turning pages feels
 * natural and organic rather than repetitive.
 */
export function usePageTurnSound(isMuted: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  const bufferRef = useRef<AudioBuffer | null>(null);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;

    if (!bufferRef.current) {
      // 210ms soft pink-tinted paper noise buffer
      const durationSec = 0.21;
      const length = Math.floor(ctx.sampleRate * durationSec);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        const pink = (b0 + b1 + b2 + white * 0.08) * 0.65;

        // Smooth paper swish envelope: soft lift, crisp mid-sweep, gentle settle
        const t = i / length;
        const env =
          t < 0.22
            ? Math.sin((t / 0.22) * (Math.PI / 2))
            : Math.pow(1 - (t - 0.22) / 0.78, 1.85);
        data[i] = pink * env;
      }
      bufferRef.current = buffer;
    }

    return ctx;
  }, []);

  /** Call inside the first tap handler to unlock Web Audio on iOS Safari */
  const unlock = useCallback(() => {
    const ctx = ensureContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }, [ensureContext]);

  const playPageTurn = useCallback(() => {
    if (isMuted) return;
    const ctx = ensureContext();
    const buffer = bufferRef.current;
    if (!ctx || !buffer) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    // Subtle +/- 2% pitch shift (0.98 to 1.02)
    const pitchFactor = 0.98 + Math.random() * 0.04;

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.setValueAtTime(pitchFactor, now);

    // Bandpass filter shaped like warm cotton paper rustling
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1450 * pitchFactor, now);
    filter.frequency.exponentialRampToValueAtTime(2400 * pitchFactor, now + 0.09);
    filter.frequency.exponentialRampToValueAtTime(950 * pitchFactor, now + 0.2);
    filter.Q.setValueAtTime(1.1, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    source.start(now);
    source.stop(now + 0.22);
  }, [ensureContext, isMuted]);

  return { unlock, playPageTurn };
}
