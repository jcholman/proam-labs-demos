# RTS — Final Application Package / Alpha handoff v0.1

**Status:** initial UPS candidate package completed December 4, 2026. This closes the **pre-submission packaging substep of CP5**, not CP5/CP6 themselves.

## Package contract
For each qualified opportunity after source alignment and selected presentation rendering, assemble:
1. **Resume in Word and PDF** from the same content/proAM presentation version. Editable DOCX and PDF must match; retain a separate immutable source resume and historical versions.
2. **Purpose-led, opportunity-specific cover letter** based on the approved generic cover letter structure. Only candidate-approved organization/role-specific context and accurate date/requisition change. Produce editable DOCX and PDF.
3. **One-page optional-improvements & release checklist**, Word+PDF. Each external ATS/LLM/recruiter suggestion is a candidate recommendation, not an automatic edit. Default for every suggestion is unchecked (NO ACTION). Clearly differentiate already-resolved issues from optional suggestions and evidence-blocked claims.
4. **Versioned manifest** listing artifact IDs/versions, governing presentation contract, source versions, QA results, SHA-256 checksums and CP5/6/7 status.
5. **One ZIP handoff** containing the above with START_HERE instructions, stored in the canonical opportunity folder and registered in RTS `Application Packages`.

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
- Package ID: `UPS_R26025132_PKG_v0.1`.
- Package URL: https://drive.google.com/file/d/10V9iKZ0Xcj9mNDBjick0BKWx_M14Wffd/view
- Content: proAM CLASSIC resume v0.4.1 (2 pages), UPS cover letter v0.3 (1 page), optional improvements v0.1 (1 page), both document formats, manifest and START_HERE.
- Current status: **CANDIDATE_REVIEW / CP5 PENDING / CP6 NOT AUTHORIZED / CP7 NOT VERIFIED.**
- Gemini feedback: Education B.S. year and institution already correctly grouped; all five roles use bullets; patent placement/AI skills grouping/long clauses/earlier metrics remain optional choices, not mandated changes.

## Web projection
`rts-checkpoint-pilot-v0-3/sheet-gallery.js` reads the `Application Packages` tab of the canonical RTS workbook (`gid=2026120403`) via the existing Google Sheets Visualization protocol. When a package exists for the selected live opportunity and its URL is a grounded Drive file, show `Alpha application review package` among the opportunity actions. It remains distinct from the latest tracker-linked resume and from ATS submission.

This is a static, read-only display of governed package state. Automatic package building or candidate authenticated CHECKBOX/KEEP/CHANGE writes are future integrations. Do not use the public website as a private source repository.
