import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildWaHref, WA_NUMBER, WA_DISPLAY, WA_MESSAGES } from '../src/lib/whatsapp.ts';

const REFS = ['web-portada', 'web-fijo', 'web-contacto'];

test('wa.me number: digits only, 53 followed by exactly 8 digits, matches the display form', () => {
  assert.match(WA_NUMBER, /^53\d{8}$/);
  assert.equal(WA_DISPLAY.replace(/\D/g, ''), WA_NUMBER);
});

test('WA_MESSAGES has a body for exactly the three Refs', () => {
  assert.deepEqual(Object.keys(WA_MESSAGES).sort(), [...REFS].sort());
});

for (const ref of REFS) {
  test(`wa.me href for ${ref}: text round-trips to body + blank line + "Ref: ${ref}", <= 140 chars, no raw space/newline`, () => {
    const href = buildWaHref({ text: WA_MESSAGES[ref], ref });
    assert.ok(href.startsWith(`https://wa.me/${WA_NUMBER}?text=`), href);
    const text = decodeURIComponent(href.split('?text=')[1]);
    assert.equal(text, `${WA_MESSAGES[ref]}\n\nRef: ${ref}`);
    assert.ok(text.length <= 140, `${ref}: ${text.length} chars`);
    assert.ok(!/[ \n]/.test(href), 'href must be fully percent-encoded');
  });
}
