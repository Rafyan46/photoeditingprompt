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

test('Generated nonindex pages stay out of the sitemap', () => {
  const sitemapIndex = read('dist/sitemap-index.xml');
  const childPaths = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => new URL(match[1]).pathname.replace(/^\//, ''));
  assert.ok(childPaths.length > 0, 'Sitemap index must reference child sitemaps');
  const xml = childPaths.map((path) => read('dist/' + path)).join('\n');
  assert.doesNotMatch(xml, /https:\/\/photoeditingprompt\.com\/(saved|app)\//);
  assert.match(read('dist/saved/index.html'), /<meta name="robots" content="noindex"/);
  assert.match(read('dist/app/index.html'), /<meta name="robots" content="noindex"/);
});

test('Cloudflare and Netlify header rules are valid text lines', () => {
  const headers = read('public/_headers');
  assert.match(headers, /^\/\*$/m);
  assert.match(headers, /^  X-Content-Type-Options: nosniff$/m);
  assert.match(headers, /^  Referrer-Policy: strict-origin-when-cross-origin$/m);
  assert.doesNotMatch(headers, /\\n  [A-Za-z-]+:/);
});

test('Five audited pages have concise titles in generated HTML', () => {
  const expected = [
    ['couple-photo-prompts', 'Couple AI Photo Prompts for ChatGPT & Gemini (Free)'],
    ['prompt/1980s-college-campus-candid', '1980s College Campus Candid Prompt for ChatGPT & Gemini'],
    ['prompt/1980s-passport-studio-photo', '1980s Passport Studio Photo Prompt for ChatGPT & Gemini'],
    ['prompt/1980s-saree-garden-polaroid', '1980s Saree Garden Polaroid Prompt for ChatGPT & Gemini'],
    ['prompt/1980s-studio-portrait-painted-backdrop', '1980s Studio Portrait Painted Backdrop Prompt for ChatGPT'],
  ];
  for (const [slug, title] of expected) {
    const html = read(join('dist', slug, 'index.html'));
    const actual = html.match(/<title>([^<]*)<\/title>/)?.[1]?.replaceAll('&amp;', '&');
    assert.equal(actual, title, slug + ' title mismatch');
    assert.ok(actual.length <= 60, slug + ' title exceeds 60 characters');
  }
});

test('Removed language pages redirect to English and are not built', () => {
  const redirects = read('public/_redirects');
  for (const code of ['hi', 'bn', 'mr', 'te', 'ta', 'gu', 'kn', 'ml', 'pa', 'or']) {
    assert.match(redirects, new RegExp('^/' + code + '/\\* /:splat 301$', 'm'));
    assert.ok(!existsSync('dist/' + code), 'Unexpected language folder ' + code);
  }
  assert.doesNotMatch(read('dist/index.html'), /hreflang/);
});
