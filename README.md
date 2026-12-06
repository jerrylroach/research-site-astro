# research-site-astro

A content-driven [Astro](https://astro.build) template for an independent researcher or academic: home, about, a filterable publications list with per-entry BibTeX, projects, MDX notes, contact, RSS, sitemap and dark mode.

**All content is fictional placeholder data** (a made-up researcher, "Wren Halloway", and invented papers). Replace it with your own.

| Light | Dark, filtered |
| --- | --- |
| ![Home, light](docs/screenshots/home-light.png) | ![Publications filtered by tag, dark](docs/screenshots/publications-filtered.png) |

![Notes post](docs/screenshots/post.png)

## Quickstart (under 2 minutes)

```sh
git clone <your-fork-url> my-site && cd my-site
npm install
npm run dev          # http://localhost:4321
```

Then:

1. Edit `src/site.ts` (name, role, email, links, nav).
2. Replace files in `src/content/publications/` (`*.json`), `projects/` (`*.md`) and `blog/` (`*.md` or `*.mdx`). A typo in front matter fails the build with a clear Zod message.
3. Edit the hero text in `src/pages/index.astro` and `src/pages/about.astro`.

Requires Node 20+ (`.nvmrc` pins 22).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run check` | `astro check` (types, content schema) |
| `npm test` | Vitest: schema, BibTeX and a real production-build check |
| `npm run build` | Static build to `dist/` |
| `npm run screenshots` | Playwright (system Chrome) screenshots into `docs/screenshots` |
| `npm run lighthouse` | Lighthouse on four key pages; fails below 95 |

## Content model

Defined in `src/schemas.ts` and wired in `src/content.config.ts`.

- **publications**: title, authors, year, venue, `type` (journal, conference, preprint, book-chapter, thesis, report), kebab-case `tags`, abstract, optional DOI / url / pages / `featured`.
- **projects**: title, summary, status, start/end year (end must not precede start), tags, links.
- **blog**: title, description (max 200), `pubDate`, tags, `draft` (drafts are excluded from pages, RSS and sitemap).

BibTeX is generated at build time (`src/lib/bibtex.ts`) to `/bibtex/<id>.bib` and `/bibtex/all.bib`.

## Deploy to GitHub Pages

Push to `main` and enable Pages with source "GitHub Actions" in repository settings. `.github/workflows/deploy.yml` sets `SITE_URL` and `BASE_PATH` from the repository, so project pages work without edits. For a custom domain, set `SITE_URL` there and `BASE_PATH` to `/`. CI (`ci.yml`) runs check, tests and build on every push and pull request.

## Design decisions

- **No web fonts.** A system serif (Iowan Old Style / Palatino / Georgia) carries headings and body; a system monospace carries metadata, navigation and labels. This keeps first paint instant, avoids a third-party request, and the serif/mono pairing gives a notebook feel instead of a generic sans template.
- **Tokens first.** Colour, a fluid 1.25-ratio type scale, and a 4px-based spacing scale are CSS custom properties in `src/styles/global.css`. Dark mode only redefines colour tokens.
- **"Tideline paper" palette.** Warm paper and ink, marsh teal for actions, rust only for small marks (years, section numbers, current page). Text and accent pairs were chosen for AA contrast in both themes.
- **Ledger rows, not cards, for writing.** Publications and notes are a dated ledger: year in the margin, title, metadata. Cards are reserved for projects, which are objects rather than entries.
- **A decorative contour** (generated SVG, `aria-hidden`) is the single illustrative motif.
- **Progressive enhancement.** Filtering is plain JS over server-rendered HTML; without JS the whole list shows and the controls stay hidden. Filter state lives in the URL (`?year=2024&tags=risk`), is announced through a polite live region, and uses real buttons with `aria-pressed`.
- **Theme.** Follows the system preference; the toggle stores an override in `localStorage`, applied by a tiny inline script before paint to avoid a flash.
- **Accessibility.** Skip link, landmarks, `aria-current`, visible 3px focus ring, 44px targets, reduced-motion respected, no form (a mailto link works for everyone), correct heading order.
- **Schema as the contract.** Content is validated by Zod at build time and again by unit tests, so bad data never ships.

## Measured quality

Lighthouse 13 (mobile emulation, headless Chrome, built site served locally), run with `npm run lighthouse`:

| Page | Perf | A11y | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 100 |
| `/publications/` | 100 | 100 | 100 | 100 |
| `/blog/why-small-models/` | 100 | 100 | 100 | 100 |
| `/about/` | 100 | 100 | 100 | 100 |

Scores on a local server do not include real network or CDN effects.

## License

MIT. See `LICENSE`.
