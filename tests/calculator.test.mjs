import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

// Verify calculator config invariants and pure math directly via regex/eval-safe check
// plus build output checks so tests run natively on Node without extra tsx deps.
const calcSource = readFileSync('src/config/calculator.ts', 'utf8');
const pricingSource = readFileSync('src/config/pricing.ts', 'utf8');
const testimonialsSource = readFileSync('src/data/testimonials.ts', 'utf8');

test('Pricing catalog defines Starter ₹5,000 and Dynamic ₹20,000–₹40,000+ as single source of truth', () => {
  assert.match(pricingSource, /id:\s*'starter'[\s\S]*?minimumINR:\s*5000/);
  assert.match(pricingSource, /id:\s*'dynamic'[\s\S]*?minimumINR:\s*20000/);
  assert.match(pricingSource, /id:\s*'dynamic'[\s\S]*?upperGuideINR:\s*40000/);
});

test('Proposed unapproved prices remain approved: false in production config', () => {
  assert.match(calcSource, /pricePerPage:\s*750,\s*\n\s*approved:\s*false/);
  assert.match(calcSource, /id:\s*'logo-design'[\s\S]*?approved:\s*false/);
  assert.match(calcSource, /id:\s*'banner-design'[\s\S]*?approved:\s*false/);
  assert.match(calcSource, /id:\s*'business-automation'[\s\S]*?approved:\s*false/);
});

test('Production testimonials array starts empty (no fabricated reviews)', () => {
  assert.match(testimonialsSource, /export const testimonials:\s*TestimonialEntry\[\]\s*=\s*\[\];/);
});

test('Built homepage includes unified pricing estimator and hides testimonials when empty', () => {
  const home = readFileSync('dist/index.html', 'utf8');
  assert.match(home, /id="pricing"/);
  assert.match(home, /Build your estimate\./);
  assert.doesNotMatch(home, /id="testimonials"/);
});

test('Built case study pages exist for genuine client projects only', () => {
  const tbt = readFileSync('dist/work/the-brand-threads/index.html', 'utf8');
  const eat = readFileSync('dist/work/eden-and-thread/index.html', 'utf8');
  assert.match(tbt, /The Brand Threads/);
  assert.match(tbt, /BreadcrumbList/);
  assert.match(eat, /Eden &amp; Thread/);
  assert.match(eat, /BreadcrumbList/);
});

test('Built service pages include interactive demos and Service schema', () => {
  const ai = readFileSync('dist/services/ai-agent-development/index.html', 'utf8');
  const auto = readFileSync('dist/services/business-automation/index.html', 'utf8');
  const redesign = readFileSync('dist/services/website-redesign/index.html', 'utf8');
  assert.match(ai, /Sample Simulation/);
  assert.match(ai, /"@type":"Service"/);
  assert.match(auto, /Sample Workflow Simulation/);
  assert.match(redesign, /Illustrative Concept Comparison/);
});

test('Privacy policy has sequential headings 1-7 and mentions analytics consent', () => {
  const privacy = readFileSync('dist/privacy/index.html', 'utf8');
  for (let i = 1; i <= 7; i++) {
    assert.ok(privacy.includes(`>${i}. `), `Missing heading ${i}.`);
  }
  assert.match(privacy, /Allow Analytics/);
});

test('No hardcoded private credentials appear in built HTML', () => {
  const home = readFileSync('dist/index.html', 'utf8');
  assert.doesNotMatch(home, /sk-[a-zA-Z0-9]{20,}/);
  assert.doesNotMatch(home, /ghp_[a-zA-Z0-9]{20,}/);
});
