/* Original minimum rig/clip GLB used ONLY to test the asset pipeline. Not a character asset. */
const fs=require('node:fs'),path=require('node:path');
const chunks=[],views=[],accessors=[];let length=0;
function data(array,componentType,type,count,min,max){const b=Buffer.from(array.buffer);chunks.push(b);views.push({buffer:0,byteOffset:length,byteLength:b.length});length+=b.length;const pad=(4-length%4)%4;if(pad){chunks.push(Buffer.alloc(pad));length+=pad;}const a={bufferView:views.length-1,componentType,type,count};if(min)a.min=min;if(max)a.max=max;accessors.push(a);return accessors.length-1;}
const position=data(new Float32Array([-.2,0,0,.2,0,0,-.2,1.5,0,.2,1.5,0]),5126,'VEC3',4,[-.2,0,0],[.2,1.5,0]);
const normal=data(new Float32Array([0,0,1,0,0,1,0,0,1,0,0,1]),5126,'VEC3',4);
const joints=data(new Uint16Array([0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0]),5123,'VEC4',4);
const weights=data(new Float32Array([1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0]),5126,'VEC4',4);
const indices=data(new Uint16Array([0,1,2,2,1,3]),5123,'SCALAR',6);
const inv=data(new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,1,0,0,0,0,1,0,0,0,0,1,0,0,-1,0,1]),5126,'MAT4',2);
const times=data(new Float32Array([0,.5,1]),5126,'SCALAR',3,[0],[1]);
const values=data(new Float32Array([0,0,0,1,.05,0,0,Math.sqrt(1-.05*.05),0,0,0,1]),5126,'VEC4',3);
const j={asset:{version:'2.0',generator:'Original Ascendant VI pipeline test fixture'},scene:0,scenes:[{nodes:[0]}],nodes:[{name:'FixtureRoot',children:[1,3]},{name:'Hips',children:[2]},{name:'Spine',translation:[0,1,0]},{name:'FixtureMesh',mesh:0,skin:0}],skins:[{joints:[1,2],inverseBindMatrices:inv,skeleton:1}],meshes:[{primitives:[{attributes:{POSITION:position,NORMAL:normal,JOINTS_0:joints,WEIGHTS_0:weights},indices,material:0}]}],materials:[{pbrMetallicRoughness:{baseColorFactor:[.5,.6,.7,1],metallicFactor:0,roughnessFactor:.8},doubleSided:true}],animations:['idle','walk','run','skate','ollie','fall','land'].map(name=>({name,samplers:[{input:times,output:values,interpolation:'LINEAR'}],channels:[{sampler:0,target:{node:2,path:'rotation'}}]})),buffers:[{byteLength:length}],bufferViews:views,accessors};
let json=Buffer.from(JSON.stringify(j));const pad=(4-json.length%4)%4;json=Buffer.concat([json,Buffer.alloc(pad,32)]);const bin=Buffer.concat(chunks),out=Buffer.alloc(12+8+json.length+8+bin.length);out.writeUInt32LE(0x46546c67,0);out.writeUInt32LE(2,4);out.writeUInt32LE(out.length,8);out.writeUInt32LE(json.length,12);out.writeUInt32LE(0x4e4f534a,16);json.copy(out,20);const b=20+json.length;out.writeUInt32LE(bin.length,b);out.writeUInt32LE(0x004e4942,b+4);bin.copy(out,b+8);fs.mkdirSync(path.join(__dirname,'fixtures'),{recursive:true});fs.writeFileSync(path.join(__dirname,'fixtures/rig-pipeline.glb'),out);
