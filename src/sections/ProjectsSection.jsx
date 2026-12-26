import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { GithubIcon } from '../components/BrandIcons';

const EASE_APPLE_GLASS = [0.22, 1, 0.36, 1];
const HOVER_SPRING_CONFIG = { stiffness: 250, damping: 24, mass: 0.5 };

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function isFinePointerEvent(e, shouldReduceMotion) {
  if (e.pointerType === 'touch') return false;
  if (shouldReduceMotion) return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

function ProjectCard({
  project,
  index,
  isEntered,
  isSelected,
  onEntered,
  onSelectProject,
}) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef(null);

  const targetRx = useMotionValue(0);
  const targetRy = useMotionValue(0);
  const targetTx = useMotionValue(0);
  const targetTy = useMotionValue(0);
  const targetScale = useMotionValue(1);

  const rotateX = useSpring(targetRx, HOVER_SPRING_CONFIG);
  const rotateY = useSpring(targetRy, HOVER_SPRING_CONFIG);
  const x = useSpring(targetTx, HOVER_SPRING_CONFIG);
  const y = useSpring(targetTy, HOVER_SPRING_CONFIG);
  const scale = useSpring(targetScale, HOVER_SPRING_CONFIG);

  const handlePointerEnter = (e) => {
    if (!isEntered || !isFinePointerEvent(e, shouldReduceMotion)) return;
    targetTy.set(-6);
    targetScale.set(1.015);
  };

  const handlePointerMove = (e) => {
    if (!isEntered || !isFinePointerEvent(e, shouldReduceMotion)) return;

    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const py = clamp((e.clientY - rect.top) / rect.height, 0, 1);

    targetRx.set((0.5 - py) * 5.2);
    targetRy.set((px - 0.5) * 6.2);
    targetTx.set((px - 0.5) * 3.5);
    targetTy.set(-6 + (py - 0.5) * 2.5);
    targetScale.set(1.015);

    el.style.setProperty('--glow-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--glow-y', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--reflect-shift', `${((px - 0.5) * 30).toFixed(1)}px`);
  };

  const handlePointerLeave = () => {
    targetRx.set(0);
    targetRy.set(0);
    targetTx.set(0);
    targetTy.set(0);
    targetScale.set(1);

    const el = cardRef.current;
    if (el) {
      el.style.setProperty('--glow-x', '50%');
      el.style.setProperty('--glow-y', '50%');
      el.style.setProperty('--reflect-shift', '0px');
    }
  };

  const handleCardClick = (e) => {
    if (e.target.closest('a, button')) return;
    onSelectProject(project);
  };

  const handleCardKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectProject(project);
    }
  };

  return (
    <motion.div
      className="project-3d-slot"
      initial={{
        opacity: 0,
        x: 108,
        z: -34,
        rotateY: -10,
        scale: 0.96,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        z: 0,
        rotateY: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 1.3,
        delay: 0.08 + index * 0.3,
        ease: EASE_APPLE_GLASS,
      }}
      onAnimationComplete={() => onEntered(project.id)}
    >
      <motion.article
        ref={cardRef}
        tabIndex={0}
        aria-label={`Open ${project.name} project details`}
        className={`glass-panel project-card project-card-silver project-center-card project-liquid-card${
          isEntered ? ' is-entered' : ''
        }${isSelected ? ' is-selected-card' : ''}`}
        style={
          isEntered && !shouldReduceMotion
            ? {
                transformPerspective: 1100,
                x,
                y,
                scale,
                rotateX,
                rotateY,
              }
            : undefined
        }
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleCardClick}
        onKeyDown={handleCardKeyDown}
      >
        <div className="project-card-pointer-glow" aria-hidden="true" />
        <div className="project-card-specular-rim" aria-hidden="true">
          <span className="project-card-top-refract" />
          <span className="project-card-hover-sweep" />
        </div>
        <div className="project-vertical-layout">
          <div className="project-center-preview">
            <div className="project-preview-img-box">
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
                className="project-preview-img"
              />
            </div>
            <div className="project-preview-overlay" aria-hidden="true" />
            <span className="preview-corner-index">{project.index}</span>
          </div>

          <div className="project-body-wrap project-vertical-body">
            <div className="project-title-bar">
              <div>
                <div className="project-repo-line">
                  <GithubIcon size={13} />
                  <span>{project.repo}</span>
                </div>
                <h3 className="project-title project-center-title">{project.name}</h3>
              </div>
            </div>

            <p className="project-desc">{project.description}</p>

            <div className="project-stack">
              {project.technologies.map((tech) => (
                <span key={`${project.id}-${tech}`} className="tech-pill tech-pill-silver">
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-actions">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-project-github"
                onClick={(e) => e.stopPropagation()}
              >
                <GithubIcon size={15} />
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <button
                type="button"
                className="btn-project-details"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectProject(project);
                }}
              >
                Project Details
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [enteredCards, setEnteredCards] = useState({});

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (e.key === 'ArrowRight') {
        const curIdx = FEATURED_PROJECTS.findIndex((p) => p.id === selectedProject.id);
        if (curIdx !== -1) {
          setSelectedProject(FEATURED_PROJECTS[(curIdx + 1) % FEATURED_PROJECTS.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const curIdx = FEATURED_PROJECTS.findIndex((p) => p.id === selectedProject.id);
        if (curIdx !== -1) {
          setSelectedProject(
            FEATURED_PROJECTS[
              (curIdx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length
            ]
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const handleEntered = (projectId) => {
    setEnteredCards((prev) => (prev[projectId] ? prev : { ...prev, [projectId]: true }));
  };

  const handleModalPointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const py = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    el.style.setProperty('--glow-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--glow-y', `${(py * 100).toFixed(1)}%`);
  };

  const handleModalPointerLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty('--glow-x', '50%');
    el.style.setProperty('--glow-y', '50%');
  };

  const stepSelectedProject = (delta) => {
    if (!selectedProject) return;
    const curIdx = FEATURED_PROJECTS.findIndex((p) => p.id === selectedProject.id);
    if (curIdx === -1) return;
    const nextIdx =
      (curIdx + delta + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
    setSelectedProject(FEATURED_PROJECTS[nextIdx]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        className="portfolio-section projects-showcase-section"
      >
        <div className="section-container projects-showcase-inner">
          <div className="projects-pinned-header">
            <div className="section-header projects-header-text">
              <motion.span
                className="section-eyebrow"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.95, ease: EASE_APPLE_GLASS }}
              >
                04 / WORK
              </motion.span>
              <motion.h2
                className="section-heading"
                initial={{ opacity: 0, x: 52 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.05, delay: 0.12, ease: EASE_APPLE_GLASS }}
              >
                FEATURED PROJECTS
              </motion.h2>
            </div>

            <motion.div
              className="projects-step-counter"
              aria-label="Total featured projects"
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.0, delay: 0.14, ease: EASE_APPLE_GLASS }}
            >
              <span className="step-active">
                {String(FEATURED_PROJECTS.length).padStart(2, '0')}
              </span>
              <span className="step-sep">/</span>
              <span className="step-total">PROJECTS</span>
            </motion.div>
          </div>

          <div
            className={`projects-stable-grid${
              selectedProject ? ' has-active-selection' : ''
            }`}
          >
            {FEATURED_PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isEntered={Boolean(enteredCards[project.id])}
                isSelected={selectedProject?.id === project.id}
                onEntered={handleEntered}
                onSelectProject={setSelectedProject}
              />
            ))}
          </div>
        </div>

        {createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                key="project-modal-backdrop"
                className="project-modal-backdrop"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-project-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.56, ease: EASE_APPLE_GLASS }}
                onClick={(e) => {
                  if (e.target === e.currentTarget) {
                    setSelectedProject(null);
                  }
                }}
              >
                <motion.div
                  className="apple-glass project-modal-card project-liquid-modal"
                  style={{ transformPerspective: 1400 }}
                  initial={{
                    opacity: 0,
                    scale: 0.84,
                    y: 30,
                    z: -110,
                    rotateX: 10,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    z: 0,
                    rotateX: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.88,
                    y: 20,
                    z: -80,
                    rotateX: -7,
                  }}
                  transition={{ duration: 0.56, ease: EASE_APPLE_GLASS }}
                  onPointerMove={handleModalPointerMove}
                  onPointerLeave={handleModalPointerLeave}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="project-card-pointer-glow" aria-hidden="true" />
                  <div className="project-card-specular-rim" aria-hidden="true">
                    <span className="project-card-top-refract" />
                  </div>

                  <div className="project-modal-content-shell">
                    <div className="project-modal-header">
                      <div>
                        <span className="section-eyebrow">{selectedProject.repo}</span>
                        <h3 id="modal-project-title" className="project-modal-title">
                          {selectedProject.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        className="modal-close-btn"
                        aria-label="Close project details"
                        onClick={() => setSelectedProject(null)}
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedProject.id}
                        className="project-modal-swap-body"
                        initial={{ opacity: 0, y: 12, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.985 }}
                        transition={{ duration: 0.34, ease: EASE_APPLE_GLASS }}
                      >
                        <div className="project-modal-preview">
                          <img
                            src={selectedProject.image}
                            alt={selectedProject.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="project-modal-img"
                          />
                        </div>

                        <p className="project-modal-desc">
                          {selectedProject.description}
                        </p>

                        <div className="project-modal-block">
                          <h4>Key Features</h4>
                          <ul className="modal-features-list">
                            {selectedProject.features.map((feat) => (
                              <li key={feat}>
                                <CheckCircle2 size={15} aria-hidden="true" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="project-modal-block">
                          <h4>Technologies</h4>
                          <div className="project-stack">
                            {selectedProject.technologies.map((tech) => (
                              <span key={tech} className="tech-pill tech-pill-silver">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <div className="project-modal-footer project-modal-footer-bar">
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-project-github"
                      >
                        <GithubIcon size={15} />
                        <span>Open Repository</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>

                      <div
                        className="project-modal-switcher"
                        aria-label="Switch featured project"
                      >
                        <button
                          type="button"
                          data-sound="card"
                          className="crumple-icon-btn"
                          aria-label="Previous project"
                          onClick={() => stepSelectedProject(-1)}
                        >
                          <ChevronLeft size={16} />
                        </button>

                        <div className="project-switcher-pills">
                          {FEATURED_PROJECTS.map((item) => {
                            const active = item.id === selectedProject.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                data-sound="card"
                                className={`project-switcher-pill${
                                  active ? ' is-active' : ''
                                }`}
                                aria-label={`View ${item.name}`}
                                aria-pressed={active}
                                onClick={() => setSelectedProject(item)}
                              >
                                {item.index}
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          data-sound="card"
                          className="crumple-icon-btn"
                          aria-label="Next project"
                          onClick={() => stepSelectedProject(1)}
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
      </section>
    </MotionConfig>
  );
}
