# Development and import

[Česky](../cs/development.md) · [Index](README.md)

Local copy at USERPROFILE/world-engine. Read-only checks: git log -1 --oneline, git status --short, git remote -v, git lfs fsck. Import blocked by budget review. Main has an independent initial commit; no force overwrite. Proposed import: separate branch with documented upstream, verify history relationship and shallow push support, per-file limits, licenses, LFS integrity, and transfer only after approval. Direct detached HEAD push to main not approved. Merge documentation without colliding with upstream files; move custom docs to world-docs/ if required and record migration. English commit messages, one task per commit, no broad refactors.

— ChatGPT (OpenAI), 2026-12-31
