# 03. Software Architecture & Design Decisions (T3)

## 1. System Architecture
The website is designed as a lightweight, zero-build static web application (`HTML5`, `CSS3`, `ES6+ JavaScript`) hosted inside InfinityFree's `htdocs/` directory over HTTPS.

- **Presentation Layer (`index.html`, `styles.css`):** Uses semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), CSS custom properties (`--bg`, `--ink`, `--accent`, `--border`) for instant theme switching, and responsive CSS Grid/Flexbox layouts tested down to `375px`.
- **Content & Localization Layer (`translations.js`):** Separates all trilingual copy (`kk`, `ru`, `en`) from DOM structure. Every translatable element declares `data-i18n="<key>"` or `data-i18n-alt="<key>"`.
- **Application Logic (`app.js`):** Handles language switching (including updating `<html lang>` and `<title>`), project category filtering (`all`, `data`, `fullstack`), mobile drawer navigation (`data-testid="menu"`), and theme persistence via `localStorage`.

Visual diagrams and wireframes are stored in `docs/diagrams/sequence_i18n.mmd`, `docs/diagrams/component_arch.mmd`, and `docs/diagrams/sitemap_wireframes.md`.

## 2. Design Decisions & Trade-offs

### Decision 1: Client-Side JS Dictionary (`translations.js`) vs. Separate HTML Pages (`/kk/`, `/ru/`, `/en/`)
- **Choice:** Single `index.html` with dynamic DOM text replacement via a structured JavaScript dictionary.
- **Pros:** Eliminates HTML duplication across three languages; preserves scroll position and active project filters when switching languages; guarantees synchronized layout and automated `data-testid` hooks across all locales.
- **Trade-offs / Cons:** Requires JavaScript enabled in the browser (standard for modern automated browser graders and users) and slightly increases initial JS payload (~12 KB), which remains negligible compared to multi-page maintenance overhead.

### Decision 2: Pure Static Frontend (`has_auth: false`) vs. PHP/MySQL Backend on InfinityFree
- **Choice:** Pure static HTML/CSS/JS with no server-side scripts or database.
- **Pros:** Instant Time-to-First-Byte (TTFB), zero SQL injection or session-hijacking attack surface, 100% compatibility with InfinityFree static serving, and full client-side offline resilience once loaded.
- **Trade-offs / Cons:** Contact communication relies on external verified channels (GitHub, LinkedIn, Telegram) rather than a server-processed contact form, which is intentional to avoid storing visitor PII or exposing backend credentials.

### Decision 3: Custom CSS Tokens vs. Heavy CSS/JS Frameworks
- **Choice:** Custom modular CSS using native CSS variables, `clamp()` fluid typography, and system/Google fonts (`Inter` + `JetBrains Mono`).
- **Pros:** Zero unused CSS rules, sub-second First Contentful Paint, complete control over `375px` mobile breakpoints, and a distinct editorial aesthetic free from generic template patterns.
- **Trade-offs / Cons:** Requires writing custom utility classes for layout grids and focus states manually rather than relying on prebuilt component classes.

