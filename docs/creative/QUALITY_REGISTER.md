# TENKŌSHI — Creative Quality Register
Authority: **Kagami** (creative direction / QA) for Myke. Permanent register; append, do not rewrite history.

| Field | Value |
|---|---|
| Audit date | 2026-12-07 (America/Chicago) |
| Branch | `feature/ascendant-quality-overhaul` |
| Build audited | `adc1cdad8e8af3afe2fc3ba03008505f764daffc` (head when the audit started). Grok pushed `eab28a3160e52b87650747513c4810e9c9715b98` during the audit (cinematic display fix only: `chronicle.js`, `styles.css`, handoff). The cinematic layout findings were re-checked on `eab28a3`; everything else is unchanged between the two commits. |
| Environment | Linux box, Vite dev server (`vite dev`, local port), headless Google Chrome via Playwright 1.62. Viewports: desktop 1366×900; phone portrait 390×844 (touch, DPR 2); phone landscape 844×390 (touch); foldable inner 673×841 (touch). |
| Automated tests | `node --test scripts/ascendant.test.mjs scripts/genesis-continuity.test.mjs` → 10/10 pass. `tsc --noEmit` → pass. |
| Evidence | `docs/creative/evidence/E01…E13` (copied into repo). Full capture set (≈420 PNGs) on the audit box at `/workspace/tenkoshi-shots/`. Harness scripts: `docs/creative/tools/`. |

## 0. What was actually inspected (and how)

| Area | Method | Coverage |
|---|---|---|
| Title, settings, Begin/continue, New campaign | Clicked in the running build, all 4 viewports | complete |
| Opening chain C00→C01→C02→L01 | Clean save, Begin, *Skip scene* ×3, verified `seen` and the L01 intro card | complete |
| All 24 levels | `__atlas.start(i)` with a progression-correct save; intro card + canvas captures at spawn, the middle of every sector and the exit (6 per level, 144 captures) | 24/24 visually |
| All 24 levels, playable | Scripted bot (keyboard events into the real game loop: move toward next objective, jump gaps/hazards, strike nearby enemies, use stations, read the clue, clear dialogue) | 23/24 completed. L12 not completed by the bot (see D-19) |
| Checkpoint save / reload / resume | L01: reached checkpoint 1550, reloaded the page, Begin → resumed at x=1550 | pass |
| Code download → C06, L05 → C07 | Bot completed L04 (landed on C06) and L05 (landed on C07) | pass |
| Gallery read-only | Replayed all 27 scenes from the gallery; journal `seen/codeDownloaded/samiraBonded` unchanged | pass |
| All 27 cinematics / 147 shots | Gallery, Manual pace, every shot captured in-player (`.chronicle-media`), caption + image source + naturalWidth recorded | 147/147 (after fixing D-05 locally so Manual could reach every shot) |
| Touch input | CDP touch events: hold ▶, second finger Jump while holding, release, Strike | pass on phone portrait and landscape |
| Music / SFX / ambience | **Code and asset inspection only. I cannot listen.** | Listening = UNVERIFIED |
| Genesis MP4 films | `ffprobe` + `volumedetect` on files; not played in the live build (`forceStills:true`) | file-level only |
| Frame rate / real devices / Safari | Not run | UNVERIFIED |

Nothing in this register claims a listening test, a real-phone test, or a human full-campaign playthrough. Those remain open.

## 1. Canon vs. proposal
**Established canon (owner brief, sections 05–06; CINEMATIC_GENESIS.md):** teen Tenkōshi 17, early-2000s punk skater, approved centre-rear-seat Explorer face, human before the accident; five occupants, early-2000s Ford Explorer; Ayame = mother, bleach-blonde, programmer and former professor, instrumental in reconstruction, her death pivotal; adult symbiotic design is the approved full-body art; no Samira (dialogue, aura, lime circuitry, motif, resonance) before the download from Ayame's computer; hostile intelligence ≠ Samira; Exiled relationship unresolved; download → diagnostic malfunction → red directive error → green transition → first contact.

**Existing adaptations already in the build (not canon, owner has not ratified):** names Kaito/Aya/Rin and the unnamed coworker; L04 as the download level, L05 unbonded, C07 consent, L06 bonded; the "pneumonia" line in C05; "thrown far away" in C00-09; Himebiari "never met Ayame"; level/sector names; all NPC dialogue in levels.

**Kagami proposals in this register / backlog are marked _PROPOSAL_** and need Myke's ruling before they become canon.

## 2. Quality gate scores (0–10; tested categories only)
Critical defects override these numbers (section 4). Target is ≥9 everywhere; nothing is near it yet.

| # | Category | Score | Basis (what was actually tested) |
|---|---|---|---|
| 1 | Narrative clarity | **4** | Read every intro card, station dialogue, clue and all 147 captions in-game. Chronology is labelled (period tags), canon order is mostly right, but story is delivered through text panels triggered by marker poles; nobody appears on screen in levels; L04 download contradicts C06 location (D-03). |
| 2 | Narrative depth | **3** | 2–4 short exchanges per level; teenage life = 5 stills; rehabilitation = 12 stills; years of development reduced to captions ("He spent years…"). |
| 3 | Emotional impact | **3** (reviewer, provisional) | Opening viewed shot by shot. Strong individual stills (Explorer, rehab bars, collapsed by desk) undermined by identity drift and 4–5 s static cards. Final verdict needs Myke. |
| 4 | Character fidelity | **3** | Teen face drifts from the approved Explorer face (E08); Ayame has ≥4 different faces (E08); adult pre-bond Tenkōshi has long/short hair and beard changes (E09); daughters swap hair colour shot-to-shot (E07); gameplay sprite is a desaturated adult symbiotic sheet with no visible tattoo/headphone detail at play size (E11). Approved Explorer frame and approved adult art are preserved unaltered. |
| 5 | Visual quality | **4** | Cinematic stills are competent photo-real images. Gameplay: painterly chapter backdrops under procedural gradient bars, marker poles and text labels (E02, E12). |
| 6 | Environmental variety | **2** | 6 backdrops for 24 levels (one per chapter, E03); sectors 2 and 3 of every level are stamped from one template (`expandLevel`, identical platform offsets +2400). L19 "private refuge" uses the Signal storm backdrop (E12). |
| 7 | Animation fluidity | **3** | Frame sheets inspected (E11) + code. 4 frames per state, idle nearly static, single straight punch, run with magenta fringe artefacts, no turn/brake/landing states, pre-bond look is a runtime `grayscale(1)` filter. Not judged in motion video. |
| 8 | Gameplay responsiveness | **UNVERIFIED** | Controls function (keyboard + touch, coyote time, jump buffer, multi-touch verified). Feel cannot be judged by a script. |
| 9 | Level substance | **2** | Bot traversal 20–39 s per level with 0 deaths on 23/24 levels (target in handoff: 8–15 min active, 4–8 min quiet). Long flat floors (e.g. L01 1985→7800 is one continuous slab). |
| 10 | Musical sophistication | **UNVERIFIED (listening)** | Code: Foxwave = WebAudio oscillators (triangle/sine), 6 palettes × 4 variants, 4-chord loops, one delay. No recorded or rendered music exists. As composition data it is a sketch, not a score. |
| 11 | Environmental audio | **0 — MISSING** | No ambience implementation exists (no rain, footsteps, room tone, machinery). Only oscillator blips for jump/attack/hit. Absence verified in code; no listening needed to establish it. |
| 12 | Cinematic pacing | **4** | 147 stills at ~4–5 s each, no motion in live playback (the Genesis MP4s are slow pans over the same stills and are not used live); scenes are slideshows with captions; a near-black end card (C01-10). Pace controls (Story/Quick/Relaxed/Manual) work except D-05. |
| 13 | Artistic cohesion | **3** | Photoreal cinematics vs. pixel-ish sprites vs. painterly backdrops vs. flat UI; Samira appears as a green fox in film and as magenta/lime nine-tail sprite in play. |
| 14 | Technical stability | **6** | No console/page errors in any run; tests and typecheck pass; saves/resume work; gallery read-only; but Manual pace stuck in 5 scenes (D-05), cinematic still layout broken until `eab28a3` (D-04). |
| 15 | Mobile playability | **3** | Touch works. Phone landscape: playfield rendered at ≈217×122 CSS px inside an 844×390 screen (E04). Portrait: 372 px wide letterboxed view. Not tested on a physical device. |

## 3. Samira gating audit (section 06)
| Check | Result |
|---|---|
| Samira speaker in L01–L05 or C00–C06 | **None found** (all strings walked programmatically). First Samira line is C07-01. |
| Bond flags | `canLoadLevel` / `bondedForLevel`: L06+ require `codeDownloaded && samiraBonded`; gallery does not grant either (verified). |
| Pre-bond gameplay visuals | No tails/aura/resonance bar before bond (verified in L01–L05 captures). Pre-bond pulse/slash FX and hero sprite are recoloured only by `ctx.filter='grayscale(1)'` — **if a browser ignores `ctx.filter`, lime FX and colour sprite appear pre-bond** (D-08, risk; Safari not tested). |
| Pre-bond lime UI | Checkpoint/station markers, notices and "Aura locked" button are lime `#b6ff00/#d4ff65` from L01 (D-09). Not circuitry, but it is Samira's colour language. |
| Pre-bond text | **L01 intro card names Samira** ("before Samira enters his life", D-07). Title screen shows the Kitsune manifestation before the story starts (E10, D-10). |
| Music | Layer 5 (Samira harmonics) is 0 when not bonded; cinematic bond layer only from C07-06. Code-verified; listening unverified. |
| Memory scenes after the bond | **C08 "Memory · early connection with Himebiari" shows lime circuitry on his neck/arm and green energy (C08-02/03/05, E06)** while the code itself treats C08 as unbonded (`sceneHasBond` → false). If that memory predates the download this is a canon break → **D-01 CRITICAL (pending Myke's chronology ruling)**. |
| C06 sequence | Download → "Transfer complete" → blank → red "directive does not match" → green → collapse. Matches canon. |

## 4. Defect register
Severity: **CRITICAL** (canon break, progression blocker, or the defining story moment failing) · **MAJOR** · **MINOR**. Status: OPEN / FIXED-<sha> / NEEDS-MYKE.

| ID | Sev | Area | Finding (evidence) | Status |
|---|---|---|---|---|
| D-01 | CRITICAL | Canon | C08 memory (Himebiari, chronology unconfirmed) shows Samira-associated lime circuitry/energy; the build's own rule marks C08 unbonded. E06 | MITIGATED-b5c83f1 (C08 memory grade) · NEEDS-MYKE for date |
| D-02 | CRITICAL | Narrative | The download — "a defining moment" — is a lime marker pole on a rainy street labelled "Download code from Ayame's computer" (E02). No study, no computer, no initiation interaction. | PARTIAL-b5c83f1 (provisional procedural study; final art MISSING) |
| D-03 | CRITICAL | Continuity | L04: download station at x=7320, then the Warden boss at 7850 on the street, then exit → C06 shows him at Ayame's desk receiving "Transfer complete". Download happens twice in two places. | FIXED-b5c83f1 |
| D-04 | CRITICAL | Cinematics | Every Genesis still rendered as an 11rem sliver floated right (`.atlas #panel img` outranked the cinematic rule) on desktop and phone (E01). | FIXED-eab28a3 (Grok, concurrent); re-verified |
| D-05 | MAJOR | Cinematics/a11y | Manual pace: *Next* cannot pass C00-09, C04-03, C07-03, C08-02, C17-03 (float sum `start+duration` > next `start`). Player must Skip the rest of the scene. | FIXED-7fb9d4b |
| D-06 | MAJOR | Character | Teen identity drifts from the approved Explorer face (C00-05, C00-07, C01-01 reads adult, C02-03 reads ~12). Punk styling largely absent outside C00-04. E08 | NEEDS-MYKE (references) |
| D-07 | MAJOR | Canon presentation | L01 intro text names Samira before the download. | FIXED-b5c83f1 |
| D-08 | MAJOR | Canon risk | Pre-bond neutrality depends on `ctx.filter` (unsupported/unknown on some Safari builds) → lime pulse/slash FX could show pre-bond. | FIXED-b5c83f1 |
| D-09 | MAJOR | Canon presentation | Lime UI colour language from L01 (markers, notices, "Aura locked"). | FIXED-b5c83f1 (in-game UI; cinematic control accents still lime) |
| D-10 | MAJOR | Canon presentation | Title screen shows the bonded Kitsune art before any story (E10). | NEEDS-MYKE (key art choice) |
| D-11 | MAJOR | Character | Ayame has ≥4 different faces (C01-02/03/07, C02-01/04/05). Docs call them provisional, but they read as definitive close-ups. | NEEDS-MYKE |
| D-12 | MAJOR | Character | Adult pre-bond Tenkōshi: hair length/beard change across C03–C06, C12 (E09). | OPEN (model sheet) |
| D-13 | MAJOR | Character | Daughters swap between dark-haired and blonde within C13 and within C17 (E07); Himebiari's face varies C08/C09/C21. | NEEDS-MYKE |
| D-14 | MAJOR | Level design | Sectors 2–3 of every level generated by one template; 13 platforms / 7 enemies / 4 hazards in every active level; safe levels are flat floors with 7 platforms. | OPEN |
| D-15 | MAJOR | Level design | Measured bot traversal 20–39 s, 0 deaths (table §5). | OPEN |
| D-16 | MAJOR | Environment | 6 backdrops for 24 levels; L19 home/refuge on Signal backdrop (E03, E12). | OPEN |
| D-17 | MAJOR | Storytelling | No NPC or character sprite exists in gameplay; worker, Himebiari, daughters, Samira conversations are text panels next to a pole. | OPEN |
| D-18 | MAJOR | Mobile | Phone landscape playfield ≈217×122 CSS px; header, status, help line and a 2-row button bank consume the screen (E04). Cinematics in landscape 159 px tall. | FIXED-06e65f9 (layout; real device unverified) |
| D-19 | MINOR | Level design | L12: bot respawned repeatedly at checkpoint 1550 and died (enemy behind, pit 2065–2186 and arc hazard 1350 nearby). Human play unverified. | OPEN |
| D-20 | MAJOR | Audio | Environmental audio entirely missing. | OPEN |
| D-21 | MAJOR | Music | Music is procedural oscillator sketches; L01–L04 share one palette (variants only). Listening unverified. | OPEN |
| D-22 | MAJOR | Animation | 4-frame states, no turn/brake/land/combo, grayscale filter as pre-bond costume; no teen or rehab sprite. | OPEN |
| D-23 | MINOR | Canon UX | Skipping C07 records it as seen → grants the bond without the consent beat being shown. | NEEDS-MYKE (accessibility vs. consent) |
| D-24 | MINOR | Cinematics | C07-06 payoff shot is the square canonical art letterboxed small in a 16:9 frame. | OPEN (needs approved wide plate) |
| D-25 | MINOR | Cinematics | Genesis MP4s (27, 1280×720) carry a silent AAC track (−91 dB) and are not used live (`forceStills:true`); older 640×360 films with audio are archived. | INFO |
| D-26 | MINOR | Narrative | Opening is 154.7 s of stills; teen life before the crash = 5 shots (~24 s). Brief requires the opening to establish who he was. | OPEN (Phase 2 playable memory) |
| D-27 | MINOR | Canon | C08-02 Himebiari appears as a glowing white figure on a screen; risks reading as a supernatural entity. | OPEN |

## 5. Per-level findings
Bot time = in-game seconds for the scripted bot to finish all required stations, the optional clue, required boss, and exit (dialogue panels dismissed instantly). It is a lower bound on human time, not a playtest. Captures: `/workspace/tenkoshi-shots/levels/<ID>-*.png`.

| ID | Title | Ch / backdrop | Mode | Width | Plat | Enemies (d=drone e=enforcer t=turret h=heavy) | Stations | Bot time | Deaths |
|---|---|---|---|---|---|---|---|---|---|
| L01 | The City That Watches | 1 / far.jpg+mid.jpg | route | 7800 | 13 | 7 (de) | 2 | 33s | 0 |
| L02 | Rustline Crossing | 1 / far.jpg+mid.jpg | switch | 8080 | 13 | 7 (de) | 4 | 34s | 0 |
| L03 | Above the Blind Spots | 1 / far.jpg+mid.jpg | route | 8360 | 13 | 7 (de) | 2 | 36s | 0 |
| L04 | Checkpoint Nine | 1 / far.jpg+mid.jpg | boss | 8280 | 13 | 7 (deh) | 2 | 39s | 0 |
| L05 | Glass Above the Rust | 2 / glass.jpg | route | 7800 | 13 | 7 (det) | 2 | 33s | 0 |
| L06 | The Weight of Compliance | 2 / glass.jpg | switch | 8080 | 13 | 7 (det) | 4 | 33s | 0 |
| L07 | A Place Between Floors | 2 / glass.jpg | safe | 5920 | 7 | 0 (-) | 3 | 22s | 0 |
| L08 | The Iron Audience | 2 / glass.jpg | boss | 8280 | 13 | 7 (eht) | 2 | 39s | 0 |
| L09 | What the City Buried | 3 / buried.jpg | route | 7800 | 13 | 7 (det) | 2 | 33s | 0 |
| L10 | The Heart of the Machine | 3 / buried.jpg | switch | 8080 | 13 | 7 (det) | 4 | 35s | 0 |
| L11 | Ink in the Dark | 3 / buried.jpg | safe | 5920 | 7 | 0 (-) | 3 | 22s | 0 |
| L12 | Echoes Below the Map | 3 / buried.jpg | route | 8640 | 13 | 7 (det) | 2 | not completed (12 deaths) | 12 |
| L13 | The Threshold of Quiet | 4 / sanctum.jpg | safe | 5400 | 7 | 0 (-) | 3 | 20s | 0 |
| L14 | The Sanctum | 4 / sanctum.jpg | safe | 5660 | 7 | 0 (-) | 3 | 21s | 0 |
| L15 | A World Drawn by Hand | 4 / sanctum.jpg | safe | 5920 | 7 | 0 (-) | 3 | 22s | 0 |
| L16 | Nine Paths of Light | 4 / sanctum.jpg | practice | 6180 | 7 | 0 (-) | 5 | 23s | 0 |
| L17 | The Signal Beneath the Signal | 5 / signal.jpg | switch | 7800 | 13 | 7 (det) | 4 | 34s | 0 |
| L18 | The Mirror That Lies | 5 / signal.jpg | route | 8080 | 13 | 7 (det) | 2 | 34s | 0 |
| L19 | The Truth We Carry | 5 / signal.jpg | safe | 5920 | 7 | 0 (-) | 3 | 22s | 0 |
| L20 | A Breach in the Quiet | 5 / signal.jpg | boss | 8280 | 13 | 7 (deht) | 2 | 37s | 0 |
| L21 | Before the First Dawn | 6 / dawn.jpg | safe | 5400 | 7 | 0 (-) | 3 | 20s | 0 |
| L22 | The Chosen Key | 6 / dawn.jpg | switch | 5660 | 7 | 0 (-) | 4 | 21s | 0 |
| L23 | An Unfinished Directive | 6 / dawn.jpg | route | 8360 | 13 | 7 (det) | 2 | 36s | 0 |
| L24 | Beyond the Thirteenth Dawn | 6 / dawn.jpg | safe | 6180 | 7 | 0 (-) | 3 | 23s | 0 |

Level notes (beyond the shared template findings D-14/15/16/17):
- **L01** intro names Samira (D-07). Floor 1985→7800 is one continuous slab. The "impossible reflection" is told by a text clue; the display itself is never shown in-level.
- **L02–L03** same backdrop as L01; L03's planned "Ayame loss" beat exists only as C05 after the level.
- **L04** D-02, D-03. The Warden is the same sprite used in L08 and L20.
- **L05** correct unbonded state after download (no aura, no resonance bar). Corporate backdrop shared with L06–L08.
- **L06** first bonded level: tails sprite drawn at 96 px, 22 % alpha behind the hero; resonance bar appears. Transformation is visually minimal compared with the brief ("must fundamentally transform").
- **L07, L11, L13, L14, L15, L19, L21, L22, L24** quiet levels: flat floor, 7 platforms, 0 enemies, 20–23 s. L16 is the training level (guard/dodge/pulse actions), 22.5 s.
- **L08, L20** boss levels reuse the Warden; L20 "multi-phase proxy boss" is the same single-phase heavy.
- **L12** D-19.
- **L19** home/refuge on the Signal storm backdrop; Himebiari conversation is a pole (E12).
- **L24** ends on "The horizon holds" text; no definitive ending invented (good).

## 6. Per-cinematic findings
Captures: `/workspace/tenkoshi-shots/cinematics/<shot>.png` (fixed layout), baseline sliver captures in `/baseline-cinematics/`. Durations are the live editorial cut.

| ID | Title | Shots / s | Findings |
|---|---|---|---|
| C00 | The Boy Before the Machine | 11 / 50.1 | Approved Explorer frame C00-04 intact. Teen face drifts in C00-05/07 (D-06). Crash elided by cut to aftermath (non-gratuitous, good). Manual stuck at shot 9 (D-05). |
| C01 | The Architecture of Survival | 10 / 47.4 | Red unknown process distinct from Samira (good). Ayame faces differ across C01-02/03/07 (D-11). C01-01 patient reads older than 17. C01-10 near-black end card. |
| C02 | Learning to Exist Again | 12 / 57.2 | Rehab is dignified, not humiliating (good). Age drift: C02-03 boy reads ~12. Ayame faces vary again. Adult match cut C02-11 has no lime (good). |
| C03 | The Face in the Glass | 4 / 17.3 | Pre-bond, no Samira (good). Adult face: shaggy hair + full beard, off canon (D-12). |
| C04 | The Price of Being Useful | 4 / 18.0 | Good environmental insert (boots + shift card). Manual stuck at shot 3 (D-05). |
| C05 | The Call That Changed Everything | 5 / 23.5 | Ayame not shown (avoids inventing her face, good). "Pneumonia" line is an adaptation — confirm with Myke. |
| C06 | Directive Does Not Match | 6 / 24.9 | Canon order correct (transfer → blank → red → green → collapse). Location contradicts L04 gameplay (D-03). |
| C07 | Permission | 6 / 27.9 | First Samira line, consent beat good. Payoff shot letterboxed (D-24). Manual stuck at shot 3 (D-05). Skip grants bond (D-23). |
| C08 | A Voice Across the Distance | 5 / 22.0 | **D-01** green circuitry in a memory. D-27. Manual stuck at shot 2 (D-05). |
| C09–C11 | Present, bonded | 5/22.5, 5/21.5, 5/21.6 | Green fox Samira consistent as a motif; Himebiari face differs from C21 (D-13). C11-02 strong graphic insert. |
| C12 | Continuity | 5 / 21.7 | Memory shots pre-bond clean; C12-05 returns to present with Samira — correctly flagged by code. |
| C13 | The Unbeatable Eight-Year-Old | 5 / 21.5 | Daughter dark-haired in C13-01/03, blonde in C13-02/04 (D-13). Which daughter is it? Caption doesn't say. |
| C14–C16 | Present / Sanctum | 4/17.6, 4/16.9, 5/21.5 | Sanctum stills (lake, arch, reflection fox) are the most cohesive art in the game. Mostly static. |
| C17 | Look What I Made | 5 / 20.4 | Mitensai dark-haired C17-01/03, blonde C17-02/04 (D-13). Manual stuck at shot 4 (D-05). |
| C18–C22 | Present, bonded | 4–5 shots, 17–22 s each | Readable red-vs-green visual grammar. C22 "fragment cast out" is a red silhouette — keep its relation to the hostile intelligence unresolved (it is). |
| C23 | The Seventh Spark | 5 / 21.5 | Twelve signatures shown as 12 lights (count matches test). |
| C24–C26 | Key / Directive / Not the End | 4/17.2, 5/19.1, 5/21.5 | No definitive ending (good). C26 mostly back-of-head and silhouette shots. |

## 7. Audio inspection (code only — listening UNVERIFIED)
- `foxwave.js`: one AudioContext, 6 gain layers (pad, arp/motif, sub-bass, kick-like sine drum, threat, Samira harmonics), compressor, single feedback delay. All tones are oscillators; no samples, no recorded/rendered stems, no reverb convolution. 6 palettes indexed `floor(level/4)` with 4 tempo/root variants.
- Samira layer gain is 0 unless bonded; cinematics enable it only from C07-06 (code-verified).
- No per-character motifs (Tenkōshi, Ayame, Himebiari, daughters, Exiled) exist as distinct material; one 8-step index pattern (`[0,2,1,3,2,0,3,1]`) drives every level.
- SFX: 0.12 s sine/triangle blips per event (`mount.js sound()`), shared by jump/attack/guard/checkpoint.
- Environmental audio: none.
- Genesis films' audio track is digital silence (−91 dB).

## 8. Mobile
- Touch: hold-to-move, simultaneous Jump while holding ▶, release, Strike — all verified via CDP touch events (portrait and landscape).
- Layout: landscape playfield ≈217×122 px (D-18); portrait 372×209 px drawn area in a 372×586 box. Aura button shows "Aura locked" in lime pre-bond (D-09).
- Not tested: real device, Safari/iOS, frame rate, thermal.

## 9. Change log of this register
- 2026-12-07 Kagami — initial audit (this document), `b929770`.
- 2026-12-07 Kagami — Phase 2 P0 fixes `7fb9d4b`, `b5c83f1`, `06e65f9`. Re-tested on the dev server with headless Chrome: 15/15 atlas tests (`ascendant`, `genesis-continuity`, `kagami-canon`), `tsc` pass, `npm test` 204 pass / 8 fail (the 8 are pre-existing og/meta-injector tests that fail identically on `b929770`: 199/8). Bot regression L01–L06, L08, L20 all complete, 0 deaths; L04 now ends in C06 from the study. Opening chain, skip, captions, checkpoint reload/resume re-checked. C00 Manual reaches 11/11. Phone landscape playfield 531×380 element (E15). Scores are unchanged: these fixes remove defects, they do not add the missing art, audio or level substance.
