# Human Capability Marketplace — Genesis Workbench · v0.1

**Disposition:** Synthetic, browser-local product-discovery demo. Not a live service, marketplace launch, or acceptance of participant qualifications.

## Recognition

Extend the existing [Find your thread](../continuity-search-v0-1/) pattern, **Find → Orient → Continue**, into a shared **Opportunity–Capability–Engagement** thread. The workbench visualizes interactions among talent, clients, Athena (advisory), a coordinator, and Genesis. Talent pathways are front-line, knowledge work, and fractional consulting; an individual may eventually occupy multiple pathways.

## Preview

Open `index.html` as a static file or, **only after human-approved promotion to the GitHub Pages branch**, navigate to `/proam-labs-demos/capability-marketplace-v0-1/`. This feature branch is intentionally not deployed or merged.

### Working demo actions

1. Search and filter three **synthetic** talent/client engagement threads.
2. Inspect stakeholder nodes and Explorer, Experimenter, Architect context cubes.
3. Step through Discover → Qualify → Mutual agree → Engage → Verify → Close/renew.
4. At the Mutual agree gate, separately select talent and client acceptance to simulate both approvals. No real agreement is created.
5. Log a local work update, question, evidence reference or proposed decision as a timestamped **unverified** observation.
6. **Opt in** to observe only visible and focused page time. Switching thread, hiding the page, or opting out stops measurement and records a local duration observation. It is not verified labor time or a productivity measure.
7. Export local simulated records in JSON or reset the entire demo.

### Working boundaries

- Single-browser `localStorage` only. No multi-user synchronization, server, identity, privacy guarantees for sensitive input, escrow, invoice, payment, API, live agent, or actual contractual enforcement.
- Fixture examples include **Leslie as a proposed CMO and Mike as a proposed CFO**; no participant enrollment, credential verification, or endorsement is implied.
- Displayed tenure means elapsed whole days since a **synthetic first observation**, not time spent working or compensation earned.
- All generated transitions and participant content are `NOT_VERIFIED`, and are **not canonized in LAND**.
- No third-party tracking, network requests, or analytics are implemented in this HTML.
- The upstream continuity demo remains intact except for a branch-only link to this exploratory route.

## Pilot acceptance checks

- [ ] Three pathways can be searched and selected on desktop and mobile.
- [ ] A selected scenario updates its stakeholder nodes, context cubes, lifecycle and activity ledger.
- [ ] Matching cannot advance past the bilateral simulated consent gate without both checkboxes.
- [ ] User entries and opt-in foreground-time records carry timestamps, origin, and unverified disposition.
- [ ] Page-invisible time is not counted; time recorded is never described as hours worked or performance.
- [ ] JSON export contains only local synthetic and locally entered records.
- [ ] Reset clears the demo's specific storage namespace.
- [ ] Existing Find your thread and Genesis implementations remain behaviorally unchanged.

## Future capability questions (not v0.1 authorization)

- Authenticated workspace identity, selective sharing, role-based permissions and consent revocation.
- Evidence-backed professional capability vetting and dispute/appeal paths.
- Client intake and matching fairness; avoid automatic ranking or employment decisions.
- Contract terms, classification, service-level expectations, milestone acceptance, rates, payments and IP stewardship.
- Server-side event provenance and independent attestation with separation of duties.
- Explicit duration semantics: platform tenure, observed presence, offered availability, billed hours, completed service, verified outcome.

**Alpha gate:** branch/PR review only. No merge, publication to production/staging domain, real onboarding, or deployment implied.
