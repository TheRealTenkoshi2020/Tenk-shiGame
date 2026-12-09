# Odyssey production media — first vertical slice

Owner directive: no unauthorized placeholders. This branch adds a functional **technical candidate staging gate**, not replacement films. Grok Build integrates validated actual assets; Kagami independently watches/listens/tests; Myke approves. Do not merge until reviewed. Existing films remain rejected provisional material. Samira confirmed the original 27 films via local ffprobe: 768×432, 15 FPS, mono, 609.335 s total. Connected Runway workspace has no enabled video generation or expressive speech generation, so actual production is blocked on a suitable generation/recording/rendering capability. No purchase or generation was initiated.

## C00 first, then C01/C02

Use the approved teen and Explorer assets referenced by C00 in game/src/scenes.json. Preserve shot identity and exact dialogue; changes to story or dialogue require owner review and an updated canonical scene. Production footage must have actual character/environment movement and expressive licensed performances; no pan-and-zoom stills or eSpeak. Use the supplied shot actions and reference art, not invented character faces. C00's 11 shots and seven spoken lines are the first benchmark. Keep five occupants, teen centered in rear, period-correct Explorer, no early Samira imagery, and non-graphic crash/aftermath. Continue to C01/C02 only after approval.

## Actual tool

From odyssey/ with Node and FFmpeg/ffprobe installed:

    node --test tests/production-film-gate.test.mjs
    node tools/prepare-production-film.mjs C00 /path/to/final-render.mp4 /path/to/edit.json /path/to/new-candidate-dir

Edit JSON contains sceneId, provenance, voiceProvenance, rightsConfirmed, and shots in canonical order. Each shot has id, start, end; spoken shots additionally require speaker, spokenLine, cueStart, cueEnd. Use the real edit's measured seconds, not the original timing by assumption. The technical minimum proposed for this slice is H.264/yuv420p 16:9 720p or better, 24 fps or better, stereo AAC at 44.1 kHz or better; target 1080p, high-quality sound. These thresholds are necessary technical checks, not artistic approval. The tool rejects unchanged original, timing gaps, altered dialogue, missing shot, missing rights attestation and known placeholder method declarations. It decodes both full streams using FFmpeg, stages an exact copy, updated scene metadata, timed VTT, manifest entry and technical report. It does not overwrite existing films or certify that attested rights, motion or voice quality are true.

Grok Build: after technical staging, integrate candidate in a separate preview branch, apply scene and manifest entries, update captions and make player display precise captionStart/captionEnd when supplied, refresh asset and file manifests, and verify served modular runtime; rebuild/fix standalone wrapper as needed. Preserve original rollback and progression. Kagami must actually watch and listen and record evidence. Myke accepts or rejects the film. Only then proceed to further shots/scenes. Do not deploy. 
