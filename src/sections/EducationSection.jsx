import { useEffect, useRef } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';
import { GlassCard } from '../components/GlassUI';

gsap.registerPlugin(ScrollTrigger);

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

export function EducationSection() {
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
              trigger: '.education-timeline',
              start: 'top 74%',
              end: 'bottom 78%',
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
        id="education"
        className="portfolio-section education-section"
      >
        <div className="section-container">
          <div className="section-header">
            <motion.span
              className="section-eyebrow"
              initial={{ opacity: 0, x: 42, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.82, ease: EASE_CINEMATIC }}
            >
              05 / ACADEMICS
            </motion.span>
            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, x: 52, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.86, delay: 0.12, ease: EASE_CINEMATIC }}
            >
              EDUCATION
            </motion.h2>
          </div>

          <div className="timeline-wrapper timeline-alternating education-timeline">
            <div className="timeline-track timeline-track-glow" aria-hidden="true">
              <div ref={lineRef} className="timeline-progress timeline-progress-silver" />
            </div>

            <div className="timeline-list timeline-alternating-list">
              {EDUCATION_LIST.map((edu, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <motion.div
                    key={edu.institution}
                    className={`timeline-item timeline-alt-item education-3d-slot ${
                      isLeft ? 'is-left' : 'is-right'
                    }`}
                    initial={{
                      opacity: 0,
                      y: 42,
                      scale: 0.955,
                      rotateX: 10,
                      filter: 'blur(8px)',
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      rotateX: 0,
                      filter: 'blur(0px)',
                    }}
                    viewport={{ once: true, amount: 0.16 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.12 + index * 0.16,
                      ease: EASE_CINEMATIC,
                    }}
                  >
                    <span className="timeline-node timeline-node-silver" aria-hidden="true" />
                    <span className="timeline-connector-arm" aria-hidden="true" />
                    <GlassCard
                      className="education-card accent-silver"
                      style={{ '--edu-float-delay': `${index * -1.4}s` }}
                    >
                      <div className="education-card-glass-layer" aria-hidden="true">
                        <span className="education-card-glint" />
                      </div>

                      <div className="education-card-inner">
                        <div className="education-top">
                          <div className="education-inst-wrap">
                            <span
                              className="experience-icon education-icon-3d"
                              aria-hidden="true"
                            >
                              <GraduationCap size={18} strokeWidth={2.1} />
                            </span>
                            <div>
                              <h3 className="education-institution">{edu.institution}</h3>
                              <p className="education-location">
                                <MapPin size={12} aria-hidden="true" />
                                <span>{edu.location}</span>
                              </p>
                            </div>
                          </div>

                          <span className="duration-pill">{edu.period}</span>
                        </div>

                        <p className="education-degree">{edu.degree}</p>
                        {edu.specialization && (
                          <p className="education-spec">{edu.specialization}</p>
                        )}

                        <div className="education-metrics">
                          {edu.metrics.map((metric) => (
                            <span key={metric} className="metric-badge">
                              {metric}
                            </span>
                          ))}
                        </div>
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
