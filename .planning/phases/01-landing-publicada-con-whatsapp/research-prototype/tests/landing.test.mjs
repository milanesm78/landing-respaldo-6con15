import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';
import { serve } from '../scripts/serve.mjs';
import { resolve } from 'node:path';

const DIST = resolve(process.env.DIST ?? 'dist');
let srv, origin, browser;
before(async () => {
  if (process.env.BASE_URL) origin = process.env.BASE_URL.replace(/\/$/, '');   // deployed URL: real Vercel compression + headers
  else { const s = await serve(DIST); srv = s.server; origin = `http://127.0.0.1:${s.port}`; }
  browser = await chromium.launch();
});
after(async () => { await browser.close(); srv?.close(); });

const lum = ([r, g, b]) => { const f = c => { c /= 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));

async function mobile(w = 360, h = 640, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 768, hasTouch: w < 768, ...opts });
  return { ctx, page: await ctx.newPage() };
}

test('PERF-01/02: first mobile load <= 300 KB, zero third-party origins, zero <script>', async () => {
  const { ctx, page } = await mobile();
  const cdp = await ctx.newCDPSession(page); await cdp.send('Network.enable');
  const reqs = new Map();
  cdp.on('Network.requestWillBeSent', e => reqs.set(e.requestId, { url: e.request.url, bytes: 0 }));
  cdp.on('Network.loadingFinished', e => { const r = reqs.get(e.requestId); if (r) r.bytes = e.encodedDataLength; });
  await page.goto(origin + '/', { waitUntil: 'networkidle' });
  const total = [...reqs.values()].reduce((s, r) => s + r.bytes, 0);
  assert.ok(total <= 300 * 1024, `transferred ${total} B`);
  assert.deepEqual([...new Set([...reqs.values()].map(r => new URL(r.url).origin))], [origin]);
  assert.equal(await page.locator('script').count(), 0);
  await ctx.close();
});

test('CONV-01/02/05: three wa.me links, JS disabled, decoded text + Ref', async () => {
  const { ctx, page } = await mobile(360, 640, { javaScriptEnabled: false });
  await page.goto(origin + '/');
  const hrefs = await page.locator('a[data-wa]').evaluateAll(a => a.map(x => x.getAttribute('href')));
  assert.equal(hrefs.length, 3);
  const refs = [];
  for (const h of hrefs) {
    assert.match(h, /^https:\/\/wa\.me\/5355054254\?text=/);
    const t = decodeURIComponent(h.split('?text=')[1]);
    assert.ok(t.length <= 140, t);
    const m = t.match(/\n\nRef: (web-[a-z]+)$/); assert.ok(m, t); refs.push(m[1]);
  }
  assert.deepEqual(refs.sort(), ['web-contacto', 'web-fijo', 'web-portada']);
  await ctx.close();
});

test('CONV-01: hero button fully inside first viewport (360x640, 390x844)', async () => {
  for (const [w, h] of [[360, 640], [390, 844]]) {
    const { ctx, page } = await mobile(w, h); await page.goto(origin + '/');
    const b = await page.locator('.hero a[data-ref="web-portada"]').boundingBox();
    assert.ok(b.y >= 0 && b.y + b.height <= h, `${w}x${h}: ${JSON.stringify(b)}`);
    await ctx.close();
  }
});

test('CONV-03: bar hidden at top, visible & pinned after hero, never over number/notes', async () => {
  for (const [w, h] of [[360, 640], [360, 800]]) {
    const { ctx, page } = await mobile(w, h); await page.goto(origin + '/');
    const bar = page.locator('a[data-ref="web-fijo"], .bar');
    assert.ok((await bar.boundingBox()).y >= h, 'bar below the fold at scrollY=0');
    await page.evaluate(() => scrollTo(0, 400)); await page.waitForTimeout(80);
    const b = await bar.boundingBox();
    assert.ok(Math.abs(b.y + b.height - h) <= 1, `bar pinned to bottom: ${JSON.stringify(b)}`);
    for (const sel of ['.num', '.numgrp p:nth-child(2)', '.numgrp p:nth-child(3)']) {
      await page.locator(sel).first().evaluate(e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(80);
      const t = await page.locator(sel).first().boundingBox(), bb = await bar.boundingBox();
      assert.ok(t.y + t.height <= bb.y || bb.y + bb.height <= t.y, `${sel} overlaps bar at ${w}x${h}`);
    }
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await page.waitForTimeout(80);
    const f = await page.locator('footer').boundingBox(), bb = await bar.boundingBox();
    assert.ok(bb.y + bb.height <= f.y + 1, 'bar does not cover footer');
    await ctx.close();
  }
});

test('No horizontal overflow at 320..1280', async () => {
  for (const w of [320, 360, 375, 414, 768, 1280]) {
    const { ctx, page } = await mobile(w, 800); await page.goto(origin + '/');
    const o = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(o <= 0, `${w}px overflow ${o}`); await ctx.close();
  }
});

test('D-23: static=1 lit, scroll-driven reaches 14 of 24, reduced-motion=1 lit', async () => {
  const count = page => page.evaluate(() => {
    const art = document.querySelector('.art');
    const base = [...art.querySelectorAll('rect:not(.luz)')].filter(r => getComputedStyle(r).fill === getComputedStyle(document.documentElement).getPropertyValue('--copper') || r.getAttribute('fill') === 'var(--copper)').length;
    const on = [...art.querySelectorAll('.luz')].filter(r => +getComputedStyle(r).opacity > .99).length;
    return { base, on, glow: +getComputedStyle(document.querySelector('.hero-glow')).opacity };
  });
  let { ctx, page } = await mobile(); await page.goto(origin + '/');
  assert.deepEqual(await count(page), { base: 1, on: 0, glow: 0 });
  assert.equal(await page.evaluate(() => document.querySelector('.luz').getAnimations()[0]?.timeline?.constructor.name), 'ViewTimeline');
  await page.evaluate(() => scrollTo(0, 560)); await page.waitForTimeout(100);
  let c = await count(page); assert.equal(c.base + c.on, 14); assert.equal(c.glow, 1); await ctx.close();
  ({ ctx, page } = await mobile(360, 640, { reducedMotion: 'reduce' })); await page.goto(origin + '/');
  await page.evaluate(() => scrollTo(0, 560)); await page.waitForTimeout(100);
  c = await count(page); assert.equal(c.base + c.on, 1); assert.equal(c.glow, 0); await ctx.close();
});

for (const [w, h] of [[360, 640], [360, 800], [320, 568], [390, 844], [1280, 800]]) {
  test(`PERF-03: axe + fully-lit pixel contrast at ${w}x${h}`, async () => {
    const { ctx, page } = await mobile(w, h, { bypassCSP: true }); await page.goto(origin + '/');
    await page.evaluate(() => document.documentElement.setAttribute('data-luz', 'full'));
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    assert.deepEqual(axe.violations.map(v => v.id), []);
    // pixel sampling of the background behind gradient-backed text (axe reports these as "incomplete")
    const targets = [['.hero h1', 'cream', '#EDE4D8', 4.5], ['.hero h1 em', 'sage', '#7CB69A', 3], ['.hero .sub', 'cream', '#EDE4D8', 4.5]];
    const worst = {};
    for (const [sel, name, fg, min] of targets) {
      const box = await page.locator(sel).first().boundingBox();
      // hide all text so only the background remains, then screenshot the text box
      await page.addStyleTag({ content: '*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}' });
      const png = await page.screenshot({ clip: { x: Math.max(0, box.x), y: box.y, width: Math.min(box.width, w - Math.max(0, box.x)), height: box.height } });
      const px = await page.evaluate(async b64 => {
        const img = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob());
        const c = new OffscreenCanvas(img.width, img.height), x = c.getContext('2d'); x.drawImage(img, 0, 0);
        const d = x.getImageData(0, 0, img.width, img.height).data; const out = []; for (let i = 0; i < d.length; i += 4 * 8) out.push([d[i], d[i + 1], d[i + 2]]); return out;
      }, png.toString('base64'));
      const min_ = Math.min(...px.map(p => ratio(hex(fg), p)));
      worst[name + ':' + sel] = +min_.toFixed(2);
      assert.ok(min_ >= min, `${sel} ${name} ${min_.toFixed(2)} < ${min} at ${w}x${h}`);
    }
    console.log(`  ${w}x${h}`, JSON.stringify(worst));
    await ctx.close();
  });
}

test('CSP from vercel.json does not break the page (no console violations, fonts load)', async () => {
  const { ctx, page } = await mobile(); const msgs = [];
  page.on('console', m => msgs.push(m.text())); page.on('pageerror', e => msgs.push(String(e)));
  const r = await page.goto(origin + '/', { waitUntil: 'networkidle' });
  assert.match(r.headers()['content-security-policy'] ?? '', /default-src 'none'/);
  assert.equal(r.headers()['x-robots-tag'], 'noindex');
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').length), 4);
  assert.deepEqual(msgs, []); await ctx.close();
});
