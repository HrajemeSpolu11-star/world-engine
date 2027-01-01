# Live lighting / Živé osvětlení


## 2027-01-01 — Live lighting audit / Audit živého osvětlení
Pinned R28 a2cae4d6: source/ps/World.cpp defines global CLightEnv g_LightEnv; MapReader.cpp loads map environment into it. LightEnv.h exposes sun/ambient/fog colors and elevation/rotation setters; LightEnv.cpp binds uniforms; SceneRenderer.cpp uses sun direction for shadow setup and passes light env to model rendering. TerrainRenderer.cpp binds light env; ModelRenderer.cpp handles renderqueries including time; terrain does not expose equivalent general time query. source/renderer/scripting/JSInterface_Renderer.cpp registers render path/debug/frustum and texture query functions, no live light setter; source/graphics/scripting/JSInterface_GameView.cpp exposes camera and culling controls, no lighting setter. Thus map setters only configure initial environment. world-ai implements a 14-minute simulation-time presentation cycle with a UI tint fallback, not real illumination. Proposed optional bridge Renderer_SetWorldLighting(sunR,sunG,sunB,ambientR,ambientG,ambientB,elevation,rotation) would validate finite bounded parameters and active game, update g_LightEnv and return true; check cached CPU lighting, shadows, fog, backend compatibility, map reset and persistence before acceptance. No native patch or build has been made; engine modification requires explicit approval per ADR-003. 

Česky: živé světlo je v CLightEnv, ale skriptové GUI R28 nemá jeho nastavovací rozhraní. Mod zatím používá vizuální filtr. Skutečné dynamické osvětlení vyžaduje cílený schválený patch a sestavení enginu; nebylo provedeno. Ověřen zdroj, nikoli runtime.

— ChatGPT (OpenAI), 2027-01-01
