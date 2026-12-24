# Meshy prompts — Tenkōshi character import

For Meshy text-to-3D / image-to-3D, then GLB import into Ascendant VI. These are production prompts, not approved likenesses. `integrated` still requires Myke's review. Session import: Settings → Development assets. Do not bake equipment into the body.

Style for every mesh: realistic game character, PBR, the December 9 design sheet, not anime, not chibi, not a cartoon. One person. Full body. A-pose. Feet flat and visible. Hands relaxed, five fingers. Neutral closed-mouth expression. Empty dark studio, no floor clutter, no text, no turnaround sheet, no extra people.

Generate Tenkōshi from a crop of one full-body view on `assets/reference/owner-upload-2026-12-09/tenkoshi-character-design-sheet.png`, Image to 3D, with the matching prompt as guidance. Do not upload the whole sheet. Everyone else is text-only until a face is approved.

Intake: skinned GLB, humanoid, at or under 100,000 triangles, maps at or under 4096. Useful bone names: `Hips`, `Head`, `LeftUpLeg`, `RightUpLeg`, `LeftFoot`, `RightFoot`. Headphones, skateboard and energy tails are separate files.

## 1. Tenkōshi — seventeen, P01

Image: the front full-body in the "SEVENTEEN (P01)" row. No beard, no circuitry, no headphones, no tails, no chest tattoo, no weapons.

```
Full-body A-pose of Tenkōshi at seventeen, a lean human teenage boy, about five foot ten, narrow shoulders still filling in, long legs, skater posture, weight even on both feet. Short textured dirty-blond hair, messy and spiked, sun-bleached tips, no undercut. Adolescent face: soft jaw, no beard, no stubble, faint freckles across the nose, tired green eyes, straight brows, a small scar-free mouth in a neutral expression. Warm light skin with real pores, not plastic.

Outfit, street, pre-augmentation, early 2000s: an oversized black hoodie worn open, hood down, a faded white graphic on the chest that is abstract and not a logo, a gray shirt hanging out underneath, ripped blue denim jeans with frayed knees and a slight sag, a plain black belt, scuffed black skate shoes with white soles and worn laces. A thin silver chain at the neck, mostly hidden. Hands bare, no gloves, no wrist tech.

No cybernetics, no glowing lines, no headphones, no fox tails, no energy, no armor, no open chest, no cross tattoo. Single character, full body including shoes, facing the camera, A-pose, dark seamless studio, soft even light, realistic PBR game model.
```

## 2. Tenkōshi — rehabilitation, P02 and P03

Same boy after the crash. Recovery clothes from the design sheet's Rehabilitation column: white polo, light trousers. Recognizable as the seventeen-year-old, older only by the injury, not by a beard. Closed eyes only if generating the bedridden P02 variant; P03 is awake and standing.

```
Full-body A-pose of Tenkōshi during rehabilitation, the same seventeen-year-old boy as the street version, still no beard. Leaner now, hospital-thin, shoulders slightly uneven from a long recovery, posture careful but upright. Same messy blond hair, flatter and cleaner, a little grown out. Same green eyes, awake, calm, tired. A faint healed line at the hairline, not a graphic wound, not blood, not bandages on the face.

Clothes: a plain white short-sleeve polo, collar open one button, tucked into light stone-gray trousers, a simple dark belt, clean white clinic sneakers. No hoodie, no rips, no jewelry, no skate shoes. A soft fabric wrist support on the left wrist only, the same skin tone as a medical brace, not a gadget.

No circuitry, no headphones, no glowing green, no fox tails, no armor, no chest tattoo, no IV pole, no hospital bed, no other people. Single character, full body, A-pose, dark studio, realistic PBR.
```

P02 bed only, if a separate mesh is needed. Do not use this one for walking.

```
The same rehabilitation Tenkōshi lying on his back in a neutral rest pose, eyes gently closed, arms at his sides, covered to the chest by a plain off-white sheet, wearing the white polo. No wounds shown, no blood, no tubes through the body, no machinery fused to him. Single figure, no bed frame if the game already has a bed; otherwise a simple thin mattress only.
```

## 3. Tenkōshi — adult, before the bond

P04, P05, L01. Mature face from the canonical adult. Beard. No Samira. No lime lines, no headphones, no tails. The chest cross exists but stays under the shirt.

```
Full-body A-pose of adult Tenkōshi before any symbiotic bond, a lean man in his late twenties, the grown version of the blond boy. Short textured blond hair, neat but not military, a little lift at the front. Sharply shaped short blond beard and mustache following the jaw, not a full beard. Intense green eyes, level brows, a calm closed mouth, high cheekbones, a faint line under one eye. Realistic skin, visible pores, no face paint, no glowing veins.

Clothes: a plain black short-sleeve t-shirt, fitted, covering the whole chest, dark straight trousers, a simple black leather belt with a brushed buckle, black everyday boots. No vest, no armor plates, no gloves, no headphones, no chain, no knee pads. The shirt hides an intricate cross tattoo on the chest; do not show the tattoo and do not replace it with circuitry.

No lime green lines, no purple marks, no foxfire, no energy tails, no holographic effects, no weapons. Single character, full body, A-pose, dark studio, realistic PBR game character.
```

## 4. Tenkōshi — adult, after consent

Only for `COMPLETE_SYMBIOSIS`. Same man as the canonical portrait. Circuitry is an emissive channel, not a second creature. Headphones and tails are not part of this mesh.

```
Full-body A-pose of adult Tenkōshi after the bond, identical face and build to the pre-bond man: short blond hair, shaped blond beard, green eyes, lean late-twenties body. He wears an open black leather vest with a tall collar and a silver zipper, no shirt underneath, black tactical trousers with a belt and thigh pockets, black boots. An intricate blackwork cross tattoo is centered on the chest, dense linework, a small kanji-like mark to the right of the cross, not readable text. A small purple floral mark on the left shoulder armor plate.

Lime-green circuitry is thin emissive inlay in the skin of the neck, chest edges, and both arms, plus matching seams on the vest and gloves. A few short purple traces sit beside the green. The lines follow the body; they are not loose wires and not flames. Fingerless black tech gloves, segmented, with a small green node on the back of each hand. Black over-ear headphones are absent from this file.

No fox tails, no aura, no fire, no extra arms, no sword, no background. The green must be a separate emissive material, not baked only into the color map. Single character, full body, A-pose, dark studio, realistic PBR.
```

## 5. Equipment, separate files

Skateboard. Not in his hands.

```
One skateboard only, no person. 8.25 by 32 inch popsicle deck, concave, kicktails, black griptape, natural 7-ply wood edge, black trucks, yellow bushings, four off-white urethane wheels. Original underside graphic: the words LAST LIGHT in worn cream lettering on a dark burgundy field, no trademark logos. Resting flat, wheels down, centered, studio light, game prop, under 3,500 triangles if the tool allows.
```

Headphones. Not on a head.

```
One pair of matte black over-ear headphones, floating in an empty studio, no person, no stand. Thick ear cups, a green emissive ring on the outside of each cup, plain black headband, no logo. Game prop, PBR.
```

Energy tails. Not attached to a body. Nine tails, because the canonical portrait is a nine-tail fan. They stay a separate rig parented later to `Hips`, and only while aura is on.

```
Nine separate foxfire tails and no body, no face, no person. Each tail is a long translucent ribbon of lime-green energy, brighter at the core, softer at the edges, with a few thin purple threads inside. They fan outward from one shared empty root point, like a kitsune's tails made of light, not fur, not flesh, not cloth. No skull, no flames that look like a real fire, no smoke. Dark studio. Emissive material. One object.
```

## 6. Samira

Not Tenkōshi, and not in the game before he downloads her from Ayame's computer. She is a lime-green ethereal digital being from the Source: infinitely old, still full of wonder, not a human child and not a romantic duplicate. Her face is not approved. Do not give her his beard, his tattoo, or his armor.

```
Full-body A-pose of Samira, a feminine ethereal kitsune consciousness, adult in proportion, about five foot four, slender, not a child. A calm original face with large attentive green eyes, a small closed mouth, no makeup look, no beard. Hair is not hair: it breaks into soft lime foxfire at the ends. Pale luminous skin, semi-translucent at the edges, solid enough to read as a person. Two modest fox ears of the same light, held naturally. She wears a simple layered off-white and charcoal robe with no armor, no zippers, no headphones, the hem fading into light. No tattoos, no circuitry drawn on the skin, no weapons.

Nine foxfire tails are not attached; leave the lower back clear for a later separate tail rig. No second character, no Tenkōshi, no city. Dark studio, A-pose, feet visible, realistic-ethereal PBR, green used only as light, not as clothing dye.
```

## 7. Ayame

Bleach-blonde. Programmer, former professor, his mother. She never meets Himebiari. No approved face: keep this face stable across every later Ayame render, and do not reuse Tenkōshi's face.

```
Full-body A-pose of Ayame, a woman in her forties, Tenkōshi's mother. Bleach-blonde hair to the shoulders, straight, a little tired, parted slightly off center, darker roots just visible. Original face: hooded but kind eyes, a straight nose, faint lines at the eyes, no resemblance to a young man, no beard. Fair skin. Calm, awake, standing square.

Clothes, at home and in the clinic, not a costume: a soft ivory blouse with the sleeves rolled once, a muted blue-gray cardigan, dark straight trousers, simple dark flats. A thin notebook under one arm is allowed only if it stays a separate object; prefer empty hands. No lab coat covered in logos, no scrubs, no cybernetics, no green glow, no fox features.

Single character, full body, A-pose, dark studio, realistic PBR. Remember this face; it is provisional until Myke approves it.
```

## 8. Himebiari

Half skunk demon. Do not change that fraction and do not make her a full animal. Locked look: black hair to the hips, hooded eyelids, high cheekbones, gothic. She knows him online before they meet. First meeting is months after Samira.

```
Full-body A-pose of Himebiari, a woman in her thirties, half skunk demon and half human. Human face and human body first. Long straight black hair to the hips, one clear white streak from the hairline down the front, like a skunk's stripe, not a full white head. Hooded eyelids, high cheekbones, a calm mouth, warm medium skin, no beard. Small skunk ears set in the hair, black with pale inner fur, not huge. One skunk tail from the lower back, black with a white tip, slender, not a costume piece in her hand.

Gothic clothes in black and a muted pink: a long black coat-dress to the knee, a dusty-rose lining visible at the collar, black tights, simple black boots. A small silver earring. No armor, no circuitry, no foxfire, no cat features, no glasses, no tattoos unless they are tiny and hidden.

Single character, full body including the tail, A-pose, dark studio, realistic PBR. Ears and the white streak are the demon read; do not cover her in fur.
```

## 9. Tsuyumi at eight

Memory only. His stepdaughter, Himebiari's daughter, fully regarded as his daughter. Human. No demon traits. No cybernetics yet. Fully clothed, ordinary, not hurt in the frame.

```
Full-body neutral standing pose of Tsuyumi at eight years old, a human girl, Himebiari's daughter. No skunk ears, no tail, no cat features, no cybernetics, no scars shown. Dark hair in a practical short cut, original child's face, bright determined eyes, closed mouth, a stubborn little stance with feet apart. She wears a plain dark t-shirt, loose exercise pants, and clean sneakers, as if she just insisted on a sparring game. No gloves, no weapons, no blood, no bruises.

Single child, full body, feet visible, dark studio, realistic PBR, age-appropriate, modest clothing.
```

## 10. Tsuyumi — present day

Age and exact face are not approved. Do not invent a birth year. Human, not half demon. Cybernetics came from an injury later in life; keep them subtle and repaired, not a full chrome body. Use a face that can grow from the eight-year-old, not Tenkōshi's face and not Himebiari's tail.

```
Full-body A-pose of Tsuyumi as a young woman, human, Tenkōshi's stepdaughter. Dark hair past the shoulders, a practical cut, no white skunk stripe, no animal ears, no tail. Original adult face with a determined mouth and hooded eyes that echo her mother only in the eyelids, not in fur or a tail. Lean build. A repaired cybernetic left forearm: matte charcoal plates over the forearm and the back of the hand, a quiet seam at the elbow, skin tone matching at the wrist, no glowing green, no blades, no exposed gore. The right arm is ordinary skin. She wears a dark work jacket, a simple shirt, dark trousers, and boots. No tattoos, no headphones, no foxfire.

Single character, full body, A-pose, dark studio, realistic PBR. The prosthetic is a separate material. This face is provisional.
```

## 11. Mitensai

Fourteen. Their daughter together. Half Siamese cat demon. Rounded hexagonal glasses. No tattoos. She paints on paper. Age-appropriate. No romance, no exposed skin beyond a normal shirt.

```
Full-body A-pose of Mitensai at fourteen, a teenage girl, half Siamese cat demon and half human. Human first: a slender adolescent build, original youthful face, cream skin with soft seal-brown color at the ears, the hairline, and the fingertips, like Siamese points, not full-body fur. Dark brown hair to the shoulders with warmer cream underneath. Small cat ears matching the point color. One slender cat tail, cream with a dark tip. Rounded hexagonal glasses with a thin dark frame, sitting straight, lenses clear. No tattoos, no piercings, no makeup.

Clothes: a paint-smudged oversized ivory shirt with the sleeves rolled, dark cuffed trousers, worn canvas sneakers. A wooden paintbrush is a separate prop in her right hand, bristles clean, not fused to the fingers; a small closed sketchbook can rest in the left hand. Modest, fully clothed, no cybernetics, no foxfire, no skunk stripe, no weapons.

Single character, full body including tail and shoes, A-pose, dark studio, realistic PBR. Face provisional until approved.
```

## 12. The Explorer, proposals only

No approved faces. Early 2000s, ordinary, human, no tech. Tenkōshi is not in these files. Keep the four faces distinct from each other and from him.

Kaito, driving seat, peer:

```
Full-body A-pose of Kaito, a seventeen-year-old human boy, early 2000s. Short dark brown hair, clean-shaven, a wider face than Tenkōshi, brown eyes, an easy closed-mouth expression. A faded green flannel over a gray t-shirt, loose khaki pants, worn sneakers. No blond hair, no beard, no cybernetics, no glasses. Single character, dark studio, realistic PBR. Provisional face.
```

Aya, front passenger. Not Ayame. Different person, different hair.

```
Full-body A-pose of Aya, a seventeen-year-old human girl, early 2000s, not bleach-blonde and not Ayame. Dark auburn hair in a low ponytail, freckles, brown eyes, a small nose. A navy zip hoodie, black jeans, scuffed sneakers, a beaded bracelet. No cybernetics, no animal features, no glasses. Single character, dark studio, realistic PBR. Provisional face.
```

Rin, rear seat beside him:

```
Full-body A-pose of Rin, a seventeen-year-old human, early 2000s. Black hair cut just past the ears, side-swept, narrow face, dark eyes, a dry almost-smile with the mouth closed. A charcoal long-sleeve shirt, dark jeans, black shoes, a single thin silver ring. No blond hair, no hoodie graphic, no cybernetics. Single character, dark studio, realistic PBR. Provisional face.
```

Unnamed coworker, the other rear seat. Leave him unnamed in the mesh.

```
Full-body A-pose of a seventeen-year-old human boy, early 2000s, the quiet coworker. Sandy brown hair, a bit long at the neck, light stubble only at the sideburns, hazel eyes, softer jaw. A plain blue t-shirt under an open gray work shirt, jeans, brown shoes. No blond spikes, no beard shaped to a point, no cybernetics, no logos. Single character, dark studio, realistic PBR. Provisional face.
```

## What not to generate

- One image that contains every era. Meshy will fuse them.
- Adult circuitry, headphones, or tails on the seventeen-year-old.
- Samira anywhere near the teen, the hospital, or the pre-bond adult.
- A second full-fur demon body. Himebiari is half. Mitensai is half.
- Tsuyumi with animal features, or Mitensai with cybernetics.
- Weapons, blood, or a visible crash injury.
- Readable trademarks, brand logos, or copyrighted characters.
