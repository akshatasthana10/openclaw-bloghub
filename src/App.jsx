import React, { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import Hero from './components/Hero.jsx';
import SearchBar from './components/SearchBar.jsx';
import './styles.css';

const FALLBACK_POSTS = [
  {
    id: 1,
    title: 'The Rise of AI Assistants',
    excerpt: 'How conversational AI is changing everyday workflows and decision making across creative and operations teams.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    tags: ['AI', 'Future', 'Productivity'],
    author: 'Akshat Verma',
    readTime: '7 min read',
    date: 'Feb 22, 2026'
  },
  {
    id: 2,
    title: 'Ethics in AI Systems',
    excerpt: 'Bias, transparency, and accountability frameworks for modern AI deployments inside regulated industries.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    tags: ['Ethics', 'Governance'],
    author: 'Leila Rao',
    readTime: '5 min read',
    date: 'Feb 18, 2026'
  },
  {
    id: 3,
    title: 'AI and Healthcare',
    excerpt: 'From diagnosis support to personalized medicine: what clinical teams need from trustworthy AI.',
    image: 'https://images.unsplash.com/photo-1504814532849-cff240bbc503?auto=format&fit=crop&w=1200&q=80',
    tags: ['Healthcare', 'Data'],
    author: 'Dr. Sanaa Idris',
    readTime: '9 min read',
    date: 'Feb 12, 2026'
  },
  {
    id: 4,
    title: 'Design Systems for Intelligent Products',
    excerpt: 'Practical guidance for merging design systems with AI copilots without breaking UX consistency.',
    image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80',
    tags: ['Design', 'Product'],
    author: 'Jessie Khurana',
    readTime: '6 min read',
    date: 'Feb 9, 2026'
  },
  {
    id: 5,
    title: 'Infrastructure for Generative AI at Scale',
    excerpt: 'Pipelines, observability, and cost-control practices powering resilient generative AI stacks.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    tags: ['Engineering', 'MLOps'],
    author: 'Kai Johnson',
    readTime: '11 min read',
    date: 'Feb 4, 2026'
  },
  {
    id: 6,
    title: 'Human-in-the-loop Guardrails',
    excerpt: 'Real stories from teams pairing human review with automated evaluations for higher accuracy.',
    image: 'https://images.unsplash.com/photo-1478358161113-b0e11994a36b?auto=format&fit=crop&w=1200&q=80',
    tags: ['Policy', 'Trust'],
    author: 'Maya Flores',
    readTime: '8 min read',
    date: 'Jan 30, 2026'
  },
  {
    id: 7,
    title: 'AI + Climate: Modeling for Resilience',
    excerpt: 'Using foundation models to monitor emissions, predict risk, and build resilient cities.',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
    tags: ['Climate', 'Research'],
    author: 'Noah Choi',
    readTime: '10 min read',
    date: 'Jan 26, 2026'
  },
  {
    id: 8,
    title: 'Building AI literacy inside organizations',
    excerpt: 'Playbooks for enabling every team member to partner with AI responsibly and confidently.',
    image: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80',
    tags: ['Culture', 'Leadership'],
    author: 'Priya Mathews',
    readTime: '4 min read',
    date: 'Jan 18, 2026'
  }
];

const CATEGORY_TRACKS = [
  { label: 'Product strategy', count: 42 },
  { label: 'Responsible AI', count: 31 },
  { label: 'Research notes', count: 18 },
  { label: 'Healthcare', count: 24 },
  { label: 'Climate tech', count: 15 },
  { label: 'Engineering', count: 36 },
  { label: 'Creative tools', count: 21 },
  { label: 'Policy & trust', count: 17 }
];

const EDITORIAL_SERIES = [
  {
    title: 'Signals from the Frontier',
    summary: 'Weekly dispatch decoding model releases, funding rounds, and technical breakthroughs.',
    badge: 'Newsroom',
    color: '#fdf2f8'
  },
  {
    title: 'Applied AI Playbooks',
    summary: 'Step-by-step guides for shipping copilots across product, ops, and design teams.',
    badge: 'Playbook',
    color: '#ecfdf5'
  },
  {
    title: 'Leaders in Conversation',
    summary: 'Candid interviews with builders shaping ethical, human-centered AI.',
    badge: 'Interview',
    color: '#eff6ff'
  }
];

const QUICK_LINKS = [
  { label: '🗓 Editorial calendar', href: '#', description: 'See what we are publishing next' },
  { label: '🎧 Podcast: Systems Thinking', href: '#', description: 'Episode 48 with Lina Rodríguez' },
  { label: '🗂 Resources library', href: '#', description: 'Research decks & workshop kits' }
];

const TIMELINE = [
  { date: 'Mar 12', title: 'AI & Healthcare virtual summit', meta: 'Live discussion with Mayo Clinic' },
  { date: 'Mar 06', title: 'Benchmarking Retrieval Agents', meta: 'New report dropping in Research notes' },
  { date: 'Mar 01', title: 'Designing assistive copilots', meta: 'Workshop replay now available' }
];

function App() {
  const [name, setName] = useState('Guest');
  const [posts, setPosts] = useState(FALLBACK_POSTS);
  const [query, setQuery] = useState('');
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem('theme') || 'light';
  });
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    if (stored) {
      setTheme(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    fetch('/user.json')
      .then(res => (res.ok ? res.json() : Promise.reject()))
      .then(data => { if (data?.name) setName(data.name); })
      .catch(() => setName('Guest'));

    fetch('/posts.json')
      .then(res => (res.ok ? res.json() : Promise.reject()))
      .then(data => { if (Array.isArray(data) && data.length) setPosts(data); })
      .catch(() => setPosts(FALLBACK_POSTS));
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    if (!q) return posts;
    return posts.filter(p => {
      const inTitle = p.title?.toLowerCase().includes(q);
      const inExcerpt = p.excerpt?.toLowerCase().includes(q);
      const inTags = (p.tags || []).join(' ').toLowerCase().includes(q);
      return inTitle || inExcerpt || inTags;
    });
  }, [posts, query]);

  const featuredPost = filtered[0] || posts[0];
  const remainingPosts = filtered.slice(1);

  return (
    <div className={`app-shell ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar collapsed={isSidebarCollapsed} onToggle={() => setSidebarCollapsed(prev => !prev)} />
      <div className="main-column">
        <Topbar name={name} theme={theme} onToggleTheme={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')} />
        <div className="main-scroll">
          <Hero featured={featuredPost} />

          <section className="section">
            <div className="section-header">
              <div>
                <p className="eyebrow">Curated tracks</p>
                <h2>Choose a lens to explore AI</h2>
              </div>
              <button className="ghost-btn" type="button">Browse all categories →</button>
            </div>
            <div className="topics-rail">
              {CATEGORY_TRACKS.map(track => (
                <button key={track.label} className="topic-pill" type="button">
                  <span>{track.label}</span>
                  <span className="count">{track.count} posts</span>
                </button>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section-header">
              <div>
                <p className="eyebrow">Latest analysis</p>
                <h2>In-depth reporting & guides</h2>
              </div>
              <div className="section-tools">
                <SearchBar query={query} onQuery={setQuery} />
              </div>
            </div>
            <div className="articles-grid">
              {remainingPosts.map(post => (
                <article className="article-card" key={post.id}>
                  <div className="article-media">
                    <img src={post.image} alt={post.title} loading="lazy" />
                    <span className="badge">{post.tags?.[0] || 'Insight'}</span>
                  </div>
                  <div className="article-body">
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className="article-meta">
                      <span>{post.author || 'Editorial Team'}</span>
                      <span>·</span>
                      <span>{post.readTime || '6 min read'}</span>
                    </div>
                    <div className="tags">
                      {post.tags?.map(tag => (
                        <span className="tag" key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section two-column">
            <div>
              <div className="section-header">
                <div>
                  <p className="eyebrow">Series</p>
                  <h2>Editorial programs & recurring drops</h2>
                </div>
              </div>
              <div className="series-grid">
                {EDITORIAL_SERIES.map(series => (
                  <article className="series-card" key={series.title} style={{ background: series.color }}>
                    <span className="badge soft">{series.badge}</span>
                    <h3>{series.title}</h3>
                    <p>{series.summary}</p>
                    <button type="button" className="text-link">Dive in →</button>
                  </article>
                ))}
              </div>
            </div>

            <aside className="mag-sidebar">
              <div className="newsletter-card">
                <p className="eyebrow">The Pulse</p>
                <h3>Every Friday: An email briefing for operators</h3>
                <p>Blueprints, benchmarks, and the three shifts to watch next week.</p>
                <form className="newsletter-form">
                  <input type="email" placeholder="work email" aria-label="Email" required />
                  <button type="submit">Subscribe</button>
                </form>
                <small>No spam. Opt out anytime.</small>
              </div>

              <div className="timeline">
                <h4>What’s coming</h4>
                <ul>
                  {TIMELINE.map(item => (
                    <li key={item.title}>
                      <span className="date-chip">{item.date}</span>
                      <div>
                        <p className="title">{item.title}</p>
                        <p className="meta">{item.meta}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="quick-links">
                <h4>Deep dives</h4>
                <ul>
                  {QUICK_LINKS.map(link => (
                    <li key={link.label}>
                      <a href={link.href}>
                        <span>{link.label}</span>
                        <p>{link.description}</p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
