import { chromium } from 'playwright-core';
import { serve } from './serve.mjs';
import { resolve } from 'node:path';
const { server, port } = await serve(resolve(process.argv[2] ?? 'dist'));
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
await page.goto(`http://127.0.0.1:${port}/`);
const info = await page.evaluate(() => {
  const l = document.querySelector('.luz');
  return { supports: CSS.supports('animation-timeline: view()'), anims: l.getAnimations().length, tl: l.getAnimations()[0]?.timeline?.constructor?.name, hero: document.querySelector('.hero').getBoundingClientRect().toJSON() };
});
console.log(info);
const total = await page.evaluate(() => document.documentElement.scrollHeight);
console.log('scrollHeight', total);
for (const y of [0, 64, 100, 200, 300, 400, 500, 640, 800]) {
  await page.evaluate((y) => window.scrollTo(0, y), y);
  await page.waitForTimeout(100);
  const r = await page.evaluate(() => {
    const ops = [...document.querySelectorAll('.luz')].map(e => +getComputedStyle(e).opacity);
    const g = +getComputedStyle(document.querySelector('.hero-glow')).opacity;
    const bar = document.querySelector('.bar').getBoundingClientRect();
    return { lit: ops.filter(o => o > 0.99).length, partial: ops.filter(o => o > 0 && o <= 0.99).length, glow: +g.toFixed(2), barTop: Math.round(bar.top), vh: innerHeight, sy: Math.round(scrollY) };
  });
  console.log(JSON.stringify(r));
}
await browser.close(); server.close();
