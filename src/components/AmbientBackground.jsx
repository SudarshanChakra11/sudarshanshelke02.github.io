import { useEffect, useRef } from 'react';

export function AmbientBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const pointer = { x: -9999, y: -9999 };
    const hues = {
      cyan: '34, 211, 238',
      blue: '59, 130, 246',
      violet: '139, 92, 246',
    };

    const nodes = [];
    const getNodeCount = (w) => (w < 640 ? 28 : w < 1024 ? 42 : 58);

    const initNodes = () => {
      nodes.length = 0;
      const count = getNodeCount(width);
      const palette = ['cyan', 'blue', 'violet'];
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          radius: 1 + Math.random() * 1.4,
          hue: palette[i % palette.length],
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const maxDist = width < 640 ? 110 : 145;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReducedMotion) {
          a.x += a.vx;
          a.y += a.vy;

          if (a.x < -10) a.x = width + 10;
          if (a.x > width + 10) a.x = -10;
          if (a.y < -10) a.y = height + 10;
          if (a.y > height + 10) a.y = -10;
        }

        // Draw subtle connections between nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${hues[a.hue]}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Subtle interactive pointer link
        const pdx = a.x - pointer.x;
        const pdy = a.y - pointer.y;
        const pDist = Math.hypot(pdx, pdy);
        if (pDist < 170) {
          const alpha = (1 - pDist / 170) * 0.28;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        // Node dot
        ctx.beginPath();
        ctx.fillStyle = `rgba(${hues[a.hue]}, 0.55)`;
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    draw();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Base deep gradient */}
      <div className="absolute inset-0 bg-[#05070B]" />

      {/* Subtle architectural digital grid */}
      <div
        className="bg-neural-grid absolute inset-0 opacity-75"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)',
        }}
      />

      {/* Ambient lighting orbs */}
      <div
        className="absolute -top-44 left-[12%] h-[520px] w-[520px] rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[18%] -right-32 h-[480px] w-[480px] rounded-full opacity-20 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[10%] left-[30%] h-[420px] w-[420px] rounded-full opacity-[0.12] blur-[130px]"
        style={{ background: 'radial-gradient(circle, #22D3EE 0%, transparent 70%)' }}
      />

      {/* Lightweight neural canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-70" />

      {/* Subtle top vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#05070B]/80" />
    </div>
  );
}
