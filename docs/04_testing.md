# 04. Testing, Security & Quality Assurance (T6)

## 1. Test Strategy & Traceability
Every acceptance criterion (`AC-01` through `AC-08`) defined in `docs/requirements.csv` is mapped to at least one executable test case in `docs/tests.csv` (`T-01` through `T-14`), supplemented by accessibility, security, peer usability, and live HTTPS deployment checks.

## 2. Automated & Browser DevTools Checks
- **DOM Grading Markers Verification:** Ran DevTools console assertions verifying the presence of `[data-testid="lang-kk"]`, `[data-testid="lang-ru"]`, `[data-testid="lang-en"]`, `[data-testid="menu"]`, and all eight `[data-section]` blocks (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`).
- **Responsive Viewport Audit (`375px`):** Verified in Chrome DevTools Device Mode (`375x812`) that `document.documentElement.scrollWidth === window.innerWidth` across all three languages and both Light and Dark themes.
- **HTML/CSS & Accessibility Audit:** Verified valid UTF-8 meta declaration, viewport tag, localized `<title>` and `<html lang>` updates, keyboard focus outlines (`:focus-visible`), and localized `alt` text on the SVG monogram.

## 3. Manual Peer Testing
Manual user testing was conducted together with a fellow KBTU Information Systems student on both desktop (`1280px`) and mobile (`375px`) viewports:
- **Tasks Tested:** Switching between Kazakh, Russian, and English; filtering projects (`Python / Data`, `Full-Stack`); toggling Dark theme; opening external GitHub/LinkedIn/Telegram links; checking mobile menu drawer ergonomics.
- **Peer Feedback & Resolution:** The tester confirmed smooth layout transitions and natural Kazakh/Russian terminology, noting only that external links should reliably open in a new tab without losing portfolio state (`target="_blank"` with `rel="noopener noreferrer"` verified).
- A peer opened the published portfolio on an iPhone and found it easy to use. All the controls they tried responded to taps. They reported no difficulties during this check.

## 4. Security & Dependability Review
- **Transport Security:** All external fonts, profile links, and the hosted InfinityFree URL use `https://` exclusively with zero mixed-content warnings.
- **XSS & Injection Prevention:** Localization strings are injected via `el.textContent` rather than `innerHTML`, preventing DOM-based XSS.
- **Tabnabbing & Secret Hygiene:** External links include `rel="noopener noreferrer"`. Repository history and `src/` files contain zero passwords, API keys, hosting credentials, or private personal identifiers.
- **Graceful Storage Fallback:** `localStorage` reads/writes in `app.js` are wrapped in `try/catch` blocks so private browsing modes do not break language or theme switching.

