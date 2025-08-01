import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import ProductList from '../../components/ProductList/ProductList';
import './About.css';

const About: React.FC = () => {
  const { currentTheme } = useTheme();

  return (
    <div className={`about-page theme-${currentTheme}`}>
      <div className="page-container">
        <section className="content-section">
          <h1 className="page-title">Innovation in Digital Design</h1>
          <p className="page-description">
            Our Multi-Theme Switcher represents a paradigm shift in user interface design,
            demonstrating the limitless possibilities of modern web development. Built with
            enterprise-grade React and TypeScript architecture, this application showcases
            advanced state management, responsive design principles, and accessibility-first
            development practices. Each theme embodies a distinct design philosophy—from the
            serene minimalism of our light theme to the commanding presence of our dark
            professional interface, culminating in the bold creativity of our vibrant theme.
          </p>
          <button className="info-button" onClick={() => alert('Powered by React 18, TypeScript, and advanced Context API architecture!')}>
            Discover the Technology
          </button>
        </section>
        
        <section className="products-section">
          <h2 className="section-title">Technology in Action</h2>
          <ProductList />
        </section>
      </div>
    </div>
  );
};

export default About;
