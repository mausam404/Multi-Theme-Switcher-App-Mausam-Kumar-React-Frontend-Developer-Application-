import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { THEMES, ThemeType } from '../../types/theme';
import './ThemeSelector.css';

const ThemeSelector: React.FC = () => {
  const { currentTheme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentThemeConfig = THEMES.find(theme => theme.id === currentTheme);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsOpen(!isOpen);
    } else if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleThemeSelect = (themeId: ThemeType) => {
    setTheme(themeId);
    setIsOpen(false);
  };

  return (
    <div className={`theme-selector theme-${currentTheme}`} ref={dropdownRef}>
      <button
        className="theme-selector-button"
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select theme"
      >
        <span className="theme-selector-text">
          {currentThemeConfig?.name || 'Select Theme'}
        </span>
        <span className={`theme-selector-arrow ${isOpen ? 'open' : ''}`}>
          ▼
        </span>
      </button>
      
      {isOpen && (
        <div className="theme-selector-dropdown" role="listbox">
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              className={`theme-option ${theme.id === currentTheme ? 'active' : ''}`}
              onClick={() => handleThemeSelect(theme.id)}
              role="option"
              aria-selected={theme.id === currentTheme}
            >
              <span className="theme-option-name">{theme.name}</span>
              <span className="theme-option-description">{theme.description}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ThemeSelector;
