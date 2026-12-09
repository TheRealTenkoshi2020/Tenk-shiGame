(function(W){
  'use strict';
  class CharacterAssets{
    constructor(T,parent,proxy,status){this.T=T;this.parent=parent;this.proxy=proxy;this.status=status;this.root=null;this.epoch=0;this.active='';this.registry=null;}
    async init(){try{const r=await fetch('assets/registry.json');if(!r.ok)throw Error('Asset registry '+r.status);this.registry=await r.json();const row=this.registry.assets.find(a=>a.id==='tenkoshi-teen');if(row?.runtimeUrl&&row.status==='integrated')await this.loadURL(row.runtimeUrl);}catch(e){this.status('Asset registry unavailable: '+e.message+'. Existing proxy retained.');}}
    async loadURL(url){const r=await fetch(url);if(!r.ok)throw Error('Character asset '+r.status);return this.load(await r.arrayBuffer(),url);}
    async loadFile(file){if(!file)return;try{if(file.size>40*1024*1024)throw Error('GLB exceeds 40 MiB');await this.load(await file.arrayBuffer(),file.name);}catch(e){this.status('Model rejected: '+e.message);}}
    async load(buffer,name){const ticket=++this.epoch,T=this.T;let model;
      try{W.validateGLB(buffer);const gltf=await new Promise((res,rej)=>new T.GLTFLoader().parse(buffer,'',res,rej));model=gltf.scene;
        let skin=false,triangles=0;const textures=new Set();model.traverse(o=>{if(o.isSkinnedMesh)skin=true;if(o.isMesh){triangles+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3;for(const m of [].concat(o.material||[]))for(const t of Object.values(m))if(t&&t.isTexture)textures.add(t);}});
        if(!skin)throw Error('A skinned character is required');if(triangles>100000)throw Error('Candidate exceeds 100,000-triangle review budget');
        for(const t of textures)if(t.image&&(t.image.width>4096||t.image.height>4096))throw Error('Candidate texture exceeds 4096 px');
        const clips=new Map(gltf.animations.map(c=>[c.name.toLowerCase(),c]));const required=['idle','walk','run','skate','ollie','fall','land'];for(const n of required)if(!clips.has(n)||clips.get(n).duration<=0)throw Error('Missing valid animation: '+n);
        const bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3());if(!Number.isFinite(size.y)||size.y<.01||size.y>1000)throw Error('Invalid character bounds');
        model.scale.multiplyScalar(1.76/size.y);const b=new T.Box3().setFromObject(model),center=b.getCenter(new T.Vector3());model.position.x-=center.x;model.position.y-=b.min.y;model.position.z-=center.z;const baseY=model.position.y;
        model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}if(o.morphTargetDictionary){o.userData.faceChannels=Object.keys(o.morphTargetDictionary);}});
        if(ticket!==this.epoch){W.disposeTree(model);return;}
        this.clear();this.baseY=baseY;this.root=model;this.mixer=new T.AnimationMixer(model);this.actions={};for(const [name,clip] of clips){const a=this.mixer.clipAction(clip);if(['ollie','land','kickflip','dismount'].includes(name)){a.setLoop(T.LoopOnce,1);a.clampWhenFinished=true;}this.actions[name]=a;}this.parent.add(model);this.active='';
        this.status('Candidate loaded: '+name+' · '+Math.round(triangles)+' triangles. Session only; identity, facing and deformation need review.');
      }catch(e){if(model&&model!==this.root)W.disposeTree(model);throw e;}
    }
    clear(){if(this.root){this.mixer.stopAllAction();this.mixer.uncacheRoot(this.root);this.parent.remove(this.root);W.disposeTree(this.root);this.root=null;}}
    sync(chapter){if(this.root){this.root.visible=chapter==='P01';this.proxy.visible=!this.root.visible;}}
    update(dt,p,state,run){if(!this.root)return;this.sync(state.chapter);if(!this.root.visible)return;
      this.root.position.y=this.baseY+(state.onBoard?.14:0);const speed=Math.hypot(p.vx,p.vz);
      const name=p.grind&&this.actions.grind?'grind':!p.grounded?(run.flip&&this.actions.kickflip?'kickflip':p.vy>0?'ollie':'fall'):p.landingTime>0?'land':state.onBoard?(speed>.2?'skate':'idle'):speed>4?'run':speed>.2?'walk':'idle';
      if(name!==this.active){const old=this.actions[this.active],next=this.actions[name];next.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play();if(old)old.crossFadeTo(next,.16,false);this.active=name;}
      if(name==='walk'||name==='run')this.actions[name].timeScale=W.clamp(speed/(name==='run'?5.5:2.4),.65,1.5);this.mixer.update(dt);
    }
  }
  W.CharacterAssets=CharacterAssets;
})(globalThis.WorldRebirth);
