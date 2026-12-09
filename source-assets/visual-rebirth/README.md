# Visual Rebirth opening asset source · 6.3

This is a working art candidate, not an approved production character. No paid service or asset purchase was used. The full $25 asset budget remains available.

## Source and licensing

`character-surface.json` contains only the anatomical head/neck and hands extracted from MakeHuman community core data at commit `a8bc2d54ff0ac92e78ff71431b1023eda42bf482`. It does not distribute the complete unclothed base body. Core asset data is CC0; the MakeHuman application code is not included. The upstream licence statement and CC0 text are preserved here. `character-provenance.json` records the input hashes. CC0 attribution is retained voluntarily.

The teen surface uses a 70% young / 30% child macro-target blend, with an independently constructed adolescent garment/body silhouette. Adult and female face/hand targets are aligned at the head and wrist anchors before creating blend shapes; raw whole-body targets must not be applied directly to the shared skeleton. Clothing, shoes, hair, skeleton and animation poses are original project construction. Supporting actors use a shared working rig, not approved final NPC likenesses. Original canonical adult reference artwork remains protected and unchanged.

Photographed surfaces and sky are Poly Haven CC0 assets. `ascendant/assets/art63/provenance.json` records each creator, source URL, source hash, runtime hash, resizing and edits. Three.js utility loaders are pinned r128 MIT files with `vendor/THREE-LICENSE.txt`.

## Rebuild

From `ascendant/`:

- `python scripts/prepare-art-textures.py` verifies committed surface files without network access. Pillow is required. An explicit `--rebuild --cache DIR` rebuild downloads only missing free CC0 source maps, checks source hashes and updates runtime hashes. Image encoders can change bytes across Pillow versions; commit the rebuilt files and update the registry after a rebuild.
- `blender -b --python scripts/build-opening-character.py` reconstructs the rig, clothing, hair and eleven animation clips from the partial surface data and runtime cloth maps. Tested with Blender 4.3.2. It writes the GLB and editable compressed `.blend` source. Exclude automatic `.blend1` backups from commits.
- `blender -b --python scripts/prepare-sky.py` regenerates the display PNG/calibration from the unchanged HDR. Convert the PNG to RGB JPEG with Pillow, quality 92; save as `industrial-sunset-sky.jpg` and remove the intermediate PNG. Refresh provenance hashes if rebuilding. Runtime environment strength uses integer RGBE stops to avoid clipping the original exposure range.
- `npm run typecheck`, `npm test`, `npm run build`. Browser harnesses are documented in `docs/VISUAL_REBIRTH.md`.

The committed runtime files are the authoritative build inputs; offline texture rebuilding is optional and requires visual re-review. The compressed Blender file stores the original garment graph. The exporter explicitly restores GLB base-colour factors where the Blender glTF exporter drops multiplication nodes.

## Runtime contract

GLB: glTF 2, metres, Y up, +Z forward, 18 deforming bones, 33,776 triangles including hidden wardrobe, self-contained 512-pixel cloth images, eleven in-place clips. `HairShort` + `HairScalp` and `HairBob` are alternative wardrobe selections; do not display all hairstyles together in a standalone viewer. Hide the `Beard` component for the teenager. The opening adapter selects clinical/adult/working Ayame appearance, morphs, eye state and blinking. Physics and camera remain independent of mesh pose.

All instances clone skeletons and materials while sharing persistent geometry/textures. Scene disposal releases clone skeletons/mixers and transient materials. Pending actor attachments are discarded after the wrapper is disposed. The original proxy remains available when the asset fails or in untouched later preview chapters.

Missing: approved final likeness, sculpted garment folds, facial acting/lip sync, individual NPC bodies, finger rigging, hand-authored refinement/motion capture, separate character LOD and compressed GPU textures. These are tracked as art limitations, not silently treated as completed production assets.
