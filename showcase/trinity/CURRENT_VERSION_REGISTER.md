# RTS Current Resume Versions — read-only resolver v0.1

**Status:** Public navigation projection over existing governed RTS records. The browser does not own source evidence, choose a winning resume, publish private documents, approve a resume, or submit an application.

## Data sources
1. [RTS Resume View Register](https://docs.google.com/spreadsheets/d/14LChbwEP7Ugd2tUbSqKuGFInVPECnb78Jb6wTnyzh5M/edit?gid=2026120401): `A1:K100`, public-safe pointer metadata for Master, Trinity expressions, opportunity resumes, and cover letters. This tab is public-readable with the containing RTS tracker.
2. [RTS Opportunity Inventory](https://docs.google.com/spreadsheets/d/14LChbwEP7Ugd2tUbSqKuGFInVPECnb78Jb6wTnyzh5M/edit?gid=1043935481): `A4:AB500`, the existing live opportunity state. The **current working resume URL** is column W, matching the existing RTS gallery. The resolver never silently chooses a file by filename or Drive modification time.
3. Existing versioned Trinity HTML pages remain historical published representations, not canonical Master files.

## Browser behavior
- On page load, each minute while visible, on focus, and via **Refresh versions**, read both public Sheets ranges using the same Google Visualization JSONP pattern already used in the RTS gallery.
- Version register rows display **working version/state** separately from **last approved public preview**.
- Only a row with `Preview public?=YES` AND a link under the fixed `https://jcholman.github.io/proam-labs-demos/showcase/trinity/` prefix opens an approved public representation. A draft or private Drive URL cannot become the public preview even if inserted in the wrong column.
- For linked opportunities, the latest resume link comes directly from the live Opportunity Inventory. Only HTTPS Google Docs or Drive document links pass URL validation; no document bytes are copied into the website. Source role, authorization, and submission state remain governed in the tracker.
- If a read fails, label the panel **DATED FALLBACK**; do not portray its stored entries as current live evidence.
- The public register deliberately contains **no private Master URL, contact-reference data, or private source attachments**. The public website is not an authenticated candidate workspace.

## Updating a resume (future RTS standard)
1. Preserve the old file and create a new **versioned** derivative in the canonical employer opportunity folder.
2. Candidate or qualification process verifies source attribution, role identity, revised text and actual review state.
3. Update `Opportunity Inventory` **column W** to the selected latest working resume pointer, and **column J** to its accurate status. Do not change checkpoints 5–7 without independent human acceptance/evidence.
4. Update the **Resume View Register** record (working version, state, date). This is a metadata/register write as part of the RTS artifact transaction, **not a website edit**. For Master and Trinity, update public preview URL/version only after distinct human publication approval and a corresponding public asset exists.
5. The site automatically displays the refreshed record on next read; no GitHub Pages source edit or redeploy is required.
6. If a file changes **outside** the RTS workflow and no register or tracker pointer is updated, the static site cannot discover it automatically. A future authenticated Drive change-reconciliation worker could close that gap but is **not implemented or authorized** here.

## Qualification and privacy boundaries
- `WORKING`, `DRAFT`, `CANDIDATE_REVIEW`, `RESUME_VERIFIED`, `READY_TO_SUBMIT`, and `SUBMISSION_VERIFIED` are different states.
- A newly selected `resumeUrl` means a reviewer can find a current file; it is not a public release or final approval.
- Do not put an unconsented reference, private Master file URL, or personal contact fields into the public version register.
- Existing private governed Drive permissions remain in force.
- The historical gallery snapshot remains a fallback, and the previous Trinity v0.3.1 pages are preserved.

**Immediate validation scenario:** UPS R26025132 should resolve tracker-linked Word draft v0.3. Updating that same tracker pointer to a qualified v0.4 later should change the web action link on refresh with no demo-code modification.
