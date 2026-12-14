# Pitfalls Research

**Domain:** Spanish-language, single-page lead-gen landing for selling and installing all-in-one battery backup systems (inverter + battery, no panels) in La Habana. WhatsApp-only conversion, no prices shown, buyers include relatives abroad, hosted on Vercel, dark "midnight" brand.
**Researched:** 2026-12-14
**Overall confidence:** MEDIUM. The domain-specific risks are well supported. Several Cuba-reachability and legal points could not be confirmed from primary pages (see Verification Legend).

## Verification Legend (read this first)

`WebFetch` was blocked for most hosts in this research session (vercel.com, whatsapp.com, mincom.gob.cu, trmlabs.com, directoriocubano.info and others did not resolve). Every external fact below comes from **web-search result summaries**, not from reading the full primary page. Tags:

- **[OFC]** The search result points to an official or primary source (Vercel docs, Google support, WhatsApp FAQ, USENIX paper, OFAC, MUST product page). The page itself was not read in full.
- **[SEC]** Secondary source only (news, law-firm blog, forum, aggregator). Treat as a lead to verify.
- **[CALC]** Computed in this session. The WCAG contrast ratios were computed from the hex values in the Milanés `brand.md`, and the font-weight figures were measured from `fonts.css`.
- **[INF]** Engineering judgment or general domain knowledge, not sourced here. Treat as a recommendation or hypothesis.
- **[UNVERIFIED]** An explicit gap. Do not state it as fact in code, copy, or docs.

Nothing in this file should be copied into the page as a factual claim. The page's "zero hallucination" rule applies to this research too.

---

## Critical Pitfalls

### Pitfall 1: Assuming the site is reachable from Cuba because it works from a US/EU laptop

**What goes wrong:** The page is deployed and checked with Lighthouse or a browser abroad. Real Cuban visitors then get a blank page, a timeout, or a block page, and nobody notices because the failure is silent. The business measures only WhatsApp chats, so it sees "no leads" rather than "blocked".

**Why it happens:** US sanctions make many Western services geoblock Cuba voluntarily. The USENIX Security 2024 study (Ablove et al., "Digital Discrimination of Users in Sanctioned States: The Case of the Cuba Embargo") found 546 domains that geoblock Cuban users. 88% of them give no informative notice, and 32 blockpages return HTTP 200 with the wrong content. About 7.7% of cases were tied to CDNs. [OFC/SEC: abstract and Lawfare summary]. The authors say much of this blocking goes beyond what the law requires, which is exactly why a hosting or CDN vendor can block Cuba without any legal duty to.

**What is and is not known about Vercel:**
- Vercel publishes a *customer-configurable* "Block OFAC sanctioned countries" firewall rule template that reads `X-Vercel-IP-Country`. [OFC]
- A Vercel Community thread reports that Syria users were hit by an *automatic* OFAC firewall rule, and that staff later said access had been restored. [SEC, partial]
- **No Vercel statement naming Cuba was found.** Whether `*.vercel.app` or a custom domain served from Vercel's edge loads from Cuban IPs today is **[UNVERIFIED]**. Do not assume it works, and do not assume it is blocked.
- Separate Cuba-specific facts: Google Business Profile does not support Cuba [OFC], Google publisher products are not available to Cuban publishers [OFC], and Mincom said 18 Google tools were unusable between April and December 2020 [SEC].
- Cuba also does its own domain-level blocking, mostly of news and dissident sites. OONI measurements show Cloudflare-served Cuban domains connecting normally, which suggests no provider-wide block. This says nothing about Vercel. [SEC]

**How to avoid:**
1. Make a **real-network reachability test a blocking gate** before launch and after any DNS or host change. Ask the client, a technician, or a relative in Havana to open the production URL on ETECSA mobile data and on a home or Wi-Fi connection. Record a screen capture of the first paint and the WhatsApp tap. Complement this with OONI Probe measurements, if the client can run it.
2. Use a **custom domain** (not `*.vercel.app`) and keep DNS at a registrar where you control it. If Vercel proves unreachable, you can repoint without changing the printed or shared URL.
3. Keep the build output a plain static folder with no Vercel-only features, such as serverless functions, Edge Middleware for geo logic, or `@vercel/*` runtime dependencies. This makes a fallback deploy to another static host a DNS change rather than a rewrite.
4. **Never enable** Vercel's OFAC / geo-block firewall template, and never add country-based middleware.
5. Zero third-party origins (see Pitfall 3), so one reachability test covers the whole page.

**Warning signs:** The client says "nobody is writing" while ad or share traffic exists. A test from a Cuban IP shows an HTTP 403 or 451, a connection reset, an infinite spinner, or a generic "not available in your region" page (these can come back as 200, per the study). Visitors who reach the page only through VPN apps.

**Phase to address:** Phase 6 (Deploy and launch gate) for the test. Phase 1 for the decision to keep the output static and portable.

---

### Pitfall 2: Account, billing, and tooling access sits in Cuba (or the owner cannot pay)

**What goes wrong:** The people who own the brand, assets, and accounts are in Havana, but the Vercel account, payment, and Git hosting are US services subject to sanctions compliance. Signup, billing, or an account can be restricted when location signals point to Cuba, and the site goes unmaintained.

**Why it happens:** GitHub's policy page says its cloud services are generally available to developers located in Cuba, while restricted accounts exist for flagged parties and a "sanctioned regions" location check. [OFC/SEC: search summary of docs.github.com]. Vercel's own policy toward Cuba-resident account holders is **[UNVERIFIED]**. US card processors generally do not serve Cuban cards. [INF]

**Related, verified:** The Vercel **Hobby plan is for personal, non-commercial use only**, and any commercial use requires Pro or Enterprise. [OFC: Vercel fair-use guidelines]. A company's lead-gen landing is commercial use. Running it on Hobby risks suspension at the worst moment.

**How to avoid:**
- Decide in Phase 1 **who holds the Vercel and domain accounts, from where, and with what payment method.** Put the answer in PROJECT.md as a decision.
- Plan on a **Pro** account, or choose another host before building. Do not launch commercial traffic on Hobby.
- Keep the repo and deploy pipeline in an account the developer controls, with the client's brand assets handed over as a zipped static export so the site is recoverable even if one account is restricted.

**Warning signs:** Billing page rejects the client's card. Account gets a "location restriction" or "trade controls" email. The project is deployed under a personal Hobby account.

**Phase to address:** Phase 1 (decision), Phase 6 (hand-over and recovery runbook).

---

### Pitfall 3: Third-party scripts, fonts, embeds and analytics that are blocked, slow, or both

**What goes wrong:** Typical landing-page defaults (Google Fonts, Google Tag Manager / GA4, Meta Pixel, YouTube or Google Maps embeds, reCAPTCHA, chat widgets, icon CDNs) add extra DNS lookups, TLS handshakes, and bytes on a slow, high-latency, expensive link. If any of those origins is blocked or throttled for Cuban IPs, the page stalls or renders without fonts, with layout shifts, or with a hanging script.

**Why it happens:** Defaults and snippets are copy-pasted from guides written for US/EU users.

**What is known:** Google says its publisher products are not available to publishers in Cuba. [OFC]. A 2014-era report said a free version of Google Analytics was made available in Cuba [SEC, old]. Whether `fonts.googleapis.com`, `fonts.gstatic.com`, GTM, YouTube, and Maps load reliably from Cuban IPs today is **[UNVERIFIED]**. No source was found for Google Fonts specifically.

**How to avoid:**
- **Zero third-party origins on the critical path.** Self-host fonts (see Pitfall 4). No GTM, no GA4, no Meta Pixel, no embeds, no reCAPTCHA (there is no form). Icons as inline SVG.
- Measure conversion **without third-party JS**. Options, in order of simplicity:
  1. Put a short ref tag in the prefilled message, for example `Hola, vi la web (ref: LP1)`, and count them in the WhatsApp Business app by label.
  2. Add a tiny first-party click beacon only if needed (`navigator.sendBeacon` to your own path, never blocking the click).
  3. Vercel Web Analytics is first-party-path, but it still adds a script and inherits the host's reachability; treat as optional.
- Remember the success metric is "WhatsApp conversations started". A click on the button is only a proxy, so also have the client ask "¿cómo nos encontraste?" in the first reply.
- No tracking scripts also means no cookie banner and no GDPR/consent problem for diaspora visitors in the EU. [INF]

**Warning signs:** DevTools Network panel shows more than one origin. Lighthouse reports "reduce the impact of third-party code". A font swap or invisible text appears on throttled loads.

**Phase to address:** Phase 2 (performance foundation), enforced as a CI/grep check in Phase 3.

---

### Pitfall 4: Reusing the Milanés `fonts.css` as-is on the web (447 KB, base64, `font-display:block`)

**What goes wrong:** The brand kit's `assets/fonts.css` was built for PDF/HTML proposals. It embeds **15 base64 `@font-face` rules in a single 447 KB CSS file**, every one with `font-display:block`. [CALC: measured from the file]. Dropped into a landing page, that is a render-blocking CSS file about as large as an entire page budget, and `block` hides all text (FOIT) until the fonts arrive. On a slow ETECSA link the visitor stares at a blank midnight screen.

**Faces in the file:** Fraunces (regular, italic, at weights 400/500/600), Inter (300, 400, 500, 600, 700), JetBrains Mono (400, 500, 600), Unica One (400). [CALC]

**Why it happens:** "Reuse the brand identity" gets interpreted as "reuse the brand files verbatim".

**How to avoid:**
- Build a **web-specific font subset**: WOFF2, Latin only but including the Spanish glyphs (á é í ó ú ü ñ Á É Í Ó Ú Ñ ¿ ¡ « » — and the accent in "Milanés"), `unicode-range` set, **at most two families**, one or two weights each. Suggested starting point [INF]: Inter variable or 400+600 subset for body, Fraunces 1 weight (plus italic only if the accent-italic pattern is kept) for headings.
- Drop JetBrains Mono (use `ui-monospace` stack for eyebrows) and render the "MILANÉS" Unica One logotype as an **SVG or pre-rendered image**, not a webfont. Check that the logo's É renders correctly.
- `font-display: swap` (or `optional` for non-critical faces), with a size-adjusted system fallback (`size-adjust`, `ascent-override`) so the swap does not shift layout.
- `<link rel="preload">` only for the one or two fonts used above the fold. Fonts are separate cacheable files, not base64 in CSS.
- Budget: all fonts together should stay small (a target of roughly 60-100 KB WOFF2 total is a recommendation, not a sourced limit). [INF]
- Weight 300 on a dark background is thin and loses contrast, so do not carry Inter 300 into the web build.

**Warning signs:** The built CSS is larger than 50 KB. Network panel shows `data:font/woff2;base64` inside CSS. Lighthouse flags "ensure text remains visible during webfont load". Heading shifts at swap.

**Phase to address:** Phase 2.

---

### Pitfall 5: Heavy images and "pretty" assets on an expensive metered connection

**What goes wrong:** Installation and product photos come straight from phones (often 2-8 MB each). A hero image, a gallery, a carousel, a looping video background, or a Lottie animation puts the first load into the megabytes. The visitor pays for each megabyte in data and abandons before the WhatsApp button appears.

**Why it happens:** The proof-of-work photos are the best part of the page, and designers want them large. Frameworks' image components can also hide costs: runtime optimization on Vercel counts toward image-optimization usage and quota.

**What is known about the cost of data:** Cuban mobile data is expensive relative to income. Reported plans include 10 USD for 4 GB, 20 USD for 8 GB, and 35 USD for 16 GB, and plans include 300 MB of national (.cu) browsing [SEC: Fonoma help article, undated]. A Bloomberg Linea headline says a data plan costs more than half a minimum wage [SEC, undated]. Current ETECSA tariffs were **not verified**. Pricing differs for CUP and USD recharges. The relevant point is qualitative: every megabyte has a real cost to the visitor. A site hosted abroad is not part of any "national browsing" allowance. [INF]

**How to avoid:**
- Pre-process all images **at build time or in advance** (not on-demand): AVIF with WebP/JPEG fallback, 2-3 width variants with `srcset`/`sizes`, quality tuned by eye, hero around 40-80 KB, content images around 20-60 KB. [INF: targets are recommendations]
- Set explicit `width`/`height` (or `aspect-ratio`) on every image. Use `loading="lazy"` and `decoding="async"` below the fold. Never lazy-load the hero (LCP).
- **Strip EXIF (including GPS) from every photo.** Installation photos can reveal a customer's exact home location. (Also a privacy/security issue, see Security Mistakes.)
- No autoplay video, no sliders that load every slide, no animated GIFs. If a video is essential, use a poster image and `preload="none"`, and make it opt-in.
- Set a **page-weight budget** and fail the build if exceeded. Suggested starting point [INF]: first load under ~300-500 KB transferred, with the WhatsApp CTA usable before any image finishes.
- Cache headers: long `immutable` caching for hashed assets, so a returning visitor pays nothing.
- Make the page **usable as plain HTML with JS disabled or failed**: the CTA is a normal `<a href="https://wa.me/...">`, not a click handler.

**Warning signs:** Lighthouse "properly size images" or "efficiently encode images" flags. A total transferred size above budget. Visitors scroll but never reach the CTA.

**Phase to address:** Phase 2 (budget and pipeline), Phase 4 (adding the real photos without breaking it).

---

### Pitfall 6: Lab performance numbers that do not represent a Havana user

**What goes wrong:** PageSpeed or Lighthouse scores computed from a US or EU datacenter look excellent. Real visitors are on high-latency mobile networks with intermittent drops during blackouts, on mid-range or older Android phones. The team ships "green" and the experience is poor.

**Why it happens:** Default lab tests use a fast, near network. CrUX field data will probably not exist for a new low-traffic domain. Real latency and loss from Cuba are **[UNVERIFIED]** here, but ETECSA links are generally slow and congested. [INF]

**How to avoid:**
- Test with **throttled Slow 3G / high-latency profiles** (for example WebPageTest or Chrome DevTools with RTT of several hundred ms) on a low-end Android emulation profile, and also on a real phone in Havana.
- Count **round trips**, not just bytes: one origin, inline critical CSS, few requests, `HTTP/2` default, no redirect chains (apex to www to https).
- Keep JS near zero. Prefer a static HTML site generator that ships no framework runtime (Astro or plain HTML/CSS [INF]). A React SPA or full-hydration Next.js page is the wrong default for a single static page whose only job is a link.
- Design for **flaky connections**: no content gated behind JS, visible fallback text for images (`alt`) and a background color placeholder.

**Warning signs:** JS bundle above ~30 KB gzip on a page whose only interaction is a link. Dependence on client-side rendering. Client reports "se queda en blanco" on mobile.

**Phase to address:** Phase 2 (stack decision and budget), Phase 6 (throttled and real-device verification).

---

### Pitfall 7: Broken `wa.me` links (number format, encoding, and context)

**What goes wrong:** The WhatsApp button opens the wrong chat, an "invalid phone number" screen, a chat with the message garbled, or on desktop a confusing interstitial. This is the single conversion point, so any failure is a lost lead.

**What is known:** The format is `https://wa.me/<number>?text=<urlencoded text>`. The number must be in full international format with **no `+`, no leading zeros, no brackets, no dashes**. The text must be URL-encoded. Opening without a number (`wa.me/?text=`) shows a contact picker, not your chat. The message appears in the composer and the visitor still has to press send. On a computer the visitor first sees a page offering to open the app or continue to WhatsApp Web. [OFC/SEC: WhatsApp FAQ via search summaries]

**Cuban numbers:** Cuban mobile numbers are 8 digits and begin with 5 (country code 53). [SEC: ITU/Mincom filing via search summary]. So the link is `https://wa.me/53` + 8 digits, for example `+53 5600 0291` becomes `https://wa.me/5356000291`. The common mistakes are: keeping the `+`, spaces, or a leading `0`; writing `53 53...`; or leaving the country code off. The brand file lists two commercial numbers (+53 5600 0291, +53 5505 4254), but PROJECT.md says the WhatsApp number is still **pending**: do not assume either one is the WhatsApp line.

**How to avoid:**
- Keep the number in **one constant**, validated at build time against `^53[0-9]{8}$` (or the owner's actual country code if the WhatsApp number is not Cuban). Generate every link from that constant.
- Build the text with `encodeURIComponent` on the **whole** message. Spanish characters (ñ, é, ¿, ¡) must be UTF-8 percent-encoded, and `&` or `#` inside the text will break the URL if not encoded. Newlines are `%0A`. (`%0A` was not confirmed in the search results, so test it.) [INF]
- Write the prefilled message so the first reply can be fast and specific, per CTA context. Example: `Hola Milanés Soluciones, vi su web. Quiero un respaldo eléctrico para: casa pequeña. ¿Me pueden orientar?` Offer different variants for "casa pequeña", "casa con split / más carga", "negocio", and "compro desde el exterior para mi familia en La Habana".
- Keep the message short and neutral. Do not embed claims (prices, hours) that the company has not agreed to.
- Use a plain anchor (`<a href>`) with `rel="noopener"`. Do not depend on JS to open the link.
- **Desktop and in-app browsers:** the diaspora buyer is often on a desktop browser or inside Facebook/Instagram/WhatsApp in-app browsers. Test both. Show the **phone number as visible text** next to the button, with a "copiar número" fallback, in case the deep link fails.
- Provide a second contact path (e-mail from brand file: comercial@milanestech.com, plus a phone number the owner confirms) for when WhatsApp is down or banned.
- Test the real link on iOS, Android, desktop, and an in-app browser before launch, and confirm the message lands in the **WhatsApp Business** app if that is what the company uses.

**Warning signs:** The link opens "this number is not on WhatsApp". The chat opens blank or with `%20` visible. `¿` or `ñ` shows as `?` or mojibake. Desktop users do not proceed past the interstitial.

**Phase to address:** Phase 3 (build), verified in Phase 6.

---

### Pitfall 8: Overpromising capacity and autonomy (kW vs kWh, "aguanta toda la casa")

**What goes wrong:** The page implies a 6 kW or 15 kW unit "runs your whole house for X hours" or "powers any split air conditioner". The buyer's real loads, the battery's real usable energy, or the compressor start-up surge do not support that. The result is refunds, disputes, bad reviews, and legal exposure for misleading advertising.

**Why it happens:**
- **kW (power) and kWh (energy) are routinely confused.** Power (kW) says what can run at the same time. Energy (kWh) says for how long. Autonomy is roughly usable battery kWh divided by the load in kW. [INF: simple physics, and the search found no sourced autonomy-in-hours for a given model]
- **The project's "6 kW and 15 kW" labels need to be reconciled with datasheets.** MUST's HBP1800 all-in-one family is listed at **1.2 kW to 10 kW inverter power and 1,280 Wh to 15,360 Wh battery** with a surge rating of about 2x rated power (for example 6,000 W surge at 3,000 W, 11,000 W at 5,500 W). [OFC/SEC: mustpower.com product page via search summary]. No single 6 kW or 15 kW all-in-one model was confirmed. **"15" may be kWh of storage rather than kW of power.** Confirm with the owner exactly what each number measures before writing a word. [UNVERIFIED]
- Depth of discharge, efficiency, temperature, and battery ageing reduce usable energy versus nameplate. No DoD figure was found for the all-in-one HBP1800 specifically. [UNVERIFIED]
- An on/off (non-inverter) air conditioner needs a large start-up current. [INF]

**How to avoid (honest-range wording rules):**
1. **Every numeric claim carries a source and a model/variant scope.** Keep a `claims.yaml` (claim, value, source URL, date checked, applies to). No source, no number. This enforces the "cero alucinación" constraint.
2. **Explain the two units once, plainly, then quote ranges as examples, not guarantees.** Spanish pattern: *"La potencia (kW) te dice qué puedes tener encendido a la vez; la batería (kWh) te dice cuánto tiempo. Te lo calculamos según tus equipos."*
3. **Do not quote hours of autonomy as a headline.** If shown, present as an *example with stated assumptions* (load in W, usable kWh), derived from a published datasheet, with "puede variar".
4. Avoid absolute words: "toda la casa", "sin cortes", "ilimitado", "para siempre", "garantizado", "ahorra X%", "recarga en N horas" (unless every one is sourced and scoped).
5. Describe by **need**, as the project already intends ("casa pequeña", "casa con split", "negocio"), but each need card shows typical example loads (nevera, ventilador, luces, TV, router) with *"según tu consumo"*. Do not assert a split air conditioner runs unless the specific model is confirmed to support its start-up. The concrete recommendation stays in WhatsApp.
6. **Warranty, delivery time, and payment terms:** use only what the owner supplies, word for word. Do not copy a manufacturer's warranty as if it were Milanés's own. MUST listings show 2 years for the inverter and 5 years for the battery on one HBP1800 series, but that is the manufacturer's term and varies by model. [SEC]. State clearly who gives the warranty and what it covers.
7. **Brand names:** "Trabajamos con MUST, InfiniSolar, SRNE, Solis, Felicity Solar, Victron Energy" implies a supply relationship. Do not use brand logos or words like "distribuidor oficial" or "autorizado" unless true and permitted. Also confirm each listed brand actually has an all-in-one in the range sold, since Victron's offer is generally modular (separate inverter and battery) rather than all-in-one. [INF, not verified]. Cuba published a new trademark law in 2025 (Decreto-Ley 103/2025). [SEC]
8. **Safety wording:** do not claim "100% seguro" or "sin riesgo de incendio". Lithium batteries carry real installation-quality risk. Cuban media and authorities have warned about fire and overload risks when many batteries charge at once. [SEC]. Say what the installation includes (ventilation, protections, correct cabling) only if the company actually does it.
9. **Legal check:** Cuban commerce rules reportedly list false or misleading advertising as a sanctionable practice (Decreto 167 on Comercio Interior) and require sellers to honor legal and commercial warranties and after-sales service. [SEC: secondary summary, text not read]. Have the owner (or counsel) review the final copy against the current Gaceta text. [UNVERIFIED]

**Warning signs:** Any number in the copy with no entry in `claims.yaml`. The words "kW" and "kWh" used interchangeably. Copy that names hours of autonomy with no stated load. A warranty line the owner did not write.

**Phase to address:** Phase 1 (claims contract and owner questionnaire), Phase 3 (copy), with a Phase 6 copy-review gate.

---

### Pitfall 9: Diaspora buyers cannot verify you, in a market full of fake sellers

**What goes wrong:** The relative abroad (the payer) cannot see the equipment, cannot verify delivery, and cannot judge the seller. A faceless landing with stock-like images and no verifiable identity reads exactly like the scams they have already heard of. They do not write.

**What is known:** Cuban and diaspora media report a wave of scams around backup power equipment: informal sellers with no warranty, a woman who lost 75,000 CUP buying a battery from sellers claiming to be in Marianao, AI-assisted scammers posing as sellers of solar panels or motorbikes to families abroad (who cannot verify delivery with the relative and so send money believing delivery already happened), and impersonation of a state retailer (Copextel) by phone. [SEC: periodicocubano.com, directoriocubano.info, cibercuba.com via search summaries; articles not read in full]

**How to avoid:**
- **Show verifiable identity** (with the owner's approval): legal name Milanés Soluciones SURL, the Havana business address and the commercial registry data from the brand file (Reg. Mercantil Territorial de La Habana, Libro Mipyme, Tomo, Folio, Hoja), a named person (Director General), and the official WhatsApp/phone/e-mail. Do **not** publish anything the owner has not approved.
- **Publish the one official number prominently** and tell visitors it is the *only* official channel, so impersonators on other numbers are easier to spot.
- Add a short **"Compras desde el exterior"** section that explains the *process*, not payment instructions: you talk to us, we agree on the equipment, you pay *(only the methods the owner provides)*, we install in La Habana and send a **delivery proof** (photo or video with the recipient, equipment serial number, and a call with your family member), and we hand over the **invoice/contract and warranty document**. Only promise proof items the company will actually deliver.
- Use only **real photos** of real installations and products (no stock, no AI-generated images). In a scam-saturated market, an obviously generic image costs trust.
- Put a plain-language **"Cómo evitar estafas"** note: pay only to the account in the company's name that the company confirms via the official number, and never to a personal account or an unverified number. (Include only if it matches the company's real process.)
- **Do not publish payment details, account numbers, or "formas de pago" until the owner supplies exact wording.** Do not claim payment methods or channels that have not been confirmed.
- **Sanctions and payment compliance for payers abroad:** Executive Order 14404 (1 May 2026) created a new Cuba sanctions program, and OFAC published the Cuba Sanctions Regulations (31 CFR part 516) plus amendments to the Cuban Assets Control Regulations, **effective 30 September 2026**. The amendments reportedly include removing some authorizations and ending "U-turn" transactions, and OFAC FAQs reference family remittances and private-sector entrepreneurs. [OFC/SEC: Federal Register, OFAC, law-firm summaries]. **The text covering remittances and purchases from Cuban private businesses was not read.** The rules change often and depend on where the payer lives. Do not claim "puedes pagar desde EE. UU. con X", and do not give legal reassurance. Phrase it as: *"Te explicamos por WhatsApp las formas de pago disponibles desde tu país."* Have the owner confirm payment channels and legal wording. [UNVERIFIED]
- Audience is not only the US: "exterior" includes Spain, Mexico, Canada, and others. Do not write US-only assumptions.

**Warning signs:** No address, no named person, no registry data. The only contact is a number with no proof of ownership. Chat opens with "¿es real?". Copy promises a payment method the owner never confirmed.

**Phase to address:** Phase 4 (trust and social proof), with Phase 1 gathering the owner's approved identity data and payment/warranty text.

---

### Pitfall 10: Testimonials and photos used without consent, or with fabricated or leaky content

**What goes wrong:** A customer's photo, voice, name, phone number, street, or home interior appears on a public page without informed consent. Alternatively, "testimonials" are written by the team. Either destroys trust and creates legal and reputational risk.

**What is known:** Cuba's Personal Data Protection Law No. 149 was published 25 August 2022 and took effect 21 February 2023. Summaries state that it protects personal data including image and voice and recognizes rights to personal and family privacy and to one's own image. Article 48 of the 2019 Constitution is cited for the right to one's own image and voice, and the new Penal Code reportedly creates an offense for obtaining or spreading photos or video meant to affect someone's image without consent. [SEC: Mincom, Baker McKenzie, DataGuidance summaries via search; enacted article text not read]. Article-level consent requirements for testimonials were **not** found. [UNVERIFIED]

**How to avoid:**
- Get **explicit, written consent per person and per use** (website, social, ads). A WhatsApp message with clear wording, saved with date, is better than nothing; a short signed or recorded form is better still. State that consent can be withdrawn and the item will be removed.
- Publish **minimum identity**: first name (or initials) plus municipio or barrio, never street, house number, or phone. Do not show faces of minors. Crop out house numbers, vehicle plates, documents, and neighbours.
- **Screenshots of WhatsApp chats** expose third parties' numbers and names: crop and blur, or re-type with consent.
- **Strip EXIF/GPS** from every photo (see Pitfall 5).
- **Never fabricate or "improve" testimonials**, and never use rating schema (`Review`, `AggregateRating`) for self-collected claims. Mark them honestly, with the date. Fake social proof is also misleading advertising.
- **Diaspora vs recipient:** state who is speaking (the payer abroad or the family in Havana) and whether the speaker consented.
- **Do not use manufacturer press photos as if they were your installations.** Label product photos as product photos. Use your own images or get permission for the manufacturer's.
- Keep a `consents/` register outside the public repo (names, date, scope, evidence).

**Warning signs:** A photo shows a street sign, house number, or a person's face with no consent record. A testimonial sounds like marketing copy. A phone number is visible in a chat screenshot.

**Phase to address:** Phase 1 (consent process and register set up before content arrives), Phase 4 (publishing).

---

### Pitfall 11: Contrast and legibility failures from the midnight palette

**What goes wrong:** The brand's accent colors, which work in the light proposal PDFs, fail WCAG contrast when moved to the dark web background, and the secondary text color becomes close to unreadable. Phones used outdoors in sunlight or at low brightness make it worse.

**Measured contrast ratios** (WCAG 2.x relative luminance from the hex values in `brand.md`) [CALC]:

| Foreground on background | Ratio | Result for body text (needs 4.5:1) | Large text and UI (needs 3:1) |
|---|---|---|---|
| teal `#1A6B5A` on midnight `#0A1628` | **2.84** | FAIL | FAIL |
| secondary text `#4A5568` on midnight | **2.41** | FAIL | FAIL |
| copper `#C87941` on cream `#EDE4D8` | **2.66** | FAIL | FAIL |
| copper on warm `#F5F0EB` | **2.96** | FAIL | FAIL (just) |
| white on copper `#C87941` | **3.35** | FAIL | pass |
| white `#FFFFFF` on WhatsApp green `#25D366` | **1.98** | FAIL | FAIL |
| sage `#7CB69A` on midnight | 7.78 | pass | pass |
| copper on midnight | 5.41 | pass | pass |
| cream `#EDE4D8` on midnight | 14.41 | pass | pass |
| warm `#F5F0EB` on midnight | 16.01 | pass | pass |
| midnight on WhatsApp green `#25D366` | 9.14 | pass | pass |
| midnight on copper | 5.41 | pass | pass |
| teal on warm / cream | 5.63 / 5.07 | pass | pass |
| secondary `#4A5568` on warm `#F5F0EB` | 6.65 | pass | pass |

**Where it bites:**
- The brand pattern "**one word in italic teal**" inside a Fraunces title **fails on midnight** (2.84). Use sage (7.78) for the accent on dark sections, or put titles on a cream/warm surface where teal passes.
- Copper mono eyebrows pass on midnight (5.41) but **fail on cream/warm cards** (2.66 / 2.96). Do not carry the eyebrow style onto light cards unchanged.
- **The primary CTA:** white text on the classic WhatsApp green fails (1.98). Use **midnight text on the green** (9.14) or a darker green with white text, and make sure the button has a visible focus ring.
- Secondary text `#4A5568` is only for light surfaces. On midnight, use cream/warm at reduced opacity only if the computed ratio stays above 4.5:1.
- Pure white on near-black can cause glare and halation; thin weights (Inter 300) worsen it. Use cream/warm for text and 400+ weights for body. [INF]
- Other checks: body text at least 16 px, touch targets around 44 px for the CTA (WCAG 2.2 minimum is 24 px; 44 px is the safer practice) [INF], `lang="es"` (or `es-CU`) on `<html>`, meaningful Spanish `alt` text, `prefers-reduced-motion`, focus-visible styles on a dark background, and no information carried by color alone.
- A **sticky WhatsApp button** must not cover content or the footer disclaimers on small screens.

**Warning signs:** Axe/Lighthouse contrast errors on the teal accent. A designer says "it looks fine on my monitor". Text unreadable on a phone at low brightness.

**Phase to address:** Phase 2 (tokens defined with contrast verified), Phase 3 (applied), Phase 6 (audit).

---

### Pitfall 12: Search is treated as a Google-local-pack problem when it is not (and the real discovery channel gets no preview)

**What goes wrong:** Time goes into classic Google local SEO that cannot work for a Cuban business, while the link that actually gets shared on WhatsApp and Facebook shows a blank or ugly preview.

**What is known:**
- **Google Business Profile does not support businesses in Cuba**, because Google must comply with OFAC. [OFC: Google support page via search summary]. A Havana company cannot get a Maps/local-pack listing the usual way. Whether the owner can use Search Console and Analytics from Cuba is **[UNVERIFIED]** (Google's publisher policy bars Cuban publishers from its publisher products [OFC], but Search Console and Analytics are separate products).
- Likely discovery channels are shares in WhatsApp, Facebook groups, Instagram, classifieds, and word of mouth, plus Google searches from the diaspora (from outside Cuba). [INF]. Competing results are Cuban media explainers on "todo en uno" systems and informal marketplace listings. [SEC]

**How to avoid:**
- **Treat the link preview as a first-class deliverable.** Set `og:title`, `og:description`, `og:image` (absolute URL, around 1200x630, **under ~300 KB** [INF]), `og:locale=es_CU` (or `es_ES`), and `twitter:card`. WhatsApp caches previews, so get them right before the first share. Test by pasting the URL into a WhatsApp chat.
- Use `<html lang="es-CU">` and a `<title>` plus meta description built around real queries in Cuban Spanish, such as "respaldo eléctrico La Habana", "batería para apagones", "inversor con batería todo en uno". Validate vocabulary with the owner and with real search suggestions rather than assuming. [INF]
- One page means **one H1 and a clear H2 per intent** (need-based sections, "compra desde el exterior", cobertura La Habana, preguntas frecuentes). A FAQ section helps users even though FAQ rich results are no longer broadly shown. [INF]
- Add `LocalBusiness`/`Organization` JSON-LD with `areaServed: La Habana` and truthful `sameAs`/`telephone` fields. **Do not add `Offer` prices, `Review`, or `AggregateRating` without real data.** Do not mark up what is not visible on the page.
- Include `robots.txt`, `sitemap.xml`, a canonical URL, and `noindex` on preview deployments. Use a **custom domain and canonical**, so `*.vercel.app` duplicates do not compete. [INF]
- For the diaspora, include phrases like "enviar sistema de respaldo a Cuba", "para tu familia en La Habana" naturally in copy.
- Consider a **sector-appropriate off-site presence** (Facebook page, Instagram, a classifieds profile) because that is where verification happens (see Pitfall 9). Link to them only if they are controlled by the company.

**Warning signs:** The preview of the link in WhatsApp shows no image or a wrong title. The page indexes under the `vercel.app` URL. Time is spent trying to create a Google Business Profile for a Havana address.

**Phase to address:** Phase 5.

---

## Moderate Pitfalls

### Pitfall 13: "No prices" with no replacement for price anxiety

**What goes wrong:** Visitors compare against informal-market listings that show prices, and leave because the first question ("¿cuánto cuesta?") has no answer.
**Prevention:** Respect the decision to show no prices, but give the visitor something concrete instead: what is included, how the process works, and a clear promise about the first reply (only if the owner agrees to a real response-time commitment). Make the prefilled message carry the need and zone, so the first reply can include a figure quickly. Never add "desde $X" or "precio ganador" hints. Do not use vague claims like "los mejores precios" or "el más barato" (comparative claims need proof).
**Phase:** Phase 3.

### Pitfall 14: The only channel is one phone number, and the product is blackout-proofing

**What goes wrong:** A single WhatsApp number is the whole funnel. If the phone is off, out of data, banned, or the owner is in a blackout, leads go cold. Visitors who do not get an answer assume a scam.
**Prevention:** Use WhatsApp Business (greeting, away message, quick replies, labels), list the owner's hours only if confirmed, offer the second number and e-mail as fallbacks, keep one backup device, and keep the number in one constant so it can be swapped in one deploy. Test a number change end to end before launch.
**Phase:** Phase 1 (decision), Phase 6 (runbook).

### Pitfall 15: Placeholder content leaking to production ("cero alucinación" violations)

**What goes wrong:** Lorem ipsum, "XXXX" numbers, sample testimonials, or sample warranty text ship because the real material (WhatsApp number, photos, testimonials, warranty text, payment forms) is still pending (PROJECT.md says all of these are pending).
**Prevention:** A **content-readiness gate**: a build-time check that fails on `TODO`, `XXX`, `lorem`, `[...]`, `example.com`, and on a missing or invalid WhatsApp number. Keep a `claims.yaml` and a `content-status.md`, both approved by the owner. Sections whose material has not arrived are hidden, not faked.
**Phase:** Phase 1 (contract), Phase 3 (checks), Phase 6 (final gate).

### Pitfall 16: Cuba coverage and delivery claims that are fuzzy

**What goes wrong:** "Entrega rápida" and "soporte en Cuba" are stated without a scope. Visitors in Pinar, Matanzas, Mayabeque, or Artemisa write expecting service, or relatives abroad assume island-wide delivery.
**Prevention:** State "Solo La Habana" visibly in the hero area and near every CTA. List municipios served only if the owner confirms. Provide "¿Estás fuera de La Habana?" copy that sets expectations without promising future coverage. Do not put numbers on "entrega rápida" unless the owner supplies them.
**Phase:** Phase 3.

### Pitfall 17: Copying Cuban or competitor wording without checking

**What goes wrong:** Informal terms, misspellings, or unsupported benefit claims copied from marketplaces and influencer posts. The brand voice (español cubano informal, tuteo) is inconsistent with the formal legal tone needed for warranty and terms.
**Prevention:** Use the brand voice for headlines and microcopy. Use plain, formal wording for warranty, scope, and conditions. Have a Cuban-Spanish speaker proofread the final copy (accents, "¿" and "¡", consistent tuteo).
**Phase:** Phase 3.

### Pitfall 18: Preview deployments and domains indexed or exposed

**What goes wrong:** Preview URLs with unfinished content get shared or indexed, or the `vercel.app` URL and the custom domain compete.
**Prevention:** `noindex` on non-production deployments, a single canonical host (apex or www, with one permanent redirect), HTTPS and HSTS, and a clean 404 page that still shows the WhatsApp CTA. Whether Vercel sets noindex on previews by default was not verified here. [UNVERIFIED]
**Phase:** Phase 6.

---

## Minor Pitfalls

### Pitfall 19: Favicon, theme color, and social images missing
**What goes wrong:** Browser tab shows a default icon. `theme-color` mismatches the midnight header, causing a white flash. **Prevention:** SVG favicon plus PNG fallback, `<meta name="theme-color" content="#0A1628">`, and `color-scheme` set correctly. **Phase:** Phase 5.

### Pitfall 20: Smooth-scroll, parallax, and entrance animations
**What goes wrong:** On older Android devices they cause jank and drain battery during blackouts. **Prevention:** Minimal CSS-only motion, honor `prefers-reduced-motion`, no scroll-jacking. **Phase:** Phase 3.

### Pitfall 21: Unverified logos and trademarks in the "Trabajamos con" strip
**What goes wrong:** Heavy brand logo PNGs (more bytes) and implied endorsement. **Prevention:** Text-only names or small inline SVG wordmarks, only with the owner's confirmation of the relationship (see Pitfall 8). **Phase:** Phase 3.

### Pitfall 22: Currency and unit formatting
**What goes wrong:** Mixing "KW", "kw", "Kw", "kva", "Ah". **Prevention:** Use SI units consistently: `kW`, `kWh`, `W`, with a thin no-break space before the unit (for example `6 kW`). A glossary line explains each once. **Phase:** Phase 3.

---

## Technical Debt Patterns

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Use `fonts.css` from the brand kit directly | Zero font work, brand parity | 447 KB blocking CSS, invisible text on slow links | Never on the shipped site |
| Google Fonts `<link>` | One line | Extra origin, unverified reachability from Cuba | Never |
| Next.js / React SPA for a one-page site | Familiar tooling | JS runtime and hydration cost on slow phones | Only if the team will also ship near-zero client JS |
| Hard-code the WhatsApp number in many places | Fast | Wrong number after a change, missed link | Never; use one constant |
| Phone photos dropped in unprocessed | Quick | Megabytes per page, leaked GPS | Never |
| Vercel Hobby plan | Free | Violates fair use for commercial sites, suspension risk | Never for the production site |
| On-demand image optimization with a framework | Convenient | Quota and cost on host, extra latency on first view | Only for a prototype |
| "Temporary" stock photos | Page looks full | Looks like scam imagery, forgotten at launch | Never; hide the section instead |
| Copy numbers from a distributor's page without a record | Faster copy | Untraceable claims, legal exposure | Never; use `claims.yaml` |
| Skip `claims.yaml` and consent register | Saves an hour | No way to prove sources or consent when challenged | Never |

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| WhatsApp `wa.me` | `+53 5xxx xxxx` with spaces, `+`, or leading 0; text not encoded | `https://wa.me/53XXXXXXXX?text=` + `encodeURIComponent(msg)`; validate `^53[0-9]{8}$` at build |
| WhatsApp on desktop | Assume the chat opens directly | Expect an interstitial; show the number as text and a copy option |
| WhatsApp in-app browsers (Facebook/Instagram) | Assume the same behavior as Safari/Chrome | Test explicitly; keep a visible fallback |
| WhatsApp Business | Using a personal WhatsApp with no greeting or hours | Business app with greeting, away message, quick replies, labels |
| Vercel | Deploying on Hobby; enabling OFAC/geo firewall template; assuming it is reachable from Cuba | Pro plan; no geo rules; real-network test from Havana; static, portable output |
| Vercel Image Optimization | Relying on runtime resizing | Pre-generate AVIF/WebP/JPEG variants at build |
| Google Fonts / GTM / GA4 / Maps / YouTube / reCAPTCHA | Copy-pasting default snippets | Self-host fonts; no analytics or embeds; icons inline; link to Maps instead of embedding |
| Meta Pixel / ads | Adding a pixel for retargeting | Not on the first release; extra origin and consent burden; revisit after reachability is proven |
| Open Graph | Missing or relative `og:image` | Absolute HTTPS URL, small image, tested by pasting into WhatsApp |
| Email (comercial@milanestech.com) | Showing a raw address that gets scraped | Optional `mailto:` link; do not rely on it as a primary channel |
| Custom domain | Using `*.vercel.app` in all printed or shared links | Custom domain and canonical host from day one |

## Performance Traps

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| Base64 fonts in CSS | Huge render-blocking CSS, blank text | Separate WOFF2 subset files, `font-display: swap` | Immediately on slow links |
| Unoptimized hero or gallery images | Slow first paint, user abandons | AVIF/WebP, `srcset`, size cap, lazy-load below the fold | Any page over about 0.5-1 MB on mobile data |
| Framework hydration for a static page | Late interactivity, long main-thread work on cheap phones | Static HTML, minimal or no JS | Low-end Android devices |
| Multiple third-party origins | Extra DNS/TLS round trips, possible blocks | Single origin | High-latency links, any blocked origin |
| Autoplay video or carousel | Large downloads, battery drain | Poster image, no autoplay, no slider | Data-metered users |
| Redirect chains (http, www, apex, trailing slash) | Several extra round trips | One canonical redirect, HSTS | High-RTT links |
| No cache headers | Re-download on every visit | Hashed asset names with `immutable` | Returning visitors |
| Layout shifts from late fonts and images | Buttons jump, mis-taps on WhatsApp CTA | Width/height, size-adjusted fallback font | Slow loads |
| Sticky CTA bar plus cookie/consent bar | Covers content on small screens | No consent bar needed with zero trackers; one slim sticky CTA | 320-360 px wide phones |

## Security Mistakes

| Mistake | Risk | Prevention |
|---------|------|------------|
| Photos with EXIF GPS | Customer home locations exposed; theft targeting (high-value equipment) | Strip all metadata before commit |
| Visible street names, house numbers, and plates in photos | Same as above, and privacy law exposure | Crop or blur, publish only municipio |
| WhatsApp number scraped by bots | Spam, and possible impersonation | WhatsApp Business filters; publish only the official number and say it is the only one |
| Impersonation of the brand (fake pages, fake numbers) | Diaspora payers lose money; brand damage | Official-number notice, registry and address on page, advise verifying via the official line |
| Mixed content or non-HTTPS custom domain | Browser warnings kill trust | HTTPS only, HSTS, valid certificate on the final domain |
| Loose third-party scripts | Supply-chain and blocking risk | None; a strict CSP (`default-src 'self'`) is feasible with zero third parties |
| Secrets or private data committed (consent records, client chats) | Leak via public repo | Keep consent register and chat evidence out of the repo |
| Account takeover of the host/domain account | Defacement; payers redirected to a scam number | 2FA on registrar, host, and Git; limit who can change the number constant |

## UX Pitfalls

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| CTA says "Contáctanos" with no context | Visitors do not know what happens next | "Escríbenos por WhatsApp" with a one-line promise of what the first reply covers (only what is true) |
| Leading with brand or technical specs | Cannot tell in seconds what solves their blackouts | Lead with the need: "Respaldo eléctrico para tu casa en La Habana" and need cards |
| Listing every brand and model | Choice paralysis; spec-sheet claims | Needs first; brand names small; recommendation in WhatsApp |
| Generic stock imagery | Reads as a scam | Real photos of installations and equipment |
| Ambiguous coverage | Out-of-city leads, wasted chats | "Solo La Habana" visible near every CTA |
| Diaspora and local buyers mixed in one flow | Payer abroad is confused about who does what | Separate, short "Compras desde el exterior" block |
| Tiny tap targets and low contrast | Mis-taps on cheap phones, glare | 44 px CTA, 16 px text, contrast table above |
| Long unbroken page with no anchor navigation | Hard to find the CTA again | Sticky, small WhatsApp CTA; short sections |
| English words and jargon ("all-in-one", "kWh") unexplained | Confuses non-technical buyers | Explain once in plain Spanish ("todo en uno: inversor y batería en un solo equipo") |

## "Looks Done But Isn't" Checklist

- [ ] **WhatsApp CTA:** often missing a real test on iOS, Android, desktop and an in-app browser. Verify the right chat opens with the encoded message intact (ñ, é, ¿, ¡, line breaks).
- [ ] **WhatsApp number:** still a placeholder or the wrong line (PROJECT.md says it is pending). Verify `^53[0-9]{8}$` at build time and that the number is on WhatsApp Business.
- [ ] **Cuba reachability:** tested only from abroad. Verify a screen capture from ETECSA mobile data and one from a home connection in Havana, plus an OONI measurement if possible.
- [ ] **Hosting plan:** left on Hobby. Verify Pro (or another approved host) and that the account holder is known.
- [ ] **Fonts:** brand `fonts.css` still linked. Verify no base64 fonts, `font-display: swap`, total font weight within budget, and the Spanish glyphs plus the É in the logo render.
- [ ] **Images:** original phone photos committed. Verify AVIF/WebP, size caps, `width`/`height`, EXIF stripped, hero not lazy-loaded.
- [ ] **Page weight:** passes in the lab but not under throttling. Verify transferred size and time to usable CTA on Slow 3G / high-RTT, on a low-end phone profile.
- [ ] **Third parties:** a stray embed, font link, or analytics snippet. Verify the Network panel shows a single origin.
- [ ] **Claims:** copy with numbers that have no source. Verify every figure in `claims.yaml` with a datasheet link, date, and model scope, and that kW and kWh are never swapped.
- [ ] **"6 kW / 15 kW":** labels not reconciled with real products. Verify with the owner what each number measures (power or energy) and which model each refers to.
- [ ] **Warranty, delivery time, payment forms:** drafted by the team. Verify they match the owner's exact text.
- [ ] **Brands strip:** logos or "oficial" wording without permission. Verify the relationship and the allowed wording.
- [ ] **Testimonials/photos:** consent not recorded. Verify a consent entry per person and use, and that no street, plate, face of a minor, or phone number is visible.
- [ ] **Identity and trust:** missing legal name, address, and named person. Verify what the owner approved to publish.
- [ ] **Contrast:** accent colors tuned on a dark preview only. Verify the teal-on-midnight, copper-on-cream, and white-on-green combos are not used for text; run axe and Lighthouse.
- [ ] **Link preview:** Open Graph set but untested. Verify by pasting the production URL into WhatsApp and Facebook and checking title, image, and description.
- [ ] **SEO basics:** `lang`, title, description, canonical, `robots.txt`, `sitemap.xml`, JSON-LD without invented prices or reviews, preview deployments `noindex`.
- [ ] **Accessibility:** keyboard focus visible on dark, `alt` text in Spanish, reduced motion honored, text zoom to 200% does not break layout.
- [ ] **Fallback contact:** a second number or e-mail is visible and tested.
- [ ] **Recovery:** a static export, DNS and domain credentials, and a "change the number" procedure are written down and tested.

## Recovery Strategies

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| Site unreachable from Cuba on Vercel | MEDIUM | Repoint DNS to another static host (static output makes this a DNS change); retest from Havana; communicate the unchanged custom domain |
| Hobby plan suspension | LOW | Upgrade to Pro, or redeploy elsewhere from the static export |
| Wrong or banned WhatsApp number | LOW | Change the one constant, redeploy, re-test `wa.me`; update printed links; announce the official number |
| Overpromised spec reaches production | MEDIUM-HIGH | Remove or correct the copy immediately; add `claims.yaml` review; honor any customer who relied on it; legal review |
| Testimonial/photo consent challenged | MEDIUM | Remove at once, document, apologize, replace with consented content, tighten the consent register |
| Heavy page already live | LOW | Re-run the image/font pipeline, enforce the budget in the build, redeploy |
| Contrast failure found after launch | LOW | Change CSS tokens (sage for accents on dark, midnight text on green), re-audit |
| Impersonator uses the brand | MEDIUM | Publish a notice naming the official number only; report fake pages; keep identity block current |
| Link preview wrong in WhatsApp | LOW | Fix OG tags; WhatsApp caches, so change the image filename or URL query and re-share |
| Account or domain compromised | HIGH | Registrar and host recovery, rotate credentials, verify DNS, announce the official number |

## Pitfall-to-Phase Mapping

Suggested phase names (the roadmapper may rename or merge them):

1. **Content and claims contract** (owner inputs, `claims.yaml`, consent process, account and hosting decisions)
2. **Design system and performance foundation** (tokens with checked contrast, font subset, image pipeline, page budget)
3. **Page build** (sections, CTAs, copy, WhatsApp links)
4. **Trust and social proof** (identity block, diaspora section, real photos and testimonials)
5. **SEO and sharing** (meta, OG, JSON-LD, sitemap)
6. **Deploy, verify, launch gate** (Cuba reachability test, device tests, copy review, recovery runbook)

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| 1. Unreachable from Cuba | Phase 1 (portable static output), Phase 6 (test) | Screen capture from ETECSA mobile and home network in Havana; OONI Probe if possible |
| 2. Account, billing, plan | Phase 1 (decision), Phase 6 (runbook) | Pro plan confirmed; account holder recorded; static export stored |
| 3. Third-party scripts | Phase 2, enforced in Phase 3 | Network panel shows one origin; CI grep finds no external hosts |
| 4. Brand `fonts.css` reuse | Phase 2 | CSS under budget; no base64 fonts; `font-display: swap`; glyph test |
| 5. Heavy images | Phase 2 (pipeline), Phase 4 (content) | Page-weight budget passes in the build |
| 6. Lab vs real performance | Phase 2, Phase 6 | Throttled Slow 3G and low-end device profile pass; real-device check |
| 7. `wa.me` mistakes | Phase 3, Phase 6 | Real test on iOS, Android, desktop, in-app browser; number regex in build |
| 8. Overpromised specs | Phase 1, Phase 3, Phase 6 | `claims.yaml` coverage check; owner copy sign-off; kW/kWh review |
| 9. Diaspora trust | Phase 4 (inputs from Phase 1) | Identity block approved; real photos only; payment text from owner |
| 10. Consent and photos | Phase 1 (process), Phase 4 | Consent register complete; EXIF stripped; no identifiers visible |
| 11. Contrast | Phase 2, Phase 3, Phase 6 | axe/Lighthouse clean; contrast table re-run on final tokens |
| 12. SEO and previews | Phase 5 | WhatsApp paste test; structured data test; canonical and robots check |
| 13. No-price anxiety | Phase 3 | Owner review of CTA/context copy; prefilled message variants |
| 14. Single-channel risk | Phase 1, Phase 6 | Fallback contact visible; number-swap procedure tested |
| 15. Placeholder leakage | Phase 1, Phase 3, Phase 6 | Build-time check for placeholders; content-status sign-off |
| 16. Coverage claims | Phase 3 | "Solo La Habana" near each CTA |
| 17. Voice and proofreading | Phase 3 | Native Cuban Spanish proofread |
| 18. Preview and domain hygiene | Phase 6 | Preview noindex confirmed; single canonical host |

## Research Flags for Roadmap

- **Needs deeper research or owner input before building:** (a) what "6 kW" and "15 kW" mean for the actual products and models sold (Pitfall 8); (b) Cuba reachability of the chosen host from real Cuban networks (Pitfalls 1, 3); (c) current OFAC rules for payments to a Cuban private business from the payer's country, and what the page may say about payment (Pitfall 9); (d) Cuban advertising and consumer rules as they apply to the warranty and claims wording (Pitfalls 8, 10).
- **Standard patterns, unlikely to need more research:** font subsetting, image pipeline, `wa.me` construction, Open Graph, contrast fixes.

## Sources

Confidence tags follow the Verification Legend. Search summaries only; most primary pages could not be fetched in this session.

- Vercel, "Block OFAC sanctioned countries" firewall rule template (uses `X-Vercel-IP-Country`): https://vercel.com/templates/vercel-firewall/block-ofac-sanctioned-countries-firewall-rule [OFC, summary]
- Vercel Community, request to reconsider geo-blocking of Syria: https://community.vercel.com/t/request-to-reconsider-geo-blocking-of-syria/15550.md [SEC, summary]
- Vercel Hobby plan and fair use guidelines (non-commercial only): https://vercel.com/docs/plans/hobby and https://vercel.com/docs/limits/fair-use-guidelines [OFC, summary]
- Ablove et al., "Digital Discrimination of Users in Sanctioned States: The Case of the Cuba Embargo", USENIX Security 2024: https://www.usenix.org/conference/usenixsecurity24/presentation/ablove [OFC, abstract-level]
- Lawfare summary of that study: https://lawfaremedia.org/article/how-geoblocking-limits-digital-access-in-sanctioned-states [SEC]
- Google Business Profile supported countries (Cuba not supported): https://support.google.com/business/answer/6270107 [OFC, summary]
- Google publisher sanctions compliance: https://support.google.com/publisherpolicies/answer/11128499 [OFC, summary]
- 9to5Google on Google services in Cuba and sanctions: https://9to5google.com/guides/sanctions/ [SEC, dated]
- Mincom list of blocked US sites and services: https://www.mincom.gob.cu/es/printpdf/4935 [SEC, PDF not read]
- GitHub and trade controls: https://docs.github.com/en/site-policy/other-site-policies/github-and-trade-controls [OFC, summary]
- OONI Cuba measurements: https://explorer.ooni.org (Cuba web connectivity records) [SEC]
- WhatsApp click-to-chat help: https://faq.whatsapp.com/5913398998672934/ [OFC, summary]; construction guides: Chatfuel, Mailchimp, Bird [SEC]
- Cuba phone numbering (8 digits, mobile prefix 5): ITU/Mincom filing via https://www.itu.int/oth/T0202000033 and https://sent.dm/en/resources/phone-number-standards/cu [SEC]
- MUST HBP1800 all-in-one ESS page (1.2-10 kW, 1,280-15,360 Wh, surge table): https://www.mustpower.com/product/hbp1800-series-all-in-one-ess-1-2kw-10kw-1280wh-15360wh/ [OFC, summary]; HBP1800 MT listing (inverter 2 y, battery 5 y): https://www.mustpower.com/product/hbp1800-mt-series-3kw-5-2kw-3072wh-5120wh/ [OFC, summary]
- Cuban data plan prices: Fonoma help article https://help.fonoma.com/es/articles/11345336-all-mobile-data-plan-prices-in-cuba and Bloomberg Linea [SEC, undated, not current-tariff verified]
- Scam environment: periodicocubano.com ("Cubana fue estafada, perdió 75.000 CUP..."), directoriocubano.info and cibercuba.com (AI-assisted scams against families abroad) [SEC]
- Cuba sanctions: Executive Order 14404 (1 May 2026) at whitehouse.gov; Cuba Sanctions Regulations, Federal Register 2026-19977; Cuban Assets Control Regulations amendments, Federal Register 2026-19973; OFAC FAQs (1251-1273); Holland & Knight summaries [OFC/SEC; text on remittances and private sector not read]
- Cuban norms: Decreto 167 de Comercio Interior (misleading advertising; warranties), Decreto-Ley 88/2024 (mipymes), Decreto-Ley 103/2025 (marcas) [SEC, via directoriocubano.info and FAOLEX summaries; Gaceta texts not read]
- Cuba Ley 149 de Protección de Datos Personales (Gaceta 25 Aug 2022; in force 21 Feb 2023): Mincom, Baker McKenzie, DataGuidance summaries [SEC; article text not read]
- Brand tokens and fonts: local `milanes-propuestas` skill, `references/brand.md` and `assets/fonts.css` [CALC from local files]
- Contrast ratios: computed with the WCAG 2.x relative-luminance formula from brand hex values [CALC]

---
*Pitfalls research for: Spanish-language WhatsApp-conversion landing page, all-in-one battery backup, La Habana*
*Researched: 2026-12-14*
