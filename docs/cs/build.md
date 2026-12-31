# Sestavování a závislosti

[English](../en/build.md) · [Rozcestník](README.md)

Windows runtime z oficiální instalace R28 funguje. Vlastní build zatím nevytvořen. Před prvním buildem přečíst upstream instrukce přesného tagu, ověřit toolchain, SDK, architekturu, knihovny, hashe a licence. Nemíchat soubory z různých release. CI teprve navrhnout: ruční spouštění, omezení oprávnění, pin Actions, cache dle lock hash, měření času/spotřeby; žádné publikování ani LFS stahování automaticky. Výstupy oddělit od zdrojů. Debug a release kvalifikovat zvlášť. Nevyžadovat kompilaci na notebooku pro běžné hraní. Samostatný instalátor podmíněn reprodukovatelným buildem a distribucí odpovídajících zdrojů.

— ChatGPT (OpenAI), 2026-12-31
