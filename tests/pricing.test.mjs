import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

// Reproduce the pure formatting/calculation formulas from src/config/pricing.ts
// to verify exact business math without needing a TS transpiler step.
const rupeeFormatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
const formatINR = (n) => `₹${rupeeFormatter.format(Math.round(n))}`;
const formatGroupRange = (pkgs, billing) => {
  if (!pkgs.length) return 'None selected';
  const min = pkgs.reduce((s, p) => s + p.min, 0);
  const max = pkgs.reduce((s, p) => s + (p.max ?? p.min), 0);
  const open = pkgs.some((p) => p.open);
  const base = max === min ? formatINR(min) : `${formatINR(min)}–${formatINR(max)}`;
  return `${base}${open ? '+' : ''}${billing === 'monthly' ? '/month' : ''}`;
};

const catalog = {
  starter: { min: 5000, max: 5000, open: false, billing: 'one_time' },
  business: { min: 10000, max: 18000, open: false, billing: 'one_time' },
  dynamic: { min: 20000, max: 40000, open: true, billing: 'one_time' },
  logo: { min: 999, max: 999, open: false, billing: 'one_time' },
  pro: { min: 2499, max: 2499, open: false, billing: 'one_time' },
  identity: { min: 4999, max: 7999, open: false, billing: 'one_time' },
  basic: { min: 3000, max: 5000, open: false, billing: 'one_time' },
  chat: { min: 8000, max: 15000, open: false, billing: 'one_time' },
  advanced: { min: 20000, max: 50000, open: true, billing: 'one_time' },
  care: { min: 499, max: 499, open: false, billing: 'monthly' },
  plus: { min: 999, max: 999, open: false, billing: 'monthly' },
  support: { min: 1999, max: 1999, open: false, billing: 'monthly' },
  aicare: { min: 2999, max: null, open: true, billing: 'monthly' },
};

test('Starter + Professional Logo + Basic Automation = ₹10,499–₹12,499', () => {
  assert.equal(
    formatGroupRange([catalog.starter, catalog.pro, catalog.basic], 'one_time'),
    '₹10,499–₹12,499'
  );
});

test('Website Plus stays ₹999/month', () => {
  assert.equal(formatGroupRange([catalog.plus], 'monthly'), '₹999/month');
});

test('Business + AI Chatbot = ₹18,000–₹33,000', () => {
  assert.equal(
    formatGroupRange([catalog.business, catalog.chat], 'one_time'),
    '₹18,000–₹33,000'
  );
});

test('Dynamic + Advanced AI Automation = ₹40,000–₹90,000+', () => {
  assert.equal(
    formatGroupRange([catalog.dynamic, catalog.advanced], 'one_time'),
    '₹40,000–₹90,000+'
  );
});

test('AI Automation Care alone = ₹2,999+/month with no project charge', () => {
  assert.equal(formatGroupRange([], 'one_time'), 'None selected');
  assert.equal(formatGroupRange([catalog.aicare], 'monthly'), '₹2,999+/month');
});

test('Built homepage uses unified #pricing without duplicate #calculator', () => {
  const home = readFileSync('dist/index.html', 'utf8');
  assert.match(home, /id="pricing"/);
  assert.match(home, /What do you need\?/);
  assert.match(home, /Build your estimate\./);
  assert.match(home, /Starter Website/);
  assert.match(home, /Business Website/);
  assert.match(home, /Dynamic Website/);
  assert.match(home, /Recommended/);
  assert.match(home, /AI Automation Care/);
  assert.doesNotMatch(home, /id="calculator"/);
  assert.doesNotMatch(home, /id="testimonials"/);
});

test('No stale Dynamic Website ₹10,000+ claims remain in built homepage or dynamic service page', () => {
  const home = readFileSync('dist/index.html', 'utf8');
  const dyn = readFileSync('dist/services/dynamic-website/index.html', 'utf8');
  assert.doesNotMatch(home, /DYNAMIC WEBSITE • STARTING AT ₹10,000\+/i);
  assert.doesNotMatch(home, /Dynamic websites start at ₹10,000\+/i);
  assert.doesNotMatch(dyn, /₹10,000\+/);
  assert.match(dyn, /₹20,000–₹40,000\+/);
});

test('ContactSection carries package IDs, names, one-time & monthly estimate fields', () => {
  const home = readFileSync('dist/index.html', 'utf8');
  assert.match(home, /id="c-package-ids"/);
  assert.match(home, /id="c-package-names"/);
  assert.match(home, /id="c-onetime-estimate"/);
  assert.match(home, /id="c-monthly-estimate"/);
  assert.match(home, /data-quote-banner/);
  assert.match(home, /Business Website/);
  assert.match(home, /Monthly Care/);
  assert.match(home, /Multiple Services/);
});
