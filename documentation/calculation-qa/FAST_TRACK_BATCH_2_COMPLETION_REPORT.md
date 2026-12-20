# Fast-Track Phase 2C — Batch 2 Completion Report
## Orifice Flow (`orifice-flow.html`) + PRV Sizing (`pressurereliefvalve.html`) + Steam Flow (`steamflow.html`)

**Date:** 2026-12-20  
**Branch:** `phase-1a-standards-ip-governance`  
**Scope:** Strictly limited to `orifice-flow.html`, `pressurereliefvalve.html`, `steamflow.html`, their test suites, and QA governance docs. No unrelated calculators modified; no deployment/merge.

---

## 1. Corrections Implemented & Exact Formula Changes

### A. Orifice Flow (`orifice-flow.html`)
- **`ORI-P0-001` — Gas Expansion Factor $Y$ (`L3222–L3275`):**
  - **Old Formula:** `1 - (0.351 + 0.256*beta^4 + 0.93*beta^8) * (1 - Math.pow(x / k, 0.35))` (dropped $Y \to 0.667$ as $x \to 0$).
  - **New Formula:** `1 - (0.351 + 0.256*beta^4 + 0.93*beta^8) * (1 - Math.pow(1 - x, 1 / k))` with `k > 1.0`, `x < 0.25` (ISO 5167-2 expansibility limit $P_2/P_1 \ge 0.75$), and `dP < P1`. Updated Step 4 MathJax display (`L3274`) to match.
  - **Before vs. After ($x = 0.01, \beta = 0.5, k = 1.4$):** Before `Y = 0.711` (~29% low) -> After `Y = 0.99735` (matches independent calculation `0.99735`).
- **`ORI-P1-001` — Imperial `BPD` Conversion Factor (`L2784`):**
  - **Old Factor:** `5434.36` -> **New Factor:** `543439.65` ($86,400\text{ s/day} \div 0.158987295\text{ m}^3/\text{bbl}$, `42 US gal/bbl`).
  - **Before vs. After (`d=2 in, D=4 in, dP=1 psi, rho=62.4`):** Before `25.76 BPD` -> After `~2577 BPD`.
- **`ORI-P0-002` & `ORI-P1-002`:** Batch 1 guards (`dP > 0`, `0 < Cd <= 1`, `dP < P1`, `x < 0.25`) verified.

### B. PRV Sizing (`pressurereliefvalve.html`)
- **`PRV-P0-001`:** Verified Batch 1 `0 < Kd, Kb, Kc <= 1` and `P_set > 0`, `Overpressure >= 0`, `P_back >= 0` guards.
- **`PRV-P1-001` (Subcritical Steam):** Retained Batch 1 block when `P2 / P1 > 0.55` (Napier choked equation is invalid for subcritical steam) and verified removal of `"Sonic Choked Flow confirmed"`.
- **`PRV-P1-002` (Subcritical Gas & `Kb`):** Verified subcritical gas (`r > r_cf`) with `Kb = 1.0` matches the independent `F2` equation (`5.3864 in²` at `Pset=20, Pback=18`), while retaining the restriction when `Kb < 1.0` (balanced bellows subcritical `Kb` curves require manufacturer/API data).

### C. Steam Flow (`steamflow.html`)
- **`STM-P0-001` & `STM-P1-001`:** Verified `0 <= x <= 1` (tested `x = 0`, `x = 1`, `x < 0`, `x > 1`, empty) and `dP < P1` (`tau > 0`) guards, plus `resultsSection` hiding on error.
- **`STM-P1-002` (Steam-Property Bounds & Disclosure):** Added explicit pressure bounds (`0.612 <= P1_kPa_a <= 22,064 kPaa` for saturated steam; `P1_bar_a <= 100 bara` and `Z > 0.1` for the 3-term polar virial superheated EOS), preventing silent clamping above the critical point or extreme EOS extrapolation.

---

## 2. Test & Build Verification Results
- **All 7 Critical Test Suites (`node --test tests/calculation-qa/critical/*.test.mjs`):**
  - **7 Suites | 38 Tests | 35 Passed | 0 Failed | 3 Skipped (`REVIEW REQUIRED`)**
  - All 3 Batch 2 suites (`orifice-flow.test.mjs`, `pressurereliefvalve.test.mjs`, `steamflow.test.mjs`) passed 100% of active tests.
- **`vm.Script` JS Syntax Check (`orifice-flow.html`, `pressurereliefvalve.html`, `steamflow.html`):** **0 errors**.
- **`git diff --check`:** **PASS** (exit code 0).

---

## 3. Remaining Restricted Modes, Legal Dependencies & Specialist Reviews
- **Remaining Restricted Modes:**
  - `pressurereliefvalve.html`: Subcritical steam (`P2/P1 > 0.55`) and subcritical gas with `Kb < 1.0`.
  - `steamflow.html`: Supercritical pressure (`> 22,064 kPaa`) and superheated virial EOS above `100 bara`.
  - `orifice-flow.html`: Gas pressure ratios `dP / P1 >= 0.25`.
- **Legal / Specialist Review:** All 3 calculators remain at `INTERNAL TESTING` / `REVIEW REQUIRED` pending independent Instrumentation/Process/Process-Safety Engineer sign-off and IP verification of embedded tables (`saturatedSteamDataMetric`, ASME/API orifice/steam tables).
