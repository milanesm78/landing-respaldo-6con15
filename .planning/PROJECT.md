# Landing de respaldo eléctrico — Milanés Soluciones

## What This Is

Landing page en español de Milanés Soluciones SURL para vender e instalar sistemas de respaldo eléctrico "todo en uno" (inversor + batería en un solo equipo, tipo MUST, de 6 kW y 15 kW) en La Habana, para clientes que no pueden o no quieren instalar paneles solares. Va dirigida a hogares en Cuba, a familias en el exterior que lo compran para sus familiares y a negocios/mipymes, que valoran que el equipo se vea bien, que cueste poco y que sea un tipo de sistema popular y conocido.

## Core Value

Que un visitante entienda en segundos qué equipo le resuelve los apagones según su necesidad y escriba por WhatsApp a Milanés Soluciones.

## Business Context

- **Customer**: Hogares en Cuba, familias en el exterior que pagan para sus familiares en Cuba, y negocios/mipymes — todos con instalación en La Habana.
- **Revenue model**: Venta de equipos todo en uno (varias marcas) más instalación profesional; el cierre ocurre por WhatsApp.
- **Success metric**: Conversaciones de WhatsApp iniciadas desde la landing.
- **Strategy notes**: Línea de negocio de energía dentro de Milanés Soluciones (empresa cubana de TI); no hay documento de estrategia aparte.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] La acción principal en toda la página es un botón de WhatsApp con mensaje prellenado.
- [ ] Los equipos se presentan **por necesidad** (p. ej. casa pequeña, casa con split/más carga, negocio), no por marca ni por ficha técnica; la recomendación concreta de equipo y marca se da por WhatsApp.
- [ ] Las capacidades de 6 kW y 15 kW se explican con rangos generales de lo que respaldan, cada cifra con fuente verificable (fichas publicadas de fabricantes); ninguna cifra inventada.
- [ ] Sección "Trabajamos con": MUST, InfiniSolar, SRNE, Solis, Felicity Solar, Victron Energy.
- [ ] Diferenciales visibles: instalación profesional (montaje limpio y estético), garantía y soporte en Cuba, entrega rápida, pago flexible (incluido pago desde el exterior).
- [ ] Mensaje claro para quien compra desde el exterior para su familia en Cuba.
- [ ] Cobertura explícita: solo La Habana.
- [ ] Prueba social con material real: fotos de instalaciones, fotos de producto y testimonios de clientes.
- [ ] No se muestran precios.
- [ ] Identidad de marca de Milanés Soluciones (la misma que las propuestas comerciales).
- [ ] Rápida y ligera en móvil, pensada para conexiones lentas en Cuba.
- [ ] Desplegada en Vercel.

### Out of Scope

- Precios en la web — el usuario prefiere darlos solo tras el contacto.
- Compra o pago en línea — la conversión es por WhatsApp.
- Versión en inglés — solo español.
- Sistemas con paneles solares — el público objetivo es quien no puede instalar paneles.
- Fichas técnicas por marca/modelo — se presenta por necesidad; detalles por WhatsApp.
- Instalación fuera de La Habana — la cobertura actual es solo la capital.

## Context

- Milanés Soluciones SURL es una empresa cubana de TI (B2B). Su identidad de marca está definida en el skill `milanes-propuestas` (`references/brand.md`, `assets/fonts.css`, fuentes en `assets/fonts/`): azul medianoche, tipografías Fraunces, Inter, JetBrains Mono y Unica One. La landing reutiliza esa identidad.
- Registro de idioma: español cubano.
- Contexto de mercado: apagones frecuentes en Cuba; los equipos todo en uno sin paneles son populares por precio, estética y facilidad de instalación. Muchas compras las paga un familiar desde el exterior.
- Marcas con las que trabajan: MUST, InfiniSolar, SRNE, Solis, Felicity Solar, Victron Energy.
- Material disponible (lo aporta el usuario): fotos de instalaciones, fotos del producto, testimonios.
- Pendiente de recibir del usuario: número de WhatsApp, las fotos y los testimonios en sí, y el texto exacto de garantía y de las formas de pago.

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
| Presentar equipos por necesidad | Varias marcas; al cliente le importa qué le respalda, no la ficha | — Pending |
| Specs en rangos generales con fuente | Sin atarse a un modelo; sin cifras inventadas | — Pending |
| Misma identidad que Milanés Soluciones | Reutilizar marca existente | — Pending |
| Solo español, solo La Habana | Alcance actual del negocio | — Pending |
| Despliegue en Vercel | Elección del usuario | — Pending |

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
