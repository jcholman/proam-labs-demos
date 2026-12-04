# RTS Checkpoint 6 — Approve Package & Proceed to Employer
**Authority:** Alpha — Human Candidate/Product Owner  
**Decision:** December 4, 2026  
**Release contract candidate:** v0.1 · Read-only public prototype  
**Status:** Implemented in the interactive CP5 worksheet as a guarded local handoff; authenticated CP6 recording and ATS submission are NOT implemented.

## Intent
Checkpoint 5 answers **"Does this exact resume, letter and optional supporting package represent the candidate accurately?"**  
Checkpoint 6 answers **"Does Alpha authorize release of this exact qualified package to this named employer?"**  
Checkpoint 7 independently proves **"Did the ATS acknowledge the actual submission?"**

The action is named **Approve Package & Proceed to Employer**. It is the logical handoff from candidate-controlled qualification into an employer portal, and a future authorized ATS connector. One clear explicit release action should work regardless of whether Alpha accepted the current version unchanged or reviewed a scoped revision.

## Paths
### A. Accept unchanged
1. Candidate selects **Keep current documents**, with zero outstanding Apply proposals.
2. Read-only RTS package record must be **READY_FOR_ALPHA_RELEASE**, and change state **UNCHANGED_VERIFIED**.
3. Record a frozen manifest SHA-256, independent QA receipt, exact resume and cover-letter versions, selected presentation contract, and employer destination from original JD.
4. Present the exact package to Alpha. Alpha explicitly checks the release attestation and clicks the release button.
5. In this static demo: download a local versioned CP6 intent receipt and open the original employer ATS in a new tab. **Neither act writes canonical CP6 nor constitutes ATS submission.** The candidate must bring the receipt to RTS for governed persistence.

### B. Accept verified changes
1. Candidate chooses one or more **Apply** proposals, specifies exact target and scope, and submits a bounded change request.
2. A worker prepares an exact before/after diff. Alpha separately approves only that diff. Any unrelated change, including pagination, punctuation, formatting, names, dates, metrics, URLs, metadata, and file naming, fails fidelity QA.
3. A new **versioned** immutable package is created, independently QA'd, and registered with status **READY_FOR_ALPHA_RELEASE** and change state **SCOPED_DIFF_VERIFIED**.
4. The recorded authorized-diff receipt must identify *exactly the same proposal IDs* as Alpha's selected Apply entries and include source/target SHA-256s.
5. Alpha confirms the new package, checks the release attestation, and uses the **same** release button.

## Read-only release qualification schema
Canonical workbook: [RTS Application Packages](https://docs.google.com/spreadsheets/d/14LChbwEP7Ugd2tUbSqKuGFInVPECnb78Jb6wTnyzh5M/edit?gid=2026120403#gid=2026120403)

Existing columns:
- `A` package ID, `C` requisition, `F` contract, `G/H` resume/letter versions, `J` package status, `K` package URL, `V` change state

New qualification columns:
- `W`: `READY_FOR_ALPHA_RELEASE` (only after verification)
- `X`: 64-hex SHA-256 of frozen package manifest
- `Y`: independent QA receipt HTTPS URL
- `Z`: for changed path, JSON `{"url":"https://...","approved_ids":["QA-02"],"source_sha256":"<64-hex>","target_sha256":"<64-hex>"}`
- `AA`: employer ATS URL, optional repetition of the original JD destination; if present it must equal Opportunity Inventory source

The current public page reads, but **never writes**, these columns. The candidate cannot bypass a missing/invalid qualification, absent hash/QA, unmatched diff scope, already-submitted ATS state or archived package. The original ATS destination is read from Opportunity Inventory column `AA`.

## CP6 authority and durability
- The public button has **one direct-click local behavior**: build/download a noncanonical intent JSON plus open the verified original employer URL. The page stays open to allow copying the receipt.
- The local JSON is visibly labeled `LOCAL_ALPHA_AUTHORIZATION_NOT_YET_CANONICAL` and carries package ID, versions, manifest SHA, contract, unchanged/scoped route, QA and diff receipts, candidate intent and unverified client-side timestamp. It does not claim employer receipt or successful application submission.
- RTS `CP6 Release Authorizations` (gid `2026120405`) is intentionally empty. An authenticated writer is required before canonical CP6 authorization is considered recorded. CP7 must always have separate ATS evidence.
- No automatic ATS POST, file upload, submission, email, or application status mutation is implemented.
- For future ATS automation, issue a separately governed request bound to an authenticated candidate, an independently verified immutable package and a non-revoked canonical CP6 receipt; independent ATS acknowledgement is then required for CP7.

## Historical UPS R26025132 safeguard
UPS Workday acknowledged submission December 4, 2026. The existing UPS ZIPs v0.1–v0.3 are archived and not the submitted Skills PDF v0.4.2. **Do not enable a new CP6 authorization or backfill one now.** The new gate reads UPS as already submitted and remains disabled, preserving the historical sequence-control gap. No existing UPS resume/letter/portfolio document, source hash, package, or Workday submission state is changed in this release.

## Independent tests
- Unchanged verified package → eligible
- Verified exact-scoped change package with matching proposal IDs → eligible
- Submitted ATS, archived package, missing manifest SHA, missing QA receipt, missing/invalid diff receipt, mismatched IDs, conflicting/absent ATS URL and unauthorized Apply → HOLD
- Local receipt must be tied to exact package and original employer, and is not a canonical CP6 record.

## Next integration
Build an authenticated action adapter capable of persisting receipt in `CP6 Release Authorizations`, implementing replay protection, verifying source hashes and candidate/workspace authority, and then allowing employer ATS connector use only after a release approval. **Hold** until separately authorized and independently qualified.
