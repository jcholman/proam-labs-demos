# proAM Labs — Athena × POS-Lite Signal Journey v0.1

**Status:** CANDIDATE / FRONTEND-INTEGRATED DEMO / NOT CONTRACT-BOUND OR INDEPENDENTLY QUALIFIED  
**Authority:** Alpha — Human Product Owner · **Date:** November 29, 2026  
**Mode:** R1 prototype development, separate draft branch · **Canonical promotion:** NOT AUTHORIZED

## New sibling routes (preserve predecessors)

- \`/athena-signal-journey-v0-1/\`: mobile-first **new Athena Front Porch candidate**. Capture synthetic/public observations and explicitly hand off on the same origin.
- \`/pos-lite-signal-journey-v0-1/\`: mobile-first **POS-Lite Signal Journey**. Review and explicitly record one observation; inspect seven SbA stages, three agent perspectives, candidate Ψ(u) purposes, AQJ, local continuity and operator HOLDs.
- Both new routes share no service backend. Each has its own HTML, CSS and JS for successor editing.
- The new agent pages reuse the **existing** source-faithful helmet asset from \`/athena-integrity-agent-v0-1/assets/athena-helmet-only.svg\` via a read-only relative reference. That asset is not replaced or copied.

**Do not modify, delete or silently upgrade the accepted predecessors**:
- \`/athena-integrity-agent-v0-1/\` — inspected predecessor HTML blob: \`8f2ed02e10741e08a4e19e8d509d24a747d289f8\`.
- \`/pos-lite-v4-0-shell/\` — inspected predecessor HTML blob: \`0429f1f687b64140ef3a04d2ebc97f7d07a54381\`.
- \`jcholman/thinking-graph-arena/pos-lite/\` — separately preserved POS-Lite v0.35.

## Actual frontend integration

\`Athena Signal Journey Front Porch → sessionStorage handoff → POS-Lite Signal Journey\`

Handoff retains the existing browser-compatible contract:

- key: \`proam.athena.posLiteV4.handoff.v0.1\`
- schema: \`proam.athena.poslite-handoff/v0.1\`
- fields: \`text\`, \`at\` (Unix milliseconds), \`source\`
- 3,000-character maximum; less than 15 minutes old; same origin, same browser tab
- input is **not** auto-recorded; the next page presents the exact words for review
- handoff key is removed after inspection; the original candidate may be explicitly recorded
- revisions append linked local records; prior v4 tab records are importable only on explicit selection
- export generates a \`UNVERIFIED_LOCAL_SESSION\` JSON telemetry file

Because the same historical v4 handoff key is reused for contract compatibility, future changes should test collision/consumption behavior before switching or sharing navigation between legacy and new routes.

**Privacy:** Public GitHub Pages code and simulated status cards. Use only fictional/public data. No network calls or backend; this is not secure cloud storage. The app has \`connect-src 'none'\`, no model/provider calls, and no private evidence is copied into the repo.

## Seven-stage journey and agent roles

| Stage | Primary conceptual assistance | Boundary |
| --- | --- | --- |
| 1. Signal | Aletheia V | Verbatim original/source, not inference |
| 2. Clarity | Aletheia + Andreas Ψ | Alternatives not asserted facts |
| 3. Continuity | Andreas | Tab-local revision history; Thinking Graph **HOLD** |
| 4. Actionability | Andreas + Athena | Possible research, demo, publication, resume/proof, communication, composite, or no action |
| 5. Decision readiness | Athena + independent evaluator | **AQJ = Actionable / Qualified / Justified**; qualification not authorization |
| 6. Decision | Human | WATCH / HOLD / ESCALATE / ACT / SHARE / BURY are not automatic triggers |
| 7. Action | Separate authorized executor | No transfer, publication, NotebookLM operation or graph promotion in this demo |

**Current Athena Profile, Operating Contract and Qualification Suite are CANDIDATE source transcriptions.** Runtime contract binding, frozen source fidelity, actual model execution, AT-01 independent evaluation and human-value measurement remain HOLD.

## Mobile versus desktop

Phone: bottom navigation **Signal / Journey / Perspectives / Control**, with one stage/purpose visible at a time; accommodates 320–390 px views. Desktop: the same four panels expand into a comparative control-center grid with the illustrative continuity waveform, roles, AQJ and operational state.

**Operator Control** is an informational fixture: historical FE preservation, separate NotebookLM read-only preflight HOLD, bounded BE audio process, Stage 2 Gate B HOLD, Thinking Graph HOLD. It must not be interpreted as a live application status service.

## What is explicitly NOT integrated

No authenticated Application Shell facade, backend model executor, live NotebookLM inventory, Google Drive preservation, cross-device continuity, direct FE/BE transfer, Descript publication, independent qualification of understanding, or Thinking Graph assimilation.

The Stage 2 *transfer* worker and Stage 2 Gate B GitHub Actions qualification remain owned by \`proAMLabs/proam-platform-qualification\` under separate authority. This demo is **not** a qualification execution environment.

## Test and authorization gates

1. Source/static checks: preserve key/schema, seven stages, all four mobile views, all three roles, candidate AQJ, security controls, legacy paths untouched.
2. Browser DOM fixture tests: explicit handoff, no auto-record, stage navigation, purpose selection, JSON export, disabled execution, desktop and 320/390 px overflow.
3. **Real browser same-origin transition: HOLD** in the authoring sandbox because Chromium blocks navigation (even to loopback). Test after accessible branch hosting or merge with actual iPhone Safari.
4. Human visual approval on iPhone and desktop; verify previous routes remain unchanged.
5. Only after separate Alpha acceptance, merge/deploy as a public frontend demonstration. Deployment is not evidence of Athena contract binding, NotebookLM preflight or Thinking Graph readiness.
6. Separate later gate: source-frozen, authorized, provider-agnostic Athena backend; same-model Standard vs Athena AT-01; independent system-performance AND human-value review.

The review branch is intentionally isolated. **No automatic merging or publication is authorized by this README.**

**NO CHANGE → NO WORK. DELTA ONLY. Preserve First. Materialize When Intended.**
