import React from 'react';
import './Services.css';

const Services = () => {
  const portfolioTools = [
    'React.js / Next.js', 'Tailwind CSS', 'Figma Design', 'Responsive Layouts',
    'Email.js Integration', 'React Router', 'Dark/Light Mode', 'Mobile First',
    'Performance Optimization', 'SEO Best Practices'
  ];

  const servicePackages = [
    {
      name: "Basic Portfolio",
      price: "From $35",
      features: ["Single Page Design", "Responsive Layout", "Contact Form", "3 Sections", "Basic Animations"],
      bestFor: "Students & Beginners"
    },
    {
      name: "Professional Portfolio",
      price: "From $80",
      features: ["Multi-Page Design", "Dark/Light Mode", "PDF Viewer", "Blog Section", "Advanced Animations"],
      bestFor: "Professionals & Freelancers"
    },
    {
      name: "Enterprise Portfolio",
      price: "From $150",
      features: ["Custom Design", "Multi-language", "Admin Panel", "CMS Integration", "Priority Support"],
      bestFor: "Companies & Agencies"
    }
  ];

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container">
          <h1 className="page-title">My Services</h1>
          <p className="page-subtitle">Professional solutions for testing needs and portfolio development</p>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <div className="service-category">
            <h2 className="category-title">
              <span className="category-icon">🧪</span>
              QA Testing Services
            </h2>
            <div className="services-grid">
              <div className="service-card">
                <h3>Manual Web Testing</h3>
                <ul>
                  <li>Functional & Regression Testing</li>
                  <li>Cross-browser Compatibility</li>
                  <li>User Acceptance Testing (UAT)</li>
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
                <h3>Mobile App Testing</h3>
                <ul>
                  <li>iOS & Android Testing</li>
                  <li>Device Compatibility</li>
                  <li>Performance Testing</li>
                  <li>Usability Evaluation</li>
                  <li>App Store Guidelines</li>
                </ul>
                <div className="service-platforms">
                  <span className="platform-tag">Real Devices</span>
                  <span className="platform-tag">Emulators</span>
                  <span className="platform-tag">Cloud Testing</span>
                </div>
              </div>
              
              <div className="service-card">
                <h3>Product Management</h3>
                <ul>
                  <li>PRD Creation</li>
                  <li>User Story Writing</li>
                  <li>Product Roadmapping</li>
                  <li>Stakeholder Alignment</li>
                  <li>Agile Methodology</li>
                </ul>
                <div className="service-cert">
                  <span className="cert-badge">3MTT Certified</span>
                </div>
              </div>
            </div>
          </div>

          {/* Portfolio Development Services */}
          <div className="service-category portfolio-services">
            <h2 className="category-title">
              <span className="category-icon">💻</span>
              Portfolio Development Services
            </h2>
            <p className="category-description">
              I create professional, modern portfolios for developers and tech professionals 
              using cutting-edge technologies and best practices.
            </p>
            
            <div className="tools-section">
              <h3>Technologies I Use:</h3>
              <div className="tools-grid">
                {portfolioTools.map((tool, index) => (
                  <div key={index} className="tool-item">
                    <span className="tool-icon">⚡</span>
                    <span>{tool}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="packages-section">
              <h3>Portfolio Packages</h3>
              <div className="packages-grid">
                {servicePackages.map((pkg, index) => (
                  <div key={index} className={`package-card ${index === 1 ? 'featured' : ''}`}>
                    {index === 1 && <div className="featured-badge">Most Popular</div>}
                    <h4>{pkg.name}</h4>
                    <div className="package-price">{pkg.price}</div>
                    <ul className="package-features">
                      {pkg.features.map((feature, fIndex) => (
                        <li key={fIndex}>{feature}</li>
                      ))}
                    </ul>
                    <div className="package-bestfor">
                      <strong>Best for:</strong> {pkg.bestFor}
                    </div>
                    <button className="package-cta">Inquire Now</button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="portfolio-cta">
              <h3>Ready for a Professional Portfolio?</h3>
              <p>Let's discuss your requirements and create something amazing together.</p>
              <a href="/contact" className="cta-button">Start Your Project</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;