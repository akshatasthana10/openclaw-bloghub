import React from 'react';

export default function Hero({ featured }) {
  const stats = [
    { label: 'Practitioner interviews', value: '120+' },
    { label: 'Research briefs shipped', value: '48' },
    { label: 'Community members', value: '32k' }
  ];

  return (
    <section className="hero" aria-label="Hero banner">
      <div className="hero-overlay" />
      <div className="hero-grid">
        <div className="hero-content">
          <p className="eyebrow">AI Insight Magazine</p>
          <h1>Exploring the impact of intelligent systems on real teams.</h1>
          <p className="lead">
            Field notes, research briefings, and operator playbooks so you can ship AI products with clarity and care.
          </p>
          <div className="hero-actions">
            <button type="button" className="primary">Start reading</button>
            <button type="button" className="secondary">Download report →</button>
          </div>
          <div className="hero-stats">
            {stats.map(item => (
              <div className="stat" key={item.label}>
                <span className="value">{item.value}</span>
                <span className="label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {featured && (
          <article className="hero-featured" aria-label="Featured story">
            <img src={featured.image} alt={featured.title} loading="lazy" />
            <div className="hero-card-body">
              <span className="badge">Featured insight</span>
              <h3>{featured.title}</h3>
              <p>{featured.excerpt}</p>
              <div className="article-meta">
                <span>{featured.author || 'Editorial Team'}</span>
                <span>·</span>
                <span>{featured.readTime || '6 min read'}</span>
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
