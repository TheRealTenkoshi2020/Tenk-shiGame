/* Kitsune Foundry 6.4 — independently controllable equipment and era-specific character intake.
   Roles: skateboard (board physics transform), headphones (head bone), energyTails (hips bone, effect).
   Equipment is never fused into a body mesh. Canon gates: nothing Samira-associated before the download
   and explicit consent; P01–P04 may only show the human-era skateboard. Original project code. */
(function(W){
  'use strict';
  const ALIASES={
    hips:[/^hips$/i,/(^|[:_\s])hips$/i,/pelvis/i],
    head:[/^head$/i,/(^|[:_\s])head$/i],
    footL:[/^footl$/i,/^foot[._]l$/i,/^l(eft)?[._]?foot$/i,/(^|[:_])leftfoot$/i],
    footR:[/^footr$/i,/^foot[._]r$/i,/^r(ight)?[._]?foot$/i,/(^|[:_])rightfoot$/i],
    thighL:[/^thighl$/i,/^thigh[._]l$/i,/^upperleg[._]?l$/i,/(^|[:_])leftupleg$/i,/^l(eft)?[._]?thigh$/i],
    thighR:[/^thighr$/i,/^thigh[._]r$/i,/^upperleg[._]?r$/i,/(^|[:_])rightupleg$/i,/^r(ight)?[._]?thigh$/i]
  };
  function findBone(root,role){if(!root)return null;const bones=[];root.traverse(o=>{if(o.isBone)bones.push(o);});for(const re of ALIASES[role]||[]){const b=bones.find(x=>re.test(x.name));if(b)return b;}return null;}
  // Chapter → wardrobe era for dedicated character deliveries (Samira). Later Synapse eras come from story state.
  function characterEraFor(chapter,era){if(era==='COMPLETE_SYMBIOSIS')return 'synapse-integrated';return {P01:'p01-teen',P02:'rehabilitation',P03:'rehabilitation',P04:'adult-pre-integration'}[chapter]||'adult-pre-integration';}
  const ROLES={
    skateboard:{label:'Skateboard',attach:'board',canon:'Human-era equipment; P01 skating.'},
    headphones:{label:'Neural-interface headphones',attach:'head',canon:'Bonded-era gear: only after the code download and explicit consent (COMPLETE_SYMBIOSIS).'},
    energyTails:{label:'Spectral Kitsune energy tails',attach:'hips',canon:'Independent effect: only after explicit consent and only when the voluntary aura is enabled.'}
  };
  function equipmentAllowed(role,ctx){ctx=ctx||{};const bondedState=ctx.era==='COMPLETE_SYMBIOSIS'&&ctx.l04Downloaded===true&&ctx.samiraConsentYes===true;const opening=['P01','P02','P03','P04'].includes(ctx.chapter);
    if(role==='skateboard')return !!ctx.onBoard;
    if(opening)return false; // never bonded equipment or powers in early scenes, including replays
    if(role==='headphones')return bondedState;
    if(role==='energyTails')return bondedState&&ctx.auraEnabled===true;
    return false;}
  function validateEquipment(buffer,T,gltf){if(buffer.byteLength>12*1024*1024)throw Error('Equipment GLB exceeds 12 MiB');let tris=0;const textures=new Set();gltf.scene.traverse(o=>{if(o.isMesh){const g=o.geometry;tris+=(g.index?g.index.count:g.attributes.position.count)/3;const a=g.attributes.position.array;for(let i=0;i<a.length;i+=97)if(!Number.isFinite(a[i]))throw Error('Non-finite vertex data');for(const m of [].concat(o.material||[]))for(const v of Object.values(m))if(v?.isTexture)textures.add(v);}});if(tris>30000)throw Error('Equipment exceeds 30,000 triangles');for(const t of textures)if(t.image&&(t.image.width>2048||t.image.height>2048))throw Error('Equipment texture exceeds 2048 px');const size=new T.Box3().setFromObject(gltf.scene).getSize(new T.Vector3());if(!Number.isFinite(size.length())||size.length()<.01||size.length()>20)throw Error('Equipment bounds invalid');for(const c of gltf.animations||[])if(!(c.duration>0))throw Error('Equipment clip has no duration: '+c.name);return {triangles:tris,textures:textures.size,clips:(gltf.animations||[]).map(c=>c.name),size:size.toArray()};}
  // ---- Hero skateboard: original procedural asset, real-world proportions (8.25" x 32", 14.25" wheelbase).
  const BOARD={length:.81,width:.21,wheelbase:.362,kickStart:.215,tip:.405,kick:.058,concave:.007,thickness:.012,top:.100,wheelRadius:.0265};
  function canvasTexture(T,w,h,draw,repeat){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;if(repeat)t.repeat.set(repeat[0],repeat[1]);t.anisotropy=4;return t;}
  function seeded(n){let s=n>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
  function deckGeometries(T){const B=BOARD,nx=12,nz=64,half=B.length/2,round=B.width/2,straight=half-round;
    const hw=z=>{const a=Math.abs(z);return a<=straight?B.width/2:Math.max(.006,B.width/2*Math.sqrt(Math.max(0,1-Math.pow((a-straight)/round,2))));};
    const kick=z=>{const s=Math.min(1,Math.max(0,(Math.abs(z)-B.kickStart)/(B.tip-B.kickStart)));return B.kick*Math.pow(s,1.6);};
    const y=(u,z)=>{const s=Math.min(1,Math.max(0,(Math.abs(z)-B.kickStart)/(B.tip-B.kickStart)));return B.top+B.concave*u*u*(1-s)+kick(z);};
    function surface(bottom){const p=[],uv=[],idx=[];for(let j=0;j<=nz;j++){const z=-half+j/nz*B.length;for(let i=0;i<=nx;i++){const u=-1+2*i/nx;p.push(u*hw(z),y(u,z)-(bottom?B.thickness:0),z);uv.push(bottom?1-(u*.5+.5):u*.5+.5,j/nz);if(i<nx&&j<nz){const a=j*(nx+1)+i,b=a+nx+1;if(bottom)idx.push(a,a+1,b,a+1,b+1,b);else idx.push(a,b,a+1,a+1,b,b+1);}}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
    const ring=[];for(let j=0;j<=nz;j++){const z=-half+j/nz*B.length;ring.push([hw(z),z,1]);}for(let j=nz;j>=0;j--){const z=-half+j/nz*B.length;ring.push([-hw(z),z,-1]);}
    const p=[],uv=[],idx=[];ring.forEach(([x,z,u],k)=>{const t=y(u,z);p.push(x,t,z,x,t-B.thickness,z);uv.push(k/ring.length*6,1,k/ring.length*6,0);if(k<ring.length-1){const a=k*2;idx.push(a,a+1,a+2,a+2,a+1,a+3);}});
    const wall=new T.BufferGeometry();wall.setAttribute('position',new T.Float32BufferAttribute(p,3));wall.setAttribute('uv',new T.Float32BufferAttribute(uv,2));wall.setIndex(idx);wall.computeVertexNormals();
    return {top:surface(false),bottom:surface(true),wall};}
  function merge(T,list){const geos=list.map(g=>{const n=g.index?g.toNonIndexed():g;if(n!==g)g.dispose();if(!n.attributes.uv)n.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(n.attributes.position.count*2),2));for(const k of Object.keys(n.attributes))if(!['position','normal','uv'].includes(k))n.deleteAttribute(k);return n;});const m=T.BufferGeometryUtils.mergeBufferGeometries(geos,false);geos.forEach(g=>g.dispose());return m;}
  function buildHeroBoard(T,board){const B=BOARD,old=board.children.slice();for(const x of old){board.remove(x);W.disposeTree?W.disposeTree(x):null;}
    const grip=canvasTexture(T,128,128,(x,w,h)=>{x.fillStyle='#1f1f21';x.fillRect(0,0,w,h);const r=seeded(17);for(let i=0;i<2600;i++){const v=20+r()*40|0;x.fillStyle=`rgba(${v},${v},${v+2},.9)`;x.fillRect(r()*w,r()*h,1,1);}x.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<40;i++)x.fillRect(r()*w,r()*h,2,1);},[2,6]);
    const graphic=canvasTexture(T,128,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2c2a33');g.addColorStop(.32,'#a5523e');g.addColorStop(.52,'#e2a35a');g.addColorStop(.70,'#a5523e');g.addColorStop(1,'#2c2a33');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(247,226,180,.92)';x.beginPath();x.arc(w/2,h*.47,w*.30,Math.PI,0);x.fill();x.fillStyle='#2c2a33';for(let i=0;i<5;i++)x.fillRect(0,h*.47+i*9-2,w,3+i);x.save();x.translate(w/2,h*.74);x.rotate(-Math.PI/2);x.fillStyle='#f3e4c4';x.font='bold 22px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('LAST LIGHT',0,0);x.restore();x.strokeStyle='rgba(243,228,196,.5)';x.lineWidth=2;x.strokeRect(6,6,w-12,h-12);});
    const ply=canvasTexture(T,8,64,(x,w,h)=>{const cols=['#d9bf93','#8a5a3a','#e5cfa4','#2f4f63','#dcc293','#9a6440','#e2c99c'];for(let i=0;i<7;i++){x.fillStyle=cols[i];x.fillRect(0,i*h/7,w,h/7+1);}});
    const mats={grip:new T.MeshStandardMaterial({name:'BoardGrip',color:0xffffff,map:grip,roughness:1}),graphic:new T.MeshStandardMaterial({name:'BoardGraphic',color:0xffffff,map:graphic,roughness:.58}),ply:new T.MeshStandardMaterial({name:'BoardPly',color:0xffffff,map:ply,roughness:.72}),metal:new T.MeshStandardMaterial({name:'BoardTruck',color:0xa5aaae,metalness:.82,roughness:.36}),urethane:new T.MeshStandardMaterial({name:'BoardWheel',color:0xeadfc4,roughness:.6}),bushing:new T.MeshStandardMaterial({name:'BoardBushing',color:0xc98a3b,roughness:.7})};
    const d=deckGeometries(T);const add=(g,m,name)=>{const o=new T.Mesh(g,m);o.name=name;o.castShadow=true;o.receiveShadow=true;board.add(o);return o;};
    add(d.top,mats.grip,'HeroBoard:Grip');add(d.bottom,mats.graphic,'HeroBoard:Graphic');add(d.wall,mats.ply,'HeroBoard:Ply');
    const truck=[],bush=[],wheels=[];const under=B.top-B.thickness;
    for(const z of [-B.wheelbase/2,B.wheelbase/2]){const s=Math.sign(z);
      const base=new T.BoxGeometry(.056,.008,.074);base.translate(0,under-.004,z);truck.push(base);
      const hanger=new T.Shape();hanger.moveTo(-.072,-.008);hanger.lineTo(.072,-.008);hanger.lineTo(.040,.022);hanger.lineTo(-.040,.022);hanger.lineTo(-.072,-.008);const hg=new T.ExtrudeGeometry(hanger,{depth:.024,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:1,curveSegments:2});hg.translate(0,B.wheelRadius,z-.012);truck.push(hg);
      const axle=new T.CylinderGeometry(.0045,.0045,.205,8);axle.rotateZ(Math.PI/2);axle.translate(0,B.wheelRadius,z);truck.push(axle);
      const pin=new T.CylinderGeometry(.0042,.0042,.036,8);pin.rotateX(-s*.5);pin.translate(0,under-.022,z-s*.010);truck.push(pin);
      for(const dy of [.014,.030]){const b=new T.CylinderGeometry(.011,.011,.009,10);b.rotateX(-s*.5);b.translate(0,under-dy,z-s*.008);bush.push(b);}
      // Both wheels of one axle share a mesh so they can spin together around the axle.
      const profile=[[.009,-.016],[.019,-.016],[.0245,-.013],[.0265,-.007],[.0265,.007],[.0245,.013],[.019,.016],[.009,.016]].map(([r,h])=>new T.Vector2(r,h));
      const pair=[];for(const x of [-.0905,.0905]){const w=new T.LatheGeometry(profile,16);w.rotateZ(Math.PI/2);w.translate(x,0,0);pair.push(w);const hub=new T.CylinderGeometry(.009,.009,.033,10);hub.rotateZ(Math.PI/2);hub.translate(x,0,0);pair.push(hub);}
      const wheel=new T.Mesh(merge(T,pair),mats.urethane);wheel.name='HeroBoard:Wheels'+(s<0?'Rear':'Front');wheel.position.set(0,B.wheelRadius,z);wheel.castShadow=true;board.add(wheel);wheels.push(wheel);}
    add(merge(T,truck),mats.metal,'HeroBoard:Trucks');add(merge(T,bush),mats.bushing,'HeroBoard:Bushings').castShadow=false;
    board.userData={...board.userData,heroBoard:true,version:'6.4.0',deckTop:B.top,deckTopKick:B.top+B.kick,wheelRadius:B.wheelRadius,wheels,dims:{...B},source:'procedural-hero-board'};
    return board;}
  function spinBoard(board,speed,dt){const ud=board?.userData;if(!ud?.wheels)return;const a=speed*dt/ud.wheelRadius;for(const w of ud.wheels)w.rotation.x=(w.rotation.x+a)%(Math.PI*2);}
  // ---- Equipment lifecycle: registry-driven GLBs, era/consent gating, bone attachment, disposal.
  class EquipmentRig{
    constructor(T,{board}){this.T=T;this.board=board;this.slots={};this.generation=0;this.errors=[];for(const role of Object.keys(ROLES))this.slots[role]={role,url:null,status:'procedural-or-awaiting-asset',template:null,instance:null,mixer:null,visible:false,attachedTo:null,source:null,pending:null};}
    init(registry){for(const row of registry?.assets||[]){if(!row.equipmentRole||!this.slots[row.equipmentRole])continue;const s=this.slots[row.equipmentRole];s.registryId=row.id;s.status=row.status;if(row.runtimeUrl&&['integrated','integrated-candidate','review-candidate'].includes(row.status)){s.url=row.runtimeUrl;s.offset=row.attachOffset||null;}}}
    async loadBuffer(role,buffer,name){const s=this.slots[role],T=this.T;if(!s)throw Error('Unknown equipment role '+role);const ticket=++this.generation;s.pending=name;try{W.validateGLB&&W.validateGLB(buffer,{skinned:false});const gltf=await new Promise((res,rej)=>new T.GLTFLoader().parse(buffer,'',res,rej));const report=validateEquipment(buffer,T,gltf);if(ticket!==this.generation&&s.pending!==name){W.disposeTree(gltf.scene);return null;}this.detach(role);if(s.template)W.disposeTree(s.template);s.template=gltf.scene;s.animations=gltf.animations||[];s.source=name;s.report=report;s.status=name.startsWith('assets/')?s.status:'session-review';return report;}catch(e){this.errors.push(role+': '+e.message);throw e;}finally{if(s.pending===name)s.pending=null;}}
    async loadURL(role,url){const r=await fetch(url);if(!r.ok)throw Error(role+' HTTP '+r.status);return this.loadBuffer(role,await r.arrayBuffer(),url);}
    detach(role){const s=this.slots[role];if(s.instance){s.mixer?.stopAllAction();s.mixer?.uncacheRoot(s.instance);s.instance.parent?.remove(s.instance);s.instance=null;s.mixer=null;s.attachedTo=null;if(role==='skateboard')for(const c of this.board.children)c.visible=true;}} // template owns GPU resources
    attach(role,characterRoot){const s=this.slots[role],T=this.T;if(!s.template)return;const target=ROLES[role].attach==='board'?this.board:findBone(characterRoot,ROLES[role].attach);if(!target){s.status='awaiting-compatible-bone';return;}if(s.instance&&s.attachedTo===target)return;this.detach(role);const inst=T.SkeletonUtils?T.SkeletonUtils.clone(s.template):s.template.clone(true);inst.name='Equipment:'+role;inst.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});const off=s.offset||{};if(off.position)inst.position.fromArray(off.position);if(off.rotation)inst.rotation.fromArray(off.rotation);if(off.scale)inst.scale.setScalar(off.scale);if(role==='skateboard'){for(const c of this.board.children)if(!c.name.startsWith('Equipment:'))c.visible=false;const bb=new T.Box3().setFromObject(inst);this.board.userData.deckTop=bb.max.y;}target.add(inst);s.instance=inst;s.attachedTo=target;if(s.animations?.length){s.mixer=new T.AnimationMixer(inst);for(const c of s.animations)s.mixer.clipAction(c).play();}}
    // ctx: {chapter, era, onBoard, l04Downloaded, samiraConsentYes, auraEnabled, characterRoot, speed}
    sync(ctx,dt){for(const role of Object.keys(ROLES)){const s=this.slots[role],allowed=equipmentAllowed(role,ctx);s.visible=allowed;if(s.url&&!s.template&&!s.pending&&!s.failed&&allowed){this.loadURL(role,s.url).catch(()=>{s.failed=true;});}
        if(allowed&&s.template)this.attach(role,ctx.characterRoot);
        if(s.instance)s.instance.visible=allowed;if(!allowed&&s.instance&&role!=='skateboard')this.detach(role);if(s.mixer&&allowed)s.mixer.update(dt||0);}
      if(this.board.visible&&ctx.onBoard)spinBoard(this.board,ctx.speed||0,dt||0);}
    clearCharacter(){for(const role of ['headphones','energyTails'])this.detach(role);}
    status(){const out={};for(const [k,s] of Object.entries(this.slots))out[k]={visible:s.visible&&(k==='skateboard'?true:!!s.instance),loaded:!!s.template,source:s.source||(k==='skateboard'&&this.board.userData.heroBoard?'procedural-hero-board':null),status:s.status,attached:!!s.instance,report:s.report||null};out.deckTop=this.board.userData.deckTop??null;out.errors=this.errors.slice();return out;}
  }
  Object.assign(W,{EquipmentRig,EQUIPMENT_ROLES:ROLES,equipmentAllowed,validateEquipment,buildHeroBoard,spinBoard,findBone,characterEraFor,HERO_BOARD:BOARD});
})(globalThis.WorldRebirth);
