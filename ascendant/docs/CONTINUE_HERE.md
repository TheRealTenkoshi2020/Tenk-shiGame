# Continue Visual Rebirth 6.3

Owner: Myke. Active project: Tenkōshi and Samira / Project Ascendant.

Current scope is the opening P01–P04 visual candidate, preserving all existing gameplay, controls, saves and canon. Do not restart the project or expand chapter count. No purchases or paid generation; $0 spent, $25 remaining.

Repository: TheRealTenkoshi2020/Tenk-shiGame. Active branch: feature/ascendant-vi-visual-rebirth. The branch was created from 8042014416035206804054b430810cc873094557, the 6.2 handoff. The 6.2 executable rollback is 90535fabf407fd7a2cb29a12f5e79e372042a205. Preserve main, production and older branches. A protected preview is authorized; production promotion and merging require owner approval.

Read VISUAL_REBIRTH.md for the implemented scope and limitations, RELEASE_VISUAL_REBIRTH.json for the verified source/deployment identity when present, and ../../docs/AGENT_HANDOFF.md for historical constraints. Runtime is index.html plus src/, assets/ and vendor/ in this ascendant directory. The opening rig and eleven animation clips are a working likeness candidate, with shared NPC anatomy. They are not owner-approved production characters. Four environments retain procedural elements; do not call the game or the production art finished.

Build: npm ci; npm run typecheck; npm test; npm run build. Typecheck means JavaScript syntax/import checks. Static packaged output is dist/. Runtime dependencies are local. Browser regression harnesses: tests/browser.cjs, tests/visual-rebirth.cjs, tests/opening-aesthetic.cjs, tests/foundry-browser.cjs. Use TEST_ROOT=dist and distinct TEST_OUTPUT files. Run browser suites sequentially because this workspace uses software rendering. Test scripts reserve ports 8081/8082 and close them on completion.

Recovery checkpoint, December 9, 2026: all 36 source/asset tests and static packaging pass in the continuation workspace. Earlier matching-source browser records cover 22 retained gameplay checks and 13 visual/resource/fallback checks. A fresh built-output visual review is in progress. The remaining completion work is a sequential same-view 6.2/6.3 performance comparison, remote preview creation and actual deployed-browser/hash verification, then the final release receipt. Do not treat pending checks as passed.

Persistent source textures, anatomical source subsets, licenses, hashes, Blender project and generation scripts are included. Do not rewrite original Foundry GLBs or canonical adult reference. Never commit temporary preview access URLs or tokens.

Physical Android performance, audio listening, refined canonical likeness/animation and owner acceptance of the artistic template remain open. The playable route ends after L01; later isolated previews are partial.
