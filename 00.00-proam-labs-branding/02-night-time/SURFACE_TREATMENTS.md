# Night-time Surface Treatments — candidate visual taxonomy v0.1

All below are **options under Night-time**, not different brands or additional evidence/authorization states.

## A · Satin Navy — default quiet work surface

Grounding: user-provided desktop/mobile POS-Lite v0.4.3 screenshots and actual `pos-lite-unified-intake-v0-4-3/` style. The dark navy, restrained tonal variation and calm contrast suit sustained work, status cards, and Field Notes.

- Workbench canvas: deep navy; use brand roots `#051021` / `#0B151F` as palette anchors, while retaining the current POS-Lite design's own accepted shades.
- Accent: teal `#64FFDA` for icons, focus, selected rim and action feedback.
- Keep the screen readable at mobile sizes, even when no decorative image loads.
- **Screenshot is not a reusable standalone background asset**. Do not crop browser UI into a texture.

## B · Grid / Cinematic — optional orientation surface

Grounding: `front-porch-v1-0/index.html` and existing deployed `front-porch-v1-0/assets/final-grid-background.jpg`.

- Grid, navigational lines and emblem belong to the front-porch storytelling scene.
- Do not force the image behind dense operational views; preserve the accepted Front Porch image and animation separately.
- Source asset stays in its existing repository path.

## C · Smoked Glass — optional translucent panel overlay

Verified source: `thinking-graph-arena-v0-4/index.html`, `<style id="arena-glass-treatment">` and `arena-transparency-settings-style`.

In the current Arena:
- `--arena-glass-opacity: .45`
- Top surface: `rgba(6,18,30,.73)` + backdrop blur 7px
- Main/side/banner: `rgba(8,24,37,var(--arena-glass-opacity))` + blur 8px
- Inner cards: `rgba(12,32,47,var(--arena-glass-opacity))` + blur 5px
- Shadow: `0 12px 28px rgba(0,4,10,.17)`
- Responsive use reduces blur; `@media(prefers-reduced-transparency:reduce)` increases opacity to `.94`; Arena also has adjustable backdrop visibility / blur settings.

Copy these only by qualified, **namespaced shared component** after checking Safari support, accessibility, contrast, performance and solid-color fallback. Do not copy Arena's `north-star-compass.jpg` into POS-Lite by default.

## Composition

Recommended future Night-time variants:
1. **Satin + solid panels** for the ordinary POS-Lite task/Field Note workspace.
2. **Satin + smoked-glass accents** for select focal/secondary panels when the depth improves orientation.
3. **Grid + smoked-glass overlays** for cinematic/orientation scenes, subject to readability.

The surface taxonomy is independent of Day-time vs Night-time choice: a user-facing theme toggle changes appearance, not data authority or operation success.

Status: governed visual language recorded; no live site edits or canonical promotion.
