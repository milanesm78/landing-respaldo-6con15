import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildWaHref, WA_NUMBER } from '../src/lib/whatsapp.ts';
test('wa.me href: digits-only number, encoded text round-trips, Ref on its own last line', () => {
  const text = 'Hola, vi la página y quiero información sobre un equipo de respaldo para los apagones.';
  const href = buildWaHref({ text, ref: 'web-portada' });
  assert.match(WA_NUMBER, /^53\d{8}$/);
  assert.ok(href.startsWith(`https://wa.me/${WA_NUMBER}?text=`));
  assert.equal(decodeURIComponent(href.split('?text=')[1]), `${text}\n\nRef: web-portada`);
  assert.ok(!href.includes(' ') && !href.includes('\n'));
});
