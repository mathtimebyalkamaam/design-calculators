import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator, parseNumber, assertClose } from '../harness.mjs';

describe("Pilot 1 (Electrical): Ohm's Law & Power Calculator (ohms-law.html)", () => {
  let calc;

  beforeEach(() => {
    calc = loadCalculator('ohms-law.html');
  });

  afterEach(() => {
    calc.close();
  });

  it('Case 1 (Formula - Solve Voltage): I = 2.5 A, R = 12 Ω -> V = 30.00 V, P = 75.00 W', () => {
    // Independent hand calculation: V = 2.5 * 12 = 30 V; P = 2.5^2 * 12 = 75 W
    calc.selectOption('basic-target', 'V');
    calc.window.updateBasicInputs();
    calc.setInput('basic-i', '2.5');
    calc.setInput('basic-r', '12');
    calc.click('button[onclick="calcBasic()"]');

    assert.equal(calc.isVisible('main-result'), true);
    assertClose(parseNumber(calc.getText('res-main')), 30.0, { relTol: 1e-4, label: 'Voltage V' });
    assertClose(parseNumber(calc.getText('res-p')), 75.0, { relTol: 1e-4, label: 'Power P' });
    assert.ok(calc.getText('res-std').includes('12'), 'Expected nearest E24 resistor 12 Ω');
  });

  it('Case 2 (Formula - Solve Current & Resistance): V = 230 V, R = 46 Ω -> I = 5.00 A, P = 1150.00 W', () => {
    // Independent hand calculation: I = 230 / 46 = 5 A; P = 230^2 / 46 = 1150 W
    calc.selectOption('basic-target', 'I');
    calc.window.updateBasicInputs();
    calc.setInput('basic-v', '230');
    calc.setInput('basic-r', '46');
    calc.click('button[onclick="calcBasic()"]');

    assertClose(parseNumber(calc.getText('res-main')), 5.0, { relTol: 1e-4, label: 'Current I' });
    assertClose(parseNumber(calc.getText('res-p')), 1150.0, { relTol: 1e-4, label: 'Power P' });
  });

  it('Case 3 (Voltage Divider): Vin = 24 V, R1 = 3000 Ω, R2 = 1000 Ω -> Vout = 6.00 V, P_total = 0.144 W', () => {
    // Independent hand calculation: Vout = 24 * (1000 / 4000) = 6 V; I = 24/4000 = 0.006 A; P = 24 * 0.006 = 0.144 W
    calc.setInput('div-vin', '24');
    calc.setInput('div-r1', '3000');
    calc.setInput('div-r2', '1000');
    calc.click('button[onclick="calcDivider()"]');

    assertClose(parseNumber(calc.getText('res-main')), 6.0, { relTol: 1e-4, label: 'Divider Vout' });
    assertClose(parseNumber(calc.getText('res-p')), 0.14, { absTol: 0.01, label: 'Divider P_total (rounded 2 dec)' });
  });

  it('Case 4 (Unit Conversion mA->A - LED Resistor): Vs = 12 V, Vf = 2 V, If = 20 mA -> R = 500.00 Ω, P = 0.20 W', () => {
    // Independent hand calculation: If = 0.02 A; R = (12 - 2) / 0.02 = 500 Ω; P = 0.02^2 * 500 = 0.20 W
    calc.setInput('led-vs', '12');
    calc.setInput('led-vf', '2');
    calc.setInput('led-if', '20');
    calc.click('button[onclick="calcLed()"]');

    assertClose(parseNumber(calc.getText('res-main')), 500.0, { relTol: 1e-4, label: 'LED R' });
    assertClose(parseNumber(calc.getText('res-p')), 0.2, { relTol: 1e-4, label: 'LED P' });
  });

  it('Case 5 (Boundary - Zero Voltage): V = 0 V, R = 100 Ω -> I = 0.00 A, P = 0.00 W', () => {
    calc.selectOption('basic-target', 'I');
    calc.window.updateBasicInputs();
    calc.setInput('basic-v', '0');
    calc.setInput('basic-r', '100');
    calc.click('button[onclick="calcBasic()"]');

    assertClose(parseNumber(calc.getText('res-main')), 0.0, { absTol: 1e-6, label: 'Zero V Current' });
    assertClose(parseNumber(calc.getText('res-p')), 0.0, { absTol: 1e-6, label: 'Zero V Power' });
  });

  it('Case 6 (Invalid / Division-by-Zero): V = 12 V, R = 0 Ω -> aborts safely without rendering Infinity', () => {
    calc.selectOption('basic-target', 'I');
    calc.window.updateBasicInputs();
    calc.setInput('basic-v', '12');
    calc.setInput('basic-r', '0');
    calc.click('button[onclick="calcBasic()"]');

    assert.equal(calc.isVisible('main-result'), false, 'Expected main-result to remain hidden on R=0 division by zero');
  });
});
