# Pangasinan Heritage Digital Showcase

**Project Title:** Pangasinan Heritage Digital Showcase

**Student Name:** Ronniel Riego

**Selected Framework:** Vue with Nuxt 3 (Static Site Generation)

**Live Website:**
https://ronnielreigo-ops.github.io/pangasinan-heritage-showcase/

---

Elective 4 (Special Topics in IT) · Activity 2 · Instructor: Rey Molano

A mobile-first, accessible guide to Pangasinan's natural, historical and religious heritage sites, built with the
"Pangasinan Sunset" Atomic Design component library from Activity 1.1 and deployed as a static (JAMstack) site on
GitHub Pages.

## Pages

| Page | Live address |
|---|---|
| Home (search and category chips) | https://ronnielreigo-ops.github.io/pangasinan-heritage-showcase/ |
| Site detail (7 pages) | e.g. https://ronnielreigo-ops.github.io/pangasinan-heritage-showcase/sites/tondaligan-beach/ |
| About | https://ronnielreigo-ops.github.io/pangasinan-heritage-showcase/about/ |
| Design System (every component) | https://ronnielreigo-ops.github.io/pangasinan-heritage-showcase/design-system/ |

## Deliverable 2.1: Static Site Generation

`npm run generate` pre-renders every route to plain HTML at build time (10 pages, found automatically by following
links). The output in `.output/public` is static files only, with no server code.

- Uses the Activity 1.1 components (atoms, molecules, organisms) unchanged.
- Keeps the mobile-first, responsive design (320px phones to desktops).
- Works in a sub-folder: the build sets `NUXT_APP_BASE_URL=/pangasinan-heritage-showcase/`, Nuxt prefixes all page
  links and its own files, and `composables/useAssetUrl.ts` prefixes images and the favicon.

## Deliverable 2.2: Deployment

`.github/workflows/deploy.yml` runs on every push to `main`. It installs the packages, runs `npm run generate`
with the repository's base path and publishes `.output/public` to GitHub Pages.

One-time setting: **Settings → Pages → Source: GitHub Actions**.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public
```

## Project structure (Atomic Design)

```
assets/css/tokens.css      ATOM: "Pangasinan Sunset" design tokens
components/atoms/          UiButton, UiText, UiIcon, UiImage, UiTag, TokenSwatch
components/molecules/      HeritageCard, SearchForm, NavItem
components/organisms/      HeritageGrid, HeaderNav
composables/               useSites (data), useAssetUrl (base path for images)
data/sites.json            7 heritage sites, separate from the UI
pages/                     index, about, design-system, sites/[slug]
.github/workflows/         deploy.yml (GitHub Pages)
```

## Deliverable 2.3: Lighthouse results (live site)

| Category | Target | Score |
|---|---|---|
| Performance | ≥ 80 | _fill in_ |
| Accessibility | ≥ 85 | _fill in_ |
| Best Practices | ≥ 85 | _fill in_ |
| SEO | ≥ 90 | _fill in_ |

Illustrations are original placeholders; replace them with licensed photos from the Pangasinan Provincial Tourism Office.
