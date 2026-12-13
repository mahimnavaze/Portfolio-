import React, { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLinkClick = () => {
    setDrawerOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary Navigation">
        <a href="#home" className="brand-mark" aria-label="Mahimna Vaze Home">
          <span className="brand-dot" />
          <span className="brand-text">
            MV<span className="accent">.</span>
          </span>
        </a>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            className={`menu-toggle ${drawerOpen ? 'open' : ''}`}
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={drawerOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`mobile-drawer ${drawerOpen ? 'open' : ''}`} aria-hidden={!drawerOpen}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`mobile-link ${activeSection === item.id ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            <span className="mobile-idx">{item.index} /</span> {item.label}
          </a>
        ))}
      </div>
    </header>
  );
}
