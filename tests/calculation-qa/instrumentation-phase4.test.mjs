import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadCalculator, assertClose } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Instrumentation Phase 4: Dual Units, Chaining, PDF Footer & Textbook Verification', () => {
  it('1. Upgraded Instrumentation tools include #unit-system toggle and PRELIMINARY PDF footer', () => {
    const dualUnitFiles = [
      'valvecavitationcalculator.html',
      'controlvalvenoise.html',
      'thermowell-wake.html',
      'wetlegdensitycompensation.html'
    ];
    for (const f of dualUnitFiles) {
      const src = fs.readFileSync(f, 'utf8');
      assert.ok(src.includes('id="unit-system"'), `${f} missing #unit-system toggle`);
      assert.ok(/PRELIMINARY\s*[—-]\s*VERIFY AGAINST PROJECT STANDARDS/i.test(src), `${f} missing PRELIMINARY PDF footer`);
    }
    for (const f of ['dp-level.html', 'intrinsic-safety.html']) {
      const src = fs.readFileSync(f, 'utf8');
      assert.ok(/PRELIMINARY\s*[—-]\s*VERIFY AGAINST PROJECT STANDARDS/i.test(src), `${f} missing PRELIMINARY PDF footer`);
    }
  });

  it('2. Dual-unit parity: toggling valvecavitationcalculator.html from Metric to Imperial preserves Sigma Index', async () => {
    const calc = boot('valvecavitationcalculator.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const metricTxt = calc.getText('#result-container');
    const sigMetric = Number(metricTxt.match(/Sigma Index\s*([0-9.]+)/)[1]);

    calc.selectOption('unit-system', 'imperial');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const impTxt = calc.getText('#result-container');
    const sigImp = Number(impTxt.match(/Sigma Index\s*([0-9.]+)/)[1]);
    assertClose(sigImp, sigMetric, { relTol: 1e-2, label: 'Cavitation Sigma unit-toggle parity' });
    calc.close();
  });

  it('3. Independent Textbook Verification: Callendar-Van Dusen Pt100 at 100 C = 138.505 Ohm', async () => {
    const calc = boot('rtdselfheating.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 350));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('138.505'), 'Expected IEC 60751 Pt100 resistance 138.505 Ohm at 100 C');
    calc.close();
  });

  it('4. Instrumentation Phase 3 workflow chaining links exist on hub pages', () => {
    const checks = [
      ['valve-cv.html', ['/valvecavitationcalculator.html', '/controlvalvenoise.html', '/controlvalveauthority.html', '/controlvalveactuator.html']],
      ['orifice-plate.html', ['/dp-flow-conversion.html', '/flowprofiledistortioncalculator.html', '/turndown.html']],
      ['dp-level.html', ['/wetlegdensitycompensation.html', '/sealfluidzeroshift.html', '/capillarylengthtemperatureerror.html']],
      ['loop-impedance.html', ['/power-supply-load.html', '/intrinsic-safety.html', '/hartdevices.html']]
    ];
    for (const [page, targets] of checks) {
      const src = fs.readFileSync(page, 'utf8');
      for (const t of targets) {
        assert.ok(src.includes(`href="${t}"`), `${page} missing workflow link ${t}`);
      }
    }
  });
});
