import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import '../styles/intro.css';

const TITLE_WORD = 'PORTFOLIO';
const LETTERS = TITLE_WORD.split('');

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function easeOutExpo(t) {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(t, 0, 1));
}

/**
 * Originkit Masthead Reveal:
 * Slow, cinematic full-screen #000000 overlay where each pure-white (#FFFFFF)
 * letter of PORTFOLIO rises smoothly out of its baseline mask as loading progress
 * passes its staggered share, paired with a slow horizontal rule and 3-digit counter,
 * held for 1.75s, then faded cleanly away at scrollY = 0 to reveal the hero section.
 */
export function CinematicIntro({ active = true, onSequenceComplete = null }) {
  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const letterRefs = useRef([]);
  const ruleFillRef = useRef(null);
  const counterRef = useRef(null);
  const onCompleteRef = useRef(onSequenceComplete);

  useEffect(() => {
    onCompleteRef.current = onSequenceComplete;
  }, [onSequenceComplete]);

  useEffect(() => {
    if (!active) return undefined;

    const overlay = overlayRef.current;
    const content = contentRef.current;
    const ruleFill = ruleFillRef.current;
    const counterEl = counterRef.current;
    const letters = letterRefs.current.filter(Boolean);

    if (!overlay || !content || !ruleFill || !counterEl || !letters.length) {
      return undefined;
    }

    // Lock scroll at the very top while the full-screen Masthead overlay is active
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const unlockAtTop = () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      unlockAtTop();
      if (onCompleteRef.current) onCompleteRef.current();
      return undefined;
    }

    // Lock initial below-baseline masked state
    letters.forEach((letterEl) => {
      gsap.set(letterEl, { yPercent: 112, opacity: 0.001 });
    });
    gsap.set(ruleFill, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(overlay, { opacity: 1 });
    counterEl.textContent = '000';

    const state = { progress: 0 };
    const totalLetters = letters.length;

    const updateFrame = () => {
      const p = clamp(state.progress, 0, 1);

      // Update 3-digit tabular counter cleanly from 000 -> 100
      const pct = Math.min(100, Math.round(p * 100));
      counterEl.textContent = String(pct).padStart(3, '0');

      // Draw horizontal progress line smoothly left -> right
      ruleFill.style.transform = `scaleX(${p.toFixed(4)})`;

      // Rise each letter slowly & independently out of its baseline mask
      for (let i = 0; i < totalLetters; i += 1) {
        const shareStart = (i / totalLetters) * 0.72 + 0.04;
        const shareDuration = 0.24;
        const rawLocal = clamp((p - shareStart) / shareDuration, 0, 1);
        const eased = easeOutExpo(rawLocal);
        const yPct = (1 - eased) * 112;

        letters[i].style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
        letters[i].style.opacity = eased > 0.02 ? '1' : '0';
      }
    };

    const tl = gsap.timeline({
      onComplete: () => {
        unlockAtTop();
        if (onCompleteRef.current) onCompleteRef.current();
      },
    });

    // 1) Slow, smooth reveal progression across all letters, rule & counter (3.4s)
    tl.to(state, {
      progress: 1,
      duration: 3.4,
      ease: 'power2.inOut',
      onUpdate: updateFrame,
    })
      // 2) Hold completed PORTFOLIO heading, full line & 100 counter for 1.75s
      .to({}, { duration: 1.75 })
      // 3) Smoothly fade out overlay and reveal HOME / HERO at scrollY = 0
      .to(
        content,
        {
          y: -20,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.inOut',
        },
        'exit'
      )
      .to(
        overlay,
        {
          opacity: 0,
          duration: 0.68,
          ease: 'power2.out',
        },
        'exit+=0.08'
      );

    return () => {
      tl.kill();
      unlockAtTop();
    };
  }, [active]);

  if (!active || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={overlayRef}
      className="masthead-overlay"
      role="status"
      aria-label="Loading Portfolio"
    >
      <div ref={contentRef} className="masthead-inner">
        <h1 className="masthead-wordmark" aria-label={TITLE_WORD}>
          {LETTERS.map((char, idx) => (
            <span key={`${char}-${idx}`} className="masthead-letter-mask">
              <span
                ref={(el) => {
                  letterRefs.current[idx] = el;
                }}
                className="masthead-letter-glyph"
                aria-hidden="true"
              >
                {char}
              </span>
            </span>
          ))}
        </h1>

        <div className="masthead-rule-row" aria-hidden="true">
          <div className="masthead-rule-track">
            <div ref={ruleFillRef} className="masthead-rule-fill" />
          </div>
          <span ref={counterRef} className="masthead-counter">
            000
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}
