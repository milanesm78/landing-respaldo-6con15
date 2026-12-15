# Landing de respaldo eléctrico — Milanés Soluciones

## What This Is

Landing page en español de Milanés Soluciones SURL para vender e instalar sistemas de respaldo eléctrico "todo en uno" (inversor + batería en un solo equipo: un equipo de marca blanca que se vende como MUST —blanco—, InfiniSolar o Gexpower —gris oscuro—, con la misma apariencia, potencia, batería y precio; referencia MUST HBP33-6048 TLV: 6 kW de potencia y unos 15 kWh de batería) en La Habana (Playa, Plaza de la Revolución, Centro Habana, Cerro y Habana Vieja), para clientes que no pueden o no quieren instalar paneles solares. Va dirigida a hogares en Cuba, a familias en el exterior que lo compran para sus familiares y a negocios/mipymes, que valoran que el equipo se vea bien, que cueste poco y que sea un tipo de sistema popular y conocido.

## Core Value

Que un visitante entienda en segundos que este equipo todo en uno le resuelve los apagones y escriba por WhatsApp a Milanés Soluciones.

## Business Context

- **Customer**: Hogares en Cuba, familias en el exterior que pagan para sus familiares en Cuba, y negocios/mipymes — todos con instalación en La Habana.
- **Revenue model**: Venta de un equipo todo en uno de marca blanca (MUST, InfiniSolar o Gexpower) más instalación profesional; el cierre ocurre por WhatsApp.
- **Success metric**: Conversaciones de WhatsApp iniciadas desde la landing.
- **Strategy notes**: Línea de negocio de energía dentro de Milanés Soluciones (empresa cubana de TI); no hay documento de estrategia aparte.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] La acción principal en toda la página es un botón de WhatsApp con mensaje prellenado.
- [ ] La página presenta **un solo equipo** todo en uno y explica qué es (inversor y batería en uno, sin paneles, se recarga de la corriente).
- [ ] El equipo (6 kW de potencia, unos 15 kWh de batería) se explica por lo que respalda, cada cifra con fuente verificable (fichas publicadas de fabricantes); ninguna cifra inventada.
- [ ] El mismo equipo se muestra en sus variantes: MUST (blanco), InfiniSolar y Gexpower (gris oscuro), en texto, sin logos.
- [ ] Diferenciales visibles: instalación profesional (montaje limpio y estético), garantía y soporte en Cuba, entrega rápida, pago flexible (incluido pago desde el exterior).
- [ ] Mensaje claro para quien compra desde el exterior para su familia en Cuba.
- [ ] Cobertura explícita: Playa, Plaza de la Revolución, Centro Habana, Cerro y Habana Vieja.
- [ ] Prueba social con material real: fotos de instalaciones, fotos de producto y testimonios de clientes.
- [ ] No se muestran precios.
- [ ] Identidad de marca de Milanés Soluciones (la misma que las propuestas comerciales).
- [ ] Rápida y ligera en móvil, pensada para conexiones lentas en Cuba.
- [ ] Desplegada en el dominio de pruebas de Vercel (dominio propio en v2).
- [ ] Calculadora de autonomía que envía la selección por WhatsApp.
- [ ] Contenido de prueba (fotos, testimonios, garantía, pagos, plazos) marcado y etiquetado como "Contenido de ejemplo" hasta tener el real.

### Out of Scope

- Precios en la web — el usuario prefiere darlos solo tras el contacto.
- Compra o pago en línea — la conversión es por WhatsApp.
- Versión en inglés — solo español.
- Sistemas con paneles solares — el público objetivo es quien no puede instalar paneles.
- Fichas técnicas por marca/modelo — la página habla de un solo equipo; detalles por WhatsApp.
- Selector de necesidades (casa pequeña / casa con split / negocio) — quitado por el dueño el 2026-12-15; la página es de un equipo concreto.
- Otras marcas (SRNE, Solis, Felicity Solar, Victron Energy) — fuera de la página (dueño, 2026-12-15).
- Instalación fuera de los 5 municipios — cobertura actual.

## Context

- Milanés Soluciones SURL es una empresa cubana de TI (B2B). Su identidad de marca está definida en el skill `milanes-propuestas` (`references/brand.md`, `assets/fonts.css`, fuentes en `assets/fonts/`): azul medianoche, tipografías Fraunces, Inter, JetBrains Mono y Unica One. La landing reutiliza esa identidad.
- Registro de idioma: español cubano.
- Contexto de mercado: apagones frecuentes en Cuba; los equipos todo en uno sin paneles son populares por precio, estética y facilidad de instalación. Muchas compras las paga un familiar desde el exterior.
- Equipo de marca blanca (dato del dueño, 2026-12-15): el mismo equipo se vende como MUST (único en blanco), InfiniSolar y Gexpower (gris oscuro), con la misma apariencia, la misma potencia y batería y el mismo precio. No hay fuente pública que confirme que son idénticos; la página no afirma más de lo que dice el dueño.
- Fotos del producto en `.planning/assets/equipo/`. La de InfiniSolar tiene textos sin sentido («Ursdok Certification», «Lecual Metchasva») y parece generada o retocada: no usarla como foto real.
- Material disponible (lo aporta el usuario): fotos de instalaciones, fotos del producto, testimonios.
- WhatsApp de ventas: +53 5505 4254 (`wa.me/5355054254`).
- "6 kW / 15 kW" significa un solo tipo de equipo: 6 kW de potencia y unos 15 kWh de batería (referencia: MUST HBP33-6048 TLV). Specs aún sin leer de la ficha oficial (los sitios de fabricantes están bloqueados en esta sesión).
- Contenido de prueba por ahora: fotos, testimonios, garantía, formas de pago y plazos generados para pruebas, marcados como tales; el real llega en v2.
- Medición: solo la referencia `Ref:` dentro del mensaje de WhatsApp.

## Constraints

- **Datos**: Cero alucinación — toda cifra técnica sale de una fuente publicada y verificable; garantía, plazos y formas de pago solo con datos que dé el usuario.
- **Hosting**: Vercel — sitio estático desplegable ahí.
- **Rendimiento**: Página ligera en móvil — los visitantes en Cuba suelen tener conexiones lentas o caras.
- **Marca**: Identidad visual de Milanés Soluciones — coherencia con sus propuestas comerciales.
- **Idioma**: Solo español (cubano).

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| WhatsApp como única conversión | Es como se cierra la venta en Cuba | — Pending |
| No mostrar precios | Preferencia del usuario; precio tras el contacto | — Pending |
| Presentar equipos por necesidad | Varias marcas; al cliente le importa qué le respalda, no la ficha | Revertida 2026-12-15: la página es de un solo equipo |
| Un solo equipo de marca blanca (MUST / InfiniSolar / Gexpower) | Dueño, 2026-12-15: mismo equipo, misma potencia, batería y precio | — Pending |
| Specs con fuente verificable | Cifras del equipo concreto, con ficha del fabricante; sin cifras inventadas | — Pending |
| Misma identidad que Milanés Soluciones | Reutilizar marca existente | — Pending |
| Solo español, solo La Habana | Alcance actual del negocio | — Pending |
| Despliegue en Vercel (dominio de pruebas) | Elección del usuario | — Pending |
| Contenido de prueba etiquetado y con noindex | El dominio de Vercel es público; evitar engañar con testimonios o garantías inventados | — Pending |
| Medir solo con la Ref del mensaje | Sin scripts de terceros, gratis | — Pending |
| Calculadora en v1 | Elección del usuario (la investigación sugería v1.1) | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-12-14 after initialization*
