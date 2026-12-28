import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createTheme } from '../lib/core/template.js';

test('escapes markup in file names', () => {
  const html = createTheme('dark', ['icons/<img src=x onerror=alert(1)>.svg']);

  assert.ok(!html.includes('<img'));
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));
});

test('file names cannot break out of the style attribute or CSS url', () => {
  const html = createTheme('dark', [`icons/a'b"c(d)#e&f.svg`], true);
  const urls = [...html.matchAll(/url\('([^']*)'\)/g)].map((m) => m[1]);

  assert.equal(urls.length, 2);
  for (const url of urls) {
    assert.ok(url.startsWith('file:///'));
    assert.ok(url.endsWith('a%27b%22c%28d%29%23e&amp;f.svg'), url);
  }
});
