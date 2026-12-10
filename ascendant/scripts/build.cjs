const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname,'..');
const out=path.join(root,'dist');fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
// Reference-only originals (owner uploads) stay in the repository but never ship in the runtime build.
const sourceOnly=new Set([path.join(root,'assets','reference','owner-upload-2026-12-09')]);
for(const name of ['index.html','src','assets','vendor'])fs.cpSync(path.join(root,name),path.join(out,name),{recursive:true,filter:src=>!sourceOnly.has(src)});
const files={};
function visit(p){for(const n of fs.readdirSync(p)){const f=path.join(p,n);if(fs.statSync(f).isDirectory())visit(f);else files[path.relative(out,f)]=crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');}}
visit(out);fs.writeFileSync(path.join(out,'build-manifest.json'),JSON.stringify({designation:'Ascendant VI — Kitsune Foundry: Canonical Motion & Performance',version:'6.4.0',files},null,2)+'\n');
console.log('Static build:',Object.keys(files).length,'files; all runtime dependencies local.');
