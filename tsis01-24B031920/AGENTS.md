# AGENTS.md — Engineering & Design Rules for Personal Website (TSIS #01)

## Project Scope
A fast, trilingual (Kazakh `kk`, Russian `ru`, English `en`) personal portfolio website for a KBTU Information Systems undergraduate student. Static architecture (`HTML5`, `CSS3`, vanilla `ES6+ JavaScript`) hosted on InfinityFree over HTTPS.

## Anti-AI-Slop Visual & Copy Guidelines
- **Style:** Editorial Engineering Minimalism (inspired by karpathy.ai, mihaileric.com, and Linear).
- **Colors:** Warm off-white background (`#FBFBF9`) with dark slate ink (`#111318`), subtle 1px borders (`#E4E4E7`), and a single restrained cobalt accent (`#1D4ED8`). Include a clean Light/Dark theme toggle stored in `localStorage`.
- **Typography:** `Inter` for body/headings, `JetBrains Mono` for dates, stack tags, and metadata.
- **Forbidden:** No purple/cyan neon gradients, no generic stock photos, no floating 3D blobs, no inflated buzzwords ("ninja", "passionate visionary", "100% client satisfaction"). Keep copy factual, concise, and technical.

## Mandatory Automated Grading Hooks (DO NOT REMOVE OR RENAME)
1. **Language switcher** visible on every main page with exact attributes:
   - `data-testid="lang-kk"`
   - `data-testid="lang-ru"`
   - `data-testid="lang-en"`
   - If collapsed inside a mobile navigation drawer on screens `< 768px`, the toggle button MUST have `data-testid="menu"`.
2. **HTML `lang` attribute:** Switching language MUST dynamically update `<html lang="kk">`, `<html lang="ru">`, or `<html lang="en">`.
3. **Content sections:** All 8 required content blocks MUST be marked with `data-section`:
   - `data-section="intro"`
   - `data-section="education"`
   - `data-section="subjects"`
   - `data-section="activities"`
   - `data-section="projects"`
   - `data-section="plans"`
   - `data-section="contact"`
   - `data-section="privacy"`
4. **Metadata & Responsiveness:**
   - Include `<meta charset="utf-8">` and `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.
   - Every `<img>` MUST have a meaningful `alt` attribute (localized or descriptive).
   - Zero horizontal overflow (`overflow-x`) at `375px` viewport width.
   - All external assets and links MUST use `https://`.

## Privacy & Security Constraints
- NEVER include phone numbers, home addresses, student grades/GPA transcripts, ID numbers, or API keys.
- Contact section must use safe public links (GitHub, LinkedIn, Telegram handle, or `mailto:`).
