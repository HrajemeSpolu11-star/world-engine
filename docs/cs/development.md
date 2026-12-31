# Vývoj a import

[English](../en/development.md) · [Rozcestník](README.md)

Lokální kopie v USERPROFILE/world-engine. Příkazy pouze pro kontrolu: git log -1 --oneline, git status --short, git remote -v, git lfs fsck. Import je blokován kontrolou rozpočtu. Main již obsahuje nezávislý počáteční commit; nepřepisovat force pushem. Navržený import: samostatná větev se zdokumentovaným upstreamem, ověření vztahu historie a podpory shallow push, kontrola per-file limitů, kontrola licencí, ověření LFS objektů a až po schválení přenos. Přímý push detached HEAD na main není schválený. Dokumentaci přenést do vybrané větve bez kolize s upstream soubory. Vlastní dokumentaci držet ve world-docs/ po importu, pokud by docs/ kolidovalo; migraci zaznamenat. Anglické commit zprávy, jeden úkol jeden commit, žádné hromadné refaktory.

— ChatGPT (OpenAI), 2026-12-31
