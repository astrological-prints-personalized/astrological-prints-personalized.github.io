# CLAUDE.md

## Project Rules

- Every response must end with: `git commit -m "brief_summary_in_english"`
- Do not use large explanatory comments unless requested
- Before a complex task ask for 3 clarifying questions
- For easy task ask for 1 clarifying question

## Project Overview

Static landing page for **Astral Prints Portal** — a personalized astrological art shop that sells via Etsy. The site showcases two product collections and drives traffic to Etsy listings. No build system, no dependencies, no package manager. Open `index.html` directly in a browser.

## Architecture

Single-page site with three files:

- `index.html` — all page structure and inline SVG illustrations
- `css/styles.css` — all styles, organized by section with `/* ===== SECTION ===== */` banners
- `js/main.js` — vanilla JS, each feature is an isolated `initXxx()` function called in `DOMContentLoaded`

### JS Functions in `main.js`

| Function | Purpose |
|---|---|
| `createHeroStars()` | Generates animated star divs in `#heroStars` |
| `initDarkCanvas()` | Draws animated star field on `<canvas id="starsCanvas">` inside the Eclipse card preview |
| `initNav()` | Adds `.nav--scrolled` class on scroll |
| `initHamburger()` | Mobile nav toggle |
| `initScrollReveal()` | IntersectionObserver for `[data-reveal]` elements with staggered siblings |
| `initFAQ()` | Accordion for `.faq-item` / `.faq-item--open` |
| `initColorSelect()` | Populates `#color` select options based on `#coleccion` value |
| `initSmoothScroll()` | Smooth anchor scrolling with nav offset |
| `initParallax()` | Hero stars parallax on scroll |
| `initChromatic()` | Hover effects on `.chromatic-swatch` |
| `initPaletteSwitch()` | Clicking `.collection-card__palette span[data-img]` swaps the preview image |

### CSS Custom Properties

Defined in `:root` — three semantic groups:
- `--soft-*` (Soft Dreams palette: warm creams)
- `--dark-*` (Dark Night palette: deep navy/indigo)
- Chromatic accent colors: `--gold`, `--forest`, `--aura`, `--cobalt`, `--terracotta`, `--lavender`, `--garnet`, `--sage`

### Collection Cards

Two cards in `#collections` with class `collection-card--eclipse` and `collection-card--chromatic`. Each card has:
- `.collection-card__visual` — preview area with `.collection-preview` + `.collection-card__palette`
- `.collection-card__info` — text, tags, CTA button
- `.collection-card__img` — hidden `<img>` inside `.collection-preview`, shown on palette swatch click via `initPaletteSwitch()`

The second card uses `direction: rtl` to flip the visual/info column order.

### Palette Image Mapping (`images/` folder)

**Eclipse Sol/Luna** swatches → `eclipse_dark.png` (Solar), `eclipse_light.png` (Lunar), `arcoiris.png` (Rainbow)

**Esencia Cromática** swatches → `gold.png`, `green.png`, `pink.png`, `blue.png`, `dark_night.png`, `soft_dreams.png`, `nebulosa.png`, `beige.png`

Each palette `<span>` carries `data-img="images/filename.png"` to control which image loads on click.

### Scroll Reveal

Add `data-reveal` to any element to opt into the fade-in-up animation. Sibling elements with `data-reveal` under the same parent get auto-staggered via `transitionDelay`.

## SEO & Performance Lessons

### LCP Image (mock_eclipse)
- Uses `<picture>` with WebP `srcset` + JPEG fallback: `mock_eclipse_800.webp 800w, images/mock_eclipse.webp 1600w`
- `<link rel="preload">` with `imagesrcset`/`imagesizes` in `<head>` for early fetch
- `fetchpriority="high"` on the `<img>` tag
- `width="800" height="1176"` on the `<img>` to prevent layout shift (matches 800w source aspect ratio)

### Image guidelines
- Always provide `width` and `height` on `<img>` tags matching the intrinsic size of the source file used in srcset
- Displayed size ≠ intrinsic size: use the largest srcset candidate's dimensions
- `sips` (macOS) can resize images but **cannot write WebP** — use Squoosh for WebP output
- `sips --resampleWidth 800 input.png --out output.png` works for PNG/JPG
