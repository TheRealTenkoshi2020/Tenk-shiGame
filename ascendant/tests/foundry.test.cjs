const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),T=require('three');
// The browser utility attaches to THREE, so use the same global interface in tests.
global.THREE=T;vm.runInThisContext(fs.readFileSync(path.join(__dirname,'../vendor/BufferGeometryUtils-r128.js'),'utf8'));
const W={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../src/foundry-environment.js'),'utf8'),{WorldRebirth:W,console,crypto});
const json=name=>JSON.parse(fs.readFileSync(path.join(__dirname,'../assets/foundry-01',name+'.json'),'utf8'));
test('all curated GLBs retain original audited bytes; every placement has a known status, collision policy and asset',()=>{
  const catalog=json('catalog'),placements=json('placements'),audit=JSON.parse(fs.readFileSync(path.join(__dirname,'../docs/FOUNDRY_01_ASSET_AUDIT.json'),'utf8')),assets=new Map(catalog.assets.map(a=>[a.id,a])),ids=new Set();
  assert.equal(catalog.assets.length,55);assert.equal(audit.layoutCount,3);let integrated=0;
  for(const a of catalog.assets)if(a.status==='integrated-working-art'){integrated++;const bytes=fs.readFileSync(path.join(__dirname,'../assets/foundry-01',a.file));assert.equal(bytes.length,a.bytes);assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),a.sha256);}
  assert.equal(integrated,26);
  for(const entries of Object.values(placements.chapters))for(const p of entries){assert.ok(assets.has(p.asset));assert.equal(assets.get(p.asset).status,'integrated-working-art');assert.ok(['solid','camera','none'].includes(p.collision));assert.equal(ids.has(p.id),false);ids.add(p.id);assert.equal(p.position.length,3);assert.ok(p.position.every(Number.isFinite));}
  assert.equal(ids.size,39);
});
test('normal and UV preparation preserves box corners, dimensions and triangle count',()=>{
  const source=new T.BoxGeometry(2,3,4);source.deleteAttribute('normal');source.deleteAttribute('uv');const result=W.prepareFoundryGeometry(T,source);
  assert.equal(result.attributes.position.count,36);assert.equal(result.attributes.uv.count,36);assert.deepEqual(result.boundingBox.getSize(new T.Vector3()).toArray(),[2,3,4]);
  for(let i=0;i<36;i++){const n=new T.Vector3().fromBufferAttribute(result.attributes.normal,i);assert.ok(Math.abs(n.length()-1)<1e-6);assert.ok([n.x,n.y,n.z].filter(v=>Math.abs(v)>.01).length===1);assert.ok(Number.isFinite(result.attributes.uv.getX(i)));}
  assert.equal(source.attributes.uv,undefined);result.dispose();source.dispose();
});
test('collision respects actual pad top, rotated bounds and suspended camera-only services',()=>{
  const a=json('catalog').assets.find(a=>a.id==='manual_pad'),box=W.foundryBox(T,a.bounds_m,{id:'pad',position:[7,0,10],collision:'solid'});
  assert.equal(box.topY,.3225);assert.equal(box.minX,5.48);assert.equal(box.maxZ,11.02);assert.equal(box.cameraOnly,false);
  const b=W.foundryBox(T,[[-2,0,-.2],[2,.5,.2]],{id:'pipe',position:[0,3,-5],yaw:90,collision:'camera'});
  assert.ok(Math.abs(b.minX+.2)<1e-6);assert.equal(b.topY,3.5);assert.equal(b.minY,3);assert.equal(b.cameraOnly,true);
});
test('imported flat-shading flag is cleared so prepared curved normals reach the shader',async()=>{
  const e=new W.FoundryEnvironment(T),group=new T.Group(),template=new T.Group(),source=new T.MeshStandardMaterial({flatShading:true});source.name='fixture';template.add(new T.Mesh(new T.BoxGeometry().toNonIndexed(),source));template.updateMatrixWorld(true);
  e.catalog=async()=>({catalog:{assets:[{id:'fixture'}]},placements:{chapters:{P01:[{id:'fixture',asset:'fixture',position:[0,0,0],collision:'none'}]}}});e.load=async()=>template;await e.enter('P01',{group,colliders:[]});
  assert.equal(e.status().status,'ready');const materials=[];group.traverse(o=>{if(o.isMesh)materials.push(o.material);});assert.equal(materials.length,1);assert.equal(materials[0].flatShading,false);assert.equal(source.flatShading,true);
});
test('late GLB delivery cannot attach props or collision to a chapter that has been left',async()=>{
  let resolve;const loading=new Promise(r=>resolve=r),e=new W.FoundryEnvironment(T),group=new T.Group(),colliders=[];
  e.catalog=async()=>({catalog:{assets:[{id:'late'}]},placements:{chapters:{P01:[{id:'late',asset:'late',position:[0,0,0],collision:'solid'}]}}});e.load=()=>loading;
  const entering=e.enter('P01',{group,colliders});await new Promise(r=>setImmediate(r));e.clear();resolve(new T.Group());await entering;assert.equal(group.children.length,0);assert.equal(colliders.length,0);assert.equal(e.status().status,'idle');
});
test('missing model leaves an existing functional fallback and its collider intact',async()=>{
  const e=new W.FoundryEnvironment(T),group=new T.Group(),fallback=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial()),collider={minX:0,maxX:1};group.add(fallback);fallback.userData.foundryReplacement='terminal';const colliders=[collider];
  e.catalog=async()=>({catalog:{assets:[{id:'bad'}]},placements:{chapters:{P05:[{id:'bad',asset:'bad',position:[0,0,0],collision:'solid',replace:'terminal'}]}}});e.load=async()=>{throw Error('missing model');};await e.enter('P05',{group,colliders});
  assert.equal(fallback.visible,true);assert.equal(colliders.length,1);assert.equal(colliders[0],collider);assert.equal(e.status().status,'partial');assert.equal(e.status().failures.length,1);
});
