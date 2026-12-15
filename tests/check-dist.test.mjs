import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { WA_NUMBER } from '../src/lib/whatsapp.ts';

const GATE = resolve('scripts/check-dist.mjs');
const WA = `https://wa.me/${WA_NUMBER}?text=Hola%2C%20quiero%20informaci%C3%B3n`;
const page = ({ head = '<meta name="robots" content="noindex">', body = `<a class="wa" href="${WA}" data-wa>Escribir por WhatsApp</a>` } = {}) =>
  `<!doctype html><html lang="es-CU"><head><meta charset="utf-8">${head}<title>Respaldo</title></head><body><main><p>Hola, apagón.</p>${body}</main></body></html>`;

// Each fixture lives in its own temp dir; the gate runs as a real child process (exit code + stderr).
function gate(files) {
  const dir = mkdtempSync(join(tmpdir(), 'check-dist-'));
  for (const [name, data] of Object.entries(files)) writeFileSync(join(dir, name), data);
  const r = spawnSync(process.execPath, [GATE, dir], { encoding: 'utf8' });
  return { status: r.status, stdout: r.stdout, stderr: r.stderr };
}

test('check-dist accepts a valid page (noindex, one wa.me link with the configured number)', () => {
  const r = gate({ 'index.html': page() });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /check-dist: OK/);
  assert.match(r.stdout, /first-load upper bound: [\d.]+ KB/);
});

test('check-dist rejects a third-party script', () => {
  const r = gate({ 'index.html': page({ body: '<script src="https://cdn.example.com/x.js"></script>' }) });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /<script> tag present/);
  assert.match(r.stderr, /external host cdn\.example\.com/);
});

test('check-dist rejects a third-party stylesheet or font host', () => {
  const r = gate({ 'index.html': page({ head: '<meta name="robots" content="noindex"><link rel="stylesheet" href="https://fonts.example.net/css?family=Inter">' }) });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /external host fonts\.example\.net/);
});

test('check-dist rejects a page without the robots noindex meta', () => {
  const r = gate({ 'index.html': page({ head: '' }) });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /missing noindex/);
});

test('check-dist rejects a wa.me link with a different number', () => {
  const other = WA.replace(WA_NUMBER, '5312345678');
  assert.notEqual(other, WA);
  const r = gate({ 'index.html': page({ body: `<a href="${other}">Escribir</a>` }) });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /external URL/);
});

test('check-dist rejects a glyph outside the font subset (U+2192 arrow)', () => {
  const r = gate({ 'index.html': page({ body: `<a href="${WA}">Escribir →</a>` }) });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /outside font subset/);
});

test('check-dist rejects an anchor with a link-target attribute', () => {
  const r = gate({ 'index.html': page({ body: `<a href="${WA}" target="_blank">Escribir</a>` }) });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /anchor with target attribute/);
});

test('check-dist rejects a first load above the 300 KB upper bound', () => {
  const r = gate({ 'index.html': page(), 'big.woff2': Buffer.alloc(301 * 1024) });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /first-load upper bound/);
});
