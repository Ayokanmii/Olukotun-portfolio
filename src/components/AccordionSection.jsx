import React from "react";

function AccordionSection({ title, children, isOpen, toggle }) {
  return (
    <div className={`accordion-item ${isOpen ? "open" : ""}`}>
      <button className="accordion-header" onClick={toggle}>
        <h2>{title}</h2>
        <span className="icon">{isOpen ? "−" : "+"}</span>
      </button>
      <div className="accordion-content">
        {children}
      </div>
    </div>
  );
}

export default AccordionSection;