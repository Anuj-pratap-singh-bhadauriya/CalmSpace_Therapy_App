import React, { createContext, useContext, useState, useEffect } from 'react';

const DarkModeContext = createContext({ darkMode: false, toggleDark: () => {} });

export function DarkModeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('calmspace_dark') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('calmspace_dark', darkMode);
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleDark = () => setDarkMode(d => !d);

  return (
    <DarkModeContext.Provider value={{ darkMode, toggleDark }}>
      {children}
    </DarkModeContext.Provider>
  );
}

export function useDarkMode() {
  return useContext(DarkModeContext);
}
