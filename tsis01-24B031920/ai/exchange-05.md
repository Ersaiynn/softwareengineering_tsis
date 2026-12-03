id: 5
date: 2026-12-03
tool: Gemini
model: Gemini 2.5 Pro
stage: testing
## Prompt summary
Design a full traceability test matrix mapping every acceptance criterion (`AC-01`..`AC-08`) plus security and responsive checks into `docs/tests.csv`.
## Exact prompt
Generate a test plan and `docs/tests.csv` with at least 12 test cases covering all acceptance criteria AC-01 through AC-08, mobile 375px layout, keyboard focus, HTTPS links, and broken asset checks.
## Complete response
Generated 14 structured test cases (`T-01` through `T-14`) covering trilingual switching, `<html lang>` updates, education content, project filtering, privacy/contact checks, dark theme persistence, mobile menu drawer, keyboard navigation, and deployed HTTPS verification.
## Output used
Populated `docs/tests.csv` and used the checklist during desktop, mobile, and peer manual testing.
## Problems found
Needed an explicit check verifying that external links open safely with `rel="noopener noreferrer"` and use `https://`.
## Changes made
Added dedicated security and link-integrity test rows (`T-11`, `T-12`, `T-13`, `T-14`) to `docs/tests.csv`.
## Verification sources
`docs/requirements.csv` acceptance criteria (`AC-01`..`AC-08`) and manual browser execution logs.
