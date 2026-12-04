# Applied AI Portfolio — Landscape · Release v0.2
**Date:** December 4, 2026
**Owner:** Alpha · proAM Labs
**Scope:** Portfolio Page 3 only; RTS resume, cover letter, tracker checkpoints and ZIP artifacts unchanged.

## Source of truth for featured Genesis
The landscape Page 3 uses a small browser-side resolver to read the public `main/README.md` behind the [Basic Demo Page](https://jcholman.github.io/proam-labs-demos/). It selects the **first Genesis feature block** headed "Genesis v..." and the first "Open Genesis..." demo URL within that block, after validating the destination under the public GitHub Pages Genesis paths. This is an editorial "current featured" choice, not an inference from filesystem version numbers.

- On December 4, 2026 the featured entry is **Genesis v0.4.6 — Device Clock & Three Workspaces (Review Demo)** at `/genesis-v0-4-6-preview/`; it is explicitly a **browser-local human acceptance candidate**, not a deployed cloud/authenticated LLM or production graph.
- As Basic Demo features a newer Genesis build in its first Genesis section, Page 3 will resolve it on the next online load **without a Portfolio HTML revision**. Link text and displayed version update together.
- If source retrieval or validation fails, Page 3 links to the **Basic Demo Page** rather than an out-of-date fixed-version demo. The status text discloses the fallback.
- The permanent `/genesis/` path currently reports v0.4.4, and is intentionally **not** used as "latest" unless Basic Demo explicitly features it.
- Existing four project cards (RTS, Find Your Thread, Thinking Graph Arena, Continuity Value Explorer) and their links are preserved.
- Page 3 has a built-in **Print / Save PDF** action. A printed PDF freezes whichever href was resolved at print time. Read the latest-status text before printing. PDF itself is not "dynamic"; live HTML is.

## Deferred — Basic Demo Page
The user wants Basic Demo to highlight only the most recent, qualified work instead of the full historical revision chain. **Not implemented in v0.2.** Basic Demo's featured Genesis entry is the present source for Page 3 and must remain clearly identifiable, current, accurately labeled (review candidate versus accepted) and linked to a working destination. Archive/revision history may continue to exist elsewhere.

## Deferred — RTS final ZIP package
The user wants a **landscape PDF of this Portfolio Page 3 in the final RTS application submission package**, in addition to the Word/PDF resume and purpose-led cover letter, with clickable links tested before release.

Future process should:
1. At CP5/last QA, resolve the latest **accepted or explicitly candidate-approved review** Genesis link from Basic Demo; do not silently swap in old work.
2. Render Portfolio Page 3 PDF at US Letter landscape, one page if possible; verify legibility, page count, annotations/hyperlinks, ATS-safe filename and accessible source.
3. Verify every external portfolio link resolves. Distinguish browser-only demos from production integration honestly.
4. Hash/version the PDF and record the exact Genesis href frozen into that PDF, so future Basic Demo changes do not misrepresent a submitted PDF.
5. Place the portfolio PDF as an **optional** supporting artifact in `Documents/` within the next versioned UPS or future opportunity ZIP, subject to separate Alpha CP5/CP6 review and employer ATS allowances.
6. Preserve prior ZIPs, all reviewed resume/cover letter files, content hashes, and candidate authorization state. Do not mutate UPS package v0.3 simply because Page 3 was updated.

**Authorization:** This release edits the public Page 3 only; no PDF has been added to any UPS ZIP, no resume or cover letter changed, no new candidate approval inferred, and no Workday submission.
