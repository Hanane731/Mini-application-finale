import { createContext, useState } from 'react';

export const ThemeContext = createContext();

const theme = {
  dark: {
    background: '#000',
    text: '#fff',
    card: '#1a1a1a'
  },
  light: {
    background: '#fff',
    text: '#000',
    card: '#f2f2f2'
  }
};

export function ThemeProvider({ children }) {

  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(prev => !prev);
  };

  const colors = dark ? theme.dark : theme.light;

  return (
    <ThemeContext.Provider value={{
      dark,
      toggleTheme,
      colors
    }}>
      {children}
    </ThemeContext.Provider>
  );
}