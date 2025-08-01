import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeType, DEFAULT_THEME } from '../types/theme';

interface ThemeContextType {
  currentTheme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

const THEME_STORAGE_KEY = 'multi-theme-app-theme';

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(DEFAULT_THEME);
  const [isLoading, setIsLoading] = useState(true);

  // Load theme from localStorage on mount
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeType;
      if (savedTheme && ['theme1', 'theme2', 'theme3'].includes(savedTheme)) {
        setCurrentTheme(savedTheme);
      }
    } catch (error) {
      console.warn('Failed to load theme from localStorage:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save theme to localStorage when it changes
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
      } catch (error) {
        console.warn('Failed to save theme to localStorage:', error);
      }
    }
  }, [currentTheme, isLoading]);

  // Apply theme class to document body
  useEffect(() => {
    document.body.className = `theme-${currentTheme}`;
    
    // Also set a CSS custom property for the current theme
    document.documentElement.style.setProperty('--current-theme', currentTheme);
    
    return () => {
      document.body.className = '';
      document.documentElement.style.removeProperty('--current-theme');
    };
  }, [currentTheme]);

  const setTheme = (theme: ThemeType) => {
    setCurrentTheme(theme);
  };

  const value: ThemeContextType = {
    currentTheme,
    setTheme,
    isLoading
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
