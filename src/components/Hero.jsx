import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubLogo, LinkedInLogo } from './SkillLogos';

const ZIGZAG_SKILLS = [
  { label: 'C++', x: 64, y: 40, side: 'right' },
  { label: 'Python', x: 276, y: 78, side: 'left' },
  { label: 'JavaScript', x: 64, y: 116, side: 'right' },
  { label: 'DSA', x: 276, y: 154, side: 'left' },
  { label: 'OOP', x: 64, y: 192, side: 'right' },
  { label: 'Git & CLI', x: 276, y: 230, side: 'left' },
  { label: 'Web Dev', x: 64, y: 268, side: 'right' },
  { label: 'Databases', x: 276, y: 306, side: 'left' },
];

const ZIGZAG_PATH_D = ZIGZAG_SKILLS.map(
  (pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`
).join(' ');

export default function Hero() {
  const pathRef = useRef(null);
  const rafRef = useRef(null);

  const [pathLength, setPathLength] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [dotPos, setDotPos] = useState({
    x: ZIGZAG_SKILLS[0].x,
    y: ZIGZAG_SKILLS[0].y,
  });

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const triggerZigZag = () => {
    if (!pathRef.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const total = pathRef.current.getTotalLength();
    setPathLength(total);
    setHasCompleted(false);
    setIsAnimating(true);
    setProgress(0);

    const duration = 3400; // ms for full zig-zag sweep
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-in-out cubic
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const pt = pathRef.current.getPointAtLength(eased * total);
      setDotPos({ x: pt.x, y: pt.y });
      setProgress(eased);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setIsAnimating(false);
        setHasCompleted(true);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  // Approximate progress threshold per node along equal-ish zig-zag segments
  const completedCount = ZIGZAG_SKILLS.filter((_, idx) => {
    const threshold = idx / (ZIGZAG_SKILLS.length - 1);
    return progress >= threshold - 0.015 && (isAnimating || hasCompleted || idx === 0 && progress > 0);
  }).length;

  return (
    <section id="home" className="section hero-section">
      <div className="container hero-grid">
        <div className="hero-content reveal visible">
          <h1 className="hero-title">
            <span className="hero-kicker">Hello, I&rsquo;m</span>
            <span className="hero-name">
              {PROFILE.firstName} <span className="serif-italic">{PROFILE.lastName}</span>
            </span>
          </h1>

          <p className="hero-subtitle">{PROFILE.headline}</p>

          <div className="hero-cta">
            <a href="#skills" className="btn btn-primary">
              <span>Explore Skills</span>
              <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in Touch
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
              aria-label="GitHub account"
            >
              <GitHubLogo />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
              aria-label="LinkedIn account"
            >
              <LinkedInLogo />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Tap-to-Animate Neon Zig-Zag Software Skills Path */}
        <div className="hero-visual reveal visible">
          <button
            type="button"
            className={`zigzag-panel ${isAnimating ? 'running' : ''} ${hasCompleted ? 'completed' : ''}`}
            onClick={triggerZigZag}
            aria-label="Tap to animate neon dot along software skills path"
          >
            <div className="zigzag-header">
              <span className="zigzag-hint">
                {isAnimating
                  ? 'Tracing skill path...'
                  : hasCompleted
                  ? 'All core skills completed — tap to replay'
                  : 'Tap anywhere here to launch neon dot'}
              </span>
              <span className="zigzag-counter">
                {hasCompleted ? ZIGZAG_SKILLS.length : completedCount}/{ZIGZAG_SKILLS.length}
              </span>
            </div>

            <svg viewBox="0 0 340 346" className="zigzag-svg" aria-hidden="true">
              <defs>
                <filter id="neonGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="4.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="neonTrailGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00f5d4" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#00f5d4" />
                </linearGradient>
              </defs>

              {/* Base dormant zig-zag track */}
              <path
                ref={pathRef}
                d={ZIGZAG_PATH_D}
                className="zigzag-track"
                fill="none"
              />

              {/* Illuminated neon trail */}
              {pathLength > 0 && (
                <path
                  d={ZIGZAG_PATH_D}
                  className="zigzag-neon-trail"
                  fill="none"
                  stroke="url(#neonTrailGrad)"
                  strokeDasharray={pathLength}
                  strokeDashoffset={pathLength * (1 - progress)}
                  filter="url(#neonGlow)"
                />
              )}

              {/* Skill Milestone Nodes */}
              {ZIGZAG_SKILLS.map((skill, idx) => {
                const threshold = idx / (ZIGZAG_SKILLS.length - 1);
                const isLit =
                  hasCompleted ||
                  (progress > 0 && progress >= threshold - 0.015);
                const labelX = skill.side === 'right' ? skill.x + 18 : skill.x - 18;
                const textAnchor = skill.side === 'right' ? 'start' : 'end';

                return (
                  <g key={skill.label} className={`zigzag-node-group ${isLit ? 'lit' : ''}`}>
                    <circle
                      cx={skill.x}
                      cy={skill.y}
                      r={isLit ? 11 : 7}
                      className="zigzag-node-ring"
                    />
                    <circle
                      cx={skill.x}
                      cy={skill.y}
                      r={isLit ? 5.5 : 4}
                      className="zigzag-node-core"
                    />
                    <text
                      x={labelX}
                      y={skill.y + 4}
                      textAnchor={textAnchor}
                      className="zigzag-node-label"
                    >
                      {skill.label}
                    </text>
                  </g>
                );
              })}

              {/* Moving Neon Dot */}
              <g
                className="neon-dot-group"
                transform={`translate(${dotPos.x}, ${dotPos.y})`}
                filter="url(#neonGlow)"
              >
                <circle r="13" className="neon-dot-aura" />
                <circle r="5.5" className="neon-dot-core" />
              </g>
            </svg>
          </button>

          <div className="floating-orbit" aria-hidden="true" />
        </div>
      </div>

      <a href="#skills" className="scroll-cue" aria-label="Scroll to Skills">
        <span className="scroll-line" />
        <span className="scroll-label">SCROLL</span>
      </a>
    </section>
  );
}
