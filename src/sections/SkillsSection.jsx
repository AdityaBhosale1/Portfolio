import { useEffect, useRef } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS_LIST } from '../data/portfolioData';
import { SkillLogo } from '../components/SkillLogos';
import { GlassCard } from '../components/GlassUI';

gsap.registerPlugin(ScrollTrigger);

const SKILL_LEVELS = {
  react: 90,
  javascript: 88,
  html: 92,
  css: 88,
  python: 94,
  java: 85,
  c: 82,
  sql: 88,
  git: 90,
  github: 90,
  nodejs: 80,
};

export function SkillsSection() {
  const sectionRef = useRef(null);
  const lineLeftRef = useRef(null);
  const lineRightRef = useRef(null);
  const headingRef = useRef(null);
  const trackRef = useRef(null);
  const marqueeTweenRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set([lineLeftRef.current, lineRightRef.current], { scaleX: 1, opacity: 1 });
        gsap.set(headingRef.current, { y: 0, scale: 1, opacity: 1 });
        gsap.set(track, { xPercent: 0 });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(lineLeftRef.current, { scaleX: 0, transformOrigin: 'right center' });
        gsap.set(lineRightRef.current, { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(headingRef.current, { y: 22, scale: 0.92, opacity: 0 });

        // Bidirectional heading reveal
        const headingTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            end: 'bottom 18%',
            toggleActions: 'play reverse play reverse',
          },
        });

        headingTl
          .to([lineLeftRef.current, lineRightRef.current], {
            scaleX: 1,
            duration: 0.65,
            ease: 'power3.out',
          })
          .to(
            headingRef.current,
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.6,
              ease: 'power3.out',
            },
            0.08
          );

        // Seamless infinite right-to-left marquee loop (0% -> -50% across two identical groups)
        gsap.set(track, { xPercent: 0, force3D: true });
        marqueeTweenRef.current = gsap.to(track, {
          xPercent: -50,
          duration: 28,
          ease: 'none',
          repeat: -1,
          force3D: true,
        });
      });
    }, sectionRef);

    return () => {
      marqueeTweenRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleCardEnter = () => {
    if (marqueeTweenRef.current) {
      gsap.to(marqueeTweenRef.current, {
        timeScale: 0,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: true,
      });
    }
  };

  const handleCardLeave = () => {
    if (marqueeTweenRef.current) {
      gsap.to(marqueeTweenRef.current, {
        timeScale: 1,
        duration: 0.45,
        ease: 'power2.in',
        overwrite: true,
      });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section ref={sectionRef} id="skills" className="portfolio-section skills-showcase-section">
        <div className="section-container">
          <div className="skills-centered-header">
            <span ref={lineLeftRef} className="skills-glow-line" aria-hidden="true" />
            <h2 ref={headingRef} className="skills-centered-heading">
              SKILLS
            </h2>
            <span ref={lineRightRef} className="skills-glow-line" aria-hidden="true" />
          </div>
        </div>

        <div className="skills-marquee-viewport" aria-label="Technical skills marquee">
          <div ref={trackRef} className="skills-marquee-track">
            {[0, 1].map((copyIndex) => (
              <div
                key={copyIndex}
                className="skills-marquee-group"
                aria-hidden={copyIndex === 1 ? 'true' : undefined}
              >
                {SKILLS_LIST.map((skill) => {
                  const pct = SKILL_LEVELS[skill.id] || 85;
                  return (
                    <div
                      key={`${copyIndex}-${skill.id}`}
                      className="skill-card-slot"
                      onMouseEnter={handleCardEnter}
                      onMouseLeave={handleCardLeave}
                    >
                      <GlassCard className="skill-showcase-card" tilt>
                        <div className="skill-logo-wrap">
                          <SkillLogo id={skill.id} />
                        </div>
                        <span className="skill-card-label">{skill.name}</span>
                        <div className="skill-proficiency-track" aria-hidden="true">
                          <motion.span
                            className="skill-proficiency-fill"
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: pct / 100 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                      </GlassCard>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
