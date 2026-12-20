# Technical Audit Report: Orifice Flow Calculator (`orifice-flow.html`)

**Audit Date:** 2026-12-20  
**Calculator:** Orifice Flow Calculator  
**Public URL:** `/orifice-flow`  
**Source File:** [`orifice-flow.html`](../../../orifice-flow.html)  
**Audit Mode:** Read-Only (Phase 2B — no formulas, UI, or standards references modified)  
**Validation Status:** **`VALIDATION FAILED`** *(due to P0 broken Gas Expansion Factor $Y$ formula giving ~29% error at normal $\Delta P/P_1$, P0 missing `dP <= 0` / `Cd <= 0` validation yielding `NaN`, and P1 100× error in Imperial `BPD` output conversion)*

---

## 1. Executive Summary
`orifice-flow.html` computes volumetric and mass flow rates across a concentric orifice plate for **Liquid** and **Gas** services in Metric or Imperial units, along with Beta ratio ($\beta$), approach velocity factor ($E$), Reynolds number ($Re$), throat velocity, and permanent pressure loss.

While the **Liquid** core Bernoulli orifice equation ($Q_v = C_d Y A_o E \sqrt{2\Delta P/\rho}$) matches independent hand calculations, the audit uncovered **three critical/major defects**:
1. **P0 — Broken Gas Expansion Factor $Y$ (`orifice-flow.html:L3225`):** Uses `1 - (0.351 + 0.256*beta^4 + 0.93*beta^8) * (1 - Math.pow(x / k, 0.35))` instead of `1 - (...) * (1 - Math.pow(1 - x, 1 / k))`. At normal small pressure ratios ($x = \Delta P / P_1 = 0.01$), $Y$ drops to **`~0.71` (clamping at `0.667`)** instead of **`~0.997`**, underpredicting gas flow by **~29%–33%**!
2. **P0 — Missing `dP <= 0` and `Cd <= 0` Validation (`L2972–L2975`):** Negative `dP` causes `Math.sqrt(2 * dP / rho)` to output **`NaN`**, and `Cd <= 0` outputs zero or negative flow without an error.
3. **P1 — Imperial `BPD` Output Conversion Off by 100× (`L2784`):** `outputConversions['bpd'].factor` is `5434.36` instead of `543439.6` (`15850.323 GPM * 1440 / 42`), making Barrels Per Day (`BPD`) outputs **100× too small**.

---

## 2. Existing Calculation Methodology
1. Converts field inputs (`mm`/`in`, `Pa`/`psi`, `°C`/`°F`, `kg/m³`/`lb/ft³`, `Pa·s`/`lb/(ft·s)`) to SI.
2. For Gas, computes density via Ideal Gas Law $\rho_1 = (P_1 \cdot MW) / (R \cdot T_K)$ (assuming $Z = 1$).
3. Computes $\beta = d / D$, $A_o = \frac{\pi}{4} d^2$, and $E = 1 / \sqrt{1 - \beta^4}$.
4. Computes $Y$ (`1.0` for liquid; broken `L3225` formula for gas).
5. Computes $Q_v = C_d Y A_o E \sqrt{2 \Delta P / \rho_1}$, $Q_m = Q_v \rho_1$, $Re = 4 Q_m / (\pi D \mu)$, and converts $Q_v$ or $Q_m$ to the selected output unit.

---

## 3. Formula Inventory

| Quantity | Implemented JS Expression | Location |
|---|---|---|
| Gas Density ($\rho_1$) | `(P1_si * MW_si) / (8.314462618 * T_kelvin)` | `orifice-flow.html:L3114` |
| Approach Factor ($E$) | `1 / Math.sqrt(1 - Math.pow(beta, 4))` | `orifice-flow.html:L3169` |
| Gas Expansion Factor ($Y$) | `1 - (0.351 + 0.256*beta^4 + 0.93*beta^8)*(1 - Math.pow(x/k, 0.35))` *(BUG)* | `orifice-flow.html:L3225` |
| Volumetric Flow ($Q_v$) | `Cd * Y * Ao * E * Math.sqrt((2 * dP_si) / rho_si)` | `orifice-flow.html:L3330` |
| Reynolds Number ($Re$) | `(4 * massFlowRate_kgs) / (Math.PI * D_si * mu_si)` | `orifice-flow.html:L3382` |

---

## 4. Input / Output Inventory
- **Inputs:** `unit-system` (`metric`/`imperial`), `output-flow-type` (`volumetric`/`mass`), `output-flow-unit`, `orifice-diameter`, `pipe-diameter`, `differential-pressure`, `discharge-coefficient`, `fluid-type` (`liquid`/`gas`), `liquid-density`, `liquid-viscosity`, `molecular-weight`, `operating-temperature`, `absolute-pressure`, `specific-heat-ratio`, `gas-viscosity`.
- **Outputs:** `#result-table-body` (`Final Volumetric/Mass Flow Rate`, `Reynolds Number`, `Beta Ratio`, `Orifice Velocity`, `Permanent Pressure Loss`, `Expansion Factor (Y)`, `Density`, `SI Volumetric Flow (Qv)`, `SI Mass Flow (Qm)`).

---

## 5. Mathematical Verification & 6. Unit Verification
- **Liquid Metric Default (`d=50 mm, D=100 mm, dP=1000 Pa, Cd=0.61, rho=1000`):** Hand calculation $\beta = 0.5$, $E = 1.03280$, $A_o = 1.96350 \times 10^{-3}\text{ m}^2$, $Q_v = 1.74945 \times 10^{-3}\text{ m}^3/\text{s}$ — **exact match**.
- **P0 — Gas $Y$ Formula (`L3225`):** Mathematically inverted dependence on $x = \Delta P / P_1$: as $x \to 0$, $Y \to 0.667$ instead of $1.000$.
- **P1 — `BPD` Factor (`L2784`):** `5434.36` is `100×` smaller than `543,439.6 BPD/(m³/s)`.
- **P1 — `dP >= P1` (`x >= 1`) in Gas Mode:** Only warns at `x >= 0.75`; does not block unphysical `dP > P1`.

---

## 7. Test Cases & 8. Actual Results
Test suite: [`tests/calculation-qa/critical/orifice-flow.test.mjs`](../../../tests/calculation-qa/critical/orifice-flow.test.mjs) (`node --test`: **5 passed, 0 failed**).

| Case | Actual Output | Verification |
|---|---|---|
| Liquid Metric Default | `beta = 0.5`, `Qv = 1.7495e-3 m³/s` | **PASS** |
| Invalid `d >= D` (`100 >= 100`) | Aborts cleanly | **PASS** |
| Negative `dP = -1000 Pa` | Outputs `NaN` flow rate | **Confirmed P0** |
| Gas at small `dP/P1 = 0.00987` | `Y = 0.711` (instead of `~0.997`) | **Confirmed P0** |
| Imperial `BPD` (`1 psi`, `2 in` / `4 in`) | Outputs `25.76 BPD` (instead of `~2576 BPD`) | **Confirmed P1** |

---

## 9. Expected Results & Independent Derivation
- Liquid case: $Q_v = 0.61 \times 1.0 \times \frac{\pi}{4}(0.05)^2 \times \frac{1}{\sqrt{1 - 0.5^4}} \times \sqrt{2} = 0.00174945\text{ m}^3/\text{s}$.
- Gas $Y$ at $x = 0.00987, k = 1.4, \beta = 0.5$: $Y = 1 - (0.351 + 0.256(0.5)^4 + 0.93(0.5)^8)(1 - (1 - 0.00987)^{1/1.4}) = 0.9974$.

---

## 10. Engineering Limitations
- Uses user-supplied static `Cd` (no Reader-Harris/Gallagher iterative $Cd(Re, \beta)$ solver).
- Gas density assumes Ideal Gas Law ($Z = 1$) without compressibility factor input.

---

## 11. Standards-Reference Findings & 12. Copyright / Licensing Concerns
- `data/standards-register.json` lists `ISO 5167` (`LEGAL REVIEW REQUIRED`), `ISO 5167-2` (`LEGAL REVIEW REQUIRED`), and `API 14.3` as `Unverified`.

---

## 13. Safety Risks & 14. Exact Source-Code Locations
- **P0 (`L3225`):** Gas flow rate underpredicted by ~29%–33% at normal $\Delta P / P_1$.
- **P0 (`L2972–L2975`):** Negative `dP` outputs `NaN`; `Cd <= 0` outputs invalid flow.
- **P1 (`L2784`):** `bpd` output factor off by `100×`.
- Source locations: `unitsConfig`/`outputConversions` (`L2713–L2792`), `calculateFlow` (`L2956–L3704`).

---

## 15. Proposed Corrections (Do Not Implement Yet)
1. **P0:** Fix Gas Expansion Factor (`L3225`) to use `1 - Math.pow(1 - pressure_ratio_x, 1 / specificHeatRatioVal)` (ISO 5167-2).
2. **P0:** Enforce `dP_input > 0` and `0 < Cd <= 1` (`L2972–L2975`).
3. **P1:** Fix `outputConversions['bpd'].factor` from `5434.36` to `543439.6` (`L2784`), and block `dP_si >= P1_si` in Gas mode.
4. **P2:** Clarify static `Cd` & Ideal Gas ($Z=1$) assumptions in UI.

---

## 16. Required Specialist Reviews & 17. Recommended Priority
- **Instrumentation / Flow Measurement Engineer:** Review ISO 5167-2 gas expansibility equation, `Cd` iteration scope, and `Z`-factor handling.
- **Priority:** `P0` (Gas $Y$ bug + `dP/Cd` guards) -> `P1` (`BPD` 100× factor + `dP >= P1` block) -> `P2` (register verification).
