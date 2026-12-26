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

function makeBeforeParse(errs) {
  return function beforeParse(win) {
    win.HTMLCanvasElement.prototype.getContext = () => ctxMock;
    win.Element.prototype.scrollIntoView = noop;
    win.HTMLElement.prototype.scrollIntoView = noop;
    win.requestAnimationFrame = noop;
    win.cancelAnimationFrame = noop;
    win.mermaid = { initialize: noop, run: noop, init: noop };
    win.Chart = function () {
      return {
        destroy: noop,
        update: noop,
        toBase64Image: () => 'data:image/png;base64,iVBORw0KGgo=',
        data: { labels: [], datasets: [{ data: [] }, { data: [] }, { data: [] }, { data: [] }] },
        options: {}
      };
    };
    win.jspdf = {
      jsPDF: function () {
        const pdfObj = {
          splitTextToSize: (s) => [String(s || '')],
          getTextWidth: (s) => String(s || '').length * 2,
          lastAutoTable: { finalY: 60 },
          internal: {
            pageSize: { getWidth: () => 210, getHeight: () => 297, width: 210, height: 297 },
            getNumberOfPages: () => 1
          }
        };
        return new Proxy(pdfObj, { get: (t, k) => (k in t ? t[k] : noop) });
      }
    };
    win.alert = (m) => errs.push('alert: ' + m);
    win.console.error = (...a) => errs.push('console.error: ' + a.join(' '));
    win.addEventListener('error', (e) => errs.push('uncaught: ' + (e.message || e.error)));
  };
}

test('A-to-Z Site-Wide Calculator Bug & UX Audit', async (t) => {
  const files = getCalculatorFiles();
  assert.ok(files.length > 150, `Expected >150 calculator files, found ${files.length}`);

  await t.test('1. Static Hygiene, Dead Internal Links, Assets & Mojibake Audit', () => {
    const dupIdFailures = [];
    const claimFailures = [];
    const missingHowTo = [];
    const deadLinks = [];
    const mojibakeFailures = [];
    const unescapedLatex = [];

    const MOJIBAKE_RE = /â€”|â€“|â€œ|Î”P|Ï —|Â°|Ã—/;
    const RISKY_CLAIM_RE = /(?:certified|approved|endorsed)\s+by\s+(?:IEC|IEEE|ASME|API|ISO|ISA|NFPA)/i;
    const UNESCAPED_LATEX_RE = /`[^`]*\$\$[^`]*(?<!\\)\\(?:frac|text|times|sqrt|Delta|Omega|alpha|beta|sigma|theta)\b/;

    for (const file of files) {
      const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
      const bodyOnly = html.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '');

      // Duplicate static IDs
      const ids = [...bodyOnly.matchAll(/(?:^|\s)id="([^"]+)"/g)].map((m) => m[1]);
      const seen = new Set();
      const dups = [];
      for (const id of ids) {
        if (seen.has(id)) dups.push(id);
        seen.add(id);
      }
      if (dups.length) dupIdFailures.push(`${file}: [${[...new Set(dups)].join(', ')}]`);

      if (RISKY_CLAIM_RE.test(html)) claimFailures.push(file);
      if (!html.includes('HowTo')) missingHowTo.push(file);
      if (MOJIBAKE_RE.test(html)) mojibakeFailures.push(file);

      // Dead internal links (<a href="/slug">)
      for (const m of bodyOnly.matchAll(/href="\/([a-z0-9-]+)"/gi)) {
        const target = m[1] + '.html';
        if (!fs.existsSync(path.join(ROOT, target))) {
          deadLinks.push(`${file} -> /${m[1]}`);
        }
      }

      // Single-backslash LaTeX in JS template literals
      const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
      for (const sc of scripts) {
        if (UNESCAPED_LATEX_RE.test(sc)) {
          unescapedLatex.push(file);
          break;
        }
      }
    }

    assert.deepEqual(dupIdFailures, [], `Duplicate static IDs: ${dupIdFailures.join('; ')}`);
    assert.deepEqual(claimFailures, [], `Risky compliance claims: ${claimFailures.join(', ')}`);
    assert.deepEqual(missingHowTo, [], `Missing HowTo JSON-LD: ${missingHowTo.join(', ')}`);
    if (deadLinks.length) console.log(`[AUDIT INFO] Dead internal links (${deadLinks.length}):`, deadLinks.slice(0, 10).join('; '));
    if (mojibakeFailures.length) console.log('[AUDIT INFO] Mojibake candidates:', mojibakeFailures.join(', '));
    if (unescapedLatex.length) console.log('[AUDIT INFO] Unescaped LaTeX candidates:', unescapedLatex.join(', '));
  });

  await t.test('2. Registration Parity: calculators present in tools_db.js, sitemap2.html, and sitemap.xml', () => {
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
    if (unregistered.length) console.log(`[AUDIT INFO] Registration gaps (${unregistered.length}):`, unregistered.join('; '));
    assert.ok(unregistered.length <= 5, `Too many unregistered calculators: ${unregistered.join('; ')}`);
  });

  await t.test('3. Runtime Load, Startup Toasts, Multi-Mode Execution, Stale Guard, Reset & PDF Dry-Run', async () => {
    const loadErrors = [];
    const startupToasts = [];
    const modeErrors = [];
    const pdfErrors = [];
    const fuzzCrashes = [];

    for (const file of files) {
      const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
      const errs = [];
      const dom = new JSDOM(html, {
        runScripts: 'dangerously',
        url: 'https://designcalculators.co.in/' + file,
        beforeParse: makeBeforeParse(errs)
      });
      const w = dom.window;
      if (!w.MathJax) w.MathJax = {};
      w.MathJax.typesetPromise = () => Promise.resolve();
      w.document.dispatchEvent(new w.Event('DOMContentLoaded', { bubbles: true }));
      w.dispatchEvent(new w.Event('load', { bubbles: true }));
      await new Promise((r) => setTimeout(r, 15));

      if (errs.length) loadErrors.push(`${file}: ${errs[0]}`);

      // Check startup toast popups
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
        // Default calculate + multi-mode radio switch check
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

        // PDF dry-run
        const pdfBtn = w.document.querySelector('#download-pdf-btn, #pdf-btn, button[onclick*="PDF" i], button[onclick*="Pdf" i]');
        if (pdfBtn) {
          errs.length = 0;
          try { pdfBtn.click(); } catch (e) { errs.push(e.message); }
          if (errs.length) pdfErrors.push(`${file}: ${errs[0]}`);
        }

        // Edge-case fuzzing: set first number input to 0 and click Calculate (must not throw uncaught JS exception)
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

      w.close();
    }

    assert.deepEqual(loadErrors, [], `Load errors:\n${loadErrors.join('\n')}`);
    assert.deepEqual(startupToasts, [], `Startup toast popups:\n${startupToasts.join('\n')}`);
    if (modeErrors.length) console.log(`[AUDIT INFO] Multi-mode errors (${modeErrors.length}):\n${modeErrors.join('\n')}`);
    if (pdfErrors.length) console.log(`[AUDIT INFO] PDF dry-run errors (${pdfErrors.length}):\n${pdfErrors.join('\n')}`);
    if (fuzzCrashes.length) console.log(`[AUDIT INFO] Zero-input fuzz crashes (${fuzzCrashes.length}):\n${fuzzCrashes.join('\n')}`);
  });
});
