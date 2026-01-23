import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">
      <div className="container">
        <h1 className="page-title">About Me</h1>
        <p className="page-subtitle">Professional QA Engineer & Product Specialist</p>
        
        <div className="about-content">
          <div className="about-section">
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
              Currently open to freelance/contract opportunities in QA, technical product support, or junior PM roles — especially remote or Lagos-based teams.
            </p>
          </div>
          
          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-icon">🧪</div>
              <h3>QA Testing</h3>
              <ul>
                <li>Manual Testing (Functional, Regression)</li>
                <li>Cross-browser Compatibility</li>
                <li>Bug Reporting & Documentation</li>
                <li>Test Case Creation</li>
              </ul>
            </div>
            
            <div className="skill-card">
              <div className="skill-icon">📊</div>
              <h3>Product Management</h3>
              <ul>
                <li>PRD Creation</li>
                <li>User Story Writing</li>
                <li>Roadmap Prioritization</li>
                <li>Stakeholder Alignment</li>
              </ul>
            </div>
            
            <div className="skill-card">
              <div className="skill-icon">🛠️</div>
              <h3>Tools & Platforms</h3>
              <ul>
                <li>uTest / TesterWork</li>
                <li>Jira / Trello</li>
                <li>Figma / Miro</li>
                <li>Git / GitHub</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;