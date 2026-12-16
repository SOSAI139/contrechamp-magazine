# Open-source modernization plan — Contrechamp Magazine

Status: planning branch only. No production files changed.
Branch: modernisation/open-source-wow
Base: main

## Guardrails
- Keep all work on this branch until review and explicit approval.
- Preserve the existing editorial identity, black-and-white visual direction, article/video content, and navigation.
- Do not add a site-wide age gate; preserve the current editorial access approach unless explicitly requested otherwise.
- Keep YouTube embeds consent-aware and lazy-loaded.
- Add dependencies only when they solve a concrete problem; prefer native HTML/CSS/JS for this small static site.

## First audit findings
- The current default branch contains a compact, single-page static HTML magazine.
- The page currently contains two video article cards, native details/summary article expansions, responsive CSS, and YouTube nocookie embeds.
- Repository metadata does not declare a license (GitHub API reports license: null). Confirm ownership and choose a license before presenting this repository itself as open source.

## Candidate integrations — pending per-version license and compatibility verification
- Fuse.js (Apache-2.0): article search if the editorial catalogue grows.
- PhotoSwipe (MIT): only if a real multi-image gallery is added.
- Lucide (ISC): optional consistent icons; keep accessible text labels.
- Lighthouse (Apache-2.0): audit tooling, not a runtime dependency.

## Test gates
1. Compare the branch against main and review every changed file.
2. Validate article anchors, YouTube embeds, external links, and responsive layout.
3. Check keyboard navigation, contrast, reduced motion, and mobile single-column layout.
4. Confirm no unexpected age gate or cookie prompt is introduced.
5. Run Lighthouse and verify no new console errors or broken assets.
6. Merge/deploy only after review and approval.
