# Technical Audit Report: SIL Verification Calculator (`sil.html`)

**Audit Date:** 2026-12-20  
**Calculator:** SIL Verification Calculator  
**Public URL:** `/sil`  
**Source File:** [`sil.html`](../../../sil.html)  
**Audit Mode:** Read-Only (Phase 2B-3 — no formulas, UI, or standards references modified)  
**Validation Status:** **`VALIDATION FAILED`** *(due to P0 redundant-voting DD unavailability bug in `1oo2`/`2oo3`/`2oo4`, P0 `DC = 100%` `lambda_dd = 0` bug, P0 imperfect-proof-test `T_eff_sq` overweighting, and P1/P2 architectural/route and OSHA PSM issues)*

---

## 1. Executive Summary
`sil.html` evaluates a 3-subsystem Safety Instrumented Function (**Sensor**, **Logic Solver**, **Final Element**) across `1oo1`, `1oo2`, `2oo2`, `2oo3`, and `2oo4` voting architectures in **Low Demand (`PFDavg`)** and **High/Continuous Demand (`PFH`)** modes, combining quantitative limits with **Route 1H** architectural constraints (`getArchitecturalSIL`).

While `1oo1` low-demand `PFDavg` with `PTC = 100%` matches first-principles reliability math, the audit uncovered **three P0 mathematical defects** and **several P1/P2 functional-safety & legal issues**:
1. **P0 — `1oo2` / `2oo3` / `2oo4` Treat Single-Channel `DD` Failures as Total SIF Failures (`L2011–L2024`):** Adds `+ 2*(1-betaD)*lambda_dd*mttr + betaD*lambda_dd*mttr` (`1oo2`), `+ 3*lambda_dd*mttr` (`2oo3`), and `+ 4*lambda_dd*mttr` (`2oo4`). This **penalizes** redundant `2oo3` voting with **3× higher `DD` unavailability than `1oo1`**, violating voting redundancy physics.
2. **P0 — `SFF = 100%, DC = 100%` Sets `lambda_dd = 0` (`L1982–L1988`):** When `DC = 100%`, `lambda_d` is set to `lambda_du` (`0`), forcing `lambda_dd = 0` and treating 100% of failures as safe (`lambda_s`), yielding near-zero `PFDavg` regardless of `MTTR`.
3. **P0 — Imperfect Proof-Test `T_eff_sq` / `T_eff_cb` Error (`L2000–L2002`):** `T_eff_sq = ptc^2 * Ti^2 / 3 + (1 - ptc^2) * T_M^2 / 3` overweights the mission-time squared term by `(1 + PTC)` (e.g., `0.19` instead of `(1 - 0.9)^2 = 0.01` at `PTC = 90%`) and omits the `PTC * (1 - PTC)` cross-term.
4. **P1 — High-Demand `PFH` for `1oo2` / `2oo3` Omits `Ti` for `DU` Coincidences (`L2031`, `L2035`):** Uses `mttr` instead of `Ti / 2` (or `t_CE`) for `lambda_du^2` coincidences, underestimating `PFH` for undetected dangerous failures by orders of magnitude.
5. **P1 — Route 2H & Systematic Capability Omitted (`L2113–L2135`):** Only Route 1H (`SFF`/`HFT`) is implemented (no Route 2H prior-use logic despite UI mention); no Systematic Capability (`SC`) check exists; `"SIF Design Compliant"` (`L2142`) overstates what quantitative + Route 1H alone can establish.
6. **P1 — Overstated OSHA PSM Claim (`L1352`):** States *"SIL verification is legally required by OSHA (PSM 1910.119)"*, whereas OSHA 29 CFR 1910.119 mandates RAGAGEP rather than a universal statutory SIL verification rule.

---

## 2. Formula Inventory (As Implemented)

| Quantity | Implemented JS Expression | Location |
|---|---|---|
| Dangerous Undetected Rate ($\lambda_{DU}$) | `lambdaFIT * 1e-9 * (1 - sff)` | `sil.html:L1979–L1980` |
| Dangerous Rate ($\lambda_D$) | `Math.abs(dc - 1) < 1e-4 ? lambda_du : Math.min(lambda_du / (1 - dc), lambdaTotal)` | `sil.html:L1982–L1987` |
| Effective Intervals ($T_{\text{eff}}, T_{\text{eff}}^2$) | `ptc*(Ti/2) + (1-ptc)*(Tm/2)`; `(ptc^2*Ti^2/3) + ((1-ptc^2)*Tm^2/3)` | `sil.html:L2000–L2001` |
| `1oo1` `PFDavg` | `lambda_du * (T_eff + mttr) + lambda_dd * mttr` | `sil.html:L2008` |
| `1oo2` `PFDavg` | `2*(1-beta)^2*lambda_du^2*(T_eff_sq + Ti*mttr + mttr^2) + beta*lambda_du*(T_eff + mttr) + 2*(1-betaD)*lambda_dd*mttr + betaD*lambda_dd*mttr` | `sil.html:L2010–L2013` |
| `2oo2` `PFDavg` | `2*(1-beta)*lambda_du*(T_eff + mttr) + beta*lambda_du*(T_eff + mttr) + 2*lambda_dd*mttr` | `sil.html:L2015–L2017` |
| `2oo3` `PFDavg` | `6*(1-beta)^2*lambda_du^2*(T_eff_sq + Ti*mttr + mttr^2) + beta*lambda_du*(T_eff + mttr) + 3*lambda_dd*mttr` | `sil.html:L2019–L2021` |
| `1oo2` / `2oo3` `PFH` | `2*(1-beta)^2*lambda_du^2*mttr + beta*lambda_du` / `6*(1-beta)^2*lambda_du^2*mttr + beta*lambda_du` | `sil.html:L2031`, `L2035` |
| SIF Combination | `sifPfd = sRes.pfdAvg + lsRes.pfdAvg + feRes.pfdAvg`; `achievedSIL = Math.min(quantSIL, archSILs)` | `sil.html:L2057–L2076` |

---

## 3. Inputs & Outputs
- **SIF Settings:** `demand-mode` (`low`/`high`), `sil-target` (`1`–`4`), `mission-time` (years).
- **Per-Subsystem (`sensor-`, `logic-`, `final-`):** `type` (`TypeA`/`TypeB`), `arch` (`1oo1`, `1oo2`, `2oo2`, `2oo3`, `2oo4`), `lambda` (FIT), `sff` (%), `dc` (%), `beta` (%), `ti` (years), `ptc` (%), `mttr` (hours).
- **Outputs:** `#status-card` (`SIL achieved`, `Average PFD` / `RRF` or `PFH`), subsystem table, 10-step MathJax breakdown, recommendations.

---

## 4. Independent Verification Cases & Results
Test suite: [`tests/calculation-qa/critical/sil.test.mjs`](../../../tests/calculation-qa/critical/sil.test.mjs) (`node --test`: **5 passed, 0 failed**).

| Case | Actual Output | Verification |
|---|---|---|
| `1oo1` Low-Demand (`PTC=100%`, `Ti=1 yr`, `MTTR=24h`, `DC=0%`) | `PFDavg = 4.6242e-3`, `SIL 1` (Arch limit) | **PASS** (matches analytical `0.0046242`) |
| Invalid `SFF < DC` (`50% < 80%`) | Aborts cleanly | **PASS** |
| Invalid `lambda = 0 FIT` | Aborts cleanly | **PASS** |
| `2oo3` vs `1oo1` with `DC = 90%`, `MTTR = 100h` | `PFD(2oo3) > 2 × PFD(1oo1)` | **Confirmed P0** (`3*lambda_dd*mttr` bug) |
| `SFF = 100%`, `DC = 100%`, `MTTR = 100h` | `lambda_dd = 0`, `PFD < 1e-6` | **Confirmed P0** (`DC=100%` bug) |

---

## 5. Mathematical & Functional-Safety Findings
1. **P0:** Single-channel `DD` terms (`2*(1-betaD)*lambda_dd*mttr` in `1oo2`, `3*lambda_dd*mttr` in `2oo3`, `4*lambda_dd*mttr` in `2oo4`) falsely treat detected single-channel failures as loss of the redundant safety function (only common-cause $\beta_D \lambda_{DD} \cdot MTTR$ + second-order coincidences apply unless fail-safe trip is disabled).
2. **P0:** `DC = 100%` (`L1982`) sets `lambda_dd = 0` instead of allowing `lambda_d` / `lambda_dd` input directly.
3. **P0:** `T_eff_sq` (`L2001`) uses `(1 - ptc^2) * Tm^2 / 3` instead of separating tested (`PTC * lambda_du`) and untested (`(1 - PTC) * lambda_du`) failure populations.
4. **P1:** `PFH` for `1oo2` / `2oo3` (`L2031`, `L2035`) uses `mttr` instead of `Ti / 2` for `DU` failures.
5. **P1:** Missing `beta`, `Ti`, `PTC`, `MTTR`, `missionYears`, and `> 100%` validation (`SFF`, `DC`, `PTC`, `beta` can exceed `100%`).
6. **P1:** `TypeA` with `SFF >= 99%` and `HFT = 0` returns `SIL 4` (`L2120`), whereas IEC 61508-2 Table 2 caps `HFT = 0` at `SIL 3`.

---

## 6. Standards-Reference, Legal & IP Findings
- **OSHA PSM Claim (`L1352`):** `"SIL verification is legally required by OSHA (PSM 1910.119)"` is legally overstated and must be qualified (OSHA 1910.119 requires RAGAGEP, not a blanket statutory SIL verification mandate).
- **Compliance Banner (`L2142`):** `"SIF Design Compliant"` conflates quantitative + Route 1H screening with full IEC 61511 compliance (which also requires SRS, Systematic Capability, Route 2H/1H verification, and Functional Safety Assessment).
- **Standards Register:** `IEC 61511` (`LEGAL REVIEW REQUIRED`), `IEC 61508`, `ISA 84`, `EN 50126/50128/50129`, and `ISO 26262` are all `Unverified`.

---

## 7. Exact Source-Code Locations
- OSHA PSM claim: `sil.html:L1352`
- `performSILCalculation`: `sil.html:L1917–L2111` (`calculateSubsystem`: `L1978–L2051`)
- `getArchitecturalSIL`: `sil.html:L2113–L2135`
- `renderDashboard`: `sil.html:L2137–L2173`

---

## 8. Proposed Corrections & Specialist Review Requirements (Do Not Implement Yet)
1. **P0:** Fix `1oo2`, `2oo3`, and `2oo4` `PFDavg` `DD` terms (use $\beta_D \lambda_{DD} MTTR$ + second-order terms), fix `DC = 100%` / `lambda_du` / `lambda_dd` input separation (accept $\lambda_{DU}$ & $\lambda_{DD}$ directly or $\lambda_D$ + $DC$), and fix `T_eff_sq`/`T_eff_cb` imperfect proof-testing equations.
2. **P1:** Fix `PFH` `1oo2`/`2oo3` `DU` coincidence downtime (`Ti/2` vs `mttr`), cap `TypeA` `HFT = 0` at `SIL 3`, add `0–100%` and `> 0` bounds validation, and revise OSHA PSM (`L1352`) and `"SIF Design Compliant"` (`L2142`) wording.
3. **Required Specialist Review:** **TÜV / CFSE Functional Safety Engineer** must independently verify all voting equations, Route 1H/2H constraints, and Systematic Capability separation before any production sign-off.
