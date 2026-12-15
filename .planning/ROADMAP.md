# Roadmap: Landing de respaldo eléctrico de Milanés Soluciones

## Overview

Five vertical slices, each deployed to the free Vercel domain (`*.vercel.app`) and each leaving a page a visitor can use to start a WhatsApp conversation. The page sells one all-in-one unit: a white-label inverter + battery sold as MUST (white), InfiniSolar or Gexpower (dark grey), same look, same power and battery, same price (owner, 2026-12-15). Phase 1 ships the branded mobile page with a prefilled WhatsApp CTA and locks in the weight, third-party and contrast budgets. Phase 2 explains what the all-in-one unit is, shows its three brand/colour variants, and adds the verified figures, what the unit backs up and the autonomy calculator; it is gated on reading the manufacturer datasheet. Phase 3 adds the path for families abroad together with warranty, payment and delivery text, and introduces the "Contenido de ejemplo" labelling for test content. Phase 4 adds social proof, differentiators, FAQ, coverage and the company footer. Phase 5 makes the link shareable, adds local-business metadata, runs the launch check, and confirms the page loads from a Cuban mobile connection.

Phase 2 «Equipos por necesidad» (need selector) was removed by the owner on 2026-12-15: the page is about one specific unit. NEED-01 moved to Out of Scope; NEED-02 and NEED-06 moved to the new Phase 2.

## Cross-Cutting Rules

These apply to every phase and are verified again in each one:

- **One WhatsApp source.** Every CTA is a plain `<a href="https://wa.me/5355054254?text=…">` built at build time from one number constant. Each new section adds its own prefilled message and `Ref: web-…` tag; CONV-02 and CONV-05 must keep holding.
- **No figure without a source.** kW, kWh, hours, depth of discharge, efficiency and appliance wattages appear only when recorded with a published source and the date checked. Unverified values stay off the page or carry the label "estimado".
- **Test content.** Generated photos, testimonials, warranty, payment and delivery text are flagged `prueba` in the content files, show a visible "Contenido de ejemplo" label, and keep the page `noindex` (TEST-01..03). Phases 1-2 ship no test content; Phase 3 introduces the labelling with the first test content.
- **Budgets.** At most 300 KB on first mobile load, zero third-party requests, WCAG AA contrast. The automated checks set up in Phase 1 must keep passing in every later phase.
- **Never on the page.** Prices (including "desde $X"), brand logos, online payment, contact forms, chat widgets, tracking pixels, fake urgency, English text.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [ ] **Phase 1: Landing publicada con WhatsApp** - Branded mobile page live on the Vercel preview domain with a working, prefilled WhatsApp CTA
- [ ] **Phase 2: Cifras verificadas y calculadora** - Sourced power and battery figures, what the unit backs up, and an autonomy calculator that sends the selection by WhatsApp
- [ ] **Phase 3: Compra desde el exterior** - Dedicated path for families abroad, plus warranty, payment and delivery text labelled as example content
- [ ] **Phase 4: Confianza, cobertura y preguntas frecuentes** - Gallery, testimonials, differentiators, FAQ, coverage and company footer
- [ ] **Phase 5: Lanzamiento y prueba desde Cuba** - Link previews, local-business metadata, the launch check, and a field test on ETECSA mobile data

## Phase Details

### Phase 1: Landing publicada con WhatsApp
**Goal**: A visitor on a phone opens the Vercel URL (production on the free `*.vercel.app` domain, noindex; owner decision 2026-12-15), sees a Milanés Soluciones page about blackouts, and starts a WhatsApp chat with a prefilled message in one tap.
**Mode:** mvp
**Depends on**: Nothing
**Requirements**: CONV-01, CONV-02, CONV-03, CONV-04, CONV-05, DEPL-01, PERF-01, PERF-02, PERF-03
**Success Criteria** (what must be TRUE):
  1. A visitor on a phone (360 px wide or more; 320 px excluded by owner decision 2026-12-15) opens the `*.vercel.app` URL and, without scrolling, sees a Spanish hero in Milanés Soluciones branding that names the blackout problem, plus a WhatsApp button.
  2. Tapping any WhatsApp button opens a chat with +53 5505 4254 whose prefilled text carries a `Ref: web-…` tag that names the section (owner decision 2026-12-15; message bodies as locked in D-08), and this still works with JavaScript disabled.
  3. After scrolling past the hero on a phone, a fixed WhatsApp button appears and stays on screen except while the contact panel (number, notice, helper) crosses the bottom of the screen, so it never covers them (owner decision 2026-12-15); the number +53 5505 4254 appears as text next to "este es nuestro único número oficial de WhatsApp".
  4. The first mobile load transfers at most 300 KB and makes zero requests to third-party domains; an automated check fails the build if either limit breaks.
  5. Every text and button label passes WCAG AA contrast on the brand palette in an axe or Lighthouse audit, including the label on the WhatsApp-green button.
**Plans**: 1/8 plans executed

Plans:
**Wave 1**
- [x] 01-01-PLAN.md — Package check, Astro scaffold and tracer: hero WhatsApp CTA (web-portada) served and working with JavaScript off

**Wave 2** *(blocked on Wave 1 completion)*
- [ ] 01-02-PLAN.md — Build gate (weight, origins, scripts, glyphs, noindex) and Vercel headers/CSP, with unit and e2e tests

**Wave 3** *(blocked on Wave 2 completion)*
- [ ] 01-03-PLAN.md — Deploy decision and first Vercel deploy, verified against the live URL
- [ ] 01-04-PLAN.md — Brand tokens, hero layout and self-hosted WOFF2 font subsets

**Wave 4** *(blocked on Wave 3 completion)*
- [ ] 01-05-PLAN.md — Contact block with the official number, fixed WhatsApp bar, wordmark header and footer

**Wave 5** *(blocked on Wave 4 completion)*
- [ ] 01-06-PLAN.md — Hero illustration with the CSS "vino la luz" effect and WCAG AA contrast gates

**Wave 6** *(blocked on Wave 5 completion)*
- [ ] 01-08-PLAN.md — CTA interaction-state gates (D-24 inert buttons, focus rings, state screenshots) and the D-18 review pass (wave 6)

**Wave 7** *(blocked on Wave 6 completion)*
- [ ] 01-07-PLAN.md — Final redeploy and full verification on the live URL, including a real-phone tap test (runs last, wave 7)

**UI hint**: yes
**Notes**: Reuses the brand identity from the `milanes-propuestas` skill (palette, Fraunces/Inter/Unica One) but not its 447 KB `fonts.css`; fonts are self-hosted WOFF2 subsets. The hero ships without photos, since photos are test content and the labelling arrives in Phase 3. The page is served `noindex` from the first deploy. Recommended but not blocking: send this `*.vercel.app` URL to the contact in Cuba for an early reachability check. The formal gate is DEPL-02 in Phase 5.

### Phase 2: Cifras verificadas y calculadora
**Goal**: A visitor understands what the all-in-one unit is and sees its three brand/colour variants, learns what it backs up in their home, estimates autonomy for their own appliances, and sends that selection on WhatsApp, with every published figure traceable to a manufacturer source.
**Mode:** mvp
**Depends on**: Phase 1
**Requirements**: NEED-02, NEED-03, NEED-04, NEED-05, NEED-06
**Success Criteria** (what must be TRUE):
  1. A visitor sees the reference unit's power (6 kW) and battery capacity, each with its manufacturer source. The battery value is whatever the datasheet says, even if it differs from "unos 15 kWh", and no unverified figure appears.
  2. A visitor sees which household appliances the unit backs up and which it does not, the formula "kWh aprovechables ÷ consumo" with worked examples, and no headline promising a number of hours.
  3. A visitor ticks appliances in a calculator, sees an estimated autonomy labelled "estimado", and sends the selection to WhatsApp as a prefilled message with its own `Ref` tag.
  4. With JavaScript disabled, a visitor still sees the formula, the examples, and a working WhatsApp button where the calculator would be.
  5. A visitor reads, in plain Cuban Spanish, that the unit is inverter and battery in one unit, needs no solar panels, and recharges from the grid when the power is on (NEED-02).
  6. A visitor sees that the same unit comes as MUST (white), InfiniSolar or Gexpower (dark grey), as plain text with no brand logos and no "distribuidor oficial" claim, and no price (NEED-06).
**Plans**: TBD
**UI hint**: yes
**Notes**: Verification gate (human checkpoint if manufacturer sites stay blocked). Before any number is published, read the MUST HBP33-6048 TLV datasheet directly and record each value with its source URL and the date checked. If the sites stay blocked, the user supplies the PDF. Research digests suggest about 14.3 kWh (51.2 V × 280 Ah) for the base HBP33-6048 TLV; the owner confirmed on 2026-12-15 that the unit sold is the same model in a 15 kWh version, of which 13.5 kWh is usable (owner data). Publish 15 / 13.5 kWh with the datasheet or spec sheet for that version as the source; ask the owner for it if no public page exists. Calculator inputs: `phases/02-cifras-verificadas-y-calculadora/02-CALCULADORA-SEED.md`. White-label (owner, 2026-12-15): MUST, InfiniSolar and Gexpower are the same unit with the same power, battery and price; only MUST is white. This is owner data; no public source confirms the three are identical, so the page must not claim more than the owner states. Product photos in `.planning/assets/equipo/`: `must-blanco.webp`; `infinisolar-gris.png` shows garbled printed text («Ursdok Certification», «Lecual Metchasva») and looks AI-generated or edited — do not present it as a real product photo. Usable depth of discharge and inverter efficiency stay "estimado" unless verified. Transfer time and surge stay off the page unless verified. Appliance wattages are generic estimates and carry that label. Phases 3 and 4 do not depend on this phase, so they can go ahead while verification is pending.

### Phase 3: Compra desde el exterior
**Goal**: A person abroad who is buying for family in Cuba finds their own section, learns what data is needed, how to pay from abroad, how the installation is confirmed and how long it takes, and writes on WhatsApp as a buyer abroad. All visitors can read the warranty and payment text, which is clearly labelled as example content.
**Mode:** mvp
**Depends on**: Phase 1
**Requirements**: EXT-01, EXT-02, EXT-03, TRUST-02, TRUST-06, TEST-01, TEST-02
**Success Criteria** (what must be TRUE):
  1. A visitor buying for family in Cuba reaches a dedicated section, linked from near the top of the page, with its own WhatsApp button. Its prefilled message says they are buying from abroad and carries its own `Ref` tag.
  2. That section explains what data is needed, how payment from abroad works, how the installation is confirmed, and that the buyer receives photos or video of the finished installation.
  3. A visitor sees that units are in stock in La Habana and how many days installation takes, and can read the warranty text and the payment methods.
  4. Every block holding test content (payment, delivery days, warranty, installation-proof process) shows a visible "Contenido de ejemplo" label and is flagged `prueba` in the content files, and the page carries `noindex` while any test content remains.
**Plans**: TBD
**UI hint**: yes
**Notes**: The payment-from-abroad text is test content and stays generic, naming no specific payment channel. The real text needs the owner's input and a check against current OFAC rules (v2, REAL-01).

### Phase 4: Confianza, cobertura y preguntas frecuentes
**Goal**: A visitor who is still unsure sees installations, products and other customers' words, the company's differentiators and legal identity, answers to common questions, and exactly which municipios are covered.
**Mode:** mvp
**Depends on**: Phase 3
**Requirements**: TRUST-01, TRUST-03, TRUST-04, TRUST-05, TRUST-07, COVR-01
**Success Criteria** (what must be TRUE):
  1. A visitor sees a gallery of installation and product photos, with no visible addresses or plates and location metadata stripped, and testimonials with first name and municipio. Each item is labelled "Contenido de ejemplo" while it is test content.
  2. A visitor sees the four differentiators: instalación profesional, garantía y soporte en Cuba, entrega rápida, pago flexible.
  3. A visitor finds answers to 6-8 frequently asked questions.
  4. A visitor sees that installation covers only Playa, Plaza de la Revolución, Centro Habana, Cerro and Habana Vieja in three places: near the main WhatsApp button, in the FAQ, and in the footer.
  5. The footer shows the company's legal name, address and director exactly as the owner approved (human checkpoint: owner signs off on the identity block).
**Plans**: TBD
**UI hint**: yes
**Notes**: The gallery loads lazily below the fold so the Phase 1 limit of 300 KB on first load keeps passing. A hero photo may be added here, labelled, now that the test-content labelling exists.

### Phase 5: Lanzamiento y prueba desde Cuba
**Goal**: A shared link looks right in WhatsApp and Facebook, search engines get correct Spanish local-business data, an automated launch check reports anything not ready for a real launch, and a person in Cuba confirms the page loads and the WhatsApp button works on ETECSA mobile data.
**Mode:** mvp
**Depends on**: Phase 2, Phase 4
**Requirements**: SHARE-01, SHARE-02, TEST-03, DEPL-02
**Success Criteria** (what must be TRUE):
  1. Pasting the link into WhatsApp and into Facebook shows a preview with an image, a Spanish title and a Spanish description.
  2. The page declares `es-CU` metadata and local-business structured data with no prices and no reviews, and the data passes a schema validator.
  3. The launch check fails when any test content remains, any published figure lacks a source, or the WhatsApp number is invalid. Run against the v1 page, it fails and lists every remaining `prueba` item.
  4. A person in Cuba on ETECSA mobile data loads the page and taps the WhatsApp button, with a screen capture as evidence (human checkpoint).
**Plans**: TBD
**Notes**: Real content is v2 (REAL-01), so v1 stays on the Vercel preview domain with `noindex`. The launch check failing on test content is the expected v1 state, not a defect. The check runs as a separate launch command so it does not break preview builds. The share image is a branded graphic rather than a test photo. Custom domain and the Vercel plan for commercial use are v2 (REAL-02, REAL-03).

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5. Phases 3 and 4 do not depend on Phase 2; if datasheet verification blocks Phase 2, they can be planned and executed first.

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Landing publicada con WhatsApp | 1/8 | In Progress | - |
| 2. Cifras verificadas y calculadora | 0/TBD | Not started | - |
| 3. Compra desde el exterior | 0/TBD | Not started | - |
| 4. Confianza, cobertura y preguntas frecuentes | 0/TBD | Not started | - |
| 5. Lanzamiento y prueba desde Cuba | 0/TBD | Not started | - |
