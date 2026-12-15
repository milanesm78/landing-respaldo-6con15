# Requirements: Landing de respaldo eléctrico — Milanés Soluciones

**Defined:** 2026-12-14
**Core Value:** Que un visitante entienda en segundos que este equipo todo en uno le resuelve los apagones y escriba por WhatsApp a Milanés Soluciones.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Conversión por WhatsApp

- [ ] **CONV-01**: Visitante en móvil (360 px de ancho o más) ve un botón de WhatsApp sin hacer scroll, que abre un chat con +53 5505 4254 (`wa.me/5355054254`)
- [ ] **CONV-02**: Cada botón de WhatsApp abre un mensaje ya escrito que lleva una referencia `Ref: web-…` que indica la sección, para que el dueño sepa de dónde vino el cliente
- [ ] **CONV-03**: Visitante en móvil ve un botón de WhatsApp fijo después de pasar la portada, que nunca tapa el número ni el aviso de número oficial
- [ ] **CONV-04**: Visitante ve el número como texto (+53 5505 4254) junto al aviso "este es nuestro único número oficial de WhatsApp"
- [ ] **CONV-05**: Todos los botones de WhatsApp funcionan aunque JavaScript falle o esté desactivado

### El equipo

- [ ] **NEED-02**: Visitante entiende qué es un equipo todo en uno: inversor y batería en un solo equipo, sin paneles, que se recarga de la corriente cuando hay luz
- [ ] **NEED-03**: Visitante ve que el equipo tiene 6 kW de potencia y unos 15 kWh de batería, con fuente verificada para cada cifra publicada
- [ ] **NEED-04**: Visitante ve qué equipos de la casa respalda y cuáles no, con la fórmula de autonomía (kWh aprovechables ÷ consumo) y ejemplos, sin prometer horas como titular
- [ ] **NEED-05**: Visitante puede marcar los equipos de su casa en una calculadora, ver una autonomía estimada y enviar esa selección por WhatsApp
- [ ] **NEED-06**: Visitante ve en texto que el mismo equipo viene como MUST (blanco), InfiniSolar o Gexpower (gris oscuro), con la misma potencia, batería y precio (dato del dueño, 2026-12-15)

### Cobertura

- [ ] **COVR-01**: Visitante ve que instalan solo en Playa, Plaza de la Revolución, Centro Habana, Cerro y Habana Vieja, cerca del botón principal, en las preguntas frecuentes y en el pie

### Compradores desde el exterior

- [ ] **EXT-01**: Visitante que compra para su familia en Cuba encuentra una sección propia, con su propio mensaje de WhatsApp
- [ ] **EXT-02**: Esa sección explica qué datos se necesitan, cómo se paga desde el exterior y cómo se confirma la instalación
- [ ] **EXT-03**: Visitante ve que hay equipos en La Habana y en cuántos días se instala

### Confianza

- [ ] **TRUST-01**: Visitante ve los datos de la empresa en el pie: razón social, dirección y director, solo lo que apruebe el dueño
- [ ] **TRUST-02**: Visitante del exterior ve que recibe fotos o vídeo de la instalación terminada
- [ ] **TRUST-03**: Visitante ve una galería con fotos de instalaciones y del producto
- [ ] **TRUST-04**: Visitante ve testimonios con nombre de pila y municipio
- [ ] **TRUST-05**: Visitante ve los diferenciales: instalación profesional, garantía y soporte en Cuba, entrega rápida y pago flexible
- [ ] **TRUST-06**: Visitante ve el texto de garantía y las formas de pago
- [ ] **TRUST-07**: Visitante encuentra respuestas a 6–8 preguntas frecuentes

### Contenido de prueba

- [ ] **TEST-01**: Las fotos, testimonios, garantía, formas de pago y plazos de prueba están marcados como `prueba` en los archivos de contenido
- [ ] **TEST-02**: Mientras haya contenido de prueba, cada bloque afectado muestra una etiqueta visible "Contenido de ejemplo" y la página lleva `noindex`
- [ ] **TEST-03**: Un chequeo de lanzamiento falla si queda contenido de prueba, alguna cifra sin fuente o un número de WhatsApp inválido

### Rendimiento y calidad

- [ ] **PERF-01**: La primera carga en móvil pesa como máximo 300 KB
- [ ] **PERF-02**: La página no carga nada de dominios de terceros (fuentes, scripts, mapas, vídeos)
- [ ] **PERF-03**: Los textos cumplen contraste WCAG AA sobre la paleta de la marca

### Compartir y buscadores

- [ ] **SHARE-01**: Al compartir el enlace por WhatsApp o Facebook se ve una vista previa con imagen, título y descripción en español
- [ ] **SHARE-02**: La página tiene metadatos en español (`es-CU`) y datos estructurados de negocio local sin precios ni reseñas

### Publicación

- [ ] **DEPL-01**: La página está publicada en el dominio gratuito de Vercel (`*.vercel.app`, producción, noindex)
- [ ] **DEPL-02**: Se comprueba que la página carga desde una conexión cubana (datos móviles de ETECSA)

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Lanzamiento real

- **REAL-01**: Sustituir fotos, testimonios, garantía, formas de pago y plazos de prueba por contenido real con permiso de los clientes
- **REAL-02**: Dominio propio
- **REAL-03**: Plan de Vercel que permita uso comercial (Pro) o un hosting alternativo

### Medición

- **MEAS-01**: Contar clics de WhatsApp por sección con una herramienta de analítica

### Comparativa

- **COMP-01**: Comparativa entre equipos de distinta capacidad, solo con cifras verificadas

## Out of Scope

| Feature | Reason |
|---------|--------|
| Precios en la web, incluido "desde $X" | El dueño los da solo tras el contacto |
| Compra o pago en línea | La conversión es por WhatsApp |
| Formulario de contacto, chat integrado, píxeles de seguimiento | Lentos, scripts de terceros, distraen del WhatsApp |
| Versión en inglés | Solo español |
| Sistemas con paneles solares | El público es quien no puede instalar paneles |
| Fichas técnicas por marca o modelo | La página habla de un solo equipo; los detalles van por WhatsApp |
| Elegir entre necesidades (casa pequeña, casa con split, negocio) — antes NEED-01 | El dueño quitó la fase el 2026-12-15: la página es de un equipo concreto |
| Otras marcas (SRNE, Solis, Felicity Solar, Victron Energy) | La página habla solo del equipo todo en uno de MUST / InfiniSolar / Gexpower (dueño, 2026-12-15) |
| Instalación fuera de los 5 municipios | Cobertura actual |
| Contadores de urgencia o escasez falsos | Dañan la confianza |
| Logos de marcas | Sin confirmar que sean distribuidores autorizados; se listan en texto |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| CONV-01 | Phase 1 | Pending |
| CONV-02 | Phase 1 | Pending |
| CONV-03 | Phase 1 | Pending |
| CONV-04 | Phase 1 | Pending |
| CONV-05 | Phase 1 | Pending |
| NEED-02 | Phase 2 | Pending |
| NEED-03 | Phase 2 | Pending |
| NEED-04 | Phase 2 | Pending |
| NEED-05 | Phase 2 | Pending |
| NEED-06 | Phase 2 | Pending |
| COVR-01 | Phase 4 | Pending |
| EXT-01 | Phase 3 | Pending |
| EXT-02 | Phase 3 | Pending |
| EXT-03 | Phase 3 | Pending |
| TRUST-01 | Phase 4 | Pending |
| TRUST-02 | Phase 3 | Pending |
| TRUST-03 | Phase 4 | Pending |
| TRUST-04 | Phase 4 | Pending |
| TRUST-05 | Phase 4 | Pending |
| TRUST-06 | Phase 3 | Pending |
| TRUST-07 | Phase 4 | Pending |
| TEST-01 | Phase 3 | Pending |
| TEST-02 | Phase 3 | Pending |
| TEST-03 | Phase 5 | Pending |
| PERF-01 | Phase 1 | Pending |
| PERF-02 | Phase 1 | Pending |
| PERF-03 | Phase 1 | Pending |
| SHARE-01 | Phase 5 | Pending |
| SHARE-02 | Phase 5 | Pending |
| DEPL-01 | Phase 1 | Pending |
| DEPL-02 | Phase 5 | Pending |

**Coverage:**
- v1 requirements: 31 total (NEED-01 moved to Out of Scope on 2026-12-15)
- Mapped to phases: 31
- Unmapped: 0

---
*Requirements defined: 2026-12-14*
*Last updated: 2026-12-15 after removing the need-selector phase (owner decision)*
