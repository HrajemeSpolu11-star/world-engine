# ADR-003 — Pouze vlastní změny / Mod-only

Stav: přijato vlastníkem 2026-12-31. Nahrazuje importní část ADR-001/002 a všechny starší importní návrhy v architektuře, roadmapě, storage, build a auditech. Import je zrušen, nikoli dokončen. Neprovedený import již neblokuje vývoj modu.

Rozhodnutí vlastníka 2026-12-31: úplný import Pyrogenesis se ruší. Tento repozitář zůstává dokumentační a referenční; případné cílené patche enginu pouze po novém schválení. Původní kód a LFS zůstávají lokální/upstream; runtime je existující instalace 0 A.D. 0.28.0. Vývoj hry, map a vlastních změn probíhá ve world-ai. Žádné nahrávání upstream dat, žádný LFS upload a žádný build enginu. Dřívější importní plány jsou historické a neblokují vývoj modu.

Owner decision 2026-12-31: full Pyrogenesis import cancelled. This repository remains a documentation/reference repository; targeted engine patches require new approval. Base source and LFS remain local/upstream, runtime is the existing 0 A.D. 0.28.0 installation. Game changes and maps belong in world-ai. No upstream data upload, LFS upload or engine builds. Prior import plans are historical and do not block mod development.

Neupravovat instalační adresář. Samostatnou lokální kopii upstreamu neodstraňovat automaticky. Zachovat licence a atribuci. Test vlastní mapy zatím neproveden.

— ChatGPT (OpenAI), 2026-12-31
