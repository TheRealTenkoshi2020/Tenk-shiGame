(function(W){
  'use strict';
  // A separate static-environment pipeline. Character validation/rigs remain independent.
  function prepareFoundryGeometry(T,source){
    const g=source.index?source.toNonIndexed():source.clone();
    g.computeVertexNormals();
    const p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2),faces=[],corners=new Map();
    const key=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*1e5)).join('/');
    for(let i=0;i<p.count;i+=3){
      const normal=new T.Vector3(n.getX(i),n.getY(i),n.getZ(i));faces.push(normal);
      const a=[Math.abs(normal.x),Math.abs(normal.y),Math.abs(normal.z)],axis=a.indexOf(Math.max(...a));
      for(let j=i;j<i+3;j++){
        const k=key(j);if(!corners.has(k))corners.set(k,[]);corners.get(k).push(i/3);
        // Meter-scaled planar coordinates per face: the source supplies no UVs.
        uv[j*2]=(axis===0?p.getZ(j):p.getX(j))*1.4;
        uv[j*2+1]=(axis===1?p.getZ(j):p.getY(j))*1.4;
      }
    }
    // Smooth curved tubes, retain hard architectural edges (40 degree crease).
    for(let i=0;i<p.count;i++){const base=faces[Math.floor(i/3)],sum=new T.Vector3();
      for(const f of new Set(corners.get(key(i))))if(base.dot(faces[f])>.766)sum.add(faces[f]);
      sum.normalize();n.setXYZ(i,sum.x,sum.y,sum.z);
    }
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('uv2',new T.Float32BufferAttribute(uv.slice(),2));g.computeBoundingBox();g.computeBoundingSphere();return g;
  }
  function foundryBox(T,bounds,placement){
    const dummy=new T.Object3D();dummy.position.fromArray(placement.position);dummy.rotation.y=(placement.yaw||0)*Math.PI/180;
    if(Array.isArray(placement.scale))dummy.scale.fromArray(placement.scale);else dummy.scale.setScalar(placement.scale||1);
    dummy.updateMatrix();const b=new T.Box3(new T.Vector3(...bounds[0]),new T.Vector3(...bounds[1])).applyMatrix4(dummy.matrix);
    return {minX:b.min.x,maxX:b.max.x,minZ:b.min.z,maxZ:b.max.z,minY:b.min.y,topY:b.max.y,cameraOnly:placement.collision==='camera',foundryId:placement.id};
  }
  class FoundryMaterials{
    constructor(T,chapter){this.T=T;this.chapter=chapter;this.cache=new Map();this.maps=new Map();}
    texture(kind){
      if(this.maps.has(kind))return this.maps.get(kind);
      const T=this.T,c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');let seed=391;
      const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
      x.fillStyle='#e3e1d6';x.fillRect(0,0,128,128);
      for(let i=0;i<3000;i++){const v=rand()>.5?255:30;x.fillStyle='rgba('+v+','+v+','+v+','+(.018+rand()*.055)+')';x.fillRect(rand()*128,rand()*128,1,1);}
      if(kind==='wood'){for(let i=0;i<36;i++){x.strokeStyle='rgba(78,58,39,.09)';x.beginPath();x.moveTo(i*4,0);for(let y=0;y<=128;y+=8)x.lineTo(i*4+Math.sin(y*.06+i)*1.5,y);x.stroke();}}
      if(kind==='brushed'){x.fillStyle='rgba(255,255,255,.06)';for(let y=0;y<128;y+=2)x.fillRect(0,y,128,.5);}
      const map=new T.CanvasTexture(c);map.encoding=T.sRGBEncoding;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=2;this.maps.set(kind,map);return map;
    }
    get(source,variant='default'){
      const T=this.T,name=source.name||'steel',key=variant+':'+name;if(this.cache.has(key))return this.cache.get(key);
      const m=source.clone();m.name='Foundry / '+this.chapter+' / '+key;
      // GLTFLoader marks un-normalled source meshes flat. Prepared crease normals
      // must take precedence after import, including on curved tubes and wheels.
      m.flatShading=false;
      // These opening chapters precede the bond. Equipment lights are neutral amber.
      const colors={steel:0x768184,trim:0xb1b8b3,black:0x3e4a4c,white:0xd2d7cc,glass:0x657e7b,concrete:0xb4ada0,darkconcrete:0x7e827b,wood:0x9b8060,rubber:0x373d3b,paint:0xb8a16d,leaf:0x79866a,amber:0xc6ac7f,green:0xb9b58a,red:0xb6786b};
      if(colors[name]!==undefined)m.color.setHex(colors[name]);
      m.metalness=['steel','trim'].includes(name)?.48:['white','concrete','wood','glass','black'].includes(name)?.06:m.metalness;
      m.roughness=name==='trim'?.40:name==='steel'?.62:name==='glass'?.48:Math.max(.76,m.roughness);
      m.emissive.setHex(0x000000);m.emissiveIntensity=0;
      if(['green','amber','red'].includes(name)){m.emissive.copy(m.color);m.emissiveIntensity=.09;}
      if(['steel','trim'].includes(name))m.map=this.texture('brushed');
      else if(name==='wood')m.map=this.texture('wood');
      else if(['concrete','darkconcrete','rubber','white'].includes(name))m.map=this.texture('grain');
      if(variant==='ceiling'&&name==='white'){m.color.setHex(0xe3dfc8);m.emissive.setHex(0xd4d5bd);m.emissiveIntensity=.38;}
      if(W.artSurfaces&&['P01','P02','P03','P04'].includes(this.chapter)){const family=['steel','trim'].includes(name)?'metal':name==='wood'?'wood':name==='concrete'?'concrete':null;if(family&&!(['P02','P03'].includes(this.chapter)&&family==='metal'))W.artSurfaces.material(m,family);}this.cache.set(key,m);return m;
    }
  }
  class FoundryEnvironment{
    constructor(T){this.T=T;this.cache=new Map();this.generation=0;this.active=null;this.requests=0;this.receivedBytes=0;this.catalogPromise=null;this.hostSignals=new Map();}
    async catalog(){
      if(!this.catalogPromise)this.catalogPromise=Promise.all(['catalog','placements'].map(async name=>{const r=await fetch('assets/foundry-01/'+name+'.json');if(!r.ok)throw Error(name+' HTTP '+r.status);return r.json();})).then(([catalog,placements])=>({catalog,placements})).catch(e=>{this.catalogPromise=null;throw e;});
      return this.catalogPromise;
    }
    async load(asset){
      if(this.cache.has(asset.id))return this.cache.get(asset.id);
      const promise=(async()=>{
        if(!/^models\/[a-z_]+\.glb$/.test(asset.file)||asset.bytes>100000)throw Error('Invalid Foundry asset path or budget');
        this.requests++;const r=await fetch('assets/foundry-01/'+asset.file);if(!r.ok)throw Error(asset.id+' HTTP '+r.status);
        const bytes=await r.arrayBuffer();this.receivedBytes+=bytes.byteLength;
        if(bytes.byteLength!==asset.bytes||new DataView(bytes).getUint32(0,true)!==0x46546c67)throw Error(asset.id+' invalid GLB');
        if(globalThis.crypto?.subtle&&asset.sha256){const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');if(digest!==asset.sha256)throw Error(asset.id+' content hash mismatch');}
        const T=this.T,gltf=await new Promise((resolve,reject)=>new T.GLTFLoader().parse(bytes,'',resolve,reject));
        if(gltf.animations.length)throw Error('Animated asset requires explicit binding');
        let triangles=0;gltf.scene.traverse(o=>{if(o.isMesh){const old=o.geometry;o.geometry=prepareFoundryGeometry(T,old);triangles+=o.geometry.attributes.position.count/3;old.dispose();}});
        if(triangles!==asset.triangles)throw Error(asset.id+' triangle count mismatch');
        gltf.scene.updateMatrixWorld(true);return gltf.scene;
      })().catch(e=>{this.cache.delete(asset.id);throw e;});this.cache.set(asset.id,promise);return promise;
    }
    clear(){this.generation++;this.active=null;this.hostSignals.clear();}
    async enter(chapter,{group,colliders}){
      const token=++this.generation,state=this.active={chapter,status:'loading',placements:[],failures:[],batches:0,triangles:0};
      let staging=null;const bindings=[],pendingColliders=[],replacements=[];
      try{
        const {catalog,placements}=await this.catalog();if(token!==this.generation)return;
        const list=placements.chapters[chapter]||[];if(!list.length){state.status='not-applicable';return;}
        const assets=new Map(catalog.assets.map(a=>[a.id,a]));
        const ids=[...new Set(list.map(p=>p.asset))];
        const results=await Promise.allSettled(ids.map(id=>this.load(assets.get(id))));
        if(token!==this.generation)return; // No geometry, collision or fallback mutations after a chapter switch.
        const loaded=new Map();results.forEach((r,i)=>{if(r.status==='fulfilled')loaded.set(ids[i],r.value);else state.failures.push({asset:ids[i],reason:String(r.reason.message||r.reason)});});
        const T=this.T,root=staging=new T.Group(),materials=new FoundryMaterials(T,chapter),batches=new Map();root.name='Kitsune Foundry 01 / '+chapter;
        const hosts=new Map();group.traverse(o=>{if(o.userData.foundryHost)hosts.set(o.userData.foundryHost,o);});
        for(const p of list){
          const template=loaded.get(p.asset);if(!template)continue;
          const host=p.host?hosts.get(p.host):null;if(p.host&&!host){state.failures.push({asset:p.asset,reason:'Missing host '+p.host});continue;}
          const transform=new T.Object3D();transform.position.fromArray(p.position);transform.rotation.y=(p.yaw||0)*Math.PI/180;if(Array.isArray(p.scale))transform.scale.fromArray(p.scale);else transform.scale.setScalar(p.scale||1);transform.updateMatrix();
          let binding;
          if(host){binding=new T.Group();binding.name='Foundry host '+p.host;binding.userData.dynamic=true;binding.userData.foundrySignal=[];bindings.push({host,binding,id:p.host});}
          template.traverse(o=>{if(!o.isMesh)return;const g=o.geometry.clone().applyMatrix4(o.matrixWorld).applyMatrix4(transform.matrix),m=materials.get(o.material,host?p.host:p.variant);
            if(host){const mesh=new T.Mesh(g,m);mesh.castShadow=true;mesh.receiveShadow=true;binding.add(mesh);if(o.material.name==='red')binding.userData.foundrySignal.push(m);}
            else{const key=m.uuid;if(!batches.has(key))batches.set(key,{material:m,geometries:[]});batches.get(key).geometries.push(g);}
            state.triangles+=g.attributes.position.count/3;
          });
          if(p.collision==='solid'||p.collision==='camera')pendingColliders.push(foundryBox(T,assets.get(p.asset).bounds_m,p));
          if(p.replace)replacements.push(p);
          state.placements.push({id:p.id,asset:p.asset,position:p.position,collision:p.collision||'none',host:p.host||null});
        }
        for(const {material,geometries} of batches.values()){
          const merged=T.BufferGeometryUtils.mergeBufferGeometries(geometries,false);for(const g of geometries)g.dispose();
          if(!merged)throw Error('Foundry static batch failed');merged.computeBoundingSphere();const mesh=new T.Mesh(merged,material);mesh.name='Foundry static material batch';mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);state.batches++;
        }
        // Commit the prepared chapter in one synchronous operation. Fallbacks stay
        // untouched until all geometry/material batches have been constructed.
        group.add(root);colliders.push(...pendingColliders);
        for(const {host,binding,id} of bindings){host.add(binding);for(const child of host.children)if(child!==binding)child.visible=false;this.hostSignals.set(id,binding.userData.foundrySignal);this.setHostState(id,!!host.userData.safe);}
        for(const p of replacements)group.traverse(o=>{if(o.userData.foundryReplacement===p.replace||p.hideSign&&o.userData.sign===p.hideSign)o.visible=false;});
        state.status=state.failures.length?'partial':'ready';
      }catch(e){if(staging)W.disposeTree(staging);for(const {binding} of bindings)W.disposeTree(binding);if(token===this.generation){state.status='fallback';state.placements=[];state.failures.push({asset:'catalog/integration',reason:e.message});}}
    }
    setHostState(id,safe){for(const m of this.hostSignals.get(id)||[]){m.color.setHex(safe?0x93b6b5:0xb6786b);m.emissive.copy(m.color);m.emissiveIntensity=.14;}}
    status(){return {...(this.active||{status:'idle'}),cachedAssets:this.cache.size,networkRequests:this.requests,receivedBytes:this.receivedBytes,signals:Object.fromEntries([...this.hostSignals].map(([id,m])=>[id,m[0]?.color.getHex()]))};}
  }
  Object.assign(W,{prepareFoundryGeometry,foundryBox,FoundryEnvironment});
})(globalThis.WorldRebirth);
