(function(W){
  'use strict';
  class OpeningCinematic{
    constructor(T,container,buildCharacter){this.T=T;this.container=container;this.buildCharacter=buildCharacter;this.renderer=null;this.framings=[[[0,2.15,-2.75],[0,2.13,-2.5],[0,1.8,.3]], [[-3.5,2.5,-2.4],[-2.8,2.2,-1.9],[0,1.8,.1]], [[.95,2.3,-.15],[.75,2.25,.1],[0,1.94,.65]], [[0,2.4,-3.8],[0,2.35,-4.4],[0,1.4,-22]], [[-8,4,3],[-7,4,5],[0,.6,16]], [[-7,4,5],[-7,4,5],[0,.6,16]]];}
    start(){if(this.renderer)return;const T=this.T;this.canvas=document.createElement('canvas');this.canvas.id='c00-realtime';this.canvas.style.cssText='width:100%;height:100%;display:block';this.container.prepend(this.canvas);
      this.renderer=new T.WebGLRenderer({canvas:this.canvas,antialias:true});this.renderer.outputEncoding=T.sRGBEncoding;this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.35));this.renderer.toneMapping=T.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.1;
      this.scene=new T.Scene();this.scene.background=new T.Color(0xad8875);this.scene.fog=new T.FogExp2(0xad8875,.014);this.camera=new T.PerspectiveCamera(48,2,.08,180);this.scene.add(new T.HemisphereLight(0xffdfb4,0x4b515e,1.1));const sun=new T.DirectionalLight(0xffd4a4,1.3);sun.position.set(-15,20,-10);this.scene.add(sun);
      const mat=(col,rough=.75)=>new T.MeshStandardMaterial({color:col,roughness:rough});const trim=mat(0x434c53,.4),body=mat(0x425867,.5),rubber=mat(0x242527),seat=mat(0x4d4640);
      this.car=new T.Group();this.scene.add(this.car);
      const box=(w,h,d,m,x,y,z,parent=this.car)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);parent.add(o);return o;};
      box(2.18,.65,4.45,body,0,.82,0);box(1.95,.20,1.15,body,0,1.18,-1.65);box(2.3,.14,4.7,trim,0,.52,0);
      for(const x of [-1.01,1.01])for(const z of [-1.25,1.3]){const w=new T.Mesh(new T.CylinderGeometry(.4,.4,.25,20),rubber);w.rotation.z=Math.PI/2;w.position.set(x,.4,z);this.car.add(w);}
      for(const x of [-1.02,1.02])for(const z of [-1.05,1.65])box(.065,1.16,.09,trim,x,1.77,z);box(2.1,.08,.09,trim,0,2.34,-1.05);box(2.1,.08,.09,trim,0,2.34,1.65);
      this.roof=box(2,.08,2.85,trim,0,2.39,.3);box(1.8,.35,.28,seat,0,1.3,-1.2);
      this.emergency=[new T.PointLight(0xad554a,0,18,2),new T.PointLight(0x607da6,0,18,2)];this.emergency[0].position.set(-5,1.2,24);this.emergency[1].position.set(5,1.2,24);this.scene.add(...this.emergency);
      this.occupants=[];
      // Exactly five staged occupants: Kaito/Aya front, coworker/Tenkōshi/Rin rear.
      const positions=[[-.55,-.7,0x1e2024,0x201a17],[.55,-.7,0x3f383d,0x2b2020],[-.58,.73,0x494640,0x342b23],[0,.73,0x25232b,0xf2c84b],[.58,.73,0x362c42,0x1a1720]];
      positions.forEach(([x,z,hoodie,hair],i)=>{box(.51,.18,.62,seat,x,1.0,z+.05);box(.5,.68,.15,seat,x,1.32,z+.38);const p=this.buildCharacter({hoodie,hair,jeans:0x3a4654,isTenkoshi:i===3,seated:true});p.scale.setScalar(.78);p.position.set(x,.67,z);p.rotation.y=Math.PI;p.userData.legL.rotation.x=-1.2;p.userData.legR.rotation.x=-1.2;p.traverse(o=>{if(o.isMesh&&o.material?.side===T.BackSide)o.visible=false;});this.car.add(p);this.occupants.push(p);});
      const road=box(14,.06,220,mat(0x53565a),0,-.08,-40,this.scene);const verge=box(180,.1,230,mat(0x71745d),0,-.15,-40,this.scene);
      this.markers=new T.Group();this.scene.add(this.markers);for(let i=0;i<40;i++)box(.12,.012,2.3,mat(0xc7b78d),.1,.008,-100+i*5,this.markers);
      for(const x of [-7,7])box(.12,.02,200,mat(0xbab3a4),x,0,-40,this.scene);
      for(let i=0;i<18;i++){const x=(i%2?1:-1)*(14+(i*7)%13),z=-95+i*8;const trunk=new T.Mesh(new T.CylinderGeometry(.18,.24,4,6),mat(0x504b40));trunk.position.set(x,2,z);this.scene.add(trunk);const crown=new T.Mesh(new T.SphereGeometry(2.3,9,7),mat(0x626b50));crown.position.set(x,5,z);this.scene.add(crown);}
      this.after=new T.Group();this.after.visible=false;this.scene.add(this.after);for(let i=0;i<5;i++){const p=this.buildCharacter({hoodie:i===4?0x25232b:0x3c3940,hair:i===4?0xf2c84b:0x252326});p.position.set(i===4?-7:(i%2?2.6:-2.5),0,10+i*2);if(i===4){p.rotation.z=-Math.PI/2;p.position.y=.25;}p.traverse(o=>{if(o.isMesh&&o.material?.side===T.BackSide)o.visible=false;});this.after.add(p);}
      const board=box(.26,.04,.86,mat(0x302f2d),0,1.05,.42);board.rotation.x=.12;
      this.tempA=new T.Vector3();this.tempB=new T.Vector3();this.previousShot=-1;this.resize();
    }
    resize(){if(!this.renderer)return;const r=this.container.getBoundingClientRect();this.renderer.setSize(Math.max(1,r.width),Math.max(1,r.height),false);this.camera.aspect=r.width/Math.max(1,r.height);this.camera.updateProjectionMatrix();}
    render(index,progress,time,reduced){this.start();const T=this.T,f=this.framings[index],u=reduced?.5:progress*progress*(3-2*progress);this.tempA.fromArray(f[0]);this.tempB.fromArray(f[1]);this.camera.position.lerpVectors(this.tempA,this.tempB,u);this.tempB.fromArray(f[2]);this.camera.lookAt(this.tempB);
      this.roof.visible=index>=3;this.emergency.forEach((l,i)=>l.intensity=index===4?(reduced?.3:.3+.13*Math.sin(time*2+i*Math.PI)):0);
      this.after.visible=index>=4;this.car.position.set(0,index>=4?1.2:0,index>=4?16:0);this.car.rotation.z=index>=4?2.65:0;this.car.rotation.x=index===3?-.025:0;
      this.markers.position.z=index<4&&!reduced?(time*8)%5:0;
      this.occupants.forEach((p,i)=>{p.visible=index<4;p.userData.head.rotation.y=reduced?0:Math.sin(time*.7+i)*.045;p.userData.torso.rotation.z=reduced?0:Math.sin(time*.6+i)*.012;});
      this.renderer.setClearColor(index===5?0x050507:0xad8875);this.scene.background.setHex(index===5?0x050507:0xad8875);this.scene.visible=index!==5;this.renderer.render(this.scene,this.camera);this.scene.visible=true;
      this.previousShot=index;
    }
    stop(){if(!this.renderer)return;W.disposeTree(this.scene);this.renderer.dispose();this.renderer.forceContextLoss();this.canvas.remove();this.renderer=null;}
  }
  W.OpeningCinematic=OpeningCinematic;
})(globalThis.WorldRebirth);
