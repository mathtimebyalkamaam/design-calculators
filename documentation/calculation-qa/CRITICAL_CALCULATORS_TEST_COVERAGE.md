# Critical Calculators Master Test Coverage Summary — Phase 2B

**Execution Date:** 2026-12-20  
**Command:** `node --test tests/calculation-qa/critical/*.test.mjs`  
**Overall Runner Totals:** **7 Suites | 41 Tests | 38 Passed | 0 Failed | 3 Skipped (`REVIEW REQUIRED`)**

> [!IMPORTANT]
> **A passing automated test does NOT prove that an engineering calculation is correct or safe.** Several passing tests in this suite are **defect-confirmation tests** (explicitly asserting that a known P0/P1 bug currently occurs in the unmodified code). None of the 7 critical calculators is `INDEPENDENTLY VERIFIED`.

---

## 1. Per-Calculator Coverage Matrix

| Calculator | Test File | Total | Passed | Failed | Skipped (`REVIEW REQUIRED`) | Independent Reference Coverage | Remaining Unverified / Defective Formulas | Audit Validation Status |
|---|---|---:|---:|---:|---:|---|---|---|
| **Arc Flash** (`/arcflash`) | [`arcflash.test.mjs`](../../tests/calculation-qa/critical/arcflash.test.mjs) | 7 | 6 | 0 | 1 | Placeholder heuristic algebra only; **0** IEEE 1584-2018 benchmarks (licensed model absent) | `calculateArcingCurrent`, `calculateIncidentEnergy`, `AFB_mm=0`, `calculateShockBoundaries` (`<50 V`), `I_arc_min` | **`VALIDATION FAILED`** |
| **Battery Sizing** (`/battery-sizing`) | [`battery-sizing.test.mjs`](../../tests/calculation-qa/critical/battery-sizing.test.mjs) | 6 | 5 | 0 | 1 | Default 48V Lead-Acid Ah sizing & `VA`/`A`/`PF` conversion verified | `wattsPerCellTable` / `tempCorrectionFactors` (generic/unverified), `actualBackupTime` (`DoD` omitted), Ni-Cd `i3` | **`TECHNICAL REVIEW REQUIRED`** |
| **Breaker Sizing** (`/breaker-sizing`) | [`breaker-sizing.test.mjs`](../../tests/calculation-qa/critical/breaker-sizing.test.mjs) | 6 | 6 | 0 | 0 | Default Motor FLA, PCC/MCC design current, Transformer FLA & through-fault verified | Primary MV `Icu` (infinite bus), unused motor derating, zero/negative guards | **`VALIDATION FAILED`** |
| **Steam Flow** (`/steamflow`) | [`steamflow.test.mjs`](../../tests/calculation-qa/critical/steamflow.test.mjs) | 6 | 5 | 0 | 1 | `kg/h <-> lb/h` unit conversion & orifice `Cd` convergence range checked | Superheated polar virial EOS vs. IAPWS-IF97, `saturatedSteamDataMetric`, wet quality `x` & `tau <= 0` guards | **`VALIDATION FAILED`** |
| **PRV Sizing** (`/pressurereliefvalve`) | [`pressurereliefvalve.test.mjs`](../../tests/calculation-qa/critical/pressurereliefvalve.test.mjs) | 6 | 6 | 0 | 0 | Gas Critical (`API 520`), Steam Napier (`<=1500 psia`), Liquid (`Kv`) verified | Subcritical steam (`P2/P1 > 0.55`), subcritical gas `Kb`, `Kd/Kb/Kc > 0` guards, empirical `Tsat`/`Ksh` | **`VALIDATION FAILED`** |
| **Orifice Flow** (`/orifice-flow`) | [`orifice-flow.test.mjs`](../../tests/calculation-qa/critical/orifice-flow.test.mjs) | 5 | 5 | 0 | 0 | Liquid Metric default (`beta`, `Qv`) verified | Gas Expansion Factor $Y$ (P0 bug), Imperial `BPD` (P1 100× bug), `dP/Cd` guards, static `Cd` | **`VALIDATION FAILED`** |
| **SIL Verification** (`/sil`) | [`sil.test.mjs`](../../tests/calculation-qa/critical/sil.test.mjs) | 5 | 5 | 0 | 0 | `1oo1` Low-Demand `PFDavg` (`PTC=100%`) verified | `1oo2`/`2oo3`/`2oo4` `DD` terms (P0), `DC=100%` (P0), `T_eff_sq` (P0), `PFH` `Ti` (P1), Route 2H & SC | **`VALIDATION FAILED`** |
| **TOTAL** | **7 suites** | **41** | **38** | **0** | **3** | **Partial (core linear/steady-state cases only)** | **All 7 require remediation + specialist sign-off** | **0 Verified** |
