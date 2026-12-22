import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { origin } from '../src/config/origin.mjs';

const read = path => readFileSync('dist/' + path, 'utf8');
assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap-index.xml'));
assert.ok(read('sitemap-index.xml').includes(origin + '/sitemap-0.xml'));
const urls = [...read('sitemap-0.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const titles = new Set();
for (const path of ['/', '/work/', '/privacy/']) assert.ok(urls.includes(origin + path));
for (const url of urls) {
  const page = new URL(url);
  assert.equal(page.origin, origin);
  const html = read(page.pathname.slice(1) + 'index.html');
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), url);
  assert.equal(html.match(/<h1\b/g)?.length, 1, url);
  assert.doesNotMatch(html, /noindex|<script type="module">|\son(click|load|error)=/);
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), url);
  titles.add(title);
}
assert.match(read('404.html'), /noindex/);
assert.match(read('_headers'), /script-src 'self';/);
console.log('Checked', urls.length, 'indexable pages and 404.');
