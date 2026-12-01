# 00.00 proAM Labs Branding components

**CANDIDATE v0.1 — central, versioned public style baseline.** Established 2026-12-01.

## One brand; two named themes

- **Day-time** — the existing [Continuity Search v0.1](../continuity-search-v0-1/) paper/light treatment. Source CSS: `continuity-search-v0-1/index.html`. Warm paper `#f6f5f1`, navy ink `#132a42`, muted slate `#697681`, restrained gold `#b68c40`.
- **Night-time** — the existing [Front Porch v1.0](../front-porch-v1-0/) deep navy/grid/teal treatment. Source CSS: `front-porch-v1-0/index.html`; deployed background: `front-porch-v1-0/assets/final-grid-background.jpg`. Deep navy `#051021`, modern navy `#0B151F`, teal `#64FFDA`, white, muted cool `#8892B0`.

These names describe **lighting/presentation**, not separate brands or authority levels. The source demos remain unchanged.

## Structure

```
00.00-proam-labs-branding/
├─ 00-standards/                 Brand register and vocabulary
├─ 01-day-time/                  Day-time CSS tokens
├─ 02-night-time/                Night-time CSS tokens
├─ 03-shared-components/         Common namespace-safe components
├─ 04-iconography/               Lucide names + agent-mark register
├─ 05-reference/                 Source/provenance registry
├─ 06-release-packages/          Release and acceptance conventions
└─ index.html                    Independent theme switcher preview
```

**Source-of-truth boundary:** This folder is a public-safe code/index candidate, not a replacement for the original asset masters. User-provided `NIGHT_THEME_BACKGROUND.webp` and Front Porch screenshot are retained in a **private portable local/Drive archive**, not committed to public GitHub. A screenshot is a reference image, not a standalone approved logo master. No private Drive folder IDs, credentials, or conversations are included here.

**Workflow:** Index source → qualify rights/provenance → review candidate → approve a specific version → reuse in future interface. Use semantic `--proam-*` tokens; preserve accessibility, contrast, keyboard focus, hover/touch and reduced-motion behavior. A theme choice has no effect on source, Notebook, authority or execution status.

The existing `proAM Labs UI Icons` Drive collection is referenced, not moved or replaced. The approved four-choice Lucide names remain `book-plus`, `library`, `archive`, `file-search`.

This directory is additive. It does not modify front-porch-v1-0, continuity-search-v0-1, Athena, POS-Lite, private qualification repo, or protected proam-convergence.
