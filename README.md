# Aria Vale — Interactive Portfolio Template

A single-page, visually rich portfolio template built with vanilla HTML, CSS, and JavaScript. This page includes a dynamic particle background, reveal-on-scroll sections, animated skill bars, and responsive behavior for desktop and mobile.

## Features

- Full-screen animated canvas scene with interactive cursor-influenced particles.
- Sticky/accessible navigation and smooth section transitions.
- Project cards, about section, skills visualization, and contact form.
- Accessible baseline styling and reduced-motion support.
- Vercel deployment ready.

## Structure

- `index.html` — Markup for the entire one-page experience.
- `styles.css` — Visual system, gradients, cards, animations, and responsive layout.
- `script.js` — Particle simulation, section reveal observer, interactive menu behavior.
- `vercel.json` — Static deployment config.
- `README.md` — Project overview and usage.

## Run locally

1. Open the folder in a terminal.
2. Run a static server.

Examples:

```bash
npx serve .
```

or

```bash
python3 -m http.server
```

Then open `http://localhost:3000` or the URL shown by your server.

## Deploy to Vercel

1. Install the Vercel CLI if needed.

```bash
npm i -g vercel
```

2. Run from this directory.

```bash
vercel
```

3. For production deploy:

```bash
vercel --prod
```

## Notes

- If a user prefers reduced motion, animations are intentionally toned down automatically.
- This template is intentionally static and framework-agnostic.
