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
