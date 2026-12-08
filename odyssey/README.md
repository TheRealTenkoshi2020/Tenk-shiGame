# TENKŌSHI — ODYSSEY / THE SOURCE

Consolidated development expansion for Myke and Kagami. Baseline audited: `TheRealTenkoshi2020/Tenk-shiGame`, branch `feature/ascendant-quality-overhaul`, commit `1b184b30826261c0c1f1f9e1ff1ff9a084ee0910`. This archive does not modify or deploy the repository. Read `START_HERE_GROK.md` first.

## Play
Extract the **entire archive**. For the portable build, open `PLAY_ODYSSEY.html` in a compatible desktop browser, leaving the adjacent `game` folder in place. Its artwork and music are embedded; films are loaded from `game/assets/films/`. A browser that blocks local files may fall back to captions/stills. The preferred modular version is `game/index.html`, served through a normal static HTTP server (for example, from `game`: `python -m http.server 8080`; open `http://localhost:8080/`). Grok should use its own permitted interactive preview environment. The modular game requires no npm install or external service. It uses a separate Odyssey save key; it does not import or overwrite the Atlas campaign save.

Controls: A/D or arrows, Space jump/ollie, J attack, L guard, E neural pulse, Shift dash, F interact, Q toggle Source aura (after consent), X accessible training assist when enabled, Escape pause. Touch controls are provided. Room checkpoints save at transitions; current room can be restarted. Settings include music, ambience, film volume, reduced motion and assist. Manual cinematic pace is shot-by-shot with Back/Next, Pause and Skip.

## Contents
- `game/`: playable ES-module runtime, 29 stages, 116 rooms, 27 cinematics, 147 shot descriptions, original rendered score stems, artwork and 27 narrated/dialogue MP4 animatics.
- `PLAY_ODYSSEY.html`: portable build; full folder still required for video.
- `reference/`: recovered earlier story and level bibles. **Latest owner canon and the Odyssey runtime override contradictory historical drafts.** The legacy bibles are reference only.
- `docs/`: stage/asset manifest, UX/canon contract, audiovisual production and integration directives, verification evidence.
- `media/captions/`: 27 WebVTT files matching the new films; the game also renders synchronized captions from scenes.json.
- `media/FILM_MANIFEST.json`: measured encoded video properties and spoken line counts.
- `tests/`: Node tests and reproducible browser smoke checks.
- `tools/`: build scripts; do not regenerate campaign/art from older generator scripts over the finalized runtime JSON. The latest authoritative runtime files are already built. `build_films.py` can rebuild temporary films, `build_standalone.py` can rebuild the portable wrapper.

## Production truth
This is an executable, campaign-wide development foundation, not a finished AAA game. Room art and articulated sprites are provisional procedural illustrations. The films are real H.264/AAC media with temporary synthesized character dialogue, original music, environmental effects, and moving camera over stills/cutaways. They are **not fully animated CGI performances**. The original 147 shot scripts remain available for finished video production. No invented final character identities, music listening score, full human playtime, physical mobile verification, or visual quality approval is claimed. See `docs/PRODUCTION_STATUS.md`.
