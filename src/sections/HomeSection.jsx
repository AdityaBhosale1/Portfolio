import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MotionConfig, motion } from 'framer-motion';
import { Download } from 'lucide-react';
import portraitSrc from '../assets/aditya-portrait.png';
import { PERSONAL_INFO } from '../data/portfolioData';
import { CinematicIntro } from '../components/CinematicIntro';
import { PhotoFragmentation } from '../components/PhotoFragmentation';
import { MagneticButton } from '../components/GlassUI';
import { GithubIcon, GmailIcon, LinkedinIcon } from '../components/BrandIcons';
import { useCompactViewport } from '../utils/useCompactViewport';

const HERO_NAME_CHARS = Array.from(PERSONAL_INFO.fullName.toUpperCase());
const HERO_EASE = [0.22, 1, 0.36, 1];

const HERO_BRAND_LINKS = [
  {
    id: 'gmail',
    href: `mailto:${PERSONAL_INFO.email}`,
    external: false,
    ariaLabel: `Email Aditya Bhosale via Gmail at ${PERSONAL_INFO.email}`,
    title: `Gmail: ${PERSONAL_INFO.email}`,
    Icon: GmailIcon,
    hoverRotateY: -9,
    sheenDelay: '0s',
  },
  {
    id: 'github',
    href: PERSONAL_INFO.github,
    external: true,
    ariaLabel: 'Aditya Bhosale GitHub profile',
    title: 'GitHub',
    Icon: GithubIcon,
    hoverRotateY: 0,
    sheenDelay: '0.9s',
  },
  {
    id: 'linkedin',
    href: PERSONAL_INFO.linkedin,
    external: true,
    ariaLabel: 'Aditya Bhosale LinkedIn profile',
    title: 'LinkedIn',
    Icon: LinkedinIcon,
    hoverRotateY: 9,
    sheenDelay: '1.8s',
  },
];

/**
 * Fast 2-Second Intro -> Immediate Main Portfolio Hero:
 * 0.0s -> 1.95s: Huge white 3D PORTFOLIO micro-fragment intro & smooth exit
 * 1.95s+: Main hero (circular B&W photo, ADITYA BHOSALE, title & buttons) appears immediately
 */
export function HomeSection() {
  const isCompact = useCompactViewport();
  const [phase, setPhase] = useState('title'); // 'title' -> 'hero'
  const heroContentRef = useRef(null);

  // Preload portrait image immediately during the intro so hero appears with zero delay
  useEffect(() => {
    const img = new Image();
    img.src = portraitSrc;
  }, []);

  const handleTitleDisappeared = useCallback(() => {
    setPhase('hero');
  }, []);

  useEffect(() => {
    if (phase !== 'hero' || !heroContentRef.current) return undefined;

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(heroContentRef.current, { opacity: 1, y: 0 });
      });
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          heroContentRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }
        );
      });
    });

    return () => ctx.revert();
  }, [phase]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="portfolio-section hero-section hero-sequential">
      <div className="hero-center-stage">
        {phase === 'title' && (
          <div className="hero-phase-layer">
            <CinematicIntro active onSequenceComplete={handleTitleDisappeared} />
          </div>
        )}

        {phase === 'hero' && (
          <div className="hero-phase-layer hero-photo-phase">
            <div className="hero-ambient-aura" aria-hidden="true" />
            <PhotoFragmentation active />

            <div
              ref={heroContentRef}
              className="hero-name-reveal is-visible"
            >
              <MotionConfig reducedMotion="user">
                <div className="hero-name-divider" aria-hidden="true" />

                <motion.div
                  className="hero-name-icons-float"
                  animate={isCompact ? undefined : { y: [0, -5, 0] }}
                  transition={
                    isCompact
                      ? undefined
                      : {
                          duration: 4.8,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                >
                  <div className="hero-name-icons" aria-label="Direct profile links">
                    {HERO_BRAND_LINKS.map((item, idx) => {
                      const IconComp = item.Icon;
                      return (
                        <motion.a
                          key={item.id}
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noreferrer' : undefined}
                          className="hero-liquid-brand-btn"
                          style={{ '--sheen-delay': item.sheenDelay }}
                          aria-label={item.ariaLabel}
                          title={item.title}
                          initial={
                            isCompact
                              ? { opacity: 0, scale: 0.72, y: 16 }
                              : {
                                  opacity: 0,
                                  scale: 0.54,
                                  y: 20,
                                  rotateX: 28,
                                  rotateY: -18,
                                  filter: 'blur(8px)',
                                }
                          }
                          animate={
                            isCompact
                              ? { opacity: 1, scale: 1, y: 0 }
                              : {
                                  opacity: 1,
                                  scale: 1,
                                  y: 0,
                                  rotateX: 0,
                                  rotateY: 0,
                                  filter: 'blur(0px)',
                                }
                          }
                          transition={{
                            duration: isCompact ? 0.5 : 0.68,
                            delay: 0.1 + idx * 0.15,
                            ease: HERO_EASE,
                          }}
                          whileHover={
                            isCompact
                              ? undefined
                              : {
                                  y: -6,
                                  scale: 1.1,
                                  rotateX: 10,
                                  rotateY: item.hoverRotateY,
                                  transition: { type: 'spring', stiffness: 360, damping: 20 },
                                }
                          }
                          whileTap={{ scale: 0.94 }}
                        >
                          <span className="hero-brand-glint" aria-hidden="true" />
                          <span className="hero-brand-sheen" aria-hidden="true" />
                          <span className="hero-brand-glyph">
                            <IconComp size={24} />
                          </span>
                        </motion.a>
                      );
                    })}
                  </div>
                </motion.div>

                <h2 className="hero-final-name" aria-label={PERSONAL_INFO.fullName}>
                  {HERO_NAME_CHARS.map((char, idx) =>
                    char === ' ' ? (
                      <span key={`space-${idx}`} className="hero-name-space" aria-hidden="true">
                        &nbsp;
                      </span>
                    ) : (
                      <motion.span
                        key={`char-${idx}`}
                        className="hero-name-char"
                        aria-hidden="true"
                        initial={
                          isCompact
                            ? { opacity: 0, y: 12 }
                            : {
                                opacity: 0,
                                y: 14,
                                rotateX: 34,
                                filter: 'blur(6px)',
                              }
                        }
                        animate={
                          isCompact
                            ? { opacity: 1, y: 0 }
                            : {
                                opacity: 1,
                                y: 0,
                                rotateX: 0,
                                filter: 'blur(0px)',
                              }
                        }
                        transition={{
                          duration: isCompact ? 0.44 : 0.56,
                          delay: 0.34 + idx * (isCompact ? 0.025 : 0.04),
                          ease: HERO_EASE,
                        }}
                      >
                        {char}
                      </motion.span>
                    )
                  )}
                </h2>
                <p className="hero-bottom-name">{PERSONAL_INFO.title}</p>

                <div className="hero-bottom-actions">
                  <MagneticButton
                    type="button"
                    className="btn-silver-primary"
                    onClick={() => scrollToSection('projects')}
                  >
                    Explore Projects
                  </MagneticButton>
                  <MagneticButton
                    type="button"
                    className="btn-silver-ghost"
                    onClick={() => scrollToSection('contact')}
                  >
                    Let&apos;s Connect
                  </MagneticButton>
                  <MagneticButton
                    as="a"
                    href={PERSONAL_INFO.resumeUrl}
                    download={PERSONAL_INFO.resumeFilename}
                    type="application/pdf"
                    className="btn-resume-glass"
                    aria-label="Download Aditya Bhosale Resume PDF"
                  >
                    <Download size={15} strokeWidth={2.2} className="btn-resume-icon" aria-hidden="true" />
                    <span>Download Resume</span>
                  </MagneticButton>
                </div>

                <motion.button
                  type="button"
                  className="hero-scroll-cue"
                  onClick={() => scrollToSection('about')}
                  aria-label="Scroll to About Me section"
                  animate={isCompact ? undefined : { y: [0, 5, 0] }}
                  transition={
                    isCompact
                      ? undefined
                      : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                  }
                  whileHover={isCompact ? undefined : { scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <span className="scroll-cue-label">SCROLL</span>
                  <span className="scroll-cue-line" aria-hidden="true" />
                </motion.button>
              </MotionConfig>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
