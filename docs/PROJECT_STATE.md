<!-- v1.2.4 | 20261229 | Wired permanent Apple App Store (https://apps.apple.com/app/id6808987361) and Google Play (https://play.google.com/store/apps/details?id=ninja.drit.healthchrono) URLs on hero and #download CTA buttons in src/pages/index.astro (uncommitted on feat/official-store-urls-v1.2.4). -->
<!-- v1.2.3 | 20261228 | Fixed terms.astro "emergency emergency" typo and replaced stale v1.8.2 gallery copy on index.astro with evergreen description; #download links intentionally held until public store approvals. -->

---
schema_version: 2
project: HealthChrono Web
repository: awwbaw3/HealthChrono-Web
status: active
priority: high
current_phase: v1.2.4 Official Store URLs (Local Feature Branch)
current_version: 1.2.4
branch_strategy: layered
integration_branch: dev
production_branch: main
working_branch: feat/official-store-urls-v1.2.4
last_observed_commit: c08fb253374b655f4a23bf67146a2b3f25cf5732
last_observed_integration_commit: c08fb253374b655f4a23bf67146a2b3f25cf5732
last_observed_production_commit: 815eb3291df20bd7ab8da16947625d006f53cc3f
last_independently_verified_commit: 28a485f
last_deployment_at: 2026-12-28T17:39:05Z
updated_at: 2026-12-29T23:32:00Z
updated_by: Antigravity Lead Software Architect
implementation_status: complete
verification_status: pending
deployment_status: pending_pr_and_deploy
blocked: false
agent_reported_completion: true
independently_verified_completion: false
verification_pending: true
---

# Current State

`HealthChrono-Web` **`v1.2.3`** is promoted to `main` (`28a485f`, merged from `dev` `2fbcdca`) and deployed **live in production** at `https://gethealthchrono.com` (Netlify deploy `6b329ea3a9d4a477fedd58bf`). Fixed the `"emergency emergency"` typo on `/terms` and replaced stale `v1.8.2` gallery copy on `/` with evergreen copy. The `#download` links remain intentionally held until public App Store / Google Play approvals.

# Last Completed Work

- Merged `dev` (`aa0cc1f`) into `main` (`e451526`) and deployed live to Netlify production (`6b2e979361b5c569acb88c74`, `https://6b2e979361b5c569acb88c74--healthchrono-web.netlify.app`).
- Verified live HTTP `200` across `/`, `/privacy`, `/terms`, and `/support` with `IT Ninjas LLC` present, `HealthChrono Inc` removed, and `openFDA` disclosures live on `/` and `/privacy`.
- Deleted all merged non-`dev`/non-`main` branches locally and remotely and pruned `origin`.

# Exact Stopping Point

`v1.2.4` is prepared and uncommitted on `feat/official-store-urls-v1.2.4` (branched off `dev` `c08fb253374b655f4a23bf67146a2b3f25cf5732`) with both permanent Apple App Store (`https://apps.apple.com/app/id6808987361`) and Google Play (`https://play.google.com/store/apps/details?id=ninja.drit.healthchrono`) URLs wired into the hero and bottom `#download` CTA buttons.

# Next Concrete Action

Commit, open PRs (`feat/official-store-urls-v1.2.4` -> `dev` -> `main`), and deploy to Netlify production upon user confirmation. Note: direct public store URLs currently return HTTP `404` while Play Build `30` and App Store `1.9.12` finish review/propagation.

# Blockers

- None.

# Open Human Decisions

- None.

# Agent-Reported Completion

- Promoted `HealthChrono-Web` `v1.2.2` to `main`, deployed live to Netlify production, updated `PROJECT_STATE.md`, and cleaned merged branches.

# Independently Verified Completion

- `npm run build` exited `0` (`healthchrono-web@1.2.2`, 7 static routes prerendered + Astro SSR function bundled).
- Netlify production deploy `6b2e979361b5c569acb88c74` went live at `https://gethealthchrono.com`.
- Live checks:
  - `/` -> HTTP `200` (`ITNinjas=True`, `OldInc=False`, `OpenFDA=True`)
  - `/privacy` -> HTTP `200` (`ITNinjas=True`, `OldInc=False`, `OpenFDA=True`)
  - `/terms` -> HTTP `200` (`ITNinjas=True`, `OldInc=False`)
  - `/support` -> HTTP `200` (`ITNinjas=True`, `OldInc=False`)

# Verification Still Pending

- None.

# Evidence

- **Production Commit (`main`):** `e451526` (merged from `dev` `aa0cc1f`)
- **Production Netlify Deploy (`d1cb0e43-e1eb-443a-9fa3-4de384f2d915`):** `6b2e979361b5c569acb88c74` (`https://6b2e979361b5c569acb88c74--healthchrono-web.netlify.app`)
- **Prior `dev` Alias Preview:** `6b23f13cf17d2dad1110d6c1`

# Resume Instructions

Read `AGENTS.md`, `README.md`, and this file. `dev` and `main` are synchronized with `v1.2.2` live on `https://gethealthchrono.com`.

# Notes

`gethealthchrono.com` is proxied through Cloudflare with Email Address Obfuscation enabled; direct Netlify deploy URLs serve un-obfuscated `healthchrono@drit.ninja` strings.
