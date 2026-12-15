// One-off authoring script: Unica One outlines -> SVG path data (no web font shipped for the wordmark).
import opentype from 'opentype.js';
import { readFileSync, writeFileSync } from 'node:fs';
const [,, ttf, out] = process.argv;
const buf = readFileSync(ttf);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
const SIZE = 24;            // px tall target
const TRACK = 0.14 * SIZE;  // letter-spacing .14em, as .mono-mark in tmpl_style.css
function run(text, x0) {
  let x = x0, d = '';
  for (const ch of text) {
    const g = font.charToGlyph(ch);
    d += g.getPath(x, SIZE, SIZE).toPathData(1);
    x += g.advanceWidth * SIZE / font.unitsPerEm + TRACK;
  }
  return { d, x };
}
const a = run('MILANÉS', 0);
const gap = 0.45 * SIZE;
const b = run('Soluciones', a.x + gap);
const w = Math.ceil(b.x - TRACK);
writeFileSync(out, JSON.stringify({ viewBox: `0 0 ${w} ${Math.round(SIZE*1.25)}`, milanes: a.d, soluciones: b.d }, null, 1));
console.log('width', w, 'bytes', a.d.length + b.d.length);
