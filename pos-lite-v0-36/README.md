# POS-Lite v0.36 — CoLab Aggregate Canvas preview

**Development status:** New standalone public-demo candidate. Does not replace POS-Lite v0.35 or v4.0_shell.

## Purpose

This is a **hybrid, outcome-based derivative preview** of the explorer's future Genesis Canvases and the currently accessible Alpha CoLab projects. Its project cards correspond to public materializations; they are **not** live synchronized Canvas records. No canonical artifact counts, authenticated project relationships, cube totals, LLM provenance, or Thinking Graph readbacks are represented as verified.

## Cards and target outcomes

1. **Genesis Workbench** → `../genesis/` (current v0.4.6). Thumbnail: current Genesis welcome artwork.
2. **The Foundation** → `../the-foundation-org/`. Preview: existing Foundation homepage.
3. **The Trinity** → `../showcase/trinity/`. Preview and secondary link: `../showcase/trinity/master.html` (The Master Resume).
4. **Alignment Assessment** → `../showcase/trinity/ups-r26025132/alignment-evidence-v0-3.html` (UPS evidence example).
5. **POS-Lite** → `../pos-lite-v4-0-shell/`. Preview and secondary link: separate `https://jcholman.github.io/thinking-graph-arena/pos-lite/` (original v0.35).

Alpha's **CoLab project collection** currently remains a separate review candidate published at `https://preview.proamlabs.org/colab/alpha/` and tracked by [PR #102](https://github.com/jcholman/proam-labs-demos/pull/102). No CoLab production-domain assumption is made here.

## Behavior

- Prominent **What are we going to do, next?** context entry. The action sends an authored thought through the **existing** `proam.front-porch-to-genesis.v0.1` / `proam.genesis.frontPorch.handoff.v0.1` browser-local contract on the same GitHub Pages origin. Genesis asks whether to place the incoming thought in the current or new Canvas. If browser storage fails, the user can copy their thought manually.
- Each project includes a clickable visual thumbnail and an explicit **Open outcome** action; the preview thumbnails are read-only scaled embeds of actual published content, not generated screenshots or claimed live workspace data.
- Grid/list presentation toggle is local only.
- **Observations by Channel** supports separate visible ChatGPT, Gemini, and Claude groups but labels them **0 attributed**: source assignments have not been verified. The five legacy sample observations retain their v0.35 status labels in an **unattributed demo** group.
- Metrics show `1` linked public outcome per card and dashes for unverified linked Cube/artifact totals, never invented inventory counts.
- No backend, external write, service account, AI response, or autosynchronization is introduced.

## Qualification gates

1. Check at 375px and 430px phone widths; verify no horizontal overflow and all cards are legible.
2. All five primary card links, Master resume secondary link, v0.35 link, and CoLab preview link resolve.
3. On same-origin Pages, enter a fictional thought and confirm Genesis offers its existing incoming-thought review; also test the empty-field direct Genesis navigation and local storage failure fallback.
4. Test grid/list toggle, anchored bottom controls, accessible labels, and accordions.
5. Confirm v0.35, v4.0_shell, Genesis v0.4.6, the Foundation, Trinity, and UPS example are unmodified.
6. Alpha mobile acceptance before adding this version as the public CoLab POS-Lite default.

**Authority:** Alpha · Source-level new version authorized December 5, 2026. No changes to Bluehost or public root domains.
