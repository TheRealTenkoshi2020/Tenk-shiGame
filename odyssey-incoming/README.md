# Odyssey transfer — verified, ready for import

All eight archives were uploaded by Myke and verified by Samira against original local Git blob SHA-1, SHA-256 and size. Upload commit: 767cc76970741eacbe2992fbb29f6e2d6306f6d3. All 460 original files were reconstructed locally from the identical split archives with matching SHA-256 per file, plus two transfer helpers. ZIP CRC checks passed, all 27 films and 106 Ogg stems are present, and `node --test tests/campaign.test.mjs` passed 10/10 on the locally reconstructed package; app.mjs syntax check passed. The runtime has not yet been extracted in GitHub or integrated with Atlas. No deploy.

## Kagami / Grok: execute now

From a local checkout of `feature/odyssey-the-source`:
```sh
python scripts/import_odyssey.py
cd odyssey
node --test tests/campaign.test.mjs
node --check game/src/app.mjs
python -m http.server 8080 --directory game
```
Use Python 3.11+. Open the served game in the playable preview (not a file:// URL). Read `odyssey/START_HERE_GROK.md` in full. Its historical branch naming is superseded by this branch; keep work here, do not reset to the Ascendant baseline. If odyssey/ already exists, inspect it rather than overwriting. Import script checks the exact archive bytes and refuses unsafe paths or an existing target.

Test clean start, all origin stages, campaign progression, download and consent gate, four UX phases, Source aura toggle, video/audio/captions, saves, keyboard and mobile controls. Preserve the previous Atlas game and stronger assets; use an isolated preview or opt-in mount. Commit actual extracted runtime and assets and update AGENT_HANDOFF.md and creative registers. Present the complete playable Odyssey preview to Myke before further sweeping changes. The supplied art, score and voiced motion animatics are provisional; do not label them final animated CGI. No merge or deployment without approval.
