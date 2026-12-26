import { useEffect, useRef } from 'react';

/**
 * Ultra-subtle white floating particle overlay.
 * Preserves the exact monochrome look of the uploaded stage background
 * by rendering only sparse, delicate white dust motes with gentle drift.
 */
import { useTheme } from '../context/ThemeContext';

export function ParticleField() {
  const { isLight } = useTheme();
  const isLightRef = useRef(isLight);

  useEffect(() => {
    isLightRef.current = isLight;
  }, [isLight]);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getParticleCount = (w) => {
      if (w >= 1440) return 58;
      if (w >= 1024) return 46;
      if (w >= 640) return 34;
      return 24;
    };

    const createParticle = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -(Math.random() * 0.18 + 0.04),
      radius: Math.random() * 0.95 + 0.35,
      baseAlpha: Math.random() * 0.34 + 0.12,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: Math.random() * 0.014 + 0.005,
    });

    let particles = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const maxDpr = width <= 768 ? 1.5 : 2;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getParticleCount(width);
      if (particles.length < targetCount) {
        while (particles.length < targetCount) {
          particles.push(createParticle());
        }
      } else if (particles.length > targetCount) {
        particles = particles.slice(0, targetCount);
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let lastDrawTime = 0;

    const drawFrame = (now = 0) => {
      animationFrameId = 0;
      if (!prefersReducedMotion && document.visibilityState === 'hidden') return;

      // Throttle to ~30fps on mobile viewports for smooth battery-friendly scrolling
      const minStep = width <= 768 ? 32 : 0;
      if (now && lastDrawTime && now - lastDrawTime < minStep) {
        if (!prefersReducedMotion) {
          animationFrameId = window.requestAnimationFrame(drawFrame);
        }
        return;
      }
      lastDrawTime = now || performance.now();

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.phase += p.phaseSpeed;
          p.x += p.vx + Math.sin(p.phase) * 0.06;
          p.y += p.vy;

          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
        }

        const twinkle = 0.7 + 0.3 * Math.sin(p.phase);
        const alpha = p.baseAlpha * twinkle;

        ctx.fillStyle = isLightRef.current
          ? `rgba(100, 116, 139, ${(alpha * 0.45).toFixed(3)})`
          : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleVisibilityChange = () => {
      if (prefersReducedMotion) return;
      if (document.visibilityState === 'hidden') {
        if (animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
      } else if (!animationFrameId) {
        lastDrawTime = 0;
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    drawFrame(0);

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="cinematic-layer layer-particle-canvas"
      aria-hidden="true"
    />
  );
}
