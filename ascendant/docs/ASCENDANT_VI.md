# Ascendant VI — World Rebirth · 6.0.0

Status: **implemented engineering milestone; artistic production incomplete**. This is the first World Rebirth cycle, not completion of the full phase or campaign. The opening is more mechanically developed and supports real asset replacement. It remains visibly procedural and does not yet reach the requested Final Fantasy XII/XIII quality references.

## Playable release

- Runtime/source commit: `46a538183459b7d99778bf9d749c6e1b7a531555` on `feature/ascendant-vi-world-rebirth`.
- Protected preview: https://tenkoshi-ascendant-playtest-lo1jj7inh-vulpes-ignis.vercel.app/
- Deployment: `dpl_6GwHFw2kn31Q9FamXrR1mnVzCjZU`, READY, preview target. A temporary access link was delivered to the owner separately; its token is not stored here.
- The deployed browser opened P01 with zero console errors. All 14 served runtime files matched SHA-256 hashes from the committed source; deployment Git metadata and release JSON identify the same commit.
- A documentation-only follow-up records the receipt. The playable runtime remains the commit above. Main and production were not replaced.

## Verified baseline and continuity

- Repository: `TheRealTenkoshi2020/Tenk-shiGame` (private). The separate `tenkoshi-game` repository contains a different implementation and was excluded.
- Base branch: `feature/gemini-ascendant-3d`; base commit: `b9175b1cc89a9aef2aae6f2605eed36cfc388ac6` (Golden Hour).
- The quality-overhaul branch `1b184b30826261c0c1f1f9e1ff1ff9a084ee0910` is 33 commits behind this base. No successor was found among the inspected branches. Main's unique `3e8177e9aa22639a622c119153ffdda73eabcd76` change is a handoff pointer, not a newer playable runtime.
- Historical executable is **`ascendant/index.html`**, not the older `game/` or 2D `odyssey/game/`. Original P01 and Ascendant II exports remain unchanged in `ascendant/baseline/`.
- Previous protected Vercel deployment is `dpl_C5eWjjVeUexthJvHG5eRJKW3UjQu`. Account metadata reports READY; its retrieved HTML title identifies Ascendant V. Source retrieval was truncated, so an exact full-file hash match of that historical deployment was not established. It had no Git SHA metadata.
- The read-only source recovery used GitHub API files because Git clone credentials were unavailable. Publication uses a new Git tree with the original complete tree as its base and Golden Hour as parent; unmaterialized repository files are preserved.

Current owner direction authorizes engineering and preview builds. Earlier handoff restrictions on all deployment are superseded for this scoped preview. Main, production, other development branches and existing deployments are not replaced.

## Integrated implementation

| Area | Actual result | Status |
|---|---|---|
| Skate control | Acceleration, rolling momentum, limited turning, opposite-direction braking, surface friction, slope response, B/touch brake | Implemented; automated runtime tested |
| Tricks | Ollie, separately requested timed kickflip, late-flip penalty, combo chaining and banking; existing rail lock/exit retained | Implemented; automated runtime tested |
| Physics | Fixed 60 Hz gameplay steps with capped accumulation, collider interior push-out, shared bowl height query | Implemented; arcade approximation |
| Camera | Exponential follow, orbit, adjustable distance/sensitivity, speed distance/FOV, padded blocker queries, smooth obstruction recovery, final path recheck | Implemented; AABB collision, not full mesh/sphere physics |
| Park | Continuous oval flow bowl, coping, rounded deck/trucks, curved shelter roof, bench slats, drains, wall paint, tower supports, distant roofs/windows, physically lit materials and static batching | Integrated; procedural art, review pending |
| Character | Smaller interim jointed human figure, tapered face/body/clothing, 3D eyes/hair, batched rigid head geometry and push/landing poses | Integrated **placeholder**; no production skin/animation fidelity claimed |
| Asset pipeline | JSON registry, asynchronous registry URL loading, local skinned GLB intake, budgets, bounds/feet centring, clip validation/crossfade, optional grind/kickflip, playback speed and cleanup | Implemented; tested using original rig fixture |
| C00 | Six staged real-time shots with five occupants, camera paths, simple character motion, road movement, interruption/aftermath, captions, pause/restart/next/skip; native MP4 intake retained | Engineering cinematic; proxy vehicle/actors, no voice acting |
| Audio | Seeded environmental noise, positional distant traffic, surface footsteps, rolling/grinding noise, landing effects; separate environment/effects/music/film mix controls | Integrated; listening/device quality unverified |
| Synapse | Five legacy states mapped to four owner stages; damaged-human transition retained. Red/green corruption is presentation; gameplay queues have zero intentional latency | Implemented; consent/early replay regression tested |
| Touch | Movement/jump/action/camera use separate pointer ownership; cancellation/focus loss reset; size/inset controls and contextual actions | Implemented; true multi-touch via emulated touch protocol tested |
| Saves | Version 6 schema in existing v4 namespace, guarded earlier-key migration, automatic backup, validated import/export, explicit reset confirmation, settings persistence | Implemented; local browser tested |
| Packaging | Pinned local Three.js r128, loader/utilities/license; reproducible static build and content hashes; no CDN required at runtime | Implemented; built-output browser tested |

## Systems retained

The nine existing environment slices remain: P01, P02, P03, P04, P05, L01, L04, L05, L14. C00 retains its six-shot order and captions. P01 → P02 → P03 → P04 → P05 → L01 remains the continuous campaign path. L02 is still absent; L04/L05/L14 remain isolated previews. Download and explicit consent still gate complete symbiosis and Source aura. Turning aura off does not remove the bond. No new plot, crash cause, ending or identity reveal was authored.

Earlier ramp meshes and height queries, street rail, Rin/departure gate, caregiver perspective, rehab targets, calibration, drone controller, shelter power logic, dialogue, keyboard/touch input, chapter selection, native film candidate intake and preview save isolation remain. Legacy gameplay/narrative code is still largely inline; new subsystems are modular rather than a campaign rewrite.

## Architecture and reproduction

Run from `ascendant/`: `npm ci`, `npm run dev`. `npm run build` writes `dist/`; `npm run preview` serves it. `npm run typecheck` is a JavaScript syntax/local dependency check, **not TypeScript type analysis**. `npm test` runs the legacy and new logic regressions. `npm run test:browser` starts a server and drives Chromium. For the built output, set `TEST_ROOT=dist TEST_OUTPUT=tests/results-browser-built.json`. `CHROMIUM_EXECUTABLE` can select an installed browser; otherwise the pinned QA Chromium package is used.

- `src/rebirth-core.js`: skate model, surface/bowl functions, trick run, settings/save validation, camera.
- `src/rebirth-world.js`: authored park kit, material conversion, static batches and disposal.
- `src/rebirth-assets.js`: candidate/registry loading and animation controller.
- `src/rebirth-cinematic.js`: C00 real-time staging and resource lifecycle.
- `src/rebirth-audio.js`: procedural environment audio layers.
- `src/rebirth.css`: responsive layout, touch/accessibility and presentation overrides.
- `assets/registry.json`, `assets/synapse-states.json`: production/provenance status and narrative presentation configuration.
- `index.html`: recovered campaign, integration adapters and fixed simulation/render orchestration.

The browser build has no account, database, paid-generation dependency or external runtime CDN. It is browser-first; no engine migration. QA mutation hooks require `?qa=1`; ordinary play exposes read-only telemetry for diagnostics.

## Save semantics

Active key remains `tenkoshi_ascendant_3d_v4`, now with `schemaVersion: 6`. Recognized v4, v3 and `tenkoshi_ascendant_3d_v1_p01` records are validated; unknown/invalid records are retained, not trusted. Migration preserves chapter/trick/Rin/settings information when present. Reading does not mutate an old record. A successful write backs up the previous raw current-key value. A migration marker prevents legacy records from resurrecting after reset. Future schemas and preview chapters cannot be imported as story progress.

Saves restart the current chapter, not an exact world position or all intermediate puzzle subtasks. Film/model candidates are session-only. Imported films have a single mixed audio track; the dialogue/film slider cannot isolate speech from their soundtrack. These limitations remain visible in asset settings and here.

## Authority and decisions

The December 9 owner directive is the newest authority. It supersedes earlier instructions to deliberately delay motor input: Red Signal discomfort now stays in presentation, while pause, controls and accessibility remain immediate. The extra DAMAGED_HUMAN state is retained. Earlier source describes Samira with ancient/cosmic language while the current directive describes artificial consciousness; this cycle does not invent an origin explanation or rewrite that unresolved lore. Himebiari/Tsuyumi/Miranda/Mitensai identity questions remain in the creative workspace, not silently merged into new characters.

The canonical adult reference is unchanged; the interim teenage figure is explicitly unapproved replacement geometry. No paid asset generation was attempted. Asset production requirements are in `CHARACTER_ASSET_REQUEST.md`. Browser dependencies were vendored at the existing version instead of upgrading or changing engines. New systems were added around the recovered runtime. No additional chapters were added to compensate for missing visual quality.

## Remaining limits and next priorities

1. **Critical:** approved teen/adult models, skinning/deformation, authored clips, clothing/hair/face fidelity. Current proxy remains substantially below the desired artistic standard. Blink, gaze and lip sync are not implemented.
2. **Critical:** authored architecture, foliage and texture/material assets; the location remains visibly procedural despite improved shape and material treatment.
3. Physical Galaxy Z Fold/Android playtesting, tactile skate/camera tuning, measured GPU performance and memory. Software-rendered emulation cannot establish consumer-device framerate or enjoyment.
4. Production vehicle/NPCs, animation staging, natural dialogue recordings, music and ambient recordings for C00. Current real-time sequence is an engineering replacement for storyboards, not a finished film.
5. Continue incremental narrative-state extraction, exact checkpoint subtasks, broader asset compression/streaming, mesh collision, controller support and adaptive quality. These are planned, not delivered in 6.0.0.
6. No new combat overhaul this cycle. The long-term full 3D action RPG remains the objective; nine partial slices are not nine completed chapters.

See `TESTING_VI.md` and checked-in JSON for executed checks, failures repaired, test conditions and measured limitations. Preview receipt and source trace are recorded in the release handoff.
