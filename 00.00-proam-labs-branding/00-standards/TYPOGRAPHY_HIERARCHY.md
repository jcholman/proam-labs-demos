# proAM Labs Typography and Information Hierarchy — candidate v0.1

## Existing Day-time source

Source: `continuity-search-v0-1/index.html`:
- Body: `font:15px/1.5 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif`.
- Section eyebrow: `font-size:11px; font-weight:750; letter-spacing:1.7px; text-transform:uppercase;` with warm gold-ink `#8a6a32`.
- Primary headings: size `clamp(29px,3.4vw,43px)`, line-height `1.15`, letter-spacing `-1.7px`, weight `650`. These are source values, **not mandatory universal tokens**.

## Proposed cross-theme semantics

- **Eyebrow / role / category**: compact UPPERCASE, tracking and medium-bold weight, accent matched to current theme (gold Day-time, teal Night-time).
- **Title**: mixed case readable headline with strong weight; avoid all-caps long heading sentences.
- **Action labels**: short, verb-first, plain-language.
- **Explanations**: normal sentence case, adequate line height, less on first view; use expandable detail for audits/evidence.
- **Meaning first**: icon + term + evidence status + next action when relevant.
- **Color alone never means READY, qualified, or approved**. Human-readable labels and supporting evidence required.

Source implementation must be accessibility-tested on desktop/mobile and preserve browser font fallback; no font files are part of this register.

Status: candidate shared hierarchy; existing Continuity Search remains unchanged.
