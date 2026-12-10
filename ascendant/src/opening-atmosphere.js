(function(W){
  'use strict';
  const TAU=Math.PI*2;
  function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
  class RoomKit{
    constructor(T,parent,style){this.T=T;this.style=style;this.group=new T.Group();this.group.name='Opening atmosphere: '+style.name;parent.add(this.group);this.materials=new Map();this.textures=new Map();this.moving=[];this.featureCounts={};}
    count(name){this.featureCounts[name]=(this.featureCounts[name]||0)+1;}
    texture(kind){if(this.textures.has(kind))return this.textures.get(kind);const T=this.T,c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),r=rng(381+kind.length*117);x.fillStyle=kind==='wood'?'#b09a7e':kind==='rubber'?'#a7b0aa':kind==='linen'?'#eee9dc':'#e8e9e2';x.fillRect(0,0,256,256);
      for(let i=0;i<8500;i++){const v=r()>.5?255:35;x.fillStyle='rgba('+v+','+v+','+v+','+(kind==='linen'?.025:.018+r()*.04)+')';x.fillRect(r()*256,r()*256,.7+r()*1.3,.7+r()*1.5);}
      if(kind==='wood'){for(let i=0;i<85;i++){const xx=r()*256;x.strokeStyle='rgba(75,52,31,'+(.025+r()*.05)+')';x.lineWidth=.3+r();x.beginPath();x.moveTo(xx,0);for(let y=0;y<=256;y+=16)x.lineTo(xx+Math.sin(y*.025+i)*2,y);x.stroke();}x.fillStyle='rgba(54,43,29,.14)';x.fillRect(0,0,1,256);}
      if(kind==='linen'){x.strokeStyle='rgba(126,123,113,.075)';x.lineWidth=.5;for(let i=0;i<256;i+=3){x.beginPath();x.moveTo(i,0);x.lineTo(i,256);x.moveTo(0,i);x.lineTo(256,i);x.stroke();}}
      if(kind==='vinyl'){x.fillStyle='rgba(94,111,105,.09)';x.fillRect(0,0,1,256);x.fillRect(0,0,256,1);}
      if(kind==='linoleum'){x.fillStyle='#5c6158';x.fillRect(0,0,256,256);x.strokeStyle='rgba(28,30,26,.45)';x.lineWidth=2;for(let i=0;i<=256;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i,256);x.moveTo(0,i);x.lineTo(256,i);x.stroke();}x.fillStyle='rgba(20,18,14,.08)';for(let i=0;i<40;i++)x.fillRect(r()*256,r()*256,18,2);}
      const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2;this.textures.set(kind,t);return t;}
    mat(name,color,options={}){if(this.materials.has(name))return this.materials.get(name);const o={color,roughness:.89,...options};if(o.texture){o.map=this.texture(o.texture);delete o.texture;}const m=new this.T.MeshStandardMaterial(o);const family=W.artSurfaces?.family(name,options.texture,this.style);if(family)W.artSurfaces.material(m,family);this.materials.set(name,m);return m;}
    add(g,m,x=0,y=0,z=0,parent=this.group){const o=new this.T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!m.transparent;o.receiveShadow=true;if(m.transparent)o.userData.dynamic=true;parent.add(o);return o;}
    box(w,h,d,m,x,y,z,parent=this.group){const T=this.T,g=new T.BoxGeometry(w,h,d),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<u.count;i++){const a=Math.abs(n.getX(i))>.5?[p.getZ(i),p.getY(i)]:Math.abs(n.getY(i))>.5?[p.getX(i),p.getZ(i)]:[p.getX(i),p.getY(i)];u.setXY(i,a[0]*1.7,a[1]*1.7);}return this.add(g,m,x,y,z,parent);}
    rounded(w,h,d,m,x,y,z,r=Math.min(w,h)*.11,parent=this.group){const T=this.T,s=new T.Shape(),a=-w/2,b=-h/2;r=Math.min(r,w/2,h/2);s.moveTo(a+r,b);s.lineTo(a+w-r,b);s.quadraticCurveTo(a+w,b,a+w,b+r);s.lineTo(a+w,b+h-r);s.quadraticCurveTo(a+w,b+h,a+w-r,b+h);s.lineTo(a+r,b+h);s.quadraticCurveTo(a,b+h,a,b+h-r);s.lineTo(a,b+r);s.quadraticCurveTo(a,b,a+r,b);const bevel=Math.min(.014,d*.15);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,steps:1,curveSegments:5});g.translate(0,0,-d/2);return this.add(g,m,x,y,z,parent);}
    tube(a,b,r,m,parent=this.group){const T=this.T,av=new T.Vector3(...a),bv=new T.Vector3(...b),d=bv.clone().sub(av),o=this.add(new T.CylinderGeometry(r,r,d.length(),8),m,0,0,0,parent);o.position.copy(av.add(bv).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;}
    sphere(r,m,x,y,z,scale=[1,1,1],parent=this.group){const o=this.add(new this.T.SphereGeometry(r,12,8),m,x,y,z,parent);o.scale.set(...scale);return o;}
    floor(w,d,m,x=0,z=0,y=.016){const T=this.T,g=new T.PlaneGeometry(w,d);for(let i=0;i<g.attributes.uv.count;i++)g.attributes.uv.setXY(i,g.attributes.position.getX(i)*.65,g.attributes.position.getY(i)*.65);const o=this.add(g,m,x,y,z);o.rotation.x=-Math.PI/2;o.castShadow=false;return o;}
    panelTexture(draw,w=512,h=256){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new this.T.CanvasTexture(c);t.encoding=this.T.sRGBEncoding;return t;}
    print(title,subtitle,w,h,x,y,z,opts={}){const T=this.T,t=this.panelTexture((c,W,H)=>{c.fillStyle=opts.bg||'#d9ddd4';c.fillRect(0,0,W,H);c.fillStyle=opts.ink||'#435450';c.fillRect(25,25,5,H-50);c.font='600 '+Math.floor(H*.17)+'px sans-serif';c.fillText(title,48,H*.40,W-70);c.font=Math.floor(H*.10)+'px sans-serif';c.fillText(subtitle,48,H*.68,W-70);});const o=this.add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,side:T.DoubleSide}),x,y,z);o.rotation.y=opts.yaw||0;o.castShadow=false;this.count('surface-sign');return o;}
    chair(x,z,rotation=0){const T=this.T,g=new T.Group();g.position.set(x,0,z);g.rotation.y=rotation;this.group.add(g);const metal=this.mat('steel',this.style.palette.steel,{metalness:.55,roughness:.42}),cloth=this.mat('upholstery',this.style.palette.accent,{texture:'linen'});this.rounded(.58,.12,.56,cloth,0,.48,0,.07,g);this.rounded(.58,.57,.10,cloth,0,.84,-.24,.08,g);for(const xx of [-.24,.24]){this.tube([xx,.08,.19],[xx,.48,.19],.022,metal,g);this.tube([xx,.08,-.21],[xx,.70,-.21],.022,metal,g);this.tube([xx,.66,-.19],[xx,.66,.22],.022,metal,g);}this.addCollider?.(x,z,.64,.64,1.15);this.count('chair');return g;}
    plant(x,z,size=1){const p=this.style.palette,pot=this.mat('ceramic',p.cloth,{roughness:.68}),leaf=this.mat('leaves',0x687d61,{roughness:.95}),stem=this.mat('plant-stem',0x66704f);this.add(new this.T.CylinderGeometry(.22*size,.16*size,.38*size,16),pot,x,.19*size,z);const r=rng(49);for(let i=0;i<9;i++){const a=i*2.4,tip=[x+Math.cos(a)*(.17+r()*.22)*size,(.7+r()*.35)*size,z+Math.sin(a)*.28*size];this.tube([x,.3*size,z],tip,.008*size,stem);const l=this.sphere(.16*size,leaf,...tip,[.55,1.6,.21]);l.rotation.z=Math.sin(a)*.5;l.rotation.y=a;}this.addCollider?.(x,z,.40*size,.40*size,.46*size);this.count('plant');}
    book(x,y,z,color=0x8d8171,w=.18,h=.30){const cover=this.mat('book-'+color,color,{roughness:.97});this.rounded(w,h,.055,cover,x,y+h/2,z,.012);this.box(w*.80,h*.91,.042,this.mat('paper',0xd7d0ba),x,y+h/2,z+.011);}
    taskLamp(x,y,z){const metal=this.mat('lamp-metal',this.style.palette.steel,{roughness:.36,metalness:.65});this.add(new this.T.CylinderGeometry(.15,.16,.04,16),metal,x,y,z);this.tube([x,y,z],[x+.08,y+.39,z],.022,metal);this.tube([x+.08,y+.39,z],[x-.12,y+.66,z],.022,metal);const shade=this.add(new this.T.ConeGeometry(.19,.20,16,1,true),metal,x-.12,y+.64,z);shade.rotation.z=.17;this.sphere(.06,this.mat('lamp-glow',0xf2d8ac,{emissive:0xe5b978,emissiveIntensity:.32}),x-.12,y+.55,z,[1,.32,1]);const light=new this.T.PointLight(0xffd5a1,.30,3.4,2);light.position.set(x-.1,y+.5,z);this.group.add(light);this.count('task-lamp');}
    shell(room,addCollider,night=false){const T=this.T,p=this.style.palette,{w,d,h}=room,wall=this.mat('plaster',p.plaster,{texture:'plaster'}),trim=this.mat('room-trim',p.steel,{roughness:.6}),floor=this.mat('vinyl',night?0x7a7569:0xb9c5bc,{texture:night?'wood':'vinyl'});this.floor(w,d,floor);
      const cutW=Math.min(w*.61,7.5),cutBottom=1.0,cutTop=h-.46;
      this.box((w-cutW)/2,h,.20,wall,-(w+cutW)/4,h/2,-d/2);this.box((w-cutW)/2,h,.20,wall,(w+cutW)/4,h/2,-d/2);this.box(cutW,cutBottom,.20,wall,0,cutBottom/2,-d/2);this.box(cutW,h-cutTop,.20,wall,0,(h+cutTop)/2,-d/2);
      this.box(.20,h,d,wall,-w/2,h/2,0);this.box(.20,h,d,wall,w/2,h/2,0);this.box(w,h,.20,wall,0,h/2,d/2);
      addCollider(0,-d/2,w,.2,h);addCollider(-w/2,0,.2,d,h);addCollider(w/2,0,.2,d,h);addCollider(0,d/2,w,.2,h);
      for(const xx of [-cutW/2,cutW/2])this.box(.07,cutTop-cutBottom,.23,trim,xx,(cutTop+cutBottom)/2,-d/2+.035);for(const yy of [cutBottom,cutTop])this.box(cutW+.12,.07,.24,trim,0,yy,-d/2+.04);
      for(const xx of [-cutW/6,cutW/6])this.box(.045,cutTop-cutBottom,.16,trim,xx,(cutTop+cutBottom)/2,-d/2+.04);
      this.box(cutW+.25,.11,.46,this.mat('sill',p.cloth),0,cutBottom-.035,-d/2+.15);
      const outside=this.panelTexture((c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,night?'#3d566b':'#bdcfcb');g.addColorStop(1,night?'#7e8c8f':'#eddcc0');c.fillStyle=g;c.fillRect(0,0,W,H);const r=rng(113);for(let i=0;i<25;i++){const x=i*24-15,hh=28+r()*65;c.fillStyle=night?'#465865':'#8f9d98';c.fillRect(x,H-hh,16+r()*18,hh);c.fillStyle=night?'#b7ab8c':'#bcc6ba';for(let yy=H-hh+7;yy<H;yy+=13)c.fillRect(x+5,yy,3,5);}c.globalAlpha=.2;c.fillStyle='#eff0dc';c.fillRect(0,H*.38,W,12);});
      const view=this.add(new T.PlaneGeometry(cutW,cutTop-cutBottom),new T.MeshBasicMaterial({map:outside}),0,(cutTop+cutBottom)/2,-d/2-.13);view.castShadow=false;view.userData.legacyView=true;
      for(const xx of [-w/2+.13,w/2-.13])this.box(.07,.14,d-.12,trim,xx,.10,0);for(const zz of [-d/2+.13,d/2-.13])this.box(w-.12,.14,.07,trim,0,.10,zz);
      const ceiling=this.add(new T.PlaneGeometry(w,d),this.mat('ceiling',night?0x77817e:0xd3d8cf),0,h,0);ceiling.rotation.x=Math.PI/2;ceiling.castShadow=false;
      this.cameraCeiling={minX:-w/2,maxX:w/2,minZ:-d/2,maxZ:d/2,minY:h-.05,topY:h+.12,cameraOnly:true};
      const door=this.rounded(1.1,2.32,.10,this.mat('door',p.cloth),w/2-.115,1.16,d/2-1.8,.08);door.rotation.y=-Math.PI/2;this.tube([w/2-.22,1.02,d/2-1.8],[w/2-.22,1.02,d/2-1.45],.018,trim);this.count('room-shell');
      return {cutW,cutBottom,cutTop};
    }
    curtains(x,z,width,height,y){const T=this.T,mat=this.mat('curtains',this.style.palette.cloth,{texture:'linen',side:T.DoubleSide,roughness:1}),v=[],u=[],idx=[],n=32;for(let i=0;i<=n;i++){const xx=(i/n-.5)*width,fold=Math.cos(i/n*Math.PI*12)*.055;v.push(xx,-height/2,fold,xx,height/2,fold);u.push(i/n*2,0,i/n*2,3);if(i<n){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(idx);g.computeVertexNormals();const curtain=this.add(g,mat,x,y,z);curtain.userData.dynamic=true;this.moving.push({object:curtain,z,phase:x,kind:'curtain'});this.count('curtain');}
    tick(dt,time,reduced){for(const m of this.moving){if(m.kind==='curtain')m.object.position.z=m.z+(reduced?0:Math.sin(time*.7+m.phase)*.008);else if(m.kind==='wave'&&!reduced)m.texture.offset.x=(time*.15)%1;}}
  }
  function ward(k,c){const T=k.T,p=k.style.palette,shell=k.shell(k.style.room,c.addCollider),steel=k.mat('steel',p.steel,{metalness:.6,roughness:.42}),linen=k.mat('bed-linen',p.cloth,{texture:'linen'}),dark=k.mat('dark-hardware',0x4f5b60,{roughness:.7});
    k.rounded(1.18,.32,2.28,k.mat('mattress',0xc5cabe,{texture:'linen'}),0,.91,0,.12);k.rounded(1.2,.17,2.42,dark,0,.66,0,.06);k.rounded(1.25,.55,.095,k.mat('bedframe',0xc3cdc4,{roughness:.6}),0,.9,-1.22,.10);k.rounded(1.22,.4,.10,k.mat('bedframe',0xc3cdc4),0,.77,1.22,.08);
    for(const x of [-.46,.46])for(const z of [-.86,.86]){k.tube([x,.24,z],[x,.68,z],.038,steel);const wheel=k.add(new T.CylinderGeometry(.10,.10,.05,12),dark,x,.15,z);wheel.rotation.z=Math.PI/2;}
    for(const x of [-.7,.7]){for(const z of [-.78,.78])k.tube([x,.62,z],[x,1.12,z],.024,steel);k.tube([x,1.12,-.78],[x,1.12,.78],.026,steel);k.tube([x,.9,-.78],[x,.9,.78],.018,steel);}
    const pillow=k.sphere(.30,linen,0,1.14,-.78,[1.45,.28,.90]);
    const patient=c.buildCharacter({isTenkoshi:true,sleeping:true,hoodie:0x919e99,jeans:0x8c9994});patient.position.set(0,1.35,.94);patient.rotation.x=-Math.PI/2;patient.userData.armL.rotation.z=-.035;patient.userData.armR.rotation.z=.035;patient.userData.dynamic=true;k.group.add(patient);
    const v=[],uv=[],ids=[],nx=24,nz=28;for(let j=0;j<=nz;j++){const z=-.08+j/nz*1.12;for(let i=0;i<=nx;i++){const x=(i/nx-.5)*1.04,y=1.23+.12*Math.cos(x*Math.PI/.95)+.012*Math.sin(z*29+x*8);v.push(x,y,z);uv.push(i/nx,j/nz);if(i<nx&&j<nz){const a=j*(nx+1)+i;ids.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2);}}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ids);g.computeVertexNormals();k.add(g,linen).userData.art63Replace=true;
    k.chair(-2.15,.9,.27);k.rounded(.75,.8,.50,k.mat('cabinet',p.cloth),-2.30,.4,-1.35,.04);k.box(.79,.055,.53,k.mat('oak',p.wood,{texture:'wood'}),-2.30,.84,-1.35);k.taskLamp(-2.37,.87,-1.35);k.book(-2.16,.88,-1.25,0x8c7763,.16,.24);const grip=k.box(.17,.014,.28,k.mat('grip-tape',0x3e4140,{texture:'rubber'}),-2.1,.884,-1.5);grip.rotation.y=-.25;k.count('grip-tape-keepsake');
    // Matte monitor housing, real screen, wave strip and a restrained foreign-process diagnostic.
    k.tube([1.55,.1,-.85],[1.55,1.68,-.85],.032,steel);for(const x of [1.23,1.87])k.tube([1.55,.12,-.85],[x,.07,-.85],.025,steel);
    k.rounded(.85,.60,.14,dark,1.55,1.68,-.85,.055);
    k.print('OBSERVATION','LOCAL MESH / ORIGINAL LOG',.73,.44,1.55,1.68,-.765,{bg:'#243c41',ink:'#bed0c2'});
    const wave=k.panelTexture((x,w,h)=>{x.fillStyle='#243c41';x.fillRect(0,0,w,h);x.strokeStyle='#b7cabb';x.lineWidth=3;x.beginPath();for(let i=0;i<=w;i++){const t=i/w,a=(t*4)%1,y=h*.56-(a>.64&&a<.68?Math.sin((a-.64)/.04*Math.PI)*h*.35:a>.58&&a<.62?-h*.13:Math.sin(t*TAU*5)*h*.025);i?x.lineTo(i,y):x.moveTo(i,y);}x.stroke();},512,96);wave.wrapS=T.RepeatWrapping;const w=k.add(new T.PlaneGeometry(.69,.09),new T.MeshBasicMaterial({map:wave}),1.55,1.67,-.75);w.castShadow=false;k.moving.push({kind:'wave',texture:wave});
    k.print('FOREIGN PROCESS','ORIGIN UNRESOLVED',.70,.13,1.55,1.49,-.75,{bg:'#29343a',ink:'#d09c92'});
    // Headwall equipment and privacy curtains frame the caregiver, leaving the person central.
    k.rounded(3.5,.20,.12,k.mat('headwall',0xb2c1b9),0,1.53,-2.35,.05);for(const x of [-.8,0,.8])k.rounded(.17,.11,.04,k.mat('socket',0xe0e4db),x,1.53,-2.27,.015);
    k.tube([2.35,.08,-1.7],[2.35,2.45,-1.7],.025,steel);k.tube([2.15,2.45,-1.7],[2.55,2.45,-1.7],.018,steel);k.rounded(.17,.33,.10,k.mat('iv-bag',0xc0d0c6,{transparent:true,opacity:.7}),2.35,2.15,-1.7,.025);k.tube([2.35,1.98,-1.69],[1.1,1.1,-.3],.006,k.mat('tube',0xb2c1b6));
    k.curtains(-3.9,-4.98,1.12,2.35,2.15);k.curtains(3.9,-4.98,1.12,2.35,2.15);k.tube([-4.65,3.43,-4.91],[4.65,3.43,-4.91],.026,steel);
    k.plant(3.65,-4.25,.85);k.print('CARE / OBSERVATION','RETAIN THE ORIGINAL RECORD',1.4,.50,-3.8,2.3,-5.16);k.box(.7,.025,.3,k.mat('small-table',p.wood),3.35,.6,2.3);k.chair(3.3,2.8,-.6);
    k.count('patient-resting');k.count('caregiver-room');return patient;
  }
  function rehabilitation(k,c){const T=k.T,p=k.style.palette;k.shell(k.style.room,c.addCollider);const steel=k.mat('rehab-steel',p.steel,{metalness:.62,roughness:.36}),rubber=k.mat('walk-rubber',0x5d6b62,{texture:'rubber',roughness:.94}),timber=k.mat('oak',p.wood,{texture:'wood'});
    // The shell vinyl is the pale clinical plane. Cover it with a darker linoleum so the room reads as a floor, not a white slab. Colliders stay on the shell.
    const {w,d}=k.style.room;k.floor(w-.2,d-.2,k.mat('therapy-floor',0x6a675c,{texture:'linoleum',roughness:.94}),0,0,.02);k.count('therapy-floor');
    k.floor(3.8,12,rubber,0,.45,.03);for(const x of [-1.3,1.3])for(const z of [-4.5,-1.5,1.5,4.5]){k.tube([x,.06,z],[x,1.05,z],.035,steel);k.rounded(.24,.045,.30,k.mat('rubber-foot',0x6b7b74),x,.05,z,.03);}
    // Windows, timber wall rails, storage and therapy furniture define the room's purpose.
    for(const x of [-11.48,11.48]){k.box(.10,.14,21,timber,x,1.08,-.4);k.box(.13,.065,21,steel,x,1.15,-.4);}
    for(const z of [-7.4,-1.3,5.0]){const frame=k.rounded(3.4,1.75,.065,k.mat('side-window',0xb1c7c2,{roughness:.55}),-11.64,2.35,z,.10);frame.rotation.y=Math.PI/2;const rail=k.box(.16,.08,3.6,steel,-11.5,1.46,z);}
    k.rounded(4.5,.55,.8,timber,8.25,.46,6.25,.08);for(const x of [6.55,9.95]){k.box(.10,.45,.55,steel,x,.24,6.25);}k.chair(7.3,8.4,.1);k.chair(8.3,8.4,.1);
    k.box(4.9,2.4,.40,k.mat('storage',0x8f9d91),8.0,1.2,-6.8);for(let y=.4;y<2.4;y+=.55)k.box(4.7,.06,.6,timber,8.0,y,-6.48);
    for(let i=0;i<9;i++){const m=k.mat('therapy-'+i%3,[0x8e9e9b,0xa99c86,0x7c9389][i%3],{roughness:1});const roll=k.add(new T.CylinderGeometry(.17,.17,.68,16),m,6.3+(i%3)*.65,.66+Math.floor(i/3)*.56,-6.5);roll.rotation.z=Math.PI/2;}
    for(const [x,z,col] of [[8,1,0x9caa98],[9.5,1,0x819b98]])k.sphere(.56,k.mat('ball-'+col,col,{roughness:.78}),x,.56,z);
    const mirror=k.rounded(6.4,1.75,.05,k.mat('mirror-panel',0xa9bbb9,{metalness:.6,roughness:.30}),11.64,2.0,-.5,.06);mirror.rotation.y=-Math.PI/2;k.box(.09,.075,6.6,timber,11.55,1.1,-.5);
    k.print('REHABILITATION','A LITTLE FARTHER, AT YOUR OWN PACE',3.2,.58,-6.1,2.65,-12.64);k.print('MOVEMENT / REST','SUPPORT IS WITHIN REACH',2.0,.58,8.0,3.1,-6.53);k.plant(-10.3,9.9,1.25);k.plant(10.4,-11.4,1.2);
    // Keep the original three pad objects dynamic so their hit feedback remains visible.
    c.rehabPads.forEach((pad,i)=>{pad.mesh.userData.dynamic=true;pad.mesh.material=new T.MeshStandardMaterial({color:0xb77b6e,roughness:.91});const ring=k.add(new T.TorusGeometry(.98,.018,6,48),steel,pad.x,.105,pad.z);ring.rotation.x=Math.PI/2;const number=k.print(String(i+1),'',.44,.33,pad.x,.111,pad.z,{bg:'#b77b6e',ink:'#f0e9d5'});number.rotation.x=-Math.PI/2;});
    for(let z=4;z>-9;z-=1.3)k.floor(.10,.44,k.mat('path-mark',0xe4dfcb),-.02,z,.03);
    for(const x of [-5.5,5.5])for(const z of [-5,4]){k.rounded(2.8,.09,.13,k.mat('light-fixture',0xa4b4ae),x,4.08,z,.025);k.rounded(2.55,.025,.10,k.mat('light-diffuser',0xdce3d5,{emissive:0xbac9bf,emissiveIntensity:.18}),x,4.02,z,.012);}
    c.addCollider(8,-6.8,4.9,.62,2.4);c.addCollider(8.25,6.25,4.5,.8,.73);for(const x of [8,9.5])c.addCollider(x,1,1.12,1.12,1.12);k.count('therapy-space');
  }
  function laboratory(k,c){const T=k.T,p=k.style.palette;k.shell(k.style.room,c.addCollider,true);const wood=k.mat('workbench-oak',p.wood,{texture:'wood'}),steel=k.mat('lab-steel',p.steel,{metalness:.5,roughness:.52}),paper=k.mat('paper',0xd6cfb8),ink=k.mat('instrument-case',0x35454c,{roughness:.8});
    // One cabinet and one top. The working surface stays at y=1.07 so the notebook, books and lamp keep their places. No second slab.
    const carcass=k.mat('bench-carcass',0x3c4744,{roughness:.86});
    k.box(3.72,.62,1.55,carcass,-6,.48,3);k.box(3.55,.09,1.42,k.mat('toe-kick',0x242a28),-6,.07,3.08);
    k.box(4.22,.055,2.02,wood,-6,1.042,3);k.count('built-counter');
    k.taskLamp(-7.2,1.08,2.63);k.chair(-6,4.25,0);
    k.rounded(.65,.25,.45,ink,-6.2,1.2,2.7,.03);k.print('BASELINE','ORIGINAL / RETAINED',.49,.16,-6.2,1.21,2.94,{bg:'#26383f',ink:'#d2c6a6'});
    for(let i=0;i<5;i++)k.book(-7.8+i*.22,1.08,2.33,[0x777f78,0x9a8166,0x596d70][i%3],.16,.24+i%2*.05);
    const page=k.box(.42,.008,.55,paper,-5.2,1.075,3.1);page.rotation.y=-.17;
    // Low instrument cables follow the bench edge, with a tidy physical cable tray.
    for(let i=0;i<4;i++){const pts=[new T.Vector3(-6.2+i*.10,1.09,2.54),new T.Vector3(-5.6+i*.10,1.07,2.35),new T.Vector3(-4.2,1.06,2.40+i*.07)];k.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),14,.008,5,false),ink);}
    k.box(5.4,2.85,.45,k.mat('shelves',0x485a60),-7,1.425,-6.5);for(const y of [.4,1.0,1.6,2.2,2.8])k.box(5.35,.065,.64,wood,-7,y,-6.26);c.addCollider(-7,-6.5,5.4,.65,2.85);
    for(let i=0;i<18;i++){const x=-9.3+(i%6)*.84,y=.44+Math.floor(i/6)*.6;for(let j=0;j<3;j++)k.book(x+j*.19,y,-6.18,[0x7c8e85,0x967d63,0x576e76][(i+j)%3],.14,.31+(i%3)*.025);}
    // Pinned working charts give the archive a physical location without inventing discoveries.
    k.box(5.6,1.4,.055,k.mat('pinboard',0x716b58,{roughness:1}),7,2.7,-6.79);for(let i=0;i<5;i++){const x=4.9+i*1.03;k.print(i===2?'ORIGINAL LOG':'OBSERVATION',i===2?'DO NOT SYNCHRONIZE':'ONE VARIABLE / ONE RECORD',.85,1.04,x,2.7,-6.75,{bg:'#c7c5ae',ink:'#4c5b59'});}
    k.box(2.72,.56,1.02,carcass,7,.46,-5);k.box(3.22,.055,1.4,wood,7,1.042,-5);k.count('built-counter');k.chair(7,-3.8,0);k.taskLamp(7.9,1.1,-5.2);k.rounded(.86,.52,.12,ink,6.6,1.43,-5.1,.04);k.print('MESSAGE WINDOW','A CONVERSATION LEFT OPEN',.72,.38,6.6,1.43,-5.02,{bg:'#2c4149',ink:'#c2c9b7'});
    k.plant(10.2,-10.8,1.15);k.box(.46,1.8,1.3,k.mat('locker',0x697b7b),10.9,.9,7.5);k.print('RESEARCH / ORIGINALS','KEEP THE FAILURE PAGES',2.9,.55,8.7,2.95,-12.64,{bg:'#b5b69f',ink:'#405251'});
    // Purpose-built physical consoles replace the old bright marker pillars.
    for(const target of c.interactables){if(!target.body)continue;target.body.visible=false;if(target.indicator){target.indicator.scale.setScalar(.3);target.indicator.position.y=1.24;target.indicator.position.z+=.14;}
      k.rounded(.56,.08,.46,steel,target.x,.055,target.z,.07);k.rounded(.16,.67,.16,steel,target.x,.42,target.z,.035);const housing=k.rounded(.67,.46,.17,ink,target.x,.97,target.z,.055);housing.rotation.x=-.14;
      const screen=k.print(target.label.toUpperCase(),'LOCAL / ORIGINAL RECORD',.55,.33,target.x,.97,target.z+.10,{bg:'#24363e',ink:'#c5cbb6'});screen.rotation.x=-.14;c.addCollider(target.x,target.z,.64,.44,1.25);k.count('functional-console');}
    // Architectural supports, overhead services and physical task lighting unify the workshop.
    for(const z of [-9,-2,5]){k.rounded(.30,.35,23,steel,0,4.13,z,.055).rotation.y=Math.PI/2;}
    for(const x of [-10.5,10.5])k.tube([x,3.8,-11.8],[x,3.8,11.8],.055,steel);
    k.count('workshop');
  }
  function park(k,c){const T=k.T,p=k.style.palette,wood=k.mat('park-wood',p.wood,{texture:'wood'}),metal=k.mat('park-metal',p.steel,{metalness:.6,roughness:.48}),stone=k.mat('curb',0xa49e8d,{texture:'plaster'});
    // A retained, lived-in park: low curb, drinking fountain, waste bin and authored planters.
    for(const z of [-21.9,20.4]){k.box(43,.12,.20,stone,0,.07,z);c.addCollider(0,z,43,.2,.13);}
    for(const [x,z] of [[-20,9],[-20,-8],[21,6]]){k.rounded(.57,.83,.55,metal,x,.42,z,.08);k.add(new T.CylinderGeometry(.20,.20,.09,16),metal,x,.90,z);c.addCollider(x,z,.57,.55,.94);k.count('bin');}
    k.rounded(.48,.85,.44,stone,-8.5,-.005+.425,-14.3,.06);k.add(new T.CylinderGeometry(.26,.24,.10,18),metal,-8.5,.89,-14.3);k.tube([-8.44,.94,-14.34],[-8.44,1.03,-14.34],.022,metal);
    for(const [x,z] of [[-20,18],[20,-20]]){k.rounded(2.4,.40,1.2,wood,x,.20,z,.07);for(let i=0;i<8;i++){const a=i*2.4;k.sphere(.22,k.mat('park-shrub',0x7a8564),x+Math.cos(a)*.75,.55+(i%3)*.12,z+Math.sin(a)*.35,[1.25,.8,1]);}}
    // Faint wear at the landing spots; the decals sit on the existing collision geometry.
    c.addCollider(-8.5,-14.3,.50,.46,1.03);
    const tread=k.panelTexture((c,w,h)=>{c.clearRect(0,0,w,h);const r=rng(740);for(let i=0;i<180;i++){const x=r()*w,y=r()*h;c.strokeStyle='rgba(54,49,42,'+(r()*.065)+')';c.lineWidth=.5+r()*2;c.beginPath();c.moveTo(x,y);c.lineTo(x+10+r()*55,y+2+r()*3);c.stroke();}});
    for(const [x,z,w,d] of [[-2,6,8,2.6],[12,-5.35,7.5,1.6],[1,12,4,2]]){const o=k.add(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:tread,transparent:true,depthWrite:false,opacity:.7,polygonOffset:true,polygonOffsetFactor:-1}),x,.038,z);o.rotation.x=-Math.PI/2;o.castShadow=false;}
    k.count('park-finish');
  }
  function applyOpeningAtmosphere(chapter,c){const style=W.OPENING_STYLE.chapters[chapter];if(!style)return null;const T=c.T,k=new RoomKit(T,c.group,style);k.addCollider=c.addCollider;c.scene.fog=new T.FogExp2(style.fog,style.fogDensity);c.hemi.color.setHex(style.hemi);c.hemi.groundColor.setHex(style.ground);c.hemi.intensity=style.hemiIntensity;c.sun.color.setHex(style.sun);c.sun.intensity=style.sunIntensity;c.sun.position.set(...style.sunPosition);
    if(chapter!=='P01'){c.scene.background=new T.Color(style.fog);c.sun.shadow.camera.left=-16;c.sun.shadow.camera.right=16;c.sun.shadow.camera.top=16;c.sun.shadow.camera.bottom=-16;c.sun.shadow.camera.updateProjectionMatrix();}else{c.sun.shadow.camera.left=c.sun.shadow.camera.bottom=-36;c.sun.shadow.camera.right=c.sun.shadow.camera.top=36;c.sun.shadow.camera.updateProjectionMatrix();}
    if(chapter==='P01')park(k,c);else if(chapter==='P02')ward(k,c);else if(chapter==='P03')rehabilitation(k,c);else if(chapter==='P04')laboratory(k,c);if(k.cameraCeiling)c.colliders.push(k.cameraCeiling);
    return {chapter,style:style.name,features:k.featureCounts,tick:(dt,time,reduced)=>k.tick(dt,time,reduced),group:k.group};
  }
  Object.assign(W,{RoomKit,applyOpeningAtmosphere});
})(globalThis.WorldRebirth);
