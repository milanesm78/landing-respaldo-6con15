// Authoring script (run once, offline): brand TTFs -> four WOFF2 subsets over CHARSET.
// Usage: node scripts/subset-fonts.mjs <ttf-dir> <out-dir>
import subsetFont from 'subset-font';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
const SRC = process.argv[2];
const OUT = process.argv[3];
import { CHARSET } from "./charset.mjs";
const text = CHARSET;
const faces = [
  ['Fraunces-Regular.ttf', 'fraunces-400.woff2'],
  ['Fraunces-Italic.ttf', 'fraunces-400-italic.woff2'],
  ['Inter-Regular.ttf', 'inter-400.woff2'],
  ['Inter-Bold.ttf', 'inter-700.woff2'],
];
await mkdir(OUT, { recursive: true });
for (const [src, out] of faces) {
  const buf = await readFile(`${SRC}/${src}`);
  const sub = await subsetFont(buf, text, { targetFormat: 'woff2' });
  await writeFile(`${OUT}/${out}`, sub);
  console.log(out, sub.length);
}
