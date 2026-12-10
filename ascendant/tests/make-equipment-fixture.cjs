/* Original minimal NON-skinned box GLB used ONLY to test equipment intake (headphones/tails/board roles). */
const fs=require('node:fs'),path=require('node:path');
const p=new Float32Array([-.1,0,-.1, .1,0,-.1, .1,.1,-.1, -.1,.1,-.1, -.1,0,.1, .1,0,.1, .1,.1,.1, -.1,.1,.1]);
const idx=new Uint16Array([0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,3,7,6,3,6,2,1,2,6,1,6,5,0,4,7,0,7,3]);
const bin=Buffer.concat([Buffer.from(p.buffer),Buffer.from(idx.buffer)]);const binPad=Buffer.concat([bin,Buffer.alloc((4-bin.length%4)%4)]);
const json={asset:{version:'2.0',generator:'Tenkoshi QA equipment fixture'},scene:0,scenes:[{nodes:[0]}],nodes:[{name:'QAEquipmentBox',mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0},indices:1,material:0}]}],materials:[{name:'QAEquipment',pbrMetallicRoughness:{baseColorFactor:[.2,.2,.22,1],metallicFactor:0,roughnessFactor:.8}}],
 accessors:[{bufferView:0,componentType:5126,type:'VEC3',count:8,min:[-.1,0,-.1],max:[.1,.1,.1]},{bufferView:1,componentType:5123,type:'SCALAR',count:36}],
 bufferViews:[{buffer:0,byteOffset:0,byteLength:p.byteLength},{buffer:0,byteOffset:p.byteLength,byteLength:idx.byteLength}],buffers:[{byteLength:binPad.length}]};
let js=Buffer.from(JSON.stringify(json));js=Buffer.concat([js,Buffer.alloc((4-js.length%4)%4,0x20)]);
const total=12+8+js.length+8+binPad.length,h=Buffer.alloc(12);h.writeUInt32LE(0x46546c67,0);h.writeUInt32LE(2,4);h.writeUInt32LE(total,8);
const c1=Buffer.alloc(8);c1.writeUInt32LE(js.length,0);c1.writeUInt32LE(0x4e4f534a,4);const c2=Buffer.alloc(8);c2.writeUInt32LE(binPad.length,0);c2.writeUInt32LE(0x004e4942,4);
fs.writeFileSync(path.join(__dirname,'fixtures/equipment-box.glb'),Buffer.concat([h,c1,js,c2,binPad]));console.log('equipment fixture',total,'bytes');
