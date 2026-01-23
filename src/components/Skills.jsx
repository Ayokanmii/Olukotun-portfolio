import React from "react";

function Skills() {
  const pmSkills = [
    "Product Discovery & User Research",
    "Writing PRDs & User Stories",
    "Roadmaps & Product Strategy",
    "Agile / Scrum Methodologies",
    "Stakeholder Communication",
  ];

  const qaSkills = [
    "Web & Mobile App Testing",
    "Functional & Exploratory Testing",
    "Bug Reporting & Regression",
    "Test Case Design & Execution",
  ];

  const tools = ["Jira", "Notion", "Figma", "Google Workspace", "Miro"];

  return (
    <section id="skills" className="section skills">
      <h2>Skills</h2>
      <div className="skills-grid">
        <div>
          <h3>Product Management</h3>
          <ul>
            {pmSkills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        </div>
        <div>
          <h3>QA & Testing</h3>
          <ul>
            {qaSkills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        </div>
      </div>
      <h3>Tools I Use</h3>
      <div className="tools-container">
        {tools.map((tool, i) => (
          <span key={i} className="tool-tag">{tool}</span>
        ))}
      </div>
    </section>
  );
}

export default Skills;