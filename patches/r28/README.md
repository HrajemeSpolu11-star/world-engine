# WORLD — cílený patch živého osvětlení / Live lighting candidate

Pinned upstream: `a2cae4d69f816e9e9d7eecb6bf88f762afc0c90d` (0 A.D. R28). Patch adds one GUI-facing presentation API to the native renderer; no original engine checkout, binaries or LFS objects are imported. It validates all eight numeric arguments before mutation; rejects no active started game, non-shader render path, nonfinite/out-of-range colors/angles and zenith singularity. It changes shared sun and ambient colors, elevation and rotation; the native shader and shadow renderer consume the current light environment. Fixed renderer retains the mod's tint fallback. No actual local lights are created by this patch. Runtime behavior, native build, CPU-cached color path, graphics backend and render-path changes are not validated.

## Local verification (not executed here)
Run in a clean, separate local R28 source checkout, never in the installed game directory. Check `git rev-parse HEAD` against the pinned revision. Then:

```powershell
git apply --check "<path-to-world-engine>/patches/r28/0001-world-live-lighting.patch"
git apply "<path-to-world-engine>/patches/r28/0001-world-live-lighting.patch"
```

Build using the pinned upstream's Windows build instructions and test with an isolated executable. Test rejected NaN/Infinity and out-of-range values, no-game calls, GL/Vulkan where available, fixed path fallback, moving shadows, pause/save/load, new match map lighting reset, render-path switching and FPS on target laptop. Do not replace working installation before passing acceptance. Rollback in clean patched checkout: `git apply -R <patch-path>`.

Upstream context is GPL-2.0-or-later, copyright Wildfire Games; see upstream `LICENSE.txt` and source header. Patch only, no source import. 

— ChatGPT (OpenAI), 2027-01-01
