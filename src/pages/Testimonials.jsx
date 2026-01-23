import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Tech Startup Founder",
      role: "Lagos-based Fintech",
      content: "Titilayo's testing caught critical payment gateway bugs we had missed. Her detailed reports saved us weeks of rework and potential customer complaints.",
      rating: 5,
      project: "Fintech Mobile App"
    },
    {
      id: 2,
      name: "E-commerce Manager",
      role: "Online Retail Store",
      content: "The portfolio Titilayo created for our lead developer was stunning. It perfectly showcased his skills and helped us secure a major client contract.",
      rating: 5,
      project: "Developer Portfolio"
    },
    {
      id: 3,
      name: "Product Manager",
      role: "SaaS Company",
      content: "Working with Titilayo was a game-changer. Her product management insights combined with thorough testing significantly improved our release quality.",
      rating: 5,
      project: "SaaS Dashboard"
    },
    {
      id: 4,
      name: "Freelance Developer",
      role: "Full-stack Developer",
      content: "My portfolio designed by Titilayo got me 3 job offers in 2 weeks. The design is professional, modern, and perfectly represents my skills.",
      rating: 5,
      project: "Personal Portfolio"
    }
  ];

  return (
    <div className="testimonials-page">
      <section className="testimonials-hero">
        <div className="container">
          <h1 className="page-title">Client Testimonials</h1>
          <p className="page-subtitle">What clients say about my testing services and portfolio development</p>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-rating">
                  {'★'.repeat(testimonial.rating)}
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
                <div className="testimonial-project">
                  <span className="project-tag">Project:</span>
                  <span>{testimonial.project}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="testimonials-cta">
            <h3>Become My Next Success Story</h3>
            <p>Let's work together to ensure your project's quality or create your perfect portfolio.</p>
            <a href="/contact" className="cta-button">Start Working Together</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;