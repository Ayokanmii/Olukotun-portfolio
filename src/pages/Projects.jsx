import React from "react";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "3MTT Product Management Capstone Project",
      description: "Led product discovery for an edtech mobile app prototype. Conducted user interviews, authored PRD/user stories, built a prioritized roadmap, and performed end-to-end QA testing — identifying critical usability and cross-device issues to refine the MVP.",
      tags: ["Product Discovery", "PRD", "Agile", "QA Testing"],
    },
    {
      title: "Academic Product Management Project",
      description: "Designed and validated a productivity tool concept in a team setting. Focused on market research, stakeholder alignment, writing detailed user stories, and executing functional/regression tests to ensure feature reliability and user satisfaction.",
      tags: ["User Stories", "Roadmapping", "Testing", "Team Collaboration"],
    },
    {
      title: "Case Studies & Product Teardowns",
      description: "Analyzed real-world apps through structured teardowns. Documented pain points, proposed improvements via PRDs, and simulated QA cycles to highlight testing strategies that could enhance product quality and user retention.",
      tags: ["Product Analysis", "Teardowns", "QA Insights"],
    },
  ];

  return (
    <div className="projects-page">
      <div className="container">
        <h1 className="page-title">Projects & Case Studies</h1>
        <p className="page-subtitle">Real-world experience in QA testing and product management</p>
        
        <div className="projects-grid">
          {projects.map((proj, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <h3>{proj.title}</h3>
                <div className="project-number">0{index + 1}</div>
              </div>
              <p className="project-description">{proj.description}</p>
              <div className="project-tags">
                {proj.tags.map((tag, i) => (
                  <span key={i} className="project-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="projects-cta">
          <h3>Want to see more detailed work?</h3>
          <p>Detailed case studies, artifacts, and Notion documentation available upon request.</p>
          <a href="/contact" className="cta-button">Request Case Studies</a>
        </div>
      </div>
    </div>
  );
}

export default Projects;