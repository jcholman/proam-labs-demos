# RTS / Trinity — approved preview link continuity v0.2

**Current presentation decision — December 4, 2026:** The Trinity landing page retains its original four-card layout (the Master and three simultaneous expressions), version history, portfolio companion and presentation contract. It adds exactly one employer-neutral **Purpose-led Cover Letter** preview panel. It does **not** display the former Current Resume and Document Versions dashboard, UPS-specific resume cards, or an UPS-specific fit highlight.

## Sources of truth and display contract
- [RTS Resume View Register](https://docs.google.com/spreadsheets/d/14LChbwEP7Ugd2tUbSqKuGFInVPECnb78Jb6wTnyzh5M/edit?gid=2026120401) stores versions, current working states and approved public-preview pointers.
- `showcase/trinity/trinity-published-links.js` reads the register on opening and each minute while visible. **It changes only the URLs and version labels of the original four cards and generic cover-letter preview.** The page layout and content structure do not change.
- A public preview may be substituted only if `Preview public?=YES` with a valid approved GitHub Pages URL and the correct expected asset filename. Unapproved/private work and employer-specific files are never rendered or linked on the Trinity landing page.
- The generic cover-letter `cover-letter.html` is a public, employer-neutral preview with company-specific placeholders; the editable working source remains in governed storage.
- Current Master v3.1 and Trinity purpose-led candidates in [PR #73](https://github.com/jcholman/proam-labs-demos/pull/73) remain private/unpublished until separately reviewed and authorized.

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
