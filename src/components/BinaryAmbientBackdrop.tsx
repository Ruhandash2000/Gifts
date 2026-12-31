import { useEffect, useRef } from 'react';

interface BinaryAmbientBackdropProps {
  /** Primary warm paper tint derived from active photo */
  bgPrimary: string;
  /** Secondary ambient wash tint derived from active photo */
  bgSecondary: string;
  /** Accent colour for the living micro 0/1 digits */
  accent: string;
  /** Optional lower intensity (e.g. behind intro start screen) */
  intensity?: number;
}

function hexToRgb(hex: string): [number, number, number] {
  const c = hex.replace('#', '');
  const n = parseInt(c, 16);
  if (Number.isNaN(n)) return [168, 135, 127];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/**
 * Living, organic, non-repeating coloured 0/1 binary canvas backdrop.
 * - Replaces rigid repeating SVG tiles with a calm, breathing field of micro 0s & 1s
 *   tinted directly in the active photograph's extracted colour palette.
 * - Smoothly cross-fades colours across page turns at ~16fps (battery-friendly on iPhones).
 * - Automatically leaves a soft breathing halo behind the center book & chrome so
 *   digits never clash with buttons or text.
 */
export function BinaryAmbientBackdrop({
  bgPrimary,
  bgSecondary,
  accent,
  intensity = 1,
}: BinaryAmbientBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetRef = useRef({
    bg1: hexToRgb(bgPrimary),
    bg2: hexToRgb(bgSecondary),
    acc: hexToRgb(accent),
    intensity,
  });

  targetRef.current = {
    bg1: hexToRgb(bgPrimary),
    bg2: hexToRgb(bgSecondary),
    acc: hexToRgb(accent),
    intensity,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    const cellW = 18;
    const cellH = 22;

    let bits = new Uint8Array(0);
    let phases = new Float32Array(0);
    let densities = new Float32Array(0);

    const initGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / cellW) + 1;
      rows = Math.ceil(height / cellH) + 1;
      const total = cols * rows;
      bits = new Uint8Array(total);
      phases = new Float32Array(total);
      densities = new Float32Array(total);

      for (let i = 0; i < total; i++) {
        bits[i] = Math.random() > 0.5 ? 1 : 0;
        phases[i] = Math.random() * Math.PI * 2;
        // Organic non-uniform sparsity (feels poetic, never a rigid wallpaper grid)
        densities[i] = Math.random();
      }
    };

    initGrid();
    window.addEventListener('resize', initGrid);

    const curBg1: [number, number, number] = [...targetRef.current.bg1];
    const curBg2: [number, number, number] = [...targetRef.current.bg2];
    const curAcc: [number, number, number] = [...targetRef.current.acc];

    let rafId = 0;
    let lastDraw = 0;
    let elapsed = 0;

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      if (document.hidden) return;
      // Smooth ~18fps ambient cadence: silky colour cross-fade, minimal iPhone battery draw
      if (now - lastDraw < 55) return;
      const dt = Math.min(0.1, (now - lastDraw) / 1000 || 0.055);
      lastDraw = now;
      elapsed += dt;

      const tgt = targetRef.current;
      const mixSpeed = Math.min(1, dt * 3.2);
      for (let c = 0; c < 3; c++) {
        curBg1[c] = lerp(curBg1[c], tgt.bg1[c], mixSpeed);
        curBg2[c] = lerp(curBg2[c], tgt.bg2[c], mixSpeed);
        curAcc[c] = lerp(curAcc[c], tgt.acc[c], mixSpeed);
      }

      // Base warm paper gradient tinted with the photo's palette
      const grad = ctx.createRadialGradient(
        width * 0.25,
        height * 0.2,
        20,
        width * 0.5,
        height * 0.55,
        Math.max(width, height) * 0.9
      );
      grad.addColorStop(
        0,
        `rgb(${Math.round(curBg2[0])}, ${Math.round(curBg2[1])}, ${Math.round(curBg2[2])})`
      );
      grad.addColorStop(
        1,
        `rgb(${Math.round(curBg1[0])}, ${Math.round(curBg1[1])}, ${Math.round(curBg1[2])})`
      );
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw organic coloured micro 0s & 1s
      ctx.font = '500 9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const accR = Math.round(curAcc[0] * 0.72);
      const accG = Math.round(curAcc[1] * 0.72);
      const accB = Math.round(curAcc[2] * 0.72);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxDist = Math.hypot(cx, cy) || 1;

      for (let r = 0; r < rows; r++) {
        const y = r * cellH + cellH * 0.5;
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          if (densities[idx] < 0.26) continue; // organic breathing gaps

          // Occasional calm bit flip
          if (!prefersReduced && Math.random() < 0.0025) {
            bits[idx] ^= 1;
          }

          const x = c * cellW + cellW * 0.5;
          // Gently stronger around outer margins & wings, softer right behind center chrome
          const distNorm = Math.hypot(x - cx, (y - cy) * 0.85) / maxDist;
          const wave = prefersReduced ? 0.5 : 0.5 + 0.5 * Math.sin(elapsed * 0.85 + phases[idx]);
          const edgeBoost = 0.28 + Math.min(1, distNorm * 1.15) * 0.72;
          const alpha = (0.08 + wave * 0.14) * edgeBoost * tgt.intensity;

          ctx.fillStyle = `rgba(${accR}, ${accG}, ${accB}, ${alpha.toFixed(3)})`;
          ctx.fillText(bits[idx] === 0 ? '0' : '1', x, y);
        }
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', initGrid);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
