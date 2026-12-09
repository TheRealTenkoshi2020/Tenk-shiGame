// Access receipt is transient and must never be committed. Reports omit its token.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),os=require('node:os'),assert=require('node:assert/strict'),{chromium}=require('playwright'),V=require('@sparticuz/chromium').default;
const root=path.resolve(__dirname,'..'),receipt=JSON.parse(fs.readFileSync(process.env.VERIFY_ACCESS_FILE,'utf8')),manifest=JSON.parse(fs.readFileSync(path.join(root,'dist/build-manifest.json'),'utf8'));
(async()=>{
  const rawProxy=process.env.HTTPS_PROXY||process.env.HTTP_PROXY,launch={executablePath:await V.executablePath(),args:[...V.args,'--enable-unsafe-swiftshader'],headless:true};
  if(rawProxy){const u=new URL(rawProxy);launch.proxy={server:u.origin,username:decodeURIComponent(u.username),password:decodeURIComponent(u.password)};}
  const browser=await chromium.launch(launch),report={designation:'Visual Rebirth / 6.3.0',deployment:receipt.url,runtimeCommit:receipt.commit,environment:{browser:browser.version(),cpu:os.cpus()[0]?.model,renderer:'Chromium / SwiftShader',physicalDevice:false},hashes:[],scenes:[],errors:[]};
  try{
    for(const [label,viewport,touch] of [['desktop',{width:1100,height:720},false],['phone',{width:915,height:412},true]]){
      const c=await browser.newContext({viewport,hasTouch:touch,isMobile:touch,deviceScaleFactor:1,ignoreHTTPSErrors:true}),p=await c.newPage();p.setDefaultTimeout(30000);p.on('pageerror',e=>report.errors.push(e.message));p.on('console',m=>{if(m.type()==='error')report.errors.push(m.text());});
      const response=await p.goto(receipt.shareableUrl);assert.equal(response.status(),200);await p.waitForSelector('#btn-start-new');await p.goto(receipt.url+'?qa=1');await p.click('#btn-start-new');
      for(const [chapter,count] of [['P01',10],['P02',3],['P03',6],['P04',6]]){
        if(chapter!=='P01')await p.evaluate(ch=>__ascendantTest.chapter(ch),chapter);
        await p.waitForFunction(()=>__ascendantStatus().foundry.status!=='loading'&&__ascendantStatus().visual.pending===0&&__ascendantStatus().assets.bundled,null,{timeout:90000});await p.waitForFunction(()=>!document.getElementById('scene-reveal').getAnimations().some(a=>a.playState==='running'));await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
        const s=await p.evaluate(()=>__ascendantStatus());assert.equal(s.foundry.status,'ready');assert.equal(s.foundry.placements.length,count);assert.ok(s.render.calls>0);assert.equal(s.visual.chapter,chapter);assert.deepEqual(s.visual.errors,[]);assert.deepEqual(s.character.errors,[]);assert.ok(s.visual.appliedMaterials>0);assert.ok(s.assets.triangles>15000);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);report.scenes.push({viewport:label,...s});
        fs.mkdirSync('/workspace/screenshots',{recursive:true});await p.screenshot({path:'/workspace/screenshots/visual-deployed-'+label+'-'+chapter+'.png',timeout:60000});console.log('Verified deployed',label,chapter);
      }
      if(label==='desktop'){
        const deployedManifest=await c.request.get(receipt.url+'build-manifest.json');assert.deepEqual(await deployedManifest.json(),manifest);
        report.receipt={runtimeCommit:receipt.commit,branch:receipt.branch,deploymentId:receipt.deploymentId,manifestVersion:manifest.version};assert.equal(manifest.version,'6.3.0');
        const entries=Object.entries(manifest.files);
        for(let i=0;i<entries.length;i+=6){const results=await Promise.allSettled(entries.slice(i,i+6).map(async([name,expected])=>{const r=await c.request.get(receipt.url+name);assert.equal(r.status(),200,name);const actual=crypto.createHash('sha256').update(await r.body()).digest('hex');assert.equal(actual,expected,name);return {file:name,sha256:actual};}));for(const r of results){if(r.status==='rejected')throw r.reason;report.hashes.push(r.value);}}
      }
      await c.close();
    }
    assert.deepEqual(report.errors,[]);report.pass=true;console.log('Verified',report.hashes.length,'runtime hashes; 8 deployed scene views; clean console');
  }finally{fs.writeFileSync(path.join(root,'tests/results-visual-deployment.json'),JSON.stringify(report,null,2)+'\n');await browser.close();}
})().catch(e=>{console.error(String(e.stack||e).replace(/_vercel_share=[^\s"']+/g,'_vercel_share=[temporary-access]'));process.exitCode=1;});
