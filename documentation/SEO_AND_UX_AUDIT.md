# SEO & UX Quality Audit

**Audit Date:** 2026-12-20 (Read-Only Technical Audit)

## 1. SEO & Metadata Baseline (Verified Clean)
- **Canonical URLs:** All 207 pages have valid `https://designcalculators.co.in/...` canonicals without `.html` suffixes.
- **Title Tags:** All 207 pages have `<title>` tags strictly under 70 characters (Bing Webmaster `Title too long` resolved).
- **H1 Headings & Open Graph / Twitter Cards:** 100% of pages have `<h1>`, `og:title`, `og:image`, and `twitter:card`.
- **XML Sitemap (`sitemap.xml`):** 202 clean canonical URLs; all 301-redirected legacy URLs excluded.
- **IndexNow:** Root key file `232707a7e0234f30a8a66e216cfaccd0.txt` and `scripts/submit-indexnow.js` ready for post-deploy submission.

## 2. Remaining SEO & UX Findings
| ID | Priority | Area | Finding | Affected Scope |
|---|---|---|---|---|
| SU-01 | **P1** | Duplicate Stubs on Disk | 6 legacy HTML files (`articlegroundingdesign.html`, `index.html`, `indexele.html`, `indexinst.html`, `indexmech.html`, `thermowellwakefreq.html`) remain on disk with duplicate title/meta of their target hubs/articles, relying solely on `_redirects`. | 5 files |
| SU-02 | **P2** | Page Weight / Inline CSS Bloat | 43 pages exceed 180 KB (up to cable-sizing.html: 272 KB) due to duplicated inline `<style>` blocks (forms, cards, dark mode). | 43 pages |
| SU-03 | **P2** | Mobile Table Overflow Risk | Complex multi-column input/result tables inside `<main>` rely on `main table { display: block; overflow-x: auto; }` fallback at `<=768px`; explicit `.table-responsive` wrappers provide cleaner touch scrolling. | Multi-table pages |
| SU-04 | **P2** | Consent Timing in `<head>` | `gtag.js` and `adsbygoogle.js` static `<script>` tags appear in `<head>` before `main.js` `updateGtagConsent()` executes on `DOMContentLoaded`. Setting default `gtag('consent', 'default', ...)` inline before `gtag('config')` improves GDPR compliance. | 206 pages |
| SU-05 | **P3** | Verification Card Worked Examples | Newly added Verification Cards (Batches 1–11) state standards, assumptions, and validity limits; adding verified numerical worked examples matched against each JS engine will further enrich E-E-A-T. | 158 cards |
