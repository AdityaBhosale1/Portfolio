import { useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Send,
} from 'lucide-react';
import {
  GithubIcon,
  GmailIcon,
  GoogleMapsIcon,
  LinkedinIcon,
} from '../components/BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GlassCard, GlassPanel, MagneticButton } from '../components/GlassUI';
import { PortfolioFooter } from '../components/PortfolioFooter';
import { useCompactViewport } from '../utils/useCompactViewport';

/**
 * Email Service Integration:
 * Set VITE_FORMSPREE_ENDPOINT in `.env` (e.g. https://formspree.io/f/your_form_id)
 * to submit messages directly via Formspree without a custom backend.
 * When no endpoint is configured, the validated form opens a pre-filled `mailto:` draft.
 */
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';
const REVEAL_EASE = [0.22, 1, 0.36, 1];

export function ContactSection() {
  const isCompact = useCompactViewport();
  const sectionRef = useRef(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const validate = () => {
    const nextErrors = {};
    if (formState.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formState.message.trim().length < 10) {
      nextErrors.message = 'Please include a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (FORMSPREE_ENDPOINT) {
      setStatus({ type: 'sending', text: 'Sending message...' });
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(formState),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus({
          type: 'success',
          text: 'Your message has been delivered via Formspree.',
        });
        setFormState({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus({
          type: 'error',
          text: 'Could not reach the configured email service. Please email directly below.',
        });
      }
      return;
    }

    // No external email endpoint configured yet -> launch pre-filled mailto draft honestly
    const mailSubject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatus({
      type: 'info',
      text: 'Opened your default email client with a pre-filled draft to bhosaleaditya537@gmail.com. Configure VITE_FORMSPREE_ENDPOINT in .env for direct in-page delivery.',
    });
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    PERSONAL_INFO.location
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <section ref={sectionRef} id="contact" className="portfolio-section contact-section">
        <div className="section-container">
          <motion.div
            className="section-header"
            initial={isCompact ? { opacity: 0, y: 18 } : { opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={isCompact ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: isCompact ? 0.65 : 0.8, ease: REVEAL_EASE }}
          >
            <span className="section-eyebrow">07 / CONTACT</span>
            <h2 className="section-heading">LET&apos;S CONNECT</h2>
          </motion.div>

          <div className="contact-shell-stage">
            <div className="contact-ambient-halo" aria-hidden="true" />

            <motion.div
              initial={
                isCompact
                  ? { opacity: 0, y: 24, scale: 0.98 }
                  : { opacity: 0, y: 34, scale: 0.97, filter: 'blur(10px)' }
              }
              whileInView={
                isCompact
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
              }
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: isCompact ? 0.68 : 0.88, ease: REVEAL_EASE }}
            >
              <GlassCard className="contact-mac-shell accent-silver">
                <div className="contact-mac-inner-refract" aria-hidden="true" />

                <div className="contact-grid contact-mac-grid">
                  {/* LEFT COLUMN: Identity, Brand Liquid Glass Tiles & Social Pills */}
                  <motion.div
                    className="contact-info-subpanel"
                    initial={isCompact ? { opacity: 0, x: -18 } : { opacity: 0, x: -28, filter: 'blur(6px)' }}
                    whileInView={isCompact ? { opacity: 1, x: 0 } : { opacity: 1, x: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{ duration: isCompact ? 0.62 : 0.8, delay: 0.08, ease: REVEAL_EASE }}
                  >
                    <div className="contact-identity-block">
                      <h3 className="contact-name">{PERSONAL_INFO.fullName}</h3>
                      <p className="contact-role-line">{PERSONAL_INFO.title}</p>
                    </div>

                    <div className="contact-glass-divider" aria-hidden="true" />

                    <div className="contact-direct-list">
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="contact-direct-item contact-glass-tile"
                        aria-label={`Email Aditya Bhosale via Gmail at ${PERSONAL_INFO.email}`}
                      >
                        <span className="contact-item-icon brand-glass-orb" aria-hidden="true">
                          <GmailIcon size={19} />
                        </span>
                        <span className="contact-tile-copy">
                          <small className="contact-tile-kicker">Email</small>
                          <span className="contact-tile-value">{PERSONAL_INFO.email}</span>
                        </span>
                        <ArrowUpRight size={14} className="contact-external-arrow" aria-hidden="true" />
                      </a>

                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="contact-direct-item contact-glass-tile"
                        aria-label={`Open ${PERSONAL_INFO.location} in Google Maps`}
                      >
                        <span className="contact-item-icon brand-glass-orb" aria-hidden="true">
                          <GoogleMapsIcon size={19} />
                        </span>
                        <span className="contact-tile-copy">
                          <small className="contact-tile-kicker">Location</small>
                          <span className="contact-tile-value">{PERSONAL_INFO.location}</span>
                        </span>
                        <ArrowUpRight size={14} className="contact-external-arrow" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="contact-socials">
                      <MagneticButton
                        as="a"
                        href={PERSONAL_INFO.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="social-pill social-pill-silver social-pill-mac"
                      >
                        <span className="social-brand-orb" aria-hidden="true">
                          <LinkedinIcon size={18} />
                        </span>
                        <span>LinkedIn</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </MagneticButton>

                      <MagneticButton
                        as="a"
                        href={PERSONAL_INFO.github}
                        target="_blank"
                        rel="noreferrer"
                        className="social-pill social-pill-silver social-pill-mac social-pill-github"
                      >
                        <span className="social-brand-orb" aria-hidden="true">
                          <GithubIcon size={18} />
                        </span>
                        <span>GitHub</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </MagneticButton>
                    </div>
                  </motion.div>

                  {/* RIGHT COLUMN: Layered Inset Frosted Glass Message Window */}
                  <motion.div
                    initial={isCompact ? { opacity: 0, x: 18 } : { opacity: 0, x: 28, filter: 'blur(6px)' }}
                    whileInView={isCompact ? { opacity: 1, x: 0 } : { opacity: 1, x: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{ duration: isCompact ? 0.62 : 0.8, delay: 0.14, ease: REVEAL_EASE }}
                  >
                    <GlassPanel interactive className="contact-form-subpanel apple-glass-subpanel">
                      <form className="contact-form" onSubmit={handleSubmit} noValidate>
                        <div className="form-row-two">
                          <label className="form-field">
                            <span>Name</span>
                            <input
                              type="text"
                              placeholder="Your name"
                              value={formState.name}
                              onChange={(e) => {
                                setFormState((prev) => ({ ...prev, name: e.target.value }));
                                if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                              }}
                            />
                            {errors.name && <small className="field-error">{errors.name}</small>}
                          </label>

                          <label className="form-field">
                            <span>Email</span>
                            <input
                              type="email"
                              placeholder="you@example.com"
                              value={formState.email}
                              onChange={(e) => {
                                setFormState((prev) => ({ ...prev, email: e.target.value }));
                                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                              }}
                            />
                            {errors.email && <small className="field-error">{errors.email}</small>}
                          </label>
                        </div>

                        <label className="form-field">
                          <span>Subject (Optional)</span>
                          <input
                            type="text"
                            placeholder="Project collaboration, role, or inquiry"
                            value={formState.subject}
                            onChange={(e) =>
                              setFormState((prev) => ({ ...prev, subject: e.target.value }))
                            }
                          />
                        </label>

                        <label className="form-field">
                          <span>Message</span>
                          <textarea
                            rows="4"
                            placeholder="Write your message..."
                            value={formState.message}
                            onChange={(e) => {
                              setFormState((prev) => ({ ...prev, message: e.target.value }));
                              if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                            }}
                          />
                          {errors.message && <small className="field-error">{errors.message}</small>}
                        </label>

                        {status.text && (
                          <p className={`form-status-msg is-${status.type}`} role="status">
                            {status.text}
                          </p>
                        )}

                        <MagneticButton
                          type="submit"
                          className="btn-silver-primary btn-submit-full"
                          disabled={status.type === 'sending'}
                        >
                          <Send size={15} aria-hidden="true" />
                          <span>{status.type === 'sending' ? 'Sending...' : 'Send Message'}</span>
                        </MagneticButton>
                      </form>
                    </GlassPanel>
                  </motion.div>
                </div>
              </GlassCard>
            </motion.div>
          </div>

          <PortfolioFooter />
        </div>
      </section>
    </MotionConfig>
  );
}
