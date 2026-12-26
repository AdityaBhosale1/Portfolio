import { useRef } from 'react';
import { motion } from 'framer-motion';
import { TiltCard } from './TiltCard';
import { useCompactViewport } from '../utils/useCompactViewport';

const REVEAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Translucent Apple macOS Liquid Glass card with mouse-follow 3D tilt,
 * specular light refraction, and optional Framer Motion scroll reveal.
 */
export function GlassCard({
  className = '',
  children,
  tilt = true,
  reveal = 'none', // 'none' | 'left' | 'right' | 'center'
  delay = 0,
  viewportAmount = 0.14,
  ...props
}) {
  const isCompact = useCompactViewport();
  const classes = `glass-panel glass-interactive ${className}`.trim();

  const inner = tilt ? (
    <TiltCard className={classes} {...props}>
      {children}
    </TiltCard>
  ) : (
    <div className={classes} {...props}>
      {children}
    </div>
  );

  if (reveal === 'none') {
    return inner;
  }

  const initialOffset =
    reveal === 'left'
      ? isCompact
        ? { opacity: 0, x: -32 }
        : { opacity: 0, x: -52, filter: 'blur(8px)' }
      : reveal === 'right'
        ? isCompact
          ? { opacity: 0, x: 32 }
          : { opacity: 0, x: 52, filter: 'blur(8px)' }
        : isCompact
          ? { opacity: 0, y: 20, scale: 0.97 }
          : { opacity: 0, y: 26, scale: 0.96, filter: 'blur(8px)' };

  const visibleTarget = isCompact
    ? {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        transition: {
          duration: 0.65,
          delay,
          ease: REVEAL_EASE,
        },
      }
    : {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        transition: {
          duration: 0.85,
          delay,
          ease: REVEAL_EASE,
        },
      };

  return (
    <motion.div
      initial={initialOffset}
      whileInView={visibleTarget}
      viewport={{ once: true, amount: viewportAmount }}
    >
      {inner}
    </motion.div>
  );
}

/**
 * Reusable layered macOS Tahoe Liquid Glass container window/panel.
 */
export function GlassPanel({
  as: Tag = 'div',
  className = '',
  interactive = false,
  children,
  ...props
}) {
  const classes = `apple-glass ${interactive ? 'glass-interactive' : ''} ${className}`.trim();
  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  );
}

/**
 * Subtle magnetic button / anchor wrapper using Framer Motion springs
 * while preserving underlying button/link styles and accessibility.
 */
export function MagneticButton({
  as = 'button',
  className = '',
  strength = 0.22,
  children,
  ...props
}) {
  const isCompact = useCompactViewport();
  const ref = useRef(null);
  const MotionTag = as === 'a' ? motion.a : motion.button;

  const handlePointerMove = (e) => {
    if (isCompact || e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
    el.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
  };

  const handlePointerLeave = () => {
    if (isCompact) return;
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--mag-x', '0px');
    el.style.setProperty('--mag-y', '0px');
  };

  return (
    <MotionTag
      ref={ref}
      className={`magnetic-btn ${className}`.trim()}
      onPointerMove={isCompact ? undefined : handlePointerMove}
      onPointerLeave={isCompact ? undefined : handlePointerLeave}
      whileHover={isCompact ? undefined : { scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
