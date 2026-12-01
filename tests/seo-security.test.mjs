import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const read = (path) => readFileSync(path, 'utf8');
test('SEO domain, sitemap and robots are configured', () => {
  assert.match(read('astro.config.mjs'), /site: 'https:\/\/photoeditingprompt\.com'/);
  assert.match(read('astro.config.mjs'), /@astrojs\/sitemap/);
  assert.match(read('public/robots.txt'), /Sitemap: https:\/\/photoeditingprompt\.com\/sitemap-index\.xml/);
});
test('Article schema never fabricates a modification date and shares the organization logo', () => {
  const schema = read('src/lib/schema.ts');
  assert.doesNotMatch(schema, /dateModified:\s*new Date\(/);
  assert.match(schema, /logo-512\.png/);
  assert.doesNotMatch(schema, /icon-512\.png/);
});
test('JSON-LD serialization escapes script-breaking characters', () => {
  const layout = read('src/layouts/Base.astro');
  assert.match(layout, /set:html=\{safeJsonLd\(s\)\}/);
  assert.match(layout, /replace\(\/<\/g/);
  const encode = (value) => JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
  const result = encode({ name: '</script><script>alert(1)</script>&' });
  assert.doesNotMatch(result, /<\/script>/);
  assert.doesNotMatch(result, /</);
  assert.deepEqual(JSON.parse(result), { name: '</script><script>alert(1)</script>&' });
});
test('Response headers include baseline hardening', () => {
  const headers = read('public/_headers');
  assert.match(headers, /^  X-Content-Type-Options: nosniff$/m);
  assert.match(headers, /^  Referrer-Policy: strict-origin-when-cross-origin$/m);
});
test('Build produces sitemap, robots and homepage', () => {
  for (const path of ['dist/index.html', 'dist/robots.txt', 'dist/sitemap-index.xml']) {
    assert.ok(existsSync(path), 'Missing ' + path);
  }
  const html = read('dist/index.html');
  assert.match(html, /rel="canonical"/);
  assert.match(html, /application\/ld\+json/);
});
