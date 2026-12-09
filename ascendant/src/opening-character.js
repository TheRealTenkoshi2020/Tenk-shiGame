(function(W){
  'use strict';
  class OpeningCharacters{
    constructor(T){this.T=T;this.promise=null;this.actors=new Set();this.errors=[];this.loaded=false;}
    async template(){if(!this.promise)this.promise=(async()=>{const r=await fetch('assets/characters/opening-character.glb');if(!r.ok)throw Error('Opening rig HTTP '+r.status);this.buffer=await r.arrayBuffer();W.validateGLB(this.buffer);const gltf=await new Promise((resolve,reject)=>new this.T.GLTFLoader().parse(this.buffer,'',resolve,reject));gltf.scene.traverse(o=>{if(o.geometry){o.geometry.userData.persistent=true;o.geometry.boundingSphere=new this.T.Sphere(new this.T.Vector3(0,.85,0),1.35);}for(const m of [].concat(o.material||[]))for(const v of Object.values(m))if(v?.isTexture)v.userData={...(v.userData||{}),persistent:true};});this.gltf=gltf;this.loaded=true;return gltf;})().catch(e=>{this.errors.push(e.message);this.promise=null;throw e;});return this.promise;}
    copy(template){const T=this.T,root=T.SkeletonUtils.clone(template.scene);root.traverse(o=>{if(o.isMesh){o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();o.castShadow=true;o.receiveShadow=true;o.frustumCulled=true;}});return root;}
    async imported(){const gltf=await this.template();return {buffer:this.buffer,scene:this.copy(gltf),animations:gltf.animations};}
    appearance(root,opts={}){const key=JSON.stringify(opts);if(root.userData.openingAppearance===key)return;root.userData.openingAppearance=key;const clinical=opts.clinical,mature=opts.mature||0,feminine=opts.feminine||0;let clothMap=null;
      root.traverse(o=>{if(o.isMesh)for(const m of [].concat(o.material||[]))if(m.name==='Hoodie')clothMap=m.map;});
      root.traverse(o=>{if(!o.isMesh)return;if(opts.sleeping&&['ShoeGarment','StitchGarment'].includes(o.name))o.visible=false;const isEyes=/^(Eyes|Iris|Pupil)/.test(o.name);if(isEyes)o.visible=!opts.sleeping;if(o.name==='Beard')o.visible=mature>.5&&feminine<.2;if(o.name==='HairShort'||o.name==='HairScalp')o.visible=feminine<.5;if(o.name==='HairBob')o.visible=feminine>=.5;
        if(o.morphTargetDictionary){for(const [name,value] of [['Mature',mature],['Feminine',feminine],['Blink',opts.sleeping?1:0]]){const i=o.morphTargetDictionary[name];if(i!==undefined)o.morphTargetInfluences[i]=value;}}
        for(const m of [].concat(o.material||[])){if(!m.userData.originalMap)m.userData.originalMap=m.map;
          if(m.name==='Hoodie'){m.color.setHex(clinical?0xcdd5cf:feminine>=.5?0xaab5a6:opts.hoodie||0x424541);m.roughness=.94;}
          if(m.name==='Denim'){m.color.setHex(clinical?0xb7c9c2:feminine>=.5?0x7b8a88:opts.jeans||0x7a848a);m.map=clinical?clothMap:m.userData.originalMap;m.needsUpdate=true;}
          if(m.name==='BlondHair'){if(opts.hair)m.color.setHex(opts.hair);else m.color.setRGB(1.24,1.14,.92);}
          m.envMapIntensity=.12;
        }
      });root.userData.clinical=clinical;root.userData.sleeping=!!opts.sleeping;
    }
    async dress(wrapper,opts={}){try{const template=await this.template();if(wrapper.userData.disposed)return;const root=this.copy(template),box=new this.T.Box3().setFromObject(root),size=box.getSize(new this.T.Vector3()),center=box.getCenter(new this.T.Vector3());root.scale.setScalar(1.76/size.y);root.position.set(-center.x*root.scale.x,-box.min.y*root.scale.y,-center.z*root.scale.z);this.appearance(root,{hoodie:opts.hoodie,jeans:opts.jeans,hair:opts.hair,clinical:opts.sleeping,feminine:opts.characterId==='ayame'?1:0,mature:opts.characterId==='ayame'?.4:0,sleeping:opts.sleeping});
        for(const child of wrapper.children)child.visible=false;wrapper.add(root);wrapper.userData.assetRig=true;
        const actor={wrapper,root,mixer:new this.T.AnimationMixer(root),time:0,sleeping:opts.sleeping};const idle=template.animations.find(a=>a.name===(opts.seated?'seated':'idle'));if(idle){actor.mixer.clipAction(idle).play();actor.mixer.update(0);}this.actors.add(actor);
      }catch(e){this.errors.push('Actor: '+e.message);}}
    blink(root,time,sleeping=false){const t=(time+1.7)%4.4,amount=sleeping?1:t<.16?Math.sin(t/.16*Math.PI):0;root.traverse(o=>{if(o.morphTargetDictionary?.Blink!==undefined)o.morphTargetInfluences[o.morphTargetDictionary.Blink]=amount;if(/^(Eyes|Iris|Pupil)/.test(o.name))o.visible=!sleeping&&amount<.82;});}
    update(dt){for(const actor of this.actors){if(actor.wrapper.userData.disposed){actor.mixer.stopAllAction();actor.mixer.uncacheRoot(actor.root);this.actors.delete(actor);continue;}actor.time+=dt;if(!actor.sleeping)actor.mixer.update(dt);this.blink(actor.root,actor.time,actor.sleeping);}}
    status(){return {loaded:this.loaded,actors:this.actors.size,errors:this.errors.slice()};}
  }
  W.OpeningCharacters=OpeningCharacters;
})(globalThis.WorldRebirth);
