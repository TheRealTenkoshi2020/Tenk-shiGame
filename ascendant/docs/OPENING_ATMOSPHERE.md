# Ascendant VI — Opening Atmosphere · 6.1.0

## Development milestone

Continuation of the 6.0.0 visual direction following Myke's positive playtest feedback. This cycle develops **P01, P02, P03 and P04** as a working opening-level style reference. The new scenes are ready for review, not a claim that the whole game's aesthetic or final character assets are approved. Do not apply the template across the remaining campaign before the owner accepts this opening standard.

## Repository state

Repository: `TheRealTenkoshi2020/Tenk-shiGame` (private). Base: `4b757ec4389bc6def9f5de9889995948a860cad6`, the documentation head of the verified 6.0.0 release. The previous playable source remains `46a538183459b7d99778bf9d749c6e1b7a531555`. Work branch: `feature/ascendant-vi-opening-atmosphere`. Runtime commit: `30f1d2925be4b424e37efa6a4f004443d3f4db4c`. The verified release receipt is `RELEASE_6_1.json`. Main, the 6.0.0 branch and production remain separate.

## Completed implementation

| Scene | Integrated visual result | Status |
|---|---|---|
| P01 — Seventeen | Existing park retained; muted light/fog tuning, curbs, fountain, bins, planters and subtle landing wear | Implemented working art |
| P02 — Caregiver observation | Enclosed room, recessed window/view, privacy curtains, wheeled bed and rails, shaped pillow/linen, resting patient with closed eyelids, bedside chair/lamp/book/grip-tape keepsake, IV stand, headwall fixtures and diagnostic screen | Implemented; patient/Ayame still interim meshes |
| P03 — Rehabilitation | Therapy-room shell, timber wall rails, supported parallel bars, rubber walking lane, numbered target rings, seating, storage, rolled mats, therapy balls, plants and restrained clinical colour | Implemented; targets retain live hit feedback |
| P04 — Becoming | Workshop room, timber benches, books and archive shelves, pinned records, lamps, instrument cables, message desk, physical functional consoles and overhead services | Implemented; original puzzle coordinates/gates retained |
| Presentation | Per-room framing, short visual scene reveals, one readable dialogue surface, caregiver mode label, recovery-specific status and muted hostile-interface accents | Implemented; controls/accessibility retained |

## Existing systems preserved

Movement, skate momentum, braking, flips, rail grinding, camera orbit/obstruction, touch pointer ownership, dialogue, C00, saves/import/export, chapter preview isolation, all nine environment builders, the GLB pipeline and consent-gated Synapse progression remain. The story route still runs P01 → P02 → P03 → P04 → P05 → L01 and stops before L02. P05/L01/L04/L05/L14 receive no new environment art in this cycle. There are no new chapters, plot reveals, crash explanations or character identities.

## Visual improvements

The emphasis is composition and human scale: physical room boundaries, framed openings, consistent trim, purposeful furniture, quiet colour and readable empty space around objectives. Material canvases are original deterministic plaster, vinyl, wood grain, linen and rubber, with consistent UV scale. Screens and signs sit on physical objects; the workshop's bright marker pillars are replaced by console housings while preserving their functional references. Hospital equipment uses abstract observation graphics and a restrained unknown-process diagnostic, not invented clinical readings.

The patient remains unconscious and never uses the walking controller. The new resting pose uses the existing interim character construction, not a production skeletal asset. The canonical artwork is untouched. Curtain movement and the monitor wave are subtle and stop under reduced motion. The rehab panel is a stylized mirror-like surface, not a real-time reflection.

## Gameplay improvements

This is primarily an aesthetic cycle. Added room walls, furniture footprints and ceiling-only camera blockers match the new spaces. Ceiling blockers have a minimum height and are excluded from player floor/horizontal collision, so they cannot trap the walking controller. Existing rehab targets stay dynamic, individually visible and able to change colour. Interactable consoles preserve their original IDs, actions, proximity gates and indicator objects. Visual scene reveals have no pointer hit area and do not delay input. Dialogue no longer duplicates the same text in a second subtitle box.

## Quality assurance

Confirmed before release assembly:

- JavaScript syntax/local import checks pass.
- 25 Node logic/packaging tests pass, including a new ceiling-ray regression.
- 12 opening-scene browser checks pass on the packaged build: all four scenes at desktop/phone sizes; actual rehab movement and all targets; calibration, physical practice, ordered logs and message progression; stable geometry/texture counters after repeated room visits; no uncaught errors or failed assets.
- Screenshots inspected for all four scenes at desktop and landscape-phone dimensions. Baseline captures were kept during development for comparison.

The full inherited packaged regression also passed **22/22**, with zero console errors. It covers the retained skating/rail/camera, real skinned GLB intake, saves/import/export, C00, chapter preview isolation, five interface states/consent and multi-touch. Final deployment verification is recorded in the release receipt. Do not infer physical-device validation from emulation. Exact test outputs are `tests/results-unit-6.1.txt`, `tests/results-opening-aesthetic.json` and `tests/results-opening-regression.json`.

## Performance

The opening-specific pass sampled **63–93 render calls** and approximately **24k–41k triangles** across the four scenes and two viewports (1100×720 desktop, 915×412 phone). Static meshes are combined by material; characters, curtains, screen waves, interaction indicators and hit targets are excluded from static merging. Original canvases are at most 512 px, with one global shadow-casting directional light; task lights cast no shadows. Chapter swaps dispose room geometry, materials and textures. Resource counters stabilize in repeated-visit checks.

These are software-rendered Chromium/SwiftShader measurements on the execution host. They do not establish 30/60 fps on a physical Fold or an improvement in hardware framerate. Full regression measurements remain in the JSON report, with actual raw RAF intervals rather than clamped simulation time.

## Known limitations

- Final rigged teen/adult/Ayame models, authored facial/locomotion clips and production character fidelity remain absent.
- Geometry, material canvases, window views and props are original procedural working art; they are not imported production assets or photorealistic environments.
- The patient/linen, foliage and small prop silhouettes remain simplified. Window views and mirror-like panels are staged surfaces rather than full exterior districts or live reflections.
- Recorded dialogue, final music/ambient recordings, physical Android testing and tactile camera/skate approval remain open.
- No engine change, combat expansion, new narrative chapter or complete-game visual approval is claimed.

## Engineering decisions

The owner asked to continue the improved aesthetic of the first few levels. The 6.0.0 character style and gameplay foundation were therefore retained; this cycle concentrates on the largest remaining spatial gaps. New art is modular (`opening-style.js`, `opening-atmosphere.js`) and joins the recovered runtime without replacing the story. Small environmental props use original geometry/material code, with no external asset service or new spending. All five Synapse states remain; the clinical and red phases retain immediate controls. A stale 110 ms delay caption was corrected to match the already responsive implementation.

## Playable build

Protected preview: https://tenkoshi-ascendant-playtest-1n7t9tch8-vulpes-ignis.vercel.app/

Deployment `dpl_3i8UUMo3jGAQ2CzjWesQNcNcMjtr` is READY and identifies runtime commit `30f1d2925be4b424e37efa6a4f004443d3f4db4c`. A remote Chromium browser loaded all four scenes with zero console errors, and all 16 runtime responses matched source SHA-256 hashes. The exact receipt is `RELEASE_6_1.json`. Temporary share-link tokens are delivered to the owner in chat and are never committed.

## Next development priorities

Owner review of these four opening spaces comes before broad visual rollout. Tune composition, colour, density and readability here. Continue production character/animation intake in parallel with future development work where available, then apply the approved room/material/light conventions progressively to the city and later chapters. The working art template is documented below.

## Working visual template

| Element | Reusable convention |
|---|---|
| Identity | Retain recognizable characters, original chronology and each room's narrative purpose |
| Colour | Warm slate/oak/linen in human spaces; soft sage/clinical blue in care; hostile red stays controlled and readable |
| Light | One dominant directional key, soft hemisphere fill and a few local task lights; clear contact shadows, no blanket bloom |
| Geometry | Framed apertures, rounded functional edges, physical supports, proportionate furniture; preserve clear routes |
| Materials | Reuse the kit's matte material families and world-scaled grain; authored replacements can join the same slots |
| Storytelling | Select a few objects with existing narrative meaning, such as grip tape, original records and the open message window |
| Interaction | Keep IDs/conditions and meaningful proximity; place readable screens on actual equipment |
| Motion | Small environmental movement with a reduced-motion alternative; reliable input in every interface era |
| Performance | Batch static surfaces; explicitly mark anything animated or stateful dynamic; inspect disposal and frame timing |
| Approval | Working opening reference only; final acceptance and campaign-wide use depend on Myke's review |

## Measured regression views

| CSS viewport | Preset | Calls | Mean RAF ms | p95 RAF ms |
|---|---|---:|---:|---:|
| 1280×800 | performance | 89 | 221.88 | 866.7 |
| phone-landscape 915×412 | balanced | 85 | 132.03 | 266.7 |
| phone-portrait 390×844 | balanced | 83 | 114.75 | 250 |
| foldable-landscape 1768×884 | balanced | 91 | 341.73 | 1349.9 |

These raw timings are slow software-renderer measurements, not a claim of smooth physical-device performance. The asset registry received provenance-only entries after the gameplay suite; final startup/hash verification covers the packaged registry too.

A documentation-only follow-up records this release. The deployed game remains the runtime commit above. Temporary access links are private capabilities and are not included in source.
