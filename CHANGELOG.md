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
