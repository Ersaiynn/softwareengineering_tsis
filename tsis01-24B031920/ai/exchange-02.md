id: 2
date: 2026-12-03
tool: Bolt.new
model: Claude Sonnet (Bolt.new Agent)
stage: implementation
## Prompt summary
Generate the initial single-page trilingual portfolio prototype from the requirements and design specification.
## Exact prompt
Build a minimalist, editorial personal portfolio website (inspired by karpathy.ai and mihaileric.com) in pure semantic HTML5, CSS3, and vanilla JavaScript (no frameworks) for Yersaiyn Narbay, an Information Systems undergraduate at KBTU (2024 cohort, graduated from Secondary School No. 1 in 2024). Strict technical & grading requirements: 1. Trilingual support (kk, ru, en) via JS dictionary. 2. Language buttons with data-testid="lang-kk", "lang-ru", "lang-en" updating <html lang> and <title>. 3. Mobile menu button data-testid="menu" for viewports < 768px, zero horizontal scroll at 375px. 4. Eight sections with data-section="intro/education/subjects/activities/projects/plans/contact/privacy". 5. Light/Dark toggle, project filtering, and public links (GitHub, LinkedIn, Telegram).
## Complete response
Bolt.new generated an initial HTML/CSS/JS prototype (`https://bolt.new/~/sb1-uikwzdja`) with dark theme styling, top navigation bar, language switcher buttons (`KK`, `RU`, `EN`), and sections for intro, education, subjects, activities, projects, plans, contact, and privacy.
## Output used
Saved initial prompt and screenshot in `docs/evidence/` and used the layout structure as the baseline for `src/index.html`.
## Problems found
1) Bolt.new hallucinated the affiliation "Satbayev University's KBTU" in the hero biography. 2) Inline translations inside HTML made full Kazakh and Russian proofreading harder.
## Changes made
Corrected the university description to "Kazakh-British Technical University (KBTU)" and extracted all `kk`, `ru`, and `en` strings into a dedicated `src/translations.js` dictionary.
## Verification sources
Visual inspection of Bolt.new preview (`docs/evidence/first_output.png`) and KBTU official naming conventions.
