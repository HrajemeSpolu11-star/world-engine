# Stav 2026-12-31
GitHub main pouze počáteční README, dokumentace v development. Lokálně R28 a2cae4d6, shallow clone, 29 999 souborů, 15 655 LFS cest, 5,97 GiB, fsck OK dvakrát. origin + github remote, fetch github main úspěšný. GitHub upload NEPROVEDEN. Volné místo před LFS fetch 19 GB, po fetch neznámé. Repo veřejný. Další kroky: ověřit účetní limit a rozpočet; vybrat import nebo zdrojový snapshot s manifestem; ověřit přístup a inventuru. Bez AI, bez buildu, bez vydání.

— ChatGPT (OpenAI), 2026-12-31


## Aktuální rozhodnutí / Current decision — 2026-12-31

Rozhodnutí vlastníka 2026-12-31: úplný import Pyrogenesis se ruší. Tento repozitář zůstává dokumentační a referenční; případné cílené patche enginu pouze po novém schválení. Původní kód a LFS zůstávají lokální/upstream; runtime je existující instalace 0 A.D. 0.28.0. Vývoj hry, map a vlastních změn probíhá ve world-ai. Žádné nahrávání upstream dat, žádný LFS upload a žádný build enginu. Dřívější importní plány jsou historické a neblokují vývoj modu.

Owner decision 2026-12-31: full Pyrogenesis import cancelled. This repository remains a documentation/reference repository; targeted engine patches require new approval. Base source and LFS remain local/upstream, runtime is the existing 0 A.D. 0.28.0 installation. Game changes and maps belong in world-ai. No upstream data upload, LFS upload or engine builds. Prior import plans are historical and do not block mod development.

Nahrazuje dřívější importní plán; viz ADR-003. / Supersedes prior import plan; see ADR-003.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — R28 spatial and gameplay audit / Prostorový a herní audit
Exact upstream revision a2cae4d6 inspected: 16×16 terrain tile patches (64×64 world units), 96×96 navcell hierarchical pathfinder chunks, native GameView frustum submission, CameraController constrained zoom and command config. world-ai implements a process-local closer camera and deterministic map generator cache. No dynamic chunk load/unload, no engine patch, no change to simulation distance or resource state. The gameplay source map covers TechnologyManager, Promotion, ResourceGatherer, ResourceSupply, ResourceDropsite, Player, ModifiersManager, Trainer, Researcher, ProductionQueue, Builder and Foundation. See [world-ai audit](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/core-gameplay-audit.md). Native source audit and offline map checks are not runtime profiling; actual FPS and R28 local behavior remain pending.

Ověřen přesný zdroj R28. Prostorové dělení vykreslování a navigace je oddělené od simulace; kamera a cache generování jsou změny modu world-ai. Žádné skutečné streamování ani zásah do binárek. Další kroky a zdroje v docs/spatial-performance.md.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — WORLD atlas / Technický atlas
Start with [docs/atlas/README.md](https://github.com/HrajemeSpolu11-star/world-engine/blob/development/docs/atlas/README.md) for all future cross-system work. Complete pinned R28 tracked-path inventory (29,999 files, 109 groups, 127 TSV shards), modular architecture and lexical scanner. Source-level review is targeted, not exhaustive; local full scan and runtime validation pending. No source or binary import. / Při práci nejprve číst atlas, potom přesné soubory a vazby, po změně doplnit záznamy a testy.

— ChatGPT (OpenAI), 2026-12-31


## 2027-01-01 — Live lighting audit / Audit živého osvětlení
Pinned R28 a2cae4d6: source/ps/World.cpp defines global CLightEnv g_LightEnv; MapReader.cpp loads map environment into it. LightEnv.h exposes sun/ambient/fog colors and elevation/rotation setters; LightEnv.cpp binds uniforms; SceneRenderer.cpp uses sun direction for shadow setup and passes light env to model rendering. TerrainRenderer.cpp binds light env; ModelRenderer.cpp handles renderqueries including time; terrain does not expose equivalent general time query. source/renderer/scripting/JSInterface_Renderer.cpp registers render path/debug/frustum and texture query functions, no live light setter; source/graphics/scripting/JSInterface_GameView.cpp exposes camera and culling controls, no lighting setter. Thus map setters only configure initial environment. world-ai implements a 14-minute simulation-time presentation cycle with a UI tint fallback, not real illumination. Proposed optional bridge Renderer_SetWorldLighting(sunR,sunG,sunB,ambientR,ambientG,ambientB,elevation,rotation) would validate finite bounded parameters and active game, update g_LightEnv and return true; check cached CPU lighting, shadows, fog, backend compatibility, map reset and persistence before acceptance. No native patch or build has been made; engine modification requires explicit approval per ADR-003. 

Česky: živé světlo je v CLightEnv, ale skriptové GUI R28 nemá jeho nastavovací rozhraní. Mod zatím používá vizuální filtr. Skutečné dynamické osvětlení vyžaduje cílený schválený patch a sestavení enginu; nebylo provedeno. Ověřen zdroj, nikoli runtime.

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — Ecology integration and live-lighting patch candidate
WORLD mod commits [2170496](https://github.com/HrajemeSpolu11-star/world-ai/commit/217049650e2e4ee24bf5e0a2ff52f75311e1f056) and [23f89ba](https://github.com/HrajemeSpolu11-star/world-ai/commit/23f89ba69e65b61275b84a4702129affb21eda35) implement deterministic tree/berry spread, native Treasure collection, independent per-player species stock, native builder planting markers, young berry maturation and new-tree ageing/stump decay. Verified relevant pinned R28 Trigger, Treasure, Builder, Foundation, ResourceSupply, RangeManager, Obstruction and GUI interfaces; 53 mock fixture assertions executed in a V8 test harness, no R28 match. New [targeted patch](../../patches/r28/0001-world-live-lighting.patch) adds guarded Renderer_SetWorldLighting in JSInterface_Renderer.cpp against exact pinned source, as a reference patch only. Original source, installed executable, LFS and build untouched. Native compile, local patch application, actual shadow movement, cached CPU colors and FPS remain unverified. No main merge or release. See [patch instructions](../../patches/r28/README.md).

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — Final nature-pass integration / Dokončení implementačního průchodu přírodou
The final WORLD development head [03509a8](https://github.com/HrajemeSpolu11-star/world-ai/commit/03509a811d5c0cfff4b01a87384dd28874b880f6) includes living grass (ten adult models, common young mesh, 40 active cap) and bounded native deer reproduction, after seed collection/planting, berry spread and tree decay. The daylight revision [f8fa9d0](https://github.com/HrajemeSpolu11-star/world-ai/commit/f8fa9d09aa55c998a26b28b864856978fddfe468) adds full azimuth motion and elevation curve. Latest offline verification: 53 ecology fixture checks, 3,383 direct daylight assertions, 38 living-nature fixture checks, 6 mesh/reference/map checks. All 3 patch hunks match the exact pinned R28 source context and line counts in a direct text verification (not a local git apply or native compile). No upstream checkout upload, native executable, local runtime, FPS measurement, release, CI, or main merge. Runtime verification remains required. 

— ChatGPT (OpenAI), 2027-01-01
