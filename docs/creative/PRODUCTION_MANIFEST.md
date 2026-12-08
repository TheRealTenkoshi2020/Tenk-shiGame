# TENKŌSHI — Production Manifest
Every required asset and its honest status. Statuses (never mixed): **MISSING · PROVISIONAL · PRODUCED · INTEGRATED · VERIFIED · OWNER APPROVED**.
- PRODUCED = file exists, not wired into the live build. INTEGRATED = used by the live build. VERIFIED = Kagami inspected it in the running game at actual resolution and it meets the brief. OWNER APPROVED = Myke approved it.
- A prompt is not an image; an image is not an animation; a screenplay is not a cinematic.
- Baseline: `eab28a3` (audit captures at `adc1cda`). Updated 2026-12-07 by Kagami.

## Characters — reference / model sheets
| Asset | Path | Status | Notes |
|---|---|---|---|
| Adult symbiotic Tenkōshi, full-body canonical art | `public/game/portrait.jpg` (= `public/campaign/assets/canonical-tenkoshi.jpg`, 1536²) | OWNER APPROVED | Do not redesign. Used on title and C07-06. |
| Approved five-occupant Explorer composition | `public/campaign/assets/cinematics/genesis/stills/C00-04.jpg` | OWNER APPROVED (composition) · INTEGRATED | Unchanged in this audit. |
| Teen full-body skater reference | expected `public/game/genesis/references/teen.jpg` | MISSING (in repo) | Owner says approved; file not in repository. |
| Ayame bleach-blonde reference | expected `public/game/genesis/references/ayame-icu.jpg` | MISSING (in repo) | Face must not be invented. |
| Model sheets: teen, rehab, adult pre-bond, adult symbiotic, Ayame, Himebiari, Tsuyumi, Mitensai, Samira manifestations, Exiled | — | MISSING | Brief §10. None exist. |

## Gameplay sprites
| Asset | Path | Status | Notes |
|---|---|---|---|
| Adult hero states idle/run/jump/attack/guard/dodge/hurt (4 frames each, 256²) | `public/game/hero/*` | INTEGRATED · PROVISIONAL | Magenta fringe on run; single punch; no turn/brake/land. |
| Pre-bond adult hero | — | MISSING | Runtime `grayscale(1)` substitute (D-08). |
| Teen Tenkōshi sprite | — | MISSING | Needed for playable prelude. |
| Rehabilitation sprite | — | MISSING | |
| Samira tails/aura FX | `public/game/fx/tails/*` | INTEGRATED · PROVISIONAL | 96 px, 22 % alpha in play. |
| Pulse / slash FX | `public/game/fx/pulse/*`, `fx/slash/*` | INTEGRATED · PROVISIONAL | Lime; pre-bond relies on filter. |
| Echo / impact FX | `public/game/fx/echo/*`, `fx/impact/*` | PRODUCED | Not referenced by runtime. |
| Enemies drone / enforcer / warden | `public/game/enemy/*` | INTEGRATED · PROVISIONAL | Turret reuses drone frames; one boss sprite for 3 bosses. |
| NPC sprites (worker, Himebiari, daughters, others) | — | MISSING | D-17. |
| SVG fallback sprites | `public/campaign/assets/sprites/*.svg` | INTEGRATED (fallback only) · PROVISIONAL | |

## Environments
| Asset | Path | Status | Notes |
|---|---|---|---|
| Chapter backdrops ×6 (far, mid, glass, buried, sanctum, signal, dawn; 2128×912) | `public/game/bg/*.jpg` | INTEGRATED · PROVISIONAL | One per chapter for 4 levels each (D-16). |
| `plate.jpg` | `public/game/bg/plate.jpg` | PRODUCED | Only referenced by legacy `src/game/levels.ts`. |
| Per-level far/mid/fore SVG ×72 | `public/campaign/assets/backgrounds/*.svg` | far: INTEGRATED (fallback only) · mid: INTEGRATED at 22 % alpha · fore: PRODUCED (preloaded, never drawn) · all PROVISIONAL | |
| Procedural district props / surfaces | `src/game/atlas/ascendant-render.js` | INTEGRATED · PROVISIONAL | Gradient bars. |
| Per-sector painted art (≥72 sectors) | — | MISSING | |
| Ayame's study interior (gameplay) | `drawInterior` in `src/game/atlas/ascendant-render.js` (L04 end, x 7970–8840) | INTEGRATED · PROVISIONAL (procedural) | Painted interior MISSING. No green before download. |
| Skate park (gameplay) | — | MISSING | P1-1. |

## Cinematics
| Asset | Path | Status | Notes |
|---|---|---|---|
| Genesis shot stills ×147 (C00–C26) | `public/campaign/assets/cinematics/genesis/stills/` | INTEGRATED (live player) · PROVISIONAL | Inspected in-player 147/147. Not VERIFIED: identity drift D-06/11/12/13, D-01 in C08. C00-04 composition owner approved. |
| Genesis films C00–C26 (1280×720 H.264, silent AAC) | `…/genesis/video/` | PRODUCED | Not used live (`forceStills:true`). Slow moves over stills, not animation. |
| Earlier films C00–C26 (640×360, with audio) | `…/cinematics/video/` | PRODUCED (archived fallback) | Must not be deleted. |
| Genesis captions ×27 VTT | `…/genesis/captions/` | PRODUCED | Live captions come from script data. |
| Continuity SVG inserts ×22 | `public/game/genesis/continuity/` | INTEGRATED (fallbacks) | |
| Animated character footage | — | MISSING | |
| Voice | — | MISSING | |

## Music (Project Foxwave) — listening UNVERIFIED for all rows
| Asset | Path | Status | Notes |
|---|---|---|---|
| 24 procedural level arrangements (oscillators) | `src/game/atlas/foxwave.js` | INTEGRATED · PROVISIONAL | 6 palettes × 4 variants. |
| Recorded/rendered stems, 24 level tracks | — | MISSING | |
| Character motifs (Tenkōshi, Samira, Ayame, Himebiari, Tsuyumi, Mitensai, Exiled) | — | MISSING | Samira "layer" exists as gated harmonics, not a motif. |

## Audio — SFX / ambience
| Asset | Status | Notes |
|---|---|---|
| Event SFX (oscillator blips) | INTEGRATED · PROVISIONAL | `mount.js sound()` |
| Ambience (rain, footsteps, room tone, machinery, wind, water, reverb) | MISSING | D-20 |

## Data / story
| Asset | Path | Status |
|---|---|---|
| 24 levels (IDs stable) | `src/game/atlas/levels.js` + `ascendant-story.js` | INTEGRATED · PROVISIONAL (template geometry) |
| 27 scene scripts / 147 shot specs | `genesis-scenes.json`, `genesis-script.js`, `genesis-director.js` | INTEGRATED |
| Bond progression rules | `samira-progression.js` | INTEGRATED · VERIFIED (tests + bot: L04 → C06, L05 → C07, gallery read-only) |
