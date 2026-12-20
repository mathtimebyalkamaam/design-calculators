# Technical Audit Report: PRV Sizing Calculator (`pressurereliefvalve.html`)

**Audit Date:** 2026-12-20  
**Calculator:** PRV Sizing Calculator  
**Public URL:** `/pressurereliefvalve`  
**Source File:** [`pressurereliefvalve.html`](../../../pressurereliefvalve.html)  
**Audit Mode:** Read-Only (Phase 2B — no formulas, UI, or standards references modified)  
**Validation Status:** **`VALIDATION FAILED`** *(due to P0 missing `Kd`/`Kb`/`Kc > 0` validation producing `Infinity`, and P1 hardcoded "Sonic Choked Flow confirmed" in Steam mode regardless of backpressure ratio)*

---

## 1. Executive Summary
`pressurereliefvalve.html` sizes Pressure Relief Valves (PRVs) for **Gas/Vapor**, **Steam**, and **Liquid** services in US customary units (`psig`, `lb/hr`, `GPM`, `°F`, `in²`) and matches required area against standard API 526 orifice designations.

Independent hand calculations confirm that the **Gas Critical Flow**, **Steam Napier** (below 1500 psia), and **Liquid Iterative Viscosity (`Kv`)** formulas match API 520 Part I equations on valid choked/standard inputs. However, the audit identified critical defects:
- **P0 — `Kd`, `Kb`, `Kc` Not Validated (`L2347–L2349`):** Entering `0`, negative values, or `NaN` for `Kd`, `Kb`, or `Kc` causes division by zero (`Infinity in²`).
- **P1 — Steam Mode Assumes Choked Flow Without Checking `P2 / P1` (`L2517–L2531`, `L2559`):** Step 3 hardcodes `Status: Sonic Choked Flow confirmed` even when `P2 / P1 > 0.55` (e.g. `r = 0.89`), where Napier's choked-flow equation overpredicts capacity and **undersizes** the valve.
- **P1 — Subcritical Gas Branch Omits `Kb` (`L2408`):** `A_req = (W / (735 * F2 * Kd * Kc)) * sqrt(...)` omits `Kb` (relevant for balanced bellows valves in subcritical service).

---

## 2. Existing Calculation Methodology
1. Computes $P_1 = P_{\text{set}}(1 + \text{OP}/100) + 14.7$ and $P_2 = P_{\text{back}} + 14.7$.
2. **Gas (`L2388–L2410`):** Computes $r_{cf} = (2/(k+1))^{k/(k-1)}$ and $r = P_2 / P_1$; selects critical (`C = 520 * sqrt(...)`) or subcritical (`735 * F2`).
3. **Steam (`L2513–L2531`):** Uses Napier equation $A = W / (51.5 \cdot P_1 \cdot K_d \cdot K_N \cdot K_{sh} \cdot K_b \cdot K_c)$ with $K_N$ above `1500 psia` and approximate $T_{\text{sat}} \approx 115.1 P_1^{0.225}$, $K_{sh} = 1 / (1 + 0.00065(T_F - T_{\text{sat}}))$.
4. **Liquid (`L2643–L2688`):** Solves $A = \frac{Q}{38 K_d K_w K_c K_v}\sqrt{G / \Delta P}$ with 20-iteration viscosity correction $K_v(Re)$.

---

## 3. Formula Inventory
- Gas Critical `C`: `520 * Math.sqrt(k * Math.pow(2 / (k + 1), (k + 1) / (k - 1)))` (`L2400`)
- Gas Subcritical `F2`: `Math.sqrt((k / (k - 1)) * Math.pow(r, 2 / k) * ((1 - Math.pow(r, (k - 1) / k)) / (1 - r)))` (`L2402`)
- Steam `KN`: `(0.1906 * P1 - 1000) / (0.2292 * P1 - 1061)` for `1500 < P1 <= 3200` (`L2519–L2520`)
- Liquid `Kv`: `Math.pow(0.9935 + 2.878 / Math.sqrt(Re) + 342.75 / Math.pow(Re, 1.5), -1)` (`L2670`)

---

## 4. Input / Output Inventory
- **Inputs:** `fluid-type` (`gas`/`steam`/`liquid`), `valve-type` (`conventional`/`bellows`/`pilot`), `set-pressure` (`psig`), `overpressure` (`%`), `back-pressure` (`psig`), `kd`, `kb`, `kc`, plus service-specific `mass-flow`, `temp`, `mw`, `k-value`, `z-factor`, `vol-flow`, `sg`, `viscosity`.
- **Outputs:** `#results-tbody` (`P1`, `A_req`, `Kv` or `Fr`, `Selected API Orifice`, `Flange Sizing`, `Code Sizing Status`).

---

## 5. Mathematical Verification & 6. Unit Verification
- **Gas Critical Case (`W=10000, Pset=100, 10% OP, Pback=0, T=100F, MW=28.97, k=1.4, Z=1, Kd=0.975`):** Hand calculation $P_1 = 124.7\text{ psia}$, $C = 356.063$, $A_{\text{req}} = 1.0152\text{ in}^2$ — **exact match**.
- **Steam Napier Case (`W=20000, Pset=150, 10% OP, T=370F, Kd=0.975`):** Hand calculation $P_1 = 179.7\text{ psia}$, $A_{\text{req}} = 2.2165\text{ in}^2$ — **exact match**.
- **Liquid Case (`Q=500 GPM, G=1.0, mu=1 cP, dP=110 psi, Kd=0.65`):** Hand calculation $A_{\text{req}} \approx 1.936\text{ in}^2$ — **exact match**.
- **P0 `Kd = 0` Defect:** Produces `Infinity in²` (`L2405`, `L2530`, `L2663`).
- **P1 Subcritical Steam Defect:** Hardcoded `"Sonic Choked Flow confirmed"` when $P_2/P_1 > 0.55$ (`L2559`).

---

## 7. Test Cases & 8. Actual Results
Test suite: [`tests/calculation-qa/critical/pressurereliefvalve.test.mjs`](../../../tests/calculation-qa/critical/pressurereliefvalve.test.mjs) (`node --test`: **6 passed, 0 failed**).

| Case | Actual Output | Verification |
|---|---|---|
| Gas Critical (`W=10000, 100 psig`) | `P1 = 124.7 psia`, `A_req = 1.015 in²` | **PASS** |
| Steam Saturated (`W=20000, 150 psig`) | `A_req = 2.217 in²` | **PASS** |
| Liquid (`Q=500 GPM, 1 cP`) | `A_req = 1.936 in²` | **PASS** |
| `Kd = 0` | `A_req = Infinity in²` | **Confirmed P0** |
| Subcritical Steam (`P2/P1 = 0.891`) | Hardcodes `"Sonic Choked Flow confirmed"` | **Confirmed P1** |
| `P_set = 0` | Aborts cleanly | **PASS** |

---

## 9. Expected Results & Independent Derivation
All 3 valid reference cases match independent first-principles API 520 / Napier / liquid orifice calculations within `< 0.5%`.

---

## 10. Engineering Limitations
- US customary units only (`psig`, `lb/hr`, `GPM`, `°F`).
- Steam `T_sat` and `K_sh` use empirical approximations rather than IAPWS/ASME steam tables and API 520 Table 27.
- Two-phase / flashing relief (Omega method) is not supported.

---

## 11. Standards-Reference Findings & 12. Copyright / Licensing Concerns
- `data/standards-register.json` lists 14 standards (`ASME Section VIII`, `ASME B`, `ASME C`, `API 520`, `API 521`, `API 526`, `ISO 4126`, etc.) as `Unverified`; 3 ASME entries carry `LEGAL REVIEW REQUIRED`.

---

## 13. Safety Risks & 14. Exact Source-Code Locations
- **P0 (`L2347–L2349`):** `Kd = 0`, `Kb = 0`, or `Kc = 0` produces `Infinity` area.
- **P1 (`L2559`):** Subcritical steam backpressure (`P2/P1 > ~0.55`) is not flagged and undersizes the PRV.
- `calculatePRV`: `pressurereliefvalve.html:L2337–L2882`.

---

## 15. Proposed Corrections (Do Not Implement Yet)
1. **P0:** Validate `0 < Kd <= 1`, `0 < Kb <= 1`, `0 < Kc <= 1`.
2. **P1:** Check `P2 / P1 <= 0.55` in Steam mode and warn/block or switch to subcritical vapor sizing when `P2 / P1 > 0.55`.
3. **P1:** Include `Kb` (or clarify `Kd * Kb * Kc`) in subcritical gas sizing (`L2408`) and add `> P_max` / `API 526` max-orifice (`T`-orifice `26.0 in²`) overflow warning.

---

## 16. Required Specialist Reviews & 17. Recommended Priority
- **Process Safety / Relief Systems Engineer:** Review subcritical steam handling, `Kb`/`Kw` backpressure curves, and API 520 Part I alignment.
- **Priority:** `P0` (`Kd/Kb/Kc` guards) -> `P1` (subcritical steam check + `Kb` in subcritical gas) -> `P2` (register verification).
