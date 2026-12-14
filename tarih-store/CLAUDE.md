# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Single-page Russian-language landing for the clothing brand TARIH STORE (React 19 + TypeScript + Vite, plain CSS, no backend). The app lives in `tarih-store/`; the parent folder only holds copies of the source photos.

## Commands

```bash
npm run dev                 # Vite dev server
npm run build               # tsc -b && vite build -> dist/
npm run preview             # serve dist/
npm test                    # Vitest (jsdom), tests/unit only
npx vitest run tests/unit/products.test.tsx            # one file
npx vitest run -t "order link"                         # one test by name
npm run test:e2e            # Playwright; builds and serves preview on :4173 itself
npx playwright test tests/e2e/site.spec.ts -g "PW-04" --project=chromium
npm run typecheck && npm run lint
npm run images              # regenerate public/images/* from originals/
```

- Playwright config sets `reuseExistingServer: true`. A stale `vite preview` left on port 4173 will be served instead of a fresh build, which gives misleading E2E results. Kill whatever listens on 4173 before re-running after code changes.
- Playwright projects: `chromium` (desktop, includes `responsive.spec.ts`), `mobile` (Pixel 7), `visual` (writes screenshots to `test-results/shots/`). Several specs `test.skip` on the wrong form factor, so "skipped" is expected.
- E2E scroll helpers must use `scrollTo({ behavior: "instant" })`: `html` has `scroll-behavior: smooth`, and `useReveal` content stays at opacity 0 until it is scrolled into view.

## Architecture

- `src/App.tsx` just stacks section components in order. Each component in `src/components/<Name>/` has its own `.tsx` + `.css`; global tokens are in `src/styles/variables.css` (palette sampled from the photos) and shared classes (`.btn`, `.container`, `.section`, `.has-pattern`, `.display`, `.h2`, ...) in `global.css` / `typography.css`.
- **All content/config is data-driven, not hardcoded in JSX:**
  - `src/data/brandConfig.ts` — the only place for Instagram, YouTube and email. Components and tests import from here; never duplicate these URLs.
  - `src/data/products.ts` — catalog. `ProductCard` renders from a `Product`; a product with `images: []` gets a typographic placeholder that links to Instagram (no fake photos). `price`/`sizes` are optional and hidden when absent; `status: "hidden"` removes the card, `"coming-soon"` replaces the order button.
  - `src/data/navigation.ts` — header links (anchors plus the external Instagram link).
  - `src/utils/mailto.ts` — builds the order `mailto:` (subject `Заказ <name lowercased> — TARIH STORE`, prefilled body, URL-encoded). Orders are email-only; there is deliberately no cart, backend or form.
- `ProductGallery` shows both views side by side on desktop; below 760px CSS hides the inactive frame and shows a Спереди/Сзади switcher (state is always kept, CSS decides what is visible).
- External links go through `ExternalLink` (`target="_blank" rel="noopener noreferrer"`).
- Images: originals in `originals/` are never modified. `scripts/optimize-images.mjs` (sharp) writes WebP variants (`G_Front-640/1100`, `G_Back-*`, `G_Fon`) and `og-image.jpg` to `public/images/`. The code references them with relative `./images/...` paths and Vite `base: "./"`, so the build works from any subpath (GitHub Pages).
- `G_Fon` is a small, non-seamless calligraphy pattern: use it only as a single `cover` backdrop (`.has-pattern`, Philosophy overlay), never tiled.
- Icons: lucide-react v1 has no brand icons, so Instagram/YouTube are inline SVGs in `src/components/BrandIcons.tsx`.

## Conventions worth knowing

- Fonts are bundled via `@fontsource-variable/manrope` and `unbounded` (Cyrillic); no CDN. Unbounded is very wide, so headline sizes (`--fs-display`, `--fs-mega`) are deliberately conservative to avoid mid-word breaks and overflow at 320px.
- Grid columns that must shrink on mobile need `minmax(0, 1fr)`; plain `1fr` caused horizontal overflow at 320px.
- Unit tests mock `IntersectionObserver` in `src/test/setup.ts`. Tests were written before components (TDD); keep adding a failing test first.
- No sitemap, canonical or absolute og:image URL yet because the production domain is undecided.
