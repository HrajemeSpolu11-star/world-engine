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
