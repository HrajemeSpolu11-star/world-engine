# Simulation / Herní simulace

Native C++ entity-component system + JavaScript components + inherited XML templates + JSON data. Runtime authority is the simulation, not the HUD.

| System | Main components | What it affects |
|---|---|---|
| Ownership and player state | Ownership, Player, PlayerManager, Identity | resource balances, population, owner-specific modifiers and permissions |
| Unit movement and orders | UnitAI, UnitMotion, Position, Pathfinder, Obstruction | path, gather/build/attack access, traffic |
| Resources | ResourceSupply, ResourceGatherer, ResourceDropsite, Player, StatisticsTracker | source depletion, carry capacity, deposits, stockpile, production affordability |
| Construction | Builder, Foundation, Cost, Health, Obstruction | build progress, placement, availability of finished structures |
| Production | ProductionQueue, Trainer, Researcher, EntityLimits, Player | queue progression, resource deduction, limits, population, spawn |
| Technology | TechnologyManager, Researcher, ModifiersManager | prerequisites, civil phases, changed component values, availability |
| XP and ranks | Promotion, template inheritance | promotion into another template; no generic profession XP implemented |
| Combat | Attack, Health, Resistance, UnitAI | health, death, effective damage, experience-related paths to audit |
| Territory and visibility | TerritoryManager, TerritoryInfluence, RangeManager, Fogging | placement, vision, selection and strategic control |
| Trade and passive income | Trader, Market, ResourceTrickle, Player | stockpile income |
| GUI bridge | GuiInterface and gui/session | reads simulation state; issues commands, not authoritative balances |
| Persistence | component serialization and native simulation | saves, replay, deterministic synchronization |

Concrete flow: resource → gatherer → dropsite → player stockpile → construction / training / research → modifiers and new units → changed future economic and military capacity. See the [detailed R28 gameplay audit](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/core-gameplay-audit.md).

## Data branches
simulation/templates: base templates, mixins, units, structures, gaia, campaigns, birds, skirmish, special, triggers and other utility objects. simulation/data: technologies, civilisations, resources and other configuration. simulation/components: components and tests; simulation/helpers: shared rules; simulation/ai: stock AI (not custom WORLD AI). Map libraries and globalscripts supply shared definitions. Full branch names and files are indexed in catalog.

## Invariants for future modifications
Keep resource conservation, ownership, population reservations, refunds, valid spawn location, technology prerequisites, deterministic calculations, save/load, and offscreen progress. Never infer that a visual variant changes a simulation property. Track template inheritance and entity replacement separately. Static reference discovery is not proof of actual execution.

— ChatGPT (OpenAI), 2026-12-31


## 2027-01-01 — Ecology integration and live-lighting patch candidate
WORLD mod commits [2170496](https://github.com/HrajemeSpolu11-star/world-ai/commit/217049650e2e4ee24bf5e0a2ff52f75311e1f056) and [23f89ba](https://github.com/HrajemeSpolu11-star/world-ai/commit/23f89ba69e65b61275b84a4702129affb21eda35) implement deterministic tree/berry spread, native Treasure collection, independent per-player species stock, native builder planting markers, young berry maturation and new-tree ageing/stump decay. Verified relevant pinned R28 Trigger, Treasure, Builder, Foundation, ResourceSupply, RangeManager, Obstruction and GUI interfaces; 53 mock fixture assertions executed in a V8 test harness, no R28 match. New [targeted patch](../../patches/r28/0001-world-live-lighting.patch) adds guarded Renderer_SetWorldLighting in JSInterface_Renderer.cpp against exact pinned source, as a reference patch only. Original source, installed executable, LFS and build untouched. Native compile, local patch application, actual shadow movement, cached CPU colors and FPS remain unverified. No main merge or release. See [patch instructions](../../patches/r28/README.md).

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — Final nature-pass integration / Dokončení implementačního průchodu přírodou
The final WORLD development head [03509a8](https://github.com/HrajemeSpolu11-star/world-ai/commit/03509a811d5c0cfff4b01a87384dd28874b880f6) includes living grass (ten adult models, common young mesh, 40 active cap) and bounded native deer reproduction, after seed collection/planting, berry spread and tree decay. The daylight revision [f8fa9d0](https://github.com/HrajemeSpolu11-star/world-ai/commit/f8fa9d09aa55c998a26b28b864856978fddfe468) adds full azimuth motion and elevation curve. Latest offline verification: 53 ecology fixture checks, 3,383 direct daylight assertions, 38 living-nature fixture checks, 6 mesh/reference/map checks. All 3 patch hunks match the exact pinned R28 source context and line counts in a direct text verification (not a local git apply or native compile). No upstream checkout upload, native executable, local runtime, FPS measurement, release, CI, or main merge. Runtime verification remains required. 

— ChatGPT (OpenAI), 2027-01-01
