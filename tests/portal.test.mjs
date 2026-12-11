import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const publicDir = new URL('../public/', import.meta.url);
const html = readFileSync(new URL('index.html', publicDir), 'utf8');

test('Portal uses public assets and all internal anchor targets exist', () => {
  const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g), m => m[1]));
  for (const [, ref] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (ref.startsWith('#')) assert.ok(ids.has(ref.slice(1)), ref);
    else if (!/^[a-z][a-z0-9+.-]*:/i.test(ref)) {
      assert.ok(!ref.startsWith('/'), ref);
      assert.ok(existsSync(new URL(ref, publicDir)), ref);
    }
  }
  for (const file of readdirSync(publicDir).filter(f => f.endsWith('.css'))) {
    const stylesheet = new URL(file, publicDir);
    for (const [, ref] of readFileSync(stylesheet,'utf8').matchAll(/url\(['"]?([^)'"]+)['"]?\)/g)) {
      if (!ref.startsWith('#') && !ref.startsWith('data:')) {
        assert.ok(!ref.startsWith('/') && existsSync(new URL(ref, stylesheet)), file + ': ' + ref);
      }
    }
  }
});
test('both hero CTAs still point to the method and the demo', () => {
  assert.match(html, /class="btn primary" href="#metodo">Conhecer o método<svg/);
  assert.match(html, /class="btn secondary" href="#laboratorio">Ver a demonstração<svg/);
  assert.ok(html.includes('./buttons.js'));
});
