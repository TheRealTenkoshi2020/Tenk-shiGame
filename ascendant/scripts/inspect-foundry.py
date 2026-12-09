"""Read-only structural audit of the supplied pack; never executes its builders.
Usage: python scripts/inspect-foundry.py EXTRACTED_PACKAGE OUTPUT.json
"""
import hashlib, json, pathlib, struct, sys
import numpy as np

root = pathlib.Path(sys.argv[1]).resolve()
manifest = json.loads((root / 'manifest.json').read_text())
component = {5120: 'i1', 5121: 'u1', 5122: '<i2', 5123: '<u2', 5125: '<u4', 5126: '<f4'}
width = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}

def inspect(path, expected=None):
    raw = path.read_bytes()
    magic, version, length = struct.unpack_from('<III', raw)
    assert (magic, version, length) == (0x46546c67, 2, len(raw)), path
    chunks, offset = {}, 12
    while offset < len(raw):
        size, kind = struct.unpack_from('<II', raw, offset)
        assert size % 4 == 0 and offset + 8 + size <= len(raw), path
        chunks[kind] = raw[offset+8:offset+8+size]
        offset += 8 + size
    g = json.loads(chunks[0x4e4f534a]); binary = chunks[0x004e4942]
    assert len(g['buffers']) == 1 and 'uri' not in g['buffers'][0], path
    assert not g.get('images') and not g.get('extensionsRequired'), path
    for material in g.get('materials',[]):
        pbr = material.get('pbrMetallicRoughness',{})
        color = pbr.get('baseColorFactor',[1,1,1,1])
        assert len(color) == 4 and np.isfinite(color).all() and all(0 <= v <= 1 for v in color), path
        for name in ['roughnessFactor','metallicFactor']:
            value = pbr.get(name,1)
            assert np.isfinite(value) and 0 <= value <= 1, path
        assert np.isfinite(material.get('emissiveFactor',[0,0,0])).all(), path
    if expected: assert {m['name'] for m in g['materials']} == set(expected['materials']), path
    def accessor(i):
        a = g['accessors'][i]; v = g['bufferViews'][a['bufferView']]
        assert not a.get('sparse') and v.get('buffer', 0) == 0, path
        dtype = np.dtype(component[a['componentType']]); n = width[a['type']]
        stride = v.get('byteStride', dtype.itemsize*n)
        start = v.get('byteOffset', 0)+a.get('byteOffset', 0)
        assert start + (a['count']-1)*stride + n*dtype.itemsize <= v.get('byteOffset', 0)+v['byteLength'] <= len(binary), path
        return np.ndarray((a['count'], n), dtype=dtype, buffer=binary, offset=start, strides=(stride,dtype.itemsize)).copy()
    count, degenerates, missing_normals, missing_uvs = 0, 0, 0, 0
    mesh_bounds = []
    for mesh in g['meshes']:
        positions = []
        for p in mesh['primitives']:
            assert p.get('mode',4) == 4, path
            a = p['attributes']; pos = accessor(a['POSITION']); idx = accessor(p['indices']).ravel()
            assert np.isfinite(pos).all() and len(idx) % 3 == 0 and idx.min() >= 0 and idx.max() < len(pos), path
            tri = pos[idx.reshape(-1,3)]
            area = np.linalg.norm(np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]),axis=1)
            degenerates += int((area < 1e-11).sum()); count += len(idx)//3
            missing_normals += 'NORMAL' not in a; missing_uvs += 'TEXCOORD_0' not in a
            positions.append(pos)
        pts = np.concatenate(positions); mesh_bounds.append((pts.min(axis=0),pts.max(axis=0)))
    points = []
    def visit(i, parent):
        n = g['nodes'][i]
        if 'matrix' in n: local = np.array(n['matrix']).reshape(4,4).T
        else:
            x,y,z,w = n.get('rotation',[0,0,0,1]); local = np.eye(4)
            local[:3,:3] = np.array([[1-2*y*y-2*z*z,2*x*y-2*z*w,2*x*z+2*y*w],[2*x*y+2*z*w,1-2*x*x-2*z*z,2*y*z-2*x*w],[2*x*z-2*y*w,2*y*z+2*x*w,1-2*x*x-2*y*y]]) @ np.diag(n.get('scale',[1,1,1]))
            local[:3,3] = n.get('translation',[0,0,0])
        matrix = parent @ local
        if 'mesh' in n:
            lo,hi = mesh_bounds[n['mesh']]
            for x in [lo[0],hi[0]]:
                for y in [lo[1],hi[1]]:
                    for z in [lo[2],hi[2]]: points.append((matrix @ [x,y,z,1])[:3])
        for child in n.get('children',[]): visit(child,matrix)
    for i in g['scenes'][g.get('scene',0)]['nodes']: visit(i,np.eye(4))
    points = np.array(points); bounds = np.array([points.min(axis=0),points.max(axis=0)])
    assert np.isfinite(bounds).all() and np.all(bounds[1]>bounds[0]), path
    if expected:
        assert count == expected['triangles'] and len(raw) == expected['bytes'], path
        assert np.allclose(bounds,expected['bounds_m'],atol=.00006), (path,bounds)
    return dict(id=path.stem,bytes=len(raw),sha256=hashlib.sha256(raw).hexdigest(),triangles=count,bounds_m=bounds.round(6).tolist(),primitives=sum(len(m['primitives']) for m in g['meshes']),missingNormals=missing_normals,missingUVs=missing_uvs,degenerateTriangles=degenerates,skins=len(g.get('skins',[])),animations=len(g.get('animations',[])),externalResources=False,structuralValidation='passed')

assets = [inspect(root/a['file'],a) for a in manifest['assets']]
layouts = [inspect(p) for p in sorted((root/'layouts').glob('*.glb'))]
report = dict(package=manifest['pack'],audit='GLB headers/chunks/accessor ranges/finite vertices/index ranges/triangle counts/bounds/material structure; no author scripts executed',assets=assets,layouts=layouts,assetCount=len(assets),layoutCount=len(layouts),assetBytes=sum(a['bytes'] for a in assets),assetTriangles=sum(a['triangles'] for a in assets),limitations=['No normals or UVs supplied; runtime preparation required','No collision meshes, skins, animations or textures supplied','Structural validation is separate from gameplay and visual acceptance'])
pathlib.Path(sys.argv[2]).write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({k:v for k,v in report.items() if k not in ['assets','layouts']},indent=2))
