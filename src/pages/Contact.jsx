import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <div className="container">
        <h1 className="page-title">Get in Touch</h1>
        <p className="page-subtitle">Open to freelance/contract QA + PM opportunities</p>
        
        <div className="contact-container">
          <div className="contact-info">
            <h2>Contact Information</h2>
            
            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div className="contact-details">
                  <h4>Email</h4>
                  <a href="mailto:folaranmititilayo21@gmail.com">
                    folaranmititilayo21@gmail.com
                  </a>
                  <p>Typically respond within 24 hours</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">💼</div>
                <div className="contact-details">
                  <h4>LinkedIn</h4>
                  <a href="https://www.linkedin.com/in/olukotun-titilayo-74a5612b0" target="_blank" rel="noreferrer">
                    linkedin.com/in/olukotun-titilayo-74a5612b0
                  </a>
                  <p>Connect for professional opportunities</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div className="contact-details">
                  <h4>Location</h4>
                  <p>Lagos, Nigeria</p>
                  <p>Available for remote work worldwide</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            <h2>Send a Message</h2>
            <form className="emailjs-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" name="name" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="project">Project Type</label>
                <select id="project" name="project">
                  <option value="">Select a project type</option>
                  <option value="qa-testing">QA Testing</option>
                  <option value="portfolio-dev">Portfolio Development</option>
                  <option value="product-mgmt">Product Management</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea id="message" name="message" rows="5" required></textarea>
              </div>
              
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;