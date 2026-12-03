id: 3
date: 2026-12-03
tool: Gemini
model: Gemini 2.5 Pro
stage: debugging
## Prompt summary
Fix GitHub Mermaid diagram rendering errors (`Unable to render rich display` / `Unable to render code block`).
## Exact prompt
GitHub shows "Unable to render code block" on `component_arch.mmd` and "Unable to render rich display" on `sitemap_wireframes.md`. Diagnose why Mermaid fails to parse the diagram nodes and provide valid Mermaid syntax.
## Complete response
Identified two root causes: (1) `.mmd` files must contain raw Mermaid syntax without markdown triple-backtick fences, and (2) GitHub's Mermaid parser rejects unescaped `#`, `&`, and parentheses `()` inside node labels, as well as `\n` instead of `<br/>`.
## Output used
Applied the cleaned Mermaid definitions across `docs/diagrams/component_arch.mmd`, `docs/diagrams/sequence_i18n.mmd`, and `docs/diagrams/sitemap_wireframes.md`.
## Problems found
None after removing special characters and markdown fences from `.mmd` files.
## Changes made
Replaced `\n` with `<br/>`, removed `#` and parentheses from node labels, and verified green diagram rendering in GitHub's Preview tab.
## Verification sources
GitHub repository Preview renderer for `.mmd` and `.md` files.

