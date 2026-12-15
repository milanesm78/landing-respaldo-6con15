# Phase 3 seed: calculadora de autonomía (owner input, 2026-12-15)

Input for `/gsd-discuss-phase 3` and the Phase 3 planner (NEED-05). Not built in Phase 1.

## Owner's request
A section where the visitor ticks the appliances they have and gets an approximate number of hours the unit lasts.

## Battery figures (owner data, still behind the Phase 3 datasheet gate)
- Owner: the unit is 15 kWh and delivers only **13.5 kWh** usable, to extend its service life (90 % of 15).
- Resolved with the owner (2026-12-15): research digests give 14.338 kWh for the base MUST HBP33-6048 TLV, but the unit sold is the same model in a **15 kWh version**. Use 15 kWh nominal and 13.5 kWh usable. The page still needs the spec sheet for the 15 kWh version as the published source; ask the owner for it if there is no public page.
- Inverter power 6 kW limits what can run **at the same time**; the battery limits **how long**.
- Inverter losses are not in the formula. They stay "estimado" unless verified (ROADMAP Phase 3 notes).

## Appliance list from the owner (owner data; show as "estimado")
| Equipo | W | h/día | Wh/día por unidad |
|---|---|---|---|
| Luces LED (por bombillo, promedio) | 12 | 10 | 120 |
| Ventilador | 65 | 12 | 780 |
| TV | 50 | 6 | 300 |
| Computadora | 100 | 4 | 400 |
| Aire acondicionado normal (a 24 °C) | 1200 | 6 | 7200 |
| Aire acondicionado inverter | 700 | 8 | 5600 |
| Cocina de inducción | 2000 | 1 | 2000 |
| Olla arrocera | 600 | 1 | 600 |
| Olla reina | 1000 | 1.5 | 1500 |

Quantity is needed per item (number of bulbs, fans, splits).

## Extra appliances (owner data, 2026-12-15; show as "estimado")
| Equipo | W | Uso | Wh/día por unidad |
|---|---|---|---|
| Refrigerador / nevera | 100 (promedio) | 24 h/día | 2400 |
| Microondas | 1200 | 8 min/día | 160 |
| Cafetera eléctrica | 600 | 21 min/día | 210 |
| Lavadora | 350 | 2 h/semana (varía) | 100 |

Reference only (not used for the numbers): ENERGY STAR lists about 1.0 kWh/día for an 18.1 ft³ top-freezer model, about 35 % more for old units, so the owner's 2.4 kWh/día for the nevera is on the conservative side. Penn State EGEE 102 gives 750 to 1100 W for microwaves, 900 to 1200 W for coffee makers and 350 to 500 W for washers.

Not in the list (no owner figure or published source yet): router WiFi, bomba de agua, freezer, cargadores de teléfono.

## Calculation (proposal)
- Energía diaria E (kWh/día) = Σ (W × cantidad × h/día) / 1000.
- Autonomía estimada (horas) = 13.5 ÷ E × 24. Show as a range or rounded, always labelled "estimado".
- Power check: if Σ (W × cantidad) of the ticked items is above 6000 W, warn that not everything can be on at the same time.

Worked examples with the owner's numbers (13.5 kWh usable, no inverter losses):
- 6 LED + 2 ventiladores + TV + nevera: E = 0.72 + 1.56 + 0.3 + 2.4 = 4.98 kWh/día → about 65 h (2.7 días).
- Same + 1 split inverter (5.6 kWh/día): E = 10.58 → about 31 h.
- One of each item in the owner's first list + nevera: E = 0.12 + 0.78 + 0.3 + 0.4 + 7.2 + 5.6 + 2 + 0.6 + 1.5 + 2.4 = 20.9 kWh/día → about 15.5 h. Combined power 5827 W, right at the 6 kW limit.
