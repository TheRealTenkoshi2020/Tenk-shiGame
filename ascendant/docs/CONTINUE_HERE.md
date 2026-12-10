# Continue — Kitsune Foundry: Canonical Motion & Performance 6.4.0

Owner: Myke. Scope: P01–P04 opening template only; preserve gameplay, gates, saves (schema 6), touch controls and canon. $0 spent, $25 reserved. Never force-push, merge or promote without Myke.

Branch `feature/ascendant-vi-visual-rebirth`. 6.4 runtime commit `f256ec9f6e710613fbd6ccc8b5a07602d9a450f4` (on top of `004111d`, a reference-set commit by another agent). Rollbacks: 6.3 `abb330f5…`, 6.2 `90535fab…`. Receipt: `RELEASE_CANONICAL_MOTION_PERFORMANCE.json`. Intake contract: `CHARACTER_ASSET_REQUEST.md` § "Era-specific deliveries and independent equipment (6.4)".

**Status: owner testing pending** for gameplay, visuals and performance. Myke does the game testing himself; agents run only unit/syntax checks (`npm test`, `npm run typecheck`) unless he asks otherwise. Earlier automated browser results (in `tests/results-6.4-*.json`) are not a substitute for his playtest.

What 6.4 added: lossless owner reference originals (`assets/reference/owner-upload-2026-12-09/`, excluded from build); `src/motion-performance.js` (selective IBL probe, PCF/AA policy, caster budget, actor LOD, adaptive resolution); `src/equipment-rig.js` (skateboard/headphones/energyTails with canon gates, era-specific character swaps, procedural hero board); foot–board contact in `src/rebirth-assets.js`; `src/canonical-grade.js` (P01–P04 light/material grade).

Preview: **deployed** as a Vercel *preview* (not production, no promotion, no alias change) to project `tenkoshi-ascendant-playtest`, team `vulpes-ignis`: deployment `dpl_GUUDeXBU55FpwHM9hm3AdZEZU6hL`, state READY, https://tenkoshi-ascendant-playtest-ovf1ylpzg-vulpes-ignis.vercel.app/ . Vercel Authentication (SSO, all deployments) stays on; sign in with the Vulpes Ignis account to open it. Built from `npm run build` at `e7566b1` (runtime `f256ec9`); `build-manifest.json` and a source file were hash-checked against the build. The 6.3 preview `dpl_De9UDY6gtw2Zweg7kaxk9ccr8RDM` is retained.

Next: Myke's playtest and template decision → apply his notes → Samira's era GLBs via registry `runtimeUrl` + `review-candidate` → redeploy a preview to the same project (upload by SHA1 through the Vercel connector; never production without Myke).

## Sandbox preview correction — 2026-12-10
The interactive sandbox was still opening the older 2D Odyssey page. That was the wrong build. The 6.4 static app from this branch (`2bef98d`, runtime `f256ec9`) is now what the sandbox root opens, served from its own `index.html` with relative assets. No gameplay, asset, or release change. Owner testing is still pending. Do not treat the sandbox routing fix as a playtest.

## Opening surfaces — 2026-12-10
Known backlog, not a new campaign template. P03 no longer shows the pale shell vinyl as the floor: a darker linoleum covers it and the walking lane stays on top. P04's bench and message desk are cabinets with one top; the second board that stacked on them is gone. Notebook, lamp and book heights are unchanged. No colliders, gates, saves or later chapters were changed. Checks: `node scripts/check.cjs` and `node --test tests/opening-surfaces.test.mjs`. Not a playtest. No deploy.
