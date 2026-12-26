import { useEffect, useRef, useState } from 'react';

const FOOTER_LINE_1 = '© 2026 Aditya Bhosale · Kopargaon, Maharashtra, India';
const FOOTER_LINE_2 = 'AI & ML Engineer · Software Developer · Data Analyst';

const LINE_1_CHARS = Array.from(FOOTER_LINE_1);
const LINE_2_CHARS = Array.from(FOOTER_LINE_2);

export function PortfolioFooter() {
  const footerRef = useRef(null);
  const completedRef = useRef(false);

  const [counts, setCounts] = useState({ line1: 0, line2: 0 });
  const [phase, setPhase] = useState('idle'); // 'idle' | 'line1' | 'line2' | 'done'

  useEffect(() => {
    const el = footerRef.current;
    if (!el || completedRef.current) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      completedRef.current = true;
      setCounts({ line1: LINE_1_CHARS.length, line2: LINE_2_CHARS.length });
      setPhase('done');
      return undefined;
    }

    let timeoutId = 0;
    let cancelled = false;
    let started = false;

    const startTyping = () => {
      if (started || cancelled || completedRef.current) return;
      started = true;
      setPhase('line1');

      let i1 = 0;
      let i2 = 0;

      const stepLine2 = () => {
        if (cancelled) return;
        i2 += 1;
        setCounts({ line1: LINE_1_CHARS.length, line2: i2 });

        if (i2 < LINE_2_CHARS.length) {
          const ch = LINE_2_CHARS[i2 - 1];
          const delay = ch === '·' ? 78 : ch === ' ' ? 26 : 34;
          timeoutId = window.setTimeout(stepLine2, delay);
        } else {
          completedRef.current = true;
          setPhase('done');
        }
      };

      const stepLine1 = () => {
        if (cancelled) return;
        i1 += 1;
        setCounts({ line1: i1, line2: 0 });

        if (i1 < LINE_1_CHARS.length) {
          const ch = LINE_1_CHARS[i1 - 1];
          const delay = ch === '·' || ch === ',' ? 82 : ch === ' ' ? 26 : 36;
          timeoutId = window.setTimeout(stepLine1, delay);
        } else {
          setPhase('line2');
          timeoutId = window.setTimeout(stepLine2, 220);
        }
      };

      timeoutId = window.setTimeout(stepLine1, 140);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          startTyping();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  const text1 = LINE_1_CHARS.slice(0, counts.line1).join('');
  const text2 = LINE_2_CHARS.slice(0, counts.line2).join('');

  return (
    <footer ref={footerRef} className="portfolio-footer">
      <div className="portfolio-footer-glass apple-glass-pill">
        <p className="footer-line footer-line-primary" aria-label={FOOTER_LINE_1}>
          <span aria-hidden="true">{text1}</span>
          {phase === 'line1' && (
            <span className="footer-type-cursor" aria-hidden="true" />
          )}
        </p>

        <p className="footer-line footer-line-secondary" aria-label={FOOTER_LINE_2}>
          <span aria-hidden="true">{text2}</span>
          {phase === 'line2' && (
            <span className="footer-type-cursor" aria-hidden="true" />
          )}
        </p>
      </div>
    </footer>
  );
}
