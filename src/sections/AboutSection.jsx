import { MotionConfig, motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { IdentityBadgeCard } from '../components/IdentityBadgeCard';
import { MagneticButton } from '../components/GlassUI';

const LEFT_VERTICAL_PHRASE =
  'AI & ML ENGINEER  ·  SOFTWARE DEVELOPER  ·  COMPUTER VISION  ·  ';
const RIGHT_VERTICAL_PHRASE =
  'DATA ANALYTICS  ·  YOLOV8 & OPENCV  ·  REACT & FASTAPI  ·  IOT & EMBEDDED  ·  ';

const ABOUT_TECH_BADGES = [
  'Python · AI/ML',
  'YOLOv8 · OpenCV',
  'React · FastAPI',
  'Power BI · SQL',
  'ESP32 · IoT',
  'SAP ABAP Cloud',
];

export function AboutSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        className="portfolio-section about-id-section"
        aria-label="About Me"
      >
        <div className="section-container about-id-stage">
          <div className="about-badge-arena">
            {/* LEFT VERTICAL STREAM: Bottom -> Top */}
            <div className="about-vertical-rail is-left" aria-hidden="true">
              <div className="about-vertical-viewport">
                <span className="about-vertical-trail trail-up" />
                <div className="about-vertical-track track-up">
                  <span className="about-vertical-text">{LEFT_VERTICAL_PHRASE}</span>
                  <span className="about-vertical-text">{LEFT_VERTICAL_PHRASE}</span>
                </div>
              </div>
            </div>

            {/* CENTER: Compact Hanging Corporate ID Card */}
            <div className="about-badge-center-slot">
              <IdentityBadgeCard />
            </div>

            {/* RIGHT VERTICAL STREAM: Top -> Bottom */}
            <div className="about-vertical-rail is-right" aria-hidden="true">
              <div className="about-vertical-viewport">
                <span className="about-vertical-trail trail-down" />
                <div className="about-vertical-track track-down">
                  <span className="about-vertical-text">{RIGHT_VERTICAL_PHRASE}</span>
                  <span className="about-vertical-text">{RIGHT_VERTICAL_PHRASE}</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="about-floating-badges about-badge-tech-row"
            aria-label="Core technical domains"
          >
            {ABOUT_TECH_BADGES.map((badge, idx) => (
              <motion.span
                key={badge}
                className="about-tech-chip apple-glass-pill about-tech-chip-animated"
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: 0.16 + idx * 0.075,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {badge}
              </motion.span>
            ))}
          </div>

          <motion.div
            className="about-badge-footer-cta"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <MagneticButton
              as="a"
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFilename}
              type="application/pdf"
              className="btn-resume-glass"
              aria-label="Download Aditya Bhosale Resume PDF"
            >
              <Download
                size={15}
                strokeWidth={2.2}
                className="btn-resume-icon"
                aria-hidden="true"
              />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
