# Ascendant — recovered Gemini 3D baseline

The owner supplied Gemini's actual P01 HTML export. The untouched original is `ascendant/baseline/P01-original.html`. SHA-256 2e11b78b9df3127f366b27750375f5e616e253d78d0dc4a53c81fc5a7c6405fd; 60,782 bytes; Git blob 52cace88dea98f4442db54dae23c2026d1c1bdf8. GitHub blob identity verified against local uploaded bytes. This is a single-file Three.js r128 application, with a remote CDN dependency. It is not the complete modular source archive or media collection Gemini previously described. Serve with a local HTTP server and Internet access for the pinned CDN. No deployment.

Actual source confirms: one P01 skatepark, procedural box-based character and vehicle models, camera-relative motion, simple collision/height query, joystick/right Jump, dialogue, settings, local save, six canvas storyboard shots for C00 and procedural Web Audio synthesis. No GLB loader, skinned rig, authored animation clips, recorded speech, music files, MP4s, other campaign stages or complete Synapse progression in this export. No source-level evidence of camera obstacle avoidance despite its comment. Do not infer that separately generated Gemini assets are present.

Known source issues for next development: trickTimer is .55s versus ~.84s level-ground flight for 8.8 initial vertical speed and 21 gravity, so a typical flat ollie may not count; Explorer condition uses && rather than ||, allowing either objective to be bypassed; C00 marks completion on launch and returns to skatepark, not P02; E is shared by interaction and camera orbit; settings/board state not persisted. Preserve movement and camera feel while fixing these with tests. No browser test performed in baseline import.

Read docs/CAMPAIGN_MASTER_INDEX.md and odyssey/docs/story/ASCENDANT_II_PRODUCTION.md. The next implementation belongs on this branch, preserving the exact original. No merge or deploy.


## Latest recovered export
See [Ascendant II recovery audit](docs/ASCENDANT_II_RECOVERY.md). The second owner-supplied Gemini HTML is `baseline/Ascendant-II-original.html`; it is now the latest recovered development reference, not a complete campaign or finished art build. Preserve P01 original as rollback.


Active successor: ascendant/index.html. See docs/ASCENDANT_III.md. Both original exports unchanged.


## Ascendant IV
Continuous playable engineering story path P01–P05–L01, with P04/P05/L01 newly authored in 3D; stops before L02. Read docs/ASCENDANT_IV.md. No production art or complete film claims.


## Ascendant V — Golden Hour
P01 world, terrain, rail and camera depth pass. See docs/ASCENDANT_V.md. No additional chapters or finished character art.



## Ascendant VI — World Rebirth, 6.0.0
Current engineering milestone builds directly on Golden Hour. Read [the milestone record](docs/ASCENDANT_VI.md), [testing record](docs/TESTING_VI.md), and [character intake contract](docs/CHARACTER_ASSET_REQUEST.md). Run `npm ci` then `npm run dev` from this directory; build with `npm run build`. Browser runtime dependencies are local. Character/vehicle assets remain explicit placeholders. No completed campaign or production-art claim.


## Ascendant VI — Opening Atmosphere 6.1.0
The active opening aesthetic pass is documented in [OPENING_ATMOSPHERE.md](docs/OPENING_ATMOSPHERE.md). It develops P01/P02/P03/P04 as a working visual reference while preserving the story and mechanics. The release receipt is `docs/RELEASE_6_1.json`. The 6.0.0 and Golden Hour records remain historical references.


## Kitsune Foundry 01 · 6.2.0
The current asset-integration cycle continues Opening Atmosphere. Read [the detailed integration report](docs/FOUNDRY_01_INTEGRATION.md), [per-model audit](docs/FOUNDRY_01_ASSET_AUDIT.json) and `docs/RELEASE_FOUNDRY_01.json` for verified source/deployment/test details. 26 original model types in 39 curated placements; existing layouts/story preserved. New environment GLBs have a separate loading/material/batching pipeline from character assets. $0 spent; $25 remains.


## Visual Rebirth · 6.3.0
P01–P04 working art and character integration candidate. Start with [the continuation handoff](docs/CONTINUE_HERE.md), [the detailed report](docs/VISUAL_REBIRTH.md) and the release receipt when present. Preserve the $25 budget and existing gameplay; canonical likeness, natural animation and final artistic acceptance remain open.
