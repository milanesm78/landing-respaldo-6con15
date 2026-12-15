// Build-time gate (no browser): fails `npm run build` on script tags, third-party hosts, link targets,
// oversize first load, missing noindex and glyphs outside the font subset (PERF-01, PERF-02).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { brotliCompressSync } from 'node:zlib';
import { CHARSET } from './charset.mjs';
import { WA_NUMBER } from '../src/lib/whatsapp.ts'; // the number lives in one place; the gate derives the only allowed href prefix from it

const DIST = process.argv[2] ?? 'dist';
const BUDGET = 300 * 1024;
const WA_PREFIX = `https://wa.me/${WA_NUMBER}?text=`;
const ALLOWED_HOSTS = new Set(['wa.me', 'www.w3.org']); // wa.me = anchor target (navigation), w3.org = SVG xmlns string (no request)
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
const fail = [];
const files = walk(DIST);
const html = files.filter(f => f.endsWith('.html'));
let firstLoad = 0;
for (const f of html) {
  const s = readFileSync(f, 'utf8');
  if (/<script\b/i.test(s)) fail.push(`${f}: <script> tag present`);
  if (!/<meta name="robots" content="noindex"/.test(s)) fail.push(`${f}: missing noindex`);
  for (const m of s.matchAll(/(?:https?:)?\/\/([a-z0-9.-]+\.[a-z]{2,})[/"'\s)?]/gi)) if (!ALLOWED_HOSTS.has(m[1].toLowerCase())) fail.push(`${f}: external host ${m[1]}`);
  for (const m of s.matchAll(/(?:href|src)="(https?:\/\/[^"]+)"/g)) if (!m[1].startsWith(WA_PREFIX)) fail.push(`${f}: external URL ${m[1]}`);
  // UI-SPEC: CTAs are plain same-tab links; any link-target attribute on an anchor fails the build
  if (/<a\b[^>]*\starget\s*=/i.test(s)) fail.push(`${f}: anchor with target attribute (link targets are forbidden)`);
  // glyph coverage: every character of visible text must be inside the font subset
  const text = s.replace(/<(style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  const missing = [...new Set([...text].filter(c => !CHARSET.includes(c) && !/\s/.test(c)))];
  if (missing.length) fail.push(`${f}: characters outside font subset: ${missing.join(' ')}`);
  firstLoad += brotliCompressSync(readFileSync(f)).length;
}
for (const f of files) {
  const ext = extname(f);
  if (ext === '.woff2') firstLoad += statSync(f).size;
  else if (ext === '.css') firstLoad += brotliCompressSync(readFileSync(f)).length;
}
console.log(`first-load upper bound: ${(firstLoad / 1024).toFixed(1)} KB (budget ${BUDGET / 1024} KB)`);
if (firstLoad > BUDGET) fail.push(`first-load upper bound ${firstLoad} B > ${BUDGET} B`);
if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
console.log('check-dist: OK');
