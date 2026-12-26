import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useSound } from '../context/SoundContext';

const ICON_SPRING = { type: 'spring', stiffness: 420, damping: 24 };

/**
 * Compact 3D Apple Liquid Glass Sound ON/OFF toggle control.
 * Remembers user preference in localStorage and sits unobtrusively in the navbar.
 */
export function SoundToggle({ compact = false }) {
  const { soundEnabled, toggleSound } = useSound();

  return (
    <motion.button
      type="button"
      data-sound="none"
      onClick={toggleSound}
      className={`sound-toggle-btn ${compact ? 'is-compact' : ''} ${
        soundEnabled ? 'is-enabled' : 'is-muted'
      }`}
      aria-pressed={soundEnabled}
      aria-label={soundEnabled ? 'Sound effects ON — click to mute' : 'Sound effects OFF — click to enable'}
      title={soundEnabled ? 'Sound: ON' : 'Sound: OFF'}
      whileHover={{ y: -1, scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      transition={ICON_SPRING}
    >
      <span className="sound-toggle-glint" aria-hidden="true" />
      <motion.span
        key={soundEnabled ? 'sound-on' : 'sound-off'}
        className="sound-toggle-icon"
        initial={{ scale: 0.78, rotate: soundEnabled ? -14 : 14, opacity: 0.5 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={ICON_SPRING}
        aria-hidden="true"
      >
        {soundEnabled ? (
          <Volume2 size={compact ? 14 : 15} strokeWidth={2.15} />
        ) : (
          <VolumeX size={compact ? 14 : 15} strokeWidth={2.15} />
        )}
      </motion.span>
    </motion.button>
  );
}
