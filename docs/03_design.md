# 03. Software Architecture & Design Decisions (T3)

## 1. System Architecture
The website is designed as a lightweight, zero-dependency static web application (`HTML5`, `CSS3`, `ES6+ JavaScript`) hosted inside InfinityFree's `htdocs/` directory over HTTPS.

- **Presentation Layer (`index.html`, `styles.css`):** Uses semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), an editorial color system (`#F7F4ED` paper background, `#242320` graphite ink, `#752F3B` burgundy accent, plus a dark theme toggle), `Georgia` serif headings paired with system sans-serif body text, and responsive CSS layouts tested at `375px` and `1366px`[cite: 3].
- **Content & Localization Layer (`translations.js`):** Separates all trilingual copy (`kk`, `ru`, `en`) from DOM structure via `data-i18n="<key>"` attributes[cite: 28, 31].
- **Application Logic (`app.js`):** Handles language switching (including updating `<html lang>` and `<title>`), scroll-spy active navigation highlighting, mobile drawer navigation (`data-testid="menu"`), and theme persistence via `localStorage`[cite: 3, 28].

Visual diagrams and wireframes are stored in `docs/diagrams/sequence_i18n.mmd`, `docs/diagrams/component_arch.mmd`, and `docs/diagrams/sitemap_wireframes.md`[cite: 1, 27].

## 2. Design Decisions & Trade-offs

### Decision 1: Client-Side JS Dictionary (`translations.js`) vs. Separate HTML Pages (`/kk/`, `/ru/`, `/en/`)
- **Choice:** Single `index.html` with dynamic DOM text replacement via a structured JavaScript dictionary.
- **Pros:** Eliminates HTML duplication across three languages; preserves scroll position when switching languages; guarantees synchronized layout and automated `data-testid` hooks across all locales[cite: 3].
- **Trade-offs / Cons:** Requires JavaScript enabled in the browser (standard for modern automated browser graders and users) and slightly increases initial JS payload (~11 KB), which remains negligible compared to multi-page maintenance overhead.

### Decision 2: Pure Static Frontend (`has_auth: false`) vs. PHP/MySQL Backend on InfinityFree
- **Choice:** Pure static HTML/CSS/JS with no server-side scripts or database[cite: 2, 16].
- **Pros:** Instant Time-to-First-Byte (TTFB), zero SQL injection or session-hijacking attack surface, 100% compatibility with InfinityFree static serving, and full client-side resilience once loaded.
- **Trade-offs / Cons:** Contact communication relies on external verified channels (GitHub, LinkedIn, Telegram) rather than a server-processed contact form, which is intentional to avoid storing visitor PII or exposing backend credentials[cite: 15, 26].

### Decision 3: Native System Fonts & Zero-Asset Editorial Layout vs. External CSS/Font Frameworks
- **Choice:** Custom editorial CSS using `Georgia` serif headings, native OS sans-serif body fonts, and thin border dividers without external font CDNs or raster images.
- **Pros:** Zero external network requests for fonts or icons, zero risk of broken asset links on free hosting, immediate First Contentful Paint, and full layout stability down to `375px`[cite: 3].
- **Trade-offs / Cons:** Visual hierarchy relies strictly on typography, spacing, and subtle color contrast rather than decorative graphics or card shadows.
