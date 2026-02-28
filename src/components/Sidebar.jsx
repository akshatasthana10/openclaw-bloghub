import React from 'react';

const links = [
  { label: 'Home', target: '.hero', icon: '🏠' },
  { label: 'Insights', target: '.articles-grid', icon: '🧠' },
  { label: 'Series', target: '.series-grid', icon: '📚' },
  { label: 'Newsletter', target: '.newsletter-card', icon: '✉️' }
];

export default function Sidebar({ collapsed = false, onToggle }) {
  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`} aria-label="Site navigation">
      <div>
        <div className="brand-row">
          <div className="brand-icon">AI</div>
          {!collapsed && (
            <div>
              <div className="brand">AI Insight</div>
              <p className="sidebar-copy">Stories, research, and tooling notes for modern AI builders.</p>
            </div>
          )}
        </div>
        <button className="collapse-btn" type="button" onClick={onToggle} aria-label="Toggle sidebar">
          {collapsed ? '→' : '←'}
        </button>
        <nav>
          <ul>
            {links.map(link => (
              <li key={link.label}>
                <button className="nav-item" type="button" onClick={() => scrollTo(link.target)}>
                  <span className="icon" aria-hidden="true">{link.icon}</span>
                  {!collapsed && <span>{link.label}</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <footer className="sidebar-footer">
        {!collapsed && <p>Follow along</p>}
        <div className="socials">
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">X</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
          <a href="mailto:hello@example.com" aria-label="Email">✉️</a>
        </div>
      </footer>
    </aside>
  );
}
