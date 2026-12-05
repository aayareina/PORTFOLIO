# AGENTS.md — project conventions

## Stack

Vite + React + TypeScript + custom CSS (Tailwind directives available; most styling is plain CSS with design tokens in `src/index.css`). No router, no backend, no Supabase — the site is fully static by design (hosted on InfinityFree).

## Structure

- `src/content.ts` — single source of truth for all localized content (EN / RU / KZ), typed via `Content`. UI copy, nav labels, projects, achievements, contacts.
- `src/i18n.tsx` — language context: current language, persistence to `localStorage`, `<html lang>` + document title updates.
- `src/components/Header.tsx` — sticky header, nav, language switcher, mobile menu, scroll hint.
- `src/components/Sections.tsx` — Home, About, Technologies, Contact.
- `src/components/Projects.tsx` — Projects, Achievements (timeline), Goals.
- `src/index.css` — design tokens + all component styles, mobile breakpoints at 1024/768/480px.

## Conventions

- All user-visible text MUST come from `content.ts` in all three languages. Never hardcode strings in components. When adding a field, add it to `en`, `ru`, and `kz` in the same change.
- Facts are fixed: do not invent skills, dates, awards, features or technologies. Unverified details stay out of the UI.
- Colors: `--color-bg` / `--color-ink` neutral base with the requested violet accent tokens in `src/index.css`.
- Fonts: Fraunces (display) + Inter (body), loaded in `index.html`.
- Respect `prefers-reduced-motion`; animations must be subtle and non-essential.
- External links: `target="_blank"` + `rel="noopener noreferrer"`.
- No placeholder links (`#` as href for dead controls), no fake forms.

## Acceptance criteria (check before finishing)

1. All six sections exist and nav links scroll to them.
2. English loads by default; RU and KZ fully translate all content.
3. Language switch preserves scroll position and updates `<html lang>`.
4. No horizontal overflow at 360 / 768 / 1280 px.
5. Keyboard-reachable controls with visible focus states.
6. No personal photos, no CGI avatar, no private data.
7. `npm run build` passes and output is static-hostable.
