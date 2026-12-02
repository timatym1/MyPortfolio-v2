import { useEffect, useRef } from 'react';

export type FieldMode = 'ripple' | 'pulse' | 'calm';

interface WaveFieldCanvasProps {
  mode: FieldMode;
  theme: 'dark' | 'light';
  onEnergyChange?: (bars: number[]) => void;
}

export function WaveFieldCanvas({
  mode,
  theme,
  onEnergyChange,
}: WaveFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean; vx: number; vy: number }>({
    x: -9999,
    y: -9999,
    active: false,
    vx: 0,
    vy: 0,
  });
  const modeRef = useRef<FieldMode>(mode);
  const themeRef = useRef<'dark' | 'light'>(theme);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let isVisible = true;
    let lastEnergyEmit = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pointerRef.current.vx = nx - pointerRef.current.x;
      pointerRef.current.vy = ny - pointerRef.current.y;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
      pointerRef.current.active =
        nx >= 0 && ny >= 0 && nx <= rect.width && ny <= rect.height;
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const start = performance.now();

    const drawFrame = (now: number) => {
      if (isVisible) {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        const isDark = themeRef.current === 'dark';
        const currentMode = modeRef.current;

        // Background base
        ctx.fillStyle = isDark ? '#070907' : '#f2f1ec';
        ctx.fillRect(0, 0, w, h);

        const cellSize = w < 640 ? 48 : 68;
        const cols = Math.ceil(w / cellSize) + 1;
        const rows = Math.ceil(h / cellSize) + 1;
        const t = prefersReducedMotion ? 0 : (now - start) * 0.001;

        const px = pointerRef.current.x;
        const py = pointerRef.current.y;
        const hasPointer = pointerRef.current.active;

        const energyBuckets = [0.2, 0.35, 0.55, 0.4, 0.7, 0.45, 0.28, 0.2];

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = c * cellSize;
            const y = r * cellSize;
            const cx = x + cellSize * 0.5;
            const cy = y + cellSize * 0.5;

            // Organic sweeping arch signal inspired by architectural block fields
            const normX = cx / Math.max(1, w);
            const normY = cy / Math.max(1, h);

            let wave = 0;
            if (currentMode === 'ripple') {
              const arch = Math.sin(normX * 2.8 + t * 0.55) * 0.28 + 0.35;
              const distFromArch = Math.abs(normY - arch);
              const archSignal = Math.max(0, 1 - distFromArch * 2.5);
              const secondary =
                Math.sin(c * 0.45 - t * 1.1) * Math.cos(r * 0.45 + t * 0.7) * 0.5 + 0.5;
              wave = archSignal * 0.72 + secondary * 0.22;
            } else if (currentMode === 'pulse') {
              const dxCenter = normX - 0.55;
              const dyCenter = normY - 0.42;
              const radial = Math.sqrt(dxCenter * dxCenter + dyCenter * dyCenter);
              wave = Math.max(0, Math.sin(radial * 12 - t * 2.1) * 0.5 + 0.35) * (1 - radial * 0.65);
            } else {
              // Calm mode
              const slow = Math.sin(normX * 2.2 + normY * 1.4 + t * 0.35) * 0.5 + 0.5;
              wave = slow * 0.42;
            }

            let pointerBoost = 0;
            if (hasPointer) {
              const dx = cx - px;
              const dy = cy - py;
              const dist = Math.sqrt(dx * dx + dy * dy);
              const radius = 240;
              if (dist < radius) {
                const factor = 1 - dist / radius;
                pointerBoost = factor * factor * 0.85;
              }
            }

            const intensity = Math.min(1, Math.max(0, wave + pointerBoost));

            if (c < 8 && r === Math.floor(rows * 0.4)) {
              energyBuckets[c] = Math.min(1, Math.max(0.15, intensity));
            }

            if (intensity > 0.08) {
              if (isDark) {
                // Deep moss -> lush olive -> electric acid-lime tint on dark obsidian
                const rCol = Math.round(10 + intensity * 78);
                const gCol = Math.round(14 + intensity * 138);
                const bCol = Math.round(10 + intensity * 28);
                ctx.fillStyle = `rgb(${rCol}, ${gCol}, ${bCol})`;
              } else {
                // Soft sage paper -> crisp olive moss on warm off-white paper
                const rCol = Math.round(238 - intensity * 85);
                const gCol = Math.round(238 - intensity * 42);
                const bCol = Math.round(230 - intensity * 115);
                ctx.fillStyle = `rgb(${rCol}, ${gCol}, ${bCol})`;
              }

              const inset = 1;
              ctx.fillRect(x + inset, y + inset, cellSize - inset * 2, cellSize - inset * 2);

              // Subtle top-left tactile block highlight for depth
              if (intensity > 0.25) {
                ctx.fillStyle = isDark
                  ? `rgba(163, 230, 53, ${intensity * 0.14})`
                  : `rgba(63, 98, 18, ${intensity * 0.12})`;
                ctx.fillRect(x + inset, y + inset, cellSize - inset * 2, 1.5);
              }
            } else {
              ctx.strokeStyle = isDark
                ? 'rgba(255, 255, 255, 0.025)'
                : 'rgba(17, 19, 17, 0.04)';
              ctx.lineWidth = 1;
              ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1);
            }
          }
        }

        // Subtle atmospheric vignette in dark mode so hero typography stays razor-sharp
        if (isDark) {
          const grad = ctx.createLinearGradient(0, h * 0.35, 0, h);
          grad.addColorStop(0, 'rgba(7, 9, 7, 0.05)');
          grad.addColorStop(1, 'rgba(7, 9, 7, 0.86)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);
        } else {
          const grad = ctx.createLinearGradient(0, h * 0.4, 0, h);
          grad.addColorStop(0, 'rgba(242, 241, 236, 0.08)');
          grad.addColorStop(1, 'rgba(242, 241, 236, 0.85)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);
        }

        if (onEnergyChange && now - lastEnergyEmit > 110) {
          lastEnergyEmit = now;
          onEnergyChange(energyBuckets);
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [onEnergyChange]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none select-none"
    />
  );
}
