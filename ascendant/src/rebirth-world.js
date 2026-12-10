(function(W){
  'use strict';
  function disposeTree(root,protectedTextures=new Set()){
    const geometries=new Set(),materials=new Set(),textures=new Set();
    root.traverse(o=>{o.userData.disposed=true;if(o.geometry&&!o.geometry.userData.persistent)geometries.add(o.geometry);for(const m of [].concat(o.material||[])){materials.add(m);for(const v of Object.values(m))if(v&&v.isTexture&&!protectedTextures.has(v)&&!v.userData?.persistent)textures.add(v);}if(o.skeleton&&o.skeleton.dispose)o.skeleton.dispose();});
    for(const x of geometries)x.dispose();for(const x of materials)x.dispose();for(const x of textures)x.dispose();
  }
  function buildPark({T,group,concrete,board}){
    const kit=new T.Group();kit.name='World Rebirth authored park kit';group.add(kit);
    const steel=new T.MeshStandardMaterial({color:0x787c7c,roughness:.38,metalness:.72});
    const timber=new T.MeshStandardMaterial({color:0x786149,roughness:.92});
    const cement=new T.MeshStandardMaterial({color:0xb1aaa0,map:concrete,roughness:.94});
    const dark=new T.MeshStandardMaterial({color:0x3c4040,roughness:.8,metalness:.3});
    function mesh(g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;kit.add(o);return o;}
    function tube(a,b,r,mat=steel){const av=new T.Vector3(...a),bv=new T.Vector3(...b),d=bv.clone().sub(av);const m=mesh(new T.CylinderGeometry(r,r,d.length(),10),mat);m.position.copy(av.add(bv).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m;}
    // A continuous oval flow bowl: analytic surface is shared with the controller.
    const v=[],uv=[],ids=[],rings=40,segments=96;
    for(let j=0;j<=rings;j++){const r=j/rings*1.16;for(let i=0;i<=segments;i++){const a=i/segments*Math.PI*2,x=-12+Math.cos(a)*5*r,z=12+Math.sin(a)*4*r;v.push(x,W.bowlHeight(x,z)+.018,z);uv.push(x*.24,z*.24);if(j<rings&&i<segments){const n=j*(segments+1)+i;ids.push(n,n+1,n+segments+1,n+1,n+segments+2,n+segments+1);}}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ids);g.computeVertexNormals();mesh(g,cement);
    const lip=[];for(let i=0;i<=96;i++){const a=i/96*Math.PI*2;lip.push(new T.Vector3(-12+Math.cos(a)*4.3,1.39,12+Math.sin(a)*3.44));}
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(lip,false,'centripetal'),120,.045,8,false),steel);
    // Curved shelter canopy, with ribs, slatted seating and a tangible service edge.
    const shape=new T.Shape();shape.moveTo(-3.7,0);shape.quadraticCurveTo(0,.65,3.7,0);shape.lineTo(3.7,-.08);shape.quadraticCurveTo(0,.52,-3.7,-.08);shape.closePath();
    const canopy=mesh(new T.ExtrudeGeometry(shape,{depth:3.7,bevelEnabled:false,curveSegments:28}),dark,-4,3.48,-17);
    for(let z=-16.8;z<-13.4;z+=.75)tube([-7.65,3.48,z],[-.35,3.48,z],.025);
    for(let i=0;i<6;i++)mesh(new T.BoxGeometry(4.7,.065,.13),timber,-4,.62,-15.16+i*.16);
    for(const x of [-6,-2]){tube([x,0,-15],[x,.58,-15],.055,dark);tube([x,.58,-15],[x,.58,-14.35],.055,dark);}
    // Drain covers, expansion strips, low curb with rounded corners and street detail.
    const metalBits=[];for(let x=-18;x<18;x+=3){metalBits.push([x,.035,-20.8,2.7,.035,.065]);}
    for(const [x,z] of [[-18,7],[3,14],[18,1]])for(let j=0;j<9;j++)metalBits.push([x-.42+j*.105,.045,z,.045,.035,.68]);
    const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),dark,metalBits.length),dummy=new T.Object3D();
    metalBits.forEach((p,i)=>{dummy.position.set(p[0],p[1],p[2]);dummy.scale.set(p[3],p[4],p[5]);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix);});kit.add(im);
    // Original wall paint / worn safety stripes; applied to physical surfaces.
    const cv=document.createElement('canvas');cv.width=512;cv.height=256;const c=cv.getContext('2d');c.clearRect(0,0,512,256);c.fillStyle='#b4ad9e';c.globalAlpha=.7;c.font='900 65px sans-serif';c.fillText('ONE MORE',20,100);c.font='20px sans-serif';c.fillText('LAST LIGHT  /  STREET COURSE',24,151);c.strokeStyle='#925341';c.lineWidth=9;c.beginPath();c.moveTo(24,185);c.bezierCurveTo(120,140,310,230,480,175);c.stroke();
    const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;const paint=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
    const decal=mesh(new T.PlaneGeometry(4.8,2.4),paint,-18,3.15,-12.975);decal.castShadow=false;
    // Water tower legs and tension braces turn the existing distant tank into a landmark.
    for(const [x,z] of [[32.5,-49.5],[35.5,-49.5],[32.5,-46.5],[35.5,-46.5]]){tube([x,0,z],[x,12.4,z],.12,dark);}
    tube([32.5,2,-46.5],[35.5,11,-46.5],.045,dark);tube([35.5,2,-46.5],[32.5,11,-46.5],.045,dark);
    const roof=mesh(new T.ConeGeometry(2.35,.8,24),dark,34,16,-48);
    const far=group.getObjectByName('Neighborhood volumes');
    if(far){const windows=[],roofParts=[],matrix=new T.Matrix4(),pos=new T.Vector3(),q=new T.Quaternion(),scale=new T.Vector3();for(let i=0;i<far.count;i++){far.getMatrixAt(i,matrix);matrix.decompose(pos,q,scale);roofParts.push([pos.x,pos.y+scale.y*.5+.17,pos.z,scale.x+.24,.34,scale.z+.25]);roofParts.push([pos.x-.8,pos.y+scale.y*.5+.65,pos.z,1.3,.65,1.2]);for(let x=pos.x-scale.x*.35;x<pos.x+scale.x*.4;x+=1.8)for(let y=1.7;y<scale.y-.8;y+=2.5)windows.push([x,y,pos.z+scale.z*.5+.04,.75,1.15,.06]);}
      for(const [data,mat] of [[roofParts,dark],[windows,new T.MeshStandardMaterial({color:0x565d64,roughness:.55,metalness:.2})]]){const batch=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat,data.length);data.forEach((p,i)=>{dummy.position.set(p[0],p[1],p[2]);dummy.scale.set(p[3],p[4],p[5]);dummy.updateMatrix();batch.setMatrixAt(i,dummy.matrix);});kit.add(batch);}}
    // A real rounded deck and visible trucks replace the provisional rectangular board.
    if(board&&W.buildHeroBoard){W.buildHeroBoard(T,board);}else if(board){const old=board.children.slice();for(const x of old){board.remove(x);disposeTree(x);}
      const outline=new T.Shape();outline.moveTo(-.14,-.32);outline.lineTo(-.14,.32);outline.quadraticCurveTo(-.14,.49,0,.49);outline.quadraticCurveTo(.14,.49,.14,.32);outline.lineTo(.14,-.32);outline.quadraticCurveTo(.14,-.49,0,-.49);outline.quadraticCurveTo(-.14,-.49,-.14,-.32);
      const deckGeo=new T.ExtrudeGeometry(outline,{depth:.025,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.006,bevelThickness:.005,curveSegments:12});deckGeo.rotateX(Math.PI/2);
      const deck=new T.Mesh(deckGeo,new T.MeshStandardMaterial({color:0x34322e,roughness:.96}));deck.position.y=.14;deck.castShadow=true;board.add(deck);
      const wheelMat=new T.MeshStandardMaterial({color:0xc3bba2,roughness:.8});
      for(const z of [-.27,.27]){const axle=new T.Mesh(new T.CylinderGeometry(.018,.018,.34,10),steel);axle.rotation.z=Math.PI/2;axle.position.set(0,.072,z);board.add(axle);for(const x of [-.16,.16]){const w=new T.Mesh(new T.CylinderGeometry(.052,.052,.045,12),wheelMat);w.rotation.z=Math.PI/2;w.position.set(x,.055,z);board.add(w);}}
    }
    return kit;
  }
  function finishPark(T,group){
    const cache=new Map(),batches=new Map();let before=0;
    function convert(m){if(!m||!m.isMeshToonMaterial)return m;const k=[m.color.getHex(),m.map?.uuid||'',m.side,m.transparent,m.opacity].join(':');if(cache.has(k))return cache.get(k);
      if(m.map)m.map.encoding=T.sRGBEncoding;
      const n=new T.MeshStandardMaterial({color:m.color,map:m.map,envMapIntensity:.14,roughness:m.color.getHex()===0xd4d0cc?.4:.9,metalness:m.color.getHex()===0xd4d0cc?.65:0,side:m.side,transparent:m.transparent,opacity:m.opacity});cache.set(k,n);return n;}
    function visit(o,character=false){if(!o.visible)return;character=character||!!o.userData.torso||o.userData.dynamic===true;
      if(o.isMesh&&!character&&o.material?.side===T.BackSide&&o.parent?.isMesh&&!o.material.isShaderMaterial){o.visible=false;return;}
      if(o.isMesh&&!character){before++;o.material=Array.isArray(o.material)?o.material.map(convert):convert(o.material);}
      for(const child of o.children.slice())visit(child,character);
      if(o.isMesh&&!o.isInstancedMesh&&!character&&o.visible&&o.children.every(c=>!c.visible)&&!Array.isArray(o.material)&&o.material.isMeshStandardMaterial&&o.geometry.attributes.uv&&T.BufferGeometryUtils){
        const key=o.material.uuid;if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o);
      }
    }
    group.updateMatrixWorld(true);visit(group);
    let removed=0,merged=0;
    for(const list of batches.values()){if(list.length<3)continue;
      const geos=list.map(m=>{let g=m.geometry.clone();if(g.index)g=g.toNonIndexed();g.applyMatrix4(m.matrixWorld);if(!g.attributes.uv2&&g.attributes.uv)g.setAttribute('uv2',g.attributes.uv.clone());for(const a of Object.keys(g.attributes))if(!['position','normal','uv','uv2'].includes(a))g.deleteAttribute(a);return g;});
      const g=T.BufferGeometryUtils.mergeBufferGeometries(geos,false);for(const x of geos)x.dispose();if(!g)continue;
      const m=new T.Mesh(g,list[0].material);m.castShadow=true;m.receiveShadow=true;m.name='Static park batch';group.add(m);for(const x of list){x.visible=false;removed++;}merged++;
    }
    return {staticMeshesBefore:before,hiddenIntoBatches:removed,batches:merged};
  }
  Object.assign(W,{disposeTree,buildPark,finishPark});
})(globalThis.WorldRebirth);
