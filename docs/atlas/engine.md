# Engine / Jádro Pyrogenesis

Pinned revision: [a2cae4d6](https://github.com/0ad/0ad/tree/a2cae4d6).

| Source subtree | Responsibility / odpovědnost | Main dependencies |
|---|---|---|
| source/ps, main.cpp | Process lifecycle, configuration, virtual filesystem, games and mods | lib, scriptinterface, graphics, network |
| source/lib | Low-level portability, file I/O, utilities | OS, libraries |
| source/maths | Vectors, matrices, geometry | graphics, renderer, simulation2 |
| source/graphics | Terrain, camera, actors, models, scene submission | renderer, simulation2, asset XML |
| source/renderer | Scene drawing, shaders, shadows and water | graphics, shaders, GPU backend |
| source/collada | Model conversion | art/meshes, animation, skeletons |
| source/simulation2 | Entity-component simulation, native pathfinding, position, serialization | JS components, templates, scriptinterface |
| source/scriptinterface | Native/JavaScript bindings | SpiderMonkey, simulation2, gui |
| source/gui | GUI objects and event handling | GUI XML, JS scripts, textures |
| source/network, lobby | Multiplayer state and service communication | simulation, network protocol |
| source/soundmanager | Sound loading and playback | audio assets, simulation/GUI events |
| source/i18n | Localization | l10n, UI, text |
| source/tools | Development tools and editor code | native engine, assets |
| source/dapinterface, rlinterface | Specialized interfaces | engine integration; inspect before modifying |
| source/third_party, libraries | External dependencies | licenses and build configuration |
| build, docs, binaries/data/tests | Build, reference documentation and tests | all modules |

These are subsystem responsibilities, not an exhaustively resolved call graph. Individual tracked files are listed in [catalog](catalog/README.md).

## Spatial and render flow
Map generator → terrain and entities → simulation position and visibility → GameView frustum submission → renderer → screen. Terrain patches are 16×16 tiles, each tile 4 world units, hence patch 64×64. Hierarchical pathfinding uses 96×96 navcell chunks, independent of render patches. Camera clamps zoom in native controller; disabling offscreen simulation would break RTS gameplay. See [spatial-performance](../spatial-performance.md).

## Entry points for investigation
- source/graphics/GameView.cpp, CameraController.cpp, Patch.h, Terrain.h.
- source/simulation2/helpers/HierarchicalPathfinder.h.
- source/ps/GameSetup/Config.cpp and binaries/data/config/default.cfg.
- binaries/data/mods/public/simulation, gui, maps, art and shaders.

Do not modify upstream binaries or compile engine without separate approval.

— ChatGPT (OpenAI), 2026-12-31
