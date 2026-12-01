# Theme and source register v0.1 — presentation addendum

The governing branding baseline remains **one proAM Labs identity, two lighting themes**. The following treatment distinctions are accepted design directions, but implementation as new reusable components remains **CANDIDATE** and does not modify the original demos.

| Brand element | Source | Status |
| --- | --- | --- |
| Day-time paper, navy, gold | `continuity-search-v0-1/index.html` | Existing implementation; shared typography/tokens CANDIDATE |
| Day-time emblem | `continuity-search-v0-1/assets/proam-emblem.png` | Existing applied asset; reference in place |
| Night-time Front Porch grid/cinematic scene | `front-porch-v1-0/index.html`; `front-porch-v1-0/assets/final-grid-background.jpg` | Existing implementation; preserve in place |
| Night-time Satin Navy workbench | `pos-lite-unified-intake-v0-4-3/` and user-provided mobile/desktop screenshots | Existing visual treatment; new standardized component CANDIDATE |
| Smoked Glass panels | `thinking-graph-arena-v0-4/index.html`, `arena-glass-treatment` and `arena-transparency-settings-style` | Existing Arena capability; optional shared treatment CANDIDATE |
| Night-time POS-Lite teal accent | Front Porch CSS `--modern-cyan: #64FFDA`, POS-Lite controls / supplied screenshots | Existing visual preference; maintain teal in candidate palette |
| Day-time typography/uppercase eyebrows | `continuity-search-v0-1/index.html`: system-ui, uppercase `.eyebrow`, tracked small caps | Existing implementation; proposed shared hierarchy |
| User-supplied Night reference image | Private/local archive `NIGHT_THEME_BACKGROUND.webp` | REFERENCE ONLY; not public/canonical |
| User-supplied POS-Lite satin/glass screenshot | User-provided `SATIN_GLASS_BACKGROUND.webp` | REFERENCE SCREENSHOT, **not** a reusable standalone CSS background |
| Lucide interface icons | `04-iconography/icon-map.json` | Candidate icon mapping |
| Agent-specific marks | Original accepted source collections | Reference only; do not silently replace |

## Composite treatment rules

- **Day-time**: paper/white surfaces, navy copy, gold hierarchy; carry forward strong headings and tracked uppercase category labels.
- **Night-time / Satin Navy**: quieter deep-navy work surface, white headings, selected teal `#64FFDA` for actions, icons, focus, and recognition. Prefer for POS-Lite and sustained reading.
- **Night-time / Grid-Cinematic**: optional background context for Front Porch / immersive orientation, not mandatory behind every data-dense workbench.
- **Smoked Glass**: optional translucent overlaid panels in either Night-time scene, with opacity/blur sourced from Thinking Graph Arena and guarded by contrast and `prefers-reduced-transparency` fallback. It is a **surface treatment**, not a third theme or replacement for the satin background.
- Typography and semantic color remain independent: ALL CAPS for *eyebrows/section labels*, not entire paragraphs. A greenish teal highlight is not evidence of operational READY by itself; always pair with text and receipts.

Source-derived specifics are documented in `00-standards/TYPOGRAPHY_HIERARCHY.md` and `02-night-time/SURFACE_TREATMENTS.md`.

**Asset stages:** REFERENCE → CANDIDATE → QUALIFIED → HUMAN-APPROVED → RELEASED.

This is a descriptive addition to the brand register. No screenshot is treated as a master; no live CSS is rewritten; no private files or GitHub qualification architecture are changed.
