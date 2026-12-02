# Veritas / Athena / POS-Lite v0.4.5 — UX correction candidate

**December 2, 2026 · ALPHA HUMAN REVIEW FOLLOW-UP · NOT DEPLOYED**

**Predecessor preservation:** v0.4.3 and current public v0.4.4 are unchanged. This branch has separate `v0-4-5` routes. Night-time / Day-time mode and the v0.4.4 visual identities are inherited as requested.

**Governing:** [#62 Direct-action UX](https://github.com/jcholman/proam-labs-demos/issues/62), [#59 Project Navigator](https://github.com/jcholman/proam-labs-demos/issues/59), [#51 source-first resolver](https://github.com/jcholman/proam-labs-demos/issues/51), and the [Lucide icon mapping](../00.00-proam-labs-branding/04-iconography/icon-map.json).

## Requested corrections

- **Browse before search:** Parent Project dropdown is displayed first; optional search follows. The dropdown lists the **synthetic demo folders** sorted by illustrative creation date descending. Authenticated actual folder scan/date sorting remains unconnected and must be qualified separately.
- **Icons for recognition:** Two-column fact cards and four 2×2 choice cards now show labeled Lucide v0.456.0 icons mapped to the proAM brand register. The exact icon license/attribution is in `../veritas-v0-4-5/LICENSE-LUCIDE.txt`.
- **Less repeat reading:** Each fact card has concise status-first presentation and a collapsible `Why this status?` explanation. Existing `What might be missing?` is preserved and draws actual exceptions only when verified.
- **Day-time contrast:** Existing Night-time is kept; additional explicit Day-time text/preformatted-content contrast is provided without changing readiness states.
- **NO ChatGPT prompt handoff:** The Field Note Work instruction/copy/open panel is removed from the v0.4.5 workbench. Local `Review` opens source/coverage explanation; `Preserve` stores a *new local observation* in **browser-tab-only** sessionStorage if actual text is available, or leaves an independently verified previously preserved source untouched. Merely selecting an LLM thread title **does not** create a Field Note.
- **Connected operations cannot be faked:** `Create New Notebook` and `Add to Existing Notebook` choices remain browsable but the action button is disabled/HOLD while authenticated source, Notebook, consent and authorized execution ports are unavailable. A future qualified secure in-app action service is required; this frontend does not send a hidden instruction to ChatGPT.

## Offline qualification

- v0.4.5 JavaScript and inline script syntax checked.
- The 13 inherited Field Note model unit assertions continue to pass.
- 2×2 choice count, two-column layout, 15-minute same-tab handoff, source/project state invalidation, icon placement, Night default and Day palette inspected.
- **Actual browser/mobile human interaction acceptance: PENDING**.
- **Source folders, manifests, private images, Notebook inventory and authorization: NOT CONNECTED / HOLD**.

## Acceptance exercise

1. Open Athena v0.4.5 `Bring Existing`, find the Parent Project dropdown **before** the optional search. Browse the synthetic project names newest first.
2. Continue to POS-Lite v0.4.5; confirm Lucide icons and concise status facts across two columns. Expand a fact's `Why this status?`, then `What might be missing?`.
3. Toggle Day-time ↔ Night-time and inspect readable text/contrast. The accepted toggle behavior should remain unchanged.
4. Select `Create New Notebook`. It must show a clear HOLD and provide **no prompt to copy**.
5. Select `Review or improve first`. The main button opens existing on-page source coverage; no provider operation occurs.
6. Enter a fictional new observation through Athena; select `Preserve Field Note only`. Confirm browser-tab-only storage is explicitly disclosed. No Google Drive write is implied.
7. Switch projects and ensure prior selection/operation state is cleared without losing text silently.

**Do not use live/private content in the disconnected public demonstration. This candidate is not an authenticated production service.**
