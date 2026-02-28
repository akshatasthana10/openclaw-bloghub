import React from 'react';

export default function Topbar({ name = 'Guest', theme = 'light', onToggleTheme }) {
  const initial = name?.[0]?.toUpperCase() || 'G';
  return (
    <header className="topbar" aria-label="User bar">
      <div className="context">
        <p className="eyebrow">Today&apos;s brief</p>
        <h4>Stories curated for {name}</h4>
      </div>
      <div className="topbar-actions">
        <button className="pill" type="button">Submit story</button>
        <div className="avatar" aria-label="User avatar">{initial}</div>
        <label className="switch" title="Toggle dark mode">
          <input type="checkbox" checked={theme === 'dark'} onChange={onToggleTheme} />
          <span className="slider" />
        </label>
      </div>
    </header>
  );
}
