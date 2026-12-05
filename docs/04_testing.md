# 04. Testing, Security & Quality Assurance (T6)

## 1. Test Strategy & Traceability
Every acceptance criterion (`AC-01` through `AC-08`) defined in `docs/requirements.csv` is mapped to at least one executable test case in `docs/tests.csv` (`T-01` through `T-14`), supplemented by accessibility, security, peer usability, and live HTTPS deployment checks.

## 2. Automated & Browser DevTools Checks
- **DOM Grading Markers Verification:** Ran DevTools console assertions verifying the presence of `[data-testid="lang-kk"]`, `[data-testid="lang-ru"]`, `[data-testid="lang-en"]`, `[data-testid="menu"]`, and all eight `[data-section]` blocks (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`).
- **Responsive viewport audit:** On 6 December 2026, the published site had no horizontal overflow at 375 or 1280 px in Kazakh, Russian or English.
- **HTML and accessibility audit:** Verified UTF-8, the viewport tag, localized page titles, updates to the HTML language attribute and visible keyboard focus.
- **Theme persistence (T-07):** On 6 December 2026, the published site started in light mode with the toggle's `aria-pressed` value set to `false`. After toggling dark mode, both `data-theme="dark"` and `aria-pressed="true"` persisted after reloading. The background after reload was `rgb(14, 27, 46)`.
- **Keyboard navigation (T-09):** On 6 December 2026 at 375 px, Tab reached the language controls and mobile menu with visible focus. Enter updated the selected language state and opened the menu. Activating Projects led to `#projects` and closed the menu.

## 3. Manual Peer Testing
Manual user testing was conducted together with a fellow KBTU Information Systems student on both desktop (`1280px`) and mobile (`375px`) viewports:
- **Tasks tested:** Switching languages, toggling the theme, opening public contact links and checking the mobile menu.
- **Peer Feedback & Resolution:** The tester confirmed smooth layout transitions and natural Kazakh/Russian terminology, noting only that external links should reliably open in a new tab without losing portfolio state (`target="_blank"` with `rel="noopener noreferrer"` verified).
- A peer opened the published portfolio on an iPhone and found it easy to use. All the controls they tried responded to taps. They reported no difficulties during this check.

## 4. Security & Dependability Review
- **Transport Security:** All external fonts, profile links, and the hosted InfinityFree URL use `https://` exclusively with zero mixed-content warnings.
- **XSS & Injection Prevention:** Localization strings are injected via `el.textContent` rather than `innerHTML`, preventing DOM-based XSS.
- **Tabnabbing & Secret Hygiene:** External links include `rel="noopener noreferrer"`. Repository history and `src/` files contain zero passwords, API keys, hosting credentials, or private personal identifiers.
- **Graceful Storage Fallback:** `localStorage` reads/writes in `app.js` are wrapped in `try/catch` blocks so private browsing modes do not break language or theme switching.

