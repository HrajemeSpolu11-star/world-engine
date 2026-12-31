# R28 spatial performance / Prostorový výkon WORLD

Baseline [a2cae4d6](https://github.com/0ad/0ad/tree/a2cae4d6). Verified source locations:
- [Patch.h](https://github.com/0ad/0ad/blob/a2cae4d6/source/graphics/Patch.h): 16 tiles per side.
- [Terrain.h](https://github.com/0ad/0ad/blob/a2cae4d6/source/graphics/Terrain.h): tile size 4 world units, hence patch size 64 world units.
- [HierarchicalPathfinder.h](https://github.com/0ad/0ad/blob/a2cae4d6/source/simulation2/helpers/HierarchicalPathfinder.h): 96 navcells per chunk; this is a navigation structure, not a render chunk.
- [GameView.cpp](https://github.com/0ad/0ad/blob/a2cae4d6/source/graphics/GameView.cpp): frustum bounds test for terrain submission and simulation RenderSubmit with culling flag.
- [CameraController.cpp](https://github.com/0ad/0ad/blob/a2cae4d6/source/graphics/CameraController.cpp): reads view.zoom settings and clamps smooth zoom while camera constrained.
- [Config.cpp](https://github.com/0ad/0ad/blob/a2cae4d6/source/ps/GameSetup/Config.cpp): -conf=key:value in CFG_COMMAND.
- [default.cfg](https://github.com/0ad/0ad/blob/a2cae4d6/binaries/data/config/default.cfg): stock zoom min 50, default 120, max 200, wheel 32.

## Implemented in world-ai / Implementováno v modu
Launcher max zoom 145, default 100, wheel 24; command-only configuration, -OriginalCamera opt-out. No stock files changed. Map sampler caches interpolation weights and small noise lattices, preserving tile classification and RNG sequence. 2,523,136 reference classifications and 3,798,400 adjacent edges checked; all six grass shades present in the adjacency cases. No FPS benchmark yet.

## Next steps / Další kroky
1. Measure identical seed, resolution, settings and camera position; compare frame time near settlement, forest and lake, with and without new camera cap. Use CPU/GPU timings if available, record entity count and visible geometry separately. A cap cannot accelerate views already below the cap.
2. Profile forest attachments and alpha-tested vegetation; consider native quality variants or carefully validated render-only LOD. Verify visual seams, bounds, shadows, fog, resource availability and original actor selections. Keep harvestable trees and their resource supply active.
3. Only if profiling shows a bottleneck and engine changes are explicitly approved: design render-only spatial grouping/LOD with hysteresis and bounded transition work, independent of navigation chunks. Evaluate memory, invalidation on construction/destruction, replay/save and visibility.
4. True streaming would require terrain, entity persistence, pathfinding across boundaries, fog, serialization and determinism redesign. Camera-dependent suspension of simulation is not safe for an RTS: workers, combat, research and queues must progress offscreen. Do not equate render culling with unloading.

No engine imports, builds, LFS, source patches, or releases.

— ChatGPT (OpenAI), 2026-12-31
