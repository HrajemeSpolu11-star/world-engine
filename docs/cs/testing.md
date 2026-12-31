# Testování enginu

[English](../en/testing.md) · [Rozcestník](README.md)

Dosud: lokální upstream checkout čistý; LFS fsck OK; runtime/mod/launcher uživatel ověřil. Nejde o kompilaci ani audit enginu. Po importu: porovnat hash zdroje, manifest cest a LFS OID; fresh clone dle zvolené strategie; kontrola build toolchain; upstream unit testy; smoke menu a mapa; render, vstup, pathfinding, determinismus, save/load; měření FPS/RAM a stres test větší mapy; záporné testy chybějících dat. Každý výsledek má commit, prostředí, příkaz, očekávání, výsledek a log. Při regresi zastavit release. Nespouštět plný build kvůli dokumentaci.

— ChatGPT (OpenAI), 2026-12-31
