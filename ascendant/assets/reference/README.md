# Canonical Tenkōshi references

Owner directive: December 9, 2026. These five supplied images establish the intended visual direction alongside `canonical-tenkoshi.jpg`, the protected original adult artwork. Both sources remain available; the original is never overwritten. Exact bytes, original upload names, actual media types, roles and SHA-256 digests are recorded in `tenkoshi-reference-manifest.json`.

The supplied uploads use .png/.jpg names but contain WebP data. Repository copies use .webp extensions and are byte-identical; no resizing, repainting, recompression or conversion occurred. Images are visual references, not runtime character textures or approved GLB assets.

| Reference | Role |
|---|---|
| tenkoshi-character-design-sheet.webp | Primary identity and era design sheet; expression, head and equipment studies |
| tenkoshi-era-action-reference.webp | Adolescent/adult comparison and action direction |
| tenkoshi-street-action-reference.webp | Street silhouette, motion and equipment studies |
| tenkoshi-street-expression-reference.webp | Expressions and body-language studies |
| tenkoshi-synapse-action-reference.webp | Adult integrated expressions and action studies |

| Era | Binding constraints | Illustrated additions still proposed |
|---|---|---|
| P01, seventeen | Age-appropriate adolescent identity; blond hair, lean human build; pre-augmentation; no Synapse circuitry, energy tails or bonded-era headphones | Detailed hoodie/jeans construction, outfit graphics, accessories and new tricks/combat poses |
| Rehabilitation | Recognizable continuity with the younger character and the established recovery narrative | Clinical clothing construction, assistive equipment and new medical/animation specifics |
| Adult before integration | Mature facial identity and established markings, without complete Synapse manifestation | New casual, corporate and travel outfits |
| Fully integrated adult | Recognizable adult identity; lime technology and purple details follow established integration/consent state | Exact emission masks, wardrobe/equipment construction, tail design and proposed technical budgets |

Newly illustrated clothing variants and printed technical specifications, including 40k–80k LOD0 triangles, remain proposals until Myke approves them. They do not silently replace current intake guards or establish canon measurements, new abilities, weapons or chronology. Some youthful action studies include green effects/headphones; those details are not authorized for P01. Story state and explicit consent gates remain authoritative.

The skateboard, headphones and energy tails must be separately controllable equipment/effects, never permanently fused into the body mesh. New body GLBs must keep technological effects separable or use controllable material channels. Baked imagery that contradicts an era requires art review; an importer cannot determine canon from pixels.

Samira is developing dedicated 3D character assets separately. This preparation work spends $0 and does not generate or purchase replacement assets. See ../../docs/CHARACTER_ASSET_REQUEST.md for the intake adapter contract and its distinction from proposed production targets.

## Owner upload, December 9, 2026 — higher-fidelity originals

Myke re-supplied the same five artworks in the Kagami work chat. They are stored byte-for-byte in `owner-upload-2026-12-09/` (PNG design sheet 1536×1024, SHA-256 `6256af7a…f95aa`, which matches the hash recorded in the master handoff; four JPEG action sheets at 1728×1152). Each was matched to its WebP copy above by image comparison; the manifest's `highFidelitySource` field records path, upload name, SHA-256, bytes, dimensions and origin. They are reference-only and are excluded from the static build (`scripts/build.cjs`), so they never ship to players.

Status by sheet:
- **Character design sheet** — primary owner design reference. Its P01 (seventeen: hoodie, ripped jeans, skate shoes, no circuitry/headphones) and rehabilitation columns guide era wardrobe and palette. Newly illustrated outfits and printed technical targets remain proposals.
- **Four action sheets** — *proposal / pose & motion reference only; pre-integration canon conflicts noted.* Several show the teenage-haired figure with neural headphones, lime circuitry, lime energy or firearms. None of that is authorized before the code download and explicit consent; they are not canon for P01–P04.

`canonical-tenkoshi.jpg` is unchanged (SHA-256 `1c6a5d50…36f5da`).
