# P01 character and opening asset intake

Status: **integrated working candidate in 6.3; final character art remains requested**. The normal game now loads a self-contained skinned opening asset with original garments/hair, CC0 anatomical surfaces and eleven authored analytic animation clips. Read `VISUAL_REBIRTH.md` and `../../source-assets/visual-rebirth/README.md`. This is not an approved final likeness; the simple rig test fixture remains test-only.

## Visual authority

The adult canonical artwork is preserved unchanged at `assets/reference/canonical-tenkoshi.jpg`, Git blob `3429e3552564fcdef517a803e0f5d097039c2f4f`. Its original repository locations remain untouched. It establishes recognizable identity, blond hair, adult facial structure, human proportions and the chest-cross design. It does not establish every detail of the seventeen-year-old costume or authorize adult circuitry in P01. The December 9 reference sheet was inspected (SHA-256 `6256af7aff2813da4a84ece63480b06ec3a129dc3ca98312e26afb8f016f95aa`); it guides the teen hoodie/jeans silhouette. It does not supersede the protected original adult artwork or approve the new GLB likeness.

Produce an original age-appropriate seventeen-year-old counterpart: short textured blond hair, adolescent face and lean human build, grounded skating clothes, no adult beard, supernatural tails, green circuitry or headphones from the later bonded era. Do not use a resized adult mesh. Do not infer when the chest tattoo was acquired; cover the torso in the initial teen outfit pending a reviewed reference. New teen appearance and supporting character likenesses remain candidates for creative review.

## Technical delivery

| Item | Contract |
|---|---|
| Model | glTF 2.0 binary `.glb`, self-contained buffers and textures, Y up, +Z forward, metres |
| Rest pose | Humanoid A or T pose, feet at y=0, hips centred on x/z=0, recognizable adolescent proportions |
| Target height | Approximately 1.76 m for the present P01 controller; loader normalizes height independently of the collision root |
| Skeleton | Hips, spine, neck, head, arms/forearms/hands, thighs/calves/feet; stable inverse bind matrices and normalized skin weights |
| Mesh budget | Target 20–45k triangles, <12 MiB GLB; interim intake rejects >100k triangles or >40 MiB |
| Maps | Base colour, normal and ORM where useful; 2048 px preferred, no map >4096 px; no baked lime circuitry for P01 |
| Required clips | Lower-case `idle`, `walk`, `run`, `skate`, `ollie`, `fall`, `land`, each finite and non-zero duration |
| Clip convention | In-place motion; physics drives translation. Idle/walk/run/skate/fall loop; ollie/land are one-shots. Feet must not float or penetrate the board |
| Additional clips | `push`, `brake`, `grind`, `kickflip`, `dismount`, turning and conversation idle; runtime selects grind/kickflip when supplied |
| Facial preparation | Optional blink/eye/jaw/phoneme morph targets; channel names are inspected. Automated blinking is integrated in 6.3; eye geometry follows face shape variants. Directed gaze and lip sync remain **not implemented** |
| Provenance | Creator/source, license text and URL where applicable, commercial usage terms, version, source file and reference identifiers |
| Review evidence | Front/back/side turntable, rest pose, walk/run/ollie/land/grind, close views of knees, shoulders, face and hands, mobile budget report |

The runtime currently uses Three.js r128 GLTFLoader/AnimationMixer, fades between clips and adjusts walking/running playback speed. It supports embedded conventional textures. Draco, Meshopt and KTX2 decoders are **not installed**; provide an uncompressed review GLB first. Facial rigs and animation quality require visual inspection even if the file passes intake. The physics capsule must not change when a model is replaced.

## Import and promotion

Use Settings → Development assets → Import teenage character GLB. File imports are session-only and are not automatically approved or written to saves. Rejected imports keep the previous candidate/proxy available. The loader handles bounds, centring, clip validation, crossfades, failed loads, superseded asynchronous requests and disposal.

After art approval, commit the actual asset and its rights information, then set the `tenkoshi-teen` row in `assets/registry.json` to `status: integrated` and a relative `runtimeUrl`. Registry loading already uses this path. An unknown external URL or unapproved generated likeness must not silently become the default.

## Following assets

1. Separate period-appropriate Explorer: five seats, correct cabin arrangement, separate wheels and doors, reviewed silhouette, optimized GLB. Kaito drives, Aya is front passenger, Tenkōshi is centred in rear; Rin and the unnamed coworker flank him. No invented crash cause.
2. Rin, Kaito, Aya, coworker and Ayame model sheets and rigged candidates. Current shared procedural figures are not approved individual designs.
3. Authored skatepark concrete/metal/brick materials, shaped foliage and neighbourhood architecture. Existing procedural geometry and textures establish placement and collision, not final art.
4. Recorded dialogue, original music stems and environment recordings with provenance. The present build uses procedural audio only.
