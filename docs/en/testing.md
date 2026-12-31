# Engine testing

[Česky](../cs/testing.md) · [Index](README.md)

So far: clean local upstream checkout; LFS fsck OK; runtime/mod/launcher user validated. Not a compilation or engine audit. After import: verify source hash, path and LFS OID inventory; fresh clone per chosen strategy; toolchain check; upstream unit tests; menu/map smoke; rendering, input, pathfinding, determinism, save/load; FPS/RAM and large-map stress; missing-data negative tests. Record commit, environment, command, expectation, result and logs. Block releases on regression. No full build for docs.

— ChatGPT (OpenAI), 2026-12-31
