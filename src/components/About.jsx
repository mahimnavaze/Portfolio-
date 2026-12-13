import React, { useState } from 'react';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';

export default function About() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: (-y * 8).toFixed(2), ry: (x * 8).toFixed(2) });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-index">03 / ABOUT</span>
          <h2 className="section-title">
            Behind the <span className="serif-italic">Code</span>
          </h2>
        </div>

        <div className="about-grid">
          <div
            className="about-card-monogram reveal"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="monogram-frame"
              style={{
                transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <div className="identity-stack">
                <span className="identity-first">{PROFILE.firstName}</span>
                <span className="identity-last">{PROFILE.lastName}</span>
              </div>
              <div className="monogram-meta">
                <span>B.TECH &bull; COMPUTER SCIENCE</span>
              </div>
            </div>
          </div>

          <div className="about-content reveal">
            <p className="about-lead">{ABOUT_CONTENT.lead}</p>
            {ABOUT_CONTENT.paragraphs.map((text, idx) => (
              <p className="about-body" key={idx}>
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
