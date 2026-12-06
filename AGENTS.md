# AGENTS.md — proAM Labs Native-First Tool Routing

**Status:** Review candidate v0.1 — December 6, 2026  
**Authority:** Alpha (human product owner)  
**Applies to:** Agents and collaborators working with `proam-labs-demos`, its public demos, and related staging/production release operations when this file is supplied as context.  
**Principle:** Protect the House. Trust, but Verify. **Capability != Authorization.**

## Default: Native first. TinyFish last.

**Do not use TinyFish as the first resort for search, page fetching, GitHub access, DNS lookup, or routine verification.** Choose the least privileged, lowest-friction tool that can reliably perform the requested task.

Follow this order **for the part of the task that it can actually accomplish**:

1. **Connected, purpose-built application tools.** Use the native GitHub integration for repositories, branches, files, PRs, issues, workflow runs, logs, and authorized writes. Use corresponding native app integrations for other connected services. Check access and capability before asserting something is unavailable.
2. **Direct read-only verification.** Use ordinary public web/HTTP, DNS-over-HTTPS/authoritative DNS, and appropriate read-only APIs for current public facts, links, redirects, TLS readiness, and website content. Distinguish HTTP success, DNS success, deployment success, and HTTPS certificate issuance.
3. **Existing connected-browser read access.** For authenticated settings not exposed through native app tools (e.g., GitHub Pages domain/certificate settings), inspect an already-open browser tab without taking control or making mutations when available.
4. **User-guided manual interaction.** For security-sensitive or malfunctioning interfaces (notably Bluehost DNS), guide Alpha through one inspectable action at a time, with before/after evidence. Do not infer that a provider success toast proves the intended record changed.
5. **TinyFish — LAST RESORT ONLY.** Use only for **genuine graphical browser interaction that cannot be completed with the above methods** (e.g., necessary UI navigation, clicking, form entry or qualified site-state interaction). Verify authentication, scope the task narrowly, protect unrelated state, and do not create repeat browser runs to circumvent a failed CAPTCHA or UI.

Do not substitute a TinyFish browser/fetch operation for an ordinary website read, GitHub API call, or direct verification merely because TinyFish is available. Before a metered browser run, confirm why the native/direct methods are insufficient, what action is permitted, and what independent verification will follow. If no browser interaction is necessary, **do not use TinyFish**.

## Authorization and release boundaries

- Alpha authorizes consequential external writes and production promotions. Read-only access is not authorization for mutation. **Capability != Authorization.**
- Treat demo source, staging (`preview.proamlabs.org`), and production (`proamlabs.org`) as distinct environments and repositories. Never treat a passing GitHub Actions deployment as proof of public DNS, TLS, content delivery, or human acceptance.
- For routine accepted staging/production publication, prefer the existing source-commit pin configuration (`staging-source-sha.txt`, `production-source-sha.txt`) over editing GitHub Actions workflow code. Any source pin change is a governed release action.
- Do not perform uncontrolled DNS changes, nameserver changes, mail-record changes, hosting cancellations, or GitHub Pages custom-domain edits. Preserve Bluehost mail, MX/SPF/DKIM/DMARC, the `preview` CNAME, and unrelated services unless separately authorized.
- When provider UIs misidentify a DNS record or show conflicting results, **stop**. Prefer manual Alpha review or provider support; no repeated destructive automation attempts.
- Do not expose credentials, private context, personal records, secrets or unpublished artifacts in public source or static assets. Maintain explicit DEMO / CANDIDATE / QUALIFIED / ACCEPTED capability labels.

## Evidence, economy, and continuity

- Record **OBSERVED / VERIFIED / NOT VERIFIED / PARTIAL / FAILED / DEFERRED** as appropriate. Include source, revision or URL, time, action, and independent readback for important operations.
- Minimize unnecessary requests, redundant retries, and metered browser credits. When a tool fails, diagnose permissions, scope, or authentication before switching to a more costly path.
- Prefer reversible changes, branches, and review PRs. Do not merge, redeploy, or change public DNS merely to publish documentation.
- An `AGENTS.md` file is **repository-scoped guidance**, not a universal or guaranteed ChatGPT runtime instruction. For cross-repository or conversation-wide consistency, repeat this rule in the applicable ChatGPT Project instructions and the root `AGENTS.md` of each relevant repository after review.

**Short operating rule:** Native GitHub and direct verification first. Connected-browser reads when required. TinyFish only for otherwise unavailable browser interactions. Alpha retains authority. 
