/* Kitsune Foundry — Canonical Motion & Performance (6.4).
   Rendering budget for the P01–P04 opening on mobile-class GPUs. Original project code.
   - Selective image-based lighting: rough dielectrics use a 9-coefficient light probe projected from the
     same CC0 HDR instead of per-pixel PMREM sampling; metals/glass/eyes keep the reflection map.
   - Shadow-caster budget: flat decals, transparent and unlit meshes, and tiny facial parts stop casting.
   - Character detail LOD: distant actors drop iris/pupil/drawstring/brow draws and shadow casting.
   - Adaptive resolution (Performance/Balanced only): frame-time governed pixel ratio, never input timing.
   Dynamic actors, doors, targets, curtains and drones are never merged or frozen here. */
(function(W){
  'use strict';
  const DETAIL=/^(Iris_|Pupil_|StitchGarment|BlondHairGarment)/;  // Drawstring and brow nodes
  const NO_CAST=/^(Eyes_|Iris_|Pupil_|StitchGarment|BlondHairGarment|Beard)/;
  function presetOf(name){return (W.PRESETS&&W.PRESETS[name])||W.PRESETS.balanced;}
  function antialiasFor(name,dpr,search){search=search||'';if(/[?&]aa=0/.test(search))return false;if(/[?&]aa=1/.test(search))return true;const p=presetOf(name),ratio=dpr||1;return p.aa==='lowdpr'?ratio<1.5:!!p.aa;}
  function shadowTypeFor(T,name){return presetOf(name).shadowType==='pcf'?T.PCFShadowMap:T.PCFSoftShadowMap;}
  // Project an RGBE equirectangular texture onto third-order spherical harmonics (LightProbeGenerator method).
  function probeFromRGBE(T,texture,step=6){const img=texture?.image;if(!img?.data||!img.width)return null;const {width:w,height:h,data}=img,sh=new T.SphericalHarmonics3(),basis=new Array(9),dir=new T.Vector3(),col=new T.Color();let total=0;
    for(let y=0;y<h;y+=step){const lat=Math.PI/2-(y+.5)/h*Math.PI,cl=Math.cos(lat),sl=Math.sin(lat);for(let x=0;x<w;x+=step){const phi=((x+.5)/w-.5)*2*Math.PI,i=(y*w+x)*4,e=data[i+3];if(!e)continue;const f=Math.pow(2,e-136);col.setRGB(data[i]*f,data[i+1]*f,data[i+2]*f);dir.set(cl*Math.cos(phi),sl,cl*Math.sin(phi));const weight=cl;total+=weight;T.SphericalHarmonics3.getBasisAt(dir,basis);for(let k=0;k<9;k++){sh.coefficients[k].x+=basis[k]*col.r*weight;sh.coefficients[k].y+=basis[k]*col.g*weight;sh.coefficients[k].z+=basis[k]*col.b*weight;}}}
    if(!total)return null;const norm=4*Math.PI/total;for(const c of sh.coefficients)c.multiplyScalar(norm);return sh;}
  function reflective(m){return m.metalness>=.3||m.roughness<=.5;}
  class RenderBudget{
    constructor(T,renderer,scene,camera,sun,opts={}){this.T=T;this.renderer=renderer;this.scene=scene;this.camera=camera;this.sun=sun;this.qa=!!opts.qa;this.allowAdaptive=!this.qa||!!opts.adaptive;this.preset='balanced';this.baseDpr=1;this.scale=1;this.ema=16;this.window=0;this.windowTime=0;this.changes=0;this.scanTick=0;this.probe=null;this.probeSource=null;this.mode='full';this.counts={selectiveMaterials:0,reflectiveMaterials:0,casterCulled:0,lodHidden:0,shadowlessActors:0};this.v=new T.Vector3();this.w=new T.Vector3();}
    configure(name,dpr){const p=presetOf(name),T=this.T,typeChanged=this.renderer.shadowMap.type!==shadowTypeFor(T,name);this.preset=name;this.baseDpr=Math.min(dpr||1,p.dpr);this.adaptive=this.allowAdaptive&&!!p.adaptive;this.minScale=p.minScale||.7;if(!this.adaptive)this.scale=1;this.renderer.shadowMap.type=shadowTypeFor(T,name);this.sun.shadow.radius=p.shadowType==='pcf'?1.6:1;
      const mode=p.ibl||'full';if(mode!==this.mode||typeChanged){this.mode=mode;this.restore();this.scene.traverse(o=>{for(const m of [].concat(o.material||[])){delete m.userData.iblBudget;m.needsUpdate=true;}});}this.applyRatio();}
    applyRatio(){const r=Math.max(.5,this.baseDpr*this.scale);if(Math.abs(this.renderer.getPixelRatio()-r)>.001)this.renderer.setPixelRatio(r);}
    restore(){if(this.probe){this.scene.remove(this.probe);}this.scanTick=44;}
    ensureProbe(sky){if(!sky)return null;if(this.probeSource!==sky){const sh=probeFromRGBE(this.T,sky);if(!sh)return null;this.probe=this.probe||new this.T.LightProbe();this.probe.sh.copy(sh);this.probe.name='CC0 sunset irradiance probe (selective IBL)';this.probeSource=sky;}return this.probe;}
    // Called every frame; cheap unless the environment or the world changed.
    frame(ms,ctx){if(this.adaptive)this.adapt(ms);if(++this.scanTick%45===0||(this.scene.environment&&this.mode!=='full')||(ctx.active&&this.mode==='full'&&!this.scene.environment&&this.wasSelective))this.scan(ctx);if(this.mode!=='full')this.wasSelective=true;this.lod(ctx);}
    scan(ctx){const T=this.T,scene=this.scene;if(!ctx.active){if(this.probe?.parent)scene.remove(this.probe);return;}const env=ctx.environment||scene.environment;if(env)this.environment=env;
      if(this.mode==='full'&&this.environment&&!scene.environment&&ctx.environment)scene.environment=this.environment;
      if(this.mode!=='full'&&this.environment){if(scene.environment)scene.environment=null;const probe=this.ensureProbe(ctx.sky);if(probe&&probe.parent!==scene)scene.add(probe);if(probe)probe.intensity=ctx.probeIntensity??.24;}
      const world=ctx.world||scene;world.updateMatrixWorld(false);
      scene.traverse(o=>{if(!o.isMesh)return;for(const m of [].concat(o.material||[])){if(m.userData.iblBudget===this.mode)continue;if(m.isMeshStandardMaterial&&this.mode!=='full'&&this.environment){const keep=this.mode==='selective'&&reflective(m);m.envMap=keep?this.environment:null;m.needsUpdate=true;keep?this.counts.reflectiveMaterials++:this.counts.selectiveMaterials++;}m.userData.iblBudget=this.mode;}
        if(o.userData.casterBudget)return;o.userData.casterBudget=true;if(!o.castShadow)return;
        if(o.isSkinnedMesh){if(NO_CAST.test(o.name)){o.castShadow=false;this.counts.casterCulled++;}return;}
        const m=[].concat(o.material)[0];if(m&&(m.transparent||m.isMeshBasicMaterial||m.isLineBasicMaterial)){o.castShadow=false;this.counts.casterCulled++;return;}
        if(!o.isInstancedMesh&&o.geometry){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox,s=o.getWorldScale(this.v);const ex=this.w.set((bb.max.x-bb.min.x)*Math.abs(s.x),(bb.max.y-bb.min.y)*Math.abs(s.y),(bb.max.z-bb.min.z)*Math.abs(s.z));const thin=Math.min(ex.x,ex.y,ex.z),big=Math.max(ex.x,ex.y,ex.z);if(thin<.03&&big>4){o.castShadow=false;this.counts.casterCulled++;}}
      });}
    lod(ctx){const cam=this.camera.position;let hidden=0,shadowless=0;for(const root of ctx.actors||[]){if(!root)continue;const parts=root.userData.lodParts||(root.userData.lodParts=this.parts(root));root.getWorldPosition(this.v);const d=this.v.distanceTo(cam),far=d>8.5,veryFar=d>16;for(const o of parts.detail){o.userData.lodHidden=far;if(far){o.visible=false;hidden++;}else if(o.userData.lodWasHidden){o.visible=!root.userData.sleeping;}o.userData.lodWasHidden=far;}for(const o of parts.casters){o.castShadow=!veryFar;}if(veryFar)shadowless++;}this.counts.lodHidden=hidden;this.counts.shadowlessActors=shadowless;}
    parts(root){const detail=[],casters=[];root.traverse(o=>{if(!o.isMesh)return;if(DETAIL.test(o.name))detail.push(o);if(!NO_CAST.test(o.name))casters.push(o);});return {detail,casters};}
    adapt(ms){if(!(ms>0)||ms>1000)return;this.ema+=(ms-this.ema)*.08;this.windowTime+=ms;if(this.windowTime<1200)return;this.windowTime=0;const before=this.scale;if(this.ema>25)this.scale=Math.max(this.minScale,this.scale*.86);else if(this.ema<17.2&&this.scale<1)this.scale=Math.min(1,this.scale*1.07);if(this.scale!==before){this.changes++;this.applyRatio();}}
    status(){return {preset:this.preset,ibl:this.mode,probe:!!this.probe?.parent,probeIntensity:this.probe?.intensity||0,adaptive:!!this.adaptive,scale:+this.scale.toFixed(3),pixelRatio:+this.renderer.getPixelRatio().toFixed(3),emaFrameMs:+this.ema.toFixed(1),resolutionChanges:this.changes,shadowType:this.renderer.shadowMap.type===this.T.PCFShadowMap?'PCF':'PCFSoft',antialias:!!this.renderer.getContextAttributes?.()?.antialias,...this.counts};}
  }
  Object.assign(W,{RenderBudget,antialiasFor,shadowTypeFor,probeFromRGBE});
})(globalThis.WorldRebirth);
