# Athena / POS-Lite v0.4.2 — Source & Notebook Resolution Handoff
STATUS: PUBLIC PROTOTYPE / FRONTEND PUBLISHED ONLY / SECURE WORKER NOT BOUND.
SOURCE: predecessor v0.4.1 routes preserved; no private personal source IDs are hardcoded.

## Two corrected observations
1. The name-first handoff must perform qualified Drive source resolution BEFORE navigation. It transfers a source receipt and manifest qualifier, or a precise operation-scoped HOLD if the private resolver is unavailable. The human never supplies file IDs or chooses PARTIAL/NOT VERIFIED.
2. Notebook readiness is an independent authorized read-only account+inventory+source check. If the exact source already exists, OPEN it; if Notebook exists without source, IMPORT ONE; otherwise CREATE ONE AND IMPORT ONE. Title-only comparisons cannot establish source identity.

## Status semantics
THREAD LOADED: name was actually received.
SOURCE LOADED: trusted connected backend returned exact title, Export readback, manifest, preservation PASS, source fingerprint and receipt. Coverage PARTIAL is preserved and does not become COMPLETE.
NOTEBOOK READY: qualified account, complete Notebook/source inventory, identified candidate action and receipt. No fake READY from static fixtures.
HOLD: machine identifies a missing connection or failed predicate and explains the minimum remediation. Never ask a human for documents or for the meaning of a qualification code.

## Explicit execution boundary
GitHub Pages cannot inherit the ChatGPT Drive connector, the Notebook OAuth session or ChatGPT Work tools.
In this public preview the optional global authenticated resolver and worker ports are ABSENT. No source lookup or notebook list is performed by this site. The page identifies that gap clearly and prepares one bounded Work operation as a handoff. It does not claim to execute the operation. Source and Notebook LOADED/READY states are supported only when an authenticated, independently qualified host integrates those ports.
No OAuth bearer token, raw source content, private Drive identifiers or actual Notebook IDs are embedded in these public files.
No Cloud Run IAM, API, service or billing changes made.

## Human Value
Replace the previous five-question survey with an optional single-action YES / OK / NO continuity feedback. Save to tab-local sessionStorage only. This is NOT a true aggregate wiki-survey, an independently evaluated result or a connected telemetry system.

## Qualified ports (contract proposal)
- window.PROAM_AUTHENTICATED_RESOLVER.resolveSource({title,operation:'SOURCE_READ_ONLY'}) => {status:'LOADED',title,exportLocated:true,manifestReadback:'PASS',preservation:'PASS',coverage:'PARTIAL'|'COMPLETE',receiptRef,sourceFingerprint,exceptions}
- window.PROAM_AUTHENTICATED_RESOLVER.resolveNotebook({title,sourceFingerprint,operation:'NOTEBOOK_INVENTORY_READ_ONLY'}) => {status:'READY',accountVerified:true,inventoryComplete:true,sourceScanComplete:true,receiptRef,disposition:'ALREADY_IMPORTED_CONFIRMED'|'REUSE_NOTEBOOK_CANDIDATE'|'CREATE_NOTEBOOK_CANDIDATE',notebookTitle}
- window.PROAM_AUTHORIZED_WORKER.begin({threadTitle,disposition,operation,authorization:'EXPLICIT_HUMAN_BUTTON'}) => provider execution performed ONLY after server-side authorization and readback. A frontend button alone is never sufficient.
- No ports are installed from untrusted user data. Host origin, auth and receipt signature verification must be independently qualified before a real connection.

## Not authorized
No Notebook, source import, IAM, provider activation, OAuth, billing or Thinking Graph write; no PR #50 promotion. Live backend integration remains HOLD.
