# Phase 3 seed: calculadora de autonomía (owner input, 2026-12-15)

Input for `/gsd-discuss-phase 3` and the Phase 3 planner (NEED-05). Not built in Phase 1.

## Owner's request
A section where the visitor ticks the appliances they have and gets an approximate number of hours the unit lasts.

## Battery figures (owner data, still behind the Phase 3 datasheet gate)
- Owner: the unit is 15 kWh and delivers only **13.5 kWh** usable, to extend its service life (90 % of 15).
- Conflict to resolve at the gate: research digests give 14.338 kWh (51.2 V × 280 Ah) for the MUST HBP33-6048 TLV. If the datasheet confirms 14.34 kWh, 90 % would be about 12.9 kWh. Ask the owner which figure to publish once the datasheet is read.
- Inverter power 6 kW limits what can run **at the same time**; the battery limits **how long**.
- Inverter losses are not in the formula. They stay "estimado" unless verified (ROADMAP Phase 3 notes).

## Appliance list from the owner (owner data; show as "estimado")
| Equipo | W | h/día | Wh/día por unidad |
|---|---|---|---|
| Luces LED (por bombillo, promedio) | 12 | 16 | 192 |
| Ventilador | 65 | 12 | 780 |
| TV | 50 | 6 | 300 |
| Computadora | 100 | 4 | 400 |
| Aire acondicionado normal (a 24 °C) | 1200 | 6 | 7200 |
| Aire acondicionado inverter | 700 | 8 | 5600 |
| Cocina de inducción | 2000 | 1 | 2000 |
| Olla arrocera | 600 | 1 | 600 |
| Olla reina | 1000 | 1.5 | 1500 |

Quantity is needed per item (number of bulbs, fans, splits).

## Extra appliances proposed (published sources found 2026-12-15; owner must confirm hours/day)
| Equipo | Value | Source | Hours/day assumption |
|---|---|---|---|
| Refrigerador / nevera | about 1.0 kWh/día for an 18.1 ft³ ENERGY STAR top-freezer (369 kWh/año); old units use about 35 % more, so about 1.4 kWh/día | energystar.gov certified refrigerators listings and ENERGY STAR guidance (via search summary) | runs all day; use kWh/día directly, not W × h |
| Microondas | 750 to 1100 W | Penn State EGEE 102, "Common Appliance Power Ratings" (courses.ems.psu.edu/egee102/node/2387) | 0.25 h (assumption, owner to confirm) |
| Cafetera eléctrica | 900 to 1200 W | same Penn State table; DOE/EREN brief uses 30 min/día | 0.5 h |
| Lavadora (sin agua caliente) | 350 to 500 W | same Penn State table; DOE/EREN brief uses 2 h/semana | about 0.3 h |

Not added because no published source was found in this session: router WiFi, bomba de agua, freezer, cargadores de teléfono. Add them only with an owner figure or a source.

## Calculation (proposal)
- Energía diaria E (kWh/día) = Σ (W × cantidad × h/día) / 1000.
- Autonomía estimada (horas) = 13.5 ÷ E × 24. Show as a range or rounded, always labelled "estimado".
- Power check: if Σ (W × cantidad) of the ticked items is above 6000 W, warn that not everything can be on at the same time.

Worked examples with the owner's numbers (13.5 kWh usable, no inverter losses):
- 6 LED + 2 ventiladores + TV + nevera (1.4 kWh/día): E = 1.152 + 1.56 + 0.3 + 1.4 = 4.41 kWh/día → about 73 h (3 días).
- Same + 1 split inverter (5.6 kWh/día): E = 10.01 → about 32 h.
- One of each item in the owner's list + nevera: E = 0.192 + 0.78 + 0.3 + 0.4 + 7.2 + 5.6 + 2 + 0.6 + 1.5 + 1.4 = 19.97 kWh/día → about 16 h. Their combined power is 5727 W plus the fridge, right at the 6 kW limit.
