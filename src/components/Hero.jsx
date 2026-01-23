import React from "react";

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>Olukotun Titilayo</h1>
        <p className="subtitle">QA Engineer • Product Management Enthusiast</p>
        <p className="hero-summary">
          Delivering pixel-perfect quality through structured testing and strategic product insight. 
          1–2 years building reliable web/mobile experiences — ready for freelance, contract, or full-time roles.
        </p>
        <div className="hero-buttons">
          <a href="https://www.linkedin.com/in/olukotun-titilayo-74a5612b0" target="_blank" rel="noreferrer" className="btn primary">LinkedIn</a>
          <a href="#projects" className="btn secondary">View Work</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;