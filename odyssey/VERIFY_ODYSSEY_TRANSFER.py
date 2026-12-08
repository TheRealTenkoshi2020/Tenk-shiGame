#!/usr/bin/env python3
"""Verify original Odyssey release files after extracting all transfer ZIPs."""
from pathlib import Path
import hashlib, json, sys
root=Path(__file__).resolve().parent
manifest=json.loads((root/'FILE_MANIFEST.json').read_text(encoding='utf-8'))
missing=[]; corrupt=[]; passed=0; optional=[]
for item in manifest:
    p=root/item['path']
    if not p.is_file():
        (optional if item['path']=='PLAY_ODYSSEY.html' else missing).append(item['path']); continue
    if p.stat().st_size!=item['bytes'] or hashlib.sha256(p.read_bytes()).hexdigest()!=item['sha256']:
        corrupt.append(item['path'])
    else: passed+=1
print(f'Verified {passed}/{len(manifest)} original manifest records.')
for label,items in [('Missing required',missing),('Invalid',corrupt),('Optional missing',optional)]:
    for name in items: print(f'{label}: {name}')
if missing or corrupt: sys.exit(1)
print('Required runtime package verified. Original manifest does not hash itself.')
