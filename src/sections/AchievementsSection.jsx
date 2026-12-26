import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import gsap from 'gsap';
import {
  Award,
  BadgeCheck,
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  HACKATHON_POSTERS,
  SAP_CERTIFICATION,
} from '../data/portfolioData';
import { CrumpleCarousel } from '../components/CrumpleCarousel';
import { GlassCard, GlassPanel, MagneticButton } from '../components/GlassUI';
import { LinkedinIcon } from '../components/BrandIcons';
import { useTheme } from '../context/ThemeContext';
import { useSound } from '../context/SoundContext';
import { useCompactViewport } from '../utils/useCompactViewport';

const REVEAL_EASE = [0.22, 1, 0.36, 1];

const ACHIEVEMENT_ICONS = {
  patent: ShieldCheck,
  research: BookOpenCheck,
  'vande-bharatam': Award,
};

export function AchievementsSection() {
  const isCompact = useCompactViewport();
  const { theme } = useTheme();
  const { playSound } = useSound();
  const sectionRef = useRef(null);
  const sheetRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [navRequest, setNavRequest] = useState(null);

  // Animate the white/silver frosted glass information sheet when unfolding a poster
  useEffect(() => {
    if (selectedIndex === null || !sheetRef.current) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sheetRef.current,
        { x: 44, opacity: 0, scale: 0.95, filter: 'blur(8px)' },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.52,
          ease: 'power3.out',
        }
      );
    }, sheetRef);

    return () => ctx.revert();
  }, [selectedIndex]);

  // Keyboard navigation while a Hackathon poster is unfolded
  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (selectedIndex + 1) % HACKATHON_POSTERS.length;
        setSelectedIndex(nextIdx);
        setActiveIndex(nextIdx);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx =
          (selectedIndex - 1 + HACKATHON_POSTERS.length) %
          HACKATHON_POSTERS.length;
        setSelectedIndex(prevIdx);
        setActiveIndex(prevIdx);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const handleStep = useCallback(
    (delta) => {
      if (selectedIndex !== null) {
        const nextIdx =
          (selectedIndex + delta + HACKATHON_POSTERS.length) %
          HACKATHON_POSTERS.length;
        setSelectedIndex(nextIdx);
        setActiveIndex(nextIdx);
        return;
      }
      setNavRequest({ delta, stamp: Date.now() });
    },
    [selectedIndex]
  );

  const handleJumpTo = useCallback(
    (index) => {
      if (selectedIndex !== null) {
        setSelectedIndex(index);
        setActiveIndex(index);
        return;
      }
      setNavRequest({ index, stamp: Date.now() });
    },
    [selectedIndex]
  );

  const handleSelectPoster = useCallback(
    (idx) => {
      playSound('card');
      setSelectedIndex(idx);
    },
    [playSound]
  );

  const selectedPoster =
    selectedIndex !== null ? HACKATHON_POSTERS[selectedIndex] : null;
  const activePoster =
    selectedPoster || HACKATHON_POSTERS[activeIndex] || HACKATHON_POSTERS[0];

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="achievements"
        className="portfolio-section achievements-crumple-section"
      >
        <div className="section-container">
          <motion.div
            className="achievements-header-row"
            initial={isCompact ? { opacity: 0, y: 18 } : { opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={isCompact ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: isCompact ? 0.65 : 0.8, ease: REVEAL_EASE }}
          >
          <div className="section-header">
            <span className="section-eyebrow">06 / RECOGNITION</span>
            <h2 className="section-heading">ACHIEVEMENTS &amp; CERTIFICATIONS</h2>
          </div>

          <div className="projects-step-counter" aria-live="polite">
            <span className="step-active">
              {String((selectedIndex ?? activeIndex) + 1).padStart(2, '0')}
            </span>
            <span className="step-sep">/</span>
            <span className="step-total">
              {String(HACKATHON_POSTERS.length).padStart(2, '0')}
            </span>
            </div>
          </motion.div>

          {/* 1. HACKATHON FINALIST — Borderless 3-Poster 3D Crumple Carousel */}
          <motion.div
            className={`crumple-stage-open ${
              selectedPoster ? 'is-expanded' : ''
            }`}
            initial={isCompact ? { opacity: 0, scale: 0.97 } : { opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
            whileInView={isCompact ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: isCompact ? 0.65 : 0.85, ease: REVEAL_EASE }}
          >
          <div className="crumple-stage-viewport">
            <CrumpleCarousel
              items={HACKATHON_POSTERS}
              activeIndex={activeIndex}
              selectedIndex={selectedIndex}
              onActiveChange={setActiveIndex}
              onSelectItem={handleSelectPoster}
              navRequest={navRequest}
              theme={theme}
            />

            {/* Unfolded Large View Information Sheet beside selected poster */}
            {selectedPoster && (
              <GlassPanel
                as="aside"
                ref={sheetRef}
                interactive
                className="crumple-info-sheet"
                role="region"
                aria-label={`${selectedPoster.badge} details`}
              >
                <div className="crumple-sheet-top">
                  <div className="crumple-sheet-badge-wrap">
                    <span className="achievement-icon-ring" aria-hidden="true">
                      <Trophy size={20} />
                    </span>
                    <div>
                      <span className="crumple-sheet-index">
                        POSTER {selectedPoster.index} /{' '}
                        {String(HACKATHON_POSTERS.length).padStart(2, '0')}
                      </span>
                      <h3 className="crumple-sheet-title">
                        {selectedPoster.badge}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="modal-close-btn"
                    aria-label="Close unfolded poster"
                    onClick={() => setSelectedIndex(null)}
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Full undistorted enlarged photo of selected Hackathon moment */}
                <div className="crumple-sheet-image-frame">
                  <img
                    src={selectedPoster.image}
                    alt={selectedPoster.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="crumple-sheet-img"
                  />
                </div>

                <dl className="crumple-sheet-meta">
                  <div className="crumple-meta-cell">
                    <dt>Event Name</dt>
                    <dd>{selectedPoster.eventName}</dd>
                  </div>
                  <div className="crumple-meta-cell">
                    <dt>Year</dt>
                    <dd>{selectedPoster.year}</dd>
                  </div>
                  <div className="crumple-meta-cell crumple-meta-wide">
                    <dt>Achievement Details</dt>
                    <dd>{selectedPoster.details}</dd>
                  </div>
                </dl>

                <p className="crumple-sheet-desc">
                  {selectedPoster.description}
                </p>

                <div className="crumple-sheet-actions">
                  <button
                    type="button"
                    className="crumple-nav-btn"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous Hackathon poster"
                  >
                    <ChevronLeft size={16} />
                    <span>Prev</span>
                  </button>

                  <button
                    type="button"
                    className="crumple-nav-btn"
                    onClick={() => handleStep(1)}
                    aria-label="Next Hackathon poster"
                  >
                    <span>Next</span>
                    <ChevronRight size={16} />
                  </button>

                  <button
                    type="button"
                    className="crumple-close-pill"
                    onClick={() => setSelectedIndex(null)}
                  >
                    Back to Carousel
                  </button>
                </div>
              </GlassPanel>
            )}
          </div>

          {/* Floating Controls & Clean Hackathon Finalist Info Bar */}
          <div className="crumple-controls-bar">
            <div className="crumple-controls-left">
              <button
                type="button"
                className="crumple-icon-btn"
                aria-label="Previous Hackathon poster"
                onClick={() => handleStep(-1)}
              >
                <ChevronLeft size={17} />
              </button>

              <div
                className="crumple-dots"
                role="tablist"
                aria-label="Select Hackathon poster"
              >
                {HACKATHON_POSTERS.map((poster, idx) => {
                  const isCurrent = (selectedIndex ?? activeIndex) === idx;
                  return (
                    <button
                      key={poster.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Hackathon poster ${poster.index}`}
                      className={`crumple-dot ${isCurrent ? 'is-active' : ''}`}
                      onClick={() => handleJumpTo(idx)}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                className="crumple-icon-btn"
                aria-label="Next Hackathon poster"
                onClick={() => handleStep(1)}
              >
                <ChevronRight size={17} />
              </button>
            </div>

            <div className="crumple-controls-right">
              <span className="crumple-active-name">
                {activePoster.badge} · {activePoster.eventName}{' '}
                {activePoster.year}
              </span>
              <MagneticButton
                type="button"
                className="crumple-inspect-btn"
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === null ? activeIndex : null
                  )
                }
              >
                {selectedPoster ? 'Close Poster' : 'Unfold Poster'}
              </MagneticButton>
            </div>
          </div>

          {/* Clean Hackathon Finalist Summary Strip */}
          <GlassCard
            reveal="center"
            delay={0.08}
            className="hackathon-summary-card accent-silver"
          >
            <div className="hackathon-summary-grid">
              <div className="hackathon-summary-head">
                <span className="achievement-icon-ring" aria-hidden="true">
                  <Trophy size={21} />
                </span>
                <div>
                  <span className="hackathon-summary-kicker">
                    {activePoster.eventName} · {activePoster.year}
                  </span>
                  <div className="hackathon-title-row">
                    <h3 className="achievement-badge">
                      {activePoster.badge} — {activePoster.details}
                    </h3>
                    <a
                      href="https://lnkd.in/p/duKQ6P5p"
                      target="_blank"
                      rel="noreferrer"
                      className="hackathon-linkedin-link"
                      aria-label="View National Innovation Hackathon post on LinkedIn"
                      title="LinkedIn"
                    >
                      <LinkedinIcon size={29} />
                    </a>
                  </div>
                </div>
              </div>
              <p className="achievement-desc">{activePoster.description}</p>
            </div>
          </GlassCard>
        </motion.div>

        {/* 2. SAP CERTIFICATE — Separate Full-Proportion 3D Glass Showcase */}
        <div className="sap-showcase-wrap">
          <GlassCard
            reveal="center"
            delay={0.12}
            className="sap-certificate-card accent-silver"
          >
            <div className="sap-certificate-layout">
              <div className="sap-certificate-frame">
                <img
                  src={SAP_CERTIFICATION.image}
                  alt={SAP_CERTIFICATION.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="sap-certificate-img"
                />
                <div className="sap-glass-sheen" aria-hidden="true" />
              </div>

              <div className="sap-certificate-info">
                <div className="sap-badge-row">
                  <span className="achievement-icon-ring" aria-hidden="true">
                    <BadgeCheck size={22} />
                  </span>
                  <span className="achievement-badge">
                    {SAP_CERTIFICATION.badge}
                  </span>
                </div>

                <h3 className="sap-cert-title">{SAP_CERTIFICATION.title}</h3>
                <p className="achievement-desc">
                  {SAP_CERTIFICATION.description}
                </p>

                <div className="sap-meta-pills">
                  <span className="apple-glass-pill sap-meta-pill">
                    Issuer: {SAP_CERTIFICATION.issuer}
                  </span>
                  <span className="apple-glass-pill sap-meta-pill">
                    Issued: {SAP_CERTIFICATION.issuedOn}
                  </span>
                  <span className="apple-glass-pill sap-meta-pill">
                    Expires: {SAP_CERTIFICATION.expiresOn}
                  </span>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* 3. Additional Recognitions (Patent, Research, Vande Bharatam) */}
        <div className="achievements-secondary-grid">
          {ACHIEVEMENTS.map((item, idx) => {
            const IconComp = ACHIEVEMENT_ICONS[item.id] || Award;
            const revealDir = idx === 0 ? 'left' : idx === 2 ? 'right' : 'center';
            return (
              <GlassCard
                key={item.id}
                reveal={revealDir}
                delay={0.08 + idx * 0.12}
                className="achievement-card accent-silver"
              >
                <div className="achievement-icon-ring" aria-hidden="true">
                  <IconComp size={20} />
                </div>
                <span className="achievement-badge">{item.badge}</span>
                <p className="achievement-desc">{item.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
    </MotionConfig>
  );
}
