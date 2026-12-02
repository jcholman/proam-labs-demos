# Application Shell — Gemini Notebook Destination Resolution v0.1
CANDIDATE / NOT CONNECTED / NO LIVE AUTH OR IMPORT

## Recognition
Athena should know the actual Notebook and its embedded sources before POS-Lite asks Alpha to begin. Do not ask a person whether they saw a duplicate, and do not infer identity from titles alone.

## Official Google API (public preview, Dec 2026)
- REST: GET https://notebook.googleapis.com/v1/notebooks (paginate), GET /v1/notebooks/{notebook}/sources (paginate), GET /v1/notebooks/{notebook}/sources/{source}
- Remote MCP: https://notebook.googleapis.com/mcp — list_notebooks, list_sources, get_source
- OAuth read-only scope: https://www.googleapis.com/auth/notebook.readonly
- Write scope (separate human approval): https://www.googleapis.com/auth/notebook
- During preview personal Google accounts supported; Google Workspace accounts not supported. One-time Notebook sign-in required. No bearer tokens in public client code.
- Official documentation: https://developers.google.com/notebook/docs/authentication and https://developers.google.com/notebook/docs/sources

## Deterministic machine resolution contract
1. Input human thread TITLE only. Connected Drive discovery locates exact folder; qualify manifest, source coverage and immutable Drive document identity/Export SHA-256 independently.
2. Secure backend gets authorized Notebook OAuth identity and paginates ALL accessible notebooks and their sources, unless a qualified authoritative source-location index exists. Do not declare absence from a partial list.
3. Compare source provenance receipts (account, immutable Drive ID, Export SHA-256, provider notebook name and source name) with provider readback. Only exact receipt+ACTIVE source proves embedding.
4. Outcomes: ALREADY_IMPORTED_CONFIRMED -> open existing/no import; REUSE_NOTEBOOK_CANDIDATE -> propose one import; CREATE_NOTEBOOK_CANDIDATE -> propose one notebook+import; ambiguity or absent authority -> narrow HOLD, not user self-report.
5. Authentication and read-only listing are independent of creating/importing; Alpha's bounded BEGIN authorizes only the chosen eligible write. Record actual IDs and source-processing state in independent receipts. Preserve PARTIAL coverage.
6. Google Docs URLs cannot be ingested as webContent; transform the authorized Drive content into supported text/Markdown or upload a supported file without losing provenance. No unrelated attachments automatically included.
7. Frontend receives a server-qualified destination envelope before showing the applicable action. Never fake live reads, fabricate matching Notebooks, or make public static Pages look connected.

## Offline artifact
resolve.js is PURE, expects qualified backend inputs and performs no HTTP calls, authentication, API enablement, secrets handling, create/import, or Thinking Graph promotion. Its tests use synthetic fixtures.
This repository is a PUBLIC prototype only. The proAM Labs qualification repo and protected convergence repo remain unchanged. Runtime binding, end-to-end tests and Alpha acceptance are pending.
