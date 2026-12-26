import stageBackgroundImg from '../assets/stage-background.jpg';
import { ParticleField } from './ParticleField';
import { CodeBackdropOverlay } from './CodeBackdropOverlay';
import '../styles/background.css';

/**
 * Global layered cinematic background:
 * Preserves the exact uploaded black particle stage with subtle blur,
 * soft white & silver ambient lighting, and slow floating white particles.
 */
export function CinematicBackground({ stageRef = null, children = null }) {
  return (
    <div className="cinematic-viewport" aria-hidden={!children}>
      {/* Base uploaded particle stage with subtle cinematic softness */}
      <div
        className="cinematic-layer layer-uploaded-bg"
        style={{ backgroundImage: `url(${stageBackgroundImg})` }}
        aria-hidden="true"
      />

      {/* Subtle layered white & silver ambient depth glow */}
      <div className="cinematic-layer layer-ambient-auras" aria-hidden="true" />

      {/* Gentle frosted depth veil keeping background subtly blurred throughout */}
      <div className="cinematic-layer layer-depth-veil" aria-hidden="true" />

      {/* Slow drifting white/silver floating particles */}
      <ParticleField />

      {/* Subtle floating code snippets, symbols & thin blue code lines above background */}
      <CodeBackdropOverlay />

      {/* Prepared 3D stage mount */}
      <section
        className="cinematic-layer layer-assembly-stage"
        aria-label="Hero stage"
      >
        <div
          id="fragmented-photo-stage"
          ref={stageRef}
          className="assembly-stage-mount"
          data-stage-ready="true"
        >
          {children}
        </div>
      </section>
    </div>
  );
}
