# Tenkōshi Ascendant — continuation (portable)

- Repo/branch: TheRealTenkoshi2020/Tenk-shiGame · `feature/ascendant-vi-visual-rebirth`
- Version 6.4.0 "Kitsune Foundry: Canonical Motion & Performance". Runtime commit `f256ec9f6e710613fbd6ccc8b5a07602d9a450f4`; the docs commits after it are documentation only. Rollback 6.3 `abb330f5`, 6.2 `90535fab`.
- Status: **owner testing pending** (gameplay, visuals, performance). Myke tests the game himself; agents run only `npm test` and `npm run typecheck` unless asked.
- Preview: READY, protected — `dpl_GUUDeXBU55FpwHM9hm3AdZEZU6hL`, https://tenkoshi-ascendant-playtest-ovf1ylpzg-vulpes-ignis.vercel.app/ (Vercel connector; SSO on). Local build: `cd ascendant && npm ci && npm run build`, serve `dist/`.
- Budget: $0 spent, $25 reserved. No merge/production without Myke.
- Read first: `ascendant/docs/CONTINUE_HERE.md`, `RELEASE_CANONICAL_MOTION_PERFORMANCE.json`, `CHARACTER_ASSET_REQUEST.md` (6.4 section), `assets/registry.json`.

**Exact next task:** wait for Myke's P01–P04 playtest notes and his decision on the art template. Apply the notes on this branch. When Samira delivers era GLBs, commit each one, set its `character-<era>` registry row to `runtimeUrl` + `status: review-candidate`, run the unit tests and hand it to Myke for review. Redeploy previews only through the Vercel connector to the same project; never production.
