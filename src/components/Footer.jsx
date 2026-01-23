import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="logo-symbol">🧪</span>
            <span className="logo-text">Olukotun Titilayo</span>
          </div>
          
          <p className="footer-tagline">
            Professional QA Testing & Portfolio Development Services
          </p>
          
          <div className="footer-links">
            <div className="footer-section">
              <h4>Navigation</h4>
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/services">Services</Link>
              <Link to="/projects">Projects</Link>
            </div>
            
            <div className="footer-section">
              <h4>Connect</h4>
              <Link to="/testimonials">Testimonials</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/contact">Contact</Link>
              <a href="https://www.linkedin.com/in/olukotun-titilayo-74a5612b0" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
            
            <div className="footer-section">
              <h4>Services</h4>
              <span>Manual QA Testing</span>
              <span>Product Management</span>
              <span>Portfolio Development</span>
              <span>Consultation</span>
            </div>
          </div>
          
          <div className="footer-contact">
            <p>📧 folaranmititilayo21@gmail.com</p>
            <p>📍 Lagos, Nigeria (Remote Worldwide)</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Olukotun Titilayo. All rights reserved.</p>
          <p>Built with React, Tailwind CSS, and professional care</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;