/* Original Ascendant VI systems. No engine or campaign replacement. */
(function(root){
  'use strict';
  const W=root.WorldRebirth=root.WorldRebirth||{};
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const damp=(a,b,rate,dt)=>a+(b-a)*(1-Math.exp(-rate*dt));
  const angle=x=>Math.atan2(Math.sin(x),Math.cos(x));
  const PRESETS={performance:{dpr:1,shadows:false,shadowSize:512,ibl:'probe',aa:false,adaptive:true,minScale:.6,shadowType:'pcf'},balanced:{dpr:1.35,shadows:true,shadowSize:1024,ibl:'selective',aa:'lowdpr',adaptive:true,minScale:.7,shadowType:'pcf'},high:{dpr:1.75,shadows:true,shadowSize:1536,ibl:'full',aa:true,adaptive:false},cinematic:{dpr:2,shadows:true,shadowSize:2048,ibl:'full',aa:true,adaptive:false}};
  function surfaceAt(x,z){if(z>24||x>13&&z>12)return 'asphalt';if(Math.abs(x)>21||z<-22||z>20)return 'grass';return 'concrete';}
  function bowlHeight(x,z){const r=Math.hypot((x+12)/5,(z-12)/4);if(r>=1.16||r<=.32)return 0;const u=r<.86?(r-.32)/.54:(1.16-r)/.30;return 1.35*(.5-.5*Math.cos(Math.PI*clamp(u,0,1)));}
  function skateStep(p,ix,iz,camYaw,dt,opt={}){
    let speed=Math.hypot(p.vx,p.vz), amount=Math.min(1,Math.hypot(ix,iz));
    const wx=ix*Math.cos(camYaw)+iz*Math.sin(camYaw),wz=-ix*Math.sin(camYaw)+iz*Math.cos(camYaw);
    let braking=!!opt.brake;
    if(amount>.08){const target=Math.atan2(wx,wz),diff=angle(target-p.yaw);
      if(speed>.8&&Math.cos(diff)<-.45)braking=true;
      if(speed<.55)p.yaw=target;
      else p.yaw+=clamp(diff,-1,1)*(opt.grounded===false?.75:3.3/(1+speed*.055))*dt;
    }
    const friction=opt.surface==='grass'?4.4:opt.surface==='asphalt'?.52:.28;
    const forwardX=Math.sin(p.yaw),forwardZ=Math.cos(p.yaw);
    if(opt.grounded!==false){
      speed=Math.max(0,speed-(braking?14:friction)*dt);
      if(amount>.08&&!braking)speed=Math.min(11.5,speed+15.5*amount*(1-speed/14)*dt);
      const align=1-Math.exp(-12*dt);
      p.vx+=(forwardX*speed-p.vx)*align;p.vz+=(forwardZ*speed-p.vz)*align;
      const actual=Math.hypot(p.vx,p.vz);
      if(actual>.001){p.vx*=speed/actual;p.vz*=speed/actual;}
      if(opt.slope){p.vx-=opt.slope.x*8.5*dt;p.vz-=opt.slope.z*8.5*dt;}
    }else if(amount>.08){p.vx+=wx*.9*dt;p.vz+=wz*.9*dt;}
    speed=Math.hypot(p.vx,p.vz);if(speed>12){p.vx*=12/speed;p.vz*=12/speed;}
    p.braking=braking;p.pushing=amount>.08&&!braking&&opt.grounded!==false;p.speed=Math.hypot(p.vx,p.vz);
    return p;
  }
  class TrickRun{
    constructor(){this.reset();}
    reset(){this.airborne=false;this.flip=false;this.progress=0;this.chain=[];this.points=0;this.last=0;this.best=0;this.banked=0;this.label='';}
    launch(){this.airborne=true;this.flip=false;this.progress=0;this.label='Ollie';}
    kickflip(){if(!this.airborne||this.flip)return false;this.flip=true;this.progress=0;this.label='Kickflip';return true;}
    update(dt){if(this.flip)this.progress=Math.min(1,this.progress+dt/.42);this.last=Math.max(0,this.last-dt);if(!this.last&&this.points)this.bank();}
    land(){if(!this.airborne)return null;this.airborne=false;if(this.flip&&this.progress<.92){this.label='Sketchy landing';this.chain=[];this.points=0;return {clean:false,label:this.label,score:0};}return this.add(this.flip?'Kickflip':'Ollie',this.flip?250:100);}
    add(label,base){this.chain.push(label);this.points+=base;this.last=3.5;this.label=this.chain.join(' + ');return {clean:true,label,score:this.points*this.chain.length,multiplier:this.chain.length};}
    bank(){this.banked+=this.points*this.chain.length;this.best=Math.max(this.best,this.points*this.chain.length);this.points=0;this.chain=[];this.last=0;}
  }
  const defaults={masterVol:.7,musicVol:.55,sfxVol:.75,environmentVol:.6,dialogueVol:.85,camSens:1,camZoom:6.4,touchScale:1,touchInset:18,textScale:1,captions:true,responsiveOverride:false,reducedMotion:false,showTouchDesktop:false,graphics:'balanced'};
  function settings(raw){const s={...defaults};if(!raw||typeof raw!=='object')return s;
    for(const k of Object.keys(s)){if(typeof s[k]==='boolean'){if(typeof raw[k]==='boolean')s[k]=raw[k];}
      else if(k==='graphics'){if(PRESETS[raw[k]])s[k]=raw[k];}
      else if(Number.isFinite(raw[k])){const bounds=k==='camSens'?[.3,2]:k==='camZoom'?[4.2,9]:k==='touchScale'?[.8,1.25]:k==='touchInset'?[8,70]:k==='textScale'?[1,1.5]:[0,1];s[k]=clamp(raw[k],...bounds);}}
    return s;}
  const chapters=['P01','P02','P03','P04','P05','L01'];
  function migrateSave(raw){if(!raw||typeof raw!=='object'||Array.isArray(raw)||!chapters.includes(raw.chapter))return null;if(raw.schemaVersion>6)return null;
    return {schemaVersion:6,chapter:raw.chapter,tricksLanded:Number.isFinite(raw.tricksLanded)?clamp(Math.floor(raw.tricksLanded),0,999):0,talkedToRin:raw.talkedToRin===true,c00Seen:raw.c00Seen===true,settings:settings(raw.settings)};}
  class Saves{
    constructor(storage,key){this.storage=storage;this.key=key;this.status='';}
    read(){for(const key of (this.storage.getItem(this.key+'_legacy_migrated')?[this.key]:[this.key,'tenkoshi_ascendant_3d_v3','tenkoshi_ascendant_3d_v1_p01'])){let raw;try{raw=this.storage.getItem(key);if(!raw)continue;const s=migrateSave(JSON.parse(raw));if(s){this.status=key===this.key?'Checkpoint available.':'Earlier checkpoint recovered.';return s;}this.status='Unsupported save retained unchanged.';}catch{this.status='Unreadable save retained; start a new game or import a backup.';}}return null;}
    write(raw){const s=migrateSave(raw);if(!s)throw Error('Invalid story checkpoint');const old=this.storage.getItem(this.key);if(old)this.storage.setItem(this.key+'_backup',old);this.storage.setItem(this.key,JSON.stringify(s));this.storage.setItem(this.key+'_legacy_migrated','1');return s;}
    import(text){if(text.length>65536)throw Error('Save exceeds 64 KiB');let raw;try{raw=JSON.parse(text);}catch{throw Error('Invalid JSON save');}const s=migrateSave(raw);if(!s)throw Error('Unsupported checkpoint or save version');return this.write(s);}
  }
  function cameraSweep(origin,dest,boxes){
    let fraction=1;
      for(const b of boxes){if(b.topY<=0)continue;let near=0,far=1;const pad=.22,lo=[b.minX-pad,b.minY===undefined?-.1:b.minY-pad,b.minZ-pad],hi=[b.maxX+pad,b.topY+pad,b.maxZ+pad];let hit=true;
        for(let i=0;i<3;i++){const a=origin.getComponent(i),d=dest.getComponent(i)-a;if(Math.abs(d)<1e-8){if(a<lo[i]||a>hi[i]){hit=false;break;}continue;}let n=(lo[i]-a)/d,f=(hi[i]-a)/d;if(n>f)[n,f]=[f,n];near=Math.max(near,n);far=Math.min(far,f);if(near>far){hit=false;break;}}
        if(hit&&far>0&&near<1)fraction=Math.min(fraction,Math.max(.08,near-.035));
      }
    return fraction;
  }
  class CameraRig{
    constructor(T){this.T=T;this.focus=new T.Vector3();this.goal=new T.Vector3();this.safe=new T.Vector3();this.initial=true;this.distance=6.4;}
    reset(){this.initial=true;}
    update(camera,target,orbit,speed,boxes,dt,reduced){
      const T=this.T,desiredDistance=orbit.dist+(reduced?0:clamp(speed*.11,0,1.3));
      if(this.initial)this.focus.copy(target);else this.focus.lerp(target,1-Math.exp(-11*dt));
      this.goal.set(this.focus.x+Math.sin(orbit.yaw)*Math.cos(orbit.pitch)*desiredDistance,Math.max(.6,this.focus.y+Math.sin(orbit.pitch)*desiredDistance),this.focus.z+Math.cos(orbit.yaw)*Math.cos(orbit.pitch)*desiredDistance);
      const fraction=cameraSweep(this.focus,this.goal,boxes);
      const hitDistance=desiredDistance*fraction;
      this.distance=this.initial||hitDistance<this.distance?hitDistance:damp(this.distance,hitDistance,4,dt);
      this.safe.lerpVectors(this.focus,this.goal,this.distance/desiredDistance);
      if(this.initial||fraction<1)camera.position.copy(this.safe);else camera.position.lerp(this.safe,1-Math.exp(-9*dt));
      const finalHit=cameraSweep(this.focus,camera.position,boxes);if(finalHit<1)camera.position.lerpVectors(this.focus,camera.position,finalHit);
      camera.lookAt(this.focus);const fov=damp(camera.fov,56+(reduced?0:clamp(speed*.55,0,6)),6,dt);if(Math.abs(fov-camera.fov)>.01){camera.fov=fov;camera.updateProjectionMatrix();}
      this.initial=false;return {fraction,distance:this.distance};
    }
  }
  Object.assign(W,{clamp,damp,angle,PRESETS,surfaceAt,bowlHeight,skateStep,TrickRun,settings,migrateSave,Saves,cameraSweep,CameraRig});
  if(typeof module!=='undefined')module.exports=W;
})(typeof globalThis!=='undefined'?globalThis:window);
