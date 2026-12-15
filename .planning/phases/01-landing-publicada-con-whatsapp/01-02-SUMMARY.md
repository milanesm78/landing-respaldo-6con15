---
phase: 01-landing-publicada-con-whatsapp
plan: 02
subsystem: infra
tags: [build-gate, performance, csp, vercel, node-test, playwright]
requires:
  - phase: 01-01
    provides: src/lib/whatsapp.ts, scripts/serve.mjs, tests/landing.test.mjs harness
provides:
  - scripts/check-dist.mjs build gate chained into npm run build (scripts, hosts, hrefs, link targets, glyph subset, noindex, 300 KB upper bound)
  - scripts/charset.mjs CHARSET, the single glyph list for the subsetter and the gate
  - tests/check-dist.test.mjs fixtures proving the gate fails (7 negative) and passes (1 positive)
  - vercel.json with buildCommand/installCommand/outputDirectory and the edge headers (noindex, CSP, nosniff, referrer, immutable /_astro/*)
  - per-Ref unit tests and the PERF-01/02 and DEPL-01 e2e tests
affects: [01-03, 01-04, 01-05, 01-06, 01-07]
actuals:
  tokens: 2100      # chars/4 over authored files (charset, check-dist, check-dist.test, vercel.json, whatsapp.test)
  tasks: 2
  commits: 2
plan_head_before: f75a58382cd3eb36e54a83e10ad00c3a69bff7c8
plan_head_after: ffaf9cd8a8531a09edde44c402976c2d7ffdf75c
tech-stack:
  added: []
  patterns: ["build gate as a child-process fixture suite (spawnSync, temp dirs)", "allowed external href prefix derived from the single WA_NUMBER constant", "local serve.mjs applies vercel.json headers so e2e sees production headers"]
key-files:
  created: [scripts/charset.mjs, scripts/check-dist.mjs, tests/check-dist.test.mjs, vercel.json, tests/whatsapp.test.mjs]
  modified: [package.json, tests/landing.test.mjs]
key-decisions:
  - "check-dist imports WA_NUMBER from src/lib/whatsapp.ts (native type stripping on Node 22.23.5), so the number is never duplicated in the gate"
  - "vercel.json sets buildCommand npm run build so the same gate runs on Vercel; installCommand npm ci keeps installs on the lockfile; no JSON-schema URL added"
  - "PERF-01/02 origin assertion compares against new URL(origin).origin so the same test passes unchanged against a deployed BASE_URL"
requirements-completed: [PERF-01, PERF-02, CONV-02, DEPL-01]
status: complete
---

# Phase 1 Plan 02: Budget gates and edge headers Summary

`npm run build` now refuses to ship a page with a script element, a third-party host, a non-WhatsApp external URL, a link target, a glyph outside the font subset, a missing noindex meta or a first-load upper bound above 300 KB, and `vercel.json` makes Vercel run that same command.

## Task 1: Budget gate (tracer, commit cedc617)

- `scripts/charset.mjs` copied from the research prototype (printable ASCII plus Spanish and typographic set).
- `scripts/check-dist.mjs` keeps every prototype check and adds the link-target rule; the allowed wa.me prefix is built from `WA_NUMBER` imported from `src/lib/whatsapp.ts` (the number does not appear in the gate). Failures go to stderr, exit 1; success prints `check-dist: OK`. The measured first-load upper bound is always printed (current page: 1.0 KB of 300 KB).
- `tests/check-dist.test.mjs`: one positive and seven negative fixtures (third-party script, third-party stylesheet host, missing noindex, different wa.me number, U+2192 glyph, anchor with target, 301 KB woff2), each in its own temp directory, run through `spawnSync`, asserting status and stderr.
- `package.json`: `build` = `astro build && node scripts/check-dist.mjs dist`; `test:gate` added.

Tracer feedback gate (interactive, `end-of-phase`, automated-only verify): `npm run build && node --test tests/check-dist.test.mjs` re-run; build OK, 8 pass / 0 fail, CONV-05 still green. Continued to Task 2.

## Task 2: Edge headers and tests (commit ffaf9cd)

- `vercel.json`: `buildCommand`, `installCommand: npm ci`, `outputDirectory: dist`, X-Robots-Tag noindex, CSP (`default-src 'none'` ... `frame-ancestors 'none'`), nosniff, Referrer-Policy, immutable cache on `/_astro/*`. No functions, rewrites or redirects.
- `tests/whatsapp.test.mjs` (TDD): RED run against a deliberately wrong expectation (single newline before `Ref:`) gave 3 failures; restored, GREEN 5 pass. Covers the 53+8-digit number, WA_DISPLAY digits equal WA_NUMBER, and for each Ref (`web-portada`, `web-fijo`, `web-contacto`) round-trip to body + blank line + `Ref: <id>`, at most 140 characters, no raw space or newline in the href.
- `tests/landing.test.mjs`: appended "PERF-01/02: first mobile load <= 300 KB, one origin, zero <script>" and "DEPL-01: served headers carry noindex and the CSP; no console or CSP errors"; CONV-05 test untouched.
- `package.json`: `test:unit` and `verify` added; `verify:url` kept.

`npm run verify` exits 0: build gate OK, unit 5/5, gate 8/8, e2e 3/3 (CONV-05, PERF-01/02, DEPL-01).

## Deviations from Plan

None - plan executed exactly as written.

Note on scope: DEPL-01 as a requirement ("published on *.vercel.app") is only evidenced locally here (headers via serve.mjs applying vercel.json, config for the Vercel build); the real-host proof is plan 01-03, which runs the DEPL-01 and PERF-01/02 tests by name against the deployed BASE_URL.

## Auth gates
None.

## Known Stubs
None.

## Threat Flags
None. Mitigations applied: T-01-04 (check-dist plus CSP plus e2e), T-01-05 (frame-ancestors 'none' in vercel.json, asserted by DEPL-01), T-01-06 (noindex meta in the gate plus X-Robots-Tag asserted), T-01-07 (buildCommand and installCommand in vercel.json; real-host proof deferred to 01-03), T-01-SC (no new packages).

## Self-Check: PASSED
Files present: scripts/charset.mjs, scripts/check-dist.mjs, tests/check-dist.test.mjs, vercel.json, tests/whatsapp.test.mjs. Commits cedc617 and ffaf9cd are ancestors of HEAD. All acceptance greps hold (including `5355054254` count 0 in check-dist.mjs). `npm run verify` exits 0.
