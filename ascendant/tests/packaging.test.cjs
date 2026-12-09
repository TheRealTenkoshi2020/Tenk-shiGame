const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),{spawnSync}=require('node:child_process');
test('repeated static builds have identical, verifiable non-recursive manifests',()=>{
  // Exercise the actual builder in an isolated temporary fixture so running tests cannot disrupt a playtest server.
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ascendant-pack-'));
  try{for(const name of ['src','assets','vendor','scripts'])fs.mkdirSync(path.join(dir,name));fs.copyFileSync(path.join(__dirname,'../scripts/build.cjs'),path.join(dir,'scripts/build.cjs'));for(const name of ['index.html','src/a.js','assets/a.json','vendor/a.js'])fs.writeFileSync(path.join(dir,name),name);
    const run=()=>{const r=spawnSync(process.execPath,[path.join(dir,'scripts/build.cjs')]);assert.equal(r.status,0,r.stderr.toString());return JSON.parse(fs.readFileSync(path.join(dir,'dist/build-manifest.json'),'utf8'));};
    const a=run(),b=run();assert.deepEqual(a,b);assert.equal('build-manifest.json' in b.files,false);for(const [name,hash] of Object.entries(b.files))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,'dist',name))).digest('hex'),hash);
    fs.writeFileSync(path.join(dir,'dist/stale.js'),'obsolete');run();assert.equal(fs.existsSync(path.join(dir,'dist/stale.js')),false);
  }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
