const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(m[1].trim())new vm.Script(m[1]);
for(const f of fs.readdirSync(path.join(root,'src')))if(f.endsWith('.js'))new vm.Script(fs.readFileSync(path.join(root,'src',f),'utf8'),{filename:f});
for(const src of html.matchAll(/(?:src|href)="([^"#]+\.(?:js|css))"/g))if(!fs.existsSync(path.join(root,src[1])))throw Error('Missing '+src[1]);
console.log('JavaScript syntax and local import checks passed (JavaScript project, no TypeScript compiler).');
