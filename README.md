# Akylbek Ayanat Torekhankyzy — Personal Portfolio

One-page portfolio for a Software Engineering TSIS #01 assignment. Editorial Minimalism style, fully static output, no backend.

## Sections

Home, About, Projects, Achievements, Goals & Interests, Contact — plus a "Technologies" band and footer.

## Languages

English (default), Russian, Kazakh. The switcher sits in the main navigation. Switching updates every visible string, the document title, and the `<html lang>` attribute, and keeps the current scroll position. The choice is remembered in `localStorage`.

## Run locally

```bash
npm install
npm run dev
```

The dev server prints a local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

The static output goes to `dist/` — plain HTML, CSS and JS with no server requirements. Upload the contents of `dist/` to any static host (InfinityFree: upload into `htdocs/`). If the host serves the app from a subfolder, set Vite's `base` option accordingly. `npm run preview` serves the built output locally for a final check.

## Content source of truth

All localized text lives in `src/content.ts`, keyed by language. Facts (education, projects, achievements, contact) must be edited only there, keeping all three languages in sync.

## Accessibility

Semantic landmarks, skip link, visible focus states, keyboard-operable navigation, `prefers-reduced-motion` respected, external links use `rel="noopener noreferrer"`.
