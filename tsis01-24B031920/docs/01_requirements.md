# 01. Requirements Baseline & Agile Plan (T1)

## 1. Project Overview & Target Audience
This project is a personal engineering portfolio website for **Yersaiyn Narbay**, an undergraduate student majoring in **Information Systems** at **Kazakh-British Technical University (KBTU)** (2024 cohort).

**Target Audience:**
- **Course Instructors & Graders (CSCI2208 Software Engineering):** Evaluating requirements traceability, architecture, trilingual support, accessibility, and deployment quality.
- **Technical Recruiters & Internship Leads:** Reviewing completed coursework, data engineering / backend projects, and GitHub repositories.
- **University Peers & Collaborators:** Checking shared project links and public contact handles.

## 2. Goals, Scope & Exclusions
- **Primary Goals:** Present verified academic background, technical skills, and software engineering projects in **Kazakh (`kk`)**, **Russian (`ru`)**, and **English (`en`)** with zero framework bloat and full mobile responsiveness (`375px+`).
- **In Scope:** Single-page trilingual static application (`HTML5`, `CSS3`, `ES6+ JS`), interactive project filtering by tech stack, Light/Dark theme persistence, semantic sections with automated testing hooks (`data-testid`, `data-section`), and HTTPS deployment on InfinityFree.
- **Out of Scope / Exclusions:** Backend database, user registration/authentication (`has_auth: false`), paid custom domains, private academic transcripts, phone numbers, and residential addresses.

## 3. Risks & Mitigations
| Risk ID | Risk Description | Likelihood | Impact | Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- |
| RSK-01 | Incomplete or inconsistent translations across `kk`, `ru`, and `en` | Medium | High | Store all UI and content strings in a centralized `i18n.js` dictionary keyed by `data-i18n` attributes and manually proofread all three languages. |
| RSK-02 | Horizontal overflow on narrow mobile screens (`375px`) | Medium | High | Use mobile-first CSS Flexbox/Grid, `box-sizing: border-box`, and collapsible mobile navigation (`data-testid="menu"`). |
| RSK-03 | Automated grading script fails due to missing DOM markers | Low | Critical | Enforce `data-testid="lang-kk/ru/en"`, dynamic `<html lang>`, and all eight `data-section` attributes in `AGENTS.md` and `tests.csv`. |
| RSK-04 | Accidental exposure of LMS tracking parameters or private info | Low | High | Strip query parameters from repository URLs and audit all content against `02_content_privacy.md` before committing. |

## 4. Prioritized Backlog & Iterations
Detailed requirements (`FR-01`..`FR-10`, `NFR-01`..`NFR-07`, `US-01`..`US-08`, `AC-01`..`AC-08`) are maintained in `docs/requirements.csv`.

### Iteration 1 — Core Structure, Content & Multilingual Engine
- **Scope:** Semantic HTML5 skeleton with all 8 `data-section` blocks, desktop/mobile responsive layout, centralized `kk`/`ru`/`en` translation switcher (`data-testid="lang-*"`), and core academic/project sections (`FR-01`..`FR-05`, `FR-08`, `NFR-01`..`NFR-02`, `NFR-04`, `NFR-07`).
- **Checkpoint #01 Update:** Verified requirement IDs (`FR`, `NFR`, `US`, `AC`) and ensured every user story has a testable `Given / When / Then` acceptance criterion.

### Iteration 2 — Interactivity, Accessibility, Theme Toggle & HTTPS Launch
- **Scope:** Interactive project stack filtering, Light/Dark mode toggle with `localStorage`, mobile drawer toggle (`data-testid="menu"`), ARIA/keyboard focus states, cross-user manual testing, and InfinityFree HTTPS deployment (`FR-06`..`FR-07`, `FR-09`..`FR-10`, `NFR-03`, `NFR-05`..`NFR-06`).
- **Checkpoint #02–#05 Update:** Refined Kazakh terminology in UI controls and validated zero horizontal scroll at `375px` on the live HTTPS host.

