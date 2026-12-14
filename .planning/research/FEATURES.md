# Feature Landscape

**Domain:** Landing page de generación de leads (solo WhatsApp, sin precios) para venta e instalación de sistemas de respaldo eléctrico todo en uno (inversor + batería, sin paneles) en La Habana, Cuba
**Project:** Landing de respaldo eléctrico, Milanés Soluciones
**Researched:** 2026-12-14
**Mode:** Ecosystem (features) + sourced equipment specs
**Overall confidence:** MEDIUM for feature recommendations (synthesis plus thin sector sources); LOW to MEDIUM for every spec number (see "Provenance warning")

---

## Provenance warning (read before using any number)

In this research session every manufacturer host (mustpower.com, mustsolar.com, srnesolar.com, solisinverters.com, victronenergy.com, felicitysolar.com, cdn.shopify.com, enfsolar.com, dura-solar.de) was blocked by the network proxy (HTTP 403 / DNS failure). **No datasheet PDF or product page was opened directly.** All spec values below were extracted from web-search result digests that quote those pages. The `classify-confidence` seam rates this provider (`websearch`) as **LOW** unless cross-checked.

Consequences for the roadmap:

1. Treat every number in "Equipment spec ranges (sourced)" as a **candidate to verify**, not a publishable fact. Before any number goes on the landing, a human (or a session with network access to the manufacturer hosts) must open the cited URL and confirm the value against the PDF/product page.
2. Where two independent search results agreed, confidence is marked MEDIUM. Where only one digest gave the value, or digests conflicted, it is marked LOW.
3. Nothing was filled from memory. Items not found are marked **NOT FOUND**.
4. Recommended gate: a `verify-specs` task that produces a `specs.json` (value, unit, model, URL, date checked, checked-by) and the landing build reads only from that file.

---

## Table Stakes

Features visitors expect. Missing = the page feels untrustworthy or the visitor cannot act. Complexity is build effort for a static Vercel site.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Botón WhatsApp con mensaje prellenado (wa.me link), visible en el primer pantallazo y repetido a lo largo de la página | The only conversion; sector guidance says CTA above the fold and repeated (WebFX/Apexure-type solar guides recommend lead capture high on the page and multiple CTAs) | Low | Prefill must vary by section/persona (ver Diferenciadores). Barra/botón flotante en móvil. Needs WhatsApp number from user (pending). |
| Titular que nombra el problema (apagones) y la solución en una frase | Visitor decides in seconds (Core Value) | Low | Español cubano; sin jerga técnica en el titular. |
| Selector "¿Qué necesitas respaldar?" por necesidad: casa pequeña / casa con split o más carga / negocio | PROJECT.md decision: present by need, not by brand or datasheet | Low-Med | 3 tarjetas, cada una con: qué corre, aproximado de horas, botón WhatsApp prellenado con esa necesidad. |
| Explicación de qué es un equipo "todo en uno" (inversor + batería en un solo cuerpo, sin paneles, carga de la red cuando hay corriente) | Product category is new to many buyers; Cuban press describes these units as "simpler" than classic panel+inverter+bank installs (directoriocubano.info) | Low | 3 pasos: se carga cuando hay corriente, se va la luz, cambia solo al respaldo. |
| Qué respalda y qué NO (lista honesta de aparatos por clase 6 kW / 15 kW) | Biggest source of post-sale disputes is "it didn't run my AC" | Med | Cifras solo desde la tabla verificada. Ver sección autonomía. |
| Autonomía explicada con la fórmula (kWh útiles / kW de carga) y ejemplos | Honest, differentiating vs. vague "horas de respaldo" claims; also protects the business | Med | Ver "Cómo calcular autonomía". Mostrar como calculadora estática simple o tabla fija (sin backend). |
| Cobertura explícita: "Instalamos solo en La Habana" | PROJECT.md constraint; avoids unqualified leads from other provinces | Low | Cerca del CTA y en el pie. |
| Sección "Trabajamos con": MUST, InfiniSolar, SRNE, Solis, Felicity Solar, Victron Energy | Brand familiarity = trust; user requirement | Low | Logos livianos (SVG) o solo texto. Cuidado: derechos de logos y no implicar "distribuidor oficial" sin confirmación. |
| Prueba social real: fotos de instalaciones, fotos de producto, testimonios | Trust signals near the top are the main lever in a sector with fly-by-night sellers (solar landing-page case studies) | Low-Med | Material lo aporta el usuario (pendiente). Imágenes comprimidas (WebP/AVIF), lazy-load. Nunca stock photos ni testimonios inventados. |
| Instalación profesional (montaje limpio y estético) con fotos antes/después | Cubans value that the unit "se vea bien"; PROJECT.md differentiator | Low | Depende de fotos reales. |
| Garantía y soporte en Cuba | Top objection for a purchase of this size | Low | **Texto exacto lo da el usuario**; no inventar plazos ni cobertura. Si no hay texto, mostrar solo "garantía y soporte en Cuba" sin cifras. |
| Pago flexible, incluido pago desde el exterior | Key for the family-abroad buyer | Low | **Formas de pago las da el usuario**; no nombrar métodos no confirmados. |
| FAQ corto (6 a 8 preguntas) | Pre-answers objections so WhatsApp conversations start warmer | Low | Ver lista de preguntas abajo. |
| Carga rápida en móvil con conexión lenta | Constraint; vendor-reported benchmark says sub-2 s pages convert better (LOW confidence, marketing source) | Med | HTML estático, sin frameworks pesados de JS, fuentes con subset y `font-display: swap`, imágenes responsive, sin video autoplay ni embeds de terceros. Presupuesto sugerido: primera carga bajo ~150 KB sin imágenes (target de diseño, no cifra de fuente). |
| Identidad Milanés Soluciones (azul medianoche; Fraunces, Inter, JetBrains Mono, Unica One) | User requirement | Low-Med | Fuentes: solo los pesos usados, formato woff2. |
| Datos de la empresa visibles (Milanés Soluciones SURL, La Habana) | Legitimacy for buyers sending money | Low | Nombre legal, dirección/zona si el usuario la da. |
| Sin precios, sin compra en línea | Out of scope by decision | None | Mensaje: "Te damos el precio por WhatsApp según tu caso". Evitar que parezca ocultar: explicar que el precio depende del equipo y la instalación. |
| Metadatos básicos (title, description, OG image) y compartible por WhatsApp | The page will be shared in WhatsApp chats; link preview matters | Low | OG image ligera (~100 KB o menos como meta de diseño). |
| Medición mínima de conversiones (clics al botón WhatsApp) | Success metric = chats started from the landing | Low | Vercel Analytics o evento ligero; sin scripts pesados ni cookies. Note: only click can be measured, not message sent. Use parámetro `?ref=` o texto prellenado distinto por sección para atribuir. |

### FAQ sugerido (contenido, no cifras)

1. ¿Qué pasa cuando se va la luz? (cambio automático; tiempo solo con cifra verificada)
2. ¿Cuántas horas me dura? (remite a la fórmula y a WhatsApp)
3. ¿Puedo poner un split? (depende de tamaño y de horas deseadas)
4. ¿Necesito paneles? (no; se carga de la red cuando hay corriente; paneles quedan fuera de alcance)
5. ¿Instalan fuera de La Habana? (no)
6. ¿Cómo pago si vivo fuera de Cuba? (texto del usuario)
7. ¿Qué garantía tiene? (texto del usuario)
8. ¿Cuánto demora la entrega e instalación? (solo con dato del usuario)

---

## Differentiators

Features that set the page apart. Not expected, but they raise WhatsApp starts or lead quality.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Tres entradas por comprador: "Para mi casa", "Para mi familia en Cuba (compro desde el exterior)", "Para mi negocio" | Same equipment, different worry. Each gets its own message, its own prefilled WhatsApp text and its own proof | Med | Ver "Los tres compradores". Puede ser una sola página con anclas y tabs; no multi-página. |
| Calculadora de autonomía estática ("suma tus aparatos") con vatios típicos y DoD/eficiencia visibles | Turns the formula into an interactive, honest answer; produces a pre-qualified WhatsApp message ("Tengo nevera + 2 ventiladores + split 12 000 BTU, quiero ~8 h") | Med | JS pequeño (<5 KB) sin librerías. Resultado como rango, nunca valor único. El mensaje de WhatsApp se arma con la lista elegida. Datos de vatios desde fuentes citadas (ver tabla de cargas). |
| Mensaje prellenado inteligente (necesidad + persona + aparatos) | Lead arrives qualified; salesperson skips 3-4 questions | Low-Med | `wa.me/<num>?text=` con `encodeURIComponent`. Probar en WhatsApp Android/iOS/Web. |
| "Ya en La Habana, instalado por nosotros" frente a enviar desde EE. UU. | Press and shops describe sea shipping to Cuba at 20 to 60+ days from warehouse arrival plus customs checks (periodicocubano.com, directoriocubano.info digests); local stock + installation removes that wait and risk | Low | **Solo si el usuario confirma stock local y plazos.** Sin cifra de días hasta que la dé el usuario. |
| Guía para familiares en el exterior: "qué decirle a tu familia", qué datos pedimos (zona, aparatos, foto del breaker/contador), cómo se confirma la entrega (foto/video de instalación) | Overseas buyers' core fear is paying for something they cannot see. Cuban diaspora press frames spending on power equipment as a growing dollar burden financed from abroad | Med | Confirmaciones de entrega con foto/video como proceso, solo si el negocio realmente las hace. Pedir al usuario. |
| Sección negocio/mipyme: "que no se pare el negocio" (nevera de ventas, POS/WiFi, cámara frigorífica pequeña, bombeo) | Mipymes lose sales during outages; they buy on continuity, not on gadgets | Low-Med | Respaldo no es sistema ilimitado: explicar carga crítica vs total. Factura/comprobante para mipymes solo si el usuario lo ofrece. |
| Galería "Así queda instalado" con tipos de pared/ubicación | The "se ve bien" criterion from PROJECT.md is not served by datasheets; photos serve it | Low | Mejor 6 a 9 fotos reales, optimizadas, antes que muchas. |
| Lenguaje de cubano real ("se va la luz", "la nevera", "el split") y respuesta rápida prometida solo si es cierta | Tone builds trust; speed-to-lead matters in chat sales | Low | No prometer "respondemos en 5 min" sin que el usuario lo garantice. Horario de atención visible si lo da el usuario. |
| Comparativa honesta "6 kW vs 15 kW: cuál te toca" en 4 filas (aparatos, horas, tipo de casa, instalación) | Pre-sells the larger system only to those who need it; reduces mismatch | Low-Med | Cifras solo de la tabla verificada. |
| Sello "Garantía y soporte en Cuba" con enlace directo a WhatsApp de soporte (si hay línea separada) | Post-sale support is the actual differentiator vs. informal social-media sellers | Low | Depende de lo que el usuario ofrezca. |
| Bloque de seguridad ("instalación con protecciones, breaker, tierra") | Fire/safety anxiety with lithium batteries is real; professional install is the answer | Low | Redactar solo lo que el instalador de verdad hace; no citar normas no verificadas. |

---

## Anti-Features

Features to deliberately NOT build.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Precios, "desde $X", o rangos de precio | Out of scope; user gives price only after contact; Cuban market prices move fast | "Precio por WhatsApp según tu caso" |
| Carrito, pago en línea, checkout | Out of scope; the sale closes in chat | Botón WhatsApp |
| Formulario de contacto con campos (nombre, correo, teléfono) | Adds friction and needs a backend/email; WhatsApp is the form | Mensaje prellenado; si hace falta, un solo `mailto` o nada |
| Fichas técnicas por marca/modelo, catálogo por marca | Contradicts "por necesidad"; invites price comparison with grey-market sellers; spec errors become legal exposure | Rangos por clase (6 kW / 15 kW) con fuente; marca y modelo concretos por WhatsApp |
| Promesas absolutas: "respalda toda tu casa", "X horas garantizadas", "sin apagones" | Autonomy depends on load; absolute claims cause disputes and break the zero-hallucination constraint | Fórmula, rangos y "depende de lo que conectes" |
| Cifras de garantía, plazos de entrega, métodos de pago inventados | PROJECT.md constraint: only user-supplied data | Placeholder visible en el build hasta que el usuario dé el texto, y test que falle si queda el placeholder |
| Mencionar o vender paneles solares, ofrecer "ampliar con paneles" como CTA | Out of scope; audience cannot install panels | Una línea: "No necesitas paneles" |
| Versión en inglés / selector de idioma | Out of scope | Solo español |
| Chatbot, widgets de chat de terceros, pixeles de seguimiento, mapas embebidos, video autoplay, carruseles pesados | Slow/expensive connections in Cuba; third-party scripts hurt load | HTML/CSS estático, enlaces simples |
| Testimonios o fotos de banco de imágenes o generadas | Destroys trust if detected; legal/ethical risk | Solo material real del cliente, con permiso |
| Cobertura "toda Cuba" o "envíos a Cuba" | Coverage is La Habana only | "Instalación solo en La Habana" |
| Mostrar números de capacidad de marcas específicas como si fueran de todo el catálogo | Different models of the same brand differ widely (ver tabla) | "Rangos generales de la clase" con nota "según modelo" |
| Contadores falsos de urgencia ("quedan 3 unidades") | Fake scarcity; breaks trust | Disponibilidad real por WhatsApp |
| Mostrar una comparación contra competidores por nombre | Legal risk, adds nothing | Hablar de lo propio: instalación, soporte, pago |

---

## Los tres compradores (qué mensaje, qué prueba, qué prefill)

| Comprador | Preocupación principal | Contenido recomendado | Prefill WhatsApp (ejemplo, español cubano) |
|-----------|-----------------------|-----------------------|--------------------------------------------|
| **Hogar en Cuba** | "¿Me aguanta la nevera, los ventiladores y el split? ¿Cuántas horas?" | Selector por necesidad, aparatos típicos, autonomía con fórmula, fotos de instalaciones en casas | "Hola, quiero respaldo para mi casa. Tengo [nevera / ventiladores / TV / split]. ¿Qué equipo me recomiendan?" |
| **Familia en el exterior** | "¿Es real, me lo instalan, cómo pago, cómo sé que quedó bien?" | Bloque propio: qué datos necesitamos de su familiar, cómo se paga desde fuera (texto del usuario), confirmación de instalación con foto/video (si aplica), contacto con el familiar en La Habana | "Hola, escribo desde [país]. Quiero un sistema de respaldo para mi familia en [municipio], La Habana. ¿Cómo funciona el pago y la instalación?" |
| **Mipyme / negocio** | "No puedo perder la jornada; ¿qué mantengo prendido y cuánto tiempo?" | Cargas críticas vs totales, ejemplos (nevera de venta, POS, WiFi, luces, bomba), clase 15 kW cuando aplique, instalación limpia y discreta | "Hola, tengo un negocio en [municipio], La Habana. Quiero respaldar [equipos]. ¿Qué equipo necesito?" |

Dependencias de contenido: bloque exterior necesita (a) texto de formas de pago (usuario), (b) proceso de confirmación (usuario), (c) cobertura clara. Bloque mipyme necesita ejemplos de cargas con vatios verificados (tabla de cargas más abajo) y, si se ofrece, facturación (usuario).

---

## Equipment spec ranges (sourced)

**Reading rules.** `Confianza` is per the provenance warning: no page was opened directly; digests came from the `websearch` provider (LOW by seam). MEDIUM = value quoted consistently in two or more separate search results or both a manufacturer page and a second listing. Model names are exactly as they appeared. `NOT FOUND` means no source value was returned; nothing was inferred.

### A. Anchor unit (user-confirmed): MUST HBP33-6048 TLV

User states this is the MUST model they sell. It is the reference for the "~6 kW class".

| Spec | Value found | Source (URL) | Model/page | Confianza |
|------|-------------|--------------|-----------|-----------|
| Inverter rated output | 6000 W (pure sine wave) | https://www.mustpower.com/product/hbp3300-tlv-series-ac120v120v-2-6kw (also mirrored: https://www.mustsolar.com/product/hbp3300-tlv-series-ac120v120v-2-6kw/ , https://www.mustups.com/product/hbp3300-tlv-series-ac120v120v-2-6kw/) | HBP33-6048 TLV, series HBP3300 TLV "2KW-6KW / 7168Wh-14338Wh" | MEDIUM (two searches agree; page not opened) |
| Battery integrated | Yes, all-in-one: series page title lists energy 7168 Wh to 14338 Wh | same page | HBP3300 TLV series | MEDIUM |
| Battery energy, 6 kW model | 14338 Wh = 51.2 V x 280 Ah (LiFePO4-type pack per search wording "51.2V 280Ah"; chemistry not explicitly confirmed in digests) | same page | HBP33-6048 TLV (5 kW and 6 kW models) | MEDIUM |
| Battery energy, 2 and 3 kW models | 7168 Wh = 25.6 V x 280 Ah | same page | HBP3300 TLV 2/3 kW | MEDIUM |
| Battery system nominal voltage | 48 VDC | same page | HBP33-6048 TLV | MEDIUM |
| Max continuous charge / discharge current (battery) | 100 A / 100 A | same page (digest) | HBP3300 TLV 48 V | LOW (single digest) |
| AC (grid) charge current at nominal input | 40 A for the 6 kW model (series list: 30 A, 35 A, 40 A, 40 A for 2/3/5/6 kW) | same page (digest) | HBP33-6048 TLV | LOW to MEDIUM |
| Transfer time | 10 ms (max) | MUST TLV spec table via search digest; related older doc says 15 ms max AC-to-DC and DC-to-AC: https://cdn.enfsolar.com/z/pp/3ke7v9dfi0/10-EP3300-TLV.pdf (EP3300 TLV, a different product line) | HBP33-6048 TLV (10 ms); EP3300 TLV (15 ms) | LOW (conflict between product lines; do not publish a number until the HBP datasheet is opened) |
| Surge / peak power | 18000 VA for **PV33-6048 TLV** (inverter-only sibling); series stated "3x surge power" for EP3300 TLV. Not found for HBP33-6048 TLV itself | https://www.mustpower.com/product/pv3300-tlv-series-36kw/ ; https://cdn.enf.com.cn/z/pp/xeo97g6uy/New-PV3300-TLV-MUST.pdf ; https://cdn.enfsolar.com/z/pp/3ke7v9dfi0/10-EP3300-TLV.pdf | PV33-6048 TLV (not HBP) | LOW (HBP-specific surge **NOT FOUND**; sibling value must not be assumed) |
| Motor-start capability | Datasheet: "heavy-duty surge capability starting electric motor loads up to 3HP" for the PV3300 family; spec table shows "3P" for the 6048 | same PV3300 TLV sources | PV3300 TLV family | LOW |
| Output voltage / topology | Split-phase, 120 V + 120 V (100/110/120 VAC and 200/220/240 VAC options per family table); "low-frequency" family | https://www.mustpower.com/product/pv3300-tlv-series-36kw/ | PV3300 / HBP3300 TLV | LOW to MEDIUM. **Business must confirm that the unit sold is configured for Cuban 110/220 V, 60 Hz mains; frequency not found in digests.** |
| Solar input (not used by this project, listed for completeness) | Max PV power 5000 W; PV charge current 80 A (48 V units) | HBP3300 TLV page digest | HBP33-6048 TLV | LOW |
| Weight | 47 kg appears only for the **PTLV** variant (110/220 V, 6 kW): https://www.enfsolar.com/pv/storage-system-datasheet/16010 | | HBP3300 PTLV (different variant) | LOW; HBP33-6048 TLV weight **NOT FOUND** |
| Dimensions | **NOT FOUND** | | | n/a |
| Cycle life / DoD of the integrated pack | **NOT FOUND for the HBP pack.** MUST's standalone LP2100 51.2 V 280 Ah battery is listed at 6000 cycles @ 80% DoD, 25 C (https://mustpower.com/?p=23936 and https://www.enfsolar.com/pv/storage-system-datasheet/16003) but it is not confirmed to be the same pack | | LP2100 (not HBP) | LOW |
| Warranty | **NOT FOUND** for MUST factory. (A PTLV listing mentions 5 years: https://www.enfsolar.com/pv/storage-system-datasheet/16010; do not use for this model.) Local warranty text comes from the user | | | n/a |
| Official MUST catalog (cross-check) | http://ftp.romsat.ua/Must/2023%20ESS%20Energy%20Storage%20System%20Catalog%20.pdf ; https://tiendasolar.com/wp-content/uploads/pdf-products/Pdf_HBP3300%20TLV%20Series.pdf | | Use these two PDFs first when verifying | pointer only |

### B. General ranges by class (all brands)

Key finding: among the six brands, **only MUST (HBP series) and SRNE (EOT/EOH series) publish true all-in-one units with integrated battery in the pages found.** Solis, Victron, Felicity IVEM and InfiniSolar are inverter(-charger) products that need a separate battery. This matters for the landing: "todo en uno" is accurate for MUST and SRNE models; for the others, the equipment is inverter + external battery, and the web copy must not call them all-in-one unless the specific unit is.

| Spec | ~6 kW class range | ~15 kW class range | Source URLs / models | Confianza |
|------|-------------------|--------------------|----------------------|-----------|
| Inverter continuous output | 5 kW to 6 kW. MUST HBP33-6048 TLV: 6000 W. SRNE SR-EOT05S (5 kW + 5.12 kWh): 5000 W rated. Felicity IVEM6048: 6000 VA / 6000 W. Solis S6-EH1P6K-L-PLUS: 6 kW / 6 kVA. Victron MultiPlus-II 48/5000: 5000 VA (retailer: 4000 W continuous) | **No sourced all-in-one at 15 kW found.** Victron Quattro 48/15000: 15000 VA = 12000 W at 25 C. SRNE SR-EOH10C-220: 10000 W rated (top of the EOH 220 V list in digests). Felicity IVGM 8-25 kW three-phase HV series lists a 15 kW rating (different product line, three-phase) | MUST: https://www.mustpower.com/product/hbp3300-tlv-series-ac120v120v-2-6kw ; SRNE EOT 5 kW: https://www.srnesolar.com/userfiles/files/2025/04/23/SRNE_EOT series_5kW_EU_All-in-one Solar Storage System_Datasheet_V1.6.pdf and brochure https://srnesolar.com/userfiles/files/2024/06/19/SRNE_Solar Storage System_for Residential_Brochure_V4.6_EOT Series.pdf ; Felicity IVEM: https://manuals.plus/m/ccb3a3cea9180814bc99de8939c12dfbc322f651c17715323ea464cf17887be6 ; Solis: https://solisinverters.com/uploads/file/Solis_datasheet_S6-EH1P%283-8%29K-L-PLUS_Global_V2%2C0_202406.pdf ; Victron MP-II: https://www.victronenergy.com/upload/documents/Datasheet-MultiPlus-II-inverter-charger-3K-3K-GX-5K-5K-GX-off-grid-EN-AUS-.pdf ; Victron Quattro: https://www.victronenergy.com/upload/documents/Datasheet-Quattro-3kVA-15kVA-EN.pdf ; SRNE EOH: https://www.srnesolar.com/userfiles/files/2025/04/23/SRNE_EOH series_EU_Solar Storage System_Datasheet_V1.2.pdf | MEDIUM for 6 kW class values; LOW for 15 kW class |
| Peak / surge | 6 kW class: Solis backup 200% of rated for 10 s (Global V2.0 datasheet); SRNE SR-EOT05S: 10000 VA; MUST PV33-6048 TLV (inverter sibling): 18000 VA; Victron MP-II 48/5000: NOT FOUND in digest. Felicity IVEM6048: NOT FOUND | Victron Quattro 48/15000: 25000 W peak (230 V datasheet). SRNE SR-EOH10C-220: 20000 VA peak, 6 HP motor load | Same as above | LOW to MEDIUM |
| Battery capacity offered | MUST HBP33-6048 TLV: 14.338 kWh integrated. SRNE EOT 5 kW: 5.12 kWh (one SR-EOV05B module: 51.2 V, 100 Ah). Solis / Felicity / Victron / InfiniSolar: **no integrated battery**; battery chosen separately (Solis accepts 40-60 V Li-ion or lead-acid) | SRNE EOH: pairs with SR-EOH05B 5.12 kWh modules (two would be 10.24 kWh by arithmetic; configuration for the C model not confirmed in digest). A 15 kW integrated pack: **NOT FOUND** | MUST page above; SRNE EOT/EOH datasheets above; Solis datasheet above | MEDIUM (6 kW), LOW (15 kW) |
| Typical battery bus voltage | 48 V nominal (MUST 48 VDC; SRNE 51.2 V module; Solis 40-60 V window; Felicity IVEM6048 48 V; Victron 48 V models) | 48 V (Quattro 48/15000; SRNE EOH 48 V family) | as above | MEDIUM |
| Charge from grid: charger current | MUST HBP33-6048 TLV: 40 A AC charge at nominal input (about 2 kW at 48 V is **arithmetic**, not a published figure; do not print). Felicity IVEM6048: max charge current 120 A, adjustable 10-120 A. Solis S6 6K: max charge/discharge 6 kW, 135 A (DC side). Victron MP-II 48/5000: 70 A (retailer listing) | Victron Quattro 48/15000: charger current **NOT FOUND in digest** (200 A in the model name only). SRNE EOH: charge current published only for 110 V S-series (120 A grid/generator) so not applicable | MUST page; Felicity user guide; Solis datasheet; offgridtec.com listing | LOW to MEDIUM |
| Time to charge from grid (hours) | **No manufacturer publishes a "hours to full" figure in the digests.** Compute from kWh and charge power only as an arithmetic illustration (see formulas). Do not present as a spec | same | n/a | n/a (calculation, not source) |
| Switchover / transfer time to backup | Solis S6 PLUS: under 4 ms (Global V2.0 datasheet, marked Preliminary) but another Solis sheet says under 10 ms; MUST TLV: 10 ms max (digest; EP3300 TLV sheet says 15 ms); Felicity IVEM6048: **NOT FOUND** (single-unit; one garbled parallel value); SRNE EOT/EOH: **NOT FOUND**; Victron MP-II: **NOT FOUND in digest** | Victron Quattro: datasheet says "integrated transfer switch", no time in digest. SRNE EOH: NOT FOUND | Solis PDF above; MUST page above; https://cdn.enfsolar.com/z/pp/3ke7v9dfi0/10-EP3300-TLV.pdf | LOW. Safe public wording: "cambio automático en milisegundos" is NOT supported until a model datasheet is verified; recommended copy until then: "cambia solo, sin que tengas que hacer nada", with the figure only after verification. Note: millisecond figures do not guarantee that every computer or sensitive device stays on |
| Grid-tied / PV input | not used by the project | not used | n/a | n/a |
| Parallel capability (path to larger capacity) | Felicity IVEM6048: up to 12 units in parallel (user guide digest). MUST 48 V series: up to 3 units (PV1800 VHM series sheet, different series; do not apply to HBP) | Victron Quattro: parallel documented (not detailed in digest) | https://manuals.plus/m/ccb3a3cea9180814bc99de8939c12dfbc322f651c17715323ea464cf17887be6 ; https://cdn.shopify.com/s/files/1/0281/3083/6559/files/fich_technique_must_hybrid.pdf | LOW |
| InfiniSolar (Voltronic) | V-5K-48: 60 A max charging current (heading unclear: may be AC or PV); a third-party 5 kVA sheet says 2x overload for 5 s, 30 A default utility charge, 60 A max (identity to Voltronic not confirmed). Inverter only, no battery | NOT FOUND | https://voltronicpower.com/en-US/Product/Detail/InfiniSolar-V-1K-5K | LOW. No claim about InfiniSolar should be published without the model PDF |

**Plain reading of the table for roadmap purposes**

- The ~6 kW class is well supported: 5 to 6 kW continuous, battery from 5.12 kWh (SRNE EOT 5 kW) up to 14.338 kWh (MUST HBP33-6048 TLV).
- The ~15 kW class is **not supported by any all-in-one found** among the six brands. Real options in the sources are (a) a big inverter-charger plus a separate battery bank (Victron Quattro 48/15000 is 12 kW continuous, not 15 kW, with 15 kVA apparent), or (b) a 10 kW all-in-one (SRNE EOH 10 kW). **Action for the user:** state which 15 kW model they actually sell. Until then, the landing should say "clase de mayor capacidad (para casas con más carga y negocios)" with no kW number, or show "15 kW" only if the model's datasheet confirms continuous output near that figure. Do not imply that Quattro "15 kVA" equals 15 kW.

### C. Typical loads (for "qué corre")

Wattages are generic appliance estimates from published guides, **not manufacturer specs of these inverters**. Real nameplates vary; the landing must label them "aproximados".

| Appliance | Running W (range found) | Starting / surge W (if given) | Source URL | Confianza |
|-----------|-------------------------|-------------------------------|-----------|-----------|
| Refrigerator / freezer | about 132 to 200 W running (Honda: Energy Star 132-192 W; another chart 200 W); duty-cycled | about 1200 W starting | https://powerequipment.honda.com/generators/generator-wattage-estimation-guide ; https://www.jackery.com/blogs/knowledge/appliance-wattage-chart | LOW to MEDIUM |
| Ceiling fan | 65 to 175 W (Virginia Tech); ~75 W (Bluetti) | ~150 to 200 W | https://www.pubs.ext.vt.edu/2901/2901-9014/2901-9014.html ; https://bluettipower.com/blogs/knowledge/running-watts-vs-starting-watts ; https://www.renogy.com/blogs/general-solar/starting-watts-vs-running-watts | LOW to MEDIUM |
| LED TV (about 55 in) | 30 to 100 W (Renogy); ~75 W | ~150 W (one chart) | https://www.renogy.com/blogs/general-solar/starting-watts-vs-running-watts | LOW |
| LED bulb | about 10 to 15 W each | none | https://www.jackery.com/blogs/knowledge/appliance-wattage-chart ; https://scene7.samsclub.com/is/content/samsclub/0085001386210_PDF | LOW to MEDIUM |
| Mini-split / "split" 12 000 BTU | about 1000 W running | about 1500 W starting (non-inverter compressors can start higher; not found in digest) | https://www.hvacbase.org/what-size-generator-do-i-need | LOW (single source). **Cuban mini-splits vary (inverter vs non-inverter, 9k/12k/18k/24k BTU); real nameplate must be asked on WhatsApp** |
| Water pump (about 1/3 to 1/2 HP) | about 1000 W running | about 2000 to 2100 W starting | https://www.eweb.org/documents/emergency-preparedness/generator-sizing-considerations.pdf ; https://www.hvacbase.org/what-size-generator-do-i-need | LOW |

Design implication: for a 6 kW-class inverter, **power (kW) is rarely the limit; battery energy (kWh) is.** A single 12 000 BTU split plus basics sits well inside 6 kW of output, but it eats the battery quickly (see worked example). That is the honest message that differentiates this page from "respalda todo".

### D. How autonomy is computed (for the landing)

**Formula**

```
Energía útil (kWh)  = Capacidad nominal (kWh) x Profundidad de descarga usable (DoD) x Eficiencia del inversor
Autonomía (horas)   = Energía útil (kWh) / Carga promedio (kW)
Carga promedio (kW) = suma de potencias de los aparatos encendidos a la vez (W) / 1000
                      (nevera: usar promedio por ciclo de compresor, no el pico)
```

- Nominal capacity is from the datasheet (e.g., MUST HBP33-6048 TLV: 14.338 kWh, sourced above).
- **DoD and efficiency are assumptions, not sourced values in this research.** The only DoD figure found is for MUST's separate LP2100 battery ("6000 cycles @ 80% DoD"), which is a cycle-life test condition, not a usable-capacity statement. The landing should either (a) verify DoD and inverter efficiency in the HBP33-6048 TLV datasheet/manual and cite, or (b) show a fixed conservative planning rule labeled as "estimado" (suggested: 80% usable and 90% inverter efficiency, both user-editable in the calculator). Do not present them as manufacturer figures.
- Autonomy depends on what stays on, not on the kW label: "6 kW" says how much can run at once, "kWh" says for how long.

**Worked example (arithmetic only; planning assumptions flagged)**

Assumptions: 14.338 kWh nominal (sourced), 80% usable (assumption), 90% inverter efficiency (assumption). Usable = 14.338 x 0.80 x 0.90 = 10.32 kWh.

| Scenario | Load assumption (from table C) | Total load | Autonomy = 10.32 / kW |
|----------|-------------------------------|------------|-----------------------|
| Casa pequeña | nevera 200 W + 2 ventiladores 130 W + TV 75 W + 5 bombillos LED 50 W | 0.455 kW | about 22.7 h |
| Casa con split | casa pequeña + 1 split 12 000 BTU 1000 W | 1.455 kW | about 7.1 h |
| Solo el split | 1000 W | 1.0 kW | about 10.3 h |

Notes for the page: (1) the fridge compressor cycles, so average real consumption is lower than the 200 W assumed (conservative); (2) loads are illustrative, not measurements; (3) autonomy is per full charge; (4) grid charge time = energy to refill / AC charge power, and the AC charge power is the 40 A figure only after verification and voltage assumption (not published as hours by manufacturers); (5) a 15 kW class system is mainly justified by **more simultaneous load or more kWh**, not by "more hours for the same load" unless it also has more battery.

Optionally the landing can show a chart "Horas según lo que conectes" built as a static table from these formulas. No numbers outside the table above should appear.

---

## Feature Dependencies

```
Número de WhatsApp (usuario)                 --> todos los CTA y prefill
Fotos/testimonios reales (usuario)           --> Prueba social, Galería, Instalación profesional
Texto de garantía (usuario)                  --> Sello garantía/soporte
Formas de pago (usuario)                     --> Mensaje para quien compra desde el exterior, "Pago flexible"
Stock/plazo de entrega (usuario)             --> "Ya en La Habana", "Entrega rápida"
Verificación de specs contra PDF/páginas     --> Tabla 6 kW / 15 kW, Qué respalda, Calculadora de autonomía
Modelo exacto de la clase 15 kW (usuario)    --> Cualquier cifra de 15 kW
Selector por necesidad                        --> Prefill por necesidad --> Calculadora (opcional)
Calculadora de autonomía                      --> necesita tabla de cargas + DoD/eficiencia verificados
Identidad de marca (fonts/colores)            --> Todo el diseño; fuentes subset afectan rendimiento
Presupuesto de rendimiento                    --> decide si hay calculadora JS, galería, número de imágenes
Medición de clics                             --> necesita prefill diferenciado por sección para atribuir
```

## MVP Recommendation

Prioritize (v1):
1. Hero + botón WhatsApp prellenado + cobertura "solo La Habana" (Core Value).
2. Selector por necesidad (3 tarjetas) con prefill por necesidad.
3. "Qué respalda" y autonomía explicada con fórmula y tabla estática (sin calculadora JS aún), usando solo cifras verificadas.
4. Prueba social real (fotos de instalación, testimonios) + "Trabajamos con".
5. Bloques para familia en el exterior y para mipymes (texto + prefill propio).
6. Garantía, pago y entrega **solo con texto del usuario**; FAQ.
7. Rendimiento móvil, marca Milanés, medición de clics.

One differentiator in v1: autonomía honesta con ejemplos (ya incluida en el punto 3) y "Ya en La Habana" si el usuario lo confirma.

Defer:
- Calculadora interactiva de aparatos: valor alto, pero depende de specs verificadas y suma JS; hacer v1.1 una vez verificada la tabla.
- Galería extensa y videos: solo si el presupuesto de peso lo permite (imágenes ligeras, video como enlace a WhatsApp/YouTube no embebido).
- Páginas separadas por comprador: usar anclas dentro de una sola página.
- Comparativa 6 kW vs 15 kW con cifras: hasta confirmar el modelo de 15 kW.

## Open questions for the user (blockers for content)

1. Número de WhatsApp y horario de atención.
2. Qué modelo(s) exactos vende en la clase 15 kW (no se encontró un todo en uno de 15 kW entre las seis marcas).
3. Voltaje/frecuencia en que configuran los equipos para Cuba (la HBP33-6048 TLV es split-phase 120+120 V en las páginas MUST encontradas) y confirmar el modelo exacto a nombrar.
4. Texto de garantía, formas de pago, tiempos de entrega/instalación, y si hay stock local.
5. Si hacen confirmación de instalación con foto/video para quien compra desde el exterior.
6. Permiso para usar logos de las seis marcas y si son distribuidores autorizados (afecta redacción de "Trabajamos con").

## Sources

Manufacturer pages and datasheets (cited, **not opened directly; hosts blocked in this session; digests via web search**):
- MUST HBP3300 TLV: https://www.mustpower.com/product/hbp3300-tlv-series-ac120v120v-2-6kw ; https://www.mustsolar.com/product/hbp3300-tlv-series-ac120v120v-2-6kw/ ; https://www.mustups.com/product/hbp3300-tlv-series-ac120v120v-2-6kw/ ; https://tiendasolar.com/wp-content/uploads/pdf-products/Pdf_HBP3300%20TLV%20Series.pdf ; http://ftp.romsat.ua/Must/2023%20ESS%20Energy%20Storage%20System%20Catalog%20.pdf
- MUST PV3300 TLV: https://www.mustpower.com/product/pv3300-tlv-series-36kw/ ; https://cdn.enf.com.cn/z/pp/xeo97g6uy/New-PV3300-TLV-MUST.pdf ; https://cdn.enfsolar.com/z/pp/3ke7v9dfi0/10-EP3300-TLV.pdf
- MUST HBP3300 PTLV (variant, weight/warranty only as caution): https://www.enfsolar.com/pv/storage-system-datasheet/16010
- SRNE EOT/EOH: https://www.srnesolar.com/userfiles/files/2025/04/23/SRNE_EOT series_5kW_EU_All-in-one Solar Storage System_Datasheet_V1.6.pdf ; https://www.srnesolar.com/userfiles/files/2025/04/23/SRNE_EOT series_5kW_US_All-in-one Solar Storage System_Datasheet_V1.2.pdf ; https://srnesolar.com/userfiles/files/2024/06/19/SRNE_Solar Storage System_for Residential_Brochure_V4.6_EOT Series.pdf ; https://www.srnesolar.com/userfiles/files/2025/04/23/SRNE_EOH series_EU_Solar Storage System_Datasheet_V1.2.pdf
- Solis S6-EH1P(3-8)K-L-PLUS: https://solisinverters.com/uploads/file/Solis_datasheet_S6-EH1P%283-8%29K-L-PLUS_Global_V2%2C0_202406.pdf ; https://www.ginlong.com/uploads/file/Datasheet_S6-EH1P(3-6)K-L-EU_ZAF.pdf
- Victron: https://www.victronenergy.com/upload/documents/Datasheet-MultiPlus-II-inverter-charger-3K-3K-GX-5K-5K-GX-off-grid-EN-AUS-.pdf ; https://www.victronenergy.com/upload/documents/Datasheet-Quattro-3kVA-15kVA-EN.pdf ; https://www.victronenergy.com/upload/documents/Datasheet-Quattro-15kVA-277V-EN.pdf
- Felicity IVEM6048: https://manuals.plus/m/ccb3a3cea9180814bc99de8939c12dfbc322f651c17715323ea464cf17887be6 ; https://device.report/manual/16878182
- Voltronic InfiniSolar V: https://voltronicpower.com/en-US/Product/Detail/InfiniSolar-V-1K-5K
- Appliance wattage: https://powerequipment.honda.com/generators/generator-wattage-estimation-guide ; https://www.pubs.ext.vt.edu/2901/2901-9014/2901-9014.html ; https://www.renogy.com/blogs/general-solar/starting-watts-vs-running-watts ; https://bluettipower.com/blogs/knowledge/running-watts-vs-starting-watts ; https://www.hvacbase.org/what-size-generator-do-i-need ; https://www.eweb.org/documents/emergency-preparedness/generator-sizing-considerations.pdf ; https://www.jackery.com/blogs/knowledge/appliance-wattage-chart
- Market and landing-page context (LOW, marketing/press): https://www.directoriocubano.info/?p=134383 ; https://www.directoriocubano.info/?p=147016 ; https://www.periodicocubano.com/?p=788554 ; https://www.webfx.com/blog/home-services/solar-lead-generation-guide/ ; https://www.apexure.com/landing-page-examples/valley-solar-landing-page ; https://www.webtonic.io/blog/solar-energy-landing-page-statistics

Not reachable / not found: mustpower.com, mustsolar.com, srnesolar.com, solisinverters.com, victronenergy.com, felicitysolar.com, enfsolar.com, cdn.shopify.com were blocked by the session proxy (403). No Havana competitor with WhatsApp/installation/warranty terms surfaced in search, so competitor feature parity is untested.
