# AGENTS.md

Static dental clinic landing page built with Astro 5, Tailwind CSS v4 (`@tailwindcss/vite`), and TypeScript (`astro/tsconfigs/strict`).

## Commands

- `npm run dev` — start dev server (`localhost:4321`)
- `npm run build` — build static output to `dist/`
- `npm run preview` — preview `dist/` locally
- No linter, formatter, or test runner is configured in `package.json` (`@astrojs/check` is not installed).

## Architecture & Conventions

- **Pages & Layout**: `src/pages/index.astro` (home) and `src/pages/politica-de-privacidade.astro` (renders `src/content/politica-de-privacidade.md`) both wrap content in `src/layouts/Layout.astro`.
- **Header navigation**: `src/components/Header.astro` accepts `links` as a prop. Keep `#section` on `index.astro` and `/#section` on subpages so anchor links resolve back to home.
- **Styling**: Tailwind v4 is configured via `@import "tailwindcss";` and `@theme` in `src/styles/global.css` (no `tailwind.config.*`). Markdown on the privacy page is styled via `.privacy-policy` rules in `src/styles/global.css`.
- **Scroll animations**: `src/layouts/Layout.astro` initializes an `IntersectionObserver` for `.animate-on-scroll`, `.animate-from-left`, `.animate-from-right`, and `.animate-scale` (supports `data-delay` in ms).
- **Language**: UI copy and `<html lang="pt-BR">` are in Portuguese.

## Gotchas

- **Strict CSP**: `src/layouts/Layout.astro` sets `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:;" />`. External assets (Google Fonts, CDNs, embeds) will be blocked unless the CSP is updated. Fonts are bundled locally via `@fontsource/inter`.
- **Sitemap**: `@astrojs/sitemap` is configured in `astro.config.mjs`, which requires `site` to be set in `astro.config.mjs` for sitemap generation on build.
- **Project materials**: `Briefing_Tecnico_Desenvolvedor_Site_Assad_Odontologia.docx` at the repo root contains the client briefing; `src/imagensRaio-x/` holds local X-ray images.
