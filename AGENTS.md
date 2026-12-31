# Pravidla / Rules
Čti docs/memory/STATUS.md a relevantní dokument. Main, import LFS, rozpočet, release a CI jen na výslovný pokyn. Žádné force push, mazání historie, přepis licencí či osobní údaje. Vlastní docs CZ/EN synchronně, datované záznamy, skutečné testy, ADR. Upstream není náš původní kód; zachovat atribuci a licence. Nezavádět AI. 
Read STATUS and relevant docs. Main, LFS import, spending, release and CI require explicit approval. No force pushes, history deletion, license replacement or personal data. Maintain bilingual custom docs, signed history, actual tests and ADRs. Preserve upstream attribution; no AI.

— ChatGPT (OpenAI), 2026-12-31


## Aktuální rozhodnutí / Current decision — 2026-12-31

Rozhodnutí vlastníka 2026-12-31: úplný import Pyrogenesis se ruší. Tento repozitář zůstává dokumentační a referenční; případné cílené patche enginu pouze po novém schválení. Původní kód a LFS zůstávají lokální/upstream; runtime je existující instalace 0 A.D. 0.28.0. Vývoj hry, map a vlastních změn probíhá ve world-ai. Žádné nahrávání upstream dat, žádný LFS upload a žádný build enginu. Dřívější importní plány jsou historické a neblokují vývoj modu.

Owner decision 2026-12-31: full Pyrogenesis import cancelled. This repository remains a documentation/reference repository; targeted engine patches require new approval. Base source and LFS remain local/upstream, runtime is the existing 0 A.D. 0.28.0 installation. Game changes and maps belong in world-ai. No upstream data upload, LFS upload or engine builds. Prior import plans are historical and do not block mod development.

Nahrazuje dřívější importní plán; viz ADR-003. / Supersedes prior import plan; see ADR-003.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — WORLD atlas / Technický atlas
Start with [docs/atlas/README.md](https://github.com/HrajemeSpolu11-star/world-engine/blob/development/docs/atlas/README.md) for all future cross-system work. Complete pinned R28 tracked-path inventory (29,999 files, 109 groups, 127 TSV shards), modular architecture and lexical scanner. Source-level review is targeted, not exhaustive; local full scan and runtime validation pending. No source or binary import. / Při práci nejprve číst atlas, potom přesné soubory a vazby, po změně doplnit záznamy a testy.

— ChatGPT (OpenAI), 2026-12-31
