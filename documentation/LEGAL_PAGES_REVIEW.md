# Legal Pages & Website Policy Review — DesignCalculators.co.in

**Review Date:** 2026-12-20  
**Scope:** Privacy Policy, Terms of Service, Engineering Disclaimer, Copyright/IP Policy, Contact Page, Calculator-Specific Warnings, and Static Page FAQs.  
**Disclaimer:** This document is a technical and editorial audit of website policies against actual code behavior. It does **not** constitute legal advice or certify legal compliance.

---

## 1. Observed Data, Tracking & Storage Practices (Code Audit)

| Integration / Mechanism | Observed Implementation | Pages Affected |
|---|---|---:|
| **Google Analytics (`gtag`)** | `G-23Y1V450SR` via `googletagmanager.com` | 207 |
| **Google AdSense** | `ca-pub-5936527763614780` via `pagead2.googlesyndication.com` | 206 |
| **Contact Form** | `<form name="contact" method="POST" data-netlify="true">` collecting `name`, `email`, `subject`, `message` | 1 (`contact.html`) |
| **Direct Email (`mailto:`)** | `mailto:info.onesharma@gmail.com` | 6 |
| **Browser `localStorage`** | `theme` (light/dark toggle) and `conduitFillSave` (`conduit-fill.html`) | 191 |
| **First-party `document.cookie` / `sessionStorage`** | None in repository JavaScript | 0 |
| **Third-party CDNs** | Google Fonts, Cloudflare `cdnjs`, `jsDelivr`, `unpkg` | 207 |

---

## 2. Changes Implemented

### A. Privacy Policy ([`privacy-policy.html`](../privacy-policy.html))
- **Corrected Contradiction:** Removed the false claim that the website "does not collect any personally identifiable information."
- **Accurate Disclosures:** Documented Netlify Forms (`contact.html`) and `info.onesharma@gmail.com` email collection, client-side calculator execution, `localStorage` (`theme`, `conduitFillSave`), Google Analytics (`G-23Y1V450SR`), Google AdSense (`ca-pub-5936527763614780`), and third-party CDNs.
- **No Fabricated Details:** Avoided inventing retention durations, unverified processors, or security certifications.
- **Applicable Law & Rights:** Added context on India's **Digital Personal Data Protection Act, 2023 (DPDP Act)** (noting phased commencement) alongside international user choices and cookie/ad-settings controls.
- **Dates & Cleanup:** Set `Effective Date: December 20, 2026 | Last Revised: December 20, 2026` and removed the irrelevant generic FAQ block (`"Is this Privacy Policy calculator free to use?"`).

### B. Terms of Service & Engineering Disclaimer ([`terms-of-service.html`](../terms-of-service.html))
- **Effective & Revision Dates:** Set `Effective Date: December 20, 2026 | Last Revised: December 20, 2026`.
- **Engineering Disclaimer (`#engineering-disclaimer`):** Added clear preliminary-calculation, input-accuracy, stated-assumptions, and independent-verification language (requiring competent engineering judgement, statutory approvals, professional certification, and project-specific review).
- **Permitted Use & Prohibited Misuse:** Clarified permitted educational/preliminary reference use and prohibited scraping, overload, unauthorized access, and commercial republication.
- **Qualified Limitation of Liability:** Scoped `"to the maximum extent permitted by applicable law"` and explicitly preserved liabilities that cannot lawfully be excluded.
- **Availability & Modification:** Added explicit service modification/availability terms.
- **IP & Standards Notice:** Integrated Section 9 (`#ip-standards-notice`) and removed the generic FAQ block.

### C. Contact Page ([`contact.html`](../contact.html))
- Added `#contact-privacy-notice` directly below the Netlify contact form explaining what fields are collected, that submissions are processed via Netlify Forms solely to respond to inquiries/issues, and linking to `/privacy-policy` and `/terms-of-service`.
- Removed the irrelevant generic FAQ block (`"Is this Contact Us calculator free to use?"`).

### D. About, FAQ & Copyright Policy ([`about.html`](../about.html), [`faq.html`](../faq.html), [`COPYRIGHT_POLICY.md`](COPYRIGHT_POLICY.md))
- Removed the irrelevant generic FAQ block from `about.html` and aligned its engineering reference description with the Engineering Disclaimer.
- Softened `"rigorously validated based on"` in `faq.html` to `"developed for preliminary engineering reference with reference to"`.
- Confirmed `COPYRIGHT_POLICY.md` aligns with Section 9 of `terms-of-service.html`.

### E. Calculator-Specific Warnings
- Existing calculator pages retain their domain-specific validity limits, input validation, and Professional Engineer review notices (e.g., `about.html`, `nozzle-reinforcement.html`, `articlesil.html`, `steamflow.html`). Additional per-calculator disclaimer standardization is tracked for subsequent phases.

---

## 3. Unresolved Items Requiring a Qualified Lawyer

1. **DPDP Act 2023 Commencement & Rules (India):** Confirm exact obligations (notice format, consent manager rules, grievance officer/contact details, children's verifiable parental consent threshold) as DPDP Act provisions and rules take effect.
2. **EEA / UK / GDPR & Google AdSense CMP Requirements:** Because Google Analytics (`G-23Y1V450SR`) and Google AdSense (`ca-pub-5936527763614780`) run on 206–207 pages without a Cookie Consent Management Platform (CMP), a lawyer should advise whether a Google-certified CMP banner is legally required for EEA/UK/Swiss traffic and AdSense policy compliance.
3. **US State Privacy Laws (CCPA/CPRA, etc.):** Confirm whether AdSense/Analytics data-sharing triggers "Do Not Sell or Share" or opt-out notice obligations for US visitors.
4. **Data Retention Schedule:** Establish and legally approve concrete retention periods for Netlify Forms submissions and `info.onesharma@gmail.com` correspondence.
5. **Cross-Border Limitation of Liability & Governing Law:** Review the enforceability of the Indian governing-law clause and liability limitations for international commercial/engineering users.
6. **IP & Standards Clearance (`LEGAL REVIEW REQUIRED`):** Complete legal review of the 18 multi-table / lookup-data pages flagged in [`IP_RISK_REGISTER.md`](IP_RISK_REGISTER.md) (including `PIPE_DATA` in `pipescheduletool.html`).
