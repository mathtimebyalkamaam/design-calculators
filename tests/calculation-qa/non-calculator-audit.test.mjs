import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

const NON_CALC_EXACT = new Set([
  'index.html','about.html','contact.html','privacy-policy.html','terms-of-service.html',
  'sitemap2.html','articles.html','electrical-calculators.html','instrumentation-calculators.html',
  'mechanical-calculators.html','404.html','search.html','faq.html',
  'license.html','engineering-glossary.html','engineering-excel-calculation-templates.html',
  'indexele.html','indexinst.html','indexmech.html','maintenance-guide.html'
]);

const nonCalcFiles = fs.readdirSync(ROOT).filter(f =>
  f.endsWith('.html') && !f.startsWith('google') && (
    NON_CALC_EXACT.has(f) ||
    f.startsWith('article') ||
    f.startsWith('workflow-') ||
    f.includes('-guide') ||
    f.includes('ieee-80-') ||
    f.includes('water-hammer-joukowsky')
  )
).sort();

test('Non-Calculator Pages Hygiene, SEO, Links & UI Audit', () => {
  assert.ok(nonCalcFiles.length >= 40, `Expected >= 40 non-calc pages, found ${nonCalcFiles.length}`);

  const mojibake = [];
  const brokenLinks = [];
  const missingShell = [];
  const legacyNoindex = [];

  for (const f of nonCalcFiles) {
    const h = fs.readFileSync(path.join(ROOT, f), 'utf8');
    if (/—€”|â€”|â€“|â€™|Ã—|Â°/.test(h)) mojibake.push(f);
    if (!/<header\b/i.test(h) || !/<footer\b/i.test(h) || !/<h1\b/i.test(h)) missingShell.push(f);

    for (const m of h.matchAll(/href=["']\/([^"'#?]+)["']/gi)) {
      const slug = m[1];
      if (!slug || slug.includes('.') || slug.startsWith('api/')) continue;
      if (!fs.existsSync(path.join(ROOT, slug + '.html'))) brokenLinks.push(`${f} -> /${slug}`);
    }

    if (/^index(?:ele|inst|mech)\.html$/i.test(f)) {
      if (!/content=["']noindex,\s*follow["']/i.test(h)) legacyNoindex.push(f);
    }
  }

  assert.deepEqual(mojibake, [], `Mojibake found in: ${mojibake.join(', ')}`);
  assert.deepEqual(brokenLinks, [], `Broken links: ${brokenLinks.join('; ')}`);
  assert.deepEqual(missingShell, [], `Missing header/footer/h1: ${missingShell.join(', ')}`);
  assert.deepEqual(legacyNoindex, [], `Legacy discipline pages missing noindex: ${legacyNoindex.join(', ')}`);
});
