import { useEffect, useRef } from 'react';

export function BlueprintCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let mx = 0.5;
    let my = 0.35;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX / Math.max(width, 1);
      my = e.clientY / Math.max(height, 1);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });

    let t = 0;
    const nodes = Array.from({ length: 14 }, (_, i) => ({
      x: ((i * 193) % 100) / 100,
      y: ((i * 317) % 100) / 100,
      w: 56 + (i % 4) * 28,
      h: 36 + (i % 3) * 22,
      phase: i * 0.65,
    }));

    const draw = () => {
      t += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Subtle isometric CAD wireframe perspective rays from right focal point
      const ox = width * (0.76 + (mx - 0.5) * 0.05);
      const oy = height * (0.36 + (my - 0.5) * 0.05);

      ctx.strokeStyle = 'rgba(0, 229, 255, 0.07)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + t * 0.08;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + Math.cos(angle) * 900, oy + Math.sin(angle) * 900);
        ctx.stroke();
      }

      // Floating YOLO-style bounding reticle boxes
      nodes.forEach((n, idx) => {
        const px = n.x * width + Math.sin(t + n.phase) * 14 + (mx - 0.5) * 24;
        const py = n.y * height + Math.cos(t * 0.8 + n.phase) * 12 + (my - 0.5) * 18;
        const isAmber = idx % 3 === 0;
        ctx.strokeStyle = isAmber
          ? 'rgba(255, 176, 32, 0.14)'
          : 'rgba(0, 229, 255, 0.13)';
        ctx.lineWidth = 1;
        ctx.strokeRect(px, py, n.w, n.h);

        // Corner ticks
        ctx.fillStyle = isAmber
          ? 'rgba(255, 176, 32, 0.35)'
          : 'rgba(0, 229, 255, 0.35)';
        ctx.fillRect(px - 1.5, py - 1.5, 4, 4);
      });

      rafId = requestAnimationFrame(draw);
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      rafId = requestAnimationFrame(draw);
    } else {
      draw();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
    />
  );
}
