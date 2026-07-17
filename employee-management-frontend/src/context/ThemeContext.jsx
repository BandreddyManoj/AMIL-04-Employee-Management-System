import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => localStorage.getItem('ems_theme') || 'dark');

  useEffect(() => {
    localStorage.setItem('ems_theme', mode);
    document.body.classList.toggle('light-mode', mode === 'light');
  }, [mode]);

  const toggleTheme = () => setMode(m => m === 'dark' ? 'light' : 'dark');
  const setTheme = (t) => setMode(t);

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
