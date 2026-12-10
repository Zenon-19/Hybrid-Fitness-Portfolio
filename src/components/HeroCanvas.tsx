import { useEffect, useRef } from 'react';

interface HeroCanvasProps {
  mode: 'combat' | 'strength' | 'altitude';
}

export default function HeroCanvas({ mode }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.45 });
  const dimsRef = useRef({ width: 1280, height: 720 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animId = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      dimsRef.current = { width, height };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: MouseEvent) => {
      const { width, height } = dimsRef.current;
      if (width > 0 && height > 0) {
        const rect = canvas.getBoundingClientRect();
        pointerRef.current = {
          x: Math.max(0, Math.min(1, (e.clientX - rect.left) / width)),
          y: Math.max(0, Math.min(1, (e.clientY - rect.top) / height)),
        };
      }
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    const renderFrame = () => {
      const { width: w, height: h } = dimsRef.current;
      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric volt & sage bloom on crisp light canvas
      const focalX = w * (0.68 + (pointerRef.current.x - 0.5) * 0.08);
      const focalY = h * (0.4 + (pointerRef.current.y - 0.5) * 0.08);
      const grad = ctx.createRadialGradient(focalX, focalY, 24, focalX, focalY, w * 0.6);

      if (mode === 'combat') {
        grad.addColorStop(0, 'rgba(200, 243, 29, 0.24)');
        grad.addColorStop(0.5, 'rgba(45, 74, 34, 0.06)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      } else if (mode === 'strength') {
        grad.addColorStop(0, 'rgba(200, 243, 29, 0.28)');
        grad.addColorStop(0.5, 'rgba(17, 19, 18, 0.055)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      } else {
        grad.addColorStop(0, 'rgba(130, 152, 136, 0.2)');
        grad.addColorStop(0.52, 'rgba(200, 243, 29, 0.14)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Kinetic athletic trajectory curves
      const lines = 12;
      let peakX = w * 0.68;
      let peakY = h * 0.35;

      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1);
        ctx.beginPath();
        ctx.strokeStyle =
          i === 4
            ? 'rgba(45, 74, 34, 0.45)'
            : `rgba(17, 19, 18, ${0.04 + ratio * 0.065})`;
        ctx.lineWidth = i === 4 ? 1.65 : 0.85;

        for (let x = 0; x <= w; x += 24) {
          const nx = x / w;
          let yOffset = 0;
          if (mode === 'combat') {
            yOffset =
              Math.sin(nx * 3.4 - time * 0.65 + i * 0.35) * (28 + i * 4) -
              Math.pow(nx - 0.56, 2) * 145;
          } else if (mode === 'strength') {
            yOffset =
              Math.cos(nx * 4.2 + time * 0.5 + i * 0.28) * (18 + i * 3) +
              (nx - 0.5) * 62;
          } else {
            const ridge =
              Math.exp(-Math.pow((nx - 0.68) * 5.2, 2)) * -128 +
              Math.exp(-Math.pow((nx - 0.45) * 6.5, 2)) * -72;
            yOffset = ridge + Math.sin(nx * 7 + time * 0.28 + i * 0.4) * 11;
          }
          const y = h * (0.28 + ratio * 0.52) + yOffset + (pointerRef.current.y - 0.5) * 22;
          if (i === 4 && Math.abs(nx - 0.68) < 0.025) {
            peakX = x;
            peakY = y;
          }
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Precision node indicator along primary trajectory arc
      ctx.beginPath();
      ctx.arc(peakX, peakY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#C8F31D';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#111312';
      ctx.stroke();

      if (!prefersReducedMotion) {
        time += 0.015;
        animId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
