import { useEffect, useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

interface SpatialCanvasProps {
  theme: 'dark' | 'light';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  tint: 'cyan' | 'violet' | 'neutral';
}

export default function SpatialCanvas({ theme }: SpatialCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  // Soft wide full-viewport cursor spotlight
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const smoothX = useSpring(rawX, { stiffness: 100, damping: 28 });
  const smoothY = useSpring(rawY, { stiffness: 100, damping: 28 });

  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothX}px ${smoothY}px, ${
    theme === 'dark'
      ? 'rgba(34, 211, 238, 0.085), rgba(167, 139, 250, 0.05) 42%, transparent 72%'
      : 'rgba(8, 145, 178, 0.075), rgba(109, 40, 217, 0.04) 42%, transparent 72%'
  })`;

  useEffect(() => {
    const handlePointerMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.active = true;
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [rawX, rawY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Keep node density light and crisp across viewports
      const count = Math.min(Math.max(Math.floor((width * height) / 28000), 26), 62);
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24,
        radius: 1.1 + Math.random() * 1.3,
        tint: idx % 5 === 0 ? 'cyan' : idx % 7 === 0 ? 'violet' : 'neutral',
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === 'dark';
      const maxLinkDist = 148;
      const mouseRadius = 185;
      const ptr = pointerRef.current;

      // Update positions
      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Subtle gravitational nudge toward/away from cursor
          if (ptr.active) {
            const dx = ptr.x - p.x;
            const dy = ptr.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < mouseRadius && dist > 1) {
              const force = (1 - dist / mouseRadius) * 0.16;
              p.x -= (dx / dist) * force;
              p.y -= (dy / dist) * force;
            }
          }
        }
      }

      // Draw soft connecting lines between nearby nodes
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const alpha = (1 - dist / maxLinkDist) * (isDark ? 0.11 : 0.085);
            ctx.strokeStyle = isDark
              ? `rgba(148, 163, 184, ${alpha})`
              : `rgba(51, 65, 85, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Gentle cyan connector to cursor
        if (ptr.active) {
          const dx = ptr.x - a.x;
          const dy = ptr.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouseRadius) {
            const alpha = (1 - dist / mouseRadius) * (isDark ? 0.24 : 0.16);
            ctx.strokeStyle = isDark
              ? `rgba(34, 211, 238, ${alpha})`
              : `rgba(8, 145, 178, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(ptr.x, ptr.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const p of particles) {
        if (p.tint === 'cyan') {
          ctx.fillStyle = isDark ? 'rgba(34, 211, 238, 0.48)' : 'rgba(8, 145, 178, 0.42)';
        } else if (p.tint === 'violet') {
          ctx.fillStyle = isDark ? 'rgba(167, 139, 250, 0.45)' : 'rgba(109, 40, 217, 0.36)';
        } else {
          ctx.fillStyle = isDark ? 'rgba(228, 228, 231, 0.24)' : 'rgba(71, 85, 105, 0.22)';
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [theme]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />
      <motion.div className="absolute inset-0" style={{ background: spotlight }} />
    </div>
  );
}
