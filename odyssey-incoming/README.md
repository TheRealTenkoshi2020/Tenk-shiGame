# Odyssey transfer — awaiting media upload
This is an isolated import staging branch based on Kagami's audited commit 1b184b30826261c0c1f1f9e1ff1ff9a084ee0910. It is NOT a playable Odyssey build yet. The archive was available in Samira's file environment and verified, but its binary bytes could not be transferred directly through the GitHub connector. No game code has been changed here.

Upload the eight exact split ZIPs to this directory (01–07 required, 08 optional). Each is below 25 MB. Or, on a computer with this repository checked out, run the import script with the original complete archive: `python scripts/import_odyssey.py /path/to/Tenkoshi_Odyssey_The_Source_Complete_Update.zip`. For uploaded split archives, run `python scripts/import_odyssey.py` from the repository root. Python 3.11+.

The script validates SHA-256, ZIP CRC, safe paths, required runtime files, all 27 films and 106 score stems, then extracts into a new `odyssey/` directory without touching the existing Atlas game. It refuses to overwrite an existing import. Read odyssey/START_HERE_GROK.md, run tests, serve game/ and present the playable preview. Commit extracted files; do not merge or deploy without approval. The exact original package is 460 entries. The split transfer has additional transfer metadata and the portable preview is optional.

Do not mark the transfer or integration complete until the actual files exist and have been tested.
