import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section Only */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="profile-image">
              <div className="image-circle">
                <span className="initials">OT</span>
              </div>
              <div className="status-badge">
                <span className="status-dot"></span>
                Available for Testing & Portfolio Projects
              </div>
            </div>
            
            <div className="hero-text">
              <h1 className="hero-title">
                Olukotun <span className="highlight">Titilayo</span>
              </h1>
              <h2 className="hero-subtitle">
                Professional QA Tester & Portfolio Developer
              </h2>
              <p className="hero-description">
                2+ years testing on uTest/TesterWork platforms • 
                Expert in manual QA & product management • 
                Professional portfolio development using modern technologies
              </p>
              
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-number">2+</span>
                  <span className="stat-label">Years Testing</span>
                </div>
                <div className="stat">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Projects</span>
                </div>
                <div className="stat">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Satisfaction</span>
                </div>
                <div className="stat">
                  <span className="stat-number">24h</span>
                  <span className="stat-label">Response Time</span>
                </div>
              </div>
              
              <div className="hero-actions">
                <Link to="/projects" className="btn-primary">
                  View My Work
                </Link>
                <Link to="/services" className="btn-secondary">
                  My Services
                </Link>
                <Link to="/contact" className="btn-outline">
                  Hire Me
                </Link>
              </div>
              
              <div className="hero-cta">
                <p>Need a professional portfolio? <Link to="/services">I create stunning developer portfolios</Link></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Feature Highlights */}
      <section className="quick-features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Manual QA Testing</h3>
              <p>Detailed web & mobile app testing on uTest, TesterWork platforms</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Portfolio Development</h3>
              <p>Professional portfolios built with React, Tailwind, modern design</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast Delivery</h3>
              <p>Quick turnaround without compromising on quality</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;