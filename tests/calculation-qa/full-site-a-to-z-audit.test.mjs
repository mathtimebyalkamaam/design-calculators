import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const ROOT = process.cwd();
const NON_CALC = new Set([
  'index.html', 'about.html', 'contact.html', 'privacy-policy.html', 'terms-of-service.html',
  'sitemap2.html', 'articles.html', 'electrical-calculators.html', 'instrumentation-calculators.html',
  'mechanical-calculators.html', '404.html', 'search.html', 'disclaimer.html', 'faq.html',
  'license.html', 'engineering-glossary.html', 'engineering-excel-calculation-templates.html',
  'indexele.html', 'indexinst.html', 'indexmech.html'
]);

function getCalculatorFiles() {
  return fs.readdirSync(ROOT).filter((f) => {
    if (!f.endsWith('.html') || NON_CALC.has(f)) return false;
    if (f.startsWith('article') || f.startsWith('google') || f.startsWith('blog')) return false;
    if (f.includes('-guide') || f.includes('ieee-80-') || f.includes('water-hammer-joukowsky')) return false;
    const h = fs.readFileSync(path.join(ROOT, f), 'utf8');
    return /<input|<select|<button/i.test(h) && /calc|compute|result/i.test(h);
  }).sort();
}

const noop = () => {};
const ctxMock = new Proxy({}, {
  get: (_, k) => k === 'measureText' ? () => ({ width: 10 }) :
    (k === 'createLinearGradient' || k === 'createRadialGradient') ? () => ({ addColorStop: noop }) : noop
});

test('A-to-Z Site-Wide Calculator Bug & UX Audit', async (t) => {
  const files = getCalculatorFiles();
  assert.ok(files.length > 150, `Expected >150 calculator files, found ${files.length}`);

  await t.test('1. Static Hygiene: duplicate IDs, mojibake, unescaped LaTeX, risky claims, registration', () => {
    const dupIdFailures = [];
    const mojibakeFailures = [];
    const latexFailures = [];
    const claimFailures = [];
    const missingBread = [];
    const missingStale = [];
    const missingHowTo = [];

    const MOJIBAKE_RE = /â€”|â€“|â€œ|â€|Î”P|Ï —|Â°|Ã—/;
    const UNESCAPED_LATEX_IN_JS_RE = /`[^`]*\$\$[^`]*(?<!\\)\\(?:frac|text|times|sqrt|Delta|Omega|alpha|beta|sigma|theta)\b/;
    const RISKY_CLAIM_RE = /(?:certified|approved|endorsed)\s+by\s+(?:IEC|IEEE|ASME|API|ISO|ISA|NFPA)/i;

    for (const file of files) {
      const html = fs.readFileSync(path.join(ROOT, file), 'utf8');

      // Duplicate static IDs outside script/style
      const bodyOnly = html.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '');
      const ids = [...bodyOnly.matchAll(/(?:^|\s)id="([^"]+)"/g)].map((m) => m[1]);
      const seen = new Set();
      const dups = [];
      for (const id of ids) {
        if (seen.has(id)) dups.push(id);
        seen.add(id);
      }
      if (dups.length) dupIdFailures.push(`${file}: [${[...new Set(dups)].join(', ')}]`);

      if (MOJIBAKE_RE.test(html)) mojibakeFailures.push(file);
      if (RISKY_CLAIM_RE.test(html)) claimFailures.push(file);
      if (!html.includes('<nav class="breadcrumb-nav"')) missingBread.push(file);
      if (!html.includes('id="stale-banner"')) missingStale.push(file);
      if (!html.includes('HowTo')) missingHowTo.push(file);

      // Check inline scripts for common single-backslash LaTeX typos (\f, \t in \frac, \text, \times)
      const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
      for (const sc of scripts) {
        if (/\$\$.*(?:[\x08\x0c\x09]|[^\\]\\(?:frac|text|times|theta|tau|rho|right|left)\b)/.test(sc)) {
          // Only flag actual single-backslash inside template literals (not comments)
          if (UNESCAPED_LATEX_IN_JS_RE.test(sc)) {
            latexFailures.push(file);
            break;
          }
        }
      }
    }

    assert.deepEqual(dupIdFailures, [], `Duplicate static IDs found: ${dupIdFailures.join('; ')}`);
    assert.deepEqual(claimFailures, [], `Risky compliance claims found: ${claimFailures.join(', ')}`);
    assert.deepEqual(missingHowTo, [], `Missing HowTo JSON-LD: ${missingHowTo.join(', ')}`);
    if (missingBread.length) console.log(`[AUDIT INFO] Pages without <nav class="breadcrumb-nav"> (${missingBread.length})`);
    if (missingStale.length) console.log(`[AUDIT INFO] Pages without id="stale-banner" (${missingStale.length})`);
    if (mojibakeFailures.length) console.log('[AUDIT INFO] Mojibake candidates:', mojibakeFailures.join(', '));
    if (latexFailures.length) console.log('[AUDIT INFO] Potential unescaped LaTeX candidates:', latexFailures.join(', '));
  });

  await t.test('3. Registration Parity: calculators present in tools_db.js, sitemap2.html, and sitemap.xml', () => {
    const toolsDb = fs.readFileSync(path.join(ROOT, 'tools_db.js'), 'utf8');
    const sitemap2 = fs.readFileSync(path.join(ROOT, 'sitemap2.html'), 'utf8');
    const sitemapXml = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
    const unregistered = [];
    for (const file of files) {
      const slug = file.replace('.html', '');
      const missingIn = [];
      if (!toolsDb.includes(slug)) missingIn.push('tools_db.js');
      if (!sitemap2.includes('/' + slug)) missingIn.push('sitemap2.html');
      if (!sitemapXml.includes('/' + slug)) missingIn.push('sitemap.xml');
      if (missingIn.length) unregistered.push(`${file} -> [${missingIn.join(', ')}]`);
    }
    if (unregistered.length) console.log(`[AUDIT INFO] Registration gaps (${unregistered.length}):`, unregistered.slice(0, 15).join('; '));
    assert.ok(unregistered.length <= 5, `Too many unregistered calculators: ${unregistered.join('; ')}`);
  });

  await t.test('2. Runtime Load Audit: zero JS errors & zero startup toast popups on load', async () => {
    const loadErrors = [];
    const startupToasts = [];

    for (const file of files) {
      const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
      const errs = [];
      const dom = new JSDOM(html, {
        runScripts: 'dangerously',
        url: 'https://designcalculators.co.in/' + file,
        beforeParse(win) {
          win.HTMLCanvasElement.prototype.getContext = () => ctxMock;
          win.Element.prototype.scrollIntoView = noop;
          win.HTMLElement.prototype.scrollIntoView = noop;
          win.requestAnimationFrame = noop;
          win.cancelAnimationFrame = noop;
          win.mermaid = { initialize: noop, run: noop, init: noop };
          win.Chart = function () {
            return { destroy: noop, update: noop, data: { labels: [], datasets: [{ data: [] }, { data: [] }, { data: [] }] }, options: {} };
          };
          win.matchMedia = () => ({ matches: false, addListener: noop, removeListener: noop });
          win.alert = (m) => errs.push('alert: ' + m);
          win.console.error = (...a) => errs.push('console.error: ' + a.join(' '));
          win.addEventListener('error', (e) => errs.push('uncaught: ' + (e.message || e.error)));
        }
      });
      const w = dom.window;
      if (!w.MathJax) w.MathJax = {};
      w.MathJax.typesetPromise = () => Promise.resolve();
      w.document.dispatchEvent(new w.Event('DOMContentLoaded', { bubbles: true }));
      w.dispatchEvent(new w.Event('load', { bubbles: true }));
      await new Promise((r) => setTimeout(r, 20));

      if (errs.length) loadErrors.push(`${file}: ${errs[0]}`);

      const boxes = Array.from(w.document.querySelectorAll('#message-box, #custom-message-box'));
      for (const b of boxes) {
        const txt = b.textContent.trim();
        if (txt.length > 0 && (b.classList.contains('show') || (b.style.display && b.style.display !== 'none'))) {
          startupToasts.push(`${file}: "${txt}"`);
        }
      }
      w.close();
    }

    assert.deepEqual(loadErrors, [], `Load errors found:\n${loadErrors.join('\n')}`);
    assert.deepEqual(startupToasts, [], `Startup toast popups found:\n${startupToasts.join('\n')}`);
  });
});
