# RTS presentation contract selection — candidate setup v0.1

**Authority:** Alpha — Candidate and Human Product Owner
**Recorded preference:** proAM CLASSIC (`proam`), PC-02-PROAM-CLASSIC v1.1
**Chosen on:** December 4, 2026 (exact occurrence time unmeasured)
**Governed register:** [RTS Presentation Preferences](https://docs.google.com/spreadsheets/d/14LChbwEP7Ugd2tUbSqKuGFInVPECnb78Jb6wTnyzh5M/edit?gid=2026120402)

## Lifecycle

1. **Master & Trinity baseline:** Gather and qualify source evidence. Build/maintain full Master and the three base expressions, without an arbitrary page ceiling.
2. **Presentation selection (one-time candidate setup):** Ask Alpha to select one of the four contracts: proAM CLASSIC, BALANCED, CLEAN, or CLASSIC. Save contract key, ID, version, who selected, date, scope, and provenance in the register. **Selection happens before any employer resume rendering.**
3. **Opportunity inheritance:** For each new JD, resolve explicit candidate-approved opportunity override first, otherwise inherit Alpha's active candidate default. Do not ask again when a valid preference exists. Never assume a future candidate shares Alpha's choice.
4. **Alignment & content:** Display JD then decision-first alignment. Select relevant evidence from Master/Trinity. The contract affects **presentation**, not evidence.
5. **Renderer / fidelity:** Produce a versioned Word/PDF candidate under the chosen contract; do not just label an existing document as proAM CLASSIC. Use the governed contract visual specimen and independently verify actual page rendering, readability, evidence callouts, ATS legibility and content equality. Preserve prior versions. The offline helper `tools/render_proam_classic.py` can transform compatible, style-tagged Word derivatives; it is **not an automatic server-side pipeline**.
6. **CP5 final reconfirmation:** Present selected contract and ask **KEEP or CHANGE**. Change requires human authorization and a new versioned rendering; KEEP still requires factual, ATS and visual checks. Neither selection nor this prompt constitutes approval.
7. **CP6 Ready to Submit** only after separately recorded human approval. Downstream ATS receipt and placement remain independent.

## Public UI boundaries

- The [Trinity selector](../showcase/trinity/index.html) retains its original layout and selects the saved preference by default. Other choices are transient **browser previews**, not writes to the register.
- [RTS tracker mirror](./index.html) displays the effective inherited or overridden contract in the **Readiness & supporting records** area and repeats the CP5 KEEP/CHANGE question; it is read-only.
- The candidate's exact current version is tracked in Opportunity Inventory col W; the associated version/status is in Resume View Register. Neither a new file nor a selected contract automatically advances CP5/CP6.
- A future authenticated worker may eventually write changed preferences from a user UI after candidate authorization. No such write adapter is installed in this release.

## UPS R26025132 demonstration

- Comprehensive content v0.4 retained as source.
- proAM CLASSIC styling version v0.4.1 (DOCX + PDF draft) preserved in the UPS opportunity package; all 56 original source paragraphs retained.
- Existing UPS v0.3/v0.4 unchanged; latest working tracker pointer updated to v0.4.1.
- Candidate CP5 KEEP/CHANGE confirmation, content/ATS approval, Ready to Submit, and actual Workday submission remain **PENDING / NOT AUTHORIZED**.

**Contract of truth:** Preserve evidence first, separate content from presentation, and never infer approval from the presence of an artifact.