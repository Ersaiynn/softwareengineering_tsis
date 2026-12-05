---
id: 6
date: Not recorded in export
tool: Gemini
model: Not recorded in transcript
stage: implementation
---

## Prompt summary
Write the project README

## Exact prompt
что здесь вставлять

## Complete response
В открытый сейчас файл README.md вставь текст ниже — он заполняет все пять разделов шаблона (Student, Links, Scope, How to run, Repository map) и сохраняет обязательные предупреждения внизу. Выдели весь текущий текст в README.md (Ctrl + A), замени его этим кодом и нажми Ctrl + S:
# TSIS #01 personal website

## Student
- **Full Name:** Yersaiyn Narbay
- **Student ID:** `24B031920`
- **University & Program:** Kazakh-British Technical University (KBTU), Information Systems
- **Course Task:** TSIS #01 — Personal Website (Vibe-Coding & Engineering Lifecycle)

## Links
- **Live Website (HTTPS):** https://ynproject.freepage.cc/
- **GitHub Repository:** https://github.com/Ersaiynn/tsis01-24B031920
- **Vibe-Coding Prototype (Bolt.new):** https://bolt.new/~/sb1-uikwzdja
- **Release Tag:** `v1.0`

## Scope
Trilingual (`KK` / `RU` / `EN`) static personal portfolio website focused on data engineering and analytical projects, built with zero external runtime dependencies (`HTML5`, `CSS3`, vanilla `JavaScript`) and deployed over `HTTPS`.

- **Content Sections (`[data-section]`):** `intro`, `projects` (3 data case studies: *European Climate & Tourism*, *New York 311 Service Requests*, *Kazakhstan Cinema Listings*), `education`, `subjects`, `activities`, `plans`, `contact`, and `privacy`.
- **Conventions & Acceptance Criteria:**
 - Instant trilingual switching via `src/translations.js` with `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`, mobile menu toggle `data-testid="menu"`, and dynamic `<html lang>` updates.
 - Editorial responsive layout (`375px` mobile to `1366px` desktop) with zero horizontal overflow, Light/Dark theme persistence, and native system typography (no external font CDNs).
 - Strict privacy compliance: no phone numbers, home addresses, grades, credentials, or non-HTTPS (`http://`) links anywhere in the site or Git history.

## How to run
1. **Option A (Direct file open):** Open `src/index.html` directly in any modern browser.
2. **Option B (Local HTTP server):** Run from the repository root (`tsis01-24B031920/`):
  ```bash
  python -m http.server 8000 --directory src

Then open http://localhost:8000 in your browser. 3. Production Verification: Open https://ynproject.freepage.cc/ and verify KK / RU / EN toggles, theme switch, and mobile viewport (375px).
Repository map
tsis01-24B031920/
├── README.md                 # Project overview, links, scope, run instructions, and repo map
├── AGENTS.md                 # Engineering rules, conventions, and acceptance criteria
├── LICENSES.md               # MIT (code) and CC BY 4.0 (docs) license declarations
├── submission.json           # Machine-readable submission metadata (committed before v1.0)
├── src/                      # Production static files deployed to InfinityFree /htdocs
│   ├── index.html
│   ├── styles.css
│   ├── translations.js
│   └── app.js
├── docs/                     # Requirements, privacy, design, testing, AI review, deployment, reflection
│   ├── 01_requirements.md
│   ├── 02_content_privacy.md
│   ├── 03_design.md
│   ├── 04_testing.md
│   ├── 05_ai_review.md
│   ├── 06_deployment.md
│   ├── 07_reflection.md
│   ├── 08_checkpoints.md
│   ├── requirements.csv
│   ├── tests.csv
│   ├── diagrams/             # Mermaid (.mmd) diagrams, sitemap, and wireframes
│   └── evidence/             # Initial prompt, first output, and test/HTTPS screenshots
├── ai/                       # Logged AI collaboration exchanges (exchange-01.md .. exchange-06.md)
└── submission/               # Final submission bundle (5 required files)
   ├── 01_Report.pdf
   ├── 02_Source.txt
   ├── 03_AI_Evidence.pdf
   ├── 04_Demo.txt
   └── 05_presentation.pptx

This repository is public. Never commit passwords, tokens, test logins or private data. Every hosting platform and public URL used in this project must work over HTTPS.
---

### Два важных момента по дереву папок на твоём скриншоте

1. **Удали лишний `README.md` внутри папки `submission/`:** в левой панели внутри `submission` у тебя сейчас лежат `02_Source.txt`, `04_Demo.txt` и `README.md`[cite: 12]. Удали `submission/README.md` правой кнопкой мыши → **Delete**, чтобы в `submission/` остались только 5 нужных файлов по гайду (`01_Report.pdf`, `02_Source.txt`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx`)[cite: 8, 12].
2. **Следи за корневой папкой при пуше в GitHub:** сейчас в VS Code открыта внешняя папка `softwareengineering_tsis-main`, а внутри неё лежит сама папка репозитория `tsis01-24B031920`[cite: 12]. Когда будешь делать `git commit` и `git push`, убедись, что в терминале ты находишься именно внутри **`tsis01-24B031920`**, чтобы на GitHub файлы `README.md`, `AGENTS.md`, `LICENSES.md` и `submission.json` оказались в самом корне репозитория[cite: 8, 12].

После сохранения `README.md` открой **`AGENTS.md`** в корне `tsis01-24B031920` — если он пустой или из шаблона, пришли скриншот или скажи, и я сразу дам текст для него.

## Output used
The README includes links and run instructions.

## Problems found
The final README uses different wording.

## Changes made
Added the student, links, scope, run instructions and repository map.

## Verification sources
README.md
