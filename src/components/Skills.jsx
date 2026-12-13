import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SkillLogo } from './SkillLogos';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Domains' },
  ...SKILL_CATEGORIES.map((cat) => ({ id: cat.id, label: cat.title })),
];

export default function Skills() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const visibleCategories =
    selectedFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedFilter);

  const populatedCategories = visibleCategories.filter((c) => c.items.length > 0);
  const emptyCategories = visibleCategories.filter((c) => c.items.length === 0);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-index">01 / SKILLS</span>
          <h2 className="section-title">
            Technical <span className="serif-italic">Toolkit</span>
          </h2>
          <p className="section-desc">
            Structured across five core engineering domains &mdash; anchored in programming languages today, with dedicated space reserved for upcoming stacks.
          </p>
        </div>

        {/* Interactive React Filter Pills */}
        <div className="skill-filters reveal" role="tablist" aria-label="Skill categories">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={selectedFilter === option.id}
              className={`filter-btn ${selectedFilter === option.id ? 'active' : ''}`}
              onClick={() => setSelectedFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="skills-stack">
          {/* Populated Domains (Languages: C++, Python, JavaScript) */}
          {populatedCategories.map((category) => (
            <div className="skill-domain reveal visible" key={category.id}>
              <div className="domain-header">
                <div className="domain-title-wrap">
                  <span className="domain-num">{category.number}</span>
                  <h3 className="domain-title">{category.title}</h3>
                </div>
                <span className="domain-count">{category.items.length} Core Languages</span>
              </div>

              <div className="skills-grid">
                {category.items.map((skill) => (
                  <article
                    key={skill.id}
                    className="skill-card"
                    style={{ '--skill-accent': skill.accent }}
                  >
                    <div className="skill-logo-wrap">
                      <SkillLogo type={skill.logo} />
                    </div>
                    <div className="skill-info">
                      <h4>{skill.name}</h4>
                      <p>{skill.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}

          {/* Remaining 4 Sections Left Cleanly Empty */}
          {emptyCategories.length > 0 && (
            <div className="empty-domains-grid">
              {emptyCategories.map((category) => (
                <div
                  className="skill-domain skill-domain-empty reveal visible"
                  key={category.id}
                >
                  <div className="domain-header">
                    <div className="domain-title-wrap">
                      <span className="domain-num">{category.number}</span>
                      <h3 className="domain-title">{category.title}</h3>
                    </div>
                  </div>
                  <div className="empty-slot-box" aria-label={`${category.title} space`} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
