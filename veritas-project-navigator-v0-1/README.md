# Veritas Project Navigator — isolated review candidate v0.1

**Review artifact / NO PROVIDER ACCESS.** This is an intentionally isolated browser-only mockup at `veritas-project-navigator-v0-1/index.html` for design/behavior qualification against [Issue #59](https://github.com/jcholman/proam-labs-demos/issues/59), including mandatory R4.

## What it demonstrates

- A **native, browseable Parent Project dropdown** that is usable with the search input blank.
- An optional search field filtering that same dropdown; clearing restores the full list.
- A separate active-project preview with a *brief description*, individual source/coverage/Notebook/derivative statuses and optional image.
- Synthetic sample artwork via `sample-cover.svg` and a no-image fallback. No personal user imagery or identity information is included.
- A **Change project** action that clears the previous four-quadrant selection and displays updated project status.
- Accepted four **mutually exclusive** decision paths with keyboard arrow support. They are **not** executable provider operations.
- Mobile stacked layout with legible controls, status labels, explicit fixture marking and keyboard focus styling.

## How to review without a Cloud runner

Open `index.html` locally in a current browser **alongside the sibling SVG asset**, or use an authorized static GitHub Pages preview after separate publication approval. A draft PR alone is **not a published GitHub Pages URL**. Do not infer a working Pages link until it is actually deployed/checked.

1. With blank search, open the project dropdown and select a different project.
2. Search for `Career`; observe filtering without auto-switching the active project. Clear search and verify all five synthetic folders return.
3. Choose `Team Operations Review` and open the sample banner preview; choose `Career Direction Notes` and confirm that no image is shown and the project is still selectable.
4. Select one quadrant, switch projects, and confirm that the previous quadrant selection is cleared. Verify that no Notebook, provider or Work call is generated.
5. Review at desktop and mobile widths, using pointer, keyboard and screen-reader navigation.
6. Inspect CSP: `connect-src 'none'` and all scripts/preview assets local-only. No real Google Drive folder name, secret, token, personal file path or source content is embedded in the public demo.

## Not implemented / next boundary

This candidate **does not modify Athena v0.4.3 or POS-Lite v0.4.3**, perform real Parent Project folder discovery, authenticate, resolve manifests, read publication or derivative records, or bind to CFP-01. Its five displayed projects and visual fixture are **synthetic**. Acceptance of mockup look and interactions is not source-to-project integration qualification.

After human review, an independently authorized frontend successor can integrate the accepted Project Navigator into the next Athena/POS-Lite UI revision, with real inventory only after CFP-01/Supabase authenticated provider binding is separately qualified and authorized.

**System Performance and Human Value must be assessed separately.** NO CHANGE → NO WORK. DELTA ONLY.
