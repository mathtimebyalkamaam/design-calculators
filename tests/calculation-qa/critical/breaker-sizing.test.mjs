import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';
import { loadCalculator, parseNumber, assertClose } from '../harness.mjs';

describe('Phase 2C Batch 3: Breaker Sizing Calculator (breaker-sizing.html)', () => {
  let calc;

  beforeEach(() => {
    calc = loadCalculator('breaker-sizing.html');
  });

  afterEach(() => {
    calc.close();
  });

  async function clickAndReadTable(btnSelector, tbodySelector) {
    calc.click(btnSelector);
    for (let i = 0; i < 20; i++) {
      await delay(50);
      const rows = calc.document.querySelectorAll(`${tbodySelector} tr`);
      if (rows.length > 0) {
        const map = {};
        for (const r of rows) {
          const cells = r.querySelectorAll('td');
          if (cells.length >= 2) {
            map[cells[0].textContent.trim()] = cells[1].textContent.trim();
          }
        }
        return map;
      }
    }
    return null;
  }

  it('Motor Breaker + BRK-P1-001 Cable Derating: applies totalDeratingFactor (0.90) to required cable ampacity', async () => {
    // FLA = 74.1735 A; Base 1.25*FLA = 92.717 A; Derated (conduit 0.90 * 1.0 * 1.0 = 0.90) = 92.717 / 0.90 = 103.02 A
    const table = await clickAndReadTable('#calculate-motor-breaker-btn', '#motor-result-table-body');
    assert.ok(table);
    assertClose(parseNumber(table['Calculated Motor F L A']), 74.17, { relTol: 1e-2, label: 'Motor FLA' });
    assertClose(parseNumber(table['Required Cable Ampacity Base']), 92.72, { relTol: 1e-2, label: 'Base Ampacity' });
    assertClose(parseNumber(table['Required Cable Ampacity Derated']), 103.02, { relTol: 1e-2, label: 'Derated Ampacity' });
    assertClose(parseNumber(table['Recommended Breaker Frame Size']), 125, { absTol: 0.1, label: 'MCCB Frame' });
  });

  it('PCC/MCC Breaker: 3-phase default and 1-phase Step 4 LaTeX omits 1.732', async () => {
    const table3 = await clickAndReadTable('#calculate-pcc-mcc-breaker-btn', '#pcc-mcc-result-table-body');
    assert.ok(table3);
    assertClose(parseNumber(table3['System Design Current']), 505.18, { relTol: 1e-2, label: '3-ph Design Current' });

    calc.selectOption('pcc-mcc-voltage-type', 'single-phase');
    const table1 = await clickAndReadTable('#calculate-pcc-mcc-breaker-btn', '#pcc-mcc-result-table-body');
    assert.ok(table1);
    assertClose(parseNumber(table1['System Design Current']), 875.0, { relTol: 1e-2, label: '1-ph Design Current' });
    assert.ok(!calc.getHtml('pcc-mcc-calculation-details').includes('1.732 \\times 400'), '1-phase Step 4 must not show 1.732');
  });

  it('BRK-P0-002 Fix: Transformer separates through-fault from Required Primary Breaker Icu (NOT CALCULATED)', async () => {
    const table = await clickAndReadTable('#calculate-transformer-breaker-btn', '#transformer-result-table-body');
    assert.ok(table);
    assertClose(parseNumber(table['Secondary Fault Current']), 28.87, { relTol: 1e-2, label: 'Secondary Fault (kA)' });
    assertClose(parseNumber(table['Reflected Primary Through Fault']), 1.05, { relTol: 1e-2, label: 'Reflected Through-Fault (kA)' });
    assert.equal(table['Required Primary Breaker Icu'], 'NOT CALCULATED — UPSTREAM MV FAULT LEVEL DATA REQUIRED.');
  });

  it('Overflow > 6000 A: displays NO STANDARD RATING AVAILABLE instead of silently clamping to 6000 A', async () => {
    calc.setInput('transformer-kVA', '10000'); // Secondary FLA = 14,434 A
    const table = await clickAndReadTable('#calculate-transformer-breaker-btn', '#transformer-result-table-body');
    assert.ok(table);
    assert.equal(table['Recommended Secondary Breaker Size'], 'NO STANDARD RATING AVAILABLE');
  });

  it('BRK-P0-001 Regression: zero/negative voltage, impedance, PF, and efficiency are rejected without Infinity/NaN', async () => {
    calc.setInput('system-voltage', '0');
    assert.equal(await clickAndReadTable('#calculate-motor-breaker-btn', '#motor-result-table-body'), null);

    calc.setInput('system-voltage', '400');
    calc.setInput('power-factor', '1.2');
    assert.equal(await clickAndReadTable('#calculate-motor-breaker-btn', '#motor-result-table-body'), null);

    calc.setInput('power-factor', '0.8');
    calc.setInput('efficiency', '0');
    assert.equal(await clickAndReadTable('#calculate-motor-breaker-btn', '#motor-result-table-body'), null);

    calc.setInput('transformer-impedance', '0');
    assert.equal(await clickAndReadTable('#calculate-transformer-breaker-btn', '#transformer-result-table-body'), null);
  });
});
