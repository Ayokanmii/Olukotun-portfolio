import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-symbol">🧪</span>
          <span className="logo-text">Olukotun Titilayo</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/services" className="nav-link">Services</Link>
          <Link to="/projects" className="nav-link">Projects</Link>
          <Link to="/testimonials" className="nav-link">Testimonials</Link>
          <Link to="/blog" className="nav-link">Blog</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <ThemeToggle />
          <LanguageToggle />
          <Link to="/contact" className="resume-btn">Download CV</Link>
        </div>

        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={menuOpen ? "hamburger open" : "hamburger"}></span>
        </button>
      </div>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <Link to="/" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/about" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>About</Link>
        <Link to="/services" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Services</Link>
        <Link to="/projects" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Projects</Link>
        <Link to="/testimonials" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Testimonials</Link>
        <Link to="/blog" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Blog</Link>
        <Link to="/contact" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Contact</Link>
        <div className="mobile-toggle-container">
          <ThemeToggle />
          <LanguageToggle />
        </div>
        <Link to="/contact" className="mobile-resume-btn" onClick={() => setMenuOpen(false)}>
          Download CV
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;