# Technical Audit Report: Steam Flow Calculator (`steamflow.html`)

**Audit Date:** 2026-12-20  
**Calculator:** Steam Flow Calculator  
**Public URL:** `/steamflow`  
**Source File:** [`steamflow.html`](../../../steamflow.html)  
**Audit Mode:** Read-Only (Phase 2B — no formulas, UI, or standards references modified)  
**Validation Status:** **`VALIDATION FAILED`** *(due to P0 unvalidated wet-steam quality `x` allowing `NaN`/unphysical density, P1 `dP >= P1` producing `NaN`, and P1 superheated approximation labeled as IAPWS-IF97)*

---

## 1. Executive Summary
`steamflow.html` computes mass flow rate ($q_m$), thermal heat rate, volumetric flow, Reynolds number ($Re_D$), discharge coefficient ($C_d$), expansibility factor ($\varepsilon$), and permanent pressure loss across **Orifice Plates** (Reader-Harris/Gallagher), **ISA 1932 / Long-Radius Nozzles**, and **Venturi Tubes** for saturated dry, saturated wet, and superheated steam.

While the core Reader-Harris/Gallagher $C_d$ equation, thermal expansion $F_a$, and 20-iteration fixed-point solver are cleanly structured, the audit identified:
- **P0 — Wet Steam Quality `x` Unvalidated (`L2695–L2699`):** `x` is not checked for `isNaN(x)`, `x < 0`, or `x > 1`. Entering `x = 1.5` or negative `x` produces unphysical or negative specific volume (`v_wet < 0` -> `Math.sqrt(2 * dP_Pa * rho1) = NaN`).
- **P1 — `dP >= P1` (`tau <= 0`) Not Blocked (`L2729–L2741`):** `tau = (P1_Pa_a - dP_Pa) / P1_Pa_a` can be `<= 0`, causing `Math.pow(tau, 1 / kappa)` / `Math.sqrt(...)` to output `NaN`.
- **P1 — Superheated Properties Approximation vs. IAPWS-IF97 Label (`L2532–L2556`, `L2708–L2711`, `L2829`):** Step 1 claims IAPWS-IF97, whereas superheated density uses a 3-term polar virial EOS and enthalpy uses a linear `Cp_super` estimate.

---

## 2. Existing Calculation Methodology
1. Validates positive `D`, `d`, `P1`, `dP`, `kappa`, `d < D`, and `T1 > T_sat + 0.1` (for superheated).
2. Interpolates `saturatedSteamDataMetric` or solves polar virial EOS for superheated density/compressibility.
3. Applies thermal expansion $F_a = 1 + \alpha (T - 20)$ to `d` and `D`, then computes hot $\beta = d_{\text{hot}} / D_{\text{hot}}$.
4. Computes $\varepsilon$ (ISO 5167-2 empirical formula for orifice; isentropic expansion for nozzle/venturi).
5. Iterates up to 20 times (`|Cd_new - Cd| < 1e-6`) solving $q_m = C_d E \varepsilon (\frac{\pi}{4} d_{\text{hot}}^2)\sqrt{2\Delta P \rho_1}$ and $Re_D = 4 q_m / (\pi \mu D_{\text{hot}})$.

---

## 3. Formula Inventory
- **Orifice $C_d$ (`L2561–L2587`):** Reader-Harris/Gallagher (1998) equation with `corner`, `d_d2`, and `flange` taps + `D < 71.12 mm` correction.
- **Nozzle $C_d$ (`L2588–L2596`):** ISA 1932 and ASME Long-Radius nozzle equations.
- **Venturi $C_d$ (`L2597–L2601`):** Fixed `0.995` (machined), `0.984` (as-cast), `0.985` (welded).
- **Dynamic Viscosity (`L2716`):** Polynomial fit in $T_1$ ($^\circ\text{C}$) and $P_1$ (bar).
- **Permanent Pressure Loss (`L2781–L2789`):** `dP * (1 - beta^1.9)` (orifice), `dP * (1 - beta^1.9)/(1 + 0.5*beta^2)` (nozzle), `0.12 * dP` (venturi).

---

## 4. Input / Output Inventory
- **Inputs:** `flow-element`, `element-subtype`, `steam-type`, `plate-material`, `pipe-material`, `pipe-id` (`mm`/`in`), `orifice-bore` (`mm`/`in`), `p1` (`psig`/`barg`/`kpag`/`bara`/`kpaa`), `t1` (`C`/`F`), `quality` (`0–1`), `dp` (`inH2O`/`kPa`/`mbar`/`psi`), `isentropic-exp`.
- **Outputs:** `#results-tbody` (`Mass Flow Rate` in `lb/hr` & `kg/h`, `Thermal Power`, `Volumetric Flow`, `Steam Properties`, `Cd`, `Re_D`, `Epsilon`, `Beta`, `Velocity`, `PPL`).

---

## 5. Mathematical Verification & 6. Unit Verification
- **Dimensional & Unit Checks:** `in -> m` (`* 0.0254`), `mm -> m` (`* 0.001`), `psig/barg/kpag` atmospheric offsets (`14.696 psi`, `1.01325 bar`, `101.325 kPa`), `inH2O -> Pa` (`* 249.08891`), `kg/s -> lb/h` (`* 3600 * 2.2046226 = 7936.6414`) are all dimensionally consistent.
- **P0 Wet Quality Bug:** `quality` lacks `0 <= x <= 1` bounds.
- **P1 `tau <= 0` Bug:** `dP >= P1` yields `NaN` in `Epsilon` and `q_m`.

---

## 7. Test Cases & 8. Actual Results
Test suite: [`tests/calculation-qa/critical/steamflow.test.mjs`](../../../tests/calculation-qa/critical/steamflow.test.mjs) (`node --test`: **5 passed, 1 skipped `REVIEW REQUIRED`, 0 failed**).

| Case | Actual Output | Finding |
|---|---|---|
| Default Dry Saturated Orifice | `Cd ~ 0.60–0.63`, `lb/h = 2.20462 * kg/h` | **PASS** |
| Bore >= Pipe ID (`100 >= 100 mm`) | Aborts cleanly | **PASS** |
| Superheated `T1 <= T_sat` | Aborts cleanly | **PASS** |
| Wet Quality `x = 1.5` | Accepted without error | **Confirmed P0** |
| `dP = 15 kPa > P1 = 10 kPaa` | `Epsilon = NaN` | **Confirmed P1** |
| IAPWS-IF97 / ISO 5167 Benchmark | `# SKIP` | **`REVIEW REQUIRED`** |

---

## 9. Expected Results & Independent Derivation
- Unit conversion check: $q_{\text{lb/h}} = q_{\text{kg/h}} \times 2.20462262$ verified to `< 0.1%`.
- Full IAPWS-IF97 steam-table/EOS benchmark marked **`REVIEW REQUIRED`** (requires licensed IAPWS-IF97 / ISO 5167 reference data).

---

## 10. Engineering Limitations
- Assumes single-phase steam or homogeneous wet mixture; omits drain-hole / two-phase James correction.
- Normal volumetric flow `Q_n` uses idealized `0.804 kg/Nm³` STP dry-steam gas constant.

---

## 11. Standards-Reference Findings & 12. Copyright / Licensing Concerns
- `data/standards-register.json` lists 9 standards (`ISO 5167` Parts 1–4, `ASME MFC-3M`, `IAPWS R`, `IS 14615`, `ISA 1932`, `ASME S`) as `Unverified` and `LEGAL REVIEW REQUIRED`.
- Contains 3 HTML tables and `saturatedSteamDataMetric` lookup table (`LEGAL REVIEW REQUIRED`).

---

## 13. Safety Risks & 14. Exact Source-Code Locations
- `interpolateSaturated`: `steamflow.html:L2507–L2530`
- `getSuperheatedSteamProperties`: `steamflow.html:L2532–L2556`
- `calculateCd`: `steamflow.html:L2559–L2603`
- `calculateFlow`: `steamflow.html:L2606–L2971` (`wet` quality at `L2695`, `tau` at `L2730`)

---

## 15. Proposed Corrections (Do Not Implement Yet)
1. **P0:** Validate `0 <= x <= 1` (`!isNaN(x)`) in `saturated_wet` mode.
2. **P1:** Block `dP_Pa >= P1_Pa_a` (`tau <= 0`) and warn when `tau < 0.75` (ISO 5167 expansibility limit).
3. **P1:** Clarify in UI/Step 1 that superheated properties use a polar virial EOS + `Cp` estimate rather than full IAPWS-IF97.

---

## 16. Required Specialist Reviews & 17. Recommended Priority
- **Mechanical / Process Flow Engineer:** Review ISO 5167 bounds, wet-steam handling, and superheated EOS accuracy.
- **Legal / IP Review:** Verify `saturatedSteamDataMetric` and HTML tables.
- **Priority:** `P0` (`x` bounds) -> `P1` (`tau <= 0` guard + IAPWS-IF97 wording) -> `P2` (register verification).
