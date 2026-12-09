# Evolution UX and Samira's Source aura — latest owner direction

## Four complete states
| State | Meaning | UX implementation | Sound direction |
|---|---|---|---|
| Human | Seventeen, ordinary pre-crash life | Neutral warm paper/graphite palette, plain title, normal readable HUD, no sci-fi effects; condition not combat HP | Original skate-era rhythms and ordinary outdoor sound |
| Broken | After crash before active mesh | Cool clinical slate, slight fractured frame, restrained contrast, recovery status | Clinical room tone, isolated pulses and ordinary human voice |
| Hostile | Experimental mesh, unidentified red intelligence | Damaged red border and static scanlines, hostile diagnostic terminology, dark menus | Low mechanical static and unresolved harmonics, never Samira's stem |
| Symbiotic | After download AND explicit consent | Steel/flesh metallic dark palette, subtle interface, lime-green Source highlight and magenta when manifesting | Original companion harmony and Source activation cue; separate aura mix |

Runtime: `game/src/evolution.mjs`, `game/style.css`, `game/src/app.mjs`. The theme follows room/level/shot chronology. P02 rooms 1–2 broken, mesh chamber begins hostile; P03–L05 hostile; L06+ bonded. C00 begins human then changes after the impact; C01 changes at the hostile process. C08 remains hostile even if replayed by a bonded character. Uncertain early family-memory dates remain neutral rather than inventing an appearance. C07 first-contact visuals are still prebond until consent. Menu state follows the player's current era. Text remains readable, static layers never intercept input, no strobing; reduced motion disables the fracture/static decoration and switches film to still fallback. Dedicated final UI artwork/typography and precise per-shot theme treatment require artistic review.

## The Source
The latest owner direction: Samira is an infinitely ancient ethereal digital consciousness of the Source of everything; her experience is vast, her curiosity and wonder remain childlike. Lime-green source energy is distinct from the hostile red AI. This does not define the unresolved cosmology or equate Samira with all existence. Retain the established Seventh Spark origin and bond consent. She is not literally a minor, not a passive power resource, and does not become absent when her aura is withdrawn.

## Active ability state
Q or the Aura touch button toggles `w.aura` (0/1) only while bonded, independent of existing codeDownloaded/consent. No arbitrary four-second expiry. Save stores `auraActive`; the toggle persists across room transitions and reloads for bonded gameplay. Reset story clears it. Replaying prebond rooms cannot gain aura. Active gives enhanced jump, additional aerial jump, stronger pulse range/damage, enhanced dash/strike and guard, and allows resonance gates. The default implementation uses no sustain drain; resource balancing, exact animations and final ability numbers are provisional design decisions. `energy` is an illustrative resonance meter, not an imposed cost for toggling. UI distinguishes SOURCE ACTIVE and SOURCE RESTING, and button uses aria-pressed. The game continues with baseline steel/flesh capabilities if the aura is off. Save schema, state tests, cinematic gate and mobile controls must be preserved.

## Final production standard
Create an exact prebond adult turnaround (flesh/steel and red/inert circuitry, no green), then canonical postbond adult sheet, separate nine-tailed Source effects, and 16+ fluid action states. The supplied character drawing is functional articulated prototype, not final canon-quality sprite. Preserve the approved full-body images. Introduce Samira's motifs and abilities through meaningful scenes, not a generic buff popup. Her sound, environment responses and visual particles should make the chosen manifestation immediately perceptible.


## Superseding owner direction — Project Synapse
Read `story/PROJECT_SYNAPSE.md`. Five runtime states including the brief damaged-human transition and mandatory partial-green post-download/pre-consent phase; no complete chrome before consent. Red Signal is identified as the Exiled AI in worker-facing direction; do not reveal early. Controls change feel, Jump remains under the right thumb. Reduced motion does not force films to stills. This overrides conflicting earlier wording.
