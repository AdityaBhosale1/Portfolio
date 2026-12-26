import { useRef } from 'react';
import { useCompactViewport } from '../utils/useCompactViewport';

/**
 * Reusable 3D perspective hover card with subtle metallic spotlight tracking.
 */
export function TiltCard({ className = '', children, ...props }) {
  const isCompact = useCompactViewport();
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    if (isCompact || e.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rx = (0.5 - py) * 7.5;
    const ry = (px - 0.5) * 9.5;

    el.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--glow-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--glow-y', `${(py * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    if (isCompact) return;
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--glow-x', '50%');
    el.style.setProperty('--glow-y', '50%');
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`.trim()}
      onPointerMove={isCompact ? undefined : handlePointerMove}
      onPointerLeave={isCompact ? undefined : handlePointerLeave}
      {...props}
    >
      {children}
    </div>
  );
}
