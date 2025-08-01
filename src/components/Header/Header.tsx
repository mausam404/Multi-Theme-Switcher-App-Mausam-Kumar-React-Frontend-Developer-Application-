import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import ThemeSelector from '../ThemeSelector/ThemeSelector';
import './Header.css';

const Header: React.FC = () => {
  const { currentTheme } = useTheme();
  const location = useLocation();

  return (
    <header className={`header theme-${currentTheme}`}>
      <div className="header-container">
        <div className="logo-section">
          <Link to="/" className="logo-link">
            <div className="logo">
              <span className="logo-icon">🎨</span>
              <span className="logo-text">ThemeSwitcher</span>
            </div>
          </Link>
        </div>
        
        <nav className="navigation">
          <ul className="nav-list">
            <li className="nav-item">
              <Link 
                to="/" 
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/about" 
                className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
              >
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/contact" 
                className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        
        <div className="theme-selector-container">
          <ThemeSelector />
        </div>
      </div>
    </header>
  );
};

export default Header;
