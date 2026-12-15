---
phase: 01-landing-publicada-con-whatsapp
plan: 01
subsystem: infra
tags: [astro, whatsapp, static-site, playwright, node-test]
requires: []
provides:
  - Astro 7.5.1 static scaffold with exact-pinned deps and committed lockfile
  - src/lib/whatsapp.ts as the single WhatsApp source (WA_NUMBER, WA_DISPLAY, WA_MESSAGES, buildWaHref)
  - WaButton.astro CTA atom (plain anchor, inline SVG, data-wa, data-ref)
  - Base layout (es-CU, noindex, viewport-fit=cover) and route / with the hero web-portada CTA
  - scripts/serve.mjs local static server and tests/landing.test.mjs e2e harness with the CONV-05 test
affects: [01-02, 01-03, 01-04, 01-05, 01-06, 01-07]
actuals:
  tokens: 2300      # chars/4 over authored files (package-lock.json excluded)
  tasks: 2
  commits: 1
plan_head_before: 5972a7b70864db4d5de8e1c63e1d6dd6538d4d30
plan_head_after: 60458c4096929b2012d1bbffdd7dfbc52c02e6e1
tech-stack:
  added: [astro@7.5.1, "@axe-core/playwright@4.14.1", playwright-core@1.63.0, subset-font@2.10.0, opentype.js@2.0.2]
  patterns: ["one WhatsApp source module + build-time encodeURIComponent", "zero client script output", "node:test + playwright-core e2e against a local server or BASE_URL"]
key-files:
  created: [package.json, package-lock.json, .gitignore, astro.config.mjs, src/lib/whatsapp.ts, src/lib/wa-path.ts, src/components/WaButton.astro, src/layouts/Base.astro, src/pages/index.astro, scripts/serve.mjs, tests/landing.test.mjs]
  modified: []
key-decisions:
  - "All five devDependencies installed once, after the single human approval in Task 1"
  - "Test harness falls back to /opt/pw-browsers/chromium (or CHROMIUM_PATH) when playwright-core's bundled browser revision is missing"
requirements-completed: [CONV-01, CONV-02, CONV-05]
status: complete
---

# Phase 1 Plan 01: Hero WhatsApp CTA tracer Summary

Astro 7.5.1 static scaffold with a single WhatsApp source module, and the hero `web-portada` link proven end to end with JavaScript disabled (built HTML has zero script elements).

## Task 1: Package legitimacy check (checkpoint:human-verify, gate=blocking-human)

Approved by the human ("approved"). Evidence recorded by the orchestrator via read-only `npm view`: astro 7.5.1 (MIT, github.com/withastro/astro), @axe-core/playwright 4.14.1 (MPL-2.0, dequelabs/axe-core-npm), playwright-core 1.63.0 (Apache-2.0, microsoft/playwright), subset-font 2.10.0 (BSD-3-Clause, papandreou/subset-font), opentype.js 2.0.2 (MIT, opentypejs/opentype.js); no preinstall/install/postinstall scripts. No package.json existed before approval. No files, no commit.

## Task 2: Tracer slice (commit 60458c4)

Built the production files at the repo root (research prototype used only as copy-from evidence). Build output `dist/index.html`: hero link `href="https://wa.me/5355054254?text=..."` decoding to the `web-portada` body + blank line + `Ref: web-portada`, `lang="es-CU"`, `noindex`, zero `<script`.

Tracer feedback gate (interactive, `end-of-phase`, automated-only verify): `npm run build && node --test --test-name-pattern="CONV-05" tests/landing.test.mjs` re-run after the commit: pass 1, fail 0. Continued.

All acceptance greps hold (astro 7.5.1, playwright-core 1.63.0, engines node, lockfile has node_modules/astro, `.vercel` ignored, WA_MESSAGES present, number digits only in src/lib/whatsapp.ts, wa.me only in src/lib/whatsapp.ts, no `target=` in WaButton, CONV-05 test name present).

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking, precautionary] Chromium launch fallback**
- **Found during:** Task 2 harness design (environment note said the bundled revision might be missing)
- **Issue:** `chromium.launch()` could fail if playwright-core's bundled revision is absent; `playwright install` is forbidden here.
- **Fix:** `before()` tries the default launch, then falls back to `CHROMIUM_PATH` or `/opt/pw-browsers/chromium` when it exists. Verified here: the default launch works (PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers), so the fallback is dormant.
- **Files modified:** tests/landing.test.mjs
- **Commit:** 60458c4

**2. [Plan-mandated extension] HTTPS_PROXY support for BASE_URL runs**
- Implemented as specified (proxy server/credentials parsed from HTTPS_PROXY; `ignoreHTTPSErrors` only when proxying). Not exercised in this plan (local server run); plan 01-03 will use it against the deployed URL.

## Auth gates
None.

## Known Stubs
None.

## Threat Flags
None. Threat register mitigations applied: T-01-01 (single number constant, href prefix asserted, guard grep 0), T-01-02 (no `target`/`rel`/handlers on the anchor), T-01-03 (`.vercel/`, `.env`, `.env.*` ignored in the first commit), T-01-SC (human approval before install, exact pins, lockfile committed).

## Notes / deferred
- `npm audit` reports 4 moderate advisories in the transitive `css-what` (build-time dependency of the Astro/SVG toolchain). Not fixable without `--force` and out of scope; no runtime impact (site ships no JS).
- `test:e2e` and `verify:url` currently run the same file; later plans append tests.
- The AxeBuilder import and `lum`/`ratio`/`hex` helpers are present for later plans and unused by the one test here.
- STATE.md and ROADMAP.md intentionally not touched (orchestrator owns them in worktree mode).

## Self-Check: PASSED
Files present (package.json, package-lock.json, .gitignore, astro.config.mjs, src/lib/whatsapp.ts, src/lib/wa-path.ts, src/components/WaButton.astro, src/layouts/Base.astro, src/pages/index.astro, scripts/serve.mjs, tests/landing.test.mjs); commit 60458c4 is an ancestor of HEAD; CONV-05 test passes.
