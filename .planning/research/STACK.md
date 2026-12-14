# Stack Research

**Domain:** Spanish-language lead-gen landing page (Cuba / La Habana), single conversion = WhatsApp click-to-chat, static, deployed on Vercel, slow/expensive mobile connections
**Researched:** 2026-12-14
**Confidence:** HIGH on framework, fonts, images (measured here with real builds); MEDIUM on WhatsApp link format and analytics options (vendor docs unreachable from this session, relied on search snippets); LOW on anything about Vercel plan pricing and Cuba reachability (flagged below)

## How to read the confidence tags

- **HIGH (measured):** I installed the package at the stated version and built/measured it in this session, or read its shipped type definitions.
- **MEDIUM:** Multiple web search results agree, but the vendor doc page itself could not be fetched (docs.astro.build, vercel.com, umami.is, faq.whatsapp.com were all outside the session's allowed network domains).
- **LOW:** Single/conflicting source, or not verified. Never treat as authoritative; each one has a "verify before relying" note.

## Recommendation in one paragraph

Build with **Astro 7.5.1** in pure static mode (no adapter, no UI framework, zero client JS except one ~10-line click-tracking script), hand-written **plain CSS** carrying the brand tokens, **self-hosted WOFF2 fonts subsetted from the supplied TTFs** and loaded through **Astro's built-in Fonts API** (stable since Astro 6), images processed at build time by Astro's `<Picture>` + `sharp` into AVIF/WebP/JPEG `srcset`, a **`https://wa.me/<number>?text=<encoded>`** link on every CTA, and **Vercel Web Analytics** (`track('whatsapp_click', …)`) for click counting, with **Umami Cloud** as the no-plan-dependency fallback. Total transfer for the first screen should land well under 150 KB (HTML ~2-6 KB gz, 2-3 preloaded fonts ~30-45 KB, one hero image ~20-40 KB AVIF).

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended | Confidence |
|------------|---------|---------|-----------------|------------|
| Astro | 7.5.1 (`npm view astro version`, modified 2026-12-11) | Static site generator | Ships **0 scripts** for a content page (measured: test page = 6.3 KB HTML / 1.5 KB gz, `grep -c "<script"` = 0). Built-in image pipeline (sharp, AVIF/WebP/srcset), built-in Fonts API with local provider + auto-generated metric-matched fallbacks + selective preload. Vercel auto-detects it; static output needs no adapter. Requires Node >=22.23.4. | HIGH |
| sharp | 0.35.6 (pulled in by Astro; Node >=20.9) | Build-time image encoding (AVIF/WebP/JPEG) | Astro's default image service. All encoding happens at build, so zero runtime cost and no Vercel Image Optimization quota. Do not add it explicitly unless pinning is needed. | HIGH |
| Plain CSS (one `global.css` + Astro scoped `<style>`) | n/a | Styling + brand tokens | Page is ~8 sections; brand is 8 colors + 4 fonts. CSS custom properties for tokens (`--midnight:#0A1628`, `--teal:#1A6B5A`, `--sage:#7CB69A`, `--copper:#C87941`, `--cream:#EDE4D8`, `--warm:#F5F0EB`, `--ink-2:#4A5568`, `--hairline:#C9D6CE`) map 1:1 to `brand.md`. Astro inlines stylesheets under 4 KB and otherwise emits one hashed CSS file. | HIGH |
| Astro Fonts API (`fonts` config + `<Font />` + `fontProviders.local()`) | built into Astro 7.5.1 (introduced 6.0.0, not under `experimental`) | Self-hosted font loading | Reads local WOFF2 files, emits `@font-face` with `font-display`, hashes files into `/_astro/fonts/`, generates size-adjusted fallback faces (verified output: `size-adjust`, `ascent-override`, `descent-override` on "Arial"/"Courier New" fallbacks) to cut layout shift, and `preload` can be filtered by weight/style so only critical faces are preloaded. | HIGH |
| TypeScript | **^6.0** (6.0.3 is latest 6.x) | Type-checking `.astro` files | `@astrojs/check@0.9.12` has peer `typescript ^5 || ^6`. `npm view typescript version` returns 7.0.2, but **do not install 7.x** because the Astro check tooling does not accept it. Optional for a page this small. | HIGH |
| Vercel (static hosting) | n/a | Hosting/CDN | User constraint. Static output, custom headers via `vercel.json`. See Vercel caveats below (plan + Cuba reachability). | n/a |

### Supporting Libraries

| Library | Version | Purpose | When to Use | Confidence |
|---------|---------|---------|-------------|------------|
| `@vercel/analytics` | 2.0.1 (modified 2026-12-03, MIT) | Page views + custom `whatsapp_click` events | Primary analytics. Ships `@vercel/analytics/astro` component (`<Analytics />`) and `track(name, props)`. Script is served from the site's own path `/_vercel/insights/script.js` (confirmed string in package), so no third-party DNS/TLS hop for Cuban visitors and fewer ad-blocker losses. **Custom events require a paid Vercel plan** (see caveat). | HIGH (package), MEDIUM (plan gating) |
| `subset-font` (dev-only, run once offline) | 2.10.0 (HarfBuzz WASM, no Python needed) | TTF -> subsetted WOFF2 | One-off script to turn the 7 needed TTFs into Spanish-Latin WOFF2 (measured sizes below). Keep the script in `scripts/subset-fonts.mjs`; commit the resulting `.woff2` files to `src/assets/fonts/`. Not part of the runtime build, so no build-time risk. | HIGH |
| `@lhci/cli` (Lighthouse CI) | 0.17.0 (bundles lighthouse 13.8.0) | Performance budget gate | Run on the preview deploy with mobile throttling + a `resource-summary:total:size` budget (suggest <= 250 KB transferred, <= 0 KB third-party JS besides analytics). Optional but cheap insurance for the "fast in Cuba" requirement. | MEDIUM |
| `@astrojs/check` | 0.9.12 | `astro check` in CI | Optional. Only if TypeScript is used. | HIGH |
| `@astrojs/sitemap` | 3.7.8 | sitemap.xml | **Skip** for a single-page site; hand-write `public/robots.txt` and a 1-URL `sitemap.xml` if wanted. | HIGH |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| Node 22.x (>=22.23.4) | Runtime for Astro 7 | `engines.node` is `>=22.23.4` on astro@7.5.1. Set the Vercel project Node version to 22.x (or newer if offered) and add `"engines": {"node": ">=22.23.4"}` to package.json. **Not verified** that Vercel's current 22.x image is >= 22.23.4; check the first build log. |
| `astro dev` / `astro build` / `astro preview` | Local loop | Build test here: 10 optimized image variants in ~2.5 s, full build ~3 s. |
| Chrome DevTools "Slow 3G" + CPU 4x slowdown, or WebPageTest | Realistic Cuba profile | Test with throttling, not Wi-Fi. |

## Fonts: exact plan (HIGH, measured)

**Do NOT use** the skill's `assets/fonts.css`: it is **447 KB** of base64-inlined fonts for PDF generation (15 `@font-face` rules). Pasting it into a web page would cost more than the entire page budget.

**What the supplied TTFs actually are** (inspected with fontTools): 12 files, all **static** (no `fvar`, no variable axes), only Regular/Bold (+Italic) per family, Unica One Regular only. Consequences:

- Available weights are **Fraunces 400/700 (+400i, 700i), Inter 400/700 (+italic), JetBrains Mono 400/700 (+italic), Unica One 400**. The `fonts.css` declares 300/500/600 faces, but no TTF for those exists locally. The design must stick to 400 and 700 (or the user supplies variable fonts). If CSS asks for `font-weight:600` with only 400/700 loaded, the browser silently picks 700.
- **Fraunces, Inter and Unica One lack the `→` glyph** (JetBrains Mono has it). Do not use `→` in Fraunces/Inter text; use an inline SVG arrow or CSS. All of á é í ó ú ñ ü Á É Í Ó Ú Ñ Ü ¿ ¡ « » — – ’ “ ” … € · are present in all four families (checked), so Spanish copy is safe.

**Measured WOFF2 subset sizes** (`subset-font`, wide Latin subset U+0020-024F + typographic punctuation; originals total 1,326,564 B TTF):

| Face | TTF | WOFF2 wide-Latin | WOFF2 tight (ASCII + Spanish accents + `¿¡·–—’“”…°`) |
|------|-----|------------------|------------------------------------------------------|
| Fraunces Regular | 36 KB | 16.6 KB | 11.9 KB |
| Fraunces Italic (accent words, teal italic) | 47 KB | 20.6 KB | 15.0 KB |
| Fraunces Bold | 36 KB | 16.7 KB | n/m |
| Inter Regular | 66 KB | 17.3 KB | 13.9 KB |
| Inter Bold | 67 KB | 18.0 KB | n/m |
| JetBrains Mono Regular | 270 KB | 37.6 KB | 29.1 KB |
| Unica One Regular | 72 KB | 16.1 KB | n/m |

**Prescriptive rules:**

1. Ship **7 faces max**: Fraunces 400, 400 italic, 700; Inter 400, 700; JetBrains Mono 400; Unica One 400 = ~143 KB wide-Latin (~120 KB with tight subset) *on disk*, but only what the page actually renders is downloaded.
2. **Preload only the above-the-fold faces**: Fraunces 400 (hero title) and Inter 400 (body). Use `<Font cssVariable="--font-fraunces" preload={[{ weight: 400, style: 'normal' }]} />`. Verified in `filter-preloads.js`: `preload` accepts `true` or an array filtered by `weight`/`style`/`subset`; `preload` (bare) preloads *every* variant, which I observed emitting 3 Fraunces preloads (wasteful on a slow link).
3. **Unica One is only the "MILANÉS" wordmark and "M|S" monogram.** Convert those two to **inline SVG outlines** (export paths from the TTF) and drop the Unica One font entirely: saves 16 KB and a request, and makes the logo render before any font loads.
4. **JetBrains Mono is the heaviest** (eyebrows/labels only). Use the tight subset (29 KB) and do not preload it; `font-display: swap` is fine for tiny uppercase labels.
5. Keep `font-display: swap` (Astro's default) with the auto-generated fallback faces. Avoid `font-display: block` (the skill's PDF CSS uses it; on slow links it means invisible text).
6. Add a CI/script check that every character in `src/**/*.astro` is covered by the tight subset (a missing glyph silently falls back to the system font).

Config shape (verified building against 7.5.1):

```js
// astro.config.mjs
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://<dominio-final>',
  image: { layout: 'constrained', responsiveStyles: true },
  fonts: [
    { name: 'Fraunces', cssVariable: '--font-fraunces', provider: fontProviders.local(),
      fallbacks: ['Georgia', 'serif'],
      options: { variants: [
        { src: ['./src/assets/fonts/fraunces-400.woff2'],        weight: 400, style: 'normal' },
        { src: ['./src/assets/fonts/fraunces-400-italic.woff2'], weight: 400, style: 'italic' },
        { src: ['./src/assets/fonts/fraunces-700.woff2'],        weight: 700, style: 'normal' } ] } },
    { name: 'Inter', cssVariable: '--font-inter', provider: fontProviders.local(),
      fallbacks: ['Arial', 'sans-serif'],
      options: { variants: [
        { src: ['./src/assets/fonts/inter-400.woff2'], weight: 400, style: 'normal' },
        { src: ['./src/assets/fonts/inter-700.woff2'], weight: 700, style: 'normal' } ] } },
    { name: 'JetBrains Mono', cssVariable: '--font-mono', provider: fontProviders.local(),
      fallbacks: ['monospace'],
      options: { variants: [{ src: ['./src/assets/fonts/jbmono-400.woff2'], weight: 400, style: 'normal' }] } },
  ],
});
```

Keep fonts in `src/assets/fonts/`, **not** `public/` (Astro docs in the shipped types warn that `public/` causes duplicate output copies).

## Images: exact plan (HIGH on mechanism; sizes below use a synthetic test image, so real photo savings still need measuring)

- Use Astro **`<Picture>`** from `astro:assets` with `formats={['avif','webp']}`, explicit `widths`, and a correct `sizes`. Verified output: `<picture>` with an AVIF `<source srcset>` (w descriptors), a WebP `<source>`, and a JPEG `<img srcset>` fallback with `width`/`height` attributes (no layout shift) and `decoding="async"`.
- **Hero/LCP image:** `loading="eager" fetchpriority="high"`; **everything else** default lazy. Only one eager image on the page.
- Widths: `[480, 800, 1200]` is enough for a mobile-first page (phones in Cuba are mostly 360-412 px CSS width; 2x DPR means 480-800 px source). Do not generate 2048+ variants. Set `image.breakpoints` only if using `layout` responsive images.
- Quality: Astro's defaults are acceptable; override per image (`quality={55}` AVIF / `65` WebP) for photos and eyeball. Target **<= 40 KB for the hero AVIF at 800 w, <= 25 KB for each gallery thumb**.
- **Input discipline matters more than the encoder:** the user will supply phone photos (3-12 MB). Put originals in `src/assets/` (never `public/`), crop to the final aspect ratio before encoding, and cap the page at roughly 6 images above-the-fold-plus-gallery. Consider facade/product photos with a flat, clean background (they compress 2-3x better than cluttered install photos).
- Gotcha observed: `<Picture>`'s `<img src>` fallback points to the **full-size original** encoded as JPEG (1 MB in my test). Modern browsers use `srcset` and never fetch it, but it still ships to the CDN. Pre-resize inputs to <= 1600 px long edge before committing so the fallback is small.
- Testimonial avatars / small marks: use `<Image>` with fixed `width/height` and `formats` default (WebP), or inline SVG. Illustrations/icons: inline SVG, no icon font, no icon library.
- Do **not** use `@astrojs/vercel` image service or Vercel Image Optimization: runtime transforms add latency and count against plan quotas; build-time sharp is free and cacheable.

## WhatsApp link (MEDIUM; official FAQ page not fetchable, confirmed by search summary of faq.whatsapp.com plus several vendor guides)

Format: `https://wa.me/<number>?text=<urlencoded text>`

- `<number>` = full international number, **digits only**: no `+`, no spaces, no dashes, no brackets, no leading zeros. Cuba country code is 53, so a mobile looks like `53` + 8 digits (e.g. `535XXXXXXX`). **The WhatsApp number is still pending from the user**; the commercial numbers in `brand.md` (+53 5600 0291 / +53 5505 4254) are the Director's contact numbers, not confirmed as the WhatsApp line. Do not hardcode them.
- `text` must be percent-encoded (spaces `%20`, newline `%0A`, `¿` = `%C2%BF`, accents as UTF-8). Generate with `encodeURIComponent()` at **build time** in the Astro frontmatter, never hand-encode.
- Prefilled text only populates the composer; the user still taps send. One vendor source cites ~140 characters as a Meta limit for prefilled text in short-link/QR tooling; **unverified for plain wa.me**, so keep messages under ~140 chars anyway.
- Without a number, `https://wa.me/?text=...` lets the visitor pick a contact (not useful here).
- Legacy equivalent: `https://api.whatsapp.com/send?phone=<number>&text=<text>`. Keep as a documented fallback only.

Prescriptive pattern (also solves attribution without any analytics):

```astro
---
const WA = import.meta.env.PUBLIC_WA_NUMBER; // digits only, e.g. "535XXXXXXX"
const wa = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
---
<a href={wa('Hola, vi su web. Quiero respaldo eléctrico para mi casa pequeña.')}
   data-wa="hero" rel="noopener" >Escríbenos por WhatsApp</a>
```

- Use **a different prefilled message per CTA/need** ("casa pequeña", "casa con split", "negocio", "compro desde el exterior para mi familia"). It pre-qualifies the lead for Milanés Soluciones *and* gives analytics-independent attribution: the first message in WhatsApp already says which button was used. Optionally add a short tag like `[web]` at the end so web leads are countable in WhatsApp Business itself.
- Show the number as visible text near the footer CTA too (copyable), for visitors whose browser/in-app webview does not hand off to WhatsApp.
- Use a real `<a>` (not a JS button) so the link works with JS disabled and in lightweight in-app browsers. A floating mobile CTA is plain CSS `position: sticky/fixed`, no JS.
- **Unverified:** whether `wa.me` resolves quickly from Cuban networks. Test from a Cuban connection before launch (the user's contacts can do this).

## Analytics for WhatsApp clicks

Requirement: count clicks on WhatsApp CTAs, privacy-friendly (no cookies/banner), works on Vercel, tiny.

| Option | Verdict | Why |
|--------|---------|-----|
| **Vercel Web Analytics** (`@vercel/analytics@2.0.1` + `<Analytics />` from `@vercel/analytics/astro` + `track('whatsapp_click', { cta })`) | **Primary** | First-party path (`/_vercel/insights/script.js`), no extra origin for slow links, official Astro component, same dashboard as hosting. **Custom events are a paid-plan feature** (search results for Vercel's `track()` docs: Pro/Enterprise only; Hobby gets page views only). Included-event allowances and prices conflict between pages (50k vs 100k vs 2.5k/25k old figures): **LOW confidence on numbers, verify on the pricing page.** A landing page will not approach any of those limits. |
| **Umami Cloud** (script tag + `data-umami-event="whatsapp_click"` attribute on each link) | **Fallback if the site stays on Hobby or the user wants a separate dashboard** | Declarative: no custom JS, attribute on the `<a>`; event name max 50 chars; `data-umami-event-*` adds properties (docs via search snippets). Free Hobby tier is ~100K events/month, 6-month retention, 1 site (several sources; one disagrees on site count). Third-party origin = one extra DNS+TLS handshake on slow links. Cookie-less claim not confirmed from an official page: verify. |
| Plausible (cloud or self-host) | Reasonable but not chosen | Script ~1-2.6 KB (conflicting measurements), custom events + outbound link tracking supported, but paid from the start and pricing figures conflicted across sources (LOW). Self-hosting needs a server: wrong tradeoff for a one-page site. |
| Cloudflare Web Analytics, GoatCounter, Simple Analytics, Counterscale | Not chosen | Cloudflare WA has no custom event for link clicks as far as known (not verified). GoatCounter's free tier is for non-commercial use (not verified here). Others add cost/ops for no benefit. |
| Google Analytics / GTM / Meta Pixel | **Do not use** | 50-150 KB+ of third-party JS, cookies/consent burden, large slow-link penalty, no need for it. (Meta Pixel only becomes relevant if the user later runs Facebook/Instagram ads; defer.) |

Implementation (HIGH on mechanism; ~10 lines, delegated listener, one script for the whole page):

```astro
<Analytics />  <!-- from '@vercel/analytics/astro' -->
<script>
  import { track } from '@vercel/analytics';
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[data-wa]');
    if (a) track('whatsapp_click', { cta: a.dataset.wa });
  });
</script>
```

Always remember what this measures: **click intent**, not conversations. The true success metric (conversations started) is only visible inside WhatsApp Business; use the distinct prefilled texts above to reconcile. Keep event property cardinality low (`hero`, `sticky`, `need-casa`, `need-negocio`, `exterior`, `footer`).

## Installation

```bash
# Core
npm create astro@latest -- --template minimal --no-install   # or scaffold manually
npm install astro@7.5.1

# Analytics (Vercel primary)
npm install @vercel/analytics@2.0.1

# Dev dependencies (all optional)
npm install -D subset-font@2.10.0 @lhci/cli@0.17.0
npm install -D typescript@^6 @astrojs/check@0.9.12   # only if using TS; NOT typescript@7
```

`vercel.json` (static caching; Astro hashes everything under `/_astro/`):

```json
{
  "headers": [
    { "source": "/_astro/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] }
  ]
}
```

No `@astrojs/vercel` adapter is needed for `output: 'static'` (Vercel detects Astro; adapter 12.0.1 exists, peer `astro ^7` if ever needed for SSR). Compression (brotli/gzip) is applied by Vercel's CDN; I did not verify this in-session, so confirm `content-encoding` on the preview deploy.

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| Astro 7.5.1 | **Plain HTML/CSS (no build)** | Viable and the absolute lightest. Loses the image pipeline (you would hand-run sharp/squoosh for every photo and hand-write `<picture>`/`srcset`), font subsetting integration, and templating for repeated cards/testimonials. Choose only if the page will be written once and never touched; the user will deliver photos/testimonials late, so a pipeline pays off. |
| Astro 7.5.1 | **Eleventy 3.1.8 + `@11ty/eleventy-img` 7.1.1** | Also zero client JS and excellent image plugin. Pick it if the team strongly prefers Nunjucks/Liquid templates. No built-in font handling (preload, fallback metrics are manual), more glue config; Astro covers the whole need with fewer parts. |
| Astro 7.5.1 | **Next.js 16.5.1 static export** | **Measured:** a one-heading, one-link `output:'export'` page loads **~176 KB gzip of JS** (React runtime + Next client) and hydrates for no reason. Wrong for a no-interaction page on slow links. Choose only if a later phase adds a dynamic app (quoting tool, dashboard) on the same codebase. |
| Plain CSS | Tailwind 4.3.5 (`@tailwindcss/vite`) | Fine and also tiny at output, but adds a toolchain for ~8 sections with a fixed 8-color/4-font brand. Plain CSS variables keep brand parity with the proposal kit and are easier for a non-frontend maintainer. |
| Astro Fonts API + local WOFF2 | `@fontsource/inter` (5.3.2) etc. | Fontsource supplies Inter/Fraunces/JetBrains Mono via npm, but the brand fonts here are the *supplied* TTFs (Unica One especially); Fontsource's variable/multi-subset files are larger than the tight Spanish subset. Use only if the user cannot provide/license the TTFs for web use. |
| `<Picture>` build-time | Cloudinary/imgix/Vercel Image Optimization | Adds a runtime dependency, extra origin/handshake, quota/billing. No benefit for ~10 static images. |
| Vercel Web Analytics | Umami Cloud | See table above: use if custom events are unavailable on the user's Vercel plan. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| `fonts.css` from the milanes-propuestas skill | 447 KB, base64-inlined, `font-display:block`, declares weights (300/500/600) with no matching TTF | Subsetted WOFF2 via Astro Fonts API |
| Google Fonts / Fontsource CDN / any font CDN | Extra origin + handshake on slow links; privacy; brand fonts are supplied locally anyway | Self-hosted WOFF2 |
| Raw TTFs on the web | 1.3 MB for 12 files; TTF is uncompressed | WOFF2 subsets (~120-143 KB on disk, ~45 KB actually fetched above the fold) |
| `typescript@7.x` | `@astrojs/check` peer is `^5 || ^6` | `typescript@^6` or no TS |
| React/Vue/Svelte islands, carousels, lightbox/slider libs, animation libs (GSAP, Framer Motion), icon libraries, jQuery | Every KB of JS costs parse time on low-end phones plus bytes on expensive data | CSS only: `scroll-snap` for galleries, CSS transitions, inline SVG icons, `<details>` for FAQ |
| Google Analytics / GTM / Meta Pixel / Hotjar / chat widgets | 50-300 KB of third-party JS, cookie-consent burden | Vercel Web Analytics or Umami |
| Autoplay/background video, embedded YouTube/Instagram | Hundreds of KB to MBs; expensive data in Cuba | Static photos; if video is essential, `poster` image + tap-to-play with `preload="none"`, hosted <= 1 MB |
| Embedded WhatsApp widget/floating-chat plugins | Third-party JS for something an `<a href>` does | Plain `wa.me` link, sticky CSS button |
| Vercel Image Optimization / `@astrojs/vercel` image service | Runtime transform, quota, latency | Build-time sharp |
| Hand-encoded `wa.me` text | Easy to break accents/`¿` | `encodeURIComponent()` in frontmatter |
| Putting the WhatsApp number in the repo history unreviewed | It is public anyway, but keep it as one env/config constant so it can change in one place | `PUBLIC_WA_NUMBER` env var or `src/config.ts` |

## Stack Patterns by Variant

**If the user is on Vercel Hobby:**
- Vercel's published terms (search-confirmed, MEDIUM) restrict Hobby to non-commercial personal use; a company lead-gen page is commercial. Plan for **Pro** (price not verified here). That also unlocks Web Analytics custom events. If they insist on Hobby, use Umami Cloud for events and accept the terms risk knowingly.

**If photos arrive late / change often:**
- Keep `<Picture>` calls wrapped in one `Photo.astro` component that takes an imported asset + alt + `sizes` preset (`hero`, `card`, `thumb`), so adding a photo is a one-line change and every image automatically gets AVIF/WebP/srcset.

**If Vercel turns out to be unreachable or slow from Cuba (see risk below):**
- The Astro `dist/` is host-agnostic static files. Move to Cloudflare Pages or Netlify without code changes; only analytics (Vercel-specific) would swap to Umami.

## Risks to validate early (carry into roadmap)

1. **Reachability from Cuba (LOW, unverified).** A web search found *no evidence* Vercel blocks Cuban visitors by default; Vercel publishes an *optional* firewall template that blocks OFAC-sanctioned countries (including Cuba), and academic studies show CDN geoblocking of Cuba is common. One third-party tracker lists Vercel/Cuba status as "Unknown". Action: before committing to launch, load a preview deploy and the final domain from a real Cuban mobile connection (ask the user/client), and make sure no OFAC firewall rule is enabled on the project. Use a **custom domain** (e.g. a subdomain of the company's `milanestech.com` is plausible but unconfirmed) rather than only `*.vercel.app`.
2. **Vercel Hobby = non-commercial** (MEDIUM, see above). Decide plan before launch.
3. **Source-photo weight** is the biggest uncontrolled variable; set an image budget (<= 6 images on first load path, hero <= 40 KB) and enforce it in review/Lighthouse CI.
4. **WhatsApp number, photos, testimonials, warranty and payment text are still pending** from the user; stack choices do not block on them, but `PUBLIC_WA_NUMBER` must exist before any CTA is final.
5. **OG image for link previews:** the page will be shared *inside WhatsApp* by family abroad. Provide a pre-made `og:image` (1200x630, JPEG, keep well under ~300 KB; the size guidance is from general experience and not verified here) plus `og:title`/`og:description` in Spanish, otherwise shared links look bare.

## Version Compatibility

| Package | Compatible With | Notes |
|---------|-----------------|-------|
| astro@7.5.1 | Node >=22.23.4, vite ^8.4.2 (bundled), sharp ^0.35.4 (bundled) | `npm view` confirmed. `@astrojs/markdown-remark` is an optional peer; not needed (no Markdown). |
| @astrojs/check@0.9.12 | typescript ^5 or ^6 | Do not use typescript 7.0.2. |
| @astrojs/vercel@12.0.1 | astro ^7.0.0 | Only for SSR/ISR; not needed for static. |
| @vercel/analytics@2.0.1 | astro (via `@vercel/analytics/astro`) | Optional framework peers (react/next/vue...) are not required for the Astro entry; install produced no peer errors. |
| @lhci/cli@0.17.0 | lighthouse 13.8.0 | Pinned dependency. |
| subset-font@2.10.0 | Node (WASM, no native deps) | Worked on Node 22.23.5 here. |

## Sources

- npm registry (`npm view`, 2026-12-14): astro 7.5.1, sharp 0.35.6, @vercel/analytics 2.0.1, @astrojs/vercel 12.0.1, @astrojs/check 0.9.12, @astrojs/sitemap 3.7.8, @lhci/cli 0.17.0, lighthouse 13.8.0, subset-font 2.10.0, next 16.5.1, @11ty/eleventy 3.1.8, @11ty/eleventy-img 7.1.1, tailwindcss 4.3.5, typescript 7.0.2 (latest) / 6.0.3 (6.x) - HIGH
- Local builds in session scratchpad: Astro 7.5.1 static build with local fonts + `<Picture>` (output HTML inspected, 0 `<script>`), Next 16.5.1 `output:'export'` hello-world (~176 KB gz JS referenced by index.html), `subset-font` WOFF2 sizes, fontTools glyph/axis inspection of the supplied TTFs - HIGH (measured; image savings used a synthetic image)
- Astro 7.5.1 shipped type definitions/source (`dist/types/public/config.d.ts` fonts + image options, `dist/assets/fonts/providers/local.d.ts`, `dist/assets/fonts/core/filter-preloads.js`, `components/Font.astro`) - HIGH
- `@vercel/analytics@2.0.1` package contents (`astro/index.astro`, `track()` implementation, `/_vercel/insights/script.js` path) - HIGH
- WebSearch (cross-checked across results, vendor pages themselves not fetchable from this session): faq.whatsapp.com click-to-chat FAQ (wa.me format, digits-only number, `?text=` URL-encoded), Vercel `track()`/limits/pricing pages (custom events Pro+; numbers conflicting), Vercel fair-use guidelines / Hobby plan page / Terms (Hobby non-commercial), Vercel Firewall "Block OFAC-sanctioned countries" template, Censored Planet and IMC'18 geoblocking papers, Umami docs (`data-umami-event`, 50-char name limit) and pricing roundups (Hobby ~100K events), Plausible docs/roundups - MEDIUM where multiple results agree, LOW where only one source or conflicting (explicitly marked inline)
- **Not reachable from this session** (DNS not in allowed network domains): docs.astro.build, vercel.com, faq.whatsapp.com, umami.is. Anything attributed to those sites above came via search-result summaries. If you want those claims upgraded to HIGH, allow those hosts and re-run.

---
*Stack research for: Spanish lead-gen landing page, Cuba, WhatsApp click-to-chat, static on Vercel*
*Researched: 2026-12-14*
