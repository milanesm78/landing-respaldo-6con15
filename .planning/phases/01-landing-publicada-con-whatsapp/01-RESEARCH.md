# Phase 1: Landing publicada con WhatsApp - Research

**Researched:** 2026-12-15
**Domain:** Static Astro landing page (Spanish, mobile-first), build-time `wa.me` links, self-hosted subset fonts, CSS-only scroll effects, automated budget/contrast gates, Vercel static deploy
**Confidence:** HIGH for the build, CSS, gate and test mechanics (a working prototype was built and 12/12 browser tests plus the unit test passed); MEDIUM for Vercel behaviour (vercel.com and openapi.vercel.sh are blocked in this session); LOW/unknown for Cuban reachability (out of scope here, DEPL-02 in Phase 5).

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

### Portada (hero)
- **D-01:** The headline names the blackout problem directly, in Cuban Spanish with tuteo (direction: «¿Se fue la corriente? Tu casa sigue encendida.»). Final wording is drafted at UI/plan time; no absolute promises such as "sin apagones nunca".
- **D-02:** The hero uses a midnight background (`#0A1628`) like the cover of the Milanés proposals, with no photo and no raster image. It follows the brand title pattern: Fraunces with one accent word or group in italics.
- **D-03:** On the midnight background, the italic accent word must use **sage `#7CB69A`** (7.78:1 on midnight), not teal `#1A6B5A` (2.84:1, fails AA). Teal accents are allowed only on light backgrounds (warm/cream). Ratios computed in this session with the WCAG relative-luminance formula.
- **D-04:** The subtitle has **no figures**. It is a plain explanation, for example «Inversor y batería en un solo equipo, sin paneles. Lo instalamos en La Habana.» Verified figures arrive in Phase 2.
- **D-05:** Coverage in the hero is only "en La Habana". The exact list of 5 municipios belongs to Phase 4 (COVR-01).

### Estructura de la página en Fase 1
- **D-06:** The page has three parts: hero with a WhatsApp button, a contact block, and a minimal footer. The contact block shows the number as text «+53 5505 4254» next to «este es nuestro único número oficial de WhatsApp» and has its own WhatsApp button. Nothing from Phases 2-5 is pulled forward.
- **D-07:** The minimal footer shows the "MILANÉS Soluciones" name only. It has no tagline, and the legal identity block (razón social, dirección, director) waits for Phase 4 and owner approval.

### Mensajes de WhatsApp
- **D-08:** Prefilled messages are short and use tuteo, under about 140 characters. Main message: «Hola, vi la página y quiero información sobre un equipo de respaldo para los apagones.»
- **D-09:** The reference goes on its own line at the end, after a blank line: `…\n\nRef: web-portada`. Build the text with `encodeURIComponent()` at build time; never hand-encode it.
- **D-10:** Phase 1 has three WhatsApp CTAs, each with its own Ref: `web-portada` (hero button), `web-fijo` (fixed bottom bar), `web-contacto` (contact block). The message body may vary slightly per CTA; each keeps its own Ref.
- **D-11:** The button label is «Escríbenos por WhatsApp», paired with a WhatsApp icon drawn as inline SVG. The icon library and the icon font are not used.
- **D-12:** Every CTA is a plain `<a href="https://wa.me/5355054254?text=…">` generated from a single number constant, so it works with JavaScript disabled (CONV-05, Cross-Cutting Rules).

### Botón y marca
- **D-13:** (Confirmed and detailed by D-19.) The WhatsApp button uses a **darkened WhatsApp green with white text**. `#075E54` with white gives 7.67:1 and passes AA. `#128C7E` with white gives only 4.14:1 and **fails AA for normal text**, so it must not be used with white text. `#25D366` with white gives 1.98:1 and fails.
- **D-14:** `#075E54` on the midnight hero is only 2.36:1 against the background. WCAG 1.4.11 asks for 3:1 for a component's boundary, so on midnight the button needs a visible boundary: a light outline or ring, for example in sage or cream. The other way is the bright variant `#25D366` with midnight text (9.14:1). The UI phase picks one; whichever it picks must pass the axe/Lighthouse contrast check (success criterion 5).
- **D-15:** The fixed mobile CTA is a **full-width bottom bar** with text and icon. It appears after the visitor scrolls past the hero, is done with CSS only (sticky/fixed), and works without JS. If JS is used only to decide when it appears, the bar must still be reachable when JS is off. Respect the safe-area inset and do not cover the contact block's text.
- **D-16:** The header shows the wordmark «MILANÉS Soluciones» in Unica One, as in the proposals. There is no energy sub-brand.
- **D-17:** The company tagline «Tus resultados, nuestro compromiso.» is **not used** anywhere on the page.

### Herramientas de diseño (skills)
- **D-18 [informational]:** Page design is done through installed skills. The UI phase (`/gsd-ui-phase 1`) and the executor must use:
  - **Build/aesthetics:** `hallmark` (anti-template structure), `frontend-design:frontend-design`, `design-skills:design-elevation`. Use design-elevation for its design criteria only: its Tailwind token system does **not** apply, because the stack is plain CSS with brand custom properties.
  - **Brand source:** the `milanes-propuestas` skill (`references/brand.md`: palette, fonts, title pattern). Reuse the TTFs, but **not** its 447 KB `fonts.css`.
  - **Copy:** `design-skills:ux-writing` / `design:ux-copy` (Cuban Spanish, tuteo).
  - **Visual references:** the Inspo MCP (real sites), optional, at most one recommend plus 1-2 searches.
  - **Review:** `a11y-enforcer:a11y-check` / `a11y-enforcer:contrast`, `ui-design-review:ui-review` → `ui-design-review:ui-polish`, `design-skills:design-critique`.
  - **Performance (optional, if installed):** Perf Profiler for Lighthouse results against the 300 KB budget.

### Decisiones tras revisar las maquetas (2026-12-15, durante /gsd-ui-phase)
- **D-19:** The WhatsApp button colour is **`#075E54` with white text**, confirmed by the user after comparing both options. This overrides the UI-SPEC's earlier choice of `#25D366`. On midnight surfaces (hero, fixed bar) the button carries a 2px sage `#7CB69A` boundary, which is 3.29:1 against `#075E54` and 7.78:1 against midnight. On warm/cream surfaces no ring is needed (6.77:1 against warm). White on `#075E54` is 7.67:1.
- **D-20:** The hero headline is **variant F**: «Prepara tu casa *para el próximo apagón.*» (the italic accent is in sage on midnight). It makes no promise of whole-home backup. The subtitle changes (owner's requests, 2026-12-15; «sin paneles» re-added at the end of the first sentence) to: «Inversor y batería en un solo equipo compacto, elegante y eficiente, sin paneles. Lo instalamos en La Habana.» It still has no figures (D-04); «eficiente» is a qualitative description (the owner means: takes little space and has no visible wiring) and must not be backed by an invented number.
- **D-21:** Fraunces headlines use weight **400**. The design system's weight 500 is not used, because the project only has static 400/700 fonts.
- **D-22:** Follow the user's "Milanés Soluciones" design system:
  - Every midnight surface carries the two canonical radial glows: `glow-sage-lienzo` (rgba(124,182,154,0.28), ellipse at 20% 100%) and `glow-copper-lienzo` (rgba(200,121,65,0.18), ellipse at 90% 0%).
  - Buttons use `radius-control` **4px**, replacing 8px.
  - Design system artifact: https://claude.ai/artifact/Ss3muJQqdug6LKYNWeyfzZ (tokens.json).
- **D-23 (efecto «vino la luz»):** As the visitor scrolls down, more windows of the hero facade light up (copper), but **not all**: in the mockup 14 of 24 light up, the one initially lit included. A warm glow rises from the bottom of the hero. Rules:
  - It is pure CSS: `view-timeline` on the hero plus `animation-timeline`, with staggered `animation-range` per window. There is no JavaScript.
  - Browsers without scroll-driven animations show the static state (one lit window), and nothing breaks.
  - Under `prefers-reduced-motion: reduce` there is no animation.
  - Only opacity is animated.
  - The glow is anchored at the bottom of the hero, away from the text. At its brightest it must still keep cream text ≥4.5:1, the sage accent ≥3:1 and the sage button ring ≥3:1. The contrast gate is measured at the fully lit state.
- **D-24:** **No effect when the WhatsApp button is tapped or hovered**, beyond the normal hover/active/focus states of the button.
- **D-25 (estados de la interfaz):** The user accepted every proposal in the canvas's "Estados" artboard (24 cases), including:
  - the headline is limited to 50 characters;
  - the "empty" state of the button is dismissed, because it is generated at build time;
  - the button has no loading state.

### Claude's Discretion
- Exact headline and subtitle wording, within D-01/D-04, with 2-3 variants proposed in the UI spec.
- Message body variants for `web-fijo` and `web-contacto`, within D-08/D-09.
- Desktop layout. Mobile is the priority, and desktop only needs to look correct.
- How to meet D-14: a ring on the dark-green button or the bright green with midnight text.

### Deferred Ideas (OUT OF SCOPE)
- Listing the 5 municipios: Phase 4 (COVR-01).
- Company legal identity in the footer: Phase 4 (TRUST-01, owner approval).
- Hero photo: Phase 4, once "Contenido de ejemplo" labelling exists (Phase 3).

(Not in this phase per CONTEXT `<domain>`: need selector, the "todo en uno" explanation, figures, calculator, abroad path, photos, testimonials, FAQ, the list of 5 municipios, company legal footer, OG/SEO metadata. Phases 2-5.)
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| CONV-01 | Visitante en móvil ve un botón de WhatsApp sin hacer scroll, que abre un chat con +53 5505 4254 (`wa.me/5355054254`) | Prototype: hero button bottom edge at y=448 of 640 at 360x640 (test "hero button fully inside first viewport" passes at 360x640 and 390x844). Link is a build-time plain `<a>`; see Code Examples 1 and 2. |
| CONV-02 | Cada botón abre un mensaje ya escrito con sección y `Ref: web-…` | `buildWaHref` unit test round-trips text; e2e test decodes every href and checks `\n\nRef: web-…` is the last line and length <= 140. |
| CONV-03 | Botón de WhatsApp fijo después de pasar la portada | Pure-CSS `position: sticky; bottom: 0` as last child of `.after-hero`. Verified in Chromium 158: below the fold at scrollY=0, pinned to the viewport bottom afterwards, never covers number/notice/helper or footer. Needs `overflow-x: clip`, never `hidden`. |
| CONV-04 | Número como texto junto al aviso oficial | Static text in the contact block; not a `tel:` link. Test must assert adjacency and that the constant has one definition (gap: not in prototype, see Wave 0). |
| CONV-05 | Botones funcionan sin JS | Built HTML has 0 `<script>`; e2e test runs with `javaScriptEnabled: false` and decodes all three hrefs. |
| DEPL-01 | Publicada en el dominio de pruebas de Vercel | `vercel.json` + Astro preset facts (see Standard Stack). Deploy itself needs a human (vercel.com unreachable from the sandbox, no Git remote exists). `BASE_URL=<url> npm run verify:url` re-runs the same e2e suite against the deployed URL. |
| PERF-01 | Primera carga móvil <= 300 KB | Prototype measured 62,149 B (60.7 KB) transferred via CDP `encodedDataLength` with brotli, 5 requests (HTML + 4 WOFF2). Two gates: static `check-dist` in `npm run build`, and the browser transfer test. |
| PERF-02 | Cero dominios de terceros | Same two gates: static host scan of built HTML (allow only `wa.me` hrefs and the `w3.org` SVG xmlns string) and the browser request-origin assertion. CSP from `vercel.json` (`default-src 'none'`) adds a runtime backstop. |
| PERF-03 | Contraste WCAG AA | axe-core 4.14.1 gives 0 violations; text on gradients is reported `incomplete` so pixel sampling at the fully-lit state covers h1, accent and subtitle. Registry pairs independently recomputed and all match UI-SPEC. |
</phase_requirements>

## Summary

Phase 1 is a three-section static page (hero, contact, footer, plus a sticky bar) with no images, no JS and no third parties. I built a throwaway prototype of exactly the UI-SPEC structure in the scratchpad and copied the reusable parts to `research-prototype/` next to this file. On it, Astro 7.5.1 produced one 23 KB HTML file (5.0 KB over the wire with brotli) and four WOFF2 files; the whole first load measured 60.7 KB against a 300 KB budget, 0 `<script>` tags, one origin, 0 axe violations. All of the following were checked in a real Chromium (158.0.8127.88): the sticky bar, the 14-of-24 scroll effect, reduced-motion, JS disabled, and fully-lit pixel contrast at 360x640, 360x800, 320x568, 390x844 and 1280x800 (worst cases: cream 10.94, sage accent 6.42, matching the UI-SPEC's recorded 11.00/5.94 within sampling differences).

The most important finding is a build trap. **Vite 8's default CSS minifier (lightningcss 1.33.0) rewrites the UI-SPEC's scroll-effect CSS into a form Chromium ignores**: it merges `animation: luz linear both; animation-timeline: --hero` into `.luz{animation:linear both luz --hero}`, and the built page then runs no animation at all (`getAnimations().length` was 0, no `ViewTimeline`). The unminified source works. Splitting the timeline into a rule with a different selector survives minification and works (verified). The plan must include a test that asserts the animation is a `ViewTimeline` on the **built** output, not on `astro dev`.

The second finding is operational: the sandbox cannot reach vercel.com or openapi.vercel.sh (HTTP 403 from the proxy), and the repo has no Git remote, so DEPL-01 is a human checkpoint (login, link, deploy), followed by an automated re-run of the e2e suite against the deployed URL. De-risk it by deploying the scaffold first (walking skeleton), before polishing the page.

**Primary recommendation:** Scaffold Astro 7.5.1 (pinned) with the Fonts API (4 faces), `build.inlineStylesheets: 'always'`, hand-written plain CSS following the UI-SPEC, a single `lib/whatsapp.ts`, a `vercel.json` (noindex header, CSP, immutable caching, explicit `buildCommand`), and two gates: `scripts/check-dist.mjs` chained into `npm run build` (fails the Vercel build) and a `node:test` + `playwright-core` + `@axe-core/playwright` e2e suite that can also run against `BASE_URL`. Use the split-selector form of the scroll-animation CSS and assert `ViewTimeline` on the built output.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| WhatsApp deep link with prefilled text + Ref | Build time (Astro frontmatter) | Browser (navigation only) | Generated once with `encodeURIComponent`, so it is plain HTML and works with JS off (D-09, D-12). The browser only follows the `<a>`. |
| Sticky WhatsApp bar | Browser (CSS layout) | — | `position: sticky` inside `.after-hero`; no JS (D-15). |
| "Vino la luz" scroll effect | Browser (CSS scroll-driven animations) | Build time (emits overlay rects) | Pure CSS `view-timeline`; unsupported browsers get the static state (D-23). |
| Font delivery | CDN / Static (Vercel) | Build time (subset + Astro Fonts API) | WOFF2 subsets self-hosted; Astro emits `@font-face`, hashed files, preloads and metric-matched fallbacks. |
| Budget and third-party enforcement | Build time (`check-dist`) | CI/local browser suite; CSP header at the edge | Static scan fails `npm run build`; real-browser run measures actual transfer and origins. |
| Contrast enforcement | Local/CI browser suite | — | axe + pixel sampling need a rendered page; cannot run on Vercel's build (no browser). |
| noindex, security headers, caching | CDN / Static (`vercel.json`) | HTML `<meta name="robots">` | Header covers any asset; meta covers the HTML if headers are stripped. |
| Hosting / TLS / compression | CDN / Static (Vercel) | — | Static `dist/`, no adapter, no functions. |
| API / Database / Auth | none | — | Nothing in Phase 1 needs a server. |

## Project Constraints (from CLAUDE.md)

Source: `/home/user/.claude/CLAUDE.md` (read this session).
- **Zero hallucination:** every technical figure needs a published source; warranty, lead times and payment only from user data. Phase 1 has no figures at all (D-04).
- **Hosting:** Vercel static. **Performance:** light on mobile (slow/expensive connections in Cuba). **Brand:** Milanés Soluciones identity. **Language:** Spanish (Cuban) only.
- **Stack:** Astro 7.5.1 static, plain CSS with custom properties, Astro Fonts API with local WOFF2 subsets, no JS frameworks, no icon libraries, no analytics, no third-party scripts; weights 400/700 only; no `→` glyph in Fraunces/Inter/Unica One; `wa.me` text built with `encodeURIComponent()` at build time; one number constant.
- **TypeScript:** if used, `typescript@^6`, never 7.x (not needed in Phase 1).
- **GSD enforcement:** file edits go through a GSD workflow (`/gsd-execute-phase`); no direct repo edits outside it.
- Where this research deviates from CLAUDE.md, it says so explicitly (Astro 7.5.2 exists since today; Vercel Node major choice).

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| astro | 7.5.1 | Static site generator, Fonts API | Pin 7.5.1: it is the version CLAUDE.md measured; registry `npm view astro version` returned 7.5.2 (published 2026-12-15T18:52:28Z, hours old) so do not adopt it unreviewed. `engines.node` is `>=22.23.4`. Bundles `vite@8.4.4` and `lightningcss@1.33.0` (`npm ls`). [VERIFIED: npm registry + `npm ls` in prototype] |
| sharp | 0.35.6 (transitive) | Image encoding | Pulled in by Astro; unused in Phase 1 (no images). Do not add explicitly. [VERIFIED: npm registry] |

### Supporting (all devDependencies, build/authoring/test only)
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| subset-font | 2.10.0 | TTF to tight WOFF2 subsets (HarfBuzz WASM) | One-off authoring script `scripts/subset-fonts.mjs`; commit the 4 `.woff2` outputs. Measured: 12,180 / 15,464 / 14,196 / 14,608 bytes. [VERIFIED: ran it] |
| opentype.js | 2.0.2 | Unica One outlines to SVG path data for the wordmark | One-off authoring script `scripts/make-wordmark.mjs`; commit the resulting JSON/path. Python `fontTools` is NOT installed here, so do not plan on it. [VERIFIED: ran it] |
| playwright-core | 1.63.0 | Drive Chromium for the e2e/transfer/contrast suite | Pin 1.63.0 to match the preinstalled browser build (`/opt/pw-browsers/chromium-1243`, `chrome --version` = `Google Chrome for Testing 158.0.8127.88`); registry latest is 1.66.0. `playwright-core` never downloads browsers, so Vercel's `npm install` stays light. [VERIFIED: ran it] |
| @axe-core/playwright | 4.14.1 | WCAG 2.x rule engine (contrast etc.) | Wired into the e2e suite. [VERIFIED: ran it] |
| simple-icons | 16.41.0 | Source of the WhatsApp glyph path | Copy-only: copy `icons/whatsapp.svg` path into `src/lib/wa-path.ts` with a comment citing package, version and CC0-1.0; do not leave it as a dependency (UI-SPEC says not a runtime dependency). The package also ships `DISCLAIMER.md` about brand trademarks. [VERIFIED: read `node_modules/simple-icons/icons/whatsapp.svg`, LICENSE.md header `# CC0 1.0 Universal`] |
| node:test (built in) | Node 22.23.5 | Test runner, no extra dependency | Node 22.23.5 imports `.ts` files natively with no flag or warning (verified), so the pure `lib/whatsapp.ts` is unit-testable without ts-node. [VERIFIED: ran it] |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| `@axe-core/playwright` | `@lhci/cli` (Lighthouse CI, in CLAUDE.md as optional) | Lighthouse also uses axe for contrast, so it adds nothing for PERF-03 and adds weight; keep as optional extra only. Success criterion 5 accepts "axe or Lighthouse". |
| Own `serve.mjs` for local runs | `astro preview` | `astro preview` does not compress, so the 300 KB transfer test would measure uncompressed bytes. The 40-line `serve.mjs` applies brotli and the `vercel.json` headers. |
| Header CSP in `vercel.json` | Astro `security.csp` (exists in 7.5.1 `config.d.ts:743-782`) | Astro's emits a `<meta>` CSP with hashes; inline `style=""` attributes (the `animation-range` values) are not hashed, so a header with `style-src 'self' 'unsafe-inline'` is simpler. No scripts exist, so `script-src` falls to `default-src 'none'`. |

**Installation:**
```bash
npm install astro@7.5.1
npm install -D subset-font@2.10.0 opentype.js@2.0.2 playwright-core@1.63.0 @axe-core/playwright@4.14.1
# simple-icons@16.41.0: install in a temp dir only to copy the glyph path, do not keep it
```

**Version verification:** ran `npm view <pkg> version` for each on 2026-12-15 (astro 7.5.2 latest, subset-font 2.10.0, opentype.js 2.0.2, simple-icons 16.41.0, @axe-core/playwright 4.14.1, playwright 1.66.0, vercel 69.2.0); installed the pinned set into the scratchpad prototype and built/tested it. [VERIFIED: npm registry]

## Package Legitimacy Audit

Seam command run: `gsd-tools.cjs query package-legitimacy check --ecosystem npm astro sharp subset-font opentype.js simple-icons @axe-core/playwright playwright-core vercel`. Every package returned **SUS** with the same two reasons: `too-new` (the seam looks at the publish date of the *latest version*, all published within the last month) and `unknown-downloads` (the weekly-downloads signal could not be fetched in this sandbox). `postinstall` was `null` for all (`npm view vercel scripts.postinstall` also empty). These are false-positive-shaped signals (the packages are 5 to 13 years old with the well-known repos below), but the gate rule says SUS stays flagged, so the planner must add one `checkpoint:human-verify` before the first `npm install`.

| Package | Registry | Age (`time.created`) | Downloads | Source Repo | Verdict | Disposition |
|---------|----------|----------------------|-----------|-------------|---------|-------------|
| astro | npm | created 2021-03-13 (~5.8 yrs) | unavailable in sandbox | github.com/withastro/astro | SUS (too-new, unknown-downloads) | Flagged. Pin exact `7.5.1`; planner adds `checkpoint:human-verify` before install |
| sharp (transitive of astro) | npm | not queried | unavailable | github.com/lovell/sharp | SUS | Flagged, covered by the same checkpoint (not a direct dependency) |
| subset-font | npm | created 2021-02-06 (~5.9 yrs) | unavailable | github.com/papandreou/subset-font | SUS | Flagged. Dev-only authoring tool; pin `2.10.0` |
| opentype.js | npm | created 2013-09-27 (~13 yrs) | unavailable | github.com/opentypejs/opentype.js | SUS | Flagged. Dev-only; pin `2.0.2` |
| simple-icons | npm | created 2017-09-17 (~9 yrs) | unavailable | github.com/simple-icons/simple-icons | SUS | Flagged. Copy-only, not kept as a dependency |
| @axe-core/playwright | npm | created 2021-06-02 (~5.5 yrs) | unavailable | github.com/dequelabs/axe-core-npm | SUS | Flagged. Dev-only; pin `4.14.1` |
| playwright-core | npm | created 2020-01-17 (~6.9 yrs) | unavailable | github.com/microsoft/playwright | SUS | Flagged. Dev-only; pin `1.63.0` |
| vercel (CLI) | npm | not queried | unavailable | github.com/vercel/vercel | SUS | NOT a project dependency; the human runs `npx vercel` |

**Packages removed due to SLOP verdict:** none.
**Packages flagged as suspicious SUS:** all of the above; one `checkpoint:human-verify` before install covers them. Package names here came from CLAUDE.md/UI-SPEC (project's own prior research) and were exercised by a real install and build this session, but the registry-existence evidence alone does not confer VERIFIED status; treat them as `[ASSUMED]` for legitimacy until the human check passes.
`npm audit` on the prototype reported 4 moderate findings, all in `svgo` -> `css-select` -> `css-what` (reached through `astro`'s build-time SVG optimizer); not exploitable at runtime on a page with no SVG imports. Not triaged further. [VERIFIED: `npm audit --json`]

## Architecture Patterns

### System Architecture Diagram

```
 AUTHORING (once)                         BUILD (npm run build, also on Vercel)
 ----------------                         -------------------------------------
 brand TTFs (skill dir) --subset-font--> src/assets/fonts/*.woff2 (4 faces)
 Unica One TTF --opentype.js--> src/lib/wordmark.json (path data)
 simple-icons whatsapp.svg --copy--> src/lib/wa-path.ts
                                                |
 src/lib/whatsapp.ts (WA_NUMBER, buildWaHref) --+--> WaButton.astro x3 (portada, contacto) + bar (fijo)
 src/styles/global.css (tokens, layout, luz) ---+--> Base.astro (<Font> x2, meta noindex) --> pages/index.astro
 astro.config.mjs (fonts, inlineStylesheets:'always')           |
                                                                v
                                   astro build -> dist/index.html (CSS inline, 0 <script>) + dist/_astro/fonts/*.woff2
                                                                |
                                   scripts/check-dist.mjs  --fail--> build fails (script / external host / >300 KB / glyph outside subset / no noindex)
                                                                | pass
                                                                v
                                   Vercel static serve (vercel.json headers: noindex, CSP, immutable /_astro/*)
                                                                |
 VISITOR (phone, slow link) <---HTML 5 KB br + 3 preloaded WOFF2---+
   - sees hero, taps <a href="https://wa.me/5355054254?text=...">  --> WhatsApp app opens, composer prefilled
   - scrolls: view-timeline lights windows + glow (CSS only); sticky bar slides in after the hero

 VERIFY (local/CI/after deploy): node:test + playwright-core + axe -> serve dist (or BASE_URL) -> assertions per requirement
```

### Recommended Project Structure
```
/
├── astro.config.mjs        # output static, fonts, build.inlineStylesheets:'always'
├── package.json            # build = "astro build && node scripts/check-dist.mjs dist"
├── vercel.json             # buildCommand, headers (noindex, CSP, nosniff, referrer, immutable /_astro/*)
├── .gitignore              # node_modules, dist, .astro, .vercel
├── scripts/
│   ├── charset.mjs         # single source of truth for subset glyphs (used by subset + check-dist)
│   ├── subset-fonts.mjs    # authoring: TTF -> woff2 (run once, commit outputs)
│   ├── make-wordmark.mjs   # authoring: Unica One -> SVG path data
│   ├── check-dist.mjs      # build gate (no browser)
│   └── serve.mjs           # local static server: brotli + vercel.json headers
├── tests/
│   ├── whatsapp.test.mjs   # unit (native TS import)
│   └── landing.test.mjs    # e2e (Playwright + axe); BASE_URL optional
└── src/
    ├── assets/fonts/       # 4 committed WOFF2 subsets
    ├── lib/                # whatsapp.ts (only place a wa.me URL is written), wa-path.ts, wordmark.json
    ├── components/         # WaButton.astro, Wordmark.astro, HeroArt.astro
    ├── layouts/Base.astro  # <html lang="es-CU">, viewport-fit=cover, robots noindex, <Font>
    ├── pages/index.astro   # header, hero, .after-hero{contact, bar}, footer
    └── styles/global.css   # tokens + layout + scroll effect
```
A working reference of all of this (minus the 4 binary fonts) is in `research-prototype/` in this phase directory. It is evidence, not the deliverable: build the real files from the UI-SPEC. [VERIFIED: built and tested]

### Pattern 1: One WhatsApp source, resolved at build time
**What:** `lib/whatsapp.ts` owns the number and `buildWaHref`; `WaButton.astro` and the bar call it; nothing else writes `wa.me`.
**When to use:** every CTA, now and in Phases 2-5.
**Example:** see Code Examples 1. Prototype test asserts digits-only number, round-trip decode, and that the URL contains no raw space or newline.

### Pattern 2: Fonts through the Astro Fonts API with a per-family preload filter
**What:** two `fonts` entries with `fontProviders.local()`, each listing its variants; `<Font cssVariable=... preload={[...]}/>` in `<head>` preloads only the above-the-fold faces. Use `var(--font-fraunces)` / `var(--font-inter)` in CSS; the family names Astro generates are hashed (`Fraunces-760267f92a59a496`), never hard-code them.
**Verified output:** exactly 3 `<link rel="preload" ... as="font" type="font/woff2" crossorigin>` (Fraunces 400, Fraunces 400 italic, Inter 400); the Inter 700 face is declared but not preloaded; all 4 faces load when the page renders. Generated fallback faces are `Times New Roman` (for the Fraunces stack) and `Arial` (Inter) with `size-adjust`/`ascent-override`/`descent-override`; the resulting stack is `Fraunces-760267f92a59a496,"Fraunces-760267f92a59a496 fallback: Times New Roman",Georgia,serif` (note: UI-SPEC says "Georgia and Arial families"; the generated metric fallback for the serif is Times New Roman, Georgia comes next). [VERIFIED: `dist/index.html` of the prototype build; `node_modules/astro/components/Font.astro`, `dist/assets/fonts/core/filter-preloads.js`]

### Pattern 3: Sticky bar as the last child of `.after-hero`
**What:** `.after-hero` starts where the hero ends; `.bar{position:sticky;bottom:0}` is its last child. It is invisible at scrollY=0 (it sits below the fold), slides in as the hero's bottom edge enters, stays pinned while the contact block is visible, and at the end of the page rests in flow directly above the footer.
**Verified (360x640):** barTop 704 at scrollY 0 (viewport 640), 640 at scrollY 64, 576 (pinned, 64 px tall) from scrollY 200 on, 491 at the page end. `html`/`body` use `overflow-x: clip`. [VERIFIED: probe run]

### Pattern 4: Scroll effect with the split-selector timeline (see Pitfall 1)
Emit the guard exactly as in Code Examples 3, not as the UI-SPEC wrote it.

### Anti-Patterns to Avoid
- **`overflow-x: hidden` on `html`/`body` or any ancestor of the bar:** breaks sticky (UI-SPEC line 330). Use `clip`.
- **Trusting `astro dev` for the scroll effect:** the dev CSS is unminified, so it works there and fails in production.
- **`animation` shorthand and `animation-timeline` in the same rule:** the minifier merges them into a form browsers reject.
- **Relying on axe alone for text on gradients:** axe returns `incomplete`, not a pass.
- **`astro preview` for transfer measurements:** no compression.
- **Writing `https://wa.me/...` anywhere except `lib/whatsapp.ts`.**
- **`target="_blank"`:** UI-SPEC forbids it; and with no target no `rel` is needed.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Font subsetting | A custom glyph stripper | `subset-font` | HarfBuzz keeps kerning/GPOS; 12-15 KB per face verified |
| Font loading/fallback metrics | Hand-written `@font-face` + `size-adjust` numbers | Astro Fonts API | Emits hashed files, preloads, metric-matched fallbacks (verified) |
| Wordmark rendering | A web font just for the logo | Unica One outlines as SVG path (opentype.js) | 4,582 bytes of path data; no extra font request |
| WhatsApp glyph | Redrawn or recalled from memory | simple-icons `whatsapp.svg` path (CC0), copied | UI-SPEC requires copying, not recalling |
| URL encoding | Hand-encoded `%C3%A1...` | `encodeURIComponent` | Accents, `¿`, newlines |
| Contrast math | Eyeballing | axe-core + a 10-line WCAG luminance helper for pixels | axe cannot do gradients; the helper is deterministic |
| Static server for tests | `astro preview` | 40-line `serve.mjs` (brotli + headers) | Preview does not compress |
| Test runner | Jest/Vitest | `node:test` | Zero dependencies; native `.ts` import in Node 22.23.5 |

**Key insight:** every deliverable in this phase is a few dozen lines on top of built-in tooling. Adding a framework, icon pack, animation library or analytics would break the budgets this phase exists to protect.

## Runtime State Inventory

Not applicable: greenfield phase (only `.planning/` and `.claude/` exist in the repo). Verified by `ls -la /home/user` (only `.claude`, `.git`, `.planning`) and `git remote -v` printing nothing.

## Common Pitfalls

### Pitfall 1: Minifier kills the scroll-driven animation in production
**What goes wrong:** the page ships, the windows never light up and the glow never appears; no error anywhere.
**Why it happens:** Vite 8's default CSS minifier (`lightningcss@1.33.0`) merges longhands into a shorthand. UI-SPEC source (`.planning/phases/01-landing-publicada-con-whatsapp/01-UI-SPEC.md:304-305`, quoted verbatim):
```
.luz       { animation: luz linear both; animation-timeline: --hero; /* animation-range per window, inline from the table */ }
.hero-glow { animation: luz linear both; animation-timeline: --hero; animation-range: exit 0% exit 55%; }
```
became in the built page: `.luz{animation:linear both luz --hero}` and `.hero-glow{animation:linear both luz --hero;animation-range:exit exit 55%}`. In Chromium 158 `.luz` then had `getAnimations().length === 0` (no `ViewTimeline`), whereas with `cssMinify: false` it had one `ViewTimeline` and all 13 overlays lit by scrollY 500. `cssMinify: 'esbuild'` failed to build at all in this setup.
**How to avoid:** keep the shorthand and the timeline in rules with different selectors so they cannot be merged (Code Examples 3). Verified: the built, minified CSS is `.luz,.hero-glow{animation:linear both luz}.hero .luz,.hero .hero-glow{animation-timeline:--hero}.hero .hero-glow{animation-range:exit exit 55%}` and it animates correctly (`animation-range:exit exit 55%` is the minifier's equivalent of `exit 0% exit 55%`, works). Do NOT "fix" it by turning minification off globally.
**Gate adaptation for the planner:** UI-SPEC gate row "Luz effect is CSS only" (`01-UI-SPEC.md:360`) asks for `animation-timeline: --hero` "on 13 `.luz` overlays plus `.hero-glow`". With the split form the timeline lives on `.hero .luz, .hero .hero-glow` and the minifier reorders tokens, so assert behaviour on the built page instead of CSS text: `document.querySelector('.luz').getAnimations()[0].timeline.constructor.name === 'ViewTimeline'` (passes in the prototype), the 13 inline `animation-range` values equal the UI-SPEC table (`01-UI-SPEC.md:276-288`), and the guard `@media`/`@supports` wrappers are present.
**Warning signs:** e2e test "ViewTimeline on built output" fails; `window.getComputedStyle(.luz).animationTimeline` is `auto`.

### Pitfall 2: axe cannot judge text over gradients
**What goes wrong:** a green axe run is mistaken for a contrast pass, or a red/yellow one is ignored.
**Why it happens:** axe reports `incomplete` ("Element's background color could not be determined due to a background gradient") for h1, h1 > em and `.sub`; the white-on-`#075E54` button label has a solid background and is judged normally. [VERIFIED: axe run, 0 violations, 3 incomplete]
**How to avoid:** the contrast test must (a) assert 0 axe violations and (b) pixel-sample the background behind each gradient-backed text box at the fully-lit state: set `html[data-luz="full"]` from the test, hide all text (`color: transparent`), screenshot the text's bounding box, decode it in an in-page canvas and take the minimum contrast against the text colour. Measured worst cases: cream/h1 11.66-11.68, sage/h1-accent 6.42-7.04, cream/subtitle 10.94-13.58 across the five viewports. Pixel decoding uses `fetch('data:...')`, which the CSP blocks, so launch that context with `bypassCSP: true`.
**Warning signs:** test only imports axe; no screenshot sampling.

### Pitfall 3: Non-text contrast (WCAG 1.4.11) is not tested by axe
**What goes wrong:** the dark-green button disappears into midnight (2.36:1) and nobody notices.
**How to avoid:** add a token-pair test that reads the real CSS custom properties from the built page (`getComputedStyle`) and asserts the UI-SPEC registry thresholds (sage vs midnight >= 3, sage vs `--wa` >= 3, `--wa` vs warm >= 3, white vs `--wa` >= 4.5, hover/active pairs). I recomputed the registry independently: every value matches UI-SPEC (7.67, 3.29, 2.36, 7.78, 6.77, 14.41, 10.17, 4.37, 11.67, 5.01, 16.01, 5.63, 6.65, 2.84, 5.41). [VERIFIED: node script this session]

### Pitfall 4: Vercel deploy cannot be automated from here
**What goes wrong:** the executor stalls on DEPL-01.
**Why it happens:** `vercel.com` and `openapi.vercel.sh` return HTTP 403 from the sandbox proxy ("this session's network settings don't allow this host"); `api.vercel.com` was not probed (proxy guidance says not to probe hosts) so treat it as unreachable `[ASSUMED]`; the `vercel` CLI is not installed; `git remote -v` is empty, so Git-based import is also impossible without the user creating a remote.
**How to avoid:** make DEPL-01 a `checkpoint:human-action` with exact steps (Open Questions, Q1) and make everything else automatable. Do the deploy right after the scaffold plan (walking skeleton), then re-run `BASE_URL=<url> npm run verify:url`.

### Pitfall 5: Preview-URL protection and the public URL
**What goes wrong:** the "preview URL" asks visitors to log in to Vercel, so the contact in Cuba and the owner cannot open it.
**Why it happens:** `[ASSUMED]` (training knowledge, docs unreachable): new Vercel projects protect preview deployments with Vercel Authentication by default while the production `*.vercel.app` domain is public.
**How to avoid:** deploy to the project's production URL (`vercel --prod`) or confirm the preview URL opens in a logged-out private window; the e2e `BASE_URL` run is the proof. Also note STATE.md's blocker: Hobby is non-commercial; this is accepted for the test domain and is REAL-03 in v2.

### Pitfall 6: Node minor on Vercel
**What goes wrong:** Astro 7.5.1 refuses to build (`engines.node >=22.23.4`) if Vercel's "22.x" image is older.
**Facts:** `@vercel/build-utils@15.14.0` lists majors `26.x`, `24.x`, `22.x` as current and `20.x` as discontinued 2026-10-01 (`NODE_VERSIONS` output). It says nothing about the 22.x patch level. `[ASSUMED]` whether Vercel's 22.x is >= 22.23.4.
**How to avoid:** set the Vercel project Node version to **24.x** (any 24.x satisfies `>=22.23.4`) and keep `"engines": {"node": ">=22.23.4"}`; if the planner prefers 22.x per CLAUDE.md, read the first build log. This deviates slightly from CLAUDE.md's "22.x" suggestion because it removes the patch-level uncertainty. Astro and the prototype were only run on Node 22.23.5, so run the first Vercel build as the compatibility check.

### Pitfall 7: Glyphs outside the subset render in a fallback font
**What goes wrong:** a future copy edit with `→`, a curly quote or `ç` silently uses the system font.
**How to avoid:** `scripts/charset.mjs` is the single charset; `check-dist.mjs` fails the build when any visible text character is outside it (implemented and verified; text inside `<style>` and `<svg>` is excluded). The subset used: printable ASCII plus `áéíóúüñÁÉÍÓÚÜÑ¿¡·–—’‘“”«»…°€` and NBSP. Never use `→` (Fraunces, Inter and Unica One lack it, per CLAUDE.md).

### Pitfall 8: Header/hero seam
**What goes wrong:** the header and hero each paint their own glows (`.night` class), so a visible seam shows at the header's bottom edge (visible in the prototype screenshot at about y=64). UI-SPEC says to report this to the user rather than change the glows. Flag it at the visual-review checkpoint.

### Pitfall 9: Unica One lowercase and the lockup
**Fact:** Unica One has distinct lowercase glyphs (`font.charToGlyph('o').index === font.charToGlyph('O').index` is `false`), so "Soluciones" can be set in mixed case; it renders as small-cap-like forms in the prototype. The proposal template only contains the "M|S" monogram (`.cv-logo`) and plain-text "MILANÉS SOLUCIONES SURL" footers (grep of `body.propuesta.html`), so there is **no ready-made "MILANÉS Soluciones" lockup** to copy: the executor builds the single-line lockup from UI-SPEC (cream "MILANÉS", sage "Soluciones", letter-spacing .14em as in `.mono-mark`) and asks the owner to confirm it at the visual checkpoint.

### Pitfall 10: Playwright browser availability
The global Playwright is 1.63.0 with `chromium-1243` in `/opt/pw-browsers`; `playwright-core@1.66.0` (registry latest) would look for a newer build. Pin `playwright-core@1.63.0`. On the owner's machine, `npx playwright-core install chromium` is needed once. Do not run `playwright install` in this sandbox.

## Code Examples

### 1. Single WhatsApp source
```ts
// src/lib/whatsapp.ts  (verified by tests/whatsapp.test.mjs)
export const WA_NUMBER = '5355054254';           // single definition (CONV-01)
export const WA_DISPLAY = '+53 5505 4254';
export function buildWaHref({ text, ref }: { text: string; ref: string }): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`${text}\n\nRef: ${ref}`)}`;
}
```
Locked values this implements, quoted verbatim: REQUIREMENTS.md:12 `(\`wa.me/5355054254\`)`; CONTEXT.md:32 `` `web-portada` (hero button), `web-fijo` (fixed bottom bar), `web-contacto` (contact block) ``; CONTEXT.md:31 `…\n\nRef: web-portada`; UI-SPEC.md:229-231 bodies «Hola, vi la página y quiero información sobre un equipo de respaldo para los apagones.», «Hola, estuve viendo la página y quiero información sobre el respaldo para los apagones.», «Hola, vi la página y quiero que me orienten sobre un equipo de respaldo para los apagones.» (full text incl. Ref line: 104 / 102 / 109 characters, all <= 140).

### 2. Astro config (fonts + inline CSS)
```js
// astro.config.mjs  [VERIFIED: built in prototype; API read from node_modules/astro/dist/assets/fonts/providers/local.d.ts]
import { defineConfig, fontProviders } from 'astro/config';
export default defineConfig({
  output: 'static',
  build: { inlineStylesheets: 'always' },   // one less round trip on slow links; revisit if CSS grows in later phases
  fonts: [
    { provider: fontProviders.local(), name: 'Fraunces', cssVariable: '--font-fraunces', fallbacks: ['Georgia', 'serif'],
      options: { variants: [
        { weight: 400, style: 'normal', src: ['./src/assets/fonts/fraunces-400.woff2'] },
        { weight: 400, style: 'italic', src: ['./src/assets/fonts/fraunces-400-italic.woff2'] } ] } },
    { provider: fontProviders.local(), name: 'Inter', cssVariable: '--font-inter', fallbacks: ['Arial', 'sans-serif'],
      options: { variants: [
        { weight: 400, style: 'normal', src: ['./src/assets/fonts/inter-400.woff2'] },
        { weight: 700, style: 'normal', src: ['./src/assets/fonts/inter-700.woff2'] } ] } },
  ],
});
```
```astro
---
// Base.astro <head>: preload only the above-the-fold faces
import { Font } from 'astro:assets';
---
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<link rel="icon" href="data:,">   <!-- no /favicon.ico request; replace with a data: SVG icon if desired -->
<Font cssVariable="--font-fraunces" preload={[{ weight: 400, style: 'normal' }, { weight: 400, style: 'italic' }]} />
<Font cssVariable="--font-inter" preload={[{ weight: 400, style: 'normal' }]} />
```
Subset output sizes measured: `fraunces-400.woff2` 12,180 B, `fraunces-400-italic.woff2` 15,464 B, `inter-400.woff2` 14,196 B, `inter-700.woff2` 14,608 B (source: `scripts/subset-fonts.mjs` faces array). Source TTFs (listing verbatim) are in `/root/.claude/plugins/synced/aa1d4775-16a5-405d-b337-9019d11ee97d_9d0c93c8-4598-4642-8347-8c663379534c/milanes-propuestas/skills/milanes-propuestas/assets/fonts/`: `Fraunces-Regular.ttf`, `Fraunces-Italic.ttf`, `Inter-Regular.ttf`, `Inter-Bold.ttf`, `UnicaOne-Regular.ttf` (plus 7 unused). Brand tokens: `.../milanes-propuestas/references/brand.md` (same prefix).

### 3. Scroll effect CSS that survives minification
```css
/* Replace the UI-SPEC.md:295-309 mechanism with this form (only the two animation rules at 304-305 change). */
.hero { position: relative; view-timeline: --hero block; }
.luz, .hero-glow { opacity: 0; }                       /* static state */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .luz, .hero-glow            { animation: luz linear both; }
    .hero .luz, .hero .hero-glow { animation-timeline: --hero; }     /* different selector: cannot be merged into the shorthand */
    .hero .hero-glow            { animation-range: exit 0% exit 55%; }
    /* the 13 per-window ranges stay as inline style="animation-range:exit A% exit B%" on each .luz rect (UI-SPEC.md:275-288) */
  }
}
@keyframes luz { to { opacity: 1 } }
html[data-luz="full"] .luz, html[data-luz="full"] .hero-glow { animation: none; opacity: 1; }  /* test hook, set only by the test runner */
```
[VERIFIED: built output animates in Chromium 158; at 360x640 scrollY 200/300/400/500 gave 0/4/10/13 overlays fully lit and glow 0.13/0.47/0.8/1; with the 1 initially lit window the total is 14 of 24.] Ranges are inline `style` attributes, which the minifier does not touch.

### 4. Build gate and its negative test
`scripts/check-dist.mjs` (in `research-prototype/scripts/`) fails on: any `<script`, missing `<meta name="robots" content="noindex">`, any host other than `wa.me`/`www.w3.org` in the HTML, any external `href`/`src` not equal to the allowed wa.me prefix, any visible character outside `CHARSET`, and a first-load upper bound over 300 KB (brotli HTML + brotli CSS + raw WOFF2). Positive run: 59.8 KB, exit 0. Negative run (injected `<script src="https://cdn.example.com/x.js">` and a Google Fonts link): 5 failures listed, exit 1. Chain it: `"build": "astro build && node scripts/check-dist.mjs dist"` and set `"buildCommand": "npm run build"` in `vercel.json` so the Vercel build fails on a violation. Later phases must extend the upper-bound logic (lazy images are not first load), but the browser transfer test is the authoritative budget gate.

### 5. e2e suite shape (prototype `tests/landing.test.mjs`, 12 tests, all passing)
Harness: `before()` starts `serve.mjs` (brotli + `vercel.json` headers) or uses `BASE_URL`; mobile context `viewport 360x640, deviceScaleFactor 1, isMobile, hasTouch`. Transfer measured with a CDP session: `Network.loadingFinished.encodedDataLength` summed per request. Pixel contrast core:
```js
// hide text, screenshot the text box, sample the remaining (background) pixels, min ratio vs the text colour
await page.addStyleTag({ content: '*{color:transparent!important;-webkit-text-fill-color:transparent!important}' });
const png = await page.screenshot({ clip: box });
// in-page: createImageBitmap -> OffscreenCanvas -> getImageData, every 8th pixel; ratio() = WCAG luminance formula
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Font CDN / `fonts.css` with base64 | Astro Fonts API with local WOFF2, built in (CLAUDE.md: introduced 6.0.0, not experimental) | Astro 6.0.0 | Hashed files, preloads, metric fallbacks with no extra package |
| JS scroll listeners / IntersectionObserver | CSS `view-timeline` + `animation-timeline` | Chromium 115+ (training knowledge) | No JS; static fallback elsewhere. Browser-support percentages were not verified this session. |
| ts-node / Vitest for a pure helper | Native TS import in Node 22.23.5 | Node 22.18 unflagged (training knowledge; verified working on 22.23.5) | No transpile dependency for tests |
| `playwright install` per CI | `playwright-core` + preinstalled browser | n/a | No download on Vercel |

**Deprecated/outdated:** Vite 8 `cssMinify: 'esbuild'` did not build in this setup (error: no output produced); do not depend on it.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | New Vercel projects protect preview deployments with Vercel Authentication, while production `*.vercel.app` is public | Pitfall 5 | Visitors/owner hit a login wall on the "preview URL"; fix is deploying to prod or relaxing protection |
| A2 | Vercel adds `X-Robots-Tag: noindex` to preview deployments by itself (we add our own header + meta anyway) | Pitfall 5 / vercel.json | Low: redundant by design |
| A3 | Vercel's "22.x" Node image is >= 22.23.4 | Pitfall 6 | Build fails at install/start; fix is Node 24.x |
| A4 | Vercel compresses static assets with brotli/gzip, so the transfer test with brotli reflects reality | Architecture, PERF-01 | Real transfer could be ~20 KB higher for HTML; still far under 300 KB |
| A5 | `vercel.json` `buildCommand` is honoured and runs `npm run build` | Standard Stack / Code Examples 4 | Gate would not run on Vercel; local `npm run verify` still enforces it |
| A6 | `api.vercel.com` is unreachable from the sandbox (not probed) | Pitfall 4 | If reachable and a token is provided, the executor could deploy; still needs credentials |
| A7 | Cuban visitors' browsers may lack scroll-driven animations; static state is acceptable | Pattern 4 | None functionally (design falls back); browser support not verified |
| A8 | Prefilled `wa.me` text above ~140 characters may be truncated by some tools (from CLAUDE.md, unverified for plain wa.me) | CONV-02 | None: all messages are <= 109 characters |
| A9 | `wa.me` and `*.vercel.app` resolve from Cuban networks | Open Questions | Core value fails in Cuba; formal gate is DEPL-02 (Phase 5), informal check recommended |
| A10 | Package legitimacy of the 8 SUS packages (names came from project research; installed and exercised here, but no authoritative-source cross-check) | Package Legitimacy Audit | Supply-chain risk; mitigated by exact pins, lockfile, one human-verify checkpoint |
| A11 | Vercel's HSTS and TLS are automatic on `*.vercel.app` | Security Domain | Low |

## Open Questions (RESOLVED)

Resolutions (planning, 2026-12-15):
1. RESOLVED: 01-03-PLAN.md Task 1 (`checkpoint:decision`: Git import or CLI, account and plan), then Task 2 (`checkpoint:human-action` deploy). Task 3 verifies the live URL with `BASE_URL`.
2. RESOLVED: end-of-phase `<human-check>` in 01-05-PLAN.md Task 2 (owner approves the single-line lockup).
3. RESOLVED: the same 01-05-PLAN.md Task 2 `<human-check>` covers the header/hero seam.
4. RESOLVED (deferred gate): a non-blocking recommendation in 01-03-PLAN.md Task 3 and 01-07-PLAN.md Task 2; the formal gate stays DEPL-02 in Phase 5. Flagged as an assumption in the 01-07 UI-considerations table.
5. RESOLVED: no action. `WA_NUMBER`/`WA_DISPLAY` live only in `src/lib/whatsapp.ts` (01-01), and the build gate in 01-02 fails on any other WhatsApp number.

1. **Who deploys, and from which account?**
   - What we know: vercel.com is blocked in the sandbox; no Git remote; the CLI is not installed; STATE.md notes Hobby is non-commercial and the account holder's location/billing is unresolved (PITFALLS #2).
   - What's unclear: whether the owner/developer has a Vercel account and whether they prefer Git import or CLI.
   - Recommendation: a `checkpoint:human-action` with these steps. (a) `npm install` locally, `npm run verify` green. (b) `npx vercel@69.2.0 login`, then `npx vercel link` and `npx vercel --prod` (public `*.vercel.app`), or push to a new GitHub repo and import it in the Vercel dashboard. (c) In project settings: Framework Preset Astro (the `@vercel/frameworks@3.35.2` preset is `buildCommand: "astro build"`, `outputDirectory: "dist"`), Node 24.x. (d) Paste the URL back. (e) Executor runs `BASE_URL=<url> npm run verify:url`. Never commit `.vercel/` or tokens.
2. **Wordmark lockup approval.** No lockup exists in the proposals (see Pitfall 9). Owner confirms the single-line "MILANÉS Soluciones" at the visual checkpoint.
3. **Header/hero seam** (Pitfall 8): accept or ask the owner.
4. **Cuban reachability.** Out of scope for the gate (Phase 5), but the first deployed URL is the cheapest early test: ask the contact in Cuba to open it and tap the button; also check `wa.me` link resolution on their network.
5. **Is +53 5505 4254 the WhatsApp line?** CONTEXT.md and PROJECT.md lock it; brand.md lists it as a Director's commercial number. No action, just keep a single constant so it can change in one place.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Astro build, tests | yes | 22.23.5 (`node --version`) | Vercel: Node 24.x |
| npm | install | yes | 10.9.9 | — |
| Chromium via Playwright | e2e/axe/transfer | yes | Chrome for Testing 158.0.8127.88, playwright 1.63.0, `/opt/pw-browsers` | none needed |
| git | commits | yes (no remote) | — | user creates remote for Git-based deploy |
| npm registry | installs | yes (HTTP 200) | — | — |
| vercel CLI | DEPL-01 | no | `npx vercel@69.2.0` fetchable from registry, but vercel.com is blocked (403) | human runs it locally (checkpoint) |
| vercel.com / openapi.vercel.sh | docs, deploy | no (403 via proxy) | — | evidence from `@vercel/frameworks`, `@vercel/build-utils`, `@vercel/routing-utils` packages; human deploy |
| Python fontTools | wordmark | no | — | `opentype.js` (used) |
| brotli CLI | size checks | no | — | Node `zlib.brotliCompressSync` (used) |

**Missing dependencies with no fallback:** none for building and verifying locally.
**Missing dependencies with fallback:** Vercel deploy (human checkpoint).

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | `node:test` (Node 22.23.5 built in) + `playwright-core@1.63.0` + `@axe-core/playwright@4.14.1` |
| Config file | none; scripts in `package.json` (see below). Needs `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers` (already set here) |
| Quick run command | `npm run build && npm run test:unit` (build gate + unit, a few seconds) |
| Full suite command | `npm run verify` = build + unit + e2e; deployed: `BASE_URL=https://<project>.vercel.app npm run verify:url` |

Scripts (as in `research-prototype/package.json`): `build` = `astro build && node scripts/check-dist.mjs dist`; `test:unit` = `node --test tests/whatsapp.test.mjs`; `test:e2e` = `node --test tests/landing.test.mjs`.

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| CONV-01 | Hero button inside first viewport at 360x640 and 390x844; href targets wa.me/5355054254 | e2e | `node --test --test-name-pattern="CONV-01" tests/landing.test.mjs` | prototype ✅ (copy) |
| CONV-02 | Each href decodes to body + `\n\nRef: web-…`, <= 140 chars, three distinct refs | unit + e2e (JS off) | `node --test tests/whatsapp.test.mjs` and `--test-name-pattern="CONV-01/02/05"` | prototype ✅ |
| CONV-03 | Bar below fold at scroll 0, pinned after hero, never overlaps number/notice/helper, never covers footer (360x640, 360x800) | e2e | `--test-name-pattern="CONV-03"` | prototype ✅ |
| CONV-04 | Exactly one `+53 5505 4254` as text in the contact block next to the official-number notice; not inside a `tel:` link; constant defined once | e2e + grep | e.g. assert `body` text count and `grep -rc "5355054254" src` = 1 definition | ❌ Wave 0 |
| CONV-05 | JS disabled: 3 links, correct hrefs, 0 `<script>` | e2e (`javaScriptEnabled:false`) | `--test-name-pattern="CONV-01/02/05"` | prototype ✅ |
| DEPL-01 | Deployed URL serves the page with `x-robots-tag: noindex` and CSP; suite green against it | e2e on URL | `BASE_URL=<url> npm run verify:url` | prototype ✅ (needs URL from human) |
| PERF-01 | Transfer <= 300 KB on first mobile load (brotli, CDP `encodedDataLength`) and static upper bound | build gate + e2e | `npm run build`; `--test-name-pattern="PERF-01/02"` | prototype ✅ |
| PERF-02 | One origin only; no external hosts in built HTML; 0 `<script>`; CSP header present | build gate + e2e | same | prototype ✅ |
| PERF-03 | 0 axe violations (wcag2a/aa/21aa/22aa) at 5 viewports; fully-lit pixel contrast cream >= 4.5, sage >= 3; token-pair registry (1.4.11) | e2e | `--test-name-pattern="PERF-03"` | axe + pixels ✅; token-pair test ❌ Wave 0 |
| D-23 | Static=1 lit; scroll to the end = 14 of 24; reduced-motion = 1 lit and glow 0; timeline is a `ViewTimeline` on the BUILT output; 13 ranges match UI-SPEC table; keyframes animate only opacity | e2e + CSS parse | `--test-name-pattern="D-23"` | count/ViewTimeline ✅; ranges-vs-table ❌ Wave 0 |
| D-24 | Hover/tap/focus on a CTA changes nothing outside the button box (screenshot diff outside bounding box is empty) | e2e | new test | ❌ Wave 0 |
| Layout | No horizontal overflow at 320/360/375/414/768/1280 | e2e | `--test-name-pattern="overflow"` | prototype ✅ |
| Glyphs/noindex | Visible text only uses the font subset; `<meta robots noindex>` | build gate | `npm run build` | prototype ✅ |

### Sampling Rate
- **Per task commit:** `npm run build && npm run test:unit`
- **Per wave merge:** `npm run verify`
- **Phase gate:** `npm run verify` green locally, then `BASE_URL=<deployed> npm run verify:url` green before `/gsd-verify-work`

### Wave 0 Gaps
- [ ] `tests/landing.test.mjs` — copy from `research-prototype/tests/` and add: CONV-04 (number adjacency, no `tel:`), token-pair contrast test (1.4.11), 13-range-vs-table check, D-24 inert test, focus-ring visibility on the three CTA surfaces, bar WhatsApp icon present
- [ ] `tests/whatsapp.test.mjs` — copy as-is
- [ ] `scripts/serve.mjs`, `scripts/check-dist.mjs`, `scripts/charset.mjs` — copy as-is (adjust allowlist only if the design changes)
- [ ] Framework install: `npm install -D playwright-core@1.63.0 @axe-core/playwright@4.14.1 subset-font@2.10.0 opentype.js@2.0.2`

## Security Domain

`security_enforcement` is enabled (absent = enabled; `config.json` has `"security_enforcement": true`, `security_asvs_level: 1`).

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | Static page, no accounts |
| V3 Session Management | no | No cookies, no storage |
| V4 Access Control | no | Public page; Vercel project access is account-side (outside code) |
| V5 Input Validation | no | No inputs/forms; only build-time constants feed the `wa.me` URL |
| V6 Cryptography | no (TLS by host) | Vercel TLS; no custom crypto |
| V10 Malicious code / supply chain | yes | Exact version pins, committed lockfile, `npm ci`, one human-verify checkpoint, 0 third-party runtime code |
| V14 Configuration | yes | `vercel.json` headers: `Content-Security-Policy: default-src 'none'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Robots-Tag: noindex` (header syntax checked with `@vercel/routing-utils@6.6.2 getTransformedRoutes`, which returned `{"routes":[{"src":"^(?:/(.*))$","headers":{"X-Robots-Tag":"noindex"},"continue":true}],...}`) |

### Known Threat Patterns for a static Astro page on Vercel

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| A third-party script/font/pixel is added later | Tampering | CSP `default-src 'none'` + `check-dist` host scan + browser origin assertion + 0-`<script>` check |
| WhatsApp number swapped or mistyped | Spoofing | Single constant in `lib/whatsapp.ts`; e2e asserts every href starts `https://wa.me/5355054254?text=`; unit test asserts `^53\d{8}$` |
| Clickjacking | Spoofing | `frame-ancestors 'none'` |
| Tabnabbing via `target=_blank` | Tampering | No `target` attribute on any CTA (UI-SPEC) |
| Secrets in repo (`VERCEL_TOKEN`, `.vercel/project.json`) | Information disclosure | `.gitignore` `.vercel`; never commit tokens; the human runs `vercel login` |
| Unfinished page indexed | Information disclosure | `<meta robots noindex>` + `X-Robots-Tag` header |
| Compromised dev dependency | Tampering | Dev-only, pinned, lockfile; `npm audit` showed only 4 moderate build-time `svgo`/`css-what` findings via Astro |

The test server in `serve.mjs` reads `vercel.json` and applies its headers, so the CSP is exercised before deploy; a test asserts no console CSP violations and all 4 fonts load under it.

## Sources

### Primary (HIGH confidence)
- Prototype build and test runs, 2026-12-15 (Astro 7.5.1, Node 22.23.5, Chromium 158.0.8127.88 via playwright-core 1.63.0): build output, CSS minification result, scroll probe, 12 e2e tests, unit test, check-dist positive/negative runs, transfer measurement, axe results, screenshots.
- `node_modules/astro` shipped source/types: `components/Font.astro`, `dist/assets/fonts/core/filter-preloads.js`, `dist/assets/fonts/providers/local.d.ts`, `dist/assets/fonts/types.d.ts`, `dist/types/public/config.d.ts` (font options, `security.csp` at lines 743-782).
- `@vercel/frameworks@3.35.2` Astro preset, `@vercel/build-utils@15.14.0` `NODE_VERSIONS`, `@vercel/routing-utils@6.6.2` header transform (installed and executed).
- `simple-icons@16.41.0` `icons/whatsapp.svg` and `LICENSE.md` (CC0 1.0).
- Project files read: `01-CONTEXT.md`, `01-UI-SPEC.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`, `PROJECT.md`, `.claude/CLAUDE.md`, `research/ARCHITECTURE.md` (WhatsApp section), `research/PITFALLS.md` (1-3, 18), milanes-propuestas `brand.md`, `tmpl_style.css`, `body.propuesta.html`, font directory listing.
- npm registry (`npm view`, 2026-12-15): versions and `time.created` listed above.

### Secondary (MEDIUM confidence)
- Vercel behaviour not directly verifiable (docs blocked): framework preset and Node majors come from Vercel's own npm packages, which reflect the tooling at their publish date.

### Tertiary (LOW confidence)
- Items in the Assumptions Log (A1-A11), notably Vercel Deployment Protection defaults, Vercel Node patch level, browser support percentages for scroll-driven animations, and Cuban reachability.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH, installed, built and measured; MEDIUM on package legitimacy (all SUS by recency/downloads signals only, mitigated by pins and a checkpoint).
- Architecture: HIGH, every structural claim (sticky, fonts, preloads, scroll effect, gates) was exercised in a real browser.
- Pitfalls: HIGH for the minifier trap, gradient/axe gap and sticky/overflow; MEDIUM for Vercel-side pitfalls (docs unreachable).
- Vercel deploy and Cuba reachability: LOW to MEDIUM by necessity (human checkpoint).

**Research date:** 2026-12-15
**Valid until:** 2026-12-22 for Astro/Vite specifics (7.5.2 just landed; re-check the lightningcss merge behaviour if the Astro or Vite version changes), 30 days for the rest.
