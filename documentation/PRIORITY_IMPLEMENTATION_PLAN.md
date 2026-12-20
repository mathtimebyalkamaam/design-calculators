# Priority Implementation Plan

**Audit Date:** 2026-12-20 (Read-Only Technical Audit)
Each phase below should be implemented **one phase at a time** on a dedicated Git branch, verified against `EXISTING_FUNCTIONALITY_BASELINE.md`, and logged in `CHANGELOG.md`.

| Priority | Phase | Scope | Key Actions | Verification Gate |
|---|---|---|---|---|
| **P0** | Phase 1: Legal Claims & IP Compliance | All 207 pages + `COPYRIGHT_IP_REGISTER.md` | Replace *"standards-compliant"* in `.rtx-sub` across 207 pages with qualified wording; qualify `approved by` / `certified` phrasing in `about.html`, `articlesil.html`, `belt-pulley.html`, `fan-laws.html`, `gas.html`, and Verification Cards; flag `pipescheduletool.html` `PIPE_DATA` & standard tables for legal sign-off. | Zero prohibited compliance/certification phrases; IP register updated. |
| **P0** | Phase 2: Division-by-Zero & Input Edge Guards | 13 calculators (`TR-01`) | Inspect denominator calculations in the 13 flagged calculators; add explicit `<= 0` / `=== 0` input guards without altering verified formulas. | Regression tests on zero/negative/boundary inputs; `vm.Script` pass. |
| **P1** | Phase 3: Automated Equation Regression Suite | Top 30+ core calculators (`tests/`) | Expand `tests/prv-examples.js` pattern into automated JSDOM/Node test suites locking calculated outputs against hand-verified benchmarks. | 100% test pass before any formula or UI refactor. |
| **P1** | Phase 4: Standard Editions & CDN Pinning | `TR-02`, `TR-03` | Pin `vis-network` in `wirelesshart.html`, standardize `jspdf-autotable` to `3.8.3`, and add qualified edition references where verified. | Headless check on PDF & network diagram rendering. |
| **P2** | Phase 5: GDPR Consent Mode Default & Page Weight | `SU-02`, `SU-04` | Set default Consent Mode v2 state before `gtag('config')`; extract duplicated inline calculator form/card CSS into shared stylesheets; clean `scratch/`. | Lighthouse / Core Web Vitals & dark-mode visual check. |
| **P3** | Phase 6: Verified Worked Examples & UX Polish | `SU-03`, `SU-05` | Add hand-verified numerical worked examples matching JS engines to Verification Cards; wrap wide tables in explicit `.table-responsive`. | Worked example values match live calculator outputs 1:1. |
