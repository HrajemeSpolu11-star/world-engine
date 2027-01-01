# WORLD — technický atlas / Technical atlas

This atlas is the permanent navigation layer between WORLD and the pinned Pyrogenesis R28 checkout. It is not a new game engine or an upstream source import.

## Moduly / Modules
- [Complete inventory](catalog/README.md): all 29,999 tracked paths, 127 catalog shards, 109 module groups, exact upstream revision.
- [Engine and rendering](engine.md): native code, lifecycle, spatial processing, render and audio.
- [Simulation and dependencies](simulation.md): entity components, technology, resource and production flows.
- [Assets and variants](assets.md): templates, actors, textures, meshes, materials, animation, maps and UI.
- [Local deep scanner](local-scan.md): lexical dependency graph from the actual local checkout, including PNG/DDS headers and variant definitions.
- [Coverage and maintenance](coverage.md): what is verified, what is not, and update rules.
- [WORLD-specific atlas](https://github.com/HrajemeSpolu11-star/world-ai/tree/development/docs/atlas): custom code, graphics and generated overlays.

Start here for every future task. First find the subsystem in the modular inventory; then inspect exact source paths and referenced templates; record any changed dependency and test result. The atlas lists metadata only; no original assets, LFS data or build artifacts are stored here.

— ChatGPT (OpenAI), 2026-12-31


## 2027-01-01 — Live lighting audit / Audit živého osvětlení
Pinned R28 a2cae4d6: source/ps/World.cpp defines global CLightEnv g_LightEnv; MapReader.cpp loads map environment into it. LightEnv.h exposes sun/ambient/fog colors and elevation/rotation setters; LightEnv.cpp binds uniforms; SceneRenderer.cpp uses sun direction for shadow setup and passes light env to model rendering. TerrainRenderer.cpp binds light env; ModelRenderer.cpp handles renderqueries including time; terrain does not expose equivalent general time query. source/renderer/scripting/JSInterface_Renderer.cpp registers render path/debug/frustum and texture query functions, no live light setter; source/graphics/scripting/JSInterface_GameView.cpp exposes camera and culling controls, no lighting setter. Thus map setters only configure initial environment. world-ai implements a 14-minute simulation-time presentation cycle with a UI tint fallback, not real illumination. Proposed optional bridge Renderer_SetWorldLighting(sunR,sunG,sunB,ambientR,ambientG,ambientB,elevation,rotation) would validate finite bounded parameters and active game, update g_LightEnv and return true; check cached CPU lighting, shadows, fog, backend compatibility, map reset and persistence before acceptance. No native patch or build has been made; engine modification requires explicit approval per ADR-003. 

Česky: živé světlo je v CLightEnv, ale skriptové GUI R28 nemá jeho nastavovací rozhraní. Mod zatím používá vizuální filtr. Skutečné dynamické osvětlení vyžaduje cílený schválený patch a sestavení enginu; nebylo provedeno. Ověřen zdroj, nikoli runtime.

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — Ecology integration and live-lighting patch candidate
WORLD mod commits [2170496](https://github.com/HrajemeSpolu11-star/world-ai/commit/217049650e2e4ee24bf5e0a2ff52f75311e1f056) and [23f89ba](https://github.com/HrajemeSpolu11-star/world-ai/commit/23f89ba69e65b61275b84a4702129affb21eda35) implement deterministic tree/berry spread, native Treasure collection, independent per-player species stock, native builder planting markers, young berry maturation and new-tree ageing/stump decay. Verified relevant pinned R28 Trigger, Treasure, Builder, Foundation, ResourceSupply, RangeManager, Obstruction and GUI interfaces; 53 mock fixture assertions executed in a V8 test harness, no R28 match. New [targeted patch](../../patches/r28/0001-world-live-lighting.patch) adds guarded Renderer_SetWorldLighting in JSInterface_Renderer.cpp against exact pinned source, as a reference patch only. Original source, installed executable, LFS and build untouched. Native compile, local patch application, actual shadow movement, cached CPU colors and FPS remain unverified. No main merge or release. See [patch instructions](../../patches/r28/README.md).

— ChatGPT (OpenAI), 2027-01-01
