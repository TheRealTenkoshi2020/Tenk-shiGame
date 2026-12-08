# TENKŌSHI — Production Backlog
Owner: Kagami (creative QA). Source of every item: `QUALITY_REGISTER.md` defect IDs. Ordered by priority; work top-down. Each item states its acceptance evidence. _PROPOSAL_ = new adaptation awaiting Myke.

Status vocabulary: TODO · IN PROGRESS · DONE-<sha> (implemented + tested by the stated method) · BLOCKED (reason) · NEEDS-MYKE.

## P0 — canon, defining-moment and blocker fixes (small, verifiable)
| # | Item | Defects | Acceptance | Status |
|---|---|---|---|---|
| P0-1 | Cinematic stills full-frame on all viewports | D-04 | Desktop/phone/landscape captures show whole frame, `object-fit: contain` | DONE-eab28a3 (Grok); re-verified by Kagami |
| P0-2 | Manual pace can reach every shot | D-05 | Unit test: `shotAt(scene, shot.start)` resolves to that shot for all 147; browser: Next reaches last shot of C00/C04/C07/C08/C17 | DONE-7fb9d4b (test + browser C00 11/11) |
| P0-3 | L04 causal order: Warden first, then Ayame's study, then the player-initiated download, which ends the level directly into C06 | D-02, D-03 | Station after the heavy; download unavailable while the Warden is up; download dialogue → C06 with no extra walk; bot completes L04 → C06; progression tests pass | DONE-b5c83f1 |
| P0-4 | Remove Samira's name from pre-download text | D-07 | Programmatic walk of L01–L04 + C00–C06 strings finds no "Samira" outside author notes | DONE-b5c83f1 |
| P0-5 | Pre-bond neutrality without `ctx.filter` | D-08 | Pre-bond pulse/slash drawn procedurally in neutral steel/red; no lime asset drawn when `!w.bonded` | DONE-b5c83f1 |
| P0-6 | Pre-bond UI colour language neutral (lime only after bond) | D-09 | L01–L05 captures show no lime markers/notices/buttons; L06+ unchanged | DONE-b5c83f1 (cinematic control accents still lime) |
| P0-7 | Memory-scene safety tone for C08 until Myke rules on chronology | D-01 | C08 shots render with a memory grade that removes the green hue; reversible flag in data | DONE-b5c83f1 / NEEDS-MYKE |
| P0-8 | Mobile landscape playfield | D-18 | 844×390 capture: canvas ≥ 60 % of viewport height, controls in side columns, multi-touch still works | DONE-06e65f9 (real device unverified) |

## P1 — reference-quality opening (teen → accident → Ayame → reconstruction → rehab → Neo-Elysium)
| # | Item | Defects | Acceptance | Status |
|---|---|---|---|---|
| P1-1 | **Playable skate-park memory (L00 prelude, _PROPOSAL_)** before C00: teenage Tenkōshi, no mesh, no combat; ollie/grind/landing beats; friends calling from the Explorer; ends by walking to the car → C00 picks up at C00-03. Must not change the 24 level IDs or saves. | D-26 | Plays from Begin on a new campaign, skippable, accessible (no fail state), never shows Samira/lime; bot can complete; existing tests pass | TODO |
| P1-2 | Teen sprite set (idle/push/ride/ollie/land/walk) derived from the approved Explorer face/full-body skater reference | D-06, D-22 | Model sheet approved by Myke first; then sheet + in-game capture at 1× | NEEDS-MYKE (reference) |
| P1-3 | Playable rehabilitation memory (parallel bars, board on the wall, "one step") between C02 shots, no fail state, assist alternative | D-26 | Scene playable and skippable; dignified framing | TODO |
| P1-4 | Ayame's study as a real interior sector in L04 (desk, CRT, notebooks, her chair), using existing C06 still language | D-02 | In-game capture of the study; download is an interaction at the desk | PARTIAL-b5c83f1 (procedural PROVISIONAL room; painted interior MISSING) |
| P1-5 | Teen/rehab/adult-pre-bond/Ayame model sheets (front, ¾, side, rear, face, expressions, palette) | D-06, D-11, D-12 | Sheets in `docs/creative/model-sheets/`, Myke-approved before any new character footage | NEEDS-MYKE |
| P1-6 | Replace drifting teen stills C00-05/C00-07/C01-01/C02-03 and adult pre-bond C03–C06 faces with sheet-consistent stills | D-06, D-12 | Side-by-side vs approved references | BLOCKED (P1-5) |
| P1-7 | L01 rebuilt as the Neo-Elysium reference slice: 4 hand-authored sectors, a visible worker NPC, the display showing his face in-world, alternate route, 2+ encounter shapes | D-14..17 | Measured human-like playtime ≥ 6 min, captures per sector, no template-stamped geometry | TODO |
| P1-8 | Visible NPC/dialogue presence (speaker sprite or portrait plate beside the dialogue panel) | D-17 | Captures show the speaker in the world | TODO |

## P2 — systems the reference slice needs
| # | Item | Defects | Acceptance |
|---|---|---|---|
| P2-1 | Dedicated pre-bond adult sprite (inert/red circuitry) instead of `grayscale(1)` | D-08, D-22 | Sheet + 1× captures |
| P2-2 | Animation controller states: turn, brake, jump anticipation/land, 3-hit combo with active-frame hit events | D-22 | Tests on frame/active-frame sync; captures |
| P2-3 | Ambience bus: rain, footsteps synced to run cadence, room tone, machinery | D-20 | Code + **Myke listening test** |
| P2-4 | Foxwave: per-character motifs; Tenkōshi motif alone pre-bond; Samira motif enters at C07-06 and interlocks after | D-21 | **Myke listening test**; A/B renders |
| P2-5 | Per-level backdrops (at minimum per level, ideally per sector); L19 refuge interior | D-16 | Captures per sector |
| P2-6 | Bosses with phases and distinct silhouettes (L04, L08, L20) | D-14 | Playtest |

## P3 — apply the standard to the remaining campaign
L02–L24 and C08–C26, only after Myke approves the P1 reference slice. Do not stamp L01's tiles or enemies onto other levels.

## Decisions only Myke can make (block the marked items)
1. Chronology of C08 (Himebiari's early connection): before or after the download? (D-01)
2. Approved teen full-body / face reference file and Ayame reference (the files expected at `public/game/genesis/references/teen.jpg`, `ayame-icu.jpg` are absent). (D-06, D-11)
3. Daughters' and Himebiari's canonical hair/face references; which daughter is in C13. (D-13)
4. Title key art before the bond: keep the bonded Kitsune art, or a neutral pre-bond key art? (D-10)
5. Skip vs consent: should skipping C07 still grant the bond? (D-23)
6. Whether a playable skate-park prelude (P1-1) and rehab memory (P1-3) are approved adaptations, and whether the "pneumonia" and "thrown far away" lines are canon.
