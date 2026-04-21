# BoostMania — Premium Discord Services

A production-ready React + Vite landing page combining the ambient dark aesthetic
of BoostMania with the cleaner card layout of DiscordPlug, plus Framer Motion
scroll animations, a sticky parallax phone mockup, staggered reveals, and a
floating chat widget.

## 🚀 Quick start

```bash
npm install
npm run dev       # local dev server on http://localhost:5173
npm run build     # production build to ./dist
npm run preview   # preview the production build
```

## 📦 Deploy to Netlify

Three options:

### 1. Drag & drop (easiest)
1. Run `npm install && npm run build`
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the generated `dist/` folder

### 2. Git-based deploy
1. Push this folder to a GitHub repo
2. In Netlify, click "Add new site → Import from Git"
3. Netlify auto-detects `netlify.toml` — just click Deploy

### 3. Netlify CLI
```bash
npm install -g netlify-cli
netlify deploy --prod
```

The included `netlify.toml` and `public/_redirects` are pre-configured for SPA
routing.

## 🗂 Project structure

```
boostmania/
├── index.html
├── netlify.toml              # Netlify build config
├── package.json
├── vite.config.js
├── public/
│   ├── _redirects            # SPA fallback
│   └── favicon.svg
└── src/
    ├── main.jsx              # React entry
    ├── App.jsx               # Page composition
    ├── styles/
    │   └── index.css         # Global tokens, buttons, typography
    └── components/
        ├── Navbar.jsx/css    # Scroll-aware nav + mobile drawer
        ├── Hero.jsx/css      # Canvas starfield + staggered reveal
        ├── Marquee.jsx/css   # Infinite horizontal scroll
        ├── HowWeDoIt.jsx/css # Sticky phone + feature reveals
        ├── Products.jsx/css  # Filterable card grid
        ├── Features.jsx/css  # Premium feature blocks
        ├── FAQ.jsx/css       # Animated accordion
        ├── Reviews.jsx/css   # Draggable review carousel
        ├── Articles.jsx/css  # Blog teaser grid
        ├── SupportCTA.jsx/css# Glow-lit CTA block
        ├── Footer.jsx/css    # Multi-column footer
        └── ChatWidget.jsx/css# Floating support chat
```

## 🎨 Design system

All design tokens live in `src/styles/index.css` as CSS variables:

- `--bg-base`, `--bg-card`, `--bg-card-hover` — background layers
- `--purple-main`, `--purple-bright`, `--purple-dark` — brand accents
- `--text-main`, `--text-muted`, `--text-dim` — typography
- `--radius-sm` … `--radius-pill` — corner radii
- `--font-sans` (Inter) + `--font-display` (Space Grotesk)

Change any of those and the whole site re-themes.

## ✨ Animation highlights

- **Hero** — canvas-based twinkling starfield with upward drift + staggered
  blur-in text reveal
- **How We Do It** — `position: sticky` phone mockup that stays pinned while
  feature rows scroll past and reveal in from the left; scroll-linked rotation
  using `useScroll` + `useTransform`
- **Products** — layout-animated grid with filter tabs; cards lift on hover
  with an inner glow
- **FAQ** — height-animated accordion with a rotating `+` that morphs into `×`
- **Reviews** — horizontal drag scroller with snap points
- **Chat widget** — appears after scroll, pulse ring, animated icon swap

## 🧩 Customization tips

- **Products** — edit the `PRODUCTS` array in `src/components/Products.jsx`
- **FAQ questions** — `QUESTIONS` array in `src/components/FAQ.jsx`
- **Reviews** — `REVIEWS` array in `src/components/Reviews.jsx`
- **Brand name / logo** — search for `BoostMania` across the project
- **Colors** — change CSS variables in `src/styles/index.css`

## 📝 License

Based on the original HTML designs you provided. Customize freely.
