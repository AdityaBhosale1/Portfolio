import { useEffect, useRef } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, Clock } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { GlassCard } from '../components/GlassUI';
import { useCompactViewport } from '../utils/useCompactViewport';

gsap.registerPlugin(ScrollTrigger);

const REVEAL_EASE = [0.22, 1, 0.36, 1];

export function ExperienceSection() {
  const isCompact = useCompactViewport();
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.experience-timeline',
              start: 'top 74%',
              end: 'bottom 76%',
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="experience"
        className="portfolio-section experience-section"
      >
        <div className="section-container">
          <motion.div
            className="section-header"
            initial={isCompact ? { opacity: 0, y: 18 } : { opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={isCompact ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: isCompact ? 0.65 : 0.8, ease: REVEAL_EASE }}
          >
            <span className="section-eyebrow">03 / CAREER</span>
            <h2 className="section-heading">PROFESSIONAL EXPERIENCE</h2>
          </motion.div>

          <div className="timeline-wrapper timeline-alternating experience-timeline">
            <div className="timeline-track timeline-track-glow" aria-hidden="true">
              <div ref={lineRef} className="timeline-progress" />
            </div>

            <div className="timeline-list timeline-alternating-list">
              {EXPERIENCES.map((exp, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <motion.div
                    key={`${exp.company}-${exp.position}`}
                    className={`timeline-item timeline-alt-item experience-3d-slot ${
                      isLeft ? 'is-left' : 'is-right'
                    }`}
                    initial={
                      isCompact
                        ? {
                            opacity: 0,
                            y: 28,
                            scale: 0.97,
                          }
                        : {
                            opacity: 0,
                            y: 42,
                            scale: 0.955,
                            rotateX: 10,
                            filter: 'blur(8px)',
                          }
                    }
                    whileInView={
                      isCompact
                        ? {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                          }
                        : {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            rotateX: 0,
                            filter: 'blur(0px)',
                          }
                    }
                    viewport={{ once: true, amount: 0.16 }}
                    transition={{
                      duration: isCompact ? 0.65 : 0.85,
                      delay: isCompact ? 0.06 + index * 0.1 : 0.12 + index * 0.16,
                      ease: REVEAL_EASE,
                    }}
                  >
                    <motion.span
                      className="timeline-node"
                      aria-hidden="true"
                      initial={{ scale: 0.55, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.52,
                        delay: 0.08 + index * 0.16,
                        ease: REVEAL_EASE,
                      }}
                    />
                    <span className="timeline-connector-arm" aria-hidden="true" />
                    <GlassCard
                      className="experience-card accent-silver"
                      style={{ '--exp-float-delay': `${index * -1.5}s` }}
                    >
                      <div className="experience-card-glass-layer" aria-hidden="true">
                        <span className="experience-card-glint" />
                      </div>

                      <div className="experience-card-inner">
                        <div className="experience-top">
                          <div className="experience-company-wrap">
                            <span
                              className="experience-icon experience-icon-3d"
                              aria-hidden="true"
                            >
                              <Briefcase size={17} strokeWidth={2.1} />
                            </span>
                            <span className="experience-org">{exp.company}</span>
                          </div>

                          <div className="experience-duration-group">
                            <span className="duration-pill">
                              <Calendar size={13} aria-hidden="true" />
                              {exp.duration}
                            </span>
                            <span className="duration-badge">
                              <Clock size={12} aria-hidden="true" />
                              {exp.durationLabel}
                            </span>
                          </div>
                        </div>

                        <h3 className="experience-role">{exp.position}</h3>

                        <ul className="experience-bullets">
                          {exp.responsibilities.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
