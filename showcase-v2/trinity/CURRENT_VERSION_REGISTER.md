# RTS / Trinity — approved preview link continuity v0.2

**Current presentation decision — December 4, 2026:** The Trinity landing page retains its original four-card layout (the Master and three simultaneous expressions), version history, portfolio companion and presentation contract. It adds exactly one employer-neutral **Purpose-led Cover Letter** preview panel. It does **not** display the former Current Resume and Document Versions dashboard, UPS-specific resume cards, or an UPS-specific fit highlight.

## Sources of truth and display contract
- [RTS Resume View Register](https://docs.google.com/spreadsheets/d/14LChbwEP7Ugd2tUbSqKuGFInVPECnb78Jb6wTnyzh5M/edit?gid=2026120401) stores versions, current working states and approved public-preview pointers.
- `showcase/trinity/trinity-published-links.js` reads the register on opening and each minute while visible. **It changes only the URLs and version labels of the original four cards and generic cover-letter preview.** The page layout and content structure do not change.
- A public preview may be substituted only if `Preview public?=YES` with a valid approved GitHub Pages URL and the correct expected asset filename. Unapproved/private work and employer-specific files are never rendered or linked on the Trinity landing page.
- The generic cover-letter `cover-letter.html` is a public, employer-neutral preview with company-specific placeholders; the editable working source remains in governed storage.
- The Master working v3.1 remains private; its public preview stays v0.3.1. The three Trinity expressions are now published as v0.3.2 under `v0-3-2/`, via [PR #94](https://github.com/jcholman/proam-labs-demos/pull/94). Earlier [PR #73](https://github.com/jcholman/proam-labs-demos/pull/73) remains an unmerged source candidate containing a separate Master proposal; no canonical Master change is inferred.

## Current published Trinity professional expressions
- [Business Intelligence & Analytics Leadership v0.3.2](https://jcholman.github.io/proam-labs-demos/showcase/trinity/v0-3-2/business-intelligence.html)
- [AI & Technical Product Leadership v0.3.2](https://jcholman.github.io/proam-labs-demos/showcase/trinity/v0-3-2/ai-product.html)
- [Data Governance & Integration Architecture v0.3.2](https://jcholman.github.io/proam-labs-demos/showcase/trinity/v0-3-2/data-governance.html)

These updates preserve the four-card Trinity layout, five existing employer/job sections in each expression, and their categorized Skills sections. proAM Labs now leads with Resume-to-Submission (RTS), accepted browser-local Genesis and governed Thinking Graph work, including three direct public demo links. The Arena link is a conceptual prototype, not a live canonical graph. Signal Observatory is no longer featured as a public product. **Signal Research for Pattern Recognition** remains represented as applied research in each of the three current proAM Labs experience sections and related Skills groups. It is not labeled a deployed pattern-recognition system or assigned an unverified demo link.

Historical v0.3.1 pages, the private Master and all employer-specific UPS submissions remain unchanged. The working version is still v0.3.2; no v0.3.3 was created.
## Employer-specific artifacts
- All opportunity-specific resumes, applications and cover letters live in the canonical Opportunity Package and RTS Opportunity Inventory. UPS R26025132 remains accessible through the [RTS checkpoint workspace](https://jcholman.github.io/proam-labs-demos/rts-checkpoint-pilot-v0-3/?case=R26025132), **not from Trinity**.
- The RTS gallery reads the current resume URL from Opportunity Inventory column W and does not require new GitHub Pages code for every verified pointer update.
- Resume present, resume verified, ready to submit and submission verified are separate evidence/authorization states. Updating a file pointer does not advance any checkpoint.

## Limits
- The static public website cannot automatically discover a newly saved Drive file that has not been registered through RTS. A future authenticated reconciler would be a different capability.
- Private references, owner-only Master content, and unapproved employer-specific drafts are not published through Trinity.
- Existing dated v0.3.1 HTML representations remain historical, intact and browsable even when a newer working version exists.

## Change history
- PR #74 initially added an expanded Current Resume Versions panel.
- PR #75 restored the original four-card Trinity structure, removed UPS-specific landing content, and added the generic cover-letter preview.
- The RTS gallery now navigates to the Trinity home rather than to the retired panel anchor.
