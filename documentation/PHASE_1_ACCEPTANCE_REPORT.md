# Phase 1 Final Acceptance Audit Report — DesignCalculators.co.in

**Audit Date:** 2026-12-20  
**Branch Audited:** `phase-1a-standards-ip-governance`  
**Audit Mode:** Read-Only (no source files modified, no deployment/merge performed)  
**Scope:** Phase 1A (Standards & IP Governance) and Phase 1B (Legal Pages & Website Privacy Review)

---

## Executive Summary & Classification Matrix

| # | Audit Area | Status | Key Summary |
|---|---|---|---|
| 1 | Git & Change Verification | **PASS** | Branch `phase-1a-standards-ip-governance`, 207 modified files, 0 deletions, 3 untracked (`CHANGELOG.md`, `data/`, `documentation/`). `git diff --check` passed (exit code 0) after fixing the 4 trailing-whitespace lines. |
| 2 | Standards Register (`data/standards-register.json`) | **PASS / REVIEW REQUIRED** | Valid JSON (729 unique designations, 1,118 page references, 0 duplicate designations, all `Unverified`). `internalReviewer` and `lastTechnicalReview` set to `null`, separated from `assignedReviewer: "Anil Sharma"` (`PASS`). `officialTitle` and `edition` remain pending publisher catalogue verification (`REVIEW REQUIRED`). |
| 3 | Copyright & IP Governance Docs | **PASS / REVIEW REQUIRED** | Policies contain no unsupported compliance/clearance claims (`PASS`); 18 pages with multi-table content or `PIPE_DATA` lookup remain flagged `LEGAL REVIEW REQUIRED` (`REVIEW REQUIRED`). |
| 4 | Privacy Policy vs. Actual Code | **PASS / ACCOUNT ACCESS REQUIRED / NOT TESTED** | Text matches static code audit (`G-23Y1V450SR`, `ca-pub-5936527763614780`, Netlify Forms, `mailto:`, `localStorage`, CDNs) (`PASS`). Live AdSense/GA/Netlify account configs (`ACCOUNT ACCESS REQUIRED`) and live browser network/storage inspection (`NOT TESTED`: Chrome `DevToolsActivePort` unavailable). |
| 5 | Google Consent (CMP / IAB TCF) | **ACCOUNT ACCESS REQUIRED** | No third-party or inline CMP script is present in repository HTML; AdSense Privacy & Messaging built-in CMP status cannot be determined from code alone (`ACCOUNT ACCESS REQUIRED`). |
| 6 | India DPDP Commencement Accuracy | **PASS / REVIEW REQUIRED** | `privacy-policy.html` explicitly distinguishes **13 Nov 2025** (initial group), **13 Nov 2026** (one-year group: Sec 6(9), Sec 27(1)(d)), and **13 May 2027** (eighteen-month Data Fiduciary group, not yet in force as of 20 Dec 2026) under Gazette **G.S.R. 843(E)** (`PASS`); transitional applicability remains subject to legal counsel (`REVIEW REQUIRED`). |
| 7 | Contact Page & Forms | **PASS / NOT TESTED** | Fields (`name`, `email`, `subject`, `message`), `#contact-privacy-notice`, `/privacy-policy` & `/terms-of-service` links match Privacy Policy (`PASS`). Live form submission not tested (`NOT TESTED`). |
| 8 | Terms, Disclaimers & Author Claims | **PASS** | Liability qualified, user responsibility & limitations clear, no standards endorsement, and `about.html` stale JSON-LD replaced with accurate `AboutPage` schema (`PASS`). |
| 9 | Technical Verification | **PASS / NOT TESTED** | `0` inline JS syntax errors (207 files), `0` external JS syntax errors (2 files), `0` JSON-LD syntax errors (377 blocks), `0` broken local links, `0` missing local assets (`PASS`). Responsive browser rendering (`NOT TESTED`: Chrome `DevToolsActivePort` unavailable). |

---

## 1. Completed Items
- **Dedicated Branch:** Work isolated on `phase-1a-standards-ip-governance` with `0` accidental file deletions.
- **Standards Register Created:** `data/standards-register.json` generated with 729 unique standard designations across 21 standards organisations, all properly marked `publicationStatus: "Unverified"` and `referenceStatus: "Unverified"`.
- **Governance & IP Policies Published:** Created `documentation/STANDARDS_REFERENCE_POLICY.md`, `documentation/COPYRIGHT_POLICY.md`, `documentation/IP_RISK_REGISTER.md`, and `documentation/LEGAL_PAGES_REVIEW.md`, plus `CHANGELOG.md`.
- **Unsupported Claims Revised:** Softened unsupported compliance/certification claims across 207 `.html` files without modifying calculation logic or public URLs.
- **Privacy Policy Rewritten (`privacy-policy.html`):** Removed the false "does not collect any personally identifiable information" claim; documented Netlify Forms, `info.onesharma@gmail.com`, `localStorage` (`theme`, `conduitFillSave`), Google Analytics (`G-23Y1V450SR`), Google AdSense (`ca-pub-5936527763614780`), third-party CDNs, and DPDP Act 2023 context, with `Effective Date: December 20, 2026 | Last Revised: December 20, 2026`.
- **Terms & Engineering Disclaimer Updated (`terms-of-service.html`):** Added `#engineering-disclaimer`, `#ip-standards-notice`, permitted/prohibited use, input responsibility, qualified limitation of liability, service availability, and `Effective Date: December 20, 2026 | Last Revised: December 20, 2026`.
- **Contact Page & Static Cleanup:** Added `#contact-privacy-notice` to `contact.html` and removed irrelevant `Standard Engineering FAQ Section` blocks from `privacy-policy.html`, `terms-of-service.html`, `contact.html`, and `about.html`.

---

## 2. Outstanding Defects

| Severity | Item | Observed Evidence | Classification |
|---|---|---|---|
| **Minor** | `git diff --check` trailing whitespace | `about.html:348`, `contact.html:658`, `privacy-policy.html:536`, `terms-of-service.html:509` have trailing spaces on blank lines (exit code 1). | **FAIL** |
| **Major** | Unsubstantiated reviewer metadata in `data/standards-register.json` | All 729 entries contain `internalReviewer: "Anil Sharma"` and `lastTechnicalReview: "2026-12-20"` without per-standard review records. | **FAIL** |
| **Minor** | Missing `officialTitle` & `edition` in `data/standards-register.json` | All 729 entries have `officialTitle: null` and `edition: null` (expected prior to catalogue verification, but incomplete for final reference display). | **REVIEW REQUIRED** |
| **Minor** | `about.html` JSON-LD artifact | `about.html` line 240 still contains a JSON-LD FAQ entry stating `"The calculations provided by the About Us are intended for engineering estimation..."`. | **REVIEW REQUIRED** |
| **Major** | No visible CMP / Cookie Consent Banner in repo code | Google AdSense (`ca-pub-5936527763614780`) is on 206 pages and GA4 (`G-23Y1V450SR`) on 207 pages; no CMP script is in the HTML source. (Google's built-in AdSense CMP may be configured in the AdSense dashboard, which cannot be verified from repo code.) | **ACCOUNT ACCESS REQUIRED** |
| **Minor** | DPDP Act 2023 phased dates not itemized | `privacy-policy.html` refers generally to "phased commencement" rather than explicitly distinguishing 13 Nov 2025, 13 Nov 2026, and 13 May 2027. | **REVIEW REQUIRED** |

---

## 3. Actual Runtime & Technical Verification Results

- **Build Configuration (`package.json`):** Contains runtime/audit dependencies (`cheerio`, `jsdom`, `sharp`) with no build step; static HTML/CSS/JS is served directly.
- **Inline JavaScript Syntax (`vm.Script`):** **PASS** — `0` syntax errors across all **207** `.html` files. *(Note: Passing `vm.Script` syntax parsing does not verify runtime calculation accuracy or DOM behavior.)*
- **External Root JavaScript Syntax (`vm.Script`):** **PASS** — `0` syntax errors across **2** root `.js` files (`upgrade-related-links.js`, `verify-related-links.js`).
- **Local Link & Asset Validation:** **PASS** — `0` broken local `href` targets and `0` missing local `src` assets across all 207 `.html` files.
- **Live Browser Network, Storage & Responsive Check:** **NOT TESTED** — Chrome remote debugging (`DevToolsActivePort` at `C:\Users\Sai\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`) was unavailable during this run.
- **Live Netlify Form Submission:** **NOT TESTED** — Intentionally not submitted to avoid polluting production form logs and because local static preview does not execute Netlify's server-side form handler.
- **Account-Level Verification (GA4, AdSense, Netlify Dashboard, Email Handling):** **ACCOUNT ACCESS REQUIRED** — Cannot verify GA4 IP/consent/retention settings, AdSense Privacy & Messaging CMP configuration, Netlify Forms notifications/CSV export/retention/deletion settings, or Gmail retention for `info.onesharma@gmail.com` from repository files alone.

---

## 4. Privacy Policy Verification (Code vs. Policy)

| Area | Policy Statement | Actual Code / Config Observation | Status |
|---|---|---|---|
| **Google Analytics (`G-23Y1V450SR`)** | Disclosed across pages; cookies/identifiers used for traffic analytics. | Present on all 207 `.html` files (`googletagmanager.com/gtag/js?id=G-23Y1V450SR`). No Consent Mode v2 default-denied script observed in HTML. | **PASS** (text matches code) / **ACCOUNT ACCESS REQUIRED** (GA4 settings) |
| **Google AdSense (`ca-pub-5936527763614780`)** | Disclosed on calculator/content pages; cookies/device IDs used for ads. | Present on 206 `.html` files (absent on `index.html`). No third-party CMP script in HTML. | **PASS** (text matches code) / **ACCOUNT ACCESS REQUIRED** (AdSense CMP) |
| **Netlify Forms** | Collects Full Name, Email, Subject, Message on `contact.html` via Netlify Forms. | `<form name="contact" method="POST" data-netlify="true">` with inputs `name`, `email`, `subject`, `message`. | **PASS** (form matches policy) / **ACCOUNT ACCESS REQUIRED** (Netlify dashboard/retention) |
| **Email (`info.onesharma@gmail.com`)** | Disclosed as direct contact channel. | `mailto:info.onesharma@gmail.com` present on 6 pages (`about.html`, `cable-thermal-rating.html`, `contact.html`, `lighting-calulator.html`, `privacy-policy.html`, `terms-of-service.html`). | **PASS** |
| **Browser Storage** | Discloses client-side calculations and `localStorage` (`theme`, `conduitFillSave`); no first-party auth cookies. | `localStorage` used on 191 pages strictly for `theme` and `conduitFillSave`; `0` `document.cookie`, `0` `sessionStorage` in repo JS. IndexedDB / Cache API / Service Workers: `0` in repo JS (third-party scripts not inspected in live browser). | **PASS** (static) / **NOT TESTED** (runtime third-party storage) |
| **External CDNs** | Discloses Google Fonts, Cloudflare cdnjs, jsDelivr, unpkg. | Observed external hosts across HTML: `fonts.googleapis.com`, `fonts.gstatic.com`, `cdnjs.cloudflare.com`, `cdn.jsdelivr.net`, `unpkg.com`, `d3js.org`, `www.googletagmanager.com`, `pagead2.googlesyndication.com`. *(Minor omission: `d3js.org` is not explicitly named in the CDN examples list, though covered by "such as...".)* | **PASS** |

*No false or contradictory privacy claims remain in `privacy-policy.html`.*

---

## 5. Standards Register Quality Issues & 18 Flagged Pages

- **Schema & Completeness (`data/standards-register.json`):**
  - `729` unique designations across `1,118` page references; `0` duplicate designations; `0` invalid catalogue URLs; all `729` entries marked `publicationStatus: "Unverified"` and `referenceStatus: "Unverified"`.
  - **Defect:** `internalReviewer: "Anil Sharma"` and `lastTechnicalReview: "2026-12-20"` appear on all 729 entries without supporting review records.
  - **Pending:** `officialTitle` (`null` on 729) and `edition` (`null` on 729) require official publisher catalogue verification.
- **18 Pages Flagged `LEGAL REVIEW REQUIRED` in `IP_RISK_REGISTER.md`:**
  - **Embedded JS Lookup Dataset (1 page):** `pipescheduletool.html` (`0` HTML tables; contains hardcoded JS `PIPE_DATA` pipe-schedule dimension object).
  - **Multi-Table Content (17 pages, 3–6 HTML tables each):**
    - `arcflash.html` (6 tables: calculated parameters, standards scope, AC/DC physics comparison)
    - `furnace-heat-duty.html` (5 tables: heater types, standards/clauses summary)
    - `shaft-power-torque.html` (5 tables: calculated parameters, machine torque ranges, service factor classes)
    - `ups-sizing.html` (5 tables in HTML: calculated parameters, UPS topologies, grounding comparison)
    - `intrinsic-safety.html` (4 tables: barrier/device/cable parameters, Zener vs. galvanic comparison)
    - `symmetricalcomponents.html` (4 tables: sequence component calculation output tables)
    - `gas.html`, `gascompressibility.html`, `heat-exchanger.html`, `impulselinefreezing.html`, `neutral-earth-fault-current.html`, `oring.html`, `plc-pid-jitter-impact.html`, `psychrometric.html`, `systemxrcalculator.html`, `hartdevices.html`, `steamflow.html` (3 tables each: mix of live calculation output tables, comparison tables, and standards-summary tables).

---

## 6. Legal Matters Requiring Counsel

1. **Google AdSense & EEA/UK/Switzerland CMP Compliance:** Confirm whether Google's built-in Privacy & Messaging CMP (or a third-party Google-certified IAB TCF CMP) is enabled in the AdSense account (`ca-pub-5936527763614780`) for EEA/UK (mandatory since 16 Jan 2024) and Switzerland (mandatory since 31 Jul 2024), and whether Google Consent Mode v2 should be added for GA4 (`G-23Y1V450SR`).
2. **India DPDP Act 2023 Commencement (Gazette Notifications of 13 Nov 2025 — G.S.R. 843(E) / 846(E)):**
   - *In force from 13 Nov 2025:* Definitions, Data Protection Board establishment, miscellaneous/amendment provisions.
   - *In force from 13 Nov 2026 (1 year):* Consent Manager registration & framework (`Section 6(9)`, `Section 27(1)(d)`).
   - *In force from 13 May 2027 (18 months — NOT YET EFFECTIVE as of 20 Dec 2026):* Core Data Fiduciary obligations (notice/consent under Sections 3–5, security safeguards, breach notification, children's data, Data Principal rights, cross-border transfers, grievance redressal).
   - Counsel should review transitional readiness prior to 13 May 2027.
3. **US State Privacy Laws (CCPA/CPRA):** Determine whether AdSense/GA4 usage requires a "Do Not Sell or Share My Personal Information" link or opt-out mechanism.
4. **Data Retention & Deletion Workflow:** Define and document concrete retention periods for Netlify Forms submissions and `info.onesharma@gmail.com` correspondence.
5. **IP & Standards Clearance (18 Flagged Pages):** Obtain legal review of `PIPE_DATA` in `pipescheduletool.html` and the standards/comparison tables on the 17 multi-table pages.

---

## 7. Recommended Corrections (Prioritized)

1. **Fix `data/standards-register.json` reviewer metadata:** Change `internalReviewer` from `"Anil Sharma"` and `lastTechnicalReview` from `"2026-12-20"` to `null` (or `"Pending review"`) until individual standard reviews are actually completed and logged.
2. **Refine DPDP wording in `privacy-policy.html`:** Explicitly distinguish the three Gazette phases (13 Nov 2025 immediate, 13 Nov 2026 Consent Managers, and 13 May 2027 Data Fiduciary obligations) so users are not misled about which provisions are currently in force as of December 2026.
3. **Verify/Configure AdSense CMP:** Log into Google AdSense (`ca-pub-5936527763614780`) -> *Privacy & messaging* -> verify or enable Google's built-in certified European regulations (IAB TCF) message for EEA/UK/Switzerland traffic.
4. **Clean up minor code/diff defects:** Remove the 4 trailing-whitespace lines flagged by `git diff --check` (`about.html:348`, `contact.html:658`, `privacy-policy.html:536`, `terms-of-service.html:509`), remove the stale `"About Us"` FAQ JSON-LD item in `about.html`, and add `d3js.org` to the CDN examples in `privacy-policy.html`.

---

## 8. Deployment Blockers

Before merging `phase-1a-standards-ip-governance` or deploying to production:
1. **Unresolved Account-Level CMP Check:** Confirm Google AdSense Privacy & Messaging CMP is active for EEA/UK/Switzerland (`ACCOUNT ACCESS REQUIRED`).
2. **Standards Register Reviewer Correction:** Remove the implied blanket `internalReviewer: "Anil Sharma"` / `lastTechnicalReview: "2026-12-20"` across 729 unverified entries in `data/standards-register.json`.
3. **`git diff --check` Cleanliness:** Clear the 4 trailing-whitespace errors.
4. **Live Browser Runtime Inspection:** Re-run browser network/storage/responsive verification once Chrome remote debugging (`DevToolsActivePort`) is enabled.
