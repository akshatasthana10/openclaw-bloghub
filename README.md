# Bloghub

A modern editorial-style React + Vite blog shell showcasing AI-focused stories, curated tracks, and editorial series.

## Features

- **Collapsible sidebar** with icon-only rail, smooth transitions, and quick-follow links.
- **Glassmorphism layout** powered by Space Grotesk/Inter, gradient hero, and card grid aesthetics.
- **Featured hero** highlights one story with stats, CTAs, and quick metrics.
- **Category rail**: topic pills for Product Strategy, Responsible AI, and more.
- **Search-driven article grid** filtering by title, excerpt, or tags (live client-side search).
- **Editorial series + newsletter** modules, upcoming timeline, and resource quick links.
- **Dark-mode toggle** with localStorage persistence.
- **Data fallbacks** + `/public/posts.json` for realistic blog entries.

## Getting Started

```bash
cd Generated/Bloghub
npm install
npm run dev
```

Visit `http://localhost:5173` (default Vite port).

## Build & Preview

```bash
npm run build
npm run preview
```

## File Structure

```
Bloghub/
├── public/
│   ├── posts.json        # Mock post data
│   └── user.json         # Optional user profile data
├── src/
│   ├── App.jsx           # Main layout + sections
│   ├── components/       # Sidebar, Topbar, Hero, SearchBar
│   ├── styles.css        # Global + component styles
│   └── main.jsx          # Vite entry
├── package.json
└── README.md (this file)
```

## Customization Ideas

- Update `public/posts.json` with real CMS/API data.
- Hook newsletter form to your marketing platform.
- Swap hero stats/cards for your own KPIs.
- Add router/view pages per category.

## License

Unlicensed sample project. Feel free to adapt for personal or internal use.
