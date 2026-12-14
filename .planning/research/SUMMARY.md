# Project Research Summary

**Project:** Landing de respaldo eléctrico, Milanés Soluciones (Spanish-language, Cuba / La Habana)
**Domain:** Single-page lead-generation site for selling and installing all-in-one battery backup units (inverter + battery, no panels), converting only through a WhatsApp click-to-chat link
**Researched:** 2026-12-14
**Confidence:** MEDIUM overall (HIGH on framework and build mechanics; LOW on Cuba reachability and on every equipment spec number)

## Executive Summary

This is a static, content-only lead page. Its only job is to get a visitor to tap a prefilled WhatsApp link. Experts build this kind of page as a static generator output with no client framework, zero third-party origins, self-hosted fonts, build-time-optimized images, and WhatsApp links generated from one number constant. The research converges on Astro 7.5.1 in pure static mode, plain CSS, and a `wa.me` link on every CTA. The four researchers agree on this architecture; they differ mainly on analytics and on some performance budgets (listed below).

The three things that can sink this project are not technical. First, **reachability from Cuba is unverified**: no source names Vercel or Cuba either way, and a real test from ETECSA mobile and a Havana home connection must be a launch gate. Second, **the equipment claims are not yet trustworthy**: every spec number in FEATURES.md came from search digests, because manufacturer hosts were blocked, so none has been read from a datasheet. Third, **the "6 kW / 15 kW" labels are unresolved**: only MUST (HBP series) and SRNE (EOT/EOH) were found to be true all-in-one units with integrated batteries, and no 15 kW all-in-one was found among the six brands. The owner must say what each number measures (power or energy) and which model is sold before any figure appears on the page.

The recommended approach: build a static Astro site where every number, WhatsApp number, price-free claim, warranty, payment term and testimonial comes from a validated content file. A build-time check fails production if a figure lacks a source, a testimonial lacks consent, or the WhatsApp number is missing or invalid. Sections whose owner material has not arrived are hidden, not filled with placeholders. Attribution rides in the prefilled message text (a `Ref:` tag), which works without any analytics script.

## Key Findings

### Recommended Stack (STACK.md)

Astro 7.5.1 in `output: 'static'` with no adapter and no UI framework. Measured: a test page shipped 0 `<script>` tags, and a Next.js static export of hello-world shipped about 176 KB gzip of JS, which is why Next was rejected. Plain CSS with brand tokens, self-hosted WOFF2 fonts loaded through Astro's Fonts API, images through `<Picture>` with build-time sharp (AVIF/WebP/JPEG srcset), and `https://wa.me/<number>?text=<encoded>` links built with `encodeURIComponent` at build time.

**Core technologies:**
- **Astro 7.5.1** (HIGH, measured): static generator with near-zero JS and a built-in image and font pipeline.
- **sharp 0.35.x** (HIGH): build-time image encoding, no runtime image cost.
- **Plain CSS with custom properties** (HIGH): the brand is 8 colors and 4 fonts; no Tailwind needed.
- **Astro Fonts API with `fontProviders.local()`** (HIGH, measured): emits `@font-face`, size-adjusted fallbacks, and filtered preloads.
- **TypeScript ^6** (HIGH) optional; do not use TypeScript 7 with the Astro check tooling.
- **Vercel static hosting** (user constraint; plan and reachability caveats below).

**Fonts (measured, HIGH):** the supplied TTFs are all static, with only 400/700 weights (plus italics); the milanes-propuestas `fonts.css` (447 KB base64, `font-display:block`, declares 300/500/600 faces with no matching files) must not be used on the web. Subsetted WOFF2 totals roughly 120-143 KB on disk, with only the above-the-fold faces preloaded. Fraunces, Inter and Unica One lack the `→` glyph; avoid it in those faces.

**Analytics (see disagreement below):** Vercel Web Analytics with `track('whatsapp_click', …)` is the STACK pick, but custom events are a paid-plan feature (MEDIUM, plan numbers conflict across sources).

### Expected Features (FEATURES.md)

**Must have (table stakes):**
- Hero with a prefilled WhatsApp CTA, visible above the fold and repeated down the page
- Headline that names the blackout problem in Cuban Spanish, with a one-line solution
- Need-based selector: casa pequeña / casa con split o más carga / negocio (three cards, each with its own prefilled message)
- Plain explanation of "todo en uno" (inverter and battery in one unit, no panels, recharges from the grid when power is on)
- "Qué respalda y qué no" and autonomy explained with a formula (usable kWh / average kW), with examples; only verified figures
- Coverage stated as "Solo La Habana", near the CTA and in the footer
- "Trabajamos con" text list: MUST, InfiniSolar, SRNE, Solis, Felicity Solar, Victron Energy (text, not logos)
- Real social proof only: installation photos, product photos, consented testimonials
- Warranty, payment, and delivery text only as the owner supplies it; placeholders hidden until then
- Short FAQ (6-8 questions); legal name and registered location in the footer
- No prices, no online checkout, no contact form, Spanish only
- Link preview (OG title, description, image) so shared links look right inside WhatsApp
- Minimal click measurement

**Should have (differentiators):**
- Three buyer paths on one page via anchors: "Para mi casa", "Para mi familia en Cuba (compro desde el exterior)", "Para mi negocio", each with its own message and proof
- Abroad block: what data is needed, how payment works from abroad (owner's text only), how installation is confirmed (only if the business really does it)
- Prefilled message carries need and context, pre-qualifying the lead
- Honest "6 kW vs 15 kW" comparison, only with verified figures
- "Ya en La Habana" stock message, only if the owner confirms local stock and lead times
- Business continuity framing for mipymes (critical loads versus total load)

**Defer (v1.1+):**
- Interactive appliance calculator (adds JS; needs verified load and DoD data first)
- Extensive gallery or video (weight budget; video as a link only)
- Separate pages per buyer type (use anchors instead)
- Numeric 6 kW vs 15 kW comparison until the 15 kW model is confirmed

**Anti-features (do not build):** prices of any kind, "desde $X", fake urgency counters, stock photos or AI images, invented testimonials, absolute claims ("respalda toda tu casa", "sin apagones"), brand or model spec sheets, comparisons with named competitors, chat widgets, tracking pixels, embedded maps or video.

### Architecture Approach (ARCHITECTURE.md)

A four-layer static pipeline: content (YAML and images, owner-editable) → pure build logic (`lib/whatsapp.ts`, content filtering, SEO) → Astro components with zero JS by default → browser enhancement (one small vanilla script, optional). Every CTA is a real `<a href>` resolved at build time, so it works with JavaScript disabled or failed. The content layer uses Astro Content Collections with zod schemas that make the build fail on: a figure without a source, a testimonial without consent, an empty alt text, an invalid WhatsApp number in production, or a price field. The section order lives in one `index.astro` file.

**Major components:**
1. **Content collections (YAML plus `src/assets/photos/`)** — the only entry point for text, figures, photos and sources; `status: pendiente` entries are ignored at render time.
2. **`lib/whatsapp.ts` (pure function)** — `buildWaHref({number, text, ref, src?})`, producing `wa.me/<num>?text=<body + Ref tag>`.
3. **`WaButton.astro` (atom)** — renders the `<a>` with `data-wa`, `data-ref`, `data-section`; the only place a WhatsApp link is written.
4. **Section components (about 12)** — hero, problem, needs, abroad, how it works, differentiators, brands, gallery, testimonials, coverage, FAQ, final CTA; each carries its own `ref`.
5. **`StickyWa.astro` and `enhance.js` (optional, under 1.5 KB)** — sticky mobile CTA, click event delegation, `?src=` passthrough.
6. **`SmartImage.astro` (`<Picture>` wrapper)** — AVIF/WebP/JPEG, `sizes`, eager and high-priority only for the hero image.
7. **`Head`/`lib/seo.ts`** — title, description, canonical (needs `site` set), OG tags, JSON-LD `LocalBusiness` without prices or reviews.

**Attribution design:** `Ref: web-need-casa-pequena` (plus optional `· fb` from `?src=`) goes into the prefilled text, so the owner sees the source in WhatsApp Business without any analytics. Clicks are a proxy; conversations are the real metric.

**Section order (WhatsApp-first, mobile-first):** header with small CTA → hero (real photo of installed unit, LCP) → problem → needs (core) → abroad block → how it works → differentiators → brands (text) → gallery → testimonials → coverage → FAQ → final CTA → footer; sticky CTA after the hero.

### Critical Pitfalls (PITFALLS.md)

1. **Unreachable from Cuba (unverified).** The USENIX 2024 study found 546 domains that geoblock Cuban users, often silently or with HTTP 200 block pages. Vercel offers an optional OFAC-country firewall template, and no Vercel statement names Cuba either way. **Prevention:** a real-network test from ETECSA mobile data and a Havana home connection as a blocking launch gate; custom domain; static, portable output; never enable geo-block rules.
2. **Hobby plan for commercial use.** Vercel's fair-use guidelines restrict Hobby to non-commercial use (OFC, verified from summaries). **Prevention:** plan for Vercel Pro or another host before launch; record who holds the account and from where; keep a static export as recovery.
3. **Third-party scripts and fonts.** Google Fonts, GTM/GA4, pixels, embeds and reCAPTCHA add origins that may be blocked or slow. **Prevention:** zero third-party origins on the critical path; self-host fonts; enforce with a CI grep for external hosts.
4. **Brand `fonts.css` reuse** (447 KB base64, `font-display:block`). **Prevention:** WOFF2 subsets, `font-display: swap`, only the above-the-fold faces preloaded, Unica One logotype as SVG.
5. **Overpromised capacity and autonomy.** kW (power) and kWh (energy) get confused; no source gives autonomy hours for a given model. Possibly "15" means kWh, not kW (see Open Questions). **Prevention:** every number in a `claims.yaml` with source, date and model scope; never quote hours as a headline; avoid absolute words; kW and kWh never swapped.
6. **Broken `wa.me` links.** Wrong number format, unencoded text, desktop interstitial, in-app browsers. **Prevention:** one number constant, validated at build (`^53[0-9]{8}$`, Cuban mobile format per sources; to confirm); `encodeURIComponent` on the full message; plain anchors; show the number as visible text; test iOS, Android, desktop and Facebook in-app browser.
7. **Diaspora buyers and scams.** The payer abroad cannot verify delivery, and scam reports around backup equipment are common (SEC). **Prevention:** identity block (legal name, registered address, named director) only as the owner approves; real photos only; "official number" notice; delivery-proof process only if the company delivers it.
8. **Consent and privacy.** Photos carry GPS EXIF and visible addresses; testimonials need explicit consent (Cuban Personal Data Law 149 summarized as protecting image and voice; article text not read). **Prevention:** strip EXIF; crop out addresses and plates; consent register kept outside the repo.
9. **Contrast failures on the midnight palette (CALC).** Teal on midnight 2.84, secondary grey on midnight 2.41, white on WhatsApp green 1.98 (all fail). **Prevention:** sage accent on dark; midnight text on the green CTA (9.14); verify with axe/Lighthouse.
10. **Placeholder leakage.** Pending items (WhatsApp number, photos, testimonials, warranty, payment) must never ship as filler. **Prevention:** build-time check for `TODO`, `XXX`, `lorem`, and invalid numbers; hide unfinished sections.

## Implications for Roadmap

Research supports six phases in roughly this order. The roadmapper may merge or rename them, but the dependencies below are firm.

### Phase 1: Owner inputs, claims contract, hosting decision
**Rationale:** Most blocking facts are owner-supplied and the most expensive mistakes (unsourced figures, wrong plan, no consent record) happen here. Nothing downstream can be finalized without them.
**Delivers:** `claims.yaml` (figure, value, source URL, date checked, model scope); the confirmed WhatsApp number and fallback contact; exact warranty, payment and delivery text, or the decision to hide those sections; confirmed 15 kW model and whether "15" means kW or kWh; decision on Vercel plan and account holder; consent-process template; owner approval of the identity block; spec-verification task that produces `specs.json` from the manufacturer PDFs (MUST HBP33-6048 TLV first).
**Addresses:** content gating, claims contract, hosting and plan decision.
**Avoids:** Pitfalls 2, 8, 10, 14, 15.
**Research flag:** NEEDS owner input and manufacturer datasheet access (specs were never read directly).

### Phase 2: Foundation (static scaffold, tokens, fonts, images, budget)
**Rationale:** Performance and portability are architectural; they are cheap now and expensive to retrofit. The first deploy also starts the Cuba reachability test early.
**Delivers:** Astro 7.5.1 static project on Vercel preview; brand tokens with contrast checked; WOFF2 subsets (Fraunces, Inter, and possibly JetBrains Mono, see disagreement); Unica One logotype as SVG; `<Picture>` pipeline with EXIF stripping; page-weight budget and zero-third-party CI check; `noindex` on previews; first ETECSA-network test on a preview URL.
**Uses:** Astro Fonts API, sharp, subset-font script, Lighthouse CI.
**Avoids:** Pitfalls 1, 3, 4, 5, 9, 11.
**Research flag:** standard patterns; no research needed.

### Phase 3: Core conversion path
**Rationale:** Per ARCHITECTURE.md, this is already a convertible MVP and it proves the link works.
**Delivers:** `lib/whatsapp.ts` and tests; `messages.yaml` with one message per context; `WaButton`; header, hero, needs cards, abroad entry, final CTA; sticky mobile CTA; visible number as text; build fails if the number is invalid in production.
**Implements:** WaButton, buildWaHref, content validation.
**Avoids:** Pitfalls 7, 13, 16, 17.
**Research flag:** standard patterns; test matrix for WhatsApp in-app and desktop behavior is needed, not research.

### Phase 4: Persuasion and explanation sections
**Rationale:** Needs the verified figures from Phase 1 for the capacity, autonomy and comparison blocks; copy can start earlier.
**Delivers:** problem section; "qué respalda y qué no" and autonomy formula with example table (only verified figures; DoD and efficiency labeled "estimado" if unverified); "todo en uno" explainer; abroad block; how-it-works steps; differentiators; brands text strip (no logos, no "distribuidor oficial" unless confirmed); coverage repeated three times; FAQ; footer with legal data.
**Avoids:** Pitfalls 5, 8 (copy sign-off), 13, 16, 21, 22.
**Research flag:** NEEDS research on Cuban consumer-advertising rules (Decreto 167 per summaries, text not read) and on current OFAC rules for payments from abroad (see Gaps). Copy review by a Cuban-Spanish proofreader.

### Phase 5: Trust and social proof
**Rationale:** Depends on owner photos and consented testimonials; the build must still work with any subset (hide what has not arrived).
**Delivers:** gallery of 6-9 real, EXIF-stripped photos with municipio captions; testimonials (only consented, first name and municipio); identity block (legal name, address, named director, official number as the only channel); optional "Cómo evitar estafas" note only if it matches the real process.
**Avoids:** Pitfalls 7, 10, 18.
**Research flag:** consent wording for Cuba (Law 149) needs review; otherwise standard.

### Phase 6: Sharing, SEO, analytics decision, and launch gate
**Rationale:** Link previews are the real discovery channel and are cached aggressively, so they must be right before the first share. The launch gate ties together every blocking test.
**Delivers:** OG tags with absolute image URL (1200x630, under 300 KB as a safety threshold); JSON-LD without prices or reviews; canonical on the custom domain; robots and one-URL sitemap; analytics decision (see disagreement); paste test in WhatsApp and Facebook; throttled Slow 3G and low-end profile; Cuba reachability from ETECSA and Havana home networks (screen capture; OONI if possible); device and in-app browser tests; copy review against the owner's approved text; recovery runbook and static export.
**Avoids:** Pitfalls 1, 2, 6, 12, 18.
**Research flag:** the Cuba reachability test cannot be done by researchers; it needs a person in Havana.

### Phase Ordering Rationale
- Owner inputs and the claims contract come first because figures, number, warranty and hosting plan block every later section.
- Foundation before content, because the fonts, images and third-party rules are expensive to change later.
- The conversion path comes before persuasion, so a convertible page exists early and is testable.
- Trust content comes after the photos and consents arrive, and is designed to be optional.
- Reachability is tested in Phase 2 (early, cheap to act on) and again in Phase 6 (launch gate).

### Research Flags Summary
- **Needs more research or owner input before building:** (a) what "6 kW / 15 kW" means for the sold products (power vs energy; which model); (b) manufacturer datasheets for MUST HBP33-6048 TLV, SRNE EOT/EOH, Solis, Felicity, Victron and InfiniSolar, read directly; (c) Cuba reachability of the chosen host from real Cuban networks; (d) current OFAC rules for payments from abroad to a Cuban private business, and what the page may say; (e) Cuban advertising, warranty and personal-data rules as applied to the copy.
- **Standard patterns (skip research-phase):** Astro static setup, font subsetting, image pipeline, `wa.me` construction, Open Graph tags, contrast fixes, page-weight budgeting.

## Disagreements Between Research Files

These are surfaced, not resolved. The roadmapper or owner should decide.

1. **Analytics tool.** STACK.md recommends Vercel Web Analytics (`@vercel/analytics` 2.0.1, with `track()`), requiring a paid Vercel plan for custom events (MEDIUM, plan numbers conflict). ARCHITECTURE.md recommends Umami Cloud (free tier about 100k events/month, third-party script of about 2-2.5 KB; MEDIUM, vendor claims unconfirmed). PITFALLS.md prefers no analytics script, with the `Ref` tag in the WhatsApp message as the primary attribution, and treats Vercel Analytics as optional. **All three agree that the WhatsApp prefilled `Ref` is the reliable attribution.** Recommended path: launch with `Ref` attribution alone; decide between Vercel Pro and Umami only after the reachability test, since STACK warns that any third-party origin adds a handshake on slow links.

2. **Hosting plan.** STACK.md and PITFALLS.md say Vercel Hobby is for non-commercial use only and Pro is needed (MEDIUM and OFC summaries). ARCHITECTURE.md treats Hobby as sufficient for traffic and only says to "evaluate Pro". Recommended: treat Pro (or another host) as the working assumption, and confirm the terms with the owner.

3. **Fonts.** STACK.md keeps JetBrains Mono (tight subset, about 29 KB, for eyebrows and labels). ARCHITECTURE.md and PITFALLS.md recommend dropping it and using Inter in uppercase with letter-spacing, or the `ui-monospace` stack. Recommended: drop it unless the brand look depends on it; measure first.

4. **Font preloads.** STACK.md preloads Fraunces 400 and Inter 400. PITFALLS.md says one or two faces above the fold. Compatible; choose the smaller set if the hero title is Fraunces.

5. **Performance budget.** STACK.md targets under 150 KB for the first screen (HTML plus fonts plus hero) and suggests a 250 KB Lighthouse budget. ARCHITECTURE.md targets 200 KB transferred for the first mobile load and 5 KB JS excluding analytics. PITFALLS.md suggests 300-500 KB as a starting point. Recommended: adopt the tighter STACK/ARCHITECTURE figure (about 200 KB first load, JS near zero) and revisit once real photos exist; all three are labeled as targets, not sourced limits.

6. **Image widths and hero size.** STACK.md uses widths [480, 800, 1200] and a hero under 40 KB AVIF. ARCHITECTURE.md uses [400, 800, 1200] and a hero of 60-80 KB. PITFALLS.md says hero 40-80 KB. Recommended: start with STACK's widths and the 40 KB target, and measure with real photos.

7. **Section placement of the abroad block.** ARCHITECTURE.md puts it right after needs (position 4). FEATURES.md treats it as a differentiator without an explicit position. PITFALLS.md notes that a separate short block avoids confusing the payer. Compatible; follow ARCHITECTURE.

## Open Questions (blockers for content and claims)

1. **What does "6 kW / 15 kW" mean?** Power (kW) or energy (kWh)? PITFALLS.md found MUST's HBP1800 all-in-one family listed at 1.2-10 kW inverter power and 1,280-15,360 Wh battery, so "15" may be battery kWh rather than a power rating. FEATURES.md found no 15 kW all-in-one among the six brands: Victron Quattro 48/15000 is 15 kVA (12 kW continuous) with a separate battery, and SRNE EOH tops out at 10 kW. **The owner must name the exact models sold for each class.**
2. **MUST HBP33-6048 TLV (the user's anchor model):** sourced values (MEDIUM, search digests only): 6000 W pure sine, 48 VDC, integrated 14.338 kWh (51.2 V × 280 Ah), AC charge 40 A, split-phase 120 + 120 V. Not confirmed: transfer time (10 ms vs 15 ms conflict across product lines), surge rating for the HBP model (PV33-6048 sibling shows 18 kVA, not assumed), frequency (60 Hz not found), weight, dimensions, warranty, usable DoD. **Business must confirm the unit is configured for Cuban voltage and frequency.**
3. **Warranty, payment, delivery and stock:** all user-supplied; no sources exist. Placeholders must stay hidden until the owner supplies exact text.
4. **WhatsApp number:** pending. Brand-file numbers (+53 5600 0291, +53 5505 4254) are not confirmed as the WhatsApp line and must not be hardcoded.
5. **Permission to use the six brand names, and whether "distribuidor" wording is allowed.**
6. **Hosting plan and account holder.**

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH (framework, fonts, images), MEDIUM (WhatsApp link format, analytics plan gating), LOW (Vercel plan pricing, Cuba reachability) | Framework and fonts measured in session with real builds (STACK.md). WhatsApp FAQ and vendor docs were not fetchable; claims come from search summaries. Vercel plan numbers conflict across sources. |
| Features | MEDIUM (feature recommendations), LOW to MEDIUM (every spec number) | Feature recommendations are synthesis plus thin sector sources. **Manufacturer hosts were blocked (HTTP 403 or DNS failure). No datasheet or product page was opened directly.** All spec values came from web-search digests and are candidates to verify, not publishable facts. The digest confidence labels in FEATURES.md (MEDIUM where two results agree, LOW otherwise) are the only grading available. |
| Architecture | MEDIUM-HIGH | Patterns and wa.me/OG mechanics are HIGH (documented or measured). Analytics plan limits and Vercel behavior toward Cuba are MEDIUM or LOW. Built on a brand-file read (local, HIGH). |
| Pitfalls | MEDIUM | Domain risks are well supported by search summaries and a USENIX study abstract. Many items are tagged [SEC], [INF] or [UNVERIFIED] in PITFALLS.md; contrast ratios are computed (CALC) from brand hex values and are reliable. |

**Overall confidence:** MEDIUM. The architecture and stack are solid. Content accuracy and Cuba reachability are not yet established.

### Gaps to Address

- **Cuba reachability of Vercel (LOW, unverified):** no source confirms or denies it. Handle in Phase 2 (first preview test) and Phase 6 (launch gate) with a real device on ETECSA mobile data and a Havana home connection; keep the static output portable so DNS can move to another host.
- **Equipment specs (LOW to MEDIUM, digests only):** open the MUST HBP33-6048 TLV datasheet and the official MUST catalogue PDFs first (pointers in FEATURES.md), then the other brands. Record each value in `specs.json` with URL, date checked and checker. Do not publish any number before this.
- **15 kW class (LOW):** resolve with the owner (Open Question 1). Until then, show the class as "clase de mayor capacidad" with no kW figure.
- **Autonomy inputs (ASSUMPTION):** usable DoD (STACK and FEATURES suggest 80%) and inverter efficiency (90%) are not sourced for the HBP model. Label them "estimado" and make them user-editable in any calculator, or verify them.
- **Transfer time and surge (LOW):** do not state "milliseconds" or any surge value for the HBP model until verified. Recommended copy until then: "cambia solo, sin que tengas que hacer nada."
- **Payments from abroad (UNVERIFIED):** the OFAC Cuba program changes (EO 14404, effective date reported as 30 September 2026, which is before today's date of 2026-12-14; the current status must be checked) were summarized from law-firm and Federal Register summaries; the sections on remittances and private businesses were not read. Do not promise any payment channel; let the owner confirm and counsel review.
- **Cuban consumer and data law (SEC, text not read):** Decreto 167 (misleading advertising, warranties), Law 149 (personal data, image and voice), and the new Penal Code image offense need review against the Gaceta text before final copy.
- **WhatsApp link behaviour (MEDIUM):** the 140-character prefill limit is unverified for plain wa.me; keep messages short. Test desktop interstitial and Facebook in-app browser behaviour directly.
- **Cuban phone numbering (SEC):** the 8-digit mobile format with prefix 5 comes from ITU and Mincom filings via search summaries; confirm with the real WhatsApp number.
- **OG image weight:** the 300 KB threshold is community-sourced (WhatsApp's official limit is 600 KB); treat 300 KB as a safety target.
- **Analytics choice:** unresolved (see Disagreements, item 1).
- **Competitors:** no Havana competitor with WhatsApp, installation and warranty terms was found; competitive feature parity is untested.

## Sources

Aggregated from the four research files and PROJECT.md. Primary pages were largely unreachable from the research sessions; most citations are search-result summaries and are graded by the files that cite them.

### Primary (HIGH confidence)
- npm registry versions and metadata (astro 7.5.1, @vercel/analytics 2.0.1, sharp 0.35.6, subset-font 2.10.0, @lhci/cli 0.17.0, others), checked 2026-12-14 (STACK.md)
- Local Astro 7.5.1 builds and shipped type definitions (fonts, image, preload behaviour), measured in session (STACK.md)
- Local TTF inspection with fontTools (static faces, glyph coverage), measured (STACK.md)
- Milanés brand file `references/brand.md` and `assets/fonts.css` (local, read directly; fonts.css size measured) (ARCHITECTURE.md, PITFALLS.md, FEATURES.md)
- WCAG 2.x contrast ratios computed from brand hex values (PITFALLS.md, CALC)
- PROJECT.md at /home/user/.planning/PROJECT.md (requirements, constraints, pending owner inputs)
- Vercel firewall template "Block OFAC sanctioned countries" (OFC, summary) (PITFALLS.md)
- Vercel Hobby and fair-use guidelines (OFC, summary) (PITFALLS.md, STACK.md)
- Ablove et al., USENIX Security 2024, abstract (OFC, abstract-level) (PITFALLS.md)
- WhatsApp click-to-chat FAQ (faq.whatsapp.com), via search summary (OFC, summary) (STACK.md, ARCHITECTURE.md, PITFALLS.md)
- Meta WhatsApp link preview documentation: og:image under 600 KB, width at least 300 px, ratio at most 4:1 (HIGH, official) (ARCHITECTURE.md)

### Secondary (MEDIUM confidence)
- Vercel Web Analytics custom-event plan gating and limits (MEDIUM; figures conflict across pages) (STACK.md, ARCHITECTURE.md)
- Umami Cloud docs and pricing roundups (MEDIUM; vendor claims unconfirmed) (STACK.md, ARCHITECTURE.md)
- MUST HBP3300 TLV product pages and mirrors (mustpower.com, mustsolar.com, mustups.com), digests only (MEDIUM for 6 kW figures, LOW for surge and transfer) (FEATURES.md)
- SRNE EOT/EOH datasheets, Solis S6-EH1P datasheet, Victron MultiPlus-II and Quattro datasheets, Felicity IVEM6048 manual (digests only; MEDIUM to LOW) (FEATURES.md)
- MUST HBP1800 all-in-one family listing (1.2-10 kW, 1,280-15,360 Wh; warranty 2 years inverter and 5 years battery on one series) (OFC summary, model-scope caution) (PITFALLS.md)
- Google Business Profile does not support Cuba; Google publisher policy (OFC, summary) (PITFALLS.md)
- Cuban data plan prices (Fonoma help article, Bloomberg Linea, undated) (PITFALLS.md, not current)
- Cuban scam reports (periodicocubano.com, directoriocubano.info, cibercuba.com) (SEC, not read in full) (PITFALLS.md)
- Cuba Law 149 (personal data), Decreto 167 (commerce), Decreto-Ley 103/2025 (trademarks) via Mincom, Baker McKenzie, DataGuidance, FAOLEX summaries (SEC, Gaceta text not read) (PITFALLS.md)
- OFAC Cuba program: EO 14404 (1 May 2026), Federal Register notices, OFAC FAQs, law-firm summaries (OFC/SEC, remittance text not read) (PITFALLS.md)
- Appliance wattage references: Honda, Virginia Tech extension, Renogy, Bluetti, Jackery, HVACbase, EWEB (LOW to MEDIUM; generic estimates, not manufacturer specs) (FEATURES.md)

### Tertiary (LOW confidence)
- Cuban market context: directoriocubano.info, periodicocubano.com, webfx, apexure, webtonic (marketing or press, LOW) (FEATURES.md)
- ETECSA and Cuban mobile plan details (undated) (PITFALLS.md)
- Community reports that WhatsApp discards OG images over about 300 KB (ARCHITECTURE.md)
- Vercel Community thread on Syria OFAC geoblocking (SEC, partial) (PITFALLS.md)
- Google Fonts reachability from Cuba (no source found; UNVERIFIED) (PITFALLS.md)

---
*Research completed: 2026-12-14*
*Ready for roadmap: yes, with the open blockers above (owner inputs and spec verification) flagged for Phase 1*
