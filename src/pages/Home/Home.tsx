import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import ProductList from '../../components/ProductList/ProductList';
import './Home.css';

const Home: React.FC = () => {
  const { currentTheme } = useTheme();

  return (
    <div className={`home-page theme-${currentTheme}`}>
      <div className="page-container">
        <section className="hero-section">
          <h1 className="page-title">Revolutionary Theme Experience</h1>
          <p className="page-description">
            Discover the future of user interface design with our cutting-edge Multi-Theme Switcher.
            Seamlessly transition between three meticulously crafted visual experiences—from minimalist
            elegance to professional sophistication to vibrant creativity. Each theme represents a
            complete design philosophy, featuring unique typography, layouts, color palettes, and
            interactive elements that redefine how users engage with digital interfaces.
          </p>
          <button className="cta-button" onClick={() => window.scrollTo({ top: 500, behavior: 'smooth' })}>
            Experience the Magic
          </button>
        </section>
        
        <section className="products-section">
          <h2 className="section-title">Dynamic Product Showcase</h2>
          <ProductList />
        </section>
      </div>
    </div>
  );
};

export default Home;
