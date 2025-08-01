import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import ProductList from '../../components/ProductList/ProductList';
import './Contact.css';

const Contact: React.FC = () => {
  const { currentTheme } = useTheme();

  return (
    <div className={`contact-page theme-${currentTheme}`}>
      <div className="page-container">
        <section className="contact-section">
          <h1 className="page-title">Project Showcase & Feedback</h1>
          <p className="page-description">
            This Multi-Theme Switcher application represents a comprehensive demonstration
            of modern React development practices and advanced UI/UX design principles.
            Built as a professional assignment project, it showcases proficiency in React 18,
            TypeScript, Context API, responsive design, and accessibility standards.
            We welcome feedback from fellow developers, instructors, and design enthusiasts
            who are interested in discussing the technical implementation, design decisions,
            or potential improvements to this demonstration project.
          </p>
          <button className="contact-button" onClick={() => alert('Thank you for your interest! This project demonstrates React development skills and modern web technologies.')}>
            Share Feedback
          </button>
        </section>
        
        <section className="info-cards">
          <div className="info-card">
            <h3>Technical Stack</h3>
            <p>React 18 • TypeScript • Context API • CSS Modules • React Router • Responsive Design</p>
          </div>
          <div className="info-card">
            <h3>Key Features</h3>
            <p>Dynamic Theme Switching • API Integration • Error Boundaries • Accessibility • Mobile-First Design</p>
          </div>
          <div className="info-card">
            <h3>Assignment Goals</h3>
            <p>Demonstrate modern React patterns, state management, and professional UI/UX implementation</p>
          </div>
        </section>

        <section className="products-section">
          <h2 className="section-title">Technical Implementation</h2>
          <ProductList />
        </section>
      </div>
    </div>
  );
};

export default Contact;
