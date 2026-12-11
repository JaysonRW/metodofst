import { products } from '../public/tool-demo-content.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const publicDir = new URL('../public/', import.meta.url);
const html = readFileSync(new URL('index.html', publicDir), 'utf8');

test('Portal uses public assets and all internal anchor targets exist', () => {
  const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g), m => m[1]));
  for (const [, ref] of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) {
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
test('hero CTAs point to access options and the video', () => {
  assert.match(html, /class="btn primary" href="#acesso">Ver opções de acesso<svg/);
  assert.match(html, /class="btn secondary" href="#vsl">Ver a apresentação<svg/);
  assert.ok(html.includes('./buttons.js'));
});

test('product cards and picker address all four demos', () => {
  assert.match(html, /<dialog class="fstToolDemo" id="fst-tool-demo" aria-labelledby="fst-demo-title"/);
  const triggers = [...html.matchAll(/data-tool-demo="([^"]+)"/g)].map(([, key]) => key);
  const picks = [...html.matchAll(/data-demo-pick="([^"]+)"/g)].map(([, key]) => key);
  assert.deepEqual(triggers, Object.keys(products));
  assert.deepEqual(picks, triggers);
  assert.equal(triggers.length, 4);
  for (const {image, video, captions} of Object.values(products)) {
    for (const ref of [image, video, captions].filter(Boolean)) {
      if (ref.startsWith('./')) assert.ok(existsSync(new URL(ref, publicDir)), ref);
    }
  }
  assert.equal((html.match(/class="btn primary toolBuy" type="button" disabled/g) || []).length, 4);
});

test('tool buy buttons include fixed-size arrow markup and intact labels', () => {
  assert.equal((html.match(/class="toolBuyLabel">Adquirir [^<]+<\/span><svg class="btn-icon" width="16" height="16"/g) || []).length, 4);
  assert.ok(html.includes('./fst-polimento.css'));
});

test('the original bull and bear are together before the social footer', () => {
  const closing = html.match(/<section class="fstFinale"[\s\S]+?<\/section>/)?.[0];
  assert.ok(closing);
  assert.match(closing, /portal-bull\.webp/);
  assert.match(closing, /portal-bear\.webp/);
  assert.match(closing, /class="finaleChart"/);
  assert.match(closing, /href="#acesso">Ver opções de acesso/);
  assert.ok(html.indexOf(closing) < html.indexOf('<nav class="flowRail"'));
  assert.match(html, /id="offer-status"[\s\S]+?<\/section>\s*<section class="fstFinale"/);
  assert.ok(html.includes('./fst-fechamento-fluido.css'));
});

test('mask reveal is limited to the content sections and preserves heading emphasis', () => {
  const animated = [...html.matchAll(/<h2 id="([^"]+)" data-title-mask>/g)].map(([, id]) => id);
  assert.deepEqual(animated, ['vsl-title','method-heading','replay-heading','tools-title','faq-title','protocolo-title','offers-title','fst-closing-title']);
  assert.match(html, /<em>Prática\.<\/em>/);
  assert.ok(html.includes('./title-reveal.js'));
  assert.ok(html.includes('./title-reveal.css'));
  assert.ok(html.includes('./assets/lenis.min.js'));
});

test('the native presentation follows the hero without autoplay', () => {
  const vsl = html.indexOf('<section id="vsl"');
  assert.ok(vsl > html.indexOf('id="headline"'));
  assert.ok(vsl < html.indexOf('<section id="metodo"'));
  assert.match(html, /<video controls playsinline preload="none" width="1920" height="1080" poster=".\/assets\/fst-vsl-capa\.webp"/);
  assert.match(html, /<source src=".\/assets\/fst-vsl\.mp4" type="video\/mp4"/);
});

test('the protocol uses its approved cover, example and offer anchor', () => {
  assert.match(html, /id="protocolo" aria-labelledby="protocolo-title"/);
  assert.match(html, /class="protocolPhoto" src=".\/assets\/protocolo-capa\.webp"/);
  assert.match(html, /<details class="protocolSample">/);
  assert.match(html, /href="#oferta-protocolo">Ver oferta do protocolo/);
  assert.match(html, /id="oferta-protocolo" aria-labelledby="offer-guide"/);
});
