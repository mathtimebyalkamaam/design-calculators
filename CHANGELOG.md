# Changelog

## [Phase 1A] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Central standards register [`data/standards-register.json`](data/standards-register.json) indexing 729 standard designations with `Unverified` status where publisher catalogue verification is pending.
- Governance policies [`documentation/STANDARDS_REFERENCE_POLICY.md`](documentation/STANDARDS_REFERENCE_POLICY.md), [`documentation/COPYRIGHT_POLICY.md`](documentation/COPYRIGHT_POLICY.md), and [`documentation/IP_RISK_REGISTER.md`](documentation/IP_RISK_REGISTER.md).
- Added **Section 10: Intellectual Property & Standards Reference Notice** to [`terms-of-service.html`](terms-of-service.html).

### Changed
- Revised unsupported compliance/approval phrasing (`standards-compliant`, `code-compliant`, `DIN-compliant`, `Fully compliant`, `Approved ... Standards`, `certified accurate and legal for billing`, `formulas strictly adhere`) across 207 pages (including targeted follow-up revisions on `hartdevices.html`, `heat-loss-pipes.html`, `machining.html`, `nozzle-reinforcement.html`, `rtdexcitationcurrentselection.html`, `solarpvarray.html`, `steamflow.html`, `ultrasoniclevel.html`, and `vibrationtransmitter.html`) to descriptive engineering-reference wording without altering any calculation logic or public URLs.


## [Legal & Policy Review] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Legal audit and unresolved-items report [`documentation/LEGAL_PAGES_REVIEW.md`](documentation/LEGAL_PAGES_REVIEW.md).
- Transparent data-handling notice (`#contact-privacy-notice`) on [`contact.html`](contact.html).
- Comprehensive Engineering Disclaimer (`#engineering-disclaimer`) and effective/revision dates on [`terms-of-service.html`](terms-of-service.html).

### Changed
- Rewrote [`privacy-policy.html`](privacy-policy.html) to accurately reflect Netlify Forms, `info.onesharma@gmail.com`, Google Analytics (`G-23Y1V450SR`), Google AdSense (`ca-pub-5936527763614780`), `localStorage` (`theme`, `conduitFillSave`), third-party CDNs, and DPDP Act 2023 context.
- Rewrote [`terms-of-service.html`](terms-of-service.html) with permitted/prohibited use, input responsibility, qualified limitation of liability, service availability, and governing law.
- Removed irrelevant `Standard Engineering FAQ Section` blocks from static pages (`privacy-policy.html`, `terms-of-service.html`, `contact.html`, `about.html`) and aligned disclaimer wording on `about.html` and `faq.html`.

## [Phase 1 Final Remediation] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`documentation/PHASE_1_REMEDIATION_REPORT.md`](documentation/PHASE_1_REMEDIATION_REPORT.md) documenting all remediations, 207-file diff audit, acceptance tests, and the manual Google AdSense CMP account-verification checklist.

### Changed
- Updated [`data/standards-register.json`](data/standards-register.json): set `internalReviewer` and `lastTechnicalReview` to `null` across all 729 unverified entries and added `assignedReviewer: "Anil Sharma"`.
- Updated [`privacy-policy.html`](privacy-policy.html) Section 7 to explicitly distinguish the three commencement phases under Gazette Notification **G.S.R. 843(E)** (13 Nov 2025, 13 Nov 2026, and 13 May 2027).
- Replaced stale `SoftwareApplication`/`FAQPage` JSON-LD on [`about.html`](about.html) with accurate `AboutPage` structured data.
- Removed the 4 trailing-whitespace lines in `about.html`, `contact.html`, `privacy-policy.html`, and `terms-of-service.html` (`git diff --check` now passes with exit code 0).
- Updated [`documentation/PHASE_1_ACCEPTANCE_REPORT.md`](documentation/PHASE_1_ACCEPTANCE_REPORT.md) to reflect post-remediation status.

## [Phase 2A - Engineering Calculation QA Framework] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created Calculation QA documentation in `documentation/calculation-qa/`: `CALCULATION_SPEC_TEMPLATE.md`, `CALCULATION_QA_FRAMEWORK.md`, `ENGINEERING_CHANGE_CONTROL.md`, `PILOT_TEST_EXECUTION_REPORT.md`, and `PHASE_2A_COMPLETION_REPORT.md`.
- Created zero-new-dependency JSDOM calculation test harness [`tests/calculation-qa/harness.mjs`](tests/calculation-qa/harness.mjs).
- Created 3 pilot specifications and 16 independent verification test cases (`ohms-law.html`, `signal-scaling.html`, `reynolds-number.html`); all 16 tests pass.

## [Fast-Track Batch 1 - P0 Safety Containment] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Changed
- Implemented P0 safety containment across all 7 critical calculators (`arcflash.html`, `orifice-flow.html`, `pressurereliefvalve.html`, `steamflow.html`, `breaker-sizing.html`, `battery-sizing.html`, `sil.html`) without inventing replacement equations or altering unrelated calculators.
- Converted all 7 test suites in `tests/calculation-qa/critical/*.test.mjs` into containment regression suites (`36 passed, 0 failed, 3 skipped REVIEW REQUIRED`).
- Created [`documentation/calculation-qa/FAST_TRACK_BATCH_1_COMPLETION_REPORT.md`](documentation/calculation-qa/FAST_TRACK_BATCH_1_COMPLETION_REPORT.md) and updated [`documentation/calculation-qa/P0_INTERIM_SAFETY_RECOMMENDATIONS.md`](documentation/calculation-qa/P0_INTERIM_SAFETY_RECOMMENDATIONS.md).

## [Phase 2C Batch 2 - Orifice Flow, PRV Sizing, Steam Flow] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Changed
- Fixed `ORI-P0-001` Gas Expansion Factor $Y$ (`1 - (1 - x)^(1/k)`) with `x < 0.25` ISO 5167-2 bounds and `ORI-P1-001` Imperial `BPD` conversion factor (`543439.65`) in [`orifice-flow.html`](orifice-flow.html).
- Added subcritical (`<= 22,064 kPaa`) and superheated polar virial EOS (`<= 100 bara`, `Z > 0.1`) bounds in [`steamflow.html`](steamflow.html).
- Verified Batch 1 containment and subcritical gas `Kb = 1.0` vs `Kb < 1.0` in [`pressurereliefvalve.html`](pressurereliefvalve.html).
- Updated test suites (`orifice-flow.test.mjs`, `pressurereliefvalve.test.mjs`, `steamflow.test.mjs`); all 7 critical suites pass (`35 passed, 0 failed, 3 skipped REVIEW REQUIRED`).
- Created [`documentation/calculation-qa/FAST_TRACK_BATCH_2_COMPLETION_REPORT.md`](documentation/calculation-qa/FAST_TRACK_BATCH_2_COMPLETION_REPORT.md) and updated Master Register & Priority Matrix.

## [Phase 2C Batch 3 - Breaker Sizing, Battery Sizing] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Changed
- Separated Transformer reflected through-fault from `NOT CALCULATED — UPSTREAM MV FAULT LEVEL DATA REQUIRED.` in [`breaker-sizing.html`](breaker-sizing.html), applied `totalDeratingFactor` to motor cable ampacity, fixed single-phase LaTeX, and replaced `6000 A` silent clamping with `NO STANDARD RATING AVAILABLE`.
- Fixed `BAT-P1-001` DoD-adjusted backup time (`131.1 min` at 50% DoD), `BAT-P1-002` `IEEE 485 Derived Ah` factor consistency, `BAT-P1-004` bounded linear temperature interpolation (`-20°C` to `60°C`), negative load/duration guards, and `BAT-P1-003` Ni-Cd restriction in [`battery-sizing.html`](battery-sizing.html).
- Updated `breaker-sizing.test.mjs` and `battery-sizing.test.mjs`; all 7 critical suites pass (`33 passed, 0 failed, 3 skipped REVIEW REQUIRED`).
- Created [`documentation/calculation-qa/FAST_TRACK_BATCH_3_COMPLETION_REPORT.md`](documentation/calculation-qa/FAST_TRACK_BATCH_3_COMPLETION_REPORT.md) and updated Master Register & Priority Matrix.

## [Phase 2C Stage 7 - SIL Verification] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Changed
- Fixed `SIL-P0-001` redundant voting (`1oo2`, `2oo3`, `2oo4`) `DD` unavailability terms in [`sil.html`](sil.html) to use common-cause $\beta_D \lambda_{DD} \cdot \text{MTTR}$ and second-order terms rather than single-channel `DD` penalties.
- Contained `SIL-P0-002` (`DC = 100%`) by rejecting indeterminate `0/0` derivation when only `SFF` and `DC` are provided.
- Fixed `SIL-P0-003` dual-population imperfect proof-testing (`duCoincSq` and `duCoincCb`) and `SIL-P1-001` High-Demand `PFH` (`T_eff + MTTR` for `DU` coincidences).
- Fixed `SIL-P1-002` (`TypeA` `HFT=0` capped at `SIL 3`), replaced `"COMPLIANT ✓"` / `"Verification Succeeded"` with preliminary quantitative & Route 1H screening notices requiring CFSE review, and qualified `SIL-P1-003` OSHA 29 CFR 1910.119 RAGAGEP wording.
- Updated `tests/calculation-qa/critical/sil.test.mjs`; all 7 critical suites pass (`35 passed, 0 failed, 3 skipped REVIEW REQUIRED`).
- Created [`documentation/calculation-qa/FAST_TRACK_STAGE_7_SIL_COMPLETION_REPORT.md`](documentation/calculation-qa/FAST_TRACK_STAGE_7_SIL_COMPLETION_REPORT.md) and updated Master Register & Priority Matrix.

## [Phase 2C Stage 8 - Arc Flash (Non-Licensed & Containment)] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Changed
- Fixed `ARC-P1-001` (`calculateShockBoundaries` returns `0 mm` below `50 V` AC and clarifies Exposed Fixed Circuit Part basis), `ARC-P0-003` (analytical `AFB_mm` inverse scaling without arbitrary zeroing at `E_ref <= 1.2`), and `ARC-P1-002` / canvas label & chart containment in [`arcflash.html`](arcflash.html) so unverified heuristic IE/I_arc/AFB/PPE numbers do not leak into the step-by-step timeline or canvases.
- Retained `ARC-P0-001`, `ARC-P0-002`, and `ARC-P0-004` under **P0 Safety Containment** (`RESTRICTED`) pending **IEEE 1584-2018** licensing and Electrical PE verification.
- Updated `tests/calculation-qa/critical/arcflash.test.mjs`; all 7 critical suites pass (`36 passed, 0 failed, 3 skipped REVIEW REQUIRED`).
- Created [`documentation/calculation-qa/FAST_TRACK_STAGE_8_ARCFLASH_COMPLETION_REPORT.md`](documentation/calculation-qa/FAST_TRACK_STAGE_8_ARCFLASH_COMPLETION_REPORT.md) and updated Master Register & Priority Matrix.

## [Phase 2C - Remaining Non-Licensed P2 Clarity & Warning Fixes] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Changed
- Fixed `ORI-P2-001` in [`orifice-flow.html`](orifice-flow.html) (clarified user-supplied static `Cd` and ideal-gas `Z = 1` in the Verification Card).
- Fixed `PRV-P2-001` in [`pressurereliefvalve.html`](pressurereliefvalve.html) (preserved `> 26.00 in²` `T`-orifice overflow warning instead of overwriting it with `"Sizing calculation completed successfully."`).
- Clarified `0.804 kg/Nm³` STP reference convention in [`steamflow.html`](steamflow.html) volumetric flow output (`STM-P2-001`).
- Verified all 10 QA test suites (`node --test tests/calculation-qa/pilots/*.test.mjs tests/calculation-qa/critical/*.test.mjs`): `52 passed, 0 failed, 3 skipped (REVIEW REQUIRED)`.

## [Rapid Catalogue-Wide Upgrade] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`documentation/FAST_TRACK_MASTER_PROGRESS.md`](documentation/FAST_TRACK_MASTER_PROGRESS.md) tracking all 168 calculators across Electrical (52), Instrumentation (59), Mechanical (56), and Other (1).
- Created [`documentation/SHARED_UI_COMPONENT_ARCHITECTURE.md`](documentation/SHARED_UI_COMPONENT_ARCHITECTURE.md) defining the 10-component vanilla HTML/CSS/ES module design system.
- Added [`tests/calculation-qa/catalogue-smoke.test.mjs`](tests/calculation-qa/catalogue-smoke.test.mjs) covering `TR-01`, `TR-03`, and MathJax offline/CDN-absence regression checks.

### Changed
- Fixed `TR-01` division-by-zero guard in [`batterychargersizing.html`](batterychargersizing.html) (`sysVoltage`, `rechargeTime`, `batCells`, `batAh` `> 0`; loads `>= 0`).
- Fixed `TR-03` unpinned CDNs in [`wirelesshart.html`](wirelesshart.html) (`vis-network@9.1.9`) and [`bearinglife.html`](bearinglife.html), [`belt-pulley.html`](belt-pulley.html), [`boiler-efficiency.html`](boiler-efficiency.html), [`bolt-torque.html`](bolt-torque.html), [`chiller-capacity.html`](chiller-capacity.html) (`mermaid@10.9.1` + `typeof mermaid !== 'undefined'` guard).
- Guarded `window.MathJax.typesetPromise` / `typeset` calls in [`controlvalveleakage.html`](controlvalveleakage.html), [`plcscantime.html`](plcscantime.html), [`controlvalveactuator.html`](controlvalveactuator.html), [`frictionfactortool.html`](frictionfactortool.html), [`heat-loss-pipes.html`](heat-loss-pipes.html), and [`openchannelflow.html`](openchannelflow.html).

## [Phase 4A - Core Electrical Deep Equation Regression Suite] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`tests/calculation-qa/electrical-core.test.mjs`](tests/calculation-qa/electrical-core.test.mjs) covering 10 Core Electrical calculators (`cable-sizing.html`, `voltage-drop.html`, `short-circuit.html`, `transformer-calculator.html`, `grounding.html`, `power-factor.html`, `ups-sizing.html`, `motor-starting.html`, `busbarampacity.html`, `conduit-fill.html`); all 10 tests pass (`10 passed, 0 failed`).

## [Phase 4B - Core Instrumentation Deep Equation Regression Suite] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`tests/calculation-qa/instrumentation-core.test.mjs`](tests/calculation-qa/instrumentation-core.test.mjs) covering 10 Core Instrumentation calculators (`valve-cv.html`, `controlvalveauthority.html`, `controlvalvenoise.html`, `dp-flow-conversion.html`, `dp-level.html`, `rtd-lead-comp.html`, `pid-tuning.html`, `intrinsic-safety.html`, `thermowell-wake.html`, `gascompressibility.html`); all 10 tests pass (`10 passed, 0 failed`).

### Changed
- Guarded unguarded `MathJax.typeset()` / `window.MathJax.typeset()` calls in [`controlvalveauthority.html`](controlvalveauthority.html) and [`controlvalvenoise.html`](controlvalvenoise.html) to prevent uncaught `TypeError` when MathJax is absent.

## [Phase 4C - Core Mechanical Deep Equation Regression Suite] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`tests/calculation-qa/mechanical-core.test.mjs`](tests/calculation-qa/mechanical-core.test.mjs) covering 10 Core Mechanical calculators (`pump-head.html`, `pump-power.html`, `darcy-weisbach.html`, `pipe-flow.html`, `air-flow-duct.html`, `heat-exchanger.html`, `asme-vessel.html`, `compressor-power.html`, `boiler-efficiency.html`, `psychrometric.html`); all 10 tests pass (`10 passed, 0 failed`).

## [Phase 5 - CDN & PDF Library Standardization] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Changed
- Standardized all `15` legacy `jspdf-autotable` (`3.5.23`, `3.5.28`, `3.5.29`) script URLs to `https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.3/jspdf.plugin.autotable.min.js` (`116/116` PDF-enabled calculators now uniform).
- Verified all `14` QA test suites (`88` tests: `85 passed, 0 failed, 3 skipped REVIEW REQUIRED`).

## [Phase 6 - Shared UI Foundation & Inline ValidationMessage] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`dc-shared-ui.css`](dc-shared-ui.css) implementing dark-mode-compatible `.dc-alert` (`--error`, `--warning`, `--info`) and `.table-responsive` shared UI styles per [`documentation/SHARED_UI_COMPONENT_ARCHITECTURE.md`](documentation/SHARED_UI_COMPONENT_ARCHITECTURE.md).

### Changed
- Wired `/dc-shared-ui.css` and inline accessible `#dc-validation-msg` (`role="alert"`) into [`batterychargersizing.html`](batterychargersizing.html), replacing native `alert()` on `TR-01` invalid inputs.
- Updated [`tests/calculation-qa/catalogue-smoke.test.mjs`](tests/calculation-qa/catalogue-smoke.test.mjs) to verify `#dc-validation-msg` rendering.

## [Task A (Phase 4D) - Electrical Tier-2 Regression Suite] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`tests/calculation-qa/electrical-tier2.test.mjs`](tests/calculation-qa/electrical-tier2.test.mjs) covering 10 Electrical Tier-2 calculators (`relay-coordination.html`, `cable-thermal-rating.html`, `cablepulling.html`, `resistor.html`, `batterycharging.html`, `batterychargersizing.html`, `busbarshortcircuit.html`, `ctsaturation.html`, `earth-conductor-size.html`, `generatorsizing.html`); all 10 tests pass (`10 passed, 0 failed`).

### Changed
- Guarded `Chart.register(ChartDataLabels)` in [`batterycharging.html`](batterycharging.html) with `typeof ChartDataLabels !== 'undefined'` to prevent an uncaught `ReferenceError` when the CDN plugin is absent.

## [Task A (Phase 4E) - Instrumentation Tier-2 Regression Suite] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`tests/calculation-qa/instrumentation-tier2.test.mjs`](tests/calculation-qa/instrumentation-tier2.test.mjs) covering 10 Instrumentation Tier-2 calculators (`adc-resolution.html`, `baud-rate.html`, `capacitance-level.html`, `capillarylengthtemperatureerror.html`, `controlvalveactuator.html`, `controlvalveleakage.html`, `flowprofiledistortioncalculator.html`, `folink.html`, `hartdevices.html`, `hydrostatic-level.html`); all 10 tests pass (`10 passed, 0 failed`).

## [Task A (Phase 4F) - Mechanical Tier-2 Regression Suite] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`tests/calculation-qa/mechanical-tier2.test.mjs`](tests/calculation-qa/mechanical-tier2.test.mjs) covering 10 Mechanical Tier-2 calculators (`aircompressorfad.html`, `allowable-stress-safety-factor.html`, `beam-deflection.html`, `bearinglife.html`, `belt-pulley.html`, `bernoulli-equation.html`, `bolt-torque.html`, `chiller-capacity.html`, `conduction-convection-radiation.html`, `cooling-tower-sizing.html`); all 10 tests pass (`10 passed, 0 failed`).

## [Phase 4G - Electrical Tier-3 Regression Suite] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`tests/calculation-qa/electrical-tier3.test.mjs`](tests/calculation-qa/electrical-tier3.test.mjs) covering 10 Electrical Tier-3 calculators (`batterylife.html`, `comm-cable-loss.html`, `earthingfaultsimulator.html`, `equipment-relay.html`, `hvac-sizing.html`, `lcresonancecalculator.html`, `lighting-calulator.html`, `motor-efficiency.html`, `electricalresidentialload.html`, `insulationresistance.html`); all 10 tests pass (`10 passed, 0 failed`).
- Enhanced `MockChart` in [`tests/calculation-qa/harness.mjs`](tests/calculation-qa/harness.mjs) with default `data.datasets` arrays.

## [Phase 4H - Remaining Electrical Calculators Regression Suite] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`tests/calculation-qa/electrical-tier4.test.mjs`](tests/calculation-qa/electrical-tier4.test.mjs) covering 13 remaining Electrical calculators (`neutral-earth-fault-current.html`, `pcbtrace.html`, `powertriangletool.html`, `skindepth.html`, `solarcable.html`, `solarpvarray.html`, `symmetricalcomponents.html`, `systemxrcalculator.html`, `transformerinrush.html`, `transmissionline.html`, `unit-converter.html`, `vfd-selection.html`, `industriallighting.html`); all 13 tests pass (`13 passed, 0 failed`).

### Changed
- Guarded `Chart.register(ChartDataLabels)` in [`pcbtrace.html`](pcbtrace.html) with `typeof ChartDataLabels !== 'undefined'` to prevent an uncaught `ReferenceError` when the CDN plugin is absent.

## [Phase 4I - Instrumentation Tier-3 Regression Suite] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`tests/calculation-qa/instrumentation-tier3.test.mjs`](tests/calculation-qa/instrumentation-tier3.test.mjs) covering 15 Instrumentation calculators (`impulse-pressure-drop.html`, `impulselinefreezing.html`, `instrument-range.html`, `junctionbox.html`, `loop-impedance.html`, `measurement.html`, `ph-temp-comp.html`, `plc-pid-jitter-impact.html`, `plcscantime.html`, `power-supply-load.html`, `pressuretransmitteroverrange.html`, `profibus.html`, `rtdexcitationcurrentselection.html`, `rtdselfheating.html`, `sealfluidzeroshift.html`); all 15 tests pass (`15 passed, 0 failed`).

## [Phase 4J - Remaining Instrumentation Calculators Regression Suite] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`tests/calculation-qa/instrumentation-tier4.test.mjs`](tests/calculation-qa/instrumentation-tier4.test.mjs) covering 15 remaining Instrumentation calculators (`orifice-plate.html`, `rtd-tc-conversion.html`, `snr-calculator.html`, `staticheadcal.html`, `temperaturesensorlag.html`, `tempsensorresponse.html`, `thermocouplecjccalculator.html`, `thermocoupleextensioncable.html`, `turndown.html`, `ultrasoniclevel.html`, `valvecavitationcalculator.html`, `vibrationtransmitter.html`, `wetlegdensitycompensation.html`, `wirelesshart.html`, `zoneclassificationhelper.html`); all 15 tests pass (`15 passed, 0 failed`).

### Changed
- Guarded `vis` in `drawNetworkTopology()` in [`wirelesshart.html`](wirelesshart.html) (`if (typeof vis === 'undefined') return;`) and `window.MathJax.typeset()` in [`zoneclassificationhelper.html`](zoneclassificationhelper.html) to prevent uncaught runtime errors when CDNs are unavailable.

## [Phase 4K - Mechanical Tier-3 Regression Suite] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`tests/calculation-qa/mechanical-tier3.test.mjs`](tests/calculation-qa/mechanical-tier3.test.mjs) covering 16 Mechanical Tier-3 calculators (`corrosion-rate.html`, `fan-laws.html`, `fatigue.html`, `finned-tube-heat-transfer.html`, `foundation.html`, `frictionfactortool.html`, `fuel-combustion.html`, `furnace-heat-duty.html`, `gas-laws.html`, `gas.html`, `gear-design.html`, `hardness.html`, `heat-loss-pipes.html`, `hydroliccylinder.html`, `jacketed-vessel-heat-transfer.html`, `machining.html`); all 16 tests pass (`16 passed, 0 failed`).

## [Phase 4L - Final 18 Mechanical Calculators Regression Suite] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Added
- Created [`tests/calculation-qa/mechanical-tier4.test.mjs`](tests/calculation-qa/mechanical-tier4.test.mjs) covering the final 18 Mechanical calculators (`metalweight.html`, `momentofinertia.html`, `nozzle-reinforcement.html`, `nptbspthreadcalculator.html`, `openchannelflow.html`, `oring.html`, `overall-heat-transfer.html`, `pipe-stress-flexibility.html`, `pipescheduletool.html`, `shaft-power-torque.html`, `specific-heat-enthalpy.html`, `spring.html`, `steam-table.html`, `storage-tank-volume.html`, `thermal-expansion.html`, `unit-converter-mechanical.html`, `vibrationanalysis.html`, `weldingstress.html`); all 18 tests pass (`18 passed, 0 failed`).

### Changed
- Guarded `window.MathJax.typeset()` in [`storage-tank-volume.html`](storage-tank-volume.html) to prevent an uncaught `TypeError` when MathJax is absent.

## [AdSense Option B - Temporary Removal for Core Web Vitals] - 2026-12-20 (Branch: `phase-1a-standards-ip-governance`)
### Changed
- Removed `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5936527763614780" crossorigin="anonymous"></script>` from `205` HTML pages (zero inline `<ins class="adsbygoogle">` blocks existed; `ads.txt` preserved for future re-activation).
- Updated [`privacy-policy.html`](privacy-policy.html) to reflect that Google AdSense (`ca-pub-5936527763614780`) is currently inactive on the site.
