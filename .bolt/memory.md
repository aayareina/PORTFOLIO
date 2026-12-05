# Project memory

## Product intent & audience

- Personal portfolio site for Ayanat Torekhankyzy, a 3rd-year Information Systems student at KBTU (Kazakhstan-British Technical University), aspiring game designer.
- Audience: prospective employers, academia, and the game industry; trilingual (EN default, RU, KZ).
- Builds to fully static files (`dist/`), compatible with static hosting (e.g., InfinityFree); not yet deployed.
- Six sections: Home/hero, About, Projects, Technologies, Achievements, Contact (+ Goals content within sections).

## Brand personality & voice

- Professional, honest, restrained — no exaggeration of credentials or project scope (AI-assisted projects labeled as such; only actual contribution stated).
- Award precision preserved across locales: "Diploma Recipient of I Degree" ≠ "1st place"; regional vs. international status kept.
- First-person, humble, factual tone — no invented features, grades, certificates, dates, or private info.

## Visual design & UX direction

- Custom CSS tokens in `src/index.css` (styles largely hand-rolled, Tailwind available); breakpoints 1024/768/480px; tested targets 360/768/1280px (plus 375/768/1440px for hero), no horizontal overflow.
- Header: text-only — owner's name + translated "Portfolio"/"Портфолио" label aligned left; a small circular avatar in the header was a misunderstanding and was removed (ProfileAvatar component deleted); no empty gap allowed.
- Hero: large "A" replaced by owner photo at `/images/profile.jpg` inside the existing 15rem circular frame — frame shape, size, position, ring, shadow, and entrance animation unchanged; photo uses object-fit cover, object-position center top, width/height attrs, loading="eager", decoding="async"; onError fallback = frame with violet tint `var(--color-accent-tint)`, no broken-image icon.
- Photo alt text translated in i18n: "Portrait photo of the site owner" / "Портретное фото владельца сайта" / "Сайт иесінің портреттік фотосы".
- No portrait CGI/stock imagery; photo must be the user's own file, never a stock/generated placeholder or base64 embed.
- Achievements as numbered timeline — no trophy graphics. Project cards show "Team / Individual" and "In progress" badges; demo link labeled "View Demo".
- Interactions: restrained scroll-spy nav; scroll position preserved across language switches; no browser-behavior hijacking.
- Accessibility: keyboard-reachable nav and language controls, visible focus, skip link, reduced-motion support, accessible mobile menu, visually and programmatically indicated current language.
- i18n: `src/content.ts` single source of truth for EN/RU/KZ; `src/i18n.tsx` context handles persistence, `<html lang>` (kk for Kazakh, label "KZ"), document title.
- UX rule: no dead buttons, fake forms, or placeholder `#` links; no empty gaps or orphaned margins where removed elements were.

## Decisions, constraints & rationale

- Framework: vite-react (environment constraint vs. implied vanilla); no extra UI/icon packages beyond lucide-react; `@/` path alias.
- Combined "Technologies used across my academic projects" section (Angular, TypeScript, HTML, CSS, JavaScript, Java, SQL) — list unchanged; per-project technology implications not stated.
- Course abbreviations replaced with full names in all three locales (user decision, superseding the earlier "keep abbreviations" rule):
  - PP1 → Programming Principles 1 / Принципы программирования 1 / Бағдарламалау принциптері 1
  - PP2 → Programming Principles 2 / Принципы программирования 2 / Бағдарламалау принциптері 2
  - ADS → Algorithms and Data Structures / Алгоритмы и структуры данных / Алгоритмдер және деректер құрылымдары
  - OOP → Object-Oriented Programming / Объектно-ориентированное программирование / Объектіге бағытталған бағдарламалау
- Abbreviation footnote under the course list removed entirely (all locales, translation keys deleted); Huawei-based courses, Operating Systems, IT Infrastructure and Computer Networks left unchanged.
- Technologies-section note ("Общий список по учебным проектам…") and its EN/KZ versions removed; heading and list unchanged. Note-specific CSS was shared with other sections, so shared classes retained.
- Projects: Hotel Booking (team, in progress, AI-assisted, contribution = frontend-backend integration + analytics) and Smart Campus Booking (individual, in progress, AI-assisted, exact TeleportHQ demo URL).
- Only contact channel: GitHub `https://github.com/aayareina`; all other personal data (email, phone, address, birth date, student ID) excluded.
- Competition names kept in original language across locales; only supplied years (2017, 2020) shown.
- String/content edits are scoped tightly: no layout, styles, colors, routing, language switcher, or dependency changes.
- README.md and AGENTS.md document run/build/deploy and structure.

## Open questions & assumptions

- Two achievement years missing (items 1 and 3) — omitted rather than guessed; may need verification.
- Smart Campus demo URL is a TeleportHQ preview — functionality unverified; confirm before submission.
- `/images/profile.jpg` assumed present in build output; visual rendering at 375/768/1440px and fallback behavior verified only via typecheck/build/lint, not in a browser — flagged for user verification (including fallback via temporarily renaming the file).
- Language switcher label "KZ" vs ISO `kk` is intentional; confirm acceptable to user.
- Full course names on 375px screens: wrapping enabled, no truncation — verified only via build/lint, not visually in a browser; browser console check still pending.