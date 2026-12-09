# Project Ascendant VI — Kitsune Foundry 01 · 6.2.0

## Development milestone

Integrate the owner's original zero-cost 3D production package into the established opening game. This is a curated environment-asset integration and reusable loading/material/collision pipeline. It is implemented working art, not final production characters, a completed campaign or an approved full-game visual template.

## Repository state

Private repository: `TheRealTenkoshi2020/Tenk-shiGame`. Baseline branch: `feature/ascendant-vi-opening-atmosphere`, documentation head `051c42cb3186b6c7eb090328fb087bd6708f5bfd`; its deployed runtime is `30f1d2925be4b424e37efa6a4f004443d3f4db4c`. Both the latest branch and its READY deployment were independently checked. All 16 frozen baseline runtime files match their Git blob hashes.

Integration branch: `feature/kitsune-foundry-01`. Runtime source commit: `90535fabf407fd7a2cb29a12f5e79e372042a205`. Exact preview identity and final verification are recorded in [RELEASE_FOUNDRY_01.json](RELEASE_FOUNDRY_01.json). A documentation-only child commit records the verification without changing deployed runtime bytes. Main, earlier branches, canonical artwork and the old releases are preserved. No production deployment or alias promotion is part of this release.

## Completed implementation

The ZIP was safely extracted and its supplied scripts inspected without executing them. All **55 individual GLBs plus 3 assembled GLBs** pass structural checks. The individual models total **11,444 triangles and 337,620 bytes**. The archive is **185,950 bytes**, SHA-256 `af33a4e20e19df9f6d6a0d87fab2db8ce225891eed36db65d569135f560f9a40`, preserved unchanged at `source-assets/kitsune-foundry-01/Kitsune_Foundry_01_Zero_Cost.zip`.

The package contains no authored normals, UVs, textures, collision meshes, skeletal rigs or animations. Source geometry remains unchanged. The new environment loader derives normals with a 40-degree crease, meter-scaled face UVs, reusable original grain/wood/brushed-metal maps and chapter-adjusted PBR materials. It verifies byte size, GLB magic, SHA-256 where browser crypto is available, and parsed triangle count. Character intake remains a separate rigged-asset pipeline.

**26 supplied model types, 39 placements** are integrated. Unique selected model downloads total **173,408 bytes** across all five scenes. Assets load only when their chapter is requested, cache once per session, and merge into material batches per chapter. Old scenes remain playable during loading. Late requests cannot add props/colliders to a chapter already left. Missing individual props leave the rest of the scene working; the original drone and controller remain functional fallbacks until their replacements are prepared.

| Chapter | Actual integration | Placements |
|---|---|---:|
| P01 — Seventeen | Maintenance niche, bench with spare skateboard, two cycle racks, drain and a low playable practice pad | 10 |
| P02 — Caregiver observation | Wheeled medical cart and two cased ceiling lights; the authored patient, bed, monitor and caregiver composition retained | 3 |
| P03 — Rehabilitation | Empty assessment bed, monitor, IV stand, cart, rest bench and wall ventilation; target route and therapy gym retained | 6 |
| P04 — Becoming | Two server racks facing into the room, overhead pipe/cable tray, wall vent and junction box beside the existing workshop | 6 |
| P05 — Neo-Elysium | Lamps/utilities, hydrant/bin, service-deck bollards, apartment window infill, functional terminal and moving drone bound to the original shutdown action | 14 |

## Existing systems preserved

The Golden Hour bowl, curved ramps and grind rail are retained with their analytic collision/ride profiles. Momentum, braking, timed flips, combos, skate/dismount, camera orbit/zoom/obstruction, independent multi-touch input, keyboard controls, audio channels, settings/accessibility, saves/migration/import/export, chapter preview isolation, six-shot C00 and replay, narrative gates and all five Synapse states remain. No dialogue, character identity, plot resolution or chapter was invented by this integration. The continuous story still stops at L01; L04/L05/L14 remain isolated partial previews.

## Visual improvements

Imported props use restrained steel/chrome, warm timber, clinical off-white and muted concrete families rather than the pack's raw material colours. Early equipment LEDs are neutral amber/olive; they do not imply Samira's later integration. The drone's red lens changes to a quiet blue-grey when the actual existing safety action succeeds. Cased ceiling lights add emissive surfaces without additional real-time lights or a higher shadow budget. Existing scene lighting/fog and the first four room compositions are preserved.

The workshop equipment is placed on the side wall, with its controls facing the usable room. The city receives a window infill on its previously blank apartment wall. The new terminal replaces the old marker body only after successful loading; contextual interaction text remains accessible. This is original procedural starter geometry with improved material preparation, not a photorealistic or production-final art claim. Character models/animation are unchanged and remain interim.

## Gameplay improvements and collision

The practice pad has a visual top at **0.3225 m** and a collision top derived from that same bound. A controlled ollie/landing is exercised in the real runtime. It is a landing surface; no new manual-balance or grind-ledge mechanic is claimed. Existing ramp and rail models were deliberately retained because replacing them with static GLBs would break their functional surface/grind alignment.

Solid prop footprints come from their transformed asset bounds, including yaw/scale. These are conservative AABBs, not per-triangle collision meshes; open furniture is intentionally treated as a body-sized obstacle. Suspended lights/services use minimum-height camera-only boxes and never become player floors. Low drain/bench-board details are cosmetic. Existing action/proximity/height gates remain authoritative. The imported moving drone is excluded from static batching; it retains the old motion, stopped position and actual controller outcome.

## Quality assurance

JavaScript syntax/local-import checks and the deterministic static build pass. **31 Node logic/packaging tests, 16 Foundry browser checks, 12 opening-scene regression checks and 22 retained gameplay/browser checks pass** (81 checks across these suites; individual assertions are not counted as additional tests). Happy-path suites report zero console errors. The broken-prop test deliberately aborts one request and verifies recovery; that expected failure is isolated from the clean-load verdict. The READY deployed build also passes 10 scene render/layout checks (P01–P05 on desktop and landscape phone); all 45 runtime responses match their source SHA-256 hashes, and the served release receipt plus Vercel Git metadata identify the runtime commit above. The complete source tree was independently checked against all 45 runtime paths, with the canonical image unchanged. Deployed happy-path console errors: zero. Final deployed screenshots were visually inspected on both layouts.

Executed output files: `tests/results-unit-6.2.txt`, `tests/results-foundry.json`, `tests/results-opening-foundry.json`, `tests/results-foundry-regression.json`, `tests/results-foundry-performance.json`. Screenshots of all five scenes in desktop/landscape-phone viewports and four prop-detail views were inspected. Phone portrait (390×844) and foldable landscape (1768×884) receive layout/recovery checks in the retained suite. Multi-touch uses actual CDP simultaneous touch contacts, not serial button clicks. The normal pipeline also explicitly clears GLTFLoader's inherited flat-shading flag so the prepared curved normals reach the shader. A QA-server startup race was corrected in the test harness; no test failure is left unresolved. The audit checks GLB v2 headers/lengths, aligned binary chunks, accessor/view bounds, finite positions, valid triangle indices, expected triangle/byte counts, world bounds, self-contained buffers, and absent external resources/required extensions. [FOUNDRY_01_ASSET_AUDIT.json](FOUNDRY_01_ASSET_AUDIT.json) contains each model's raw hash, dimensions and findings. A rendered contact sheet of all 55 models was visually inspected separately from structural validation.

New regression coverage includes geometry normal/UV preparation, accurate transformed collision, delayed request cancellation, individual missing assets, actual pad landing, imported drone state binding, cached downloads and stable geometry/texture counters. Retained suites cover real movement/skating/grinding/camera, all opening rooms and puzzle/rehab flow, saves, C00, five interface eras, touch cancellation and simultaneous touch movement/jump/camera.

## Performance

Static imported meshes merge by material; shared templates are prepared once and do not load the full assembled layouts. Dynamic drone parts remain independent. P05's old static environment now also uses the existing PBR/material-batch pass; dynamic actors/indicators are excluded. The budget remains one shadow-casting directional light plus the pre-existing non-shadow task lights.

The final report includes a same-machine baseline comparison at **1100×720 CSS pixels, device scale 1, Balanced preset**, with 32 sampled raw RAF intervals per scene. Chromium/SwiftShader is a software renderer and does not establish physical Android frame rate, battery cost or smoothness. Test JSON records the actual CPU, browser, render sizes, draw calls, triangles and resource counters. Physical Galaxy Z Fold/Android testing is not claimed.



### Measured baseline comparison

INTEL(R) XEON(R) PLATINUM 8573C; linux 6.18.64; Chromium 158.0.8127.0; SwiftShader. 1100×720 CSS pixels / DPR 1 / Balanced, 32 raw RAF intervals per scene after warm-up. Calls are the renderer counter including enabled shadow work.

| Scene | 6.1 calls | 6.2 calls | 6.1 triangles | 6.2 triangles | 6.1 mean/p95 RAF ms | 6.2 mean/p95 RAF ms |
|---|---:|---:|---:|---:|---|---|
| P01 | 87 | 94 | 40172 | 42016 | 198.9 / 700.0 | 199.5 / 699.9 |
| P02 | 63 | 69 | 24414 | 24866 | 183.3 / 566.6 | 194.3 / 483.3 |
| P03 | 65 | 72 | 28054 | 29546 | 195.8 / 500.0 | 198.4 / 366.7 |
| P04 | 68 | 70 | 30782 | 31326 | 241.1 / 499.9 | 191.1 / 416.7 |
| P05 | 54 | 45 | 9460 | 12092 | 118.2 / 300.1 | 169.8 / 350.0 |

The added props cost 2–7 sampled calls in P01–P04. P05 falls from 54 to 45 sampled calls after batching, while its software RAF mean becomes slower (118.2 to 169.8 ms); lower call count is not a claim of faster gameplay. Exact raw values are in the JSON. The comparison does not prove a hardware frame-rate improvement. No physical Android, GPU VRAM, battery or audio-listening measurement was made.

## Known limitations

- All new GLBs are original procedural working props, not final art. Their simple silhouettes, repeated canvas textures and conservative furniture collision remain visible limitations.
- No new character, skeletal/facial animation, recorded dialogue/music, authored high-resolution PBR textures or LOD chain is included. Existing proxies and synthesized audio remain.
- The supplied full layouts are retained as editable source references, not substituted for the current game. New ramps/rails need an explicit mesh/surface/grind binding before gameplay use.
- Device performance, tactile skating/camera quality and owner acceptance of the opening artistic standard remain open. Browser emulation is not physical-device testing.
- Asynchronous props can appear after the existing scene on a slow connection. Failed new scenery is omitted; original required interactions stay available.
- Preview access stays protected. A temporary owner access link is delivered in chat; its capability token is never committed.

## Engineering decisions

1. Continue 6.1 rather than the older Golden Hour branch or the package README's stale repository spelling (`tenkoshi-game`). The verified repository is `Tenk-shiGame`.
2. Keep the stronger authored park, bedside and rehab layouts; integrate useful individual props. Use the simpler supplied clinic bed only as an empty rehab assessment station.
3. Keep moving/stateful assets outside static batches and bind the drone to the actual existing story action. Do not add decorative new buttons that lack functionality.
4. Derive UVs before applying texture maps. Share material families and batch static props rather than add dozens of unoptimized GLTF hierarchies.
5. Use explicit small prop bounds, camera-only suspended geometry, asynchronous fallback and cancellation. Do not change save schemas or gameplay/story architecture for an art package.
6. Spend **$0**. No paid generation calls, trials, subscriptions, purchases or external asset acquisition. The entire **$25 remains available**.

## Playable build and recommended testing

Verified protected preview: [Kitsune Foundry 01 / 6.2.0](https://tenkoshi-ascendant-playtest-ha2rzunj3-vulpes-ignis.vercel.app/). Deployment `dpl_Eh5XrTenKGjuzh4jezubzq6C51Aj` is READY and identifies runtime `90535fabf407fd7a2cb29a12f5e79e372042a205`. Protection remains enabled for all deployments. The temporary access link is delivered in chat only; request a renewed authorized link after it expires. The exact release receipt records these checks. Start with P01: inspect the maintenance/bench corner, ollie onto the low pad at the open right side, then test the original rail/bowl and Rin → departure → C00. Continue through the caregiver scene and all three rehab pads. In P04, inspect the right-wall equipment while completing the existing notebook/calibration/practice/record/message gates. P05's local safety controller should stop the detailed drone and change its lens colour. Independent left movement/right jump and touch camera remain a core phone test.

## Next development priorities

Owner review of these opening environments precedes broad campaign rollout. Refine visible silhouettes/materials and remove any props that weaken composition. The largest remaining fidelity gap is still the canonical character and authored animation. Keep the budget intact while developing reusable UV/material/collision contracts and free source assets. Do not expand chapter count to hide unfinished polish.

## Asset-by-asset integration

The detailed machine-readable catalogue is [catalog.json](../assets/foundry-01/catalog.json); curated instances are [placements.json](../assets/foundry-01/placements.json). Original models are byte-identical to the archive. Dimensions below are width × height × depth before placement scaling.

| Asset | Triangles | Dimensions (m) | Chapter(s) | Placements | Collision |
|---|---:|---|---|---:|---|
| wall_window | 120 | 4.000 × 3.000 × 0.477 | P05 | 1 | solid |
| pipe_small | 256 | 4.000 × 0.300 × 0.300 | P04 | 1 | camera |
| junction_box | 48 | 0.650 × 0.600 × 0.485 | P04 | 1 | camera |
| vent_unit | 120 | 1.450 × 0.900 × 0.985 | P01, P03, P04, P05 | 4 | camera, solid |
| power_cabinet | 60 | 1.100 × 2.000 × 0.790 | P01, P05 | 2 | solid |
| transformer | 852 | 1.300 × 1.555 × 1.000 | P05 | 1 | solid |
| cable_tray | 276 | 4.000 × 0.165 × 0.530 | P04 | 1 | camera |
| bollard | 176 | 0.220 × 0.867 × 0.220 | P05 | 4 | solid |
| streetlight | 120 | 1.200 × 4.848 × 0.250 | P05 | 2 | solid |
| bench | 108 | 2.000 × 1.105 × 0.550 | P01, P03 | 2 | solid |
| trash_bin | 140 | 0.580 × 0.920 × 0.580 | P05 | 1 | solid |
| street_terminal | 60 | 0.700 × 1.875 × 0.568 | P05 | 1 | solid |
| crate | 96 | 1.140 × 0.940 × 0.900 | P01 | 1 | solid |
| pallet | 120 | 1.210 × 0.175 × 0.890 | P01 | 1 | solid |
| drain_grate | 156 | 0.800 × 0.072 × 0.500 | P01 | 1 | none |
| hydrant | 192 | 0.540 × 0.770 × 0.300 | P05 | 1 | solid |
| bike_rack | 288 | 0.890 × 0.795 × 0.790 | P01 | 2 | solid |
| manual_pad | 24 | 3.040 × 0.323 × 2.040 | P01 | 1 | solid |
| skateboard | 596 | 0.820 × 0.172 × 0.248 | P01 | 1 | none |
| clinic_bed | 476 | 0.970 × 0.890 × 2.050 | P03 | 1 | solid |
| medical_monitor | 96 | 0.620 × 1.630 × 0.350 | P03 | 1 | solid |
| iv_stand | 348 | 0.560 × 1.906 × 0.587 | P03 | 1 | solid |
| medical_cart | 404 | 0.630 × 0.960 × 0.565 | P02, P03 | 2 | solid |
| server_rack | 300 | 0.750 × 2.200 × 0.870 | P04 | 2 | solid |
| surveillance_drone | 640 | 1.060 × 0.312 × 0.810 | P05 | 1 | none |
| ceiling_light | 24 | 1.200 × 0.150 × 0.320 | P02 | 2 | camera |

## Assets intentionally deferred

Each remains recoverable from the original ZIP. These are not completed or silently discarded features.

| Asset | Status / reason |
|---|---|
| wall_solid | Deferred: current authored rooms, floors, curved architecture and skyline remain the chosen foundation. |
| wall_ribbed | Deferred: current authored rooms, floors, curved architecture and skyline remain the chosen foundation. |
| wall_service | Deferred: current authored rooms, floors, curved architecture and skyline remain the chosen foundation. |
| wall_vent | Deferred: current authored rooms, floors, curved architecture and skyline remain the chosen foundation. |
| portal_open | Deferred: no new door route; requires functional open/closed state and compound collision. |
| floor_concrete | Deferred: current authored rooms, floors, curved architecture and skyline remain the chosen foundation. |
| floor_metal | Deferred: current authored rooms, floors, curved architecture and skyline remain the chosen foundation. |
| floor_road | Deferred: current authored rooms, floors, curved architecture and skyline remain the chosen foundation. |
| column | Deferred: current authored rooms, floors, curved architecture and skyline remain the chosen foundation. |
| girder | Deferred: current authored rooms, floors, curved architecture and skyline remain the chosen foundation. |
| parapet | Deferred: current authored rooms, floors, curved architecture and skyline remain the chosen foundation. |
| fence | Deferred: current authored rooms, floors, curved architecture and skyline remain the chosen foundation. |
| pipe_large | Deferred: no compositionally useful opening placement; retain for later industrial scenes and visual review. |
| pipe_elbow | Deferred: no compositionally useful opening placement; retain for later industrial scenes and visual review. |
| coolant_pump | Deferred: no compositionally useful opening placement; retain for later industrial scenes and visual review. |
| barrier | Deferred: retain current curbs, living plants and authored planters. |
| planter | Deferred: retain current curbs, living plants and authored planters. |
| traffic_signal | Deferred: no matching intersection; keep existing meaningful readable signs. |
| sign_post | Deferred: no matching intersection; keep existing meaningful readable signs. |
| quarterpipe_small | Deferred: retain current playable surface/grind system; needs dedicated matching collision/interaction binding. |
| quarterpipe_large | Deferred: retain current playable surface/grind system; needs dedicated matching collision/interaction binding. |
| bank_ramp | Deferred: retain current playable surface/grind system; needs dedicated matching collision/interaction binding. |
| grind_rail | Deferred: retain current playable surface/grind system; needs dedicated matching collision/interaction binding. |
| grind_rail_low | Deferred: retain current playable surface/grind system; needs dedicated matching collision/interaction binding. |
| grind_ledge | Deferred: retain current playable surface/grind system; needs dedicated matching collision/interaction binding. |
| park_steps | Deferred: retain current playable surface/grind system; needs dedicated matching collision/interaction binding. |
| neural_chair | Deferred: preserve authored patient/rehab staging; no approved need for an additional neural station. |
| security_camera | Deferred: no new surveillance mechanic or necessary opening placement in this cycle. |
| sliding_door | Deferred: no new door route; requires functional open/closed state and compound collision. |

## Supplied layout disposition

| Source layout | Integration decision |
|---|---|
| p01_skatepark.glb / JSON | Archived reference. Retain Golden Hour flow bowl, ramps, grind line, canopy, NPC/car positions and stronger 6.1 surroundings. Select individual props instead. |
| rehabilitation_room.glb / JSON | Archived reference. Its two-bed/extra neural-equipment layout is less specific to the existing caregiver scene and therapy route. Retain 6.1 rooms and add an empty side assessment station. |
| neo_elysium_service_street.glb / JSON | Archived reference. Preserve P05's apartment/message, height-gated ramp, drone controller and broadcast sequence. Select street props and window infill at existing coordinates. |
