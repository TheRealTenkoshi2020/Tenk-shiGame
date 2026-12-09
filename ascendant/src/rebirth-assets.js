(function(W){
  'use strict';
  class CharacterAssets{
    constructor(T,parent,proxy,status){this.T=T;this.parent=parent;this.proxy=proxy;this.status=status;this.root=null;this.epoch=0;this.active='';this.registry=null;}
    async init(){try{const r=await fetch('assets/registry.json');if(!r.ok)throw Error('Asset registry '+r.status);this.registry=await r.json();const row=this.registry.assets.find(a=>a.id==='tenkoshi-teen');if(row?.runtimeUrl&&['integrated','integrated-candidate'].includes(row.status))await this.loadURL(row.runtimeUrl);}catch(e){this.status('Asset registry unavailable: '+e.message+'. Existing proxy retained.');}}
    async loadURL(url){if(W.openingCharacters&&url==='assets/characters/opening-character.glb'){const gltf=await W.openingCharacters.imported();return this.load(gltf.buffer,url,gltf);}const r=await fetch(url);if(!r.ok)throw Error('Character asset '+r.status);return this.load(await r.arrayBuffer(),url);}
    async loadFile(file){if(!file)return;try{if(file.size>40*1024*1024)throw Error('GLB exceeds 40 MiB');await this.load(await file.arrayBuffer(),file.name);}catch(e){this.status('Model rejected: '+e.message);}}
    async load(buffer,name,parsed=null){const ticket=++this.epoch,T=this.T;let model;
      try{W.validateGLB(buffer);const gltf=parsed||await new Promise((res,rej)=>new T.GLTFLoader().parse(buffer,'',res,rej));model=gltf.scene;
        let skin=false,triangles=0;const textures=new Set();model.traverse(o=>{if(o.isSkinnedMesh)skin=true;if(o.isMesh){triangles+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3;for(const m of [].concat(o.material||[]))for(const t of Object.values(m))if(t&&t.isTexture)textures.add(t);}});
        if(!skin)throw Error('A skinned character is required');if(triangles>100000)throw Error('Candidate exceeds 100,000-triangle review budget');
        for(const t of textures)if(t.image&&(t.image.width>4096||t.image.height>4096))throw Error('Candidate texture exceeds 4096 px');
        const clips=new Map(gltf.animations.map(c=>[c.name.toLowerCase(),c]));const required=['idle','walk','run','skate','ollie','fall','land'];for(const n of required)if(!clips.has(n)||clips.get(n).duration<=0)throw Error('Missing valid animation: '+n);
        const bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3());if(!Number.isFinite(size.y)||size.y<.01||size.y>1000)throw Error('Invalid character bounds');
        model.scale.multiplyScalar(1.76/size.y);const b=new T.Box3().setFromObject(model),center=b.getCenter(new T.Vector3());model.position.x-=center.x;model.position.y-=b.min.y;model.position.z-=center.z;const baseY=model.position.y;
        model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}if(o.morphTargetDictionary){o.userData.faceChannels=Object.keys(o.morphTargetDictionary);}});
        if(ticket!==this.epoch){W.disposeTree(model);return;}
        this.clear();this.baseY=baseY;this.root=model;this.mixer=new T.AnimationMixer(model);this.actions={};for(const [name,clip] of clips){const a=this.mixer.clipAction(clip);if(['ollie','land','kickflip','dismount'].includes(name)){a.setLoop(T.LoopOnce,1);a.clampWhenFinished=true;}this.actions[name]=a;}this.parent.add(model);this.active='';this.bundled=name==='assets/characters/opening-character.glb';this.sync(this.chapter||'P01');
        this.triangles=triangles;this.status((this.bundled?'Opening character installed: ':'Candidate loaded: ')+name+' · '+Math.round(triangles)+' triangles. '+(this.bundled?'Working character asset; owner likeness approval pending.':'Session only; identity, facing and deformation need review.'));
      }catch(e){if(model&&model!==this.root)W.disposeTree(model);throw e;}
    }
    clear(){if(this.root){this.mixer.stopAllAction();this.mixer.uncacheRoot(this.root);this.parent.remove(this.root);W.disposeTree(this.root);this.root=null;}}
    sync(chapter){this.chapter=chapter;if(this.root){this.root.visible=['P01','P03','P04'].includes(chapter);this.proxy.visible=!this.root.visible;if(this.bundled&&this.root.visible)W.openingCharacters.appearance(this.root,{clinical:chapter==='P03',mature:chapter==='P04'?1:0});}}
    update(dt,p,state,run){if(!this.root)return;this.sync(state.chapter);if(!this.root.visible)return;
      this.root.position.y=this.baseY+(state.onBoard?.14:0);const speed=Math.hypot(p.vx,p.vz);
      const name=p.grind&&this.actions.grind?'grind':!p.grounded?(run.flip&&this.actions.kickflip?'kickflip':p.vy>0?'ollie':'fall'):p.landingTime>0?'land':state.onBoard?(speed>.2?'skate':this.actions.skate_idle?'skate_idle':'idle'):speed>4?'run':speed>.2?'walk':'idle';
      if(name!==this.active){const old=this.actions[this.active],next=this.actions[name];next.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play();if(old)old.crossFadeTo(next,.16,false);this.active=name;}
      if(name==='walk'||name==='run')this.actions[name].timeScale=W.clamp(speed/(name==='run'?5.5:2.4),.65,1.5);this.mixer.update(dt);if(this.bundled){const target=state.onBoard?Math.PI/2:0;this.root.rotation.y+=(target-this.root.rotation.y)*(1-Math.exp(-10*dt));this.root.rotation.z+=((p.visualLean||0)-this.root.rotation.z)*(1-Math.exp(-9*dt));this.faceTime=(this.faceTime||0)+dt;W.openingCharacters.blink(this.root,this.faceTime);}
    }
  }
  W.CharacterAssets=CharacterAssets;
})(globalThis.WorldRebirth);
