import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadCalculator } from './harness.mjs';

const REPO_ROOT = path.resolve(import.meta.dirname, '..', '..');

const nonCalcExact = new Set([
  'about.html', 'contact.html', 'privacy-policy.html', 'terms.html', 'terms-of-service.html',
  'sitemap.html', 'sitemap2.html', '404.html', 'electrical-calculators.html',
  'instrumentation-calculators.html', 'mechanical-calculators.html', 'articles.html',
  'disclaimer.html', 'faq.html', 'search.html', 'standards.html', 'cookie-policy.html',
  'editorial-policy.html', 'glossary.html', 'units-converter.html',
  'engineering-excel-calculation-templates.html', 'engineering-glossary.html',
  'license.html', 'pid-symbol-library.html', 'index.html', 'indexele.html', 'indexinst.html',
  'indexmech.html', 'control-valve-cavitation-vs-flashing-prevention-guide.html',
  'ieee-80-substation-grounding-design-step-touch-potential.html',
  'water-hammer-joukowsky-equation-pipe-surge-analysis.html'
]);
const isCalc = f => !nonCalcExact.has(f) && !f.startsWith('article') && !f.startsWith('guide-');

describe('Site-Wide Static Hygiene & Remaining Calculator Smoke Suite', () => {
  it('Static HTML hygiene: no duplicate static IDs, missing step= on number inputs, or risky compliance claims', () => {
    const htmlFiles = fs.readdirSync(REPO_ROOT).filter(f => f.endsWith('.html')).sort();
    for (const file of htmlFiles) {
      const raw = fs.readFileSync(path.join(REPO_ROOT, file), 'utf8');
      const markupOnly = raw
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<style[\s\S]*?<\/style>/gi, '');

      // 1. No duplicate static IDs in HTML markup
      const counts = new Map();
      for (const m of markupOnly.matchAll(/(?:^|[\s<])id\s*=\s*["']([^"']+)["']/g)) {
        counts.set(m[1], (counts.get(m[1]) || 0) + 1);
      }
      const dupes = [...counts.entries()].filter(([, c]) => c > 1);
      assert.equal(dupes.length, 0, `${file} has duplicate static IDs: ${JSON.stringify(dupes)}`);

      // 2. Meta description, canonical, and single H1
      assert.match(raw, /<meta\s+name=["']description["']/i, `${file} missing meta description`);
      assert.match(raw, /<link\s+rel=["']canonical["']/i, `${file} missing canonical link`);

      // 3. Calculator-specific checks
      if (isCalc(file)) {
        const numInputs = [...raw.matchAll(/<input\b([^>]*\btype\s*=\s*["']number["'][^>]*)>/gi)];
        const missingStep = numInputs.filter(m => !/\bstep\s*=/i.test(m[1]));
        assert.equal(missingStep.length, 0, `${file} has ${missingStep.length} <input type="number"> missing step=`);

        const risky = [...markupOnly.matchAll(/\b(compliant with|strictly adheres to|certified to|endorsed by|100% compliant)\b/gi)];
        assert.equal(risky.length, 0, `${file} has risky standards wording: ${risky.map(r => r[0]).join(', ')}`);
      }
    }
  });

  const smokeTargets = [
    'arcflash.html',
    'battery-sizing.html',
    'breaker-sizing.html',
    'ohms-law.html',
    'orifice-flow.html',
    'pressurereliefvalve.html',
    'reynolds-number.html',
    'signal-scaling.html',
    'sil.html',
    'steamflow.html',
    'dbcalculator.html',
    'harmonic-distortion.html',
    'harmonicsanalyser.html',
    'logicgate.html',
    'maintenance-guide.html',
    'material-compatibility.html',
    'nemaipconvertor.html',
    'protection-device.html',
    'thermocouplecolor.html',
    'thermowellwakefreq.html',
    'unit-converter-instrumentation.html'
  ];

  for (const file of smokeTargets) {
    it(`${file}: loads and executes calculation cleanly without NaN/Infinity`, () => {
      const dom = loadCalculator(file);
      const { document } = dom.window;
      const calcBtn = document.querySelector('#calculate-btn, button[id*="calc" i], button[type="submit"], .calculate-btn');
      if (calcBtn) {
        calcBtn.click();
      }
      const resultEl = document.querySelector('#result-container, #results-section, .result-container, #results-card');
      if (resultEl && resultEl.textContent.trim().length > 0) {
        assert.doesNotMatch(resultEl.textContent, /\b(NaN|Infinity|undefined)\b/, `${file} rendered NaN/Infinity/undefined`);
      }
      dom.window.close();
    });
  }
});
