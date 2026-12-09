# Ascendant VI — Visual Rebirth · 6.3.0

**Scope:** the coordinated art/character integration pass for P01–P04. Implemented as a playable review candidate. Owner acceptance of a “breathtaking” campaign template remains open. These remain abbreviated narrative slices, not four finished production chapters.

## Repository and release

- Private repository: `TheRealTenkoshi2020/Tenk-shiGame`.
- Branch: `feature/ascendant-vi-visual-rebirth`.
- Verified parent: `8042014416035206804054b430810cc873094557` / tree `45d0930dadbe1cb5f00f16258f7489ba84d00e7e`, current Kitsune Foundry 01 handoff. Its executable release is `90535fabf407fd7a2cb29a12f5e79e372042a205` (6.2).
- Executable remains `ascendant/index.html`, with local Three.js r128 and static packaging. No engine migration, rebuild of the campaign, purchase or paid generation.
- Final runtime commit, protected preview, deployment identity and verification receipt are recorded in `RELEASE_VISUAL_REBIRTH.json` once verified. Temporary access tokens are delivered separately and never committed.
- Main, production and previous branches are preserved. The complete original Git tree is the base of the new commit; unmaterialized files are retained.

## Integrated visual changes

| Scene | Actually integrated | Retained gameplay |
|---|---|---|
| P01 — Seventeen | Photograph-based concrete/brick/metal/asphalt materials, world-metre UVs and UV2 occlusion, recessed brick windows and deep sills/returns, cornice/roof/awning/pipe detail, grounded neighborhood street/sidewalk continuation, branched leaf trees, calibrated sunset environment/reflections and display sky, lower opening framing, rigged adolescent skater | Original Golden Hour ramps and curved bowl, rail grind, Foundry practice pad and furnishings, Rin/departure gate, acceleration/braking/ollies/flips/combo system, orbit/obstruction camera |
| P02 — ICU caregiver | Clean clinical wall/floor presentation with subtle surface normals, physical buildings beyond the window, architectural returns, draped bed linen and hardware detail, resting rigged patient with closed eyes, working Ayame variation, closer caregiver framing | Stationary caregiver perspective, bedside dialogue, observation/Synapse transition, chapter progression |
| P03 — Rehabilitation | Clean clinical surfaces, cloth/wood/metal material separation, timber protective wainscot, curtain track and assessment staging, physical exterior, rigged clinical protagonist and caregiver | Three dynamic rehab targets, walking/jumping/collision, Ayame completion conversation and transition to P04 |
| P04 — Becoming | Photographed timber floor/work surfaces, room/exterior depth, drawer/hardware/pegboard detail, restrained workshop key/fill lighting and localized lamps, young-adult face/beard variation | Notebook, ordered calibration, movement practice and record, original logs, message gate and P05 transition |

Geometry is authored onto the existing rooms and routes. New solid facade detail sits within the existing building collision volume; distant street geometry is outside the playable park boundary. Existing room camera ceilings, furniture colliders, suspended fixtures, interaction stations and Foundry placement collision remain authoritative. Decorative details do not introduce invisible barriers into training paths.

The style is more materially varied and supports real skinned assets. It still contains visibly procedural architecture/equipment. This report does not claim final character art, photorealism or reference-game production fidelity.

## Character and animation implementation

The normal opening now loads `assets/characters/opening-character.glb` rather than requiring the owner to upload a model. The asset is self-contained and has an 18-bone deforming skeleton, skin weights, original garments/hair/shoes, CC0 anatomical head/hands and eleven in-place clips: `idle`, `walk`, `run`, `skate`, `skate_idle`, `ollie`, `fall`, `land`, `grind`, `kickflip`, `seated`. The controller selects/crossfades clips, scales walk/run playback with speed, keeps physics independent of the mesh, and blends board-facing body orientation/lean. Eye geometry, blink, adult/female face variants and a sleeping state are integrated.

The teenager is constructed with an age blend and adolescent clothing/body silhouette. Adult/female shape targets are aligned to head/wrist anchors, preventing the detached-head defect found during visual review. The eye meshes follow face variants. P03 uses clinical clothing; P04 uses a young-adult face/beard variation. This is a working interpretation requiring likeness approval, not a redesign approved as canon. Working NPCs share the base rig and existing hair/clothing colours; distinct approved NPC bodies/costumes remain missing. The original procedural figure is retained for failed assets and untouched later previews.

C00 keeps its six-shot order, five vehicle occupants, caption/pause/replay/skip structure and vehicle staging. Occupants can use the bundled rig and seated animation. Vehicle/road/aftermath assets and performance remain provisional; no new rendered film, voice acting or facial acting has been produced.

## Asset sources, budget and reproducibility

**Spent: $0. Remaining asset budget: $25.** No paid generation endpoint, paid asset or new service was used.

- Canonical adult reference: unchanged SHA-256 `1c6a5d50a6038a9e1d9d4970bd0091e9da9cdb41800590292453841da936f5da`. The December 9 reference sheet was inspected as a guide; it does not supersede that artwork.
- MakeHuman core head/hand data: CC0, pinned commit `a8bc2d54ff0ac92e78ff71431b1023eda42bf482`; only the relevant partial surfaces are included, not a complete unclothed source body. No application code is incorporated. Source hashes, licence statements and editable Blender source are in `source-assets/visual-rebirth/`.
- Poly Haven CC0 surfaces: `concrete_floor_02`, `red_brick`, `painted_plaster_wall`, `wood_floor`, `denim_fabric`, `metal_plate`, `asphalt_02`, and `industrial_sunset_02_puresky`. Every author, URL, original hash, resizing/edit and distributed hash is listed in `assets/art63/provenance.json`. Inputs were fetched for offline preparation; the game calls no asset/generation API. Clinical walls intentionally use clean albedo with subtle photographed normals. Some prepared maps are bundled but not applied to every room.
- Three.js RGBE loader and skeleton clone utility are pinned r128 MIT source with the existing vendor licence.

Build/preparation instructions: `source-assets/visual-rebirth/README.md`. The existing asset registry now records the candidate, shared actor limitations, environment additions, source licences, budgets and replacement requirements. Original Foundry GLBs and source archive are unchanged.

## Resource and failure handling

Persistent texture/environment caches survive chapter changes. The HDR is converted to one cached reflection target; the visible sky has its own normalized display image. Transient room materials/geometries and actor mixers/skeletons are disposed on exit. Shared template character geometry/textures are protected from clone disposal. Generation tokens discard late world attachments; disposed actor wrappers reject late rig attachment. A missing texture receives a neutral colour/normal/ARM pixel so the material and controls survive; missing character files retain the original proxy. Errors remain visible in read-only diagnostics and model settings.

Static batching preserves UV2 and excludes characters, curtains, rehab target signals and moving drone hosts. Settings/save keys/schema, touch pointer ownership, five Synapse states, download/consent gates and preview-save isolation remain unchanged. Red invasion is presentation only; no input latency was introduced.

## Verification and performance

Actual final test counts, environment and performance samples are appended below and recorded in the release receipt. `npm run typecheck` checks JavaScript syntax/import paths, not TypeScript typing. Code/asset contracts include self-contained GLB structure, normalized weights, finite animation tracks, morph displacement limits, asset hashes and canonical-art immutability.

Browser checks cover built-output startup, all four art scenes at desktop/landscape-phone sizes, controls including independent simultaneous touch input, collision, dialogue, rehab/calibration/message completion, chapter gates, C00, save/settings, consent/Synapse progression, Foundry fallback/dynamic drone behaviour, repeated-resource visits, missing character/map recovery and late-attachment cancellation. Some initial concurrent screenshot captures exceeded the software-renderer timeout; they are not counted as successful runs. Final reports retain actual results.

Performance uses software-rendered Chromium on the recorded Linux CPU, not a physical Android GPU. The same-view comparison uses the frozen 6.2 runtime and packaged 6.3 runtime, sequential contexts, the same orbit, 1100×720 CSS/backing resolution, DPR 1 and Balanced preset. Raw RAF/call/triangle/resource measurements are in `tests/results-visual-performance.json`. These timings include the limitations of software rendering and must not be presented as mobile frame rates.

## Known limitations and next quality gate

- Character is a working skinned asset with an anatomical base, not finished canonical production modeling. Hair clumps, garment construction/folds, skin shading, hand articulation, motion quality and NPC differentiation need refinement. No finger rig, lip sync, directed gaze or full facial performance.
- Analytically authored clips establish an actual animation pipeline; they do not establish natural motion-capture quality. Board contact, foot placement, braking, turning and transitions need owner/device playtesting.
- Many distant buildings, equipment, plants, station panels, car and C00 aftermath remain procedural working art. No baked GI/lightmaps, ray tracing, volumetric lighting or separate LOD meshes. GPU texture compression/character LOD remain open.
- Added materials and skinned characters increase texture/triangle cost; the measured comparison and hardware uncertainty must accompany the visual improvement. Performance preset and lower shadow/resolution settings remain available.
- Audio remains existing procedural ambience/effects/music; no new licensed music, recordings, dialogue or listening test. No physical Android, Safari or controller test is claimed.
- P01–P04 retain their existing short narrative structure. No major lore/ending/character relationship has been invented. The continuous route still ends after L01, and later previews remain partial. This cycle is an art integration milestone, not completion of the game.

Owner review should focus on the P01 skater/park at different camera angles, patient/caregiver readability in P02, target visibility and movement in P03, and floor/bench/character consistency in P04. The next production priority is a hand-refined canonical likeness and natural locomotion/board-contact pass against this playable candidate, followed by authored hero environment assets and device performance work. Do not propagate the candidate across the full campaign before that standard is accepted.


## Continuation verification — December 9, 2026

The recovered runtime was committed as `abb330f58d5d289af23220d5a662b694631be014` on `feature/ascendant-vi-visual-rebirth`. All 62 changed/new source blobs were verified against tree `d37fe62a560dd90031af28e9cdff5a93f71ee0d0`; the complete tree retains 1,891 entries. Fresh syntax/import checks, 36 code/asset tests and 13 packaged visual/resource/failure checks pass. The earlier completed 22 gameplay, 12 opening and 2 Foundry browser checks are retained matching-source evidence, separately labeled in the release receipt.

The frozen 6.2 comparison folder contains 45 files and every Git blob matches the original 6.2 source tree. The following comparison ran sequentially in Chromium 158 with SwiftShader, a 1100×720 viewport/backing resolution, DPR 1 and Balanced graphics. Each row uses 16 measured RAF intervals after settling. Chapter start positions and requested orbit match. P02 uses the revised caregiver framing, so that row is not an identical-camera comparison. An initial overlapping run was discarded.

| Scene | 6.2 calls | 6.3 calls | 6.2 triangles | 6.3 triangles | 6.2 mean RAF ms | 6.3 mean RAF ms |
|---|---:|---:|---:|---:|---:|---:|
| P01 | 94 | 102 | 42,016 | 102,106 | 50.0 | 508.3 |
| P02 | 68 | 65 | 24,854 | 69,024 | 257.3 | 521.9 |
| P03 | 70 | 74 | 29,190 | 76,184 | 289.6 | 628.1 |
| P04 | 69 | 77 | 30,950 | 61,756 | 372.9 | 526.0 |

The new surface maps and skinned characters increase shader, triangle and texture cost. These software measurements do not establish physical Android FPS or a speed improvement. The draw-call reduction in P02 is not a claim of improved frame time. A physical Galaxy Z Fold playtest and subsequent LOD/texture/shader optimization remain required before treating the candidate as a production standard. Raw results and camera states are in `tests/results-visual-performance.json`.

Preview saves remain browser/origin-local. Use the existing Settings save export/import controls when transferring progress between distinct preview URLs. No owner save was used for QA.

## Verified protected preview

- Runtime commit: `abb330f58d5d289af23220d5a662b694631be014`.
- Branch: `feature/ascendant-vi-visual-rebirth`. Documentation-only follow-ups may advance the branch.
- Deployment: `dpl_De9UDY6gtw2Zweg7kaxk9ccr8RDM`, READY, preview target.
- Clean URL: https://tenkoshi-ascendant-playtest-o777andil-vulpes-ignis.vercel.app/
- Deployed Chromium rendered P01–P04 at desktop 1100×720 and landscape-phone 915×412; all eight views passed character/material/loading/layout checks.
- Every one of the 76 served runtime files matches the packaged SHA-256 manifest. Deployed manifest equality, source metadata and clean console were verified.
- All 13 other repository branches, including main and the prior Foundry branch, retain their original heads. Protection remains enabled. No production alias or promotion was applied.
- Temporary owner access links are delivered separately and can expire; regenerate through authorized Vercel access. Never commit them.
- Budget: $0 spent; $25 remains.

Detailed evidence is in RELEASE_VISUAL_REBIRTH.json and its linked reports. The next artistic milestone is canonical likeness and natural character motion, followed by hero environment refinement and physical-device performance work. Owner approval of the campaign visual template remains open.
