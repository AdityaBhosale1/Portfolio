import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ICON_SPRING = { type: 'spring', stiffness: 420, damping: 24 };

/**
 * 3D Apple Liquid Glass Light / Dark mode segmented switcher.
 * Preserves instant persistent switching and animated Sun/Moon transitions.
 */
export function ThemeToggle({ compact = false }) {
  const { theme, setTheme } = useTheme();
  const isLight = theme === 'light';
  const layoutGroup = compact ? 'theme-pill-mobile' : 'theme-pill-desktop';

  return (
    <div
      className={`theme-segmented theme-segmented-3d ${compact ? 'is-compact' : ''} ${
        isLight ? 'is-light' : 'is-dark'
      }`}
      role="group"
      aria-label="Color theme switcher"
    >
      <span className="theme-glass-glint" aria-hidden="true" />

      <motion.button
        type="button"
        onClick={() => setTheme('light')}
        className={`theme-seg-btn ${isLight ? 'is-selected' : ''}`}
        aria-pressed={isLight}
        aria-label="Switch to Light Mode"
        title="Light Mode"
        whileHover={{ y: -1, scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        transition={ICON_SPRING}
      >
        {isLight && (
          <motion.span
            layoutId={layoutGroup}
            className="theme-seg-active-pill"
            transition={{ type: 'spring', stiffness: 440, damping: 30 }}
            aria-hidden="true"
          >
            <span className="theme-pill-glint" />
          </motion.span>
        )}
        <span className="theme-seg-content">
          <motion.span
            className={`theme-seg-icon ${isLight ? 'is-sun-active' : ''}`}
            animate={{
              rotate: isLight ? 180 : 0,
              scale: isLight ? 1.12 : 0.9,
            }}
            transition={ICON_SPRING}
            aria-hidden="true"
          >
            <Sun size={compact ? 15 : 14} strokeWidth={2.2} />
          </motion.span>
          {!compact && <span>Light</span>}
        </span>
      </motion.button>

      <motion.button
        type="button"
        onClick={() => setTheme('dark')}
        className={`theme-seg-btn ${!isLight ? 'is-selected' : ''}`}
        aria-pressed={!isLight}
        aria-label="Switch to Dark Mode"
        title="Dark Mode"
        whileHover={{ y: -1, scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        transition={ICON_SPRING}
      >
        {!isLight && (
          <motion.span
            layoutId={layoutGroup}
            className="theme-seg-active-pill"
            transition={{ type: 'spring', stiffness: 440, damping: 30 }}
            aria-hidden="true"
          >
            <span className="theme-pill-glint" />
          </motion.span>
        )}
        <span className="theme-seg-content">
          <motion.span
            className={`theme-seg-icon ${!isLight ? 'is-moon-active' : ''}`}
            animate={{
              rotate: !isLight ? 0 : 45,
              scale: !isLight ? 1.12 : 0.9,
            }}
            transition={ICON_SPRING}
            aria-hidden="true"
          >
            <Moon size={compact ? 15 : 14} strokeWidth={2.2} />
          </motion.span>
          {!compact && <span>Dark</span>}
        </span>
      </motion.button>
    </div>
  );
}
