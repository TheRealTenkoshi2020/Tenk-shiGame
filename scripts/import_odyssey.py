#!/usr/bin/env python3
"""Verify and extract the exact Odyssey handoff; does not deploy or modify old game."""
import hashlib, json, pathlib, sys, zipfile, stat, tempfile, shutil
root = pathlib.Path(__file__).resolve().parents[1]
manifest = json.loads((root / "odyssey-incoming/transfer-manifest.json").read_text())
source = pathlib.Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root/"odyssey-incoming"
target = root/"odyssey"
if target.exists():
    raise SystemExit("odyssey/ already exists; inspect or move it before importing.")
if source.is_file():
    spec=manifest["full"]
    archives=[(source,spec)]
else:
    full=source/manifest["full"]["name"]
    archives=[(full,manifest["full"])] if full.exists() else [(source/s["name"],s) for s in manifest["parts"] if not s["name"].startswith("Odyssey_08") or (source/s["name"]).exists()]
for p,s in archives:
    if not p.is_file(): raise SystemExit(f"Missing: {p}")
    with p.open("rb") as f: digest=hashlib.file_digest(f,"sha256").hexdigest()
    if digest!=s["sha256"]: raise SystemExit(f"SHA-256 mismatch: {p}")
with tempfile.TemporaryDirectory(dir=root,prefix=".odyssey-import-") as tmp:
    stage=pathlib.Path(tmp)/"game-package"
    stage.mkdir()
    for p,s in archives:
        with zipfile.ZipFile(p) as z:
            if len(z.infolist())!=s["entries"]: raise SystemExit(f"Entry count mismatch: {p}")
            bad=z.testzip()
            if bad: raise SystemExit(f"CRC mismatch: {bad}")
            for m in z.infolist():
                rel=pathlib.PurePosixPath(m.filename)
                if rel.is_absolute() or ".." in rel.parts or "\\" in m.filename or ":" in m.filename or stat.S_ISLNK(m.external_attr >> 16): raise SystemExit(f"Unsafe path: {m.filename}")
                out=stage.joinpath(*rel.parts)
                if m.is_dir(): out.mkdir(parents=True,exist_ok=True);continue
                data=z.read(m)
                if out.exists() and out.read_bytes()!=data: raise SystemExit(f"Conflicting entry: {m.filename}")
                out.parent.mkdir(parents=True,exist_ok=True);out.write_bytes(data)
    for name in ["START_HERE_GROK.md","game/index.html","game/src/app.mjs","tests/campaign.test.mjs"]:
        if not (stage/name).is_file(): raise SystemExit(f"Required file missing: {name}")
    if len(list((stage/"game/assets/films").glob("*.mp4")))!=27: raise SystemExit("Expected 27 films")
    if len(list((stage/"game/assets/score").glob("*.ogg")))!=106: raise SystemExit("Expected 106 score stems")
    shutil.move(str(stage),str(target))
print("Verified Odyssey extracted to",target)
print("Run: cd odyssey && node --test tests/campaign.test.mjs")
print("Then serve game/ locally and verify the playable build before integration.")
