// Tiny static server with brotli/gzip (mimics Vercel's compressed transfer) for local checks.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import zlib from 'node:zlib';
import { readFileSync, existsSync } from 'node:fs';
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.txt': 'text/plain' };
export function serve(root, port = 0, vercelJson = 'vercel.json') {
  const rules = existsSync(vercelJson) ? JSON.parse(readFileSync(vercelJson, 'utf8')).headers ?? [] : [];
  const extra = (p) => Object.fromEntries(rules.filter(r => new RegExp('^' + r.source.replace('(.*)', '.*') + '$').test(p)).flatMap(r => r.headers.map(h => [h.key.toLowerCase(), h.value])));
  const server = http.createServer(async (req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = join(root, normalize(p));
    if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
    try {
      await stat(file);
      let body = await readFile(file);
      const ext = extname(file);
      const h = { ...extra(p), 'content-type': TYPES[ext] ?? 'application/octet-stream' };
      const ae = req.headers['accept-encoding'] ?? '';
      if (ext !== '.woff2') {
        if (ae.includes('br')) { body = zlib.brotliCompressSync(body); h['content-encoding'] = 'br'; }
        else if (ae.includes('gzip')) { body = zlib.gzipSync(body); h['content-encoding'] = 'gzip'; }
      }
      res.writeHead(200, h).end(body);
    } catch { res.writeHead(404).end('not found'); }
  });
  return new Promise((r) => server.listen(port, '127.0.0.1', () => r({ server, port: server.address().port })));
}
