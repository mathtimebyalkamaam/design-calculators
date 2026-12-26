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

function makeBeforeParse(errs, chartTracker, timers) {
  return function beforeParse(win) {
    const origSetTimeout = win.setTimeout.bind(win);
    win.setTimeout = (fn, ms, ...args) => {
      const id = origSetTimeout(fn, ms, ...args);
      timers.push(id);
      return id;
    };
    win.HTMLCanvasElement.prototype.getContext = () => ctxMock;
    win.Element.prototype.scrollIntoView = noop;
    win.HTMLElement.prototype.scrollIntoView = noop;
    win.requestAnimationFrame = noop;
    win.cancelAnimationFrame = noop;
    win.URL.createObjectURL = () => 'blob:mock';
    win.URL.revokeObjectURL = noop;
    win.mermaid = { initialize: noop, run: noop, init: noop };
    win.Chart = function () {
      const inst = {
        destroyed: false,
        destroy() { this.destroyed = true; chartTracker.destroyed++; },
        update: noop,
        toBase64Image: () => 'data:image/png;base64,iVBORw0KGgo=',
        data: { labels: [], datasets: [{ data: [] }, { data: [] }, { data: [] }, { data: [] }] },
        options: {}
      };
      chartTracker.created++;
      return inst;
    };
    win.jspdf = {
      jsPDF: function () {
        const pdfObj = {
          splitTextToSize: (s) => [String(s || '')],
          getTextWidth: (s) => String(s || '').length * 2,
          lastAutoTable: { finalY: 60 },
          previousAutoTable: { finalY: 60 },
          internal: {
            pageSize: { getWidth: () => 210, getHeight: () => 297, width: 210, height: 297 },
            getNumberOfPages: () => 1
          }
        };
        return new Proxy(pdfObj, { get: (t, k) => (k in t ? t[k] : noop) });
      }
    };
    win.html2pdf = () => {
      const pdfProxy = new Proxy({ internal: { getNumberOfPages: () => 1, pageSize: { getWidth: () => 210, getHeight: () => 297 } } }, { get: (t, k) => (k in t ? t[k] : noop) });
      const chain = {
        from: () => chain,
        set: () => chain,
        save: () => Promise.resolve(),
        toPdf: () => ({ get: () => ({ then: (fn) => { fn(pdfProxy); return chain; } }), then: (fn) => { fn(pdfProxy); return chain; } }),
        then: (fn) => { fn(pdfProxy); return chain; }
      };
      return chain;
    };
    win.html2canvas = async () => ({ toDataURL: () => 'data:image/png;base64,iVBORw0KGgo=', width: 400, height: 300 });
    win.exportCalculationToCSV = noop;
    win.alert = (m) => errs.push('alert: ' + m);
    win.console.error = (...a) => errs.push('console.error: ' + a.join(' '));
    win.addEventListener('error', (e) => errs.push('uncaught: ' + (e.message || e.error)));
  };
}

test('A-to-Z Site-Wide Calculator Bug & UX Audit (All 20 Rules)', async (t) => {
  const files = getCalculatorFiles();
  assert.ok(files.length > 150, `Expected >150 calculator files, found ${files.length}`);

  await t.test('1. Rules 1-10: Static Hygiene, SEO Uniqueness, Dead Links, CDN/Mixed-Content, Dark-Mode, Print & Cache-Busters', () => {
    const dupIdFailures = [];
    const claimFailures = [];
    const missingHowTo = [];
    const deadLinks = [];
    const mojibakeFailures = [];
    const unescapedLatex = [];
    const dupTitles = [];
    const dupDescs = [];
    const badCanonicals = [];
    const mixedContent = [];
    const missingDarkMode = [];
    const missingPrintCss = [];
    const mainJsVersions = new Set();

    const titles = new Map();
    const descs = new Map();
    const MOJIBAKE_RE = /â€”|â€“|â€œ|Î”P|Ï —|Â°|Ã—/;
    const RISKY_CLAIM_RE = /(?:certified|approved|endorsed)\s+by\s+(?:IEC|IEEE|ASME|API|ISO|ISA|NFPA)/i;
    const UNESCAPED_LATEX_RE = /`[^`]*\$\$[^`]*(?<!\\)\\(?:frac|text|times|sqrt|Delta|Omega|alpha|beta|sigma|theta)\b/;

    for (const file of files) {
      const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
      const bodyOnly = html.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '');

      // Rule 1: Duplicate static IDs
      const ids = [...bodyOnly.matchAll(/(?:^|\s)id="([^"]+)"/g)].map((m) => m[1]);
      const seen = new Set();
      const dups = [];
      for (const id of ids) {
        if (seen.has(id)) dups.push(id);
        seen.add(id);
      }
      if (dups.length) dupIdFailures.push(`${file}: [${[...new Set(dups)].join(', ')}]`);

      // Rule 2 & 3: Risky claims & HowTo JSON-LD
      if (RISKY_CLAIM_RE.test(html)) claimFailures.push(file);
      if (!html.includes('HowTo')) missingHowTo.push(file);

      // Rule 4: Dead internal links
      for (const m of bodyOnly.matchAll(/href="\/([a-z0-9-]+)"/gi)) {
        if (!fs.existsSync(path.join(ROOT, m[1] + '.html'))) deadLinks.push(`${file} -> /${m[1]}`);
      }

      // Rule 5 & 6: Mojibake & unescaped LaTeX
      if (MOJIBAKE_RE.test(html)) mojibakeFailures.push(file);
      const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
      for (const sc of scripts) {
        if (UNESCAPED_LATEX_RE.test(sc)) { unescapedLatex.push(file); break; }
      }

      // Rule 7: SEO title, meta description & canonical uniqueness
      const tMatch = html.match(/<title>([^<]+)<\/title>/i);
      if (tMatch) {
        const tv = tMatch[1].trim();
        if (titles.has(tv)) dupTitles.push(`${file} == ${titles.get(tv)}`);
        else titles.set(tv, file);
      }
      const dMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
      if (dMatch) {
        const dv = dMatch[1].trim();
        if (descs.has(dv)) dupDescs.push(`${file} == ${descs.get(dv)}`);
        else descs.set(dv, file);
      }
      const cMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
      if (!cMatch || !cMatch[1].startsWith('https://designcalculators.co.in/')) {
        badCanonicals.push(file);
      }

      // Rule 8: External CDN mixed-content (http:// in src/href)
      if (/(?:src|href)="http:\/\/(?!localhost|127\.0\.0\.1)/i.test(html)) {
        mixedContent.push(file);
      }

      // Rule 9: Dark-mode & Print CSS
      if (!html.includes('dark-mode') && !html.includes('styles.css')) missingDarkMode.push(file);
      if (!html.includes('@media print') && !html.includes('styles.css')) missingPrintCss.push(file);

      // Rule 10: main.js cache-buster version tracking
      const mj = html.match(/src="\/?main\.js(?:\?v=([^"]+))?"/i);
      if (mj) mainJsVersions.add(mj[1] || 'unversioned');
    }

    assert.deepEqual(dupIdFailures, [], `Duplicate static IDs: ${dupIdFailures.join('; ')}`);
    assert.deepEqual(claimFailures, [], `Risky compliance claims: ${claimFailures.join(', ')}`);
    assert.deepEqual(missingHowTo, [], `Missing HowTo JSON-LD: ${missingHowTo.join(', ')}`);
    assert.deepEqual(mixedContent, [], `Mixed-content http:// assets: ${mixedContent.join(', ')}`);
    if (deadLinks.length) console.log(`[AUDIT INFO] Dead internal links (${deadLinks.length}):`, deadLinks.slice(0, 10).join('; '));
    if (dupTitles.length) console.log(`[AUDIT INFO] Duplicate <title> (${dupTitles.length}):`, dupTitles.slice(0, 5).join('; '));
    if (dupDescs.length) console.log(`[AUDIT INFO] Duplicate meta descriptions (${dupDescs.length}):`, dupDescs.slice(0, 5).join('; '));
    if (badCanonicals.length) console.log(`[AUDIT INFO] Non-standard canonicals (${badCanonicals.length}):`, badCanonicals.join(', '));
    if (missingDarkMode.length) console.log(`[AUDIT INFO] Missing dark-mode CSS (${missingDarkMode.length})`);
    if (missingPrintCss.length) console.log(`[AUDIT INFO] Missing @media print (${missingPrintCss.length})`);
    if (mojibakeFailures.length) console.log('[AUDIT INFO] Mojibake candidates:', mojibakeFailures.join(', '));
    if (unescapedLatex.length) console.log('[AUDIT INFO] Unescaped LaTeX candidates:', unescapedLatex.join(', '));
    console.log('[AUDIT INFO] main.js versions in use:', [...mainJsVersions].join(', '));
  });

  await t.test('2. Rules 11-13: 4-Point Registration Parity, Accessibility Labels & Default Input Validity', () => {
    const toolsDb = fs.readFileSync(path.join(ROOT, 'tools_db.js'), 'utf8');
    const sitemap2 = fs.readFileSync(path.join(ROOT, 'sitemap2.html'), 'utf8');
    const sitemapXml = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
    const robotsTxt = fs.existsSync(path.join(ROOT, 'robots.txt')) ? fs.readFileSync(path.join(ROOT, 'robots.txt'), 'utf8') : '';

    const unregistered = [];
    const invalidDefaults = [];
    const unlabeledInputs = [];

    for (const file of files) {
      const slug = file.replace('.html', '');
      const missingIn = [];
      if (!toolsDb.includes(slug)) missingIn.push('tools_db.js');
      if (!sitemap2.includes('/' + slug)) missingIn.push('sitemap2.html');
      if (!sitemapXml.includes('/' + slug)) missingIn.push('sitemap.xml');
      if (missingIn.length) unregistered.push(`${file} -> [${missingIn.join(', ')}]`);

      const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
      const dom = new JSDOM(html);
      const doc = dom.window.document;

      // Rule 12: Form label association
      for (const el of doc.querySelectorAll('input:not([type="hidden"]):not([type="radio"]):not([type="checkbox"]), select')) {
        const id = el.getAttribute('id');
        const hasAria = el.hasAttribute('aria-label') || el.hasAttribute('aria-labelledby');
        const hasLabel = id && doc.querySelector(`label[for="${id}"]`);
        const insideLabel = el.closest('label');
        if (!hasAria && !hasLabel && !insideLabel) {
          unlabeledInputs.push(`${file}#${id || el.name || 'anon'}`);
        }
      }

      // Rule 13: HTML5 checkValidity() on default number inputs
      for (const num of doc.querySelectorAll('input[type="number"]')) {
        if (num.value !== '' && !num.checkValidity()) {
          invalidDefaults.push(`${file}#${num.id || 'num'}=${num.value}`);
        }
      }
      dom.window.close();
    }

    assert.ok(!/Disallow:\s*\/(?:styles\.css|main\.js)/i.test(robotsTxt), 'robots.txt must not block styles.css or main.js');
    assert.ok(unregistered.length <= 5, `Too many unregistered calculators: ${unregistered.join('; ')}`);
    if (unregistered.length) console.log(`[AUDIT INFO] Registration gaps (${unregistered.length}):`, unregistered.join('; '));
    if (unlabeledInputs.length) console.log(`[AUDIT INFO] Unlabeled inputs (${unlabeledInputs.length}):`, unlabeledInputs.slice(0, 10).join(', '));
    if (invalidDefaults.length) console.log(`[AUDIT INFO] Invalid default number inputs (${invalidDefaults.length}):`, invalidDefaults.slice(0, 10).join(', '));
  });

  await t.test('3. Rules 14-20: Runtime Load, Startup Toasts, Multi-Mode, Stale-Banner, Reset/Chart, PDF/CSV & Zero-Fuzz', async () => {
    const loadErrors = [];
    const startupToasts = [];
    const modeErrors = [];
    const staleFailures = [];
    const resetErrors = [];
    const pdfErrors = [];
    const csvErrors = [];
    const fuzzCrashes = [];

    for (const file of files) {
      const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
      const errs = [];
      const timers = [];
      const chartTracker = { created: 0, destroyed: 0 };
      const dom = new JSDOM(html, {
        runScripts: 'dangerously',
        url: 'https://designcalculators.co.in/' + file,
        beforeParse: makeBeforeParse(errs, chartTracker, timers)
      });
      const w = dom.window;
      if (!w.MathJax) w.MathJax = {};
      w.MathJax.typesetPromise = () => Promise.resolve();
      w.document.dispatchEvent(new w.Event('DOMContentLoaded', { bubbles: true }));
      w.dispatchEvent(new w.Event('load', { bubbles: true }));
      await new Promise((r) => setTimeout(r, 15));

      if (errs.length) loadErrors.push(`${file}: ${errs[0]}`);

      // Rule 15: Startup toast popups
      const boxes = Array.from(w.document.querySelectorAll('#message-box, #custom-message-box'));
      for (const b of boxes) {
        const txt = b.textContent.trim();
        if (txt.length > 0 && (b.classList.contains('show') || (b.style.display && b.style.display !== 'none'))) {
          startupToasts.push(`${file}: "${txt}"`);
        }
      }

      const btns = Array.from(w.document.querySelectorAll('button'));
      const calcBtn = btns.find((b) =>
        /calc|compute|run|convert|check|analyze|size|design|evaluate/i.test((b.id || '') + ' ' + (b.className || '') + ' ' + (b.textContent || '')) &&
        !/reset|clear|pdf|csv|print|share|preset|example|sample/i.test((b.id || '') + ' ' + (b.textContent || ''))
      );

      if (calcBtn) {
        // Rule 16: Default calculate + multi-mode radio switch
        errs.length = 0;
        calcBtn.click();
        await new Promise((r) => setTimeout(r, 15));

        const altRadios = Array.from(w.document.querySelectorAll('input[type="radio"]:not(:checked)'));
        const seenGroups = new Set();
        for (const rad of altRadios) {
          if (seenGroups.has(rad.name)) continue;
          seenGroups.add(rad.name);
          rad.checked = true;
          rad.dispatchEvent(new w.Event('change', { bubbles: true }));
          calcBtn.click();
          await new Promise((r) => setTimeout(r, 10));
        }
        if (errs.length) modeErrors.push(`${file}: ${errs[0]}`);

        // Rule 17: Stale-banner trigger on input change
        const banner = w.document.getElementById('stale-banner');
        const firstInput = w.document.querySelector('input[type="number"], input[type="text"]');
        if (banner && firstInput) {
          await new Promise((r) => setTimeout(r, 70));
          firstInput.dispatchEvent(new w.Event('input', { bubbles: true }));
          if (!banner.classList.contains('visible')) staleFailures.push(file);
        }

        // Rule 18: Reset / Clear -> Re-calculate round-trip
        const resetBtn = btns.find((b) => /reset|clear/i.test((b.id || '') + ' ' + (b.textContent || '')));
        if (resetBtn) {
          errs.length = 0;
          try {
            resetBtn.click();
            await new Promise((r) => setTimeout(r, 10));
            calcBtn.click();
            await new Promise((r) => setTimeout(r, 10));
          } catch (e) { errs.push(e.message); }
          if (errs.length) resetErrors.push(`${file}: ${errs[0]}`);
        }

        // Rule 19: PDF dry-run
        const pdfBtn = w.document.querySelector('#download-pdf-btn, #pdf-btn, button[onclick*="PDF" i], button[onclick*="Pdf" i]');
        if (pdfBtn) {
          errs.length = 0;
          try {
            pdfBtn.click();
            await new Promise((r) => setTimeout(r, 20));
          } catch (e) { errs.push(e.message); }
          if (errs.length) pdfErrors.push(`${file}: ${errs[0]}`);
        }

        // Rule 20a: CSV dry-run
        const csvBtn = btns.find((b) => /csv|excel/i.test((b.id || '') + ' ' + (b.textContent || '')));
        if (csvBtn) {
          errs.length = 0;
          try { csvBtn.click(); } catch (e) { errs.push(e.message); }
          if (errs.length) csvErrors.push(`${file}: ${errs[0]}`);
        }

        // Rule 20b: Zero-input fuzzing
        const numInput = w.document.querySelector('input[type="number"]');
        if (numInput) {
          errs.length = 0;
          numInput.value = '0';
          numInput.dispatchEvent(new w.Event('input', { bubbles: true }));
          try { calcBtn.click(); } catch (e) { errs.push(e.message); }
          const uncaught = errs.filter((e) => e.startsWith('uncaught:'));
          if (uncaught.length) fuzzCrashes.push(`${file}: ${uncaught[0]}`);
        }
      }
      for (const id of timers) w.clearTimeout(id);
      w.close();
    }

    assert.deepEqual(loadErrors, [], `Load errors:\n${loadErrors.join('\n')}`);
    assert.deepEqual(startupToasts, [], `Startup toast popups:\n${startupToasts.join('\n')}`);
    if (modeErrors.length) console.log(`[AUDIT INFO] Multi-mode errors (${modeErrors.length}):\n${modeErrors.join('\n')}`);
    if (staleFailures.length) console.log(`[AUDIT INFO] Stale-banner non-trigger (${staleFailures.length}):`, staleFailures.slice(0, 15).join(', '));
    if (resetErrors.length) console.log(`[AUDIT INFO] Reset->ReCalc errors (${resetErrors.length}):\n${resetErrors.join('\n')}`);
    if (pdfErrors.length) console.log(`[AUDIT INFO] PDF dry-run errors (${pdfErrors.length}):\n${pdfErrors.join('\n')}`);
    if (csvErrors.length) console.log(`[AUDIT INFO] CSV dry-run errors (${csvErrors.length}):\n${csvErrors.join('\n')}`);
    if (fuzzCrashes.length) console.log(`[AUDIT INFO] Zero-input fuzz crashes (${fuzzCrashes.length}):\n${fuzzCrashes.join('\n')}`);
  });
});
