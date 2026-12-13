import React from 'react';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-index">02 / PROJECTS</span>
          <h2 className="section-title">Projects</h2>
        </div>

        {/* Intentionally Empty Architectural Space */}
        <div className="projects-empty-space reveal" aria-label="Empty projects space">
          <span className="corner tl" aria-hidden="true" />
          <span className="corner tr" aria-hidden="true" />
          <span className="corner bl" aria-hidden="true" />
          <span className="corner br" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
