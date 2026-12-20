import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(path.resolve('package.json'));
const { JSDOM, VirtualConsole } = require('jsdom');

describe('Catalogue-Wide Rapid Upgrade Regression Suite', () => {
  it('TR-01 & Phase 6 UI: batterychargersizing.html blocks recharge-hrs = 0 via inline ValidationMessage without Infinity/NaN', () => {
    const html = fs.readFileSync('batterychargersizing.html', 'utf8');
    const vc = new VirtualConsole();
    const dom = new JSDOM(html, {
      runScripts: 'dangerously',
      url: 'https://designcalculators.co.in/batterychargersizing.html',
      virtualConsole: vc,
      beforeParse(win) {
        win.HTMLElement.prototype.scrollIntoView = () => {};
        win.alert = () => {};
        win.Chart = function() { return { data: { labels: [], datasets: [{ data: [] }] }, destroy() {}, update() {} }; };
      }
    });
    const doc = dom.window.document;
    doc.getElementById('recharge-hrs').value = '0';
    const btn = doc.querySelector('#calculate-btn, #calc-btn, button[onclick*="calc" i]');
    btn.click();
    const msgEl = doc.getElementById('dc-validation-msg');
    assert.ok(msgEl && msgEl.textContent.includes('> 0'), 'Expected inline #dc-validation-msg error');
    assert.equal(msgEl.getAttribute('role'), 'alert');
    const bodyTxt = doc.body.textContent || '';
    assert.ok(!/\bInfinity\b|\bNaN\b/.test(bodyTxt), 'Must not render Infinity or NaN');
    dom.window.close();
  });

  it('TR-03: wirelesshart.html and 5 Mermaid pages use pinned CDN versions', () => {
    const wh = fs.readFileSync('wirelesshart.html', 'utf8');
    assert.ok(wh.includes('vis-network@9.1.9/'), 'Expected pinned vis-network@9.1.9');

    for (const f of ['bearinglife.html', 'belt-pulley.html', 'boiler-efficiency.html', 'bolt-torque.html', 'chiller-capacity.html']) {
      const h = fs.readFileSync(f, 'utf8');
      assert.ok(h.includes('mermaid@10.9.1/'), `Expected pinned mermaid@10.9.1 in ${f}`);
      assert.ok(h.includes("typeof mermaid !== 'undefined'"), `Expected mermaid guard in ${f}`);
    }
  });

  it('MathJax Guard: 6 pages guard MathJax.typesetPromise/typeset when MathJax is absent', () => {
    for (const f of ['controlvalveleakage.html', 'plcscantime.html', 'controlvalveactuator.html', 'frictionfactortool.html', 'heat-loss-pipes.html', 'openchannelflow.html']) {
      const h = fs.readFileSync(f, 'utf8');
      assert.ok(!/window\.MathJax\.typeset(Promise)?\s*\(/.test(h), `Found unguarded MathJax call in ${f}`);
    }
  });
});
