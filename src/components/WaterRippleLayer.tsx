import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

/**
 * Subtle water-drop ripple effect wherever the user taps or clicks.
 * Non-blocking (pointer-events-none) and disabled under prefers-reduced-motion.
 */
export function WaterRippleLayer() {
  const prefersReduced = useReducedMotion();
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    if (prefersReduced) return;
    let seq = 0;
    const onDown = (e: PointerEvent) => {
      const id = ++seq;
      const x = e.clientX;
      const y = e.clientY;
      setRipples((prev) => [...prev.slice(-4), { id, x, y }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 720);
    };
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onDown);
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ opacity: 0.42, scale: 0.25 }}
            animate={{ opacity: 0, scale: 2.35 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: r.x - 24,
              top: r.y - 24,
              width: 48,
              height: 48,
              border: '1.5px solid rgba(143, 101, 93, 0.45)',
              background:
                'radial-gradient(circle, rgba(255,255,255,0.45) 0%, rgba(143,101,93,0.12) 60%, transparent 100%)',
            }}
            className="absolute rounded-full"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
