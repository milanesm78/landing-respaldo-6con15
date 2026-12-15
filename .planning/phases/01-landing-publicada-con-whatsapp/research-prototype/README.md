# research-prototype (reference only, NOT production)

Throw-away prototype written by the phase researcher on 2026-12-15 to verify the risky mechanisms
described in `../01-RESEARCH.md`. All 12 tests in `tests/landing.test.mjs` and the unit test passed
against it (Astro 7.5.1, Node 22.23.5, Chromium 158 via playwright-core 1.63.0).

Known gaps versus the UI-SPEC (the executor must build the real thing from the UI-SPEC, not from this):
- the fixed bar has no WhatsApp icon; the wordmark is inlined twice instead of one `<symbol>`;
- no button-inert (D-24) test, no focus-ring tests, no state screenshots, no 14-of-24 table check;
- fonts are not committed here (run `scripts/subset-fonts.mjs <ttf-dir> src/assets/fonts`);
- `src/lib/wa-path.ts` was generated from simple-icons@16.41.0 `icons/whatsapp.svg`.

Reusable as-is: `scripts/serve.mjs`, `scripts/check-dist.mjs`, `scripts/charset.mjs`,
`scripts/subset-fonts.mjs`, `scripts/make-wordmark.mjs`, `tests/*.test.mjs`, `vercel.json`.
