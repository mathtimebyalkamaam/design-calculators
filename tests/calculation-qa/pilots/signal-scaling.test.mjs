import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator, parseNumber, assertClose } from '../harness.mjs';

describe('Pilot 2 (Instrumentation): 4-20 mA Signal Scaling Calculator (signal-scaling.html)', () => {
  let calc;

  beforeEach(() => {
    calc = loadCalculator('signal-scaling.html');
  });

  afterEach(() => {
    calc.close();
  });

  function getRowValue(rowIndexZeroBased) {
    const rows = calc.document.querySelectorAll('#results-tbody tr');
    assert.ok(rows.length > rowIndexZeroBased, `Expected at least ${rowIndexZeroBased + 1} result rows`);
    return rows[rowIndexZeroBased].querySelectorAll('td')[1].textContent.trim();
  }

  it('Case 1 (Formula - Mid-Scale): LRV = 0, URV = 100 bar, I = 12 mA -> PV = 50 bar (50%)', () => {
    // Independent hand calculation: (12 - 4) / 16 = 0.5; PV = 0 + 0.5 * 100 = 50 bar
    calc.setInput('lrv', '0');
    calc.setInput('urv', '100');
    calc.setInput('current-input-ma', '12');
    calc.setInput('process-variable', 'bar');
    calc.click('#calculate-scaling-btn');

    assert.equal(calc.isVisible('results-section'), true);
    assertClose(parseNumber(getRowValue(3)), 50.0, { absTol: 1e-3, label: 'Scaled PV' });
    assertClose(parseNumber(getRowValue(4)), 50.0, { absTol: 1e-2, label: 'Signal %' });
  });

  it('Case 2 (Formula - Negative LRV): LRV = -50 °C, URV = 150 °C, I = 8 mA -> PV = 0 °C (25%)', () => {
    // Independent hand calculation: (8 - 4) / 16 = 0.25; PV = -50 + 0.25 * (150 - (-50)) = -50 + 50 = 0 °C
    calc.setInput('lrv', '-50');
    calc.setInput('urv', '150');
    calc.setInput('current-input-ma', '8');
    calc.setInput('process-variable', '°C');
    calc.click('#calculate-scaling-btn');

    assertClose(parseNumber(getRowValue(3)), 0.0, { absTol: 1e-3, label: 'Negative LRV PV' });
    assertClose(parseNumber(getRowValue(4)), 25.0, { absTol: 1e-2, label: 'Signal %' });
  });

  it('Case 3 (Boundary - Live Zero & Full Scale): 4 mA -> LRV (0%), 20 mA -> URV (100%)', () => {
    calc.setInput('lrv', '10');
    calc.setInput('urv', '250');
    calc.setInput('current-input-ma', '4');
    calc.click('#calculate-scaling-btn');
    assertClose(parseNumber(getRowValue(3)), 10.0, { absTol: 1e-3, label: '4 mA = LRV' });
    assertClose(parseNumber(getRowValue(4)), 0.0, { absTol: 1e-2, label: '0%' });

    calc.setInput('current-input-ma', '20');
    calc.click('#calculate-scaling-btn');
    assertClose(parseNumber(getRowValue(3)), 250.0, { absTol: 1e-3, label: '20 mA = URV' });
    assertClose(parseNumber(getRowValue(4)), 100.0, { absTol: 1e-2, label: '100%' });
  });

  it('Case 4 (Precision - Non-integer fraction): LRV = 0, URV = 300 GPM, I = 10 mA -> PV = 112.5 GPM (37.5%)', () => {
    // Independent hand calculation: (10 - 4) / 16 = 0.375; PV = 0.375 * 300 = 112.5 GPM
    calc.setInput('lrv', '0');
    calc.setInput('urv', '300');
    calc.setInput('current-input-ma', '10');
    calc.setInput('process-variable', 'GPM');
    calc.click('#calculate-scaling-btn');

    assertClose(parseNumber(getRowValue(3)), 112.5, { absTol: 1e-3, label: 'Precision PV' });
    assertClose(parseNumber(getRowValue(4)), 37.5, { absTol: 1e-2, label: 'Precision %' });
  });

  it('Case 5 (Invalid Range): URV <= LRV hides results and prevents invalid scaling', () => {
    calc.setInput('lrv', '100');
    calc.setInput('urv', '50');
    calc.setInput('current-input-ma', '12');
    calc.click('#calculate-scaling-btn');

    assert.equal(calc.isVisible('results-section'), false, 'Expected results-section to be hidden on URV <= LRV');
  });
});
