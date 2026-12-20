import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator, parseNumber, assertClose } from '../harness.mjs';

describe('Pilot 3 (Mechanical): Reynolds Number Calculator (reynolds-number.html)', () => {
  let calc;

  beforeEach(() => {
    calc = loadCalculator('reynolds-number.html');
  });

  afterEach(() => {
    calc.close();
  });

  function getTableMap() {
    const map = {};
    const rows = calc.document.querySelectorAll('#result-table-body tr');
    for (const r of rows) {
      const cells = r.querySelectorAll('td');
      if (cells.length >= 2) {
        map[cells[0].textContent.trim()] = cells[1].textContent.trim();
      }
    }
    return map;
  }

  it('Case 1 (Formula - Turbulent Circular Pipe, SI): rho=1000 kg/m3, mu=0.001 Pa.s, D=100 mm, V=2 m/s -> Re=200,000 (Turbulent)', () => {
    // Independent hand calculation: Re = (1000 * 2 * 0.1) / 0.001 = 200,000
    calc.selectOption('unit-system', 'metric');
    calc.selectOption('fluid-type', 'custom');
    calc.setInput('fluid-temperature', '20');
    calc.setInput('custom-density', '1000');
    calc.setInput('custom-viscosity', '0.001');
    calc.selectOption('conduit-shape', 'circular');
    calc.setInput('pipe-diameter', '100');
    calc.selectOption('flow-input-type', 'velocity');
    calc.setInput('flow-value', '2');
    calc.click('#calculate-reynolds-btn');

    const table = getTableMap();
    assertClose(parseNumber(table['Hydraulic Diameter (Dh)']), 100.0, { absTol: 0.1, label: 'Dh (mm)' });
    assertClose(parseNumber(table['Reynolds Number (Re)']), 200000, { relTol: 1e-4, label: 'Re' });
    assert.equal(table['Flow Regime Verdict'], 'Turbulent');
  });

  it('Case 2 (Formula - Laminar Flow & Hagen-Poiseuille f): rho=900, mu=0.1, D=50 mm, V=1 m/s -> Re=450, f=64/450=0.14222', () => {
    // Independent hand calculation: Re = (900 * 1 * 0.05) / 0.1 = 450 (< 2000 Laminar); f = 64 / 450 = 0.142222...
    calc.selectOption('unit-system', 'metric');
    calc.selectOption('fluid-type', 'custom');
    calc.setInput('fluid-temperature', '20');
    calc.setInput('custom-density', '900');
    calc.setInput('custom-viscosity', '0.1');
    calc.selectOption('conduit-shape', 'circular');
    calc.setInput('pipe-diameter', '50');
    calc.selectOption('flow-input-type', 'velocity');
    calc.setInput('flow-value', '1');
    calc.click('#calculate-reynolds-btn');

    const table = getTableMap();
    assertClose(parseNumber(table['Reynolds Number (Re)']), 450, { absTol: 1, label: 'Laminar Re' });
    assertClose(parseNumber(table['Darcy Friction Factor (f)']), 64 / 450, { relTol: 1e-3, label: 'Laminar f = 64/Re' });
    assert.equal(table['Flow Regime Verdict'], 'Laminar');
  });

  it('Case 3 (Boundary - Transitional Regime Re = 3000): rho=1000, mu=0.001, D=100 mm, V=0.03 m/s -> Re=3000 (Transitional)', () => {
    // Independent hand calculation: Re = (1000 * 0.03 * 0.1) / 0.001 = 3000 (2000 <= Re <= 4000)
    calc.selectOption('unit-system', 'metric');
    calc.selectOption('fluid-type', 'custom');
    calc.setInput('fluid-temperature', '20');
    calc.setInput('custom-density', '1000');
    calc.setInput('custom-viscosity', '0.001');
    calc.selectOption('conduit-shape', 'circular');
    calc.setInput('pipe-diameter', '100');
    calc.selectOption('flow-input-type', 'velocity');
    calc.setInput('flow-value', '0.03');
    calc.click('#calculate-reynolds-btn');

    const table = getTableMap();
    assertClose(parseNumber(table['Reynolds Number (Re)']), 3000, { absTol: 1, label: 'Transitional Re' });
    assert.equal(table['Flow Regime Verdict'], 'Transitional');
  });

  it('Case 4 (Unit Conversion - Imperial Volumetric Flow): D=4 in, Q=100 GPM, custom rho=62.4 lb/ft3, mu=2.09e-5 lb.s/ft2 -> Re', () => {
    // Independent SI conversion:
    // D = 4 * 0.0254 = 0.1016 m; A = pi * 0.1016^2 / 4 = 0.00810732 m^2
    // Q = 100 * 6.30901964e-5 = 0.00630902 m^3/s -> V = Q / A = 0.77819 m/s (= 2.553 ft/s)
    // rho = 62.4 * 16.018463 = 999.55 kg/m^3; mu = 2.09e-5 * 47.880259 = 0.0010007 Pa.s
    // Re = (999.55 * 0.77819 * 0.1016) / 0.0010007 = ~78,972
    calc.selectOption('unit-system', 'imperial');
    calc.selectOption('fluid-type', 'custom');
    calc.setInput('fluid-temperature', '68');
    calc.setInput('custom-density', '62.4');
    calc.setInput('custom-viscosity', '0.0000209');
    calc.selectOption('conduit-shape', 'circular');
    calc.setInput('pipe-diameter', '4');
    calc.selectOption('flow-input-type', 'volumetric');
    calc.setInput('flow-value', '100');
    calc.click('#calculate-reynolds-btn');

    const table = getTableMap();
    assertClose(parseNumber(table['Stream Speed (V)']), 2.553, { relTol: 5e-3, label: 'Imperial Velocity (ft/s)' });
    assertClose(parseNumber(table['Reynolds Number (Re)']), 78972, { relTol: 1e-2, label: 'Imperial Re' });
    assert.equal(table['Flow Regime Verdict'], 'Turbulent');
  });

  it('Case 5 (Invalid Input - Zero Flow): flow-value = 0 aborts calculation without populating results table', () => {
    calc.selectOption('unit-system', 'metric');
    calc.setInput('flow-value', '0');
    calc.click('#calculate-reynolds-btn');

    const rows = calc.document.querySelectorAll('#result-table-body tr');
    assert.equal(rows.length, 0, 'Expected no result rows when flow-value = 0');
  });
});
