import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_ITEMS } from '../data/portfolioData';
import { useCompactViewport } from '../utils/useCompactViewport';
import { ThemeToggle } from './ThemeToggle';
import { SoundToggle } from './SoundToggle';

gsap.registerPlugin(ScrollTrigger);

export function Navbar({ activeSection: controlledActiveSection }) {
  const isCompact = useCompactViewport();
  const [internalActiveSection, setInternalActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const wrapRef = useRef(null);

  const activeSection = controlledActiveSection ?? internalActiveSection;

  useEffect(() => {
    if (controlledActiveSection !== undefined) return undefined;

    const triggers = NAV_ITEMS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;

      return ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setInternalActiveSection(id),
        onEnterBack: () => setInternalActiveSection(id),
      });
    }).filter(Boolean);

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [controlledActiveSection]);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const handleNavClick = useCallback((event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      const scrollEl = target.parentElement?.classList.contains('pin-spacer')
        ? target.parentElement
        : target;
      scrollEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handlePointerMove = (e) => {
    if (isCompact || e.pointerType === 'touch') return;
    const el = navRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const nx = (xPct - 50) / 50;
    const ny = (yPct - 50) / 50;
    el.style.setProperty('--nav-rx', `${(-ny * 3.5).toFixed(2)}deg`);
    el.style.setProperty('--nav-ry', `${(nx * 2.2).toFixed(2)}deg`);
    el.style.setProperty('--nav-glow-x', `${xPct.toFixed(1)}%`);
    el.style.setProperty('--nav-glow-y', `${yPct.toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    if (isCompact) return;
    const el = navRef.current;
    if (!el) return;
    el.style.setProperty('--nav-rx', '0deg');
    el.style.setProperty('--nav-ry', '0deg');
    el.style.setProperty('--nav-glow-x', '50%');
    el.style.setProperty('--nav-glow-y', '50%');
  };

  const activeLabel =
    NAV_ITEMS.find((item) => item.id === activeSection)?.label || 'Menu';

  return (
    <MotionConfig reducedMotion="user">
      <header
        ref={wrapRef}
        className={`portfolio-nav-wrap${scrolled ? ' is-scrolled' : ''}`}
      >
        <motion.div
          className="nav-entrance-wrap"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        >
          <motion.div
            className="nav-float-shell"
            animate={isCompact ? undefined : { y: [0, -3, 0] }}
            transition={
              isCompact
                ? undefined
                : {
                    duration: 5.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
          >
            <nav
              ref={navRef}
              className="portfolio-nav"
              aria-label="Primary navigation"
              onPointerMove={isCompact ? undefined : handlePointerMove}
              onPointerLeave={isCompact ? undefined : handlePointerLeave}
            >
              <span className="nav-liquid-sheen" aria-hidden="true" />
              {/* Desktop: Centered Equally Spaced Links (No Brand / Logo) */}
              <ul className="nav-links nav-links-desktop">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id} className="nav-item">
                      <motion.a
                        href={`#${item.id}`}
                        className={`nav-link${isActive ? ' is-active' : ''}`}
                        onClick={(e) => handleNavClick(e, item.id)}
                        whileHover={
                          isCompact ? undefined : { y: -2.5, scale: 1.06, rotateX: 8 }
                        }
                        whileTap={{ scale: 0.95 }}
                        transition={{
                          type: 'spring',
                          stiffness: 460,
                          damping: 24,
                        }}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="nav-active-pill"
                            className="nav-active-pill"
                            transition={{
                              type: 'spring',
                              stiffness: 400,
                              damping: 30,
                            }}
                            aria-hidden="true"
                          >
                            <span className="nav-active-glow-bar" />
                          </motion.span>
                        )}
                        <span className="nav-link-label">{item.label}</span>
                      </motion.a>
                    </li>
                  );
                })}
              </ul>

              <div className="nav-theme-slot">
                <SoundToggle />
                <ThemeToggle />
              </div>

              {/* Mobile Compact Header Trigger (No Brand / Logo) */}
              <div className="nav-mobile-bar">
                <span className="nav-mobile-current">{activeLabel}</span>
                <div className="nav-mobile-actions">
                  <SoundToggle compact />
                  <ThemeToggle compact />
                  <button
                    type="button"
                    className={`nav-menu-toggle${menuOpen ? ' is-open' : ''}`}
                    aria-expanded={menuOpen}
                    aria-label="Toggle navigation menu"
                    onClick={() => setMenuOpen((prev) => !prev)}
                  >
                    <span />
                    <span />
                  </button>
                </div>
              </div>
            </nav>

            {/* Mobile Compact Dropdown */}
            <AnimatePresence>
              {menuOpen && (
                <motion.ul
                  key="nav-mobile-dropdown"
                  className="nav-mobile-dropdown"
                  initial={{ opacity: 0, y: -10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                >
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={`nav-mobile-link${
                            isActive ? ' is-active' : ''
                          }`}
                          onClick={(e) => handleNavClick(e, item.id)}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </header>
    </MotionConfig>
  );
}
