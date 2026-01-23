import React from "react";

function Insights() {
  return (
    <section id="insights" className="section insights">
      <h2>Insights & Thoughts</h2>
      <p>
        Sharing learnings on QA best practices, product discovery in Agile teams, testing strategies for early-stage products, and bridging QA with PM roles.
      </p>
      <div className="insights-teaser">
        <div className="teaser-card">
          <h4>Coming Soon</h4>
          <p>How Structured Testing Accelerates Product Iteration</p>
        </div>
        <div className="teaser-card">
          <h4>Coming Soon</h4>
          <p>Using Miro & Figma for Effective QA + PM Collaboration</p>
        </div>
      </div>
      <p className="coming-soon">Full blog posts will be added here or linked from Notion/LinkedIn.</p>
    </section>
  );
}

export default Insights;