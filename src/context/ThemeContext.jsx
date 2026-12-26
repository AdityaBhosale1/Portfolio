import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export const THEME_STORAGE_KEY = 'adi-portfolio-theme';
const DARK_THEME = 'dark';
const LIGHT_THEME = 'light';

const ThemeContext = createContext({
  theme: LIGHT_THEME,
  isLight: true,
  isDark: false,
  setTheme: () => {},
  toggleTheme: () => {},
});

function readInitialTheme() {
  if (typeof window === 'undefined') {
    return LIGHT_THEME;
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === LIGHT_THEME || stored === DARK_THEME) {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }

  const domTheme = document.documentElement.getAttribute('data-theme');
  return domTheme === DARK_THEME ? DARK_THEME : LIGHT_THEME;
}

function applyThemeToDocument(theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const isLight = theme === LIGHT_THEME;

  root.setAttribute('data-theme', theme);
  root.classList.toggle(LIGHT_THEME, isLight);
  root.classList.toggle(DARK_THEME, !isLight);
  root.style.colorScheme = theme;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', isLight ? '#F5F7FB' : '#080B12');
  }
}

function persistTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage write errors
  }
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(readInitialTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
    persistTheme(theme);
  }, [theme]);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      if (event.newValue === LIGHT_THEME || event.newValue === DARK_THEME) {
        applyThemeToDocument(event.newValue);
        setThemeState(event.newValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const setTheme = useCallback((nextTheme) => {
    const resolved = nextTheme === LIGHT_THEME ? LIGHT_THEME : DARK_THEME;
    applyThemeToDocument(resolved);
    persistTheme(resolved);
    setThemeState(resolved);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === LIGHT_THEME ? DARK_THEME : LIGHT_THEME;
      applyThemeToDocument(next);
      persistTheme(next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isLight: theme === LIGHT_THEME,
      isDark: theme === DARK_THEME,
      setTheme,
      toggleTheme,
    }),
    [theme, setTheme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
