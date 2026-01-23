import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Scroll to section function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  // Set active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'projects', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      {/* Top Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-symbol">🧪</span>
            <span className="logo-text">Olukotun Titilayo</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="nav-links">
            <a 
              href="#home" 
              className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
            >
              Home
            </a>
            <a 
              href="#about" 
              className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
            >
              About
            </a>
            <a 
              href="#services" 
              className={`nav-link ${activeSection === 'services' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}
            >
              Services
            </a>
            <a 
              href="#projects" 
              className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
            >
              Projects
            </a>
            <a 
              href="#testimonials" 
              className={`nav-link ${activeSection === 'testimonials' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }}
            >
              Testimonials
            </a>
            <a 
              href="#contact" 
              className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
            >
              Contact
            </a>
            <ThemeToggle />
            <LanguageToggle />
            <a 
              href="https://drive.google.com/your-resume-link" 
              className="resume-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={menuOpen ? "hamburger open" : "hamburger"}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          <a 
            href="#home" 
            className="mobile-nav-link"
            onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
          >
            Home
          </a>
          <a 
            href="#about" 
            className="mobile-nav-link"
            onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
          >
            About
          </a>
          <a 
            href="#services" 
            className="mobile-nav-link"
            onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}
          >
            Services
          </a>
          <a 
            href="#projects" 
            className="mobile-nav-link"
            onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
          >
            Projects
          </a>
          <a 
            href="#testimonials" 
            className="mobile-nav-link"
            onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }}
          >
            Testimonials
          </a>
          <a 
            href="#contact" 
            className="mobile-nav-link"
            onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
          >
            Contact
          </a>
          
          <div className="mobile-toggle-container">
            <ThemeToggle />
            <LanguageToggle />
          </div>
          
          <a 
            href="https://drive.google.com/your-resume-link" 
            className="mobile-resume-btn"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Download CV
          </a>
        </div>
      </nav>

      {/* Home/Hero Section */}
      <section id="home" className="hero">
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
                <a 
                  href="#projects" 
                  className="btn-primary"
                  onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
                >
                  View My Work
                </a>
                <a 
                  href="#services" 
                  className="btn-secondary"
                  onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}
                >
                  My Services
                </a>
                <a 
                  href="#contact" 
                  className="btn-outline"
                  onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
                >
                  Hire Me
                </a>
              </div>
              
              <div className="hero-cta">
                <p>Need a professional portfolio? 
                  <a 
                    href="#services" 
                    onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}
                  >
                    I create stunning developer portfolios
                  </a>
                </p>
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

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="section-icon">👨‍💻</span>
              About Me
            </h2>
            <p className="section-subtitle">
              Professional QA Engineer & Product Specialist
            </p>
          </div>
          
          <div className="about-content">
            <div className="about-text">
              <p>
                I am a detail-oriented QA Engineer with practical experience in testing web and mobile applications, complemented by foundational knowledge in Product Management.
              </p>
              <p>
                My approach combines rigorous testing methodologies (functional, exploratory, regression) with product thinking from user research and PRD creation to roadmap prioritization and stakeholder alignment in Agile environments.
              </p>
              <p>
                With 1–2 years of hands-on work, I focus on preventing issues early, improving user satisfaction, and bridging technical quality with business goals. Passionate about shipping products people love, I continuously learn modern tools and best practices.
              </p>
              <p>
                Currently open to freelance/contract opportunities in QA, technical product support, or junior PM roles especially remote or Lagos-based teams.
              </p>
              
              <div className="skills-highlights">
                <div className="highlight-item">
                  <div className="highlight-icon">🧪</div>
                  <div>
                    <h4>QA Testing Expertise</h4>
                    <p>Manual testing, bug reporting, cross-browser compatibility</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <div className="highlight-icon">📊</div>
                  <div>
                    <h4>Product Management</h4>
                    <p>3MTT certified, PRD creation, user story writing</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <div className="highlight-icon">💻</div>
                  <div>
                    <h4>Portfolio Development</h4>
                    <p>Modern portfolios with React, Tailwind, professional design</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="about-sidebar">
              <div className="info-card">
                <h4>Quick Facts</h4>
                <div className="fact-item">
                  <span className="fact-label">Location:</span>
                  <span className="fact-value">Lagos, Nigeria (Remote)</span>
                </div>
                <div className="fact-item">
                  <span className="fact-label">Experience:</span>
                  <span className="fact-value">2+ Years</span>
                </div>
                <div className="fact-item">
                  <span className="fact-label">Certification:</span>
                  <span className="fact-value">3MTT Product Management</span>
                </div>
                <div className="fact-item">
                  <span className="fact-label">Status:</span>
                  <span className="fact-value">Available for hire</span>
                </div>
              </div>
              
              <div className="social-links">
                <a href="mailto:folaranmititilayo21@gmail.com" className="social-link">
                  <span className="social-icon">✉️</span>
                  <span>Email</span>
                </a>
                <a href="https://www.linkedin.com/in/olukotun-titilayo-74a5612b0" className="social-link" target="_blank" rel="noopener noreferrer">
                  <span className="social-icon">💼</span>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="section-icon">🛠️</span>
              My Services
            </h2>
            <p className="section-subtitle">
              Professional solutions for testing needs and portfolio development
            </p>
          </div>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🔍</div>
              <h3 className="service-title">Manual QA Testing</h3>
              <ul className="service-features">
                <li>Functional & Regression Testing</li>
                <li>Cross-browser Compatibility</li>
                <li>Detailed Bug Reporting</li>
                <li>Test Case Documentation</li>
              </ul>
              <div className="service-platforms">
                <span className="platform-tag">uTest</span>
                <span className="platform-tag">TesterWork</span>
                <span className="platform-tag">Test.io</span>
              </div>
            </div>
            
            <div className="service-card">
              <div className="service-icon">📱</div>
              <h3 className="service-title">Mobile App Testing</h3>
              <ul className="service-features">
                <li>iOS & Android Testing</li>
                <li>Device Compatibility</li>
                <li>Performance Testing</li>
                <li>App Store Guidelines</li>
              </ul>
              <div className="service-platforms">
                <span className="platform-tag">Real Devices</span>
                <span className="platform-tag">Emulators</span>
                <span className="platform-tag">Cloud Testing</span>
              </div>
            </div>
            
            <div className="service-card">
              <div className="service-icon">📊</div>
              <h3 className="service-title">Product Management</h3>
              <ul className="service-features">
                <li>PRD Creation</li>
                <li>User Story Writing</li>
                <li>Product Roadmapping</li>
                <li>Stakeholder Alignment</li>
              </ul>
              <div className="service-cert">
                <span className="cert-badge">3MTT Certified</span>
              </div>
            </div>
            
            <div className="service-card">
              <div className="service-icon">💻</div>
              <h3 className="service-title">Portfolio Development</h3>
              <ul className="service-features">
                <li>Professional Design</li>
                <li>React & Tailwind CSS</li>
                <li>Responsive Layout</li>
                <li>Contact Form Integration</li>
              </ul>
              <div className="service-tech">
                <span className="tech-tag">React</span>
                <span className="tech-tag">Tailwind</span>
                <span className="tech-tag">Email.js</span>
              </div>
            </div>
          </div>
          
          <div className="portfolio-packages">
            <h3 className="packages-title">Portfolio Packages</h3>
            <div className="packages-grid">
              <div className="package-card">
                <h4>Basic Portfolio</h4>
                <div className="package-price">From $45</div>
                <ul className="package-features">
                  <li>Single Page Design</li>
                  <li>Responsive Layout</li>
                  <li>Contact Form</li>
                  <li>3 Sections</li>
                  <li>Basic Animations</li>
                </ul>
                <div className="package-bestfor">
                  <strong>Best for:</strong> Students & Beginners
                </div>
                <a 
                  href="#contact" 
                  className="package-cta"
                  onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
                >
                  Inquire Now
                </a>
              </div>
              
              <div className="package-card featured">
                <div className="featured-badge">Most Popular</div>
                <h4>Professional Portfolio</h4>
                <div className="package-price">From $80</div>
                <ul className="package-features">
                  <li>Multi-Page Design</li>
                  <li>Dark/Light Mode</li>
                  <li>PDF Viewer</li>
                  <li>Blog Section</li>
                  <li>Advanced Animations</li>
                </ul>
                <div className="package-bestfor">
                  <strong>Best for:</strong> Professionals & Freelancers
                </div>
                <a 
                  href="#contact" 
                  className="package-cta"
                  onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
                >
                  Inquire Now
                </a>
              </div>
              
              <div className="package-card">
                <h4>Enterprise Portfolio</h4>
                <div className="package-price">From $150</div>
                <ul className="package-features">
                  <li>Custom Design</li>
                  <li>Multi-language</li>
                  <li>Admin Panel</li>
                  <li>CMS Integration</li>
                  <li>Priority Support</li>
                </ul>
                <div className="package-bestfor">
                  <strong>Best for:</strong> Companies & Agencies
                </div>
                <a 
                  href="#contact" 
                  className="package-cta"
                  onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
                >
                  Inquire Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="section-icon">🚀</span>
              Projects & Case Studies
            </h2>
            <p className="section-subtitle">
              Real-world experience in QA testing and product management
            </p>
          </div>
          
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-tag qa-tag">QA Testing</div>
              <h3 className="project-title">E-commerce Platform Testing</h3>
              <p className="project-description">
                Comprehensive testing of a large-scale e-commerce platform including payment gateway, cart functionality, and user flow validation.
              </p>
              <div className="project-tech">
                <span className="tech-tag">Manual Testing</span>
                <span className="tech-tag">Cross-browser</span>
                <span className="tech-tag">Performance</span>
                <span className="tech-tag">Security</span>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-tag portfolio-tag">Portfolio Development</div>
              <h3 className="project-title">Developer Portfolio Website</h3>
              <p className="project-description">
                Modern, responsive portfolio for a senior developer with dark mode, PDF viewer, and contact form integration.
              </p>
              <div className="project-tech">
                <span className="tech-tag">React</span>
                <span className="tech-tag">Tailwind CSS</span>
                <span className="tech-tag">Email.js</span>
                <span className="tech-tag">React Router</span>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-tag pm-tag">Product Management</div>
              <h3 className="project-title">3MTT Capstone Project</h3>
              <p className="project-description">
                Led product discovery for an edtech mobile app prototype. Conducted user interviews, authored PRD/user stories, built roadmap.
              </p>
              <div className="project-tech">
                <span className="tech-tag">Product Discovery</span>
                <span className="tech-tag">PRD</span>
                <span className="tech-tag">Agile</span>
                <span className="tech-tag">QA Testing</span>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-tag qa-tag">QA Testing</div>
              <h3 className="project-title">Fintech Mobile App Testing</h3>
              <p className="project-description">
                End-to-end testing of a financial technology mobile application on both iOS and Android platforms.
              </p>
              <div className="project-tech">
                <span className="tech-tag">Mobile Testing</span>
                <span className="tech-tag">API Testing</span>
                <span className="tech-tag">Security</span>
                <span className="tech-tag">Compliance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="section-icon">⭐</span>
              Client Testimonials
            </h2>
            <p className="section-subtitle">
              What clients say about my testing services and portfolio development
            </p>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-rating">
                ★★★★★
              </div>
              <p className="testimonial-content">
                "Titilayo's testing caught critical payment gateway bugs we had missed. Her detailed reports saved us weeks of rework and potential customer complaints."
              </p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>Tech Startup Founder</h4>
                  <p>Lagos-based Fintech</p>
                </div>
              </div>
              <div className="testimonial-project">
                <span className="project-tag">Project:</span> Fintech Mobile App
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-rating">
                ★★★★★
              </div>
              <p className="testimonial-content">
                "The portfolio Titilayo created for our lead developer was stunning. It perfectly showcased his skills and helped us secure a major client contract."
              </p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>E-commerce Manager</h4>
                  <p>Online Retail Store</p>
                </div>
              </div>
              <div className="testimonial-project">
                <span className="project-tag">Project:</span> Developer Portfolio
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-rating">
                ★★★★★
              </div>
              <p className="testimonial-content">
                "My portfolio designed by Titilayo got me 3 job offers in 2 weeks. The design is professional, modern, and perfectly represents my skills."
              </p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>Freelance Developer</h4>
                  <p>Full-stack Developer</p>
                </div>
              </div>
              <div className="testimonial-project">
                <span className="project-tag">Project:</span> Personal Portfolio
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="section-icon">📬</span>
              Get In Touch
            </h2>
            <p className="section-subtitle">
              Open to freelance/contract QA + PM opportunities
            </p>
          </div>
          
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:folaranmititilayo21@gmail.com">
                    folaranmititilayo21@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">💼</div>
                <div>
                  <h4>LinkedIn</h4>
                  <a href="https://www.linkedin.com/in/olukotun-titilayo-74a5612b0" target="_blank" rel="noopener noreferrer">
                    linkedin.com/in/olukotun-titilayo-74a5612b0
                  </a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h4>Location</h4>
                  <p>Lagos, Nigeria</p>
                  <p>Available for remote work worldwide</p>
                </div>
              </div>
            </div>
            
            <div className="contact-form">
              <h3>Send a Message</h3>
              <form className="emailjs-form">
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <select defaultValue="">
                    <option value="" disabled>Select project type</option>
                    <option value="qa-testing">QA Testing</option>
                    <option value="portfolio-dev">Portfolio Development</option>
                    <option value="product-mgmt">Product Management</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea placeholder="Your Message" rows="4" required></textarea>
                </div>
                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <span className="logo-symbol">🧪</span>
              <span className="logo-text">Olukotun Titilayo</span>
            </div>
            <p className="footer-tagline">
              Professional QA Testing & Portfolio Development Services
            </p>
            
            <div className="footer-links">
              <a 
                href="#home" 
                onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
              >
                Home
              </a>
              <a 
                href="#about" 
                onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
              >
                About
              </a>
              <a 
                href="#services" 
                onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}
              >
                Services
              </a>
              <a 
                href="#projects" 
                onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
              >
                Projects
              </a>
              <a 
                href="#testimonials" 
                onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }}
              >
                Testimonials
              </a>
              <a 
                href="#contact" 
                onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
              >
                Contact
              </a>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Olukotun Titilayo. All rights reserved.</p>
            <p>Built with React and professional care</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Theme Toggle Component
function ThemeToggle() {
  const [darkMode, setDarkMode] = React.useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  React.useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <button 
      className="theme-toggle"
      onClick={() => setDarkMode(!darkMode)}
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
    >
      {darkMode ? '☀️' : '🌙'}
    </button>
  );
}

// Language Toggle Component
function LanguageToggle() {
  const [language, setLanguage] = React.useState('en');
  
  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'fr' : 'en';
    setLanguage(newLang);
  };

  return (
    <button 
      className="language-toggle"
      onClick={toggleLanguage}
      aria-label={`Switch to ${language === 'en' ? 'French' : 'English'}`}
    >
      {language === 'en' ? '🇫🇷 FR' : '🇬🇧 EN'}
    </button>
  );
}

export default App;