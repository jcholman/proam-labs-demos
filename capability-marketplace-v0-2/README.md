# Capability Marketplace · Visitor-to-Genesis v0.2

**Status:** Draft UX prototype. **Deployment HOLD.** Synthetic, single-browser demonstration only; no live opportunities, candidates, contracts, qualified outcomes, shared user accounts, or payments.

## Why v0.2 exists
The v0.1 design began with the marketplace architecture; user review clarified that **Find your thread is a professional aesthetic reference, not the proposed navigation model**. The new visitor journey should first answer what a person is trying to accomplish, then progress into Genesis only after a mutually accepted illustrative connection.

## First-time journey
1. **Start** — “I'm looking for opportunity”, “I need capability”, or “Continue a connection”.
2. **Discover** — explore front-line, knowledge work, or fractional scenarios, with an optional local intention note.
3. **Recognize** — Athena's **illustrative advisory** reasoning, side-by-side perspectives, and explicit unresolved conditions. No scoring, hiring, credential vetting, or model inference runs.
4. **Agree** — separately simulate the talent and client accepting a limited introduction. Cannot enter the shared simulation until **both** accept. Not an executed agreement or identity verification.
5. **Genesis simulation** — Explorer/Experimenter/Architect context cubes, unverified observation ledger, browser-local return continuity, optional foreground-visible/focused time logging, and explicit handoff button.

### Supported actual Genesis handoff
`Review handoff in Genesis` writes a documented, <=4000-character, source-qualified envelope to **same-origin sessionStorage**, using the existing accepted Genesis key `proam.genesis.frontPorch.handoff.v0.1` and schema `proam.front-porch-to-genesis.v0.1`, then attempts to open `../genesis/`. Existing Genesis reads the envelope (up to 15 minutes old), displays a preview and requires the user to choose whether to place the thought. **No Genesis repository code was changed.** Actual arrival/placement must be integration-tested after a reviewed, correctly scoped same-origin preview is authorized.

### Time and evidence
- Fictional fixture timestamp = **observed fixture date**, not actual user membership or platform tenure.
- Local first interaction = `createdAt`; participant note = user-entered **unverified** observation.
- Foreground focus time = opt-in browser-visible seconds, not labor, billed time, effectiveness, quality, compensation, or work acceptance.
- Mutually accepted introduction is **simulated bilateral intent**, not a legal agreement or a verified real-world event.
- No automatic LAND canonization or shared server storage. Records use a distinct localStorage namespace; export and clear are optional actions.

## Automated UX review completed on isolated HTML
Chromium loaded the exact HTML via `page.set_content` for both **1440×900 desktop** and **390×844 mobile-sized** viewports (actual device hardware not tested).
- JavaScript runtime errors: **0 in tested pathways**
- Bilateral gate: **blocked** without both selections, then advanced after separate selections.
- Example: fractional CMO/CFO scenario rendered its recognition and Genesis view.
- Explorer-to-Architect tabs changed context; local observation appeared in the ledger.
- Opt-in foreground seconds were observed and stopped; return-to-connection reopened the same scenario.
- No page-level horizontal overflow at tested viewports.
- Screenshots were captured and visually inspected. Mobile header was adjusted after initial review.
- Additional browser test created a **valid 1,444-character handoff envelope** for the knowledge-worker scenario with synthetic/NOT A CONTRACT wording.
- **Not yet verified:** actual URL navigation to accepted Genesis on the hosted origin; real multi-device behavior; accessibility audit; live/authenticated multi-user flow; cross-device continuity; independent privacy and threat review.

The runtime blocked direct localhost/file/Internet navigation in headless Chromium. Screenshot and interaction tests therefore used **DOM content injection**, not real URL navigation. Do not interpret these tests as deployment qualification.

## Manual review checklist before any test deployment
- [ ] First-visit journey makes sense without explaining system architecture first.
- [ ] Desktop and real-iPhone touch and text readability, focus order, landscape, VoiceOver, contrast.
- [ ] Mutual acceptance is understood as a simulation and cannot be confused with a real contract.
- [ ] Source provenance and uncertainties are visible at each step.
- [ ] Time observations cannot be confused with shifts or billed hours.
- [ ] Same-origin transfer to real Genesis has an explicit human arrival review and preserves return context.
- [ ] Existing `genesis/`, `continuity-search-v0-1/`, Main, staging and production behavior are unchanged.

**Authority:** Draft PR review only. No merge, domain deployment, invitations, onboarding, or data processing authorization is implied.

## iPhone file-preview limitation (observed December 12, 2026)

A user opened the `index.html` attachment inside the ChatGPT iOS file viewer. The opening screen rendered, but tapping the choice cards only applied their CSS highlight, with no navigation. A controlled Chromium comparison reproduced the difference: with JavaScript enabled, `chooseTalent` opens `discover`; with JavaScript disabled, the click leaves `landing` visible.

This confirms that **the interactive experience depends on JavaScript**, and the downloaded-file viewer is not a validated runtime. The page now includes a runtime-initialization warning that remains visible when scripts do not execute and disappears when initialization finishes.

**Do not treat an HTML attachment preview as a functional test.** For live iPhone navigation, use an explicitly authorized, isolated same-origin browser-hosted test preview; independently test the real Genesis arrival before accepting a deployment. No production or staging deployment is authorized by this observation.
