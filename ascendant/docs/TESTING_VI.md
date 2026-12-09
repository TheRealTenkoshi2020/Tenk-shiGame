# Ascendant VI testing record — 2026-12-09

Status: 24/24 logic and packaging tests pass; 22/22 packaged-browser checks pass. No console errors in the completed browser pass. A later C00 framing adjustment receives a separate targeted packaged check, recorded in `tests/results-cinematic.json`.

## Scope and evidence

- `npm run typecheck`: JavaScript syntax and local dependency-path checks. No TypeScript compilation is claimed.
- `npm test`: 24 executed Node tests, including 11 inherited checks and new skate, combo, surface, save, camera and deterministic packaging regressions. Output: `tests/results-unit.txt`.
- Initial source browser pass: 18/18 at an earlier intermediate revision; retained separately as `tests/results-browser.json`.
- Final expanded packaged browser pass: 22/22; `tests/results-browser-built.json`. Keyboard and real emulated touch events drive the actual renderer/runtime. QA positioning hooks isolate scenarios; this is not a human full-campaign walkthrough.
- Screenshots manually inspected at desktop, phone portrait, phone landscape and foldable landscape dimensions; C00 inspected separately. Temporary actor/vehicle geometry and environmental repetition remain clearly visible.
- Real GLB loading/clip switching was exercised with an original minimum skinned fixture, `tests/fixtures/rig-pipeline.glb`. This tests the pipeline, not canonical likeness, production deformation or animation quality.
- Two static builds are compared in an isolated packaging test. Runtime file SHA-256 hashes are verified against the generated manifest. The manifest does not hash itself or stale output.

## Packaged browser checks

| Check | Result |
|---|---|
| startup and all local runtime assets | PASS |
| W accelerates; A and D steer in the camera basis | PASS |
| momentum continues after release and B brakes | PASS |
| independent movement, ollie, timed kickflip and clean landing | PASS |
| rail entry, sustained grind, exit and trick credit in the real runtime | PASS |
| camera obstruction and gradual recovery | PASS |
| bounds and authored bowl surface | PASS |
| settings, save, exportable schema and reload | PASS |
| save export and valid/invalid import through the actual UI | PASS |
| invalid GLB rejected while proxy remains available | PASS |
| real skinned GLB loads and animation clips switch | PASS |
| P01 gate blocks departure before Rin conversation | PASS |
| Rin, departure dialogue, six-shot real-time C00, pause and skip to P02 | PASS |
| P02 caregiver progression and preserved Red Signal stage | PASS |
| preview does not overwrite story checkpoint; all existing chapter builders survive | PASS |
| download, withheld consent, explicit consent, aura off and early-era replay | PASS |
| static geometry and textures settle across repeated P01 visits | PASS |
| phone-landscape layout, touch targets and settings recovery | PASS |
| true multi-touch: movement + independent jump + camera; cancellation clears pointers | PASS |
| phone-portrait layout, touch targets and settings recovery | PASS |
| foldable-landscape layout, touch targets and settings recovery | PASS |
| console has no uncaught errors or failed asset loads | PASS |

## Measurement conditions

Browser: 158.0.8127.0. OS: linux 6.18.64. CPU: INTEL(R) XEON(R) PLATINUM 8573C. Headless Chromium uses SwiftShader software rendering; no physical GPU/device benchmark. Frames include automated interactions, navigation, shader warmup and capture overhead. Mean and p95 values below are actual RAF intervals, not the clamped simulation delta. They are deliberately reported as this constrained environment measured them.

| CSS viewport | Preset | Render buffer | Draw calls (sample) | Mean frame ms | p95 ms |
|---|---|---|---:|---:|---:|
| 1280×800 | performance | 1280 × 800 | 84 | 142.58 | 566.6 |
| phone-landscape 915×412 | balanced | 915 × 412 | 82 | 161.89 | 483.3 |
| phone-portrait 390×844 | balanced | 390 × 844 | 79 | 111.96 | 366.7 |
| foldable-landscape 1768×884 | balanced | 1768 × 884 | 85 | 537.95 | 1933.3 |

The sampled 79–85 draw calls (depending on viewpoint) meet the initial draw-budget aim, but software-rendered frame times are poor. This does **not** establish playable hardware framerate, target 30/60 fps, mobile compatibility on a physical phone, or improved performance relative to Golden Hour. There is no comparable measured old-build benchmark. Repeated P01 visits stabilize GPU geometry/texture counters in the automated test.

## Defects found and resolved in this cycle

- Incorrect winding on the new oval surface caused missing/inside-facing geometry; corrected and visually rechecked.
- A texture metadata assumption incompatible with r128 caused a start/rebuild exception; guarded metadata and protected shared textures resolve it.
- Smoothed camera motion could cut through a corner; the final path is checked again after smoothing.
- Reset could resurrect an old save via migration fallback; a successful migration marker prevents that while retaining the legacy bytes.
- Repeated build manifests included an obsolete manifest hash; the builder now clears only its generated output and a two-build regression verifies deterministic non-recursive hashes.
- An expanded run reached 21 passing behavior checks but its final foldable screenshot hit the 10-second capture timeout. The capture timeout was raised and the complete 22-check pass finished. This was a capture-runner failure, not hidden as an application pass.

## Not established

Actual Android/Z Fold play, perceived fun/tactile tuning, final character likeness, skin deformation quality, audio listening/mix quality, recorded dialogue, production texture fidelity, complete campaign playthrough, new combat, controller support, engine migration, KTX2/Draco streaming and end-to-end neural/physical input latency are not tested or not implemented. Existing P04/P05/L01 puzzle solvers retain inherited logic tests and their builders load; their entire gameplay journeys were not manually completed in this cycle.

## Release verification

The protected preview source commit, deployment ID, release metadata and runtime hashes are recorded in `RELEASE_VI.json` after deployment. The final remote verification is distinct from the local packaged suite. No real-device claim is inferred from an HTTP success or desktop emulation.

### Completed remote verification
Protected deployment `dpl_6GwHFw2kn31Q9FamXrR1mnVzCjZU` returned HTTP 200, opened P01 in Chromium 158, rendered a non-empty scene and had zero console errors. Every one of the 14 runtime responses was SHA-256 checked against source commit `46a538183459b7d99778bf9d749c6e1b7a531555`. The final C00 framing revision was separately tested in the packaged build (shots 1/3/5, pause, skip, cleanup and P02 handoff). See `tests/results-deployment.json` and `tests/results-cinematic.json`. This remains automated browser evidence, not physical Android validation.
