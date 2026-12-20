# Copyright, Trademark & IP Review Register

**Audit Date:** 2026-12-20 (Read-Only Technical Audit)

## Summary of Findings
1. **Global ".rtx-sub" Compliance Wording (207 Pages — P1 Legal/Claims):**
   Every page's *"Level Up Your Engineering"* companion section (`.rtx-section`) contains the subtitle: *"Complete your design with these **standards-compliant** companion calculators."* Under Permanent IP Rule D, replace *"standards-compliant"* with qualified wording such as *"reference"* or *"engineering"*.
2. **Additional Unqualified Compliance / Approval / Certification Phrases (76 Pages — P0/P1 Legal Review):**
   Pages containing phrases such as `approved by`, `certified`, or `Certified` outside `.rtx-sub` require review and qualification (e.g., `about.html`, `articlesil.html`, `belt-pulley.html`, `fan-laws.html`, `gas.html`, and Verification Card phrases like *"requiring approval"* or *"equipment must be certified"*).
3. **Embedded Engineering Lookup Data & Reference Tables — LEGAL REVIEW REQUIRED:**
   - **Hardcoded JS Lookup Objects (`1` primary match + inline tables):** `pipescheduletool.html` embeds `PIPE_DATA` (ASME B36.10/B36.19 dimensions, IS 1239 / IS 3589 tables) — flag as **LEGAL REVIEW REQUIRED** to confirm public-domain/independent derivation vs. copyrighted standard table reproduction.
   - **Pages with Multiple HTML Reference Tables (`>= 3` tables, 18 pages):** Review tables in `arcflash.html`, `cable-sizing.html`, `cable-thermal-rating.html`, `conduit-fill.html`, `grounding.html`, `nemaipconvertor.html`, `thermocouplecolor.html`, etc., to confirm all tabular values are original explanations or cleared public-domain physical constants rather than copied proprietary standard tables.
4. **Images, Logos & External Assets:**
   - **0** external third-party hotlinked images (`externalImgs: []`).
   - **0** standards-body logos (ISO, IEC, IEEE, ASME, API, NFPA) detected in `<img>` elements.
   - All charts/diagrams are generated dynamically via Chart.js, inline SVG, Canvas, or Mermaid.

## Detailed Compliance & Table Review Register
| File | Detected Phrases (excl. `.rtx-sub`) | HTML Tables | Hardcoded Lookup Obj | Legal Action |
|---|---|---:|---|---|
| `about.html` | approved by | 0 | No | Qualify wording per Rule D |
| `arcflash.html` | None | 6 | No | Verify table originality |
| `articlesil.html` | certified, Certified | 0 | No | Qualify wording per Rule D |
| `asme-vessel.html` | approved by | 2 | No | Qualify wording per Rule D |
| `battery-sizing.html` | approved by | 1 | No | Qualify wording per Rule D |
| `batterycharging.html` | approved by | 0 | No | Qualify wording per Rule D |
| `baud-rate.html` | approved by | 1 | No | Qualify wording per Rule D |
| `beam-deflection.html` | approved by | 2 | No | Qualify wording per Rule D |
| `bearinglife.html` | approved by | 0 | No | Qualify wording per Rule D |
| `belt-pulley.html` | certified | 2 | No | Qualify wording per Rule D |
| `boiler-efficiency.html` | approved by | 2 | No | Qualify wording per Rule D |
| `bolt-torque.html` | approved by | 2 | No | Qualify wording per Rule D |
| `breaker-sizing.html` | approved by | 3 | No | Qualify wording per Rule D |
| `busbarampacity.html` | approved by | 1 | No | Qualify wording per Rule D |
| `chiller-capacity.html` | approved by | 2 | No | Qualify wording per Rule D |
| `contact.html` | approved by | 0 | No | Qualify wording per Rule D |
| `engineering-glossary.html` | approved by | 0 | No | Qualify wording per Rule D |
| `equipment-relay.html` | approved by | 1 | No | Qualify wording per Rule D |
| `fan-laws.html` | certified, approved by | 1 | No | Qualify wording per Rule D |
| `fatigue.html` | approved by | 1 | No | Qualify wording per Rule D |
| `furnace-heat-duty.html` | None | 5 | No | Verify table originality |
| `gas.html` | certified | 3 | No | Qualify wording per Rule D |
| `gascompressibility.html` | None | 3 | No | Verify table originality |
| `grounding.html` | approved by | 1 | No | Qualify wording per Rule D |
| `harmonicsanalyser.html` | approved by | 2 | No | Qualify wording per Rule D |
| `hartdevices.html` | Fully compliant | 3 | No | Qualify wording per Rule D |
| `heat-exchanger.html` | None | 3 | No | Verify table originality |
| `heat-loss-pipes.html` | Fully compliant | 2 | No | Qualify wording per Rule D |
| `ieee-80-substation-grounding-design-step-touch-potential.html` | Certified | 2 | No | Qualify wording per Rule D |
| `impulse-pressure-drop.html` | approved by | 1 | No | Qualify wording per Rule D |
| `impulselinefreezing.html` | None | 3 | No | Verify table originality |
| `instrument-range.html` | approved by | 1 | No | Qualify wording per Rule D |
| `intrinsic-safety.html` | certified, approved by | 4 | No | Qualify wording per Rule D |
| `junctionbox.html` | certified, approved by | 0 | No | Qualify wording per Rule D |
| `license.html` | approved by | 0 | No | Qualify wording per Rule D |
| `logicgate.html` | approved by | 1 | No | Qualify wording per Rule D |
| `loop-impedance.html` | approved by | 1 | No | Qualify wording per Rule D |
| `maintenance-guide.html` | approved by | 0 | No | Qualify wording per Rule D |
| `measurement.html` | approved by | 0 | No | Qualify wording per Rule D |
| `metalweight.html` | approved by | 2 | No | Qualify wording per Rule D |
| `motor-efficiency.html` | certified, approved by | 2 | No | Qualify wording per Rule D |
| `neutral-earth-fault-current.html` | approved by | 3 | No | Qualify wording per Rule D |
| `nozzle-reinforcement.html` | certified | 1 | No | Qualify wording per Rule D |
| `nptbspthreadcalculator.html` | certified | 1 | No | Qualify wording per Rule D |
| `orifice-flow.html` | certified, approved by | 2 | No | Qualify wording per Rule D |
| `orifice-plate.html` | approved by | 1 | No | Qualify wording per Rule D |
| `oring.html` | None | 3 | No | Verify table originality |
| `pid-symbol-library.html` | approved by | 0 | No | Qualify wording per Rule D |
| `pipe-flow.html` | Certified | 1 | No | Qualify wording per Rule D |
| `pipescheduletool.html` | None | 0 | **YES (LEGAL REVIEW REQUIRED)** | LEGAL REVIEW REQUIRED: Verify data provenance |
| `plc-pid-jitter-impact.html` | None | 3 | No | Verify table originality |
| `power-factor.html` | approved by | 1 | No | Qualify wording per Rule D |
| `power-supply-load.html` | approved by | 1 | No | Qualify wording per Rule D |
| `pressurereliefvalve.html` | certified | 1 | No | Qualify wording per Rule D |
| `pressuretransmitteroverrange.html` | approved by | 1 | No | Qualify wording per Rule D |
| `privacy-policy.html` | approved by | 0 | No | Qualify wording per Rule D |
| `profibus.html` | certified, approved by | 0 | No | Qualify wording per Rule D |
| `protection-device.html` | approved by | 0 | No | Qualify wording per Rule D |
| `psychrometric.html` | None | 3 | No | Verify table originality |
| `rtd-lead-comp.html` | approved by | 1 | No | Qualify wording per Rule D |
