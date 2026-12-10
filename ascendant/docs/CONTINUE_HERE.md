# Continue — Kitsune Foundry: Canonical Motion & Performance 6.4.0

Owner: Myke. Scope: P01–P04 opening template only; preserve gameplay, gates, saves (schema 6), touch controls and canon. $0 spent, $25 reserved. Never force-push, merge or promote without Myke.

Branch `feature/ascendant-vi-visual-rebirth`. 6.4 runtime commit `f256ec9f6e710613fbd6ccc8b5a07602d9a450f4` (on top of `004111d`, a reference-set commit by another agent). Rollbacks: 6.3 `abb330f5…`, 6.2 `90535fab…`. Receipt: `RELEASE_CANONICAL_MOTION_PERFORMANCE.json`. Intake contract: `CHARACTER_ASSET_REQUEST.md` § "Era-specific deliveries and independent equipment (6.4)".

**Status: owner testing pending** for gameplay, visuals and performance. Myke does the game testing himself; agents run only unit/syntax checks (`npm test`, `npm run typecheck`) unless he asks otherwise. Earlier automated browser results (in `tests/results-6.4-*.json`) are not a substitute for his playtest.

What 6.4 added: lossless owner reference originals (`assets/reference/owner-upload-2026-12-09/`, excluded from build); `src/motion-performance.js` (selective IBL probe, PCF/AA policy, caster budget, actor LOD, adaptive resolution); `src/equipment-rig.js` (skateboard/headphones/energyTails with canon gates, era-specific character swaps, procedural hero board); foot–board contact in `src/rebirth-assets.js`; `src/canonical-grade.js` (P01–P04 light/material grade).

Preview: no Vercel CLI/auth on the build machine, so nothing was deployed. Build with `npm run build`; it was left served from the build machine on port 8090. The 6.3 protected preview remains the last deployed build.

Next: Myke's playtest and template decision → apply his notes → Samira's era GLBs via registry `runtimeUrl` + `review-candidate` → deploy a protected preview from an authenticated Vercel session.
