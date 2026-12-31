# Assets / Grafika a obsah

Game template → VisualActor → actor XML → variant groups → meshes, textures, materials, props, animation → renderer. An entity's resource and gameplay state belongs to the template/components, not the mesh.

| Branch | Contains | References |
|---|---|---|
| simulation/templates | Units, buildings, gaia, inheritance/mixins | Actor, component parameters, resource and cost data |
| art/actors | Character, building, plant, fauna, geology, prop definitions | meshes, materials, textures, variants, attachments |
| art/variants | Reusable state and animation definitions | actor props, animation files |
| art/meshes | COLLADA and other geometry | skeletons and material binding |
| art/animation | Animated motion data | actor animation variants |
| art/skeletons | Skeleton configuration | skeletal geometry and animation |
| art/materials | Shader/material setup | shaders, texture slots |
| art/terrains | Terrain type XML | terrain textures and material |
| art/textures/skins | Base, normals, specular, AO, props, structures, units | model UVs and material slots |
| art/textures/terrain | Ground textures, blend maps, related assets | terrain painter/rendering |
| art/textures/ui | UI icons, borders, panels | GUI sprites |
| art/textures/animated, particles, skies, misc, selection, cursors | Special rendering | renderer and GUI |
| art/particles | Effects | actors, materials/textures |
| audio | Sounds and definitions | component and UI event names |
| maps | Random maps, skirmish, scenarios and libraries | terrain, templates, biome data |
| gui | Menu, session HUD, dialogs, interface code | GUI scripts, sprites, simulation bridge |

Verified inventory counts from exact R28: units templates 754, structures 565, gaia 275 (87 tree/bush, 61 fauna, 33 ore, 30 rock, 27 treasure, 23 ruins, 10 fruit, 3 fish, 1 other); technologies 156 root JSON and 21 civ bonuses; 15 civilization JSON, 4 resource JSON. Actor XML in units 935, structures 779, flora 185, fauna 96, geology 138, props 3378. These are tracked definitions, not unique appearance totals or entities in a single map.

Examples: oak has three meshes and two textures combined as six weighted variants; pine has 26 mesh variants; flowering apple has four trunk/canopy compositions and two trunk textures. Visual states (idle, gather, carry, death, destruction) are not necessarily random appearance choices. Nested props and state variants make naive multiplication unreliable.

All individual paths and Git object IDs are indexed in [catalog](catalog/README.md). Local texture header dimensions and lexical references can be collected by [scanner](local-scan.md); visual quality and full image content are not verified here.

— ChatGPT (OpenAI), 2026-12-31
