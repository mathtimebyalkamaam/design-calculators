import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadCalculator, assertClose } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Mechanical Phase 4 (#86-#100): Dual Units, Chaining, PDF Footer & Textbook Verification', () => {
  it('1. All 16 Mechanical #86-#93 files include #unit-system toggle and PRELIMINARY PDF footer', () => {
    const files = [
      'beam-deflection.html', 'fatigue.html',
      'bearinglife.html', 'gear-design.html',
      'compressor-power.html', 'pump-head.html',
      'controlvalveactuator.html', 'hydroliccylinder.html',
      'pipescheduletool.html', 'frictionfactortool.html',
      'psychrometric.html', 'spring.html',
      'machining.html', 'oring.html',
      'vibrationanalysis.html', 'weldingstress.html'
    ];
    for (const f of files) {
      const src = fs.readFileSync(f, 'utf8');
      assert.ok(src.includes('id="unit-system"'), `${f} missing #unit-system toggle`);
      assert.ok(/PRELIMINARY\s*[—-]\s*VERIFY AGAINST PROJECT STANDARDS/i.test(src), `${f} missing PRELIMINARY PDF footer`);
    }
  });

  it('2. Independent Textbook Verification: Simply Supported Beam center deflection delta = P*L^3/(48*E*I)', async () => {
    const calc = boot('beam-deflection.html');
    calc.selectOption('include-self-weight', 'no');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 400));
    const txt = calc.getText('#result-container');
    // Default: L=5 m, P=1000 N at a=2.5 m, E=200 GPa, rect b=100 mm h=200 mm -> I = 0.1*0.2^3/12 = 6.6667e-5 m4
    // delta = 1000 * 125 / (48 * 200e9 * 6.6667e-5) = 0.19531 mm
    const m = txt.match(/Max Deflection\s*([0-9.]+)/);
    assert.ok(m, 'Expected Max Deflection in result table');
    assertClose(Number(m[1]), 0.1953, { relTol: 5e-3, label: 'Euler-Bernoulli P*L^3/(48*E*I)' });
    calc.close();
  });

  it('3. Dual-unit parity: toggling fatigue.html from Metric to Imperial preserves Endurance Limit S_e', async () => {
    const calc = boot('fatigue.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 350));
    const metricTxt = calc.getText('#result-container');
    const seMetric = Number(metricTxt.match(/Modified Endurance Limit \(S_e\)\s*([0-9.]+)\s*MPa/)[1]);

    calc.selectOption('unit-system', 'imperial');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 350));
    const impTxt = calc.getText('#result-container');
    const seImp = Number(impTxt.match(/Modified Endurance Limit \(S_e\)\s*([0-9.]+)\s*MPa/)[1]);
    assertClose(seImp, seMetric, { relTol: 1e-2, label: 'Fatigue S_e unit-toggle parity' });
    calc.close();
  });

  it('4. Cross-calculator workflow chaining: Pressure Vessels & Thermal handoff links exist', async () => {
    const checks = [
      ['pipescheduletool.html', ['/asme-vessel.html', '/nozzle-reinforcement.html', '/pipe-stress-flexibility.html']],
      ['boiler-efficiency.html', ['/steam-table.html', '/heat-loss-pipes.html']],
      ['heat-exchanger.html', ['/overall-heat-transfer.html', '/steam-table.html', '/heat-loss-pipes.html']]
    ];
    for (const [page, targets] of checks) {
      const src = fs.readFileSync(page, 'utf8');
      for (const t of targets) {
        assert.ok(src.includes(`href="${t}"`), `${page} missing workflow link ${t}`);
      }
    }
  });
});
