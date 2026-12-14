# Architecture Research

**Domain:** Landing page de generación de leads, español (Cuba), conversión única por WhatsApp, sitio estático en Vercel
**Researched:** 2026-12-14
**Confidence:** MEDIUM-HIGH (patrones y wa.me/OG: HIGH; límites de planes de analítica y comportamiento de Vercel hacia visitantes en Cuba: MEDIUM/LOW, marcados abajo)

> Alcance: este documento responde la dimensión Arquitectura. La elección final de framework le corresponde a STACK.md; aquí se asume **Astro (salida estática) + CSS propio + un único script vanilla de ~1 KB**, porque es el patrón que mejor cumple "ligera en móvil, conexiones lentas, editable por no-desarrolladores". Si STACK.md elige otro framework, todo lo de abajo (secciones, modelo de contenido, helper de WhatsApp, pipeline de imágenes) se traslada sin cambios conceptuales.

---

## Standard Architecture

Una landing de conversión es un **generador estático de una sola página**: contenido (datos) -> plantilla (componentes) -> HTML/CSS casi sin JS. No hay backend, base de datos ni API. Todo lo "dinámico" (enlaces de WhatsApp, etiquetas de origen) se resuelve **en build**; el navegador solo añade mejoras progresivas (botón fijo, evento de analítica).

### System Overview

```
┌──────────────────────────────────────────────────────────────────────┐
│  CAPA 1 · CONTENIDO (editable por el dueño, validado en build)        │
│  site.yaml  copy.yaml  needs.yaml  capacities.yaml  brands.yaml       │
│  testimonials.yaml  faq.yaml  gallery.yaml  messages.yaml             │
│  src/assets/ (fotos originales "web master")                          │
└───────────────┬──────────────────────────────────────────────────────┘
                │ Content Collections + esquema zod (falla el build si
                │ falta fuente de una cifra, consentimiento, alt, etc.)
┌───────────────▼──────────────────────────────────────────────────────┐
│  CAPA 2 · LÓGICA PURA (build-time, sin DOM)                           │
│  lib/whatsapp.ts  (buildWaHref, buildRef)                             │
│  lib/content.ts   (carga, filtra status:pendiente, ordena)            │
│  lib/seo.ts       (meta + JSON-LD)                                    │
└───────────────┬──────────────────────────────────────────────────────┘
                │ props
┌───────────────▼──────────────────────────────────────────────────────┐
│  CAPA 3 · COMPONENTES (.astro, HTML estático, cero JS por defecto)    │
│  Layout/Head ─ WaButton (átomo) ─ Section shell ─ 12 secciones        │
│  StickyWa  ─  SmartImage (<Picture>)                                  │
└───────────────┬──────────────────────────────────────────────────────┘
                │ HTML + CSS + 1 script (enhance.js)
┌───────────────▼──────────────────────────────────────────────────────┐
│  CAPA 4 · NAVEGADOR (mejora progresiva)                               │
│  enhance.js: (a) delegación de clic en a[data-wa] -> evento           │
│  analítica, (b) ?src= -> añade origen al mensaje, (c) mostrar/ocultar │
│  botón fijo. Sin JS: todo sigue funcionando (enlaces wa.me estáticos) │
└───────────────┬──────────────────────────────────────────────────────┘
                │ clic
┌───────────────▼──────────────────────────────────────────────────────┐
│  EXTERNOS: WhatsApp (wa.me)  ·  Analítica de eventos (script async)   │
└──────────────────────────────────────────────────────────────────────┘
```

Dirección de dependencia: **Contenido -> Lógica -> Componentes -> Navegador**. Nunca al revés: ningún componente contiene texto de negocio, número de teléfono ni cifras técnicas escritos a mano.

### Component Responsibilities

| Componente | Responsabilidad | Implementación típica |
|------------|-----------------|------------------------|
| `site.yaml` | Única fuente de: número de WhatsApp, nombre comercial, dominio, cobertura, datos legales del pie, ID de analítica | YAML con 1 entrada |
| `lib/whatsapp.ts` | Construir `https://wa.me/<num>?text=<mensaje+ref>` a partir de contexto (sección, necesidad, ubicación del botón) | Función pura, sin dependencias, testeable |
| `WaButton.astro` | Átomo: render del `<a>` con `href` ya resuelto + atributos `data-wa-*` para analítica | Recibe `ctx`, `label`, `variant`; nada más |
| `StickyWa.astro` | Botón flotante (móvil) con etiqueta corta; aparece tras el hero | CSS `position: fixed`; visibilidad con IntersectionObserver o `animation-timeline` |
| `Section.astro` | Contenedor: eyebrow mono cobre + título Fraunces con acento cursiva (patrón de marca), espaciado y `id` ancla | Slot + props |
| Secciones (Hero, Problema, Necesidades, Exterior, Cómo funciona, Diferenciales, Marcas, Galería, Testimonios, Cobertura, FAQ, CTA final) | Presentar su contenido; cada una incluye >= 1 `WaButton` con su propio contexto | `.astro` que consume una colección |
| `SmartImage.astro` | Envolver `<Picture>`: AVIF/WebP/JPEG, `sizes`, `loading`, dimensiones | Wrapper delgado sobre `astro:assets` |
| `Head.astro` / `lib/seo.ts` | `<title>`, description, canonical, Open Graph, JSON-LD `LocalBusiness`, preload de fuente/hero | Un solo lugar |
| `enhance.js` | Medir clics de WhatsApp, propagar `?src=`, ocultar/mostrar botón fijo | Vanilla, < 1.5 KB min, `defer`, no bloquea render |
| Pipeline de build | Optimiza imágenes, valida contenido, falla si hay datos pendientes críticos | `astro build` + script `check:content` |

---

## Orden de secciones (WhatsApp-first, móvil-first)

Criterio: el visitante cubano llega por un enlace compartido (WhatsApp/Facebook), en móvil, con prisa y datos caros. Cada pantalla debe poder terminar en un clic a WhatsApp, y la secuencia sigue "reconozco mi problema -> veo mi solución -> confío -> actúo".

| # | Sección | Propósito | Contexto del CTA (`ref`) | Notas |
|---|---------|-----------|--------------------------|-------|
| 0 | Cabecera mínima (logo + botón WhatsApp pequeño) | Marca + CTA siempre visible arriba | `web-header` | Sin menú de navegación (una sola página, un solo objetivo) |
| 1 | **Hero** | Titular de beneficio ("Sin corriente, tu casa sigue encendida"), 1 línea de qué es (todo en uno, sin paneles), CTA primario, microlínea de confianza: "Instalación profesional · Solo La Habana" | `web-hero` | Imagen real del equipo instalado, <= 1 imagen, es el LCP: optimizarla al máximo |
| 2 | **Apagones (problema)** | 3 dolores concretos (nevera, comida, trabajo/negocio, estudio) en lenguaje cubano; agitar brevemente | `web-problema` | Corta: máx. 1 pantalla de móvil. CTA secundario (texto-enlace) |
| 3 | **Soluciones por necesidad** (núcleo de la página) | 3-4 tarjetas: casa pequeña / casa con split y más carga / negocio (mipyme) / (opcional) "no sé cuál necesito". Cada tarjeta: qué cubre en cristiano, rango de capacidad (6 kW / 15 kW) con nota de fuente, botón propio | `web-need-<id>` | Es donde se mide intención: un botón por tarjeta, mensaje prellenado con la necesidad |
| 4 | **Compras desde el exterior** | Bloque dedicado: "Tú pagas desde fuera, nosotros instalamos en La Habana a tu familia"; pasos y formas de pago (solo cuando el dueño dé el texto) | `web-exterior` | Segmento con mensaje distinto y mensaje de WhatsApp distinto ("Estoy fuera de Cuba...") |
| 5 | **Cómo funciona la instalación** | 4 pasos: escribes por WhatsApp -> recomendamos equipo según tu consumo -> instalamos limpio y estético -> garantía/soporte | `web-como` | Lista numerada con badges (componente de marca "Pasos") |
| 6 | **Diferenciales** | Instalación profesional, garantía y soporte en Cuba, entrega rápida, pago flexible | `web-diferenciales` | Solo afirmaciones con dato del dueño; garantía/plazos = `status: pendiente` hasta recibir texto |
| 7 | **Trabajamos con** | Marcas: MUST, InfiniSolar, SRNE, Solis, Felicity Solar, Victron Energy | (sin botón o `web-marcas`) | **Texto/wordmarks en tipografía de la marca, no logos** (peso, derechos de marca, y evita sugerir distribución oficial) |
| 8 | **Galería de instalaciones** | 6-9 fotos reales, pie con municipio/tipo (sin direcciones) | `web-galeria` | Scroll-snap CSS, sin lightbox JS en v1; carga diferida |
| 9 | **Testimonios** | 3-5 citas reales con nombre/zona y consentimiento | `web-testimonios` | Solo reales; si hay < 3 verificables, mostrar menos, nunca rellenar |
| 10 | **Cobertura: solo La Habana** | Franja clara y honesta: "Instalamos solo en La Habana" + municipios si el dueño los da | `web-cobertura` | Además repetido en hero y en FAQ; evita leads fuera de zona |
| 11 | **FAQ** | 6-8 preguntas (qué respalda, cuánto dura, garantía, pagos, desde el exterior, tiempo de entrega, mantenimiento) | `web-faq-<id>` | `<details>` nativo (cero JS); respuestas pendientes se ocultan |
| 12 | **CTA final** | Cierre repetido: botón grande + microcopy de baja fricción ("Te respondemos por WhatsApp") | `web-final` | Última oportunidad; incluye cobertura en una línea |
| 13 | Pie | Milanés Soluciones SURL, sede, "Tus resultados, nuestro compromiso." | -- | Datos legales vienen de la ficha de marca (no inventar) |
| * | **Botón WhatsApp fijo** | Siempre alcanzable con el pulgar | `web-sticky` | Aparece al salir del hero; ocultar cuando el CTA final está en pantalla |

Decisiones de orden y por qué:
- **Necesidades antes que "cómo funciona" y que prueba social**: el mensaje central del proyecto es "qué equipo me resuelve el apagón según mi necesidad"; la prueba social refuerza pero no vende sola.
- **Exterior justo después de necesidades**: es un segmento distinto (paga alguien que no ve la página igual) y no debe quedar enterrado.
- **Prueba social (galería + testimonios) en el último tercio** pero con una foto real en el hero para confianza inmediata. Si la medición muestra rebote antes de la prueba, mover Galería a posición 5 es un cambio de una línea.
- **Cobertura** aparece 3 veces (hero, franja, FAQ) porque "solo La Habana" es el filtro que ahorra conversaciones inútiles al dueño.
- **El orden vive en un único archivo** (`pages/index.astro`: lista de componentes en orden) para reordenar sin tocar secciones. No hace falta un "page builder" dirigido por datos (sobreingeniería para 1 página).

---

## Recommended Project Structure

```
/
├── astro.config.mjs          # site: URL final (necesaria para OG absolutas), output: 'static'
├── vercel.json               # (opcional) cabeceras de caché para /_astro/* y fuentes
├── scripts/
│   ├── check-content.mjs     # lista status:pendiente; falla build prod si falta número/fuentes
│   └── make-og.md            # receta para regenerar la imagen OG a mano (no runtime)
├── public/
│   ├── og/milanes-respaldo-v1.jpg   # 1200x630, < 300 KB, nombre versionado (cache-busting)
│   ├── favicon.svg
│   ├── fonts/                # woff2 subseteados (Fraunces, Inter; ver nota de fuentes)
│   └── robots.txt
└── src/
    ├── content.config.ts     # colecciones + esquemas zod (el "contrato" del dueño)
    ├── content/              # <-- TODO lo que edita el dueño vive aquí
    │   ├── site.yaml
    │   ├── copy.yaml         # titulares y textos de hero, problema, cómo funciona, diferenciales, exterior, cobertura, CTA final
    │   ├── needs.yaml
    │   ├── capacities.yaml   # 6 kW / 15 kW con fuente obligatoria
    │   ├── brands.yaml
    │   ├── testimonials.yaml
    │   ├── faq.yaml
    │   ├── gallery.yaml
    │   └── messages.yaml     # plantillas de mensaje WhatsApp por contexto
    ├── assets/
    │   └── photos/           # JPG "web master" (<= 2000 px lado largo), nombres en kebab-case
    ├── lib/
    │   ├── whatsapp.ts
    │   ├── content.ts
    │   └── seo.ts
    ├── components/
    │   ├── WaButton.astro
    │   ├── StickyWa.astro
    │   ├── SmartImage.astro
    │   ├── Section.astro
    │   └── sections/         # Hero, Problem, Needs, Abroad, How, Why, Brands, Gallery, Testimonials, Coverage, Faq, FinalCta
    ├── layouts/Base.astro    # <html lang="es-CU">, Head, fuentes, analítica
    ├── pages/index.astro     # orden de secciones
    ├── scripts/enhance.js    # único JS del cliente
    └── styles/               # tokens.css (colores/tipografía de marca) + global.css
```

### Structure Rationale

- **`src/content/` aislado del código**: el dueño (o quien le ayude) solo toca esa carpeta + `assets/photos/`. Se edita desde la interfaz web de GitHub (o un CMS git-based como Keystatic/Decap si más adelante quiere formulario; **no** en v1: es una dependencia y una superficie más para un sitio de un solo propietario).
- **YAML en vez de JSON para textos**: admite comentarios que guían al editor ("# máx. 90 caracteres"), no se rompe con comillas "inglesas" ni apóstrofos del español cubano, y es más legible. El esquema zod devuelve errores claros en build con el nombre del campo. (JSON se puede usar si se prefiere, pero cualquier coma de más rompe todo.)
- **Markdown solo donde hay prosa larga**: respuestas de FAQ (`a:` admite Markdown básico: negritas, listas). El resto son cadenas cortas; evitar un archivo `.md` por sección que dispersa el contenido.
- **`lib/` sin DOM**: la lógica de WhatsApp es una función pura; se puede probar con 5 casos y reutilizar si algún día hay otra página.
- **Una colección por tipo de dato repetible** (needs, faq, testimonials, gallery, brands) y un solo `copy.yaml` para textos únicos por sección.

---

## Modelo de contenido (qué edita el dueño, dónde, y qué valida el build)

El requisito "cero alucinación" se implementa como **restricción de esquema**, no como disciplina humana.

### `site.yaml` (singleton)
```yaml
whatsapp: "53XXXXXXXXXX"        # formato internacional, sin + ni espacios. PENDIENTE del usuario
nombre_comercial: "Milanés Soluciones"
dominio: "https://..."          # canonical y OG
cobertura: "La Habana"
analitica_id: ""                # ID de sitio de la herramienta de eventos
```
Guardia: `check-content.mjs` hace fallar el build de **producción** si `whatsapp` no cumple `^\d{10,15}$` (hasta recibir el número se despliega solo en preview).

### `capacities.yaml` (cifras técnicas con fuente obligatoria)
```yaml
- id: "6kw"
  etiqueta: "6 kW"
  status: "pendiente"            # confirmado | pendiente  (pendiente = no se renderiza)
  rangos:
    - texto: "..."               # p. ej. "Puede respaldar neveras, luces, TV y ventilador a la vez"
      cifra: "..."               # número/rango que aparece en pantalla
      fuente:                    # OBLIGATORIO si hay cifra
        fabricante: "MUST"
        documento: "Ficha técnica <modelo>"
        url: "https://..."
        consultado: "2026-12-14"
```
Esquema: `cifra` presente => `fuente.url` y `fuente.consultado` requeridos; si no, **el build falla**. Es la barrera arquitectónica contra cifras inventadas. La UI muestra un pie "Según fichas publicadas de fabricantes" con enlace discreto.

### `needs.yaml` (soluciones por necesidad)
```yaml
- id: "casa-pequena"
  orden: 1
  titulo: "Casa pequeña"
  para_quien: "Nevera, luces, TV, ventilador, cargas del celular"
  capacidad: "6kw"               # referencia a capacities.id (validada)
  destacado: false
  mensaje: "Me interesa un respaldo para una casa pequeña"   # frase natural; la ref se añade en código
```
Una tarjeta = una necesidad = un `ref` (`web-need-casa-pequena`). Añadir una necesidad nueva es agregar 6 líneas, sin tocar componentes.

### `testimonials.yaml`
```yaml
- id: "t1"
  nombre: "..."
  zona: "Playa"                  # municipio/barrio, no dirección
  texto: "..."
  foto: "photos/..."             # opcional
  consentimiento: true           # OBLIGATORIO true, o el build falla
  status: "confirmado"
```
### `faq.yaml`, `brands.yaml`, `gallery.yaml`
- `faq`: `id`, `orden`, `q`, `a` (Markdown), `status`. Garantía y formas de pago nacen `pendiente` (el dueño aún no da el texto) y no se publican hasta confirmarse.
- `brands`: `nombre`, `orden`. Sin campo de logo en v1.
- `gallery`: `imagen` (tipo `image()` de Astro -> valida existencia), `alt` (requerido), `pie` (municipio/tipo), `tipo: instalacion|producto`, `orden`.

### `copy.yaml` (textos únicos)
Claves por sección (`hero.titular`, `hero.subtitulo`, `hero.cta`, `problema.puntos[]`, `como.pasos[]`, `diferenciales[]`, `exterior.*`, `cobertura.*`, `cta_final.*`). Cada diferencial lleva `status` para ocultar los que dependen de datos del dueño (garantía, plazos, pago) hasta recibirlos.

### Reglas del modelo
1. **Estados `pendiente`**: entrada ignorada en render + línea en el reporte de `check:content`. Permite construir la página completa antes de recibir todos los datos sin publicar nada falso.
2. **Referencias cruzadas validadas** (`needs.capacidad` existe en `capacities`).
3. **Sin precios**: el esquema no tiene campo de precio (imposible de filtrar por error). Si alguien lo agrega, el esquema estricto (`.strict()`) lo rechaza.
4. **Fuente en el repo, no en la web**: la trazabilidad de cada cifra vive en el YAML aunque la UI solo muestre un pie corto.

---

## Generación de enlaces de WhatsApp con mensaje prellenado por sección/necesidad

### Formato
`https://wa.me/<número internacional sin + ni ceros ni guiones>?text=<mensaje URL-encoded>`. Documentado por WhatsApp (FAQ "click to chat"); el texto solo **rellena** el cuadro de mensaje, el usuario puede editarlo/borrarlo antes de enviar. Codificar con `encodeURIComponent` (maneja tildes, ñ, `?`, `&` y saltos de línea `%0A`). HIGH.

### Estrategia de atribución (dos capas independientes)
Los clics medidos por analítica pueden fallar (bloqueadores, red lenta, el visitante cambia de app antes de que salga la petición). Por eso la **fuente de verdad** va **dentro del mensaje**:

1. **Texto natural contextual** (lo lee el cliente como suyo): "Hola, vi su página. Me interesa un respaldo para una casa pequeña en La Habana."
2. **Código de referencia corto al final** (lo lee el dueño): `Ref: web-need-casa-pequena`. Si el cliente lo borra, el texto natural sigue diferenciando la necesidad.
3. **Origen del tráfico opcional**: si la URL trae `?src=fb` (anuncio Facebook), `enhance.js` lo agrega: `Ref: web-need-casa-pequena · fb`. Útil para saber qué canal trae gente, sin servidor.

El dueño puede etiquetar el chat en WhatsApp Business según el `Ref` y así mide **conversaciones reales iniciadas** (el éxito del proyecto), no solo clics.

### Convención de `ref`
`web-<seccion>[-<detalle>]`: `web-header`, `web-hero`, `web-problema`, `web-need-casa-pequena`, `web-need-casa-split`, `web-need-negocio`, `web-exterior`, `web-como`, `web-diferenciales`, `web-galeria`, `web-testimonios`, `web-cobertura`, `web-faq-pagos`, `web-final`, `web-sticky`. Una sola lista en `messages.yaml`; TypeScript infiere el tipo y un typo no compila.

### `messages.yaml`
```yaml
default: "Hola, vi su página y quiero información sobre respaldo eléctrico."
contextos:
  web-hero:     "Hola, vi su página y quiero saber qué equipo me conviene para los apagones."
  web-exterior: "Hola, estoy fuera de Cuba y quiero instalar un equipo de respaldo a mi familia en La Habana."
  web-final:    "Hola, quiero que me asesoren con un respaldo eléctrico."
  web-sticky:   "Hola, vi su página y quiero información sobre respaldo eléctrico."
# Los web-need-* salen de needs.yaml (campo mensaje) para mantener la necesidad junto a su dato.
```
(Textos de ejemplo; el redactor los ajusta al registro cubano.)

### Implementación (build-time, sin JS en cliente)
```ts
// src/lib/whatsapp.ts
export function buildWaHref(opts: { number: string; text: string; ref: string; src?: string }) {
  const tail = `Ref: ${opts.ref}${opts.src ? ` · ${opts.src}` : ""}`;
  const body = `${opts.text}\n\n${tail}`;
  return `https://wa.me/${opts.number}?text=${encodeURIComponent(body)}`;
}
```
```astro
---
// WaButton.astro
const { ref, label, variant = "primary" } = Astro.props;
const text = resolveMessage(ref);               // messages.yaml o needs.yaml
const href = buildWaHref({ number: site.whatsapp, text, ref });
---
<a href={href} class={`btn btn--${variant}`} target="_blank" rel="noopener"
   data-wa data-ref={ref} data-section={ref.split("-")[1]}>{label}</a>
```
Por qué el `href` se resuelve en build:
- Funciona **sin JavaScript** y con JS roto/bloqueado (conexiones lentas, navegadores básicos).
- Cero parpadeo/"cargando" en el botón principal: el CTA es HTML puro.
- JS solo **mejora** (analítica, `?src=`), nunca es requisito.

### Edge cases a cubrir
- **Botón fijo**: no sabe en qué sección estaba el usuario. v1: `web-sticky` genérico. v1.1 (opcional, ~300 B): IntersectionObserver actualiza `data-ref` del fijo a la sección visible -> el `Ref` indica contexto.
- **Escritorio**: `wa.me` abre WhatsApp Web/App; correcto.
- **Número sin confirmar**: el build de producción falla (ver guardia), nunca se publica un enlace roto.
- **Longitud**: mantener mensajes < ~200 caracteres; los clientes lo leen en el cuadro de texto móvil.

---

## Analítica de clics en WhatsApp

Evento único, ligero y con propiedades suficientes: `wa_click { ref, section, need?, placement, src? }`.

- **Un solo listener delegado** en `document` para `a[data-wa]` (no un listener por botón). Lee `data-*` y llama a la herramienta; si no existe (bloqueada/no cargó), no hace nada: `window.umami?.track(...)`.
- **No bloquear la navegación**: el `<a>` abre WhatsApp normalmente; la analítica es "dispara y olvida" (las librerías usan `fetch keepalive`/`sendBeacon`).
- **Qué herramienta** (decisión para STACK.md, con la restricción de arquitectura):
  - **Vercel Web Analytics**: gratis para vistas de página, pero **los eventos personalizados (`track()`) requieren plan Pro** según la doc actual (Hobby: solo vistas, 50 000 eventos/mes; hay páginas antiguas con cifras distintas, verificar en el panel). MEDIUM.
  - **Recomendación**: herramienta de eventos externa, ligera y sin cookies, p. ej. **Umami Cloud** (plan gratuito ~100 000 eventos/mes, script ~2-2,5 KB según varias mediciones; MEDIUM, datos de terceros) o Plausible si se acepta pago. Evitar GA4: script pesado (decenas de KB) y banner de consentimiento innecesarios para esta escala.
  - **Plan B sin costo ni dependencia**: solo el `Ref` en el mensaje + vistas de página de Vercel. Es suficiente para el éxito definido ("conversaciones iniciadas") y no depende de ninguna red de terceros desde Cuba.
- **La analítica es opcional en el camino crítico**: script `async/defer`, cargado después del hero; si el dominio del proveedor es lento o está bloqueado desde Cuba, la página no se ve afectada. Probar desde una red cubana real antes de lanzar.
- **Qué NO medir en v1**: scroll-depth, hovers, vistas de sección (consumen cuota gratuita sin cambiar decisiones). Opcional posterior: `faq_open`.
- **Lectura de datos**: "clics por `ref`" responde "¿qué necesidad/sección empuja más?"; "clics por `src`" responde "¿qué canal trae gente?". Aclarar al dueño que clic != conversación; el cruce con las etiquetas de WhatsApp Business da la tasa real.

---

## Pipeline de imágenes

**Principio**: todo se optimiza **en build** (hash inmutable en `/_astro/`), no en runtime. No usar la optimización de imágenes bajo demanda de Vercel (consume cuota, añade latencia al primer acceso, innecesaria para <= 30 imágenes).

1. **Entrada**: el dueño entrega fotos de móvil (3-8 MB). Paso humano/guiado único: redimensionar a <= 2000 px de lado largo y JPG calidad ~85 antes de commitear (evita repositorio de cientos de MB; las originales quedan fuera del repo, p. ej. en Drive). Nombre kebab-case.
2. **Importadas desde `src/assets/photos/`**, referenciadas en `gallery.yaml` con el tipo `image()` del esquema (validación de existencia + dimensiones automáticas = sin CLS).
3. **`SmartImage` -> `<Picture>`** de `astro:assets`: formatos `['avif','webp']` + JPEG de respaldo; `widths` ≈ [400, 800, 1200]; `sizes` correcto por contexto (tarjeta vs. ancho completo).
4. **Prioridades de carga**: hero = 1 sola imagen, `loading="eager"`, `fetchpriority="high"`, objetivo <= 60-80 KB en móvil. Todo lo demás `loading="lazy"` + `decoding="async"`.
5. **Privacidad**: el procesamiento con sharp elimina EXIF por defecto (incluido GPS) -> verificar en el resultado que no queden coordenadas de domicilios de clientes; además no mostrar direcciones ni rostros sin consentimiento.
6. **Galería**: máx. 6-9 miniaturas, carrusel con `scroll-snap` CSS, `aspect-ratio` fijo. **Sin lightbox JS en v1.** Si hay video: nada de autoplay; póster + carga al toque, o enlace a Facebook/WhatsApp.
7. **Imagen OG**: archivo estático a mano en `public/og/` (no generada en runtime), JPG 1200x630, < 300 KB.
8. **Presupuesto de rendimiento** (criterio de aceptación de fase): primera carga móvil <= ~200 KB transferidos (HTML+CSS+fuentes+hero), JS total <= ~5 KB sin contar analítica, LCP < 2,5 s en 3G simulado (Lighthouse "slow 4G" y throttling de Chrome). Revisar en CI/manual antes de cada despliegue.

### Fuentes de marca (trampa importante)
El `fonts.css` de `milanes-propuestas` pesa ~447 KB porque **incrusta las fuentes en base64 para PDF**. **No reutilizarlo en la web.** Usar los TTF de `assets/fonts/` convertidos a **woff2 subseteado a Latín** (cubre tildes/ñ/¿¡), solo **Fraunces (títulos) e Inter (cuerpo)**, 2-3 pesos en total, `font-display: swap`, preload de la fuente del titular. **Omitir JetBrains Mono (~270 KB por peso en TTF) y Unica One** salvo que sean imprescindibles: el eyebrow mono se puede resolver con Inter en versales + `letter-spacing`, y el logotipo "MILANÉS" en **SVG** (curvas, sin fuente). Paleta/tokens de `brand.md` a `tokens.css` (midnight `#0A1628`, teal `#1A6B5A`, sage `#7CB69A`, copper `#C87941`, cream `#EDE4D8`, warm `#F5F0EB`).

---

## SEO y Open Graph (compartir por WhatsApp/Facebook)

La landing se difunde **por enlace compartido**; la vista previa ES parte de la conversión.

**Etiquetas necesarias** (todas desde `lib/seo.ts`, un solo lugar):
- `<html lang="es-CU">`, `<title>` <= ~60 caracteres con beneficio + ciudad ("Respaldo eléctrico todo en uno en La Habana | Milanés Soluciones"), `meta description` <= ~155.
- `link rel="canonical"` absoluto (requiere `site` en `astro.config.mjs`; **usar dominio propio**, no solo `*.vercel.app`).
- Open Graph: `og:title`, `og:description`, `og:type=website`, `og:url`, `og:site_name`, `og:locale` (Facebook usa códigos de su lista; `es_LA` es la opción segura, `es_CU` no figura que yo sepa; MEDIUM, comprobar en el depurador), `og:image` **URL absoluta**, `og:image:width/height`, `og:image:alt`. `twitter:card=summary_large_image` (inocuo, mejora otros clientes).
- **Imagen OG**: 1200x630, JPG, **< 300 KB** como límite prudente. La doc oficial de WhatsApp indica < 600 KB, ancho >= 300 px y proporción <= 4:1; reportes de la comunidad dicen que WhatsApp descarta imágenes > ~300 KB (el dato de 300 KB no está confirmado oficialmente: tratarlo como umbral de seguridad). Evitar WebP/SVG para OG. Contenido: foto real de instalación + titular corto + logo; legible en miniatura pequeña.
- **Caché de vistas previas**: WhatsApp y Facebook cachean agresivamente (a veces semanas). **Versionar el nombre de archivo** (`milanes-respaldo-v2.jpg`) cuando se cambie la imagen y usar el Sharing Debugger de Facebook para forzar re-scrape (WhatsApp no tiene depurador; suele refrescar al cambiar la URL de la imagen/página).
- **JSON-LD `LocalBusiness`/`Organization`**: nombre, sede (Playa, La Habana), `areaServed: "La Habana"`, teléfono de WhatsApp (solo cuando exista), **sin precios**. Pequeño y útil para búsqueda local.
- `robots.txt` + `sitemap` de una URL; `hreflang` innecesario (un solo idioma).
- SEO orgánico es secundario: el canal real es compartir por WhatsApp/Facebook. No gastar fase en contenido SEO largo.

---

## Architectural Patterns

### Pattern 1: Contenido como datos validados (Content Collections + zod)
**What:** Todo texto/cifra/foto repetible está en YAML con esquema; los componentes solo renderizan.
**When to use:** Siempre en esta landing: el dueño no es desarrollador y hay requisito de cero alucinación.
**Trade-offs:** (+) edición segura, errores claros en build, reordenar/añadir sin tocar código; (-) un paso de configuración inicial (content.config.ts) y los errores de esquema pueden ser crípticos para no-devs (mitigar con mensajes `.describe()`/`message` en español y un README corto de edición).
```ts
const capacities = defineCollection({
  loader: file("src/content/capacities.yaml"),
  schema: z.object({
    etiqueta: z.string(),
    status: z.enum(["confirmado","pendiente"]),
    rangos: z.array(z.object({
      texto: z.string(),
      cifra: z.string().optional(),
      fuente: z.object({ fabricante: z.string(), url: z.string().url(), consultado: z.string() }).optional(),
    }).refine(r => !r.cifra || r.fuente, { message: "Toda cifra necesita fuente" })),
  }).strict(),
});
```

### Pattern 2: CTA como átomo contextual (un componente, N contextos)
**What:** Todos los botones de WhatsApp pasan por `WaButton`, que recibe un `ref` tipado y resuelve mensaje + atributos de analítica.
**When to use:** Siempre; ningún `<a href="https://wa.me...">` escrito a mano.
**Trade-offs:** (+) atribución consistente, un solo lugar para cambiar número/formato; (-) hay que registrar cada contexto nuevo en `messages.yaml` (es el objetivo).

### Pattern 3: Mejora progresiva (HTML primero, JS opcional)
**What:** Enlaces estáticos funcionan sin JS; `enhance.js` solo añade analítica, `?src=` y visibilidad del botón fijo. Islas de framework = 0.
**When to use:** Audiencia con conexiones lentas/caras y dispositivos variados.
**Trade-offs:** (+) robustez y peso mínimo; (-) interacciones ricas (lightbox, calculadora) quedan fuera de v1, lo cual es deliberado.

### Pattern 4: Datos pendientes como estado de primera clase
**What:** `status: pendiente` + guardias de build para datos que dependen del dueño (número, garantía, pago, testimonios).
**When to use:** Aquí, porque varias entradas críticas aún no llegan; permite construir y desplegar previews antes.
**Trade-offs:** (+) nada falso llega a producción; (-) hay que recordar revisar el reporte `check:content` antes de lanzar (se automatiza en el build).

---

## Data Flow

### Flujo de build (contenido -> HTML)
```
Dueño edita YAML/fotos (GitHub web) -> push -> Vercel build
        ↓
content.config.ts valida (falla con mensaje si: cifra sin fuente,
testimonio sin consentimiento, alt vacío, número inválido en prod)
        ↓
lib/content.ts filtra status:pendiente + ordena
        ↓
Secciones -> WaButton -> lib/whatsapp.ts (href final)   SmartImage -> sharp (AVIF/WebP)
        ↓
dist/ estático (HTML + CSS + _astro/imagenes + 1 JS) -> CDN de Vercel
```

### Flujo de conversión (visitante -> lead)
```
Enlace compartido (WhatsApp/Facebook, opcional ?src=fb)
   ↓ vista previa OG (título, descripción, imagen < 300 KB)
Visitante abre la landing (móvil)
   ↓ lee hero -> necesidades -> toca "Quiero esto" de su tarjeta
[a[data-wa] click] --+--> enhance.js: evento wa_click {ref, section, need, src}  (fire-and-forget)
                     +--> navegador abre wa.me/<num>?text=<mensaje + Ref: web-need-casa-pequena · fb>
   ↓
WhatsApp Business del dueño: mensaje prellenado con la necesidad y el Ref
   ↓ el dueño responde con equipo/marca recomendada (precio solo aquí)
```

### Key Data Flows
1. **Atribución**: `ref` nace en el contexto del componente -> viaja en `data-*` (analítica) y en el texto del mensaje (WhatsApp). Dos canales independientes del mismo identificador.
2. **Cifras técnicas**: `capacities.yaml` (con fuente) -> tarjetas de necesidad por referencia -> UI con pie de fuente. Nunca se escriben cifras en componentes ni en `copy.yaml`.
3. **Número de WhatsApp**: solo `site.yaml` -> `buildWaHref` -> JSON-LD. Cambiarlo es editar una línea.

### Estado
No hay estado de aplicación. Único estado cliente efímero: visibilidad del botón fijo y `src` leído de la URL.

---

## Dependencias entre componentes y orden de construcción sugerido

```
tokens.css + fuentes (marca)
        │
        ├─> Section shell ──────────────┐
        │                                │
content.config.ts (esquemas) ──> YAML con datos de ejemplo/pendientes
        │                                │
lib/whatsapp.ts + messages.yaml ──> WaButton ──> (todas las secciones)
        │                                │
SmartImage (astro:assets) ───────> Hero, Galería, Testimonios
        │
Base layout + lib/seo.ts (OG, JSON-LD)
        │
enhance.js (analítica, ?src=, StickyWa)   <-- depende de data-* ya emitidos por WaButton
        │
Despliegue Vercel + dominio + pruebas OG + prueba desde red cubana
```

Orden recomendado (cada paso deja algo desplegable/probable):

1. **Cimientos**: proyecto Astro estático, tokens de marca, fuentes subseteadas, layout base, despliegue vacío en Vercel (confirma pipeline y dominio temprano; **probar acceso desde Cuba aquí**, ver riesgos).
2. **Modelo de contenido**: `content.config.ts` + YAML con datos de ejemplo claramente marcados `pendiente`; `check:content`. Desbloquea el trabajo del redactor en paralelo.
3. **Núcleo de conversión**: `lib/whatsapp.ts`, `messages.yaml`, `WaButton`, Hero, Necesidades, CTA final. **Esto ya es un MVP convertible** (aunque sin prueba social).
4. **Resto de secciones de persuasión**: Problema, Exterior, Cómo funciona, Diferenciales, Marcas, Cobertura, FAQ (dependen solo del contenido + WaButton; son paralelizables).
5. **Pipeline de imágenes + prueba social**: `SmartImage`, Galería, Testimonios, foto de hero (depende de que el dueño entregue fotos y testimonios con consentimiento).
6. **Botón fijo + analítica**: `StickyWa`, `enhance.js`, integración de la herramienta de eventos (depende de que `data-*` ya exista).
7. **SEO/OG y endurecimiento**: meta, imagen OG, JSON-LD, robots/sitemap, presupuesto de rendimiento, revisión de accesibilidad (contraste del copper sobre cream, tamaño de toque >= 44 px), prueba de vistas previas en WhatsApp/Facebook, QA en móvil de gama baja, paso final: bloquear lanzamiento si quedan `pendiente` críticos.

Dependencias de datos externas que gobiernan el calendario (del PROJECT.md): número de WhatsApp (bloquea producción), fotos y testimonios (bloquean paso 5), texto de garantía/pago (bloquea diferenciales y FAQ completos), fuentes de las cifras de 6/15 kW (bloquea las tarjetas con rangos).

---

## Scaling Considerations

| Escala | Ajustes de arquitectura |
|--------|-------------------------|
| 0-10k visitas/mes (realista) | Estático en CDN de Vercel; sin cambios. Plan Hobby suficiente para tráfico (revisar términos de uso comercial de Hobby: Vercel restringe Hobby a uso personal/no comercial; un negocio debería evaluar Pro; MEDIUM, verificar en términos vigentes). |
| 10k-100k | Igual; vigilar cuota de analítica gratuita (100k eventos Umami) y ancho de banda; imágenes ya inmutables en caché. |
| 100k+ | Poco probable con alcance "solo La Habana"; si ocurre, mover analítica a plan de pago y considerar varias páginas por segmento (`/exterior`, `/negocios`). |

### Scaling Priorities
1. **Primer cuello**: no es tráfico sino **edición de contenido** (el dueño rompe el YAML): mitigar con esquema + README + preview de Vercel por rama antes de producción.
2. **Segundo**: cuota/costo de analítica; mitigar con el diseño "Ref en el mensaje" que no depende de la herramienta.
3. **Evolución natural** (no v1): CMS git-based (Keystatic/Decap) sobre las mismas colecciones, sin rehacer componentes.

---

## Anti-Patterns

### Anti-Pattern 1: Enlaces `wa.me` y números escritos a mano en componentes
**What people do:** Copiar el `<a href="https://wa.me/53...">` en cada sección.
**Why it's wrong:** Cambiar número = tocar 10 archivos; mensajes inconsistentes; cero atribución.
**Do this instead:** `WaButton` + `lib/whatsapp.ts` + `site.yaml`.

### Anti-Pattern 2: Depender de JS/analítica para que el botón funcione
**What people do:** Construir el href en cliente o abrir WhatsApp con `window.open` tras llamar a la analítica.
**Why it's wrong:** En conexiones lentas o con bloqueadores el CTA falla justo cuando importa; los navegadores pueden bloquear popups asíncronos.
**Do this instead:** `<a href>` estático; JS solo observa el clic.

### Anti-Pattern 3: Reutilizar `fonts.css` de las propuestas o cargar 4 familias
**What people do:** Importar los assets de marca tal cual (447 KB base64) o los 4 TTF.
**Why it's wrong:** Más peso que todo el resto de la página; mata LCP en 3G.
**Do this instead:** woff2 subseteado, 2 familias, 2-3 pesos, logo en SVG.

### Anti-Pattern 4: Tarjetas por marca/modelo con ficha técnica
**What people do:** Listar productos y specs por modelo.
**Why it's wrong:** Contradice la decisión del proyecto (por necesidad), envejece, y exige cifras por modelo.
**Do this instead:** Tarjetas por necesidad con rangos generales referenciados; marca/modelo se recomienda por WhatsApp.

### Anti-Pattern 5: Testimonios/cifras de relleno "mientras llegan los reales"
**What people do:** Poner placeholders creíbles.
**Why it's wrong:** Rompe el requisito de cero alucinación y la confianza si se publica por descuido.
**Do this instead:** `status: pendiente` + guardia de build; mejor una sección ausente que una falsa.

### Anti-Pattern 6: Sobreingeniería (CMS, framework SPA, backend de formularios, i18n, page builder)
**What people do:** Añadir React/Next + CMS + API para registrar leads.
**Why it's wrong:** Peso JS, superficie de fallo y mantenimiento innecesarios para una sola página con un solo CTA externo.
**Do this instead:** Estático + YAML + un script. Añadir un CMS git-based solo si el dueño lo pide tras el lanzamiento.

### Anti-Pattern 7: Menú de navegación y múltiples CTAs competidores
**What people do:** Cabecera con enlaces, redes sociales, correo, formulario.
**Why it's wrong:** Diluye la métrica única (conversaciones de WhatsApp).
**Do this instead:** Un solo tipo de acción; anclas internas solo si ayudan a saltar a "Necesidades".

---

## Integration Points

### External Services

| Servicio | Patrón de integración | Notas |
|----------|----------------------|-------|
| WhatsApp (wa.me) | Enlace `<a>` estático con `text` codificado | Gratis, sin API. Solo rellena el mensaje, no lo envía. Formato internacional sin `+` |
| Analítica de eventos (Umami/Plausible) | Script `defer` + `track('wa_click', {...})` en `enhance.js` | Opcional en camino crítico; probar alcance desde Cuba; ID en `site.yaml` |
| Vercel | Despliegue Git -> build estático; previews por rama | Dominio propio recomendado. **Riesgo a verificar**: Vercel no declara bloquear Cuba para visitantes (no encontré reportes), pero el proveedor/ISP puede filtrar `*.vercel.app` o dominios; validar con dispositivo/red cubana real antes de lanzar (LOW) |
| Facebook Sharing Debugger | Verificación manual de OG | Refresca caché de Facebook; WhatsApp no tiene equivalente |

### Internal Boundaries

| Frontera | Comunicación | Notas |
|----------|--------------|-------|
| Contenido (YAML) -> Componentes | Colecciones tipadas (props) | Único camino de entrada de texto/cifras |
| WaButton -> enhance.js | Atributos `data-wa`, `data-ref`, `data-section` | Contrato de atributos estable; es lo que une analítica y atribución |
| Componentes -> lib/whatsapp.ts | Llamada de función pura | Sin efectos secundarios |
| Esquema (zod) -> Dueño | Mensajes de error de build en español | Es la "interfaz de usuario" de edición; cuidar el wording |
| Marca (tokens) -> CSS | Variables CSS | Fuente única: `brand.md` de milanes-propuestas, no `fonts.css` |

---

## Sources

- WhatsApp FAQ, "How to use click to chat" (formato `wa.me/<número>?text=`, codificación, solo rellena el mensaje) -- https://faq.whatsapp.com/5913398998672934/ (HIGH; contenido leído vía resumen de búsqueda)
- Meta, WhatsApp link previews (og:image < 600 KB, ancho >= 300 px, proporción <= 4:1) -- https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/ (HIGH oficial; el umbral prudente de 300 KB es reporte de comunidad: MEDIUM/LOW -- ver https://support.wix.com/en/article/request-show-preview-image-of-a-blog-post-on-whatsapp)
- Vercel Docs, "Tracking custom events" y "Limits and pricing" de Web Analytics (custom events en Pro/Enterprise; Hobby 50 000 eventos/mes, cifras históricas inconsistentes) -- https://vercel.com/docs/analytics/custom-events , https://vercel.com/docs/analytics/limits-and-pricing (MEDIUM)
- Umami Cloud (plan Hobby ~100 000 eventos/mes, script ~2-2,5 KB) -- https://umami.is/docs/cloud/faq y reseñas de terceros (MEDIUM, cifras no confirmadas oficialmente)
- Astro Docs, Content Collections (loader `file()` para JSON/YAML, esquemas zod, `image()`, `astro:assets`/`<Picture>`) -- https://docs.astro.build/en/guides/content-collections/ (HIGH para content collections; configuración AVIF/WebP de `<Picture>` y supresión de EXIF por sharp: conocimiento previo, MEDIUM, verificar en fase de implementación)
- Vercel, plantilla/KB de bloqueo OFAC y resolución de bloqueos IP (contexto del riesgo de acceso desde Cuba) -- https://vercel.com/kb/guide/how-to-resolve-ip-blocking-issues (LOW como evidencia; ausencia de reporte no es garantía)
- Marca Milanés Soluciones: `milanes-propuestas/references/brand.md` y `assets/fonts.css` (447 KB, fuentes base64) -- plugin local sincronizado (HIGH, leído directamente)
- PROJECT.md del proyecto (requisitos y restricciones) -- /home/user/.planning/PROJECT.md

---
*Architecture research for: landing page de generación de leads por WhatsApp (respaldo eléctrico, La Habana)*
*Researched: 2026-12-14*
