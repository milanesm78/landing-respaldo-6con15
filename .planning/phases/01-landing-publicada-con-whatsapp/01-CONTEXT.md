# Phase 1: Landing publicada con WhatsApp - Context

**Gathered:** 2026-12-14
**Status:** Ready for planning

<domain>
## Phase Boundary

A visitor on a phone opens the Vercel preview URL and sees a Milanés Soluciones page about blackouts. They start a WhatsApp chat with +53 5505 4254 in one tap, and the chat opens with a prefilled message that carries a `Ref: web-…` tag. The page has three parts: a hero, a contact block and a minimal footer, plus a fixed WhatsApp bar on mobile. The phase also sets up automated checks for the budgets: at most 300 KB on first load, zero third-party requests, and WCAG AA contrast. It covers CONV-01..05, DEPL-01 and PERF-01..03.

Not in this phase: need selector, the full "todo en uno" explanation (the hero subtitle gives a one-line version; the full explainer, NEED-02, moves to the phase about the unit — owner decision 2026-12-15), figures, calculator, abroad path, photos, testimonials, FAQ, the list of 5 municipios, company legal footer, OG/SEO metadata. All of these belong to Phases 2-5.

</domain>

<decisions>
## Implementation Decisions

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
- **D-15:** The fixed mobile CTA is a **full-width bottom bar** with text and icon. It appears after the visitor scrolls past the hero, is done with CSS only (sticky/fixed), and works without JS. If JS is used only to decide when it appears, the bar must still be reachable when JS is off. Respect the safe-area inset and do not cover the contact block's text. **Owner decision 2026-12-15 (plan check):** the bar must never cover the number, the official-number notice or the helper at any scroll position (hidden/underneath while that panel crosses the bottom band, CSS only); the contact heading and intro may pass under it briefly. Deploy target: production on the free `*.vercel.app` domain (noindex) satisfies «Vercel preview URL». Hero CTA in first viewport is required at widths ≥ 360 px; 320 px excluded (no horizontal overflow still required).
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
Reference canvas: https://claude.ai/artifact/C7QrVWEiN2YGmf7zNLRwpP (artboards: Verde-oscuro, Titulares, Estados, Luz).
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

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project scope and rules
- `.planning/ROADMAP.md` — Phase 1 goal, success criteria, notes; Cross-Cutting Rules (one WhatsApp source, budgets, never-on-page list)
- `.planning/REQUIREMENTS.md` — CONV-01..05, DEPL-01, PERF-01..03
- `.planning/PROJECT.md` — Core value, constraints (zero hallucination, Vercel, Spanish only), Key Decisions
- `.planning/STATE.md` — Blockers (Vercel Hobby non-commercial; Cuba reachability check recommended on the Phase 1 URL)

### Stack and research
- `.claude/CLAUDE.md` — Stack: Astro 7.5.1 static, plain CSS tokens, Fonts API with local WOFF2 subsets (400/700 only; no `→` glyph in Fraunces/Inter/Unica One), wa.me link rules
- `.planning/research/SUMMARY.md` — consolidated research
- `.planning/research/STACK.md` — fonts plan, image plan, WhatsApp link details
- `.planning/research/ARCHITECTURE.md` — `lib/whatsapp.ts`, `WaButton.astro`, `StickyWa.astro`, content layer
- `.planning/research/PITFALLS.md` — known pitfalls
- `.planning/research/FEATURES.md` — feature landscape and anti-features

### Brand
- `/root/.claude/plugins/synced/aa1d4775-16a5-405d-b337-9019d11ee97d_9d0c93c8-4598-4642-8347-8c663379534c/milanes-propuestas/skills/milanes-propuestas/references/brand.md` — palette, fonts, title pattern (milanes-propuestas skill)
- `/root/.claude/plugins/synced/aa1d4775-16a5-405d-b337-9019d11ee97d_9d0c93c8-4598-4642-8347-8c663379534c/milanes-propuestas/skills/milanes-propuestas/assets/fonts/` — source TTFs (12 files) to subset into WOFF2

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None in the repo: greenfield (only `.planning/` and `.claude/` exist).
- Brand TTFs and tokens come from the `milanes-propuestas` skill (paths above).

### Established Patterns
- None yet; this phase sets them: one `WaButton` atom as the only place a wa.me link is written, brand tokens as CSS custom properties, and budget checks in the build/CI.

### Integration Points
- Vercel static deployment (preview domain), `noindex` from the first deploy (ROADMAP Phase 1 notes).

</code_context>

<specifics>
## Specific Ideas

- Hero "like the cover of the proposals": midnight background, Fraunces title with an italic accent.
- Computed contrast reference (WCAG formula, this session): cream on midnight 14.41; sage on midnight 7.78; copper on midnight 5.41; teal on midnight 2.84 (fails); #075E54/white 7.67; #128C7E/white 4.14 (fails); #25D366/white 1.98 (fails); #25D366/midnight 9.14.
- The number +53 5505 4254 is listed in `brand.md` as one of the Director's commercial numbers. PROJECT.md / REQUIREMENTS.md lock it as the sales WhatsApp line.

</specifics>

<deferred>
## Deferred Ideas

- Listing the 5 municipios: Phase 4 (COVR-01).
- Company legal identity in the footer: Phase 4 (TRUST-01, owner approval).
- Hero photo: Phase 4, once "Contenido de ejemplo" labelling exists (Phase 3).

</deferred>

---

*Phase: 01-landing-publicada-con-whatsapp*
*Context gathered: 2026-12-14*
