# Phase 1 Final Remediation & Acceptance Report — DesignCalculators.co.in

**Remediation Date:** 2026-12-20  
**Branch:** `phase-1a-standards-ip-governance`  
**Mode:** Controlled Maintenance (no redesign, no calculation logic changes, no deployment/merge)

---

## 1. Original Failures & Corrections Made

| # | Original Failure / Finding | Correction Made | Files Modified | Post-Fix Status |
|---|---|---|---|---|
| 1 | `data/standards-register.json` set `internalReviewer: "Anil Sharma"` and `lastTechnicalReview: "2026-12-20"` across all 729 unverified entries without supporting review records. | Checked all `.html`, `.js`, and policy files for code dependencies (`0` code dependencies). Set `internalReviewer: null` and `lastTechnicalReview: null`, added `assignedReviewer: "Anil Sharma"`, preserved all 729 unique designations, 1,118 page references, `publicationStatus: "Unverified"`, `referenceStatus: "Unverified"`, `officialTitle`, `edition`, and all `permissionStatus` legal-review flags. | [`data/standards-register.json`](../data/standards-register.json) | **PASS** |
| 2 | `git diff --check` failed (exit code 1) on 4 trailing-whitespace lines. | Removed trailing spaces on blank/edited lines in only the 4 affected files (`about.html`, `contact.html`, `privacy-policy.html`, `terms-of-service.html`). No global formatting run over all 207 files. | [`about.html`](../about.html), [`contact.html`](../contact.html), [`privacy-policy.html`](../privacy-policy.html), [`terms-of-service.html`](../terms-of-service.html) | **PASS** |
| 3 | `privacy-policy.html` referenced DPDP "phased commencement" without distinguishing the 3 dates from Gazette Notification **G.S.R. 843(E)** (13 Nov 2025). | Rewrote Section 7 to explicitly distinguish **13 Nov 2025** (Initial Commencement Group), **13 Nov 2026** (One-Year Commencement Group, including Section 6(9) and Section 27(1)(d)), and **13 May 2027** (Eighteen-Month Commencement Group — explicitly noted as not yet in force as of 20 Dec 2026), while retaining the requirement for qualified legal review. | [`privacy-policy.html`](../privacy-policy.html) | **PASS** (text) / **REVIEW REQUIRED** (counsel) |
| 4 | `about.html` contained stale `SoftwareApplication` and `FAQPage` JSON-LD blocks referring to "About Us" as a calculator. | Replaced both stale JSON-LD blocks with an accurate `AboutPage` JSON-LD object matching visible content. Validated JSON-LD syntax. | [`about.html`](../about.html) | **PASS** |

---

## 2. 207-File Git Diff Audit Summary

A programmatic inspection of `git diff -U0 -- *.html` across all 207 modified HTML files confirms:
- **RTX Related-Tools Subtitle Revisions:** `202` occurrences (`"standards-compliant companion calculators"` -> `"companion engineering calculators"`).
- **Methodology Adherence Phrasing Revisions:** `137` occurrences (`"formulas strictly adhere to published technical standards"` -> `"formulas are developed with reference to published technical methodologies"`).
- **Standards Header Revisions:** `13` occurrences (`"Approved ... Standards"` -> `"Referenced ... Standards"`).
- **Compliance / Certification Claim Revisions:** `40` occurrences (`"Fully compliant"`, `"code-compliant"`, `"DIN-compliant"`, `"certified accurate and legal for billing"`, etc. -> qualified reference wording).
- **Legal / Policy / Static Page Rewrites:** `396` added lines across `privacy-policy.html`, `terms-of-service.html`, `contact.html`, `about.html`, and `faq.html`.
- **Suspicious Calculation Logic Edits:** `0` (`[]`). No mathematical formulas, unit conversions, or calculation engines were altered.

---

## 3. Tests Performed

| Test | Scope & Result | Classification |
|---|---|---|
| **JSON Validation (`JSON.parse`)** | `data/standards-register.json` parsed cleanly; `729` entries, `1,118` page references. | **PASS** |
| **JSON Schema Consistency** | All 729 entries have `internalReviewer: null`, `lastTechnicalReview: null`, `assignedReviewer: "Anil Sharma"`, `publicationStatus: "Unverified"`, `referenceStatus: "Unverified"`, and non-empty `applicablePages`. (8 entries retain extracted `(Unverified)` edition strings; 721 have `edition: null`.) | **PASS** |
| **JavaScript Syntax (`vm.Script`)** | `0` inline JS syntax errors across `207` `.html` files; `0` syntax errors across `2` root `.js` files (`upgrade-related-links.js`, `verify-related-links.js`). *(Syntax check only; does not prove runtime calculation correctness.)* | **PASS** |
| **JSON-LD Validation (`JSON.parse`)** | `377` JSON-LD `<script type="application/ld+json">` blocks across `207` HTML files; `0` syntax errors (including updated `AboutPage` schema on `about.html`). | **PASS** |
| **`git diff --check`** | Exited with code `0`; `0` trailing-whitespace or conflict-marker errors. | **PASS** |
| **Local Link & Asset Checks** | `0` broken local `href` targets and `0` missing local `src` assets across `207` `.html` files. | **PASS** |
| **Website Build (`package.json`)** | Static HTML/CSS/JS site; `package.json` contains audit tooling (`cheerio`, `jsdom`, `sharp`) with no build script required. | **PASS** |
| **Runtime Analytics / AdSense / Storage / Responsive / Form Submission** | Chrome remote debugging (`DevToolsActivePort`) unavailable; live form submission intentionally skipped. | **NOT TESTED** |

---

## 4. Remaining External Blockers & Account-Access Requirements

### Account-Access Checklist: Google AdSense CMP (`ca-pub-5936527763614780`)
Repository code contains AdSense tags on 206 pages and no third-party CMP script; however, Google's built-in Privacy & Messaging CMP is configured inside the AdSense account dashboard and cannot be verified from source files alone. Status: **ACCOUNT ACCESS REQUIRED**.

Manual verification steps for the site owner:
1. Log in to **Google AdSense** (`ca-pub-5936527763614780`) -> **Privacy & messaging**.
2. Verify **European regulations** message status (**Published** vs. Draft/Not configured).
3. Verify **Google-certified CMP** status is active.
4. Verify **IAB TCF (Transparency and Consent Framework)** integration is enabled.
5. Verify **Published message status** applies across all active site domains/pages.
6. Verify **EEA, UK, and Swiss traffic settings** (mandatory for personalized ads in EEA/UK since 16 Jan 2024 and Switzerland since 31 Jul 2024).
7. Confirm **Personalised vs. Non-personalised ad serving** fallback behavior when consent is declined.
8. Confirm **Google Ad Technology Provider (ATP)** disclosures match active ad partners.

### Other Account-Access Items (**ACCOUNT ACCESS REQUIRED**)
- **Google Analytics (`G-23Y1V450SR`):** Verify data retention period, IP/signal settings, and Consent Mode configuration in GA4 Admin.
- **Netlify Forms (`contact.html`):** Verify form detection, submission storage, email notification target, CSV export controls, and deletion/retention settings in the Netlify dashboard.
- **Email (`info.onesharma@gmail.com`):** Confirm mailbox retention and deletion procedures.

---

## 5. Legal-Review Items (Counsel Required)
1. **DPDP Act 2023 (G.S.R. 843(E)):** Confirm transitional readiness ahead of **13 May 2027** (Data Fiduciary obligations, notice/consent, children's verifiable consent, Data Principal rights).
2. **EEA / UK / Switzerland & US State Privacy (GDPR / CCPA-CPRA):** Confirm CMP and opt-out obligations alongside AdSense/GA4.
3. **18 Flagged IP Pages ([`IP_RISK_REGISTER.md`](IP_RISK_REGISTER.md)):** Legal review of `PIPE_DATA` in `pipescheduletool.html` and multi-table datasets on 17 calculator pages.
4. **Data Retention & Cross-Border Liability:** Approve concrete retention schedules and review Indian governing-law/liability clauses for international users.
