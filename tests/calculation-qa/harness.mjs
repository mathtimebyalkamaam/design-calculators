import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const REPO_ROOT = path.resolve(import.meta.dirname, '..', '..');

/**
 * Loads a calculator HTML file into an isolated JSDOM instance with external
 * network scripts stripped and browser/charting globals safely stubbed.
 */
export function loadCalculator(htmlFile) {
  const filePath = path.join(REPO_ROOT, htmlFile);
  let html = fs.readFileSync(filePath, 'utf8');

  // Strip external <script src="..."> tags so offline tests never hit CDNs
  html = html.replace(/<script\b[^>]*\bsrc\s*=[^>]*>[\s\S]*?<\/script>/gi, '');

  const dom = new JSDOM(html, {
    url: `https://designcalculators.co.in/${htmlFile}`,
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(window) {
      window.MathJax = { typesetPromise: () => Promise.resolve() };
      window.Chart = class MockChart {
        constructor() {
          this.data = { labels: [], datasets: [{ data: [] }, { data: [] }, { data: [] }] };
        }
        destroy() {}
        update() {}
      };
      window.jspdf = { jsPDF: class MockJsPDF {} };
      window.HTMLElement.prototype.scrollIntoView = () => {};
      if (window.HTMLCanvasElement) {
        window.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {
          get(_target, prop) {
            if (prop === 'measureText') return () => ({ width: 10 });
            if (prop === 'createLinearGradient' || prop === 'createRadialGradient') {
              return () => ({ addColorStop: () => {} });
            }
            return () => {};
          }
        });
      }
      window.alert = () => {};
      window.confirm = () => true;
      window.gtag = () => {};
      window.adsbygoogle = [];
      window.mermaid = { initialize: () => {} };
    }
  });

  const { window } = dom;
  const { document } = window;

  // Ensure MathJax.typesetPromise remains stubbed even if an inline config <script> overwrote window.MathJax
  window.MathJax = window.MathJax || {};
  if (typeof window.MathJax.typesetPromise !== 'function') {
    window.MathJax.typesetPromise = () => Promise.resolve();
  }

  function getEl(selectorOrId) {
    if (selectorOrId.startsWith('#') || selectorOrId.startsWith('.') || selectorOrId.includes(' ')) {
      return document.querySelector(selectorOrId);
    }
    return document.getElementById(selectorOrId) || document.querySelector(selectorOrId);
  }

  function setInput(id, value) {
    const el = getEl(id);
    assert.ok(el, `Expected input element "${id}" to exist`);
    el.value = String(value);
    el.dispatchEvent(new window.Event('input', { bubbles: true }));
    el.dispatchEvent(new window.Event('change', { bubbles: true }));
  }

  function selectOption(id, value) {
    const el = getEl(id);
    assert.ok(el, `Expected select element "${id}" to exist`);
    el.value = String(value);
    el.dispatchEvent(new window.Event('change', { bubbles: true }));
  }

  function click(selectorOrId) {
    const el = getEl(selectorOrId);
    assert.ok(el, `Expected clickable element "${selectorOrId}" to exist`);
    el.click();
  }

  function getText(selectorOrId) {
    const el = getEl(selectorOrId);
    assert.ok(el, `Expected element "${selectorOrId}" to exist`);
    return (el.innerText || el.textContent || '').trim();
  }

  function getHtml(selectorOrId) {
    const el = getEl(selectorOrId);
    assert.ok(el, `Expected element "${selectorOrId}" to exist`);
    return el.innerHTML;
  }

  function isVisible(selectorOrId) {
    const el = getEl(selectorOrId);
    if (!el) return false;
    if (el.classList.contains('hidden')) return false;
    if (el.style && el.style.display === 'none') return false;
    return true;
  }

  function close() {
    dom.window.close();
  }

  return {
    dom,
    window,
    document,
    getEl,
    setInput,
    selectOption,
    click,
    getText,
    getHtml,
    isVisible,
    close
  };
}

/**
 * Extracts the first floating-point number from formatted DOM text (e.g., "1,234.56 Ω").
 */
export function parseNumber(text) {
  const cleaned = String(text).replace(/,/g, '');
  const match = cleaned.match(/[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/);
  assert.ok(match, `Could not parse numeric value from "${text}"`);
  return Number(match[0]);
}

/**
 * Asserts that `actual` matches `expected` within combined relative & absolute tolerances.
 */
export function assertClose(actual, expected, { relTol = 1e-3, absTol = 1e-6, label = 'value' } = {}) {
  assert.ok(Number.isFinite(actual), `${label}: expected finite number, got ${actual}`);
  const diff = Math.abs(actual - expected);
  const limit = Math.max(absTol, Math.abs(expected) * relTol);
  assert.ok(
    diff <= limit,
    `${label}: expected ${expected} ± ${limit} (relTol=${relTol}, absTol=${absTol}), got ${actual} (diff=${diff})`
  );
}
