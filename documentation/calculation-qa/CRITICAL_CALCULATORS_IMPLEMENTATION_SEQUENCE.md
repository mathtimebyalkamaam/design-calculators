# Critical Calculators Correction Dependency & Implementation Sequence

**Date:** 2026-12-20  
**Rule:** Safety-critical calculators must be remediated **individually** (never combine different safety-critical calculators into a single code change). Each remediation requires an Engineering Change Control record (`ENGINEERING_CHANGE_CONTROL.md`), updated JSDOM tests, and independent specialist sign-off before status can move from `INTERNAL TESTING` to `INDEPENDENTLY VERIFIED`.

---

## 1. Dependency & Sequencing Rules
1. **No Shared Calculation Library Exists:** All 7 critical calculators are self-contained `.html` files; fixing one does not break another, but common validation/UI patterns must still be evaluated per calculator's physical domain.
2. **Immediate P0-A Risk Mitigation First:** Production-facing misleading claims (`ARC-P0-001` IEEE 1584-2018 claim, `BRK-P0-002` primary Icu label, `SIL-P1-002`/`SIL-P1-003` compliance & OSHA claims) do **not** require licensed equation tables and should be mitigated or gated first.
3. **Zero/NaN/Math Fixes Before UI Polish:** Input bounds (`ORI-P0-002`, `STM-P0-001`, `PRV-P0-001`, `BRK-P0-001`) and self-contained equation fixes (`ORI-P0-001`, `ORI-P1-001`, `ARC-P0-003`) have no external licensing blockers and can be fixed cleanly per calculator.
4. **Licensed/Specialist-Gated Models Last (with Interim Restriction):** `ARC-P0-001`/`ARC-P0-002` (IEEE 1584-2018 polynomial model) and `SIL-P0-001`–`SIL-P1-002` (IEC 61508-6 / 61511 voting & Route 2H/SC) require specialist verification and/or publisher licensing.

---

## 2. Recommended Single-Calculator Implementation Sequence (Phase 2C+)

| Step | Target Calculator | Defect IDs Addressed | Prerequisites / Dependencies | Specialist & Legal Gate |
|---|---|---|---|---|
| **Stage 1 (Interim P0-A)** | `arcflash.html` | `ARC-P0-001` (interim restriction/banner), `ARC-P0-003` (`AFB_mm`), `ARC-P1-003` (out-of-range gate) | None for interim disclaimer/restriction; **IEEE 1584-2018 license required** before full model replacement | Electrical PE + Legal/IP |
| **Stage 2 (Individual)** | `orifice-flow.html` | `ORI-P0-001` (Gas $Y$), `ORI-P0-002` (`dP/Cd` guards), `ORI-P1-001` (`BPD` 100×), `ORI-P1-002` (`dP >= P1`), `ORI-P2-001` | Independent ISO 5167-2 hand calculations (already derived) | Instrumentation / Flow Eng |
| **Stage 3 (Individual)** | `pressurereliefvalve.html` | `PRV-P0-001` (`Kd/Kb/Kc` guards), `PRV-P1-001` (subcritical steam check), `PRV-P1-002` (`Kb` in subcritical gas), `PRV-P2-001` | Independent API 520 critical/subcritical benchmarks | Process Safety Eng |
| **Stage 4 (Individual)** | `steamflow.html` | `STM-P0-001` (`0 <= x <= 1`), `STM-P1-001` (`dP >= P1` block), `STM-P1-002` (EOS/IAPWS-IF97 wording), `STM-P2-001` | Verify `saturatedSteamDataMetric` IP source | Process / Thermo Eng + Legal |
| **Stage 5 (Individual)** | `breaker-sizing.html` | `BRK-P0-001` (`> 0` & range guards), `BRK-P0-002` (primary Icu input/label), `BRK-P1-001` (apply derating), `BRK-P1-002`, `BRK-P2-001` | Electrical PE review of primary Icu & cable derating | Electrical PE |
| **Stage 6 (Individual)** | `battery-sizing.html` | `BAT-P1-001` (`DoD` in backup time), `BAT-P1-002` (IEEE 485 Derived Ah), `BAT-P1-003` (Ni-Cd `i3`), `BAT-P1-004` (linear temp), `BAT-P2-001` | Verify `wattsPerCellTable` & `tempCorrectionFactors` IP source | Electrical PE + Legal |
| **Stage 7 (Individual, Specialist-Gated)** | `sil.html` | `SIL-P0-001` (`DD` in redundant voting), `SIL-P0-002` (`DC=100%` / $\lambda_{DU},\lambda_{DD}$ inputs), `SIL-P0-003` (`PTC` `T_eff_sq`), `SIL-P1-001`–`SIL-P1-004`, `SIL-P2-001` | **CFSE / TÜV Functional Safety Engineer** review of all Markov/IEC 61508-6 equations & Route 1H/2H/SC separation; OSHA wording legal check | TÜV / CFSE Eng + Legal |
| **Stage 8 (Full Model Replacement, License-Gated)** | `arcflash.html` | `ARC-P0-001`, `ARC-P0-002`, `ARC-P0-004`, `ARC-P1-001`, `ARC-P1-002`, `ARC-P2-001` | **IEEE 1584-2018 license** + Electrical PE verification of full polynomial model & `I_arc_min` | IEEE Licensing + Electrical PE |
