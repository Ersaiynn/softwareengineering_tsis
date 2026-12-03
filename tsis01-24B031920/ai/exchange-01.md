id: 1
date: 2026-12-03
tool: Gemini
model: Gemini 2.5 Pro
stage: planning
## Prompt summary
Define requirements baseline (`FR`, `NFR`, `US`, `AC`), Agile iterations, privacy classification, and anti-AI-slop design rules in `AGENTS.md`.
## Exact prompt
Create AGENTS.md and requirements baseline for a trilingual (kk, ru, en) personal portfolio website for Yersaiyn Narbay (Information Systems @ KBTU, Secondary School No. 1 graduate 2024) following editorial minimalism (karpathy.ai / mihaileric.com) and strict automated grading hooks (data-testid, data-section).
## Complete response
Generated `AGENTS.md` defining typography (`Inter` + `JetBrains Mono`), light/dark color tokens, privacy constraints (no phone/address/grades), and mandatory DOM hooks (`data-testid="lang-kk/ru/en"`, `data-testid="menu"`, eight `data-section` attributes), along with 10 FR, 7 NFR, and 8 US/AC items in `docs/requirements.csv`.
## Output used
Adopted `AGENTS.md` structure and requirements taxonomy in `docs/01_requirements.md` and `docs/requirements.csv`.
## Problems found
Initial draft suggested generic placeholder extracurricular activities instead of verified KBTU lab work and Almaty tech events.
## Changes made
Replaced generic placeholders in `docs/02_content_privacy.md` with actual activities (KBTU lab defenses, Kolesa Junday'26, football analytics) and sanitized LMS query strings from GitHub repository links.
## Verification sources
TSIS #01 Submission Guide (DOM marker rules) and manual audit of personal GitHub repositories.

