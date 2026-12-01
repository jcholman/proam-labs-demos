# Shared Components — candidate contract

Shared candidate components use namespaced `--proam-*` tokens. The central CSS does **not** override existing Demo CSS.

Future components must preserve:
- Same semantic hierarchy across Day-time and Night-time (bold readable headline, tracked uppercase eyebrow, clear action).
- Lucide icon + text, not icon-only navigation.
- Night-time Satin Navy as the calm workbench treatment, optional Smoked Glass panels inspired by Thinking Graph Arena, and optional Front Porch Grid background for orientation scenes.
- Teal `#64FFDA` as Night-time active/focus accent; Day-time gold remains a separate visual mode.
- Appropriate reduced transparency/motion settings, keyboard focus, touch targets and sufficient text contrast.
- Status and authorization text independent of hue.

Full source and usage: `../00-standards/TYPOGRAPHY_HIERARCHY.md` and `../02-night-time/SURFACE_TREATMENTS.md`.
