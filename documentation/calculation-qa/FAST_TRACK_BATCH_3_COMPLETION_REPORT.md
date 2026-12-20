# Fast-Track Phase 2C — Batch 3 Completion Report
## Breaker Sizing (`breaker-sizing.html`) + Battery Sizing (`battery-sizing.html`)

**Date:** 2026-12-20  
**Branch:** `phase-1a-standards-ip-governance`  
**Scope:** Strictly limited to `breaker-sizing.html`, `battery-sizing.html`, their test suites, and QA governance docs. No other calculators modified; no deployment/merge.

---

## 1. Corrections Implemented & Exact Formula Changes

### A. Breaker Sizing (`breaker-sizing.html`)
- **`BRK-P0-001` (Zero/Negative/Range Guards):** Verified Batch 1 strict `> 0` and `0 < PF, eff <= 1` guards across Motor, PCC/MCC, and Transformer modules.
- **`BRK-P0-002` (Transformer Primary Breaking Capacity):**
  - Separated transformer-limited secondary through-fault referred to primary (`reflectedPrimaryThroughFault`, `1.05 kA` for default 1000 kVA 11 kV/400 V 5% Z) from actual upstream MV interrupting rating (`requiredPrimaryBreakerIcu: "NOT CALCULATED — UPSTREAM MV FAULT LEVEL DATA REQUIRED."`). Updated Step 9 (`L2318`) accordingly.
- **`BRK-P1-001` (Motor Cable Derating Applied):**
  - **Old:** `minRequiredCableAmpacity = motorFLA * 1.25` (ignored `totalDeratingFactor`).
  - **New:** `deratedRequiredCableAmpacity = minRequiredCableAmpacity / totalDeratingFactor` (`92.72 A / 0.90 = 103.02 A` for default 37 kW conduit installation), displayed alongside base ampacity with explicit instruction to verify the selected `mm²` conductor datasheet rating.
- **`BRK-P1-002` & Overflow Handling:**
  - Fixed PCC/MCC Step 4 LaTeX so single-phase omits `1.732 ×`.
  - Replaced silent `6000 A` clamping across Motor, PCC/MCC, and Transformer with `"NO STANDARD RATING AVAILABLE"` when calculated frame exceeds `6000 A`.

### B. Battery Sizing (`battery-sizing.html`)
- **`BAT-P1-001` (DoD-Adjusted Usable Backup Time):**
  - **Old:** `(actualAhProvided * tempCorrectionFactor) / (avgLoadAmps * agingFactor * safetyFactor)` (`316.5 min` at 50% DoD).
  - **New:** `(actualAhProvided * depthOfDischargeValueForCalc * tempCorrectionFactor) / (avgLoadAmps * agingFactor * safetyFactor)` (`131.1 min` at 50% DoD for 85 Ah vs. 77.82 Ah / 120 min design), labeled `"Est. Usable Backup Time (DoD-Adjusted, Preliminary)"` with a preliminary constant-load notice.
- **`BAT-P1-002` (`IEEE 485 Derived Ah` Consistency):**
  - **New:** `wattsPerCellRequired = (avgLoadWatts / efficiency) / numSeriesUnits`, and `ieee485AhDerived = 100 * (wattsPerCellRequired / wattsPerCellBaseline) * (agingFactor * safetyFactor / tempCorrectionFactor)`.
- **`BAT-P1-003` (Ni-Cd `IEEE 1115` Restriction):**
  - Restricted `batteryType === 'nickel-cadmium'` with an explicit error pending verified manufacturer `Kt`/`K`-factor discharge curves for the complete duty profile (including Final High Load `i3`).
- **`BAT-P1-004` (Bounded Linear Temperature Interpolation) & Negative Load/Duration Guards:**
  - Replaced nearest-key `findNearestTemperature` with bounded linear interpolation `interpolateTemperatureFactor` (`-20°C` to `60°C`, e.g., `15°C -> 0.950`), rejecting out-of-range temperatures.
  - Added `< 0` validation on all individual load power and duration inputs.

---

## 2. Verification Results
- **All 7 Critical Test Suites (`node --test tests/calculation-qa/critical/*.test.mjs`):**
  - **7 Suites | 36 Tests | 33 Passed | 0 Failed | 3 Skipped (`REVIEW REQUIRED`)**
  - `breaker-sizing.test.mjs`: **5 passed, 0 failed**
  - `battery-sizing.test.mjs`: **4 passed, 1 skipped (`REVIEW REQUIRED`), 0 failed**
- **`vm.Script` JS Syntax Check (`breaker-sizing.html`, `battery-sizing.html`):** **0 errors**.
- **`git diff --check`:** **PASS** (exit code 0).

---

## 3. Remaining Restrictions, Legal Dependencies & Specialist Reviews
- **Remaining Restrictions:**
  - `battery-sizing.html`: Ni-Cd (`IEEE 1115`) mode restricted; `wattsPerCellTable` (generic 100 Ah VRLA) & `tempCorrectionFactors` remain flagged `LEGAL REVIEW REQUIRED`.
  - `breaker-sizing.html`: Primary MV `Icu` requires upstream utility fault MVA; embedded `cableData` & 3 HTML tables remain flagged `LEGAL REVIEW REQUIRED`.
- **Specialist Sign-Off:** Both calculators remain at `INTERNAL TESTING` / `REVIEW REQUIRED` pending independent **Electrical PE** review.
