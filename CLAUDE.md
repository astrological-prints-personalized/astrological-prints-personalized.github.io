# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Rules

- Every response must end with: `git commit -m "brief_summary_in_english"`
- Do not use large explanatory comments unless requested
- Before a complex task ask for 3 clarifying questions
- For easy task ask for 1 clarifying question

## Project Overview

Static landing page for **Astral Prints Portal** — a personalized astrological art shop that sells via Etsy. The site showcases two product collections and drives traffic to Etsy listings. No build system, no dependencies, no package manager. Open `index.html` directly in a browser.

## Architecture

Single-page site with three core files plus i18n:

- `index.html` — all page structure and inline SVG illustrations. Asset paths are **relative** (required for `file://` local dev).
- `css/styles.css` — all styles, organized by section with `/* ===== SECTION ===== */` banners
- `js/main.js` — vanilla JS, each feature is an isolated `initXxx()` function, all called via `initAll()`
- `i18n/es.json` — canonical source of truth for all Spanish text strings
- `i18n/en.json` — English translations (same key structure, empty strings = not yet translated)
- `en/index.html` — English route: fetches `/`, patches relative image paths to absolute, injects body, calls `initAll()`

### i18n System

All translatable text in `index.html` carries `data-i18n="section.key"`. Keys match the JSON structure in `i18n/`.

`initI18n()` in `main.js`:
- Reads `window.location.pathname` to detect `/en/`
- Sets `document.documentElement.lang`
- **Only fetches** `i18n/en.json` when on `/en/` — Spanish is served from the HTML directly (no fetch needed)
- Replaces `el.textContent` for all `[data-i18n]` elements
- Creates or updates meta/OG/Twitter tags via JS

**Adding a new translatable string:** add `data-i18n="section.key"` to the element in `index.html`, add the key to both `i18n/es.json` and `i18n/en.json`.

### `/en/` Route Mechanism

`en/index.html` is ~30 lines. It:
1. Links CSS and fonts in its own `<head>` (absolute paths)
2. Fetches `/` to get the Spanish page's body HTML
3. Patches relative `images/` paths to `/images/` via regex (so they resolve correctly from `/en/`)
4. Injects the patched body, appends `/js/main.js` as a script, calls `initAll()` on load

**Consequence:** when HTML structure in `index.html` changes, `/en/` reflects it automatically. Only `en/index.html`'s `<head>` (canonical, hreflang, fonts, CSS) needs manual updates if head-level things change.

### JS Functions in `main.js`

| Function | Purpose |
|---|---|
| `initAll()` | Async entry point — awaits `initI18n()` then calls all other inits. Called by `DOMContentLoaded` and by `en/index.html` after body injection. |
| `initI18n()` | Language detection, JSON fetch for `/en/`, DOM text replacement, meta tag updates |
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
| `initPaletteSwitch()` | Clicking `img[data-img]` in `.collection-card__palette` swaps the preview image and clears the WebP `<source srcset>` |

### CSS Custom Properties

Defined in `:root` — three semantic groups:
- `--soft-*` (Soft Dreams palette: warm creams)
- `--dark-*` (Dark Night palette: deep navy/indigo)
- Chromatic accent colors: `--gold`, `--forest`, `--aura`, `--cobalt`, `--terracotta`, `--lavender`, `--garnet`, `--sage`

### Collection Cards

Two cards in `#collections` with class `collection-card--eclipse` and `collection-card--chromatic`. Each card has:
- `.collection-card__visual` — preview area with `.collection-preview` + `.collection-card__palette`
- `.collection-card__info` — text, tags, CTA button
- `.collection-card__img` — `display:none` by default, shown (`display:block`) when `.is-visible` is added

The Eclipse card's `.collection-card__img` starts with `is-visible` in the HTML. The second card uses `direction: rtl` to flip the visual/info column order.

### Palette Image Mapping (`images/` folder)

**Eclipse Sol/Luna** thumbnails → `mock_eclipse.jpg`, `eclipse_dark.jpg`, `eclipse_light.jpg`, `arcoiris.jpg`

**Esencia Cromática** thumbnails → `gold.jpg`, `black.jpg`, `green.jpg`, `pink.jpg`, `blue.jpg`, `dark_night.jpg`, `soft_dreams.jpg`, `nebulosa.jpg`, `beige.jpg`

Each palette `<img>` carries `data-img="images/filename"` pointing to the full-size file. Paths are relative in `index.html` — `initPaletteSwitch()` sets `img.src` directly.

### Scroll Reveal

Add `data-reveal` to any element to opt into the fade-in-up animation. Sibling elements with `data-reveal` under the same parent get auto-staggered via `transitionDelay`.

## SEO & Performance

### LCP Image
The actual LCP element is `.mockup-wall-bg` in the hero — a CSS `background-image: url('../images/cromatic_collection.jpg')`. It is preloaded in `<head>` with `fetchpriority="high"` to make it discoverable from the initial HTML.

The `mock_eclipse` image uses `<picture>` with WebP srcset + JPEG fallback and has its own `<link rel="preload">` for below-fold optimization.

### Image guidelines
- Always provide `width` and `height` on `<img>` tags matching the intrinsic size of the source file used in srcset
- Displayed size ≠ intrinsic size: use the largest srcset candidate's dimensions
- `sips` (macOS) can resize images but **cannot write WebP** — use Squoosh for WebP output
- `sips --resampleWidth 800 input.png --out output.png` works for PNG/JPG

### Multilingual SEO
- `index.html` has `<link rel="alternate" hreflang>` for both `/` and `/en/`
- `en/index.html` has its own canonical pointing to `/en/` and matching hreflang tags
- `sitemap.xml` includes both URLs with `xhtml:link` hreflang annotations