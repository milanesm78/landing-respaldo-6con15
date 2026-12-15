import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';
import { serve } from '../scripts/serve.mjs';
import { WA_MESSAGES } from '../src/lib/whatsapp.ts';
import { resolve } from 'node:path';

const DIST = resolve(process.env.DIST ?? 'dist');
let srv, origin, browser, viaProxy = false;

// Launch options: reach a deployed BASE_URL through the session proxy when HTTPS_PROXY is set;
// fall back to a pre-installed Chromium when the revision bundled with playwright-core is missing.
function launchOptions() {
  const opts = {};
  if (process.env.BASE_URL && process.env.HTTPS_PROXY) {
    const u = new URL(process.env.HTTPS_PROXY);
    opts.proxy = { server: `${u.protocol}//${u.host}`, ...(u.username ? { username: decodeURIComponent(u.username), password: decodeURIComponent(u.password) } : {}) };
    viaProxy = true;
  }
  return opts;
}
before(async () => {
  if (process.env.BASE_URL) origin = process.env.BASE_URL.replace(/\/$/, '');   // deployed URL: real Vercel compression + headers
  else { const s = await serve(DIST); srv = s.server; origin = `http://127.0.0.1:${s.port}`; }
  const opts = launchOptions();
  try { browser = await chromium.launch(opts); }
  catch (e) {
    const exe = process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium';
    if (!existsSync(exe)) throw e;
    browser = await chromium.launch({ ...opts, executablePath: exe });
  }
});
after(async () => { await browser?.close(); srv?.close(); });

const lum = ([r, g, b]) => { const f = c => { c /= 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));

async function mobile(w = 360, h = 640, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 768, hasTouch: w < 768, ...(viaProxy ? { ignoreHTTPSErrors: true } : {}), ...opts });
  return { ctx, page: await ctx.newPage() };
}

test('CONV-05: JS disabled, hero CTA opens wa.me/5355054254 with the web-portada message', async () => {
  const { ctx, page } = await mobile(360, 640, { javaScriptEnabled: false });
  await page.goto(origin + '/');
  const cta = page.locator('.hero a[data-ref="web-portada"]');
  assert.equal(await cta.count(), 1);
  const href = await cta.getAttribute('href');
  const prefix = 'https://wa.me/5355054254?text=';
  assert.ok(href.startsWith(prefix), href);
  const text = decodeURIComponent(href.slice(prefix.length));
  assert.equal(text, `${WA_MESSAGES['web-portada']}\n\nRef: web-portada`);
  assert.ok(text.length <= 140, `${text.length} chars`);
  assert.equal(await cta.getAttribute('target'), null);
  assert.equal(await page.locator('script').count(), 0);
  await ctx.close();
});

test('PERF-01/02: first mobile load <= 300 KB, one origin, zero <script>', async () => {
  const { ctx, page } = await mobile();
  const cdp = await ctx.newCDPSession(page); await cdp.send('Network.enable');
  const reqs = new Map();
  cdp.on('Network.requestWillBeSent', e => reqs.set(e.requestId, { url: e.request.url, bytes: 0 }));
  cdp.on('Network.loadingFinished', e => { const r = reqs.get(e.requestId); if (r) r.bytes = e.encodedDataLength; });
  await page.goto(origin + '/', { waitUntil: 'networkidle' });
  const total = [...reqs.values()].reduce((s, r) => s + r.bytes, 0);
  assert.ok(total <= 300 * 1024, `transferred ${total} B`);
  assert.deepEqual([...new Set([...reqs.values()].map(r => new URL(r.url).origin))], [new URL(origin).origin]);
  assert.equal(await page.locator('script').count(), 0);
  await ctx.close();
});

test('DEPL-01: served headers carry noindex and the CSP; no console or CSP errors', async () => {
  const { ctx, page } = await mobile(); const msgs = [];
  page.on('console', m => msgs.push(m.text())); page.on('pageerror', e => msgs.push(String(e)));
  const r = await page.goto(origin + '/', { waitUntil: 'networkidle' });
  const h = r.headers();
  assert.match(h['x-robots-tag'] ?? '', /noindex/);
  assert.match(h['content-security-policy'] ?? '', /^default-src 'none'/);
  assert.match(h['content-security-policy'] ?? '', /frame-ancestors 'none'/);
  assert.equal(h['x-content-type-options'], 'nosniff');
  assert.deepEqual(msgs, []); await ctx.close();
});
