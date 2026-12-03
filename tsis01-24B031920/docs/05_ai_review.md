# 05. Agentic Code Review (T7)

## Review Scope
An AI agent reviewed `src/index.html`, `src/styles.css`, `src/translations.js`, and `src/app.js` against `AGENTS.md`, `docs/requirements.csv`, WCAG 2.1 AA accessibility basics, and InfinityFree HTTPS deployment constraints. Every finding was manually verified before applying changes.

## Review Decisions Table

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| :--- | :--- | :--- | :--- | :--- |
| R-01 | Add `rel="noopener noreferrer"` to all external `target="_blank"` links (`GitHub`, `LinkedIn`, `Telegram`). | accepted | Prevents reverse tabnabbing security vulnerabilities when opening external profiles in new tabs. | `src/index.html`, `tests.csv` (`T-11`) |
| R-02 | Wrap `localStorage.getItem` and `localStorage.setItem` in `try/catch` blocks inside `app.js`. | accepted | Prevents uncaught `SecurityError` exceptions in browsers with strict cookie/storage blocking or private browsing modes. | `src/app.js`, `tests.csv` (`T-07`) |
| R-03 | Synchronize `aria-pressed` on language/theme buttons and `aria-expanded` on `[data-testid="menu"]`. | accepted | Improves screen-reader accessibility and satisfies `NFR-03` interactive state announcements. | `src/index.html`, `src/app.js`, `tests.csv` (`T-09`) |
| R-04 | Replace inline SVG monogram with an external `.png` avatar file and static English `alt` text. | corrected | Kept the zero-dependency inline data-URI SVG (faster load, no broken image risk on InfinityFree), but corrected the static `alt` attribute by adding `data-i18n-alt="avatar_alt"` so the description translates across `kk`, `ru`, and `en`. | `src/index.html`, `src/translations.js`, `tests.csv` (`T-10`) |
| R-05 | Implement a PHP + MySQL backend contact form so visitors can submit messages directly on the site. | rejected | Violates our `has_auth: false` zero-PII privacy boundary (`02_content_privacy.md`), introduces spam/SQLi attack surfaces, and adds unnecessary database coupling on free hosting. Public verified links (`GitHub`, `LinkedIn`, `Telegram`) are safer. | `docs/02_content_privacy.md`, `docs/03_design.md` (Decision 2) |
