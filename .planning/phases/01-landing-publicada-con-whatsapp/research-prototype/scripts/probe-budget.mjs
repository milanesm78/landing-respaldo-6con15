import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';
import { serve } from './serve.mjs';
import { resolve } from 'node:path';
const dir = process.argv[2] ?? 'dist-b';
const { server, port } = await serve(resolve(dir));
const origin = `http://127.0.0.1:${port}`;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const cdp = await ctx.newCDPSession(page);
await cdp.send('Network.enable');
const reqs = new Map();
cdp.on('Network.requestWillBeSent', e => reqs.set(e.requestId, { url: e.request.url, bytes: 0 }));
cdp.on('Network.loadingFinished', e => { const r = reqs.get(e.requestId); if (r) r.bytes = e.encodedDataLength; });
await page.goto(origin + '/', { waitUntil: 'networkidle' });
let total = 0;
for (const r of reqs.values()) { total += r.bytes; console.log(String(r.bytes).padStart(7), r.url); }
console.log('TOTAL transferred (incl. headers):', total, 'bytes =', (total/1024).toFixed(1), 'KB');
console.log('third-party origins:', [...new Set([...reqs.values()].map(r => new URL(r.url).origin))].filter(o => o !== origin));
// fold
const btn = await page.evaluate(() => { const b = document.querySelector('.hero .wa').getBoundingClientRect(); return { top: b.top, bottom: b.bottom, vh: innerHeight }; });
console.log('hero button', btn);
// fonts loaded
console.log('fonts used:', await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight + ' ' + f.style); }));
// axe
const res = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']).analyze();
console.log('axe violations', res.violations.map(v => v.id + ':' + v.nodes.length), ' incomplete', res.incomplete.map(v => v.id + ':' + v.nodes.length));
for (const v of res.incomplete) for (const n of v.nodes) console.log('  incomplete', v.id, n.target.join(' '), (n.any[0]?.message||'').slice(0,140));
await browser.close(); server.close();
