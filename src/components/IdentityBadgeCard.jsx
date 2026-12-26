import { useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ABOUT_CONTENT } from '../data/portfolioData';
import '../styles/about-id-badge.css';

const EASE_HANG = [0.22, 1, 0.36, 1];
const TILT_SPRING = { stiffness: 175, damping: 21, mass: 0.68 };
const KICKER_CHARS = Array.from('01 / PROFILE');
const HEADING_CHARS = Array.from('ABOUT ME');

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function canUsePointerTilt(e, shouldReduceMotion) {
  if (e.pointerType === 'touch') return false;
  if (shouldReduceMotion) return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

/**
 * Realistic metallic chrome swivel lobster clasp & split-ring assembly
 * attaching the red woven fabric lanyard to the transparent Liquid Glass ID sleeve slot.
 */
function LanyardMetalClasp() {
  return (
    <svg
      className="id-metal-clasp"
      viewBox="0 0 120 128"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="metalChromeV" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="22%" stopColor="#ffffff" />
          <stop offset="48%" stopColor="#cbd5e1" />
          <stop offset="72%" stopColor="#475569" />
          <stop offset="90%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <linearGradient id="metalChromeD" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#cbd5e1" />
          <stop offset="70%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id="metalShadow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="50%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>

      <path
        d="M26 12 H94 C102 12 104 26 92 34 C81 41 69 42 60 42 C51 42 39 41 28 34 C16 26 18 12 26 12 Z"
        stroke="url(#metalChromeD)"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 13.5 H92 C99 13.5 100 24 90 31.5"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      <rect
        x="49"
        y="34"
        width="22"
        height="9"
        rx="4.5"
        fill="url(#metalChromeV)"
        stroke="#334155"
        strokeWidth="1.1"
      />
      <rect
        x="52.5"
        y="43"
        width="15"
        height="9"
        rx="2"
        fill="url(#metalShadow)"
        stroke="#334155"
        strokeWidth="1"
      />
      <rect
        x="46"
        y="50"
        width="28"
        height="7"
        rx="3.5"
        fill="url(#metalChromeV)"
        stroke="#334155"
        strokeWidth="1.1"
      />

      <path
        d="M48 57 H72 L75 74 C76 80 71 85 65 85 H53 C47 85 43 80 44 74 L48 57 Z"
        fill="url(#metalChromeV)"
        stroke="#334155"
        strokeWidth="1.2"
      />
      <path
        d="M46 65 L35 62 C32 61.5 31 65 34 67 L44 72"
        fill="url(#metalChromeD)"
        stroke="#334155"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle
        cx="60"
        cy="70"
        r="4.2"
        fill="url(#metalShadow)"
        stroke="#1e293b"
        strokeWidth="1"
      />
      <circle cx="59" cy="69" r="1.4" fill="#ffffff" opacity="0.85" />

      <path
        d="M68 83 C79 88 81 105 70 114 C61 121 47 118 43 108 C40 101 43 93 50 89"
        stroke="url(#metalChromeD)"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <path
        d="M71 86 C77 92 77 104 68 111 C61 116 51 114 47 107"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Smooth staggered word reveal using pure GPU transform + opacity
 * so glass backdrop layers never flicker during entrance.
 */
function AnimatedParagraph({ text, className, baseDelay = 0 }) {
  const words = text.split(' ');
  return (
    <motion.p
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      aria-label={text}
    >
      {words.map((word, wordIdx) => (
        <span key={`${word}-${wordIdx}`} className="about-word-slot" aria-hidden="true">
          <motion.span
            className="about-word-token"
            variants={{
              hidden: { opacity: 0, y: 7 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.5,
                  delay: baseDelay + wordIdx * 0.022,
                  ease: EASE_HANG,
                },
              },
            }}
          >
            {word}
          </motion.span>
          {wordIdx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </motion.p>
  );
}

/**
 * Suspended Apple macOS Liquid Glass 3D Identity Badge inside a multi-layered
 * translucent frosted glass sleeve hanging from a red woven fabric lanyard.
 */
export function IdentityBadgeCard() {
  const shouldReduceMotion = useReducedMotion();
  const [isEntered, setIsEntered] = useState(false);
  const pivotRef = useRef(null);

  const targetRx = useMotionValue(0);
  const targetRy = useMotionValue(0);
  const targetTx = useMotionValue(0);
  const targetTy = useMotionValue(0);
  const targetScale = useMotionValue(1);

  const rotateX = useSpring(targetRx, TILT_SPRING);
  const rotateY = useSpring(targetRy, TILT_SPRING);
  const x = useSpring(targetTx, TILT_SPRING);
  const y = useSpring(targetTy, TILT_SPRING);
  const scale = useSpring(targetScale, TILT_SPRING);

  const handlePointerEnter = (e) => {
    if (!isEntered || !canUsePointerTilt(e, shouldReduceMotion)) return;
    targetTy.set(-5);
    targetScale.set(1.018);
  };

  const handlePointerMove = (e) => {
    if (!isEntered || !canUsePointerTilt(e, shouldReduceMotion)) return;
    const el = pivotRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const py = clamp((e.clientY - rect.top) / rect.height, 0, 1);

    const dx = px - 0.5;
    const dy = py - 0.5;

    targetRx.set(-dy * 8.2);
    targetRy.set(dx * 10.2);
    targetTx.set(dx * 6);
    targetTy.set(-5 + dy * 4);
    targetScale.set(1.018);

    el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--refract-x', `${(dx * 28).toFixed(1)}px`);
    el.style.setProperty('--refract-y', `${(dy * 18).toFixed(1)}px`);
    el.style.setProperty('--inner-px', `${(-dx * 3.5).toFixed(2)}px`);
    el.style.setProperty('--inner-py', `${(-dy * 2.5).toFixed(2)}px`);
    el.style.setProperty('--shadow-x', `${(-dx * 24).toFixed(1)}px`);
    el.style.setProperty('--shadow-y', `${(40 + -dy * 14).toFixed(1)}px`);
    el.style.setProperty('--clasp-rz', `${(-dx * 1.8).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    targetRx.set(0);
    targetRy.set(0);
    targetTx.set(0);
    targetTy.set(0);
    targetScale.set(1);

    const el = pivotRef.current;
    if (!el) return;
    el.style.setProperty('--glare-x', '28%');
    el.style.setProperty('--glare-y', '22%');
    el.style.setProperty('--refract-x', '0px');
    el.style.setProperty('--refract-y', '0px');
    el.style.setProperty('--inner-px', '0px');
    el.style.setProperty('--inner-py', '0px');
    el.style.setProperty('--shadow-x', '0px');
    el.style.setProperty('--shadow-y', '38px');
    el.style.setProperty('--clasp-rz', '0deg');
  };

  let cumulativeDelay = 0.48;

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="id-hanging-assembly"
        style={{ transformPerspective: 1300 }}
        initial={{
          opacity: 0,
          y: 54,
          scale: 0.92,
          z: -90,
          rotateX: 11,
          rotateY: -9,
          rotate: -2.8,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
          z: 0,
          rotateX: 0,
          rotateY: 0,
          rotate: -0.9,
        }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 1.32, ease: EASE_HANG }}
        onAnimationComplete={() => setIsEntered(true)}
      >
        <div className="id-floating-cradle">
          <motion.div
            ref={pivotRef}
            className="id-pendulum-pivot"
            style={
              isEntered && !shouldReduceMotion
                ? {
                    transformPerspective: 1200,
                    x,
                    y,
                    scale,
                    rotateX,
                    rotateY,
                  }
                : undefined
            }
            onPointerEnter={handlePointerEnter}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div className="id-card-ambient-glow" aria-hidden="true" />

            {/* Red Woven Fabric Lanyard Strap + Swivel Clasp */}
            <div className="id-lanyard-unit" aria-hidden="true">
              <div className="id-lanyard-strap">
                <span className="id-lanyard-fold" />
              </div>
              <LanyardMetalClasp />
            </div>

            {/* Layer 1: Multi-layered Frosted Apple Liquid Glass Sleeve */}
            <article
              className="id-pvc-sleeve"
              aria-label="About Me — Apple Liquid Glass Identity Card"
            >
              <span className="id-sleeve-top-refract" aria-hidden="true" />

              {/* Heat-Sealed Top Header Band with Dual Side Holes & Central Slot */}
              <div className="id-sleeve-header" aria-hidden="true">
                <span className="id-punch-hole" />
                <span className="id-punch-slot" />
                <span className="id-punch-hole" />
              </div>

              {/* Translucent Molded Glass Lip Ridge */}
              <div className="id-pouch-seal-ridge" aria-hidden="true" />

              {/* Layer 2: Recessed Translucent Liquid Glass Inner Panel */}
              <div className="id-inner-card">
                <div className="id-card-glass-refraction" aria-hidden="true" />
                <div className="id-card-inner-rim" aria-hidden="true" />

                {/* Subtle silver-blue geometric edge detail */}
                <div className="id-card-edge-accent" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span className="id-card-wedge" />
                </div>

                <header className="id-card-top">
                  <motion.span
                    className="id-card-kicker"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    aria-label="01 / PROFILE"
                  >
                    {KICKER_CHARS.map((ch, idx) => (
                      <motion.span
                        key={`kicker-${idx}`}
                        className="id-kicker-char"
                        aria-hidden="true"
                        variants={{
                          hidden: { opacity: 0, y: 5 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: {
                              duration: 0.42,
                              delay: 0.2 + idx * 0.025,
                              ease: EASE_HANG,
                            },
                          },
                        }}
                      >
                        {ch === ' ' ? '\u00A0' : ch}
                      </motion.span>
                    ))}
                  </motion.span>

                  <motion.h2
                    className="id-card-heading"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    aria-label="ABOUT ME"
                  >
                    {HEADING_CHARS.map((ch, idx) => (
                      <motion.span
                        key={`head-${idx}`}
                        className="id-heading-char"
                        aria-hidden="true"
                        variants={{
                          hidden: { opacity: 0, y: 12, scale: 0.92 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: {
                              duration: 0.58,
                              delay: 0.28 + idx * 0.045,
                              ease: EASE_HANG,
                            },
                          },
                        }}
                      >
                        {ch === ' ' ? '\u00A0' : ch}
                      </motion.span>
                    ))}
                  </motion.h2>
                </header>

                <motion.div
                  className="id-card-divider"
                  aria-hidden="true"
                  initial={{ scaleX: 0, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.75, delay: 0.42, ease: EASE_HANG }}
                />

                <div className="id-card-body">
                  {ABOUT_CONTENT.paragraphs.map((text, idx) => {
                    const pDelay = cumulativeDelay;
                    cumulativeDelay += Math.min(0.45, text.split(' ').length * 0.018);
                    return (
                      <AnimatedParagraph
                        key={idx}
                        text={text}
                        className={idx === 0 ? 'id-card-lead' : 'id-card-copy'}
                        baseDelay={pDelay}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Layer 3: Outer Specular Glass Reflection & Edge Refraction Rim */}
              <div className="id-plastic-sheen" aria-hidden="true" />
              <div className="id-plastic-rim-glint" aria-hidden="true" />
            </article>
          </motion.div>
        </div>
      </motion.div>
    </MotionConfig>
  );
}
