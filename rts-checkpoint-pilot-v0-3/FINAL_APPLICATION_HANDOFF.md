# RTS — Final Application Package / Alpha handoff v0.3

**Status:** initial UPS candidate package completed December 4, 2026. This closes the **pre-submission packaging substep of CP5**, not CP5/CP6 themselves.

## Package contract
For each qualified opportunity after source alignment and selected presentation rendering, assemble:
1. **Resume in Word and PDF** from the same content/proAM presentation version. Editable DOCX and PDF must match; retain a separate immutable source resume and historical versions.
2. **Purpose-led, opportunity-specific cover letter** based on the approved generic cover letter structure. Only candidate-approved organization/role-specific context and accurate date/requisition change. Produce editable DOCX and PDF.
3. **Interactive CP5 optional-improvements review** — not a Word or PDF checklist. Every ATS/LLM/recruiter suggestion defaults to **No action**; candidate may select **Apply (proposal only)**, **Hold** or **Decline**. The page creates a locally copyable/downloadable decision receipt and does not write canonical RTS state, authorize edits or submit to ATS. The older v0.1 Word/PDF checklist remains an untouched historical artifact.
4. **Versioned manifest** listing artifact IDs/versions, governing presentation contract, source versions, QA results, SHA-256 checksums and CP5/6/7 status.
5. **One ZIP handoff** containing the frozen Word/PDF resume and letter, a link to the interactive CP5 review, a manifest, and START_HERE instructions, stored in the canonical opportunity folder and registered in RTS `Application Packages`.

## Naming
**Internal / archive (before acceptance):**
`<Candidate>_<Employer>_<Requisition>_<RoleShort>_<Artifact>_<ContractIfRelevant>_v<Version>_REVIEW.<ext>`

**External placement (only after separate human acceptance):**
`<Candidate>_<Employer>_<Requisition>_<RoleShort>_<Artifact>.<ext>`

Do not replace the original source when normalizing names. The packaged filenames may contain `_REVIEW`, but the *employer-facing content itself* should not carry an internal qualification warning or draft watermark.

## Preflight QA
- Exact employer, requisition, job title and current candidate contact; correct letter date.
- Role and degree/institution/year groupings; chronological employment dates.
- Section headings, legible font sizes, white space, links, footer, page count and no clipping.
- Consistent bullet hierarchy, noun capitalization, punctuation and no unintentional duplicated outcomes.
- Existing metrics matched to qualified evidence; no fabricated metrics for older roles.
- Presentation contract inherited or explicitly overridden and independently rendered/checked. Word & PDF must have matching meaning.
- Purpose-specific cover letter preserves the generic opening/closing and injects only role-specific evidence.
- ATS file parse/required Workday fields checked separately. No candidate or ATS approval inferred from file existence.
- Reference contacts and unconsented names excluded unless separately approved.
- Every optional recommendation is UNSELECTED by default and requires candidate decision before changing evidence.
- CP5 candidate factual/visual acceptance and KEEP/CHANGE contract decision are explicitly recorded. CP6 submission authorization is separate; CP7 requires actual receipt.

## UPS pilot
- **Current package ID:** `UPS_R26025132_PKG_v0.2`.
- **Current ZIP:** https://drive.google.com/file/d/1ZA41vqIKqMlBGSX4i2i1z4Ta33F7dnYV/view
- **Interactive decisions:** https://jcholman.github.io/proam-labs-demos/rts-checkpoint-pilot-v0-3/optional-improvements.html?case=R26025132
- **Historical v0.1 archive (preserved):** https://drive.google.com/file/d/10V9iKZ0Xcj9mNDBjick0BKWx_M14Wffd/view
- Content: the original proAM CLASSIC resume v0.4.1 (2 pages) and UPS letter v0.3 (1 page), each Word/PDF byte-for-byte identical to v0.1. The checklist is a browser interaction and is not bundled as Word/PDF.
- Current status: **CANDIDATE_REVIEW / CP5 PENDING / CP6 NOT AUTHORIZED / CP7 NOT VERIFIED.**
- Gemini feedback: Education B.S. year and institution already correctly grouped; all five roles use bullets; patent placement/AI skills grouping/long clauses/earlier metrics remain optional choices, not mandated changes.

## Web projection
`rts-checkpoint-pilot-v0-3/sheet-gallery.js` reads the `Application Packages` tab of the canonical RTS workbook (`gid=2026120403`) via the existing Google Sheets Visualization protocol. When a package exists for the selected live opportunity and its URL is a grounded Drive file, show `Alpha application review package` among the opportunity actions. It remains distinct from the latest tracker-linked resume and from ATS submission.

This is a static, read-only display of governed package state. Automatic package building or candidate authenticated CHECKBOX/KEEP/CHANGE writes are future integrations. Do not use the public website as a private source repository.

## Immutable CP5 decision contract

1. Freeze baseline source DOCX/PDF bytes, manifest hashes, full text, presentation, employer identity and filenames before Alpha's review. The UPS baseline hash values in the current ZIP are authoritative for verifying that files were carried forward unchanged.
2. Each optional suggestion has exactly one status: **NONE (default), APPLY (proposal only), HOLD, DECLINE**.
3. **APPLY is not edit authorization.** Require an exact, bounded, candidate-readable before/after diff and explicit Alpha approval *before* producing a new version. In particular, applying one suggestion must not trigger any other automatic rewrite, punctuation correction, reflow, reformatting or content substitution.
4. Verify the changed artifact against the frozen source. All unapproved changes — including formatting, page count, section order, typography, metadata, metrics or file naming — are material fidelity failures. STOP, preserve the baseline, record the difference and obtain new human authorization.
5. If no Apply suggestions remain and Alpha chooses KEEP, prepare the unchanged package for separate CP5 candidate acceptance and independent ATS checks. KEEP in the public browser is a local request, **not** canonical CP5 approval.
6. After Alpha finishes the optional review, surface the exact **original source ATS link** already recorded in Opportunity Inventory column AA. For UPS: https://hcmportal.wd5.myworkdayjobs.com/Search/job/US---AIR-GROUP-BUILDING-KYARP/AI-Governance--Senior-Product-Manager_R26025132. Opening it does not authorize or prove submission.
7. The new `CP5 Review Decisions` tab (`gid=2026120404`) is initially empty. Record a candidate receipt there only after separately verified user action in an authorized channel. CP5, CP6, CP7 are distinct.
8. This public page is read-only and has no authentication or canonical write capability. Candidate selections export a locally generated, explicitly **noncanonical** JSON receipt, which Alpha can copy or download and provide for controlled recording.

## v0.3 — Conditional instructions and governed request handoff (December 4, 2026)

**Decision recorded:** Alpha prefers interactive CP5 choices with a conditional precise instruction field for each APPLY and a Submit button for the selected proposals. This is request submission, not blanket editing authorization.

### Interaction contract
- **No action** remains the default for all five suggestions. A suggestion selected as **APPLY** reveals a required target-document selector and required, candidate-authored instruction. The instruction is linked exclusively to its suggestion ID.
- An instruction describes the precise permissible proposal and any exclusions. The controlling boundary **always** prohibits unrelated changes to text, punctuation, dates, metrics, section order, layout, styling, page breaks, presentation contract, filenames and other files.
- **REQUEST_SCOPED_CHANGES** becomes the only outcome eligible for a Submit selected improvements request button. For each proposal, both target and instructions must be populated; keep/hold cannot be mixed with outstanding APPLY items.
- **SUBMIT** supports a *user-initiated* handoff to a prefilled GitHub issue in this repository, which is public. The page displays a public-content disclosure and requires a separate user consent checkbox before opening the issue draft. The candidate must log into GitHub if needed and select **Submit new issue** there; opening the draft is not proof of submission.
- For private context, the candidate may instead use **Prepare private decision receipt**, copy the complete structured JSON (including instructions and boundaries), and submit it to the existing RTS conversation. No public transmission is required in that path.
- The issue or private JSON is a **change request only**. It carries frozen baseline hashes and authorized_changes=[]; a subsequent governed worker may prepare the exact text/format patch **only as a reviewable proposed diff**. Alpha must separately approve that exact diff. 
- **Only after** that human approval may a bounded versioned derivative be produced, with a complete allowed-diff/structural/render comparison against the immutable baseline. If any unrelated change appears, HOLD and discard the unauthorized result. After successful QA, create the *next* package version with resume and cover letter in Word/PDF and checklist launcher at ZIP root. The previous package and source copies are never overwritten.
- The original UPS Workday link is available after preparing the decision, but CP6 Ready to Submit and CP7 receipt remain separate approval/verification steps.

### UPS ZIP structure
- Current candidate interface package is v0.3: https://drive.google.com/file/d/1W9IudLy1uM7yOnYG2Q3fu8Cgdf1U4LWM/view. SHA-256 f93ea33a2695763d5a6f00c57a7fcd6ee56248c2d8a5499f2cc177c816c0af5f. Root-level OPTIONAL_IMPROVEMENTS.html, START_HERE_v0.3.txt, and PACKAGE_MANIFEST_v0.3.json.
- Word and PDF resume/cover letter are inside Documents/ under the ZIP root, **byte-for-byte the same four source binaries as v0.2**.
- The checklist has **no Word or PDF version** in the new ZIP; its root-level HTML launcher opens the governed interactive CP5 review.
- The v0.1/v0.2 historical ZIPs remain available; package v0.3 does not imply a new resume content or presentation version.

### Explicitly not implemented
The static GitHub Pages frontend cannot securely authenticate candidate-owned Google Drive / workbook writes, open an internal worker session, autonomously edit documents or produce a new package following a public issue submission. Those are future, separately governed integration capabilities. The safe current path is an explicit submitted request → human review / exact diff approval → bounded artifact production and new package, never unscoped asynchronous execution.
