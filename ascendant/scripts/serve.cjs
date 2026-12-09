const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2] || '.');
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.glb':'model/gltf-binary','.mp4':'video/mp4','.svg':'image/svg+xml','.webp':'image/webp','.hdr':'application/octet-stream'};
http.createServer((req,res)=>{
  let p;
  try {p = path.resolve(root, '.' + decodeURIComponent(new URL(req.url,'http://local').pathname));} catch {res.writeHead(400).end();return;}
  if(p!==root&&!p.startsWith(root+path.sep)){res.writeHead(403).end();return;}
  if(fs.existsSync(p)&&fs.statSync(p).isDirectory())p=path.join(p,'index.html');
  if(!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404).end('Not found');return;}
  res.writeHead(200,{'content-type':mime[path.extname(p)]||'application/octet-stream','cache-control':'no-cache'});
  fs.createReadStream(p).pipe(res);
}).listen(Number(process.argv[3]||8080),'0.0.0.0',()=>console.log('Ascendant server ready'));
