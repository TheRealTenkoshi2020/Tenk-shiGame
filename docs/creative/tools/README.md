# Kagami audit harness
Playwright scripts used for the 2026-12-07 audit. They assume: repo at `/workspace/tenkoshi`, `npx vite dev --port 8137`, Chrome at `/usr/bin/google-chrome`, output under `/workspace/tenkoshi-shots`. Adjust paths for another machine.
- `audit.mjs ui|levels|cin` — title/opening/resume checks, per-level sector captures, every cinematic shot.
- `bot.mjs 0,1,2` — scripted traversal per level index; reports in-game seconds and deaths (lower bound, not a playtest).
- `recap.mjs C00,C07` — re-capture chosen scenes shot by shot (verifies Manual pace).
- `touch.mjs` — CDP multi-touch test. `verify-cin.mjs` — cinematic layout per viewport. `montage.py` — contact sheets.
The game exposes `window.__atlas` only with `?test=1`.
