# Coverage / Pokrytí a pravidla údržby

| Level | Current status |
|---|---|
| Exact upstream tracked path inventory | Complete: 29,999 unique files, 1,149 directories, Git response not truncated |
| Per-module navigation | 109 groups and 127 catalog shards |
| Source content review | Targeted R28 camera, terrain, pathfinding, gameplay and selected actor/technology definitions; not line-by-line full upstream review |
| WORLD own code | All tracked scripts and map/UI JS inspected by retrieval and symbol extraction; runtime and exhaustive semantic audit still pending |
| Local file and lexical relationship extraction | Tool provided, fixture helpers tested; full local scan not executed |
| All texture contents, animation geometry, variant combinations | Not verified; LFS binaries not available in this environment |
| Runtime tests and FPS | Not performed in this atlas task |

Before changing a subsystem, read exact relevant files, inspect incoming and outgoing dependencies, preserve current contracts and update atlas docs and both CZ/EN development notes. Do not equate complete path listing with complete code audit. Preserve history and source revision; no automatic build, release, main merge or upstream import. Mark new verified facts, test method and open items.

— ChatGPT (OpenAI), 2026-12-31
