import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { playGlassSound, preloadSounds } from '../utils/soundEngine';

export const SOUND_STORAGE_KEY = 'adi-portfolio-sound';

const SoundContext = createContext({
  soundEnabled: true,
  setSoundEnabled: () => {},
  toggleSound: () => {},
  playSound: () => {},
});

function readInitialSoundState() {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (saved === 'off') return false;
    if (saved === 'on') return true;
  } catch {
    // Ignore storage access errors
  }
  return true;
}

function classifyInteractiveTarget(target) {
  if (!target || typeof target.closest !== 'function') return null;

  const explicit = target.closest('[data-sound]');
  if (explicit) {
    const mode = explicit.getAttribute('data-sound');
    return mode === 'none' ? null : mode;
  }

  // Brand icons (Gmail, GitHub, LinkedIn, Maps, Social Pills)
  if (
    target.closest(
      '.hero-liquid-brand-btn, .hackathon-linkedin-link, .social-pill, .btn-project-github, .contact-glass-tile'
    )
  ) {
    return 'brand';
  }

  // Navigation bar links
  if (target.closest('.nav-link, .nav-mobile-link')) {
    return 'nav';
  }

  // Project cards, skills, details, unfold, timeline cards & interactive surfaces
  if (
    target.closest(
      '.project-center-card, .skill-showcase-card, .btn-project-details, .crumple-inspect-btn, .crumple-close-pill, .experience-card, .education-card, .sap-certificate-card, .achievement-card, .id-pvc-sleeve'
    )
  ) {
    return 'card';
  }

  // General buttons, Light/Dark toggle, modal backdrop dismiss, resume links & any anchor
  if (
    target.classList?.contains('project-modal-backdrop') ||
    target.closest(
      'button, [role="button"], .theme-seg-btn, .btn-silver-primary, .btn-silver-ghost, .btn-resume-glass, a[href]'
    )
  ) {
    return 'click';
  }

  return null;
}

export function SoundProvider({ children }) {
  const [soundEnabled, setSoundEnabledState] = useState(readInitialSoundState);
  const enabledRef = useRef(soundEnabled);

  useEffect(() => {
    enabledRef.current = soundEnabled;
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? 'on' : 'off');
    } catch {
      // Ignore storage write errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    preloadSounds();
  }, []);

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (!enabledRef.current) return;
      const soundType = classifyInteractiveTarget(event.target);
      if (soundType) {
        playGlassSound(soundType);
      }
    };

    document.addEventListener('click', handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, []);

  const playSound = useCallback((type = 'click') => {
    if (!enabledRef.current) return;
    playGlassSound(type);
  }, []);

  const setSoundEnabled = useCallback((nextVal) => {
    const resolved = Boolean(nextVal);
    enabledRef.current = resolved;
    setSoundEnabledState(resolved);
    if (resolved) {
      playGlassSound('click');
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabledState((prev) => {
      const next = !prev;
      enabledRef.current = next;
      if (next) {
        playGlassSound('click');
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      soundEnabled,
      setSoundEnabled,
      toggleSound,
      playSound,
    }),
    [soundEnabled, setSoundEnabled, toggleSound, playSound]
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  return useContext(SoundContext);
}
