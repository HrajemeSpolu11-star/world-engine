# Local deep scan / Lokální hloubkový index

Node.js (18+ recommended), Git, no npm packages, no network and no game execution. Source: [tools/atlas/scan-local.cjs](../../tools/atlas/scan-local.cjs).

PowerShell example (adjust WORLD checkout path if different; output parent must exist and output directory must be new):

```powershell
node .\tools\atlas\scan-local.cjs --self-test
node .\tools\atlas\scan-local.cjs "$env:USERPROFILE\world-engine" "$env:USERPROFILE\Documents\My Games\0ad\mods\world-ai" "$env:USERPROFILE\world-atlas-local"
```

The first parameter must be the **actual upstream checkout** at a2cae4d6, not the small world-engine reference repository. Run the command from the reference repository containing tools/atlas. It writes no files into either checkout. Output is partitioned JSONL for file metadata and lexical identifiers, an edges JSONL with reference candidates, errors JSONL and an index JSON with coverage counters. It scans tracked working-tree files; missing, LFS pointer, binary, special and oversized cases are explicit. PNG and DDS dimensions use headers only. XML parsing is lexical, not a fully validating parser; dynamic paths, XML inheritance, runtime actor variants and all indirect C++/JS calls require deeper analysis. Candidate matches are not proof of runtime usage. Ignored local HUD overlays are not indexed. Review generated metadata before deciding whether to commit selected reports; do not upload source or LFS contents.

Fixture checks for pure parser helpers were executed during development. Full local scanner execution against installed checkout remains pending.

— ChatGPT (OpenAI), 2026-12-31
