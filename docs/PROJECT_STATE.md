<!-- v1.2.2-dev | 20261217 | IT Ninjas LLC legal entity & official US FDA/NIH lookup disclosures merged to dev (#12, f8afbf9) and deployed to non-production Netlify dev preview 6b23f13cf17d2dad1110d6c1. main and https://gethealthchrono.com untouched. -->

---
schema_version: 2
project: HealthChrono Web
repository: awwbaw3/HealthChrono-Web
status: active
priority: high
current_phase: v1.2.2 Dev Preview (IT Ninjas LLC & Official FDA/NIH Lookup Copy) Deployed to Netlify dev Alias; main Untouched
current_version: 1.2.2
branch_strategy: layered
integration_branch: dev
production_branch: main
working_branch: dev
last_observed_commit: f8afbf9454d7189f15843eb9391051e566679652
last_observed_integration_commit: f8afbf9454d7189f15843eb9391051e566679652
last_observed_production_commit: ca651b4689cb6256c15aa1f96db6bc7a439ae2af
last_independently_verified_commit: f8afbf9454d7189f15843eb9391051e566679652
last_deployment_at: 2026-12-17T14:26:56Z
updated_at: 2026-12-17T09:32:00-05:00
updated_by: Antigravity Lead Software Architect
implementation_status: complete
verification_status: verified
deployment_status: deployed_preview
blocked: false
agent_reported_completion: true
independently_verified_completion: true
verification_pending: true
---

# Current State

`HealthChrono-Web` (`v1.2.2` on `dev`, commit `f8afbf9`) is deployed to the non-production Netlify `dev` preview alias (`https://dev--healthchrono-web.netlify.app`, deploy `6b23f13cf17d2dad1110d6c1`). Production branch `main` (`ca651b4`) and live production site `https://gethealthchrono.com` remain completely untouched at `v1.1.0`.

# Last Completed Work

- Bumped `package.json` to `1.2.2`, updated operator / legal entity references to **IT Ninjas LLC** (operating HealthChrono) across [Layout.astro](file:///d:/p/HealthChrono-Web/src/layouts/Layout.astro), [terms.astro](file:///d:/p/HealthChrono-Web/src/pages/terms.astro), and [privacy.astro](file:///d:/p/HealthChrono-Web/src/pages/privacy.astro), and updated [index.astro](file:///d:/p/HealthChrono-Web/src/pages/index.astro) and [privacy.astro](file:///d:/p/HealthChrono-Web/src/pages/privacy.astro) on `dev` (`PR #12`, `f8afbf9`) for `v1.8.2` to disclose official US FDA/NIH registries (`openFDA` UNII Substance & NDC, `NIH` NLM RxNav/RxTerms & PubChem, `ClinicalTrials.gov`, and CMS NPPES).
- Verified `npm run build` (`healthchrono-web@1.2.2`, 7 static routes prerendered + Astro SSR function bundled in `2.24s`).
- Deployed non-production Netlify `dev` alias preview (`6b23f13cf17d2dad1110d6c1`, `https://dev--healthchrono-web.netlify.app`, no `--prod` flag).

# Exact Stopping Point

`v1.2.2` IT Ninjas LLC and official FDA/NIH lookup copy updates are merged into `dev` (`PR #12`, `f8afbf9`) and verified live on the non-production Netlify `dev` preview alias; `main` and `https://gethealthchrono.com` remain untouched.

# Next Concrete Action

1. Review `https://dev--healthchrono-web.netlify.app` alongside `HealthChrono` `v1.8.2` internal testing.
2. Promote `dev` to `main` and deploy production only when explicitly approved by the user after internal testing.

# Blockers

- None for `dev` preview.

# Open Human Decisions

- Approve promoting `dev` (`v1.2.2` web preview) to `main` / live `https://gethealthchrono.com` when `HealthChrono` `v1.8.2` leaves testing.

# Agent-Reported Completion

- Updated landing page, privacy policy, terms of service, and footer entity name (`IT Ninjas LLC`, `package.json` `1.2.2`) for HealthChrono `v1.8.2`, built Astro SSR bundle cleanly, merged PR `#12` into `dev`, and deployed Netlify `dev` alias preview without modifying `main` or production.

# Independently Verified Completion

- `npm run build` exited `0` (`healthchrono-web@1.2.2`, 7 static routes prerendered + Astro SSR function bundled in `2.24s`).
- `https://dev--healthchrono-web.netlify.app/` returned HTTP `200` (`hasITNinjas=true`, `hasOldInc=false`, `hasOpenFDA=true`, `hasNIH=true`, `hasClinicalTrials=true`, `has182=true`).
- `https://dev--healthchrono-web.netlify.app/privacy` returned HTTP `200` (`hasITNinjas=true`, `hasOldInc=false`, `hasOpenFDA=true`, `hasNIH=true`, `hasClinicalTrials=true`, `has182=true`).
- `https://dev--healthchrono-web.netlify.app/terms` returned HTTP `200` (`hasITNinjas=true`, `hasOldInc=false`).
- `https://gethealthchrono.com/` returned HTTP `200` still serving prior production copy (`hasITNinjas=false`, `hasOldInc=true`, `has182=false`), confirming production was untouched.

# Verification Still Pending

- Human review of the `dev` preview URL before any future promotion to `main`.

# Evidence

- **Releases (`awwbaw3/HealthChrono-Web`):** PR `#8` (`9646c33`), PR `#9` (`b4cfad3`), PR `#10` (`99306de`), PR `#12` (`f8afbf9`, `dev` v1.2.2 `IT Ninjas LLC` & official FDA/NIH lookup disclosures); `origin/main` remains untouched at `ca651b4`.
- **Non-Production Netlify Deploys (`d1cb0e43-e1eb-443a-9fa3-4de384f2d915`):**
  - Current `dev` Alias Preview: `6b23f13cf17d2dad1110d6c1` (`https://dev--healthchrono-web.netlify.app`)
  - Previous `dev` Alias Preview: `6b236287d403dc59742364cf`

# Resume Instructions

Read `AGENTS.md`, `README.md`, and this file. `main` stays on `ca651b4` (`v1.1.0` at `https://gethealthchrono.com`) while `dev` holds `v1.2.2` deployed on `https://dev--healthchrono-web.netlify.app`.

# Notes

`gethealthchrono.com` is proxied through Cloudflare with Email Address Obfuscation enabled; direct Netlify preview/deploy URLs serve un-obfuscated `healthchrono@drit.ninja` strings.
