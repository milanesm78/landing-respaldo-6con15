---
phase: 01-landing-publicada-con-whatsapp
plan: 04
subsystem: ui
tags: [css, brand-tokens, fonts, woff2, astro-fonts-api, playwright, node-test]
requires:
  - phase: 01-01
    provides: WaButton atom, Base layout, hero markup, e2e harness
  - phase: 01-02
    provides: scripts/charset.mjs CHARSET, check-dist build gate, PERF-01/02 and DEPL-01 tests
provides:
  - src/styles/global.css with every UI-SPEC colour and spacing token, the canonical glows, .night, hero layout and .wa button states
  - four committed WOFF2 subsets (Fraunces 400, Fraunces 400 italic, Inter 400, Inter 700), each under 16 KB
  - scripts/subset-fonts.mjs (node scripts/subset-fonts.mjs <ttf-dir> <out-dir>)
  - Astro Fonts API wiring (two local families, --font-fraunces and --font-inter) with three preloads
  - tests for the fold, overflow, h1 length, CTA label wrapping and font loading
affects: [01-05, 01-06, 01-07, 01-08]
requirements-completed: [CONV-01, PERF-01, PERF-02, PERF-03]
actuals:
  tokens: 2200      # chars/4 over added lines in authored files (woff2 excluded)
  tasks: 2
  commits: 2
plan_head_before: 6bce3e381959b296493f85d9ae5c486011e0d187
plan_head_after: 91cb1d84322ecc9a7f63d8a1b33a16369981af27
tech-stack:
  added: []
  patterns: ["plain CSS custom properties for brand tokens", "surface-scoped --focus variable on .wa", "Astro Fonts API with fontProviders.local() and filtered preloads"]
key-files:
  created: [src/styles/global.css, scripts/subset-fonts.mjs, src/assets/fonts/fraunces-400.woff2, src/assets/fonts/fraunces-400-italic.woff2, src/assets/fonts/inter-400.woff2, src/assets/fonts/inter-700.woff2]
  modified: [astro.config.mjs, src/layouts/Base.astro, tests/landing.test.mjs]
key-decisions:
  - "Below 360 px the hero side padding and the CTA side padding drop from 24 px to 16 px so the Inter 700 label (about 204 px wide) stays on one line at 320 px; 360 px and wider keep the UI-SPEC values"
  - "Astro already emits font-display swap with metric-matched fallbacks (size-adjust, ascent-override), so no family-level display option was needed"
  - "The long-text test waits for document.fonts.ready so it measures the real Inter face, not the fallback"
duration: 5min
completed: 2026-12-15
status: complete
coverage:
  - id: D1
    description: "Branded midnight hero with both glows, Fraunces headline with sage italic accent, subtitle and the whole WhatsApp button inside the first viewport at 360x640 and 390x844"
    requirement: "CONV-01"
    verification:
      - kind: e2e
        ref: "tests/landing.test.mjs#CONV-01: hero CTA fully inside the first viewport at 360x640 and 390x844"
        status: pass
    human_judgment: true
    rationale: "Automation proves the button box is inside the viewport; whether the hero looks on-brand (colour, glow, type pairing) needs a human to view it"
  - id: D2
    description: "No horizontal scroll at 320, 360, 375, 414, 768 and 1280 px; CTA label on one line at 320 px and contained in the button at 200% zoom"
    requirement: "CONV-01"
    verification:
      - kind: e2e
        ref: "tests/landing.test.mjs#Layout: no horizontal overflow at 320, 360, 375, 414, 768 and 1280"
        status: pass
      - kind: e2e
        ref: "tests/landing.test.mjs#UI long-text: CTA label stays inside the button at 320 px with body zoom 200%"
        status: pass
    human_judgment: false
  - id: D3
    description: "Hero h1 is at most 50 characters and only weights 400 and 700 are used"
    requirement: "CONV-01"
    verification:
      - kind: e2e
        ref: "tests/landing.test.mjs#D-25: hero h1 is at most 50 characters"
        status: pass
      - kind: other
        ref: "grep -cE '\\b(500|600)\\b' src/styles/global.css returns 0"
        status: pass
    human_judgment: false
  - id: D4
    description: "Four self-hosted WOFF2 subsets on the page's own origin under /_astro/, three preloaded, swap with metric fallbacks, first load 57.4 KB upper bound (budget 300 KB)"
    requirement: "PERF-02"
    verification:
      - kind: e2e
        ref: "tests/landing.test.mjs#PERF-02: four self-hosted font faces load under the CSP, three are preloaded"
        status: pass
      - kind: e2e
        ref: "tests/landing.test.mjs#PERF-01/02: first mobile load <= 300 KB, one origin, zero <script>"
        status: pass
      - kind: other
        ref: "npm run build (check-dist: OK, glyph subset, 300 KB bound)"
        status: pass
    human_judgment: false
---

# Phase 1 Plan 04: Branded hero and self-hosted brand fonts Summary

**Midnight hero in UI-SPEC tokens (both glows, Fraunces headline with sage italic accent, #075E54 CTA with sage border) whose whole button sits inside the first viewport at 360x640 and 390x844, rendered in four self-hosted WOFF2 subsets (57.4 KB first load).**

## Task 1: Branded hero in the first viewport (tracer, commit 3d2bfaf)

- `src/styles/global.css`: every token of the UI-SPEC Color table, spacing tokens `--space-xs` to `--space-3xl`, the two canonical glows as `.night`, `html`/`body` with `overflow-x: clip` (never `hidden`, so the sticky bar of plan 01-05 keeps working), Inter 400 20px/1.5 body, Fraunces 400 headings, hero (`min-height: 100vh` then `100svh`, flex column), h1 40px/1.1 with `text-wrap: balance` and `overflow-wrap: anywhere`, sage italic `em`, and the `.wa` button with its hover (hover-capable media only), focus-visible, active and surface-scoped `--focus` rules. Nothing outside the button reacts (D-24). `#25D366` and weights 500/600 appear nowhere.
- `src/layouts/Base.astro` imports the stylesheet (Astro inlines it).
- Four tests appended: CONV-01 fold (360x640, 390x844 only; no 320 px fold assertion, per the owner decision of 2026-12-15), no overflow at 320/360/375/414/768/1280, D-25 h1 length, and the 320 px / 200% zoom label test.
- Tracer feedback gate (interactive, `end-of-phase`, automated-only `<verify>`): `npm run verify` re-run, exit 0 (unit 5/5, gate 8/8, e2e 7/7). Continued to Task 2.

## Task 2: Self-hosted brand fonts (commit 91cb1d8)

- Precondition checked: the brand TTF directory holds Fraunces-Regular, Fraunces-Italic, Inter-Regular and Inter-Bold.
- `scripts/subset-fonts.mjs` run once over `CHARSET`: fraunces-400 12.2 KB, fraunces-400-italic 15.5 KB, inter-400 14.2 KB, inter-700 14.6 KB (all under 20 KB). No Unica One or JetBrains Mono file, no base64 `fonts.css`, no CDN.
- `astro.config.mjs`: two `fontProviders.local()` families with fallbacks Georgia/serif and Arial/sans-serif. The built `@font-face` rules already carry `font-display:swap` and generated fallback faces with `size-adjust`/`ascent-override`/`descent-override`.
- `Base.astro`: two `<Font>` components; preloads limited to Fraunces 400 normal, Fraunces 400 italic and Inter 400 (Inter 700 declared, not preloaded).
- PERF-02 test: four `FontFace` entries loaded, exactly three `link[rel=preload][as=font]`, every font request on the page origin under `/_astro/`, no CSP console messages.

## Verification

`npm run verify` exits 0: build gate `check-dist: OK` (first-load upper bound 57.4 KB of 300 KB), unit 5/5, gate 8/8, e2e 8/8 (CONV-05, PERF-01/02, DEPL-01, CONV-01 fold, no overflow, D-25, long-text, PERF-02). Acceptance greps all hold (4 woff2, none over 20 KB, none named unica/jetbrains, `fontProviders.local()` present, `font-display:swap` and `rel="preload"` in `dist/index.html`).

## Deviations from Plan

**1. [Rule 1 - Bug] CTA label wrapped to two lines at 320 px**
- **Found during:** Task 1
- **Issue:** With the UI-SPEC 24 px padding on both the hero and the button, only 188 px remained for the label, but "Escríbenos por WhatsApp" in Inter 700 16px is about 204 px wide (measured with opentype.js), so the label wrapped at 320 px and the plan's truth "the CTA label is one line at 320 px at default zoom" failed.
- **Fix:** `@media (max-width: 359px)` sets hero and `.wa` inline padding to `--space-md` (16 px), leaving 220 px. Widths of 360 px and more are untouched, so the fold requirement and the UI-SPEC values are unaffected; 320 px is outside the owner's fold requirement anyway.
- **Files modified:** src/styles/global.css
- **Commit:** 3d2bfaf

**2. [Rule 1 - Bug] Long-text test measured the fallback font**
- **Found during:** Task 2
- **Issue:** Once fonts exist, the label width depends on the loaded face; the test written in Task 1 did not wait for it.
- **Fix:** the test now waits for `networkidle` and `document.fonts.ready` before measuring.
- **Files modified:** tests/landing.test.mjs
- **Commit:** 91cb1d8

**Total deviations:** 2 auto-fixed (2 Rule 1). **Impact:** none on scope; one narrow-viewport spacing rule added.

## Auth gates
None.

## Known Stubs
None. The hero illustration column and the header, contact, bar and footer rules are deliberately left to plans 01-05 and 01-06 as the plan states.

## Threat Flags
None. Mitigations applied: T-01-11 (only four local WOFF2 files, check-dist host gate, PERF-02 asserts same-origin `/_astro/` font URLs), T-01-12 (subsets under 16 KB each, three preloads, 57.4 KB first-load bound), T-01-SC (no new packages).

## Self-Check: PASSED
Files present: src/styles/global.css, scripts/subset-fonts.mjs, the four woff2 files, astro.config.mjs, src/layouts/Base.astro, tests/landing.test.mjs. Commits 3d2bfaf and 91cb1d8 are ancestors of HEAD. `git rev-list --count 6bce3e3..HEAD` was 2 at SUMMARY time. `npm run verify` exits 0.
