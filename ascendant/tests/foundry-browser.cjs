const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{spawn}=require('node:child_process'),{chromium}=require('playwright'),V=require('@sparticuz/chromium').default;
const root=path.resolve(__dirname,'..'),destination=process.env.TEST_ROOT||root,output=process.env.TEST_OUTPUT||path.join(root,'tests/results-foundry.json'),shotRoot='/workspace/screenshots';fs.mkdirSync(shotRoot,{recursive:true});let server;
async function run(){
  server=spawn(process.execPath,[path.join(root,'scripts/serve.cjs'),destination,'8081'],{stdio:['ignore','pipe','pipe']});await new Promise((r,j)=>{server.stdout.on('data',d=>{if(d.toString().includes('server ready'))r();});server.on('error',j);server.on('exit',c=>j(Error('QA server exited '+c)));});
  const browser=await chromium.launch({executablePath:await V.executablePath(),args:[...V.args,'--enable-unsafe-swiftshader'],headless:true}),report={designation:'Visual Rebirth / Foundry regression 6.3.0',environment:{browser:browser.version(),os:os.platform(),cpu:os.cpus()[0]?.model,renderer:'SwiftShader software rendering',physicalAndroid:false,preset:process.env.QA_PRESET||'balanced'},checks:[],scenes:[],focus:[],errors:[]};
  const status=p=>p.evaluate(()=>__ascendantStatus());
  async function check(name,fn){try{await fn();report.checks.push({name,pass:true});console.log('PASS',name);}catch(e){report.checks.push({name,pass:false,error:e.message});console.log('FAIL',name,e.message);}}
  async function settle(p){await p.waitForFunction(()=>__ascendantStatus().foundry.status!=='loading',null,{timeout:45000});await p.waitForFunction(()=>!document.getElementById('scene-reveal').getAnimations().some(a=>a.playState==='running'));await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));}
  async function advance(p,ms){const start=(await status(p)).simTime;await p.waitForFunction(([start,ms])=>__ascendantStatus().simTime>=start+ms,[start,ms],{timeout:30000});}
  async function closeDialogue(p){while(await p.locator('#dialogue-box').isVisible())await p.click('#dlg-next');}
  async function scene(p,ch){await p.evaluate(ch=>__ascendantTest.chapter(ch),ch);await settle(p);}
  async function open(options){const c=await browser.newContext(options);if(process.env.QA_PRESET)await c.addInitScript(g=>localStorage.setItem('tenkoshi_ascendant_settings_v6',JSON.stringify({graphics:g})),process.env.QA_PRESET);const p=await c.newPage();p.setDefaultTimeout(15000);p.on('pageerror',e=>report.errors.push(e.message));p.on('console',m=>{if(m.type()==='error')report.errors.push(m.text());});await p.goto('http://127.0.0.1:8081/?qa=1');await p.click('#btn-start-new');await settle(p);return {c,p};}
  try{
    for(const [label,viewport,touch] of [['desktop',{width:1100,height:720},false],['phone',{width:915,height:412},true]]){
      const {c,p}=await open({viewport,hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
      for(const [ch,count] of [['P01',10],['P02',3],['P03',6],['P04',6],['P05',14]]){
        if(ch!=='P01')await scene(p,ch);
        await check(label+' '+ch+' GLBs, materials, batches and layout',async()=>{const s=await status(p);assert.equal(s.foundry.status,'ready',JSON.stringify(s.foundry.failures));assert.equal(s.foundry.placements.length,count);assert.ok(s.foundry.batches>0&&s.foundry.batches<=16);assert.ok(s.render.calls>0);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);});
        report.scenes.push({viewport:label,...await status(p)});if(!process.env.SKIP_SCREENSHOTS)await p.screenshot({path:path.join(shotRoot,'foundry-'+label+'-'+ch+'.png'),timeout:45000});
      }
      if(label==='desktop'){
        await check('practice pad has a matching physical landing surface',async()=>{await scene(p,'P01');await p.evaluate(()=>{__ascendantTest.warp(7,12.3);__ascendantTest.resetCamera();});await p.keyboard.down('w');await advance(p,200);await p.keyboard.press('Space');await p.keyboard.up('w');await p.keyboard.down('b');await advance(p,1100);await p.keyboard.up('b');const s=await status(p);assert.ok(s.grounded);assert.ok(Math.abs(s.position[1]-.3225)<.035,JSON.stringify(s.position));});
        await check('service-street controller still stops and recolors the imported moving drone',async()=>{await scene(p,'P05');await closeDialogue(p);await p.evaluate(()=>__ascendantTest.interact('city_message'));await closeDialogue(p);await p.evaluate(()=>{__ascendantTest.warp(0,-8,2);__ascendantTest.interact('service');});await closeDialogue(p);assert.ok((await p.locator('#objective-text').textContent()).includes('malfunctioning drone'));const before=(await status(p)).foundry.signals['service-drone'];await p.evaluate(()=>__ascendantTest.warp(7,5.15));await advance(p,100);await p.keyboard.press('e');await closeDialogue(p);assert.ok((await p.locator('#objective-text').textContent()).includes('public broadcast'));assert.notEqual((await status(p)).foundry.signals['service-drone'],before);});
        const focus=[['P01',[-16,-5.8],.1,.27,'park-furnishings'],['P03',[-7,-1.5],.2,.32,'assessment-corner'],['P04',[6.5,-1.4],-Math.PI/2,.34,'workshop-services'],['P05',[5,5],0,.28,'service-drone']];
        for(const [ch,pos,yaw,pitch,name] of focus){await scene(p,ch);await closeDialogue(p);await p.evaluate(([pos,yaw,pitch])=>{__ascendantTest.warp(...pos);__ascendantTest.orbit(yaw,pitch);},[pos,yaw,pitch]);await advance(p,200);if(!process.env.SKIP_SCREENSHOTS)await p.screenshot({path:path.join(shotRoot,'foundry-detail-'+name+'.png'),timeout:45000});report.focus.push({name,...await status(p)});}
        await check('repeated visits reuse downloads and stabilize rendered resources',async()=>{const samples=[];for(let i=0;i<3;i++){for(const ch of ['P01','P02','P03','P04','P05']){await scene(p,ch);await closeDialogue(p);}samples.push((await status(p)));}assert.equal(samples[1].foundry.networkRequests,26);assert.equal(samples[2].foundry.networkRequests,26);assert.equal(samples[1].render.geometries,samples[2].render.geometries);assert.equal(samples[1].render.textures,samples[2].render.textures);report.resourceRevisits=samples.map(s=>({render:s.render,foundry:s.foundry}));});
      }
      await c.close();
    }
    await check('late downloads cannot populate a later chapter',async()=>{
      const c=await browser.newContext({viewport:{width:900,height:600}}),p=await c.newPage();let release;const gate=new Promise(r=>release=r);let seen=false;
      await c.route('**/models/bike_rack.glb',async route=>{seen=true;await gate;await route.continue();});await p.goto('http://127.0.0.1:8081/?qa=1');await p.click('#btn-start-new');await p.waitForFunction(()=>__ascendantStatus().foundry.status==='loading');await scene(p,'L04');release();await p.waitForTimeout(700);const s=await status(p);assert.equal(s.chapter,'L04');assert.equal(s.foundry.status,'not-applicable');assert.equal(s.foundry.placements.length,0);assert.ok(seen);await c.close();
    });
    await check('one missing prop preserves the playable level and successful imports',async()=>{
      const c=await browser.newContext({viewport:{width:900,height:600}}),p=await c.newPage();await c.route('**/models/manual_pad.glb',route=>route.abort());await p.goto('http://127.0.0.1:8081/?qa=1');await p.click('#btn-start-new');await settle(p);const s=await status(p);assert.equal(s.foundry.status,'partial');assert.equal(s.foundry.placements.length,9);assert.equal(s.foundry.failures[0].asset,'manual_pad');await p.keyboard.down('w');await advance(p,200);await p.keyboard.up('w');assert.ok((await status(p)).velocity[2]<-.2);await c.close();
    });
    await check('happy-path browser has no console or asset-loading errors',async()=>assert.deepEqual(report.errors,[]));
  }finally{fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');await browser.close();}
  console.log(JSON.stringify({passed:report.checks.filter(x=>x.pass).length,total:report.checks.length,errors:report.errors,output}));if(report.checks.some(x=>!x.pass))process.exitCode=1;
}
run().catch(e=>{console.error(e.stack);process.exitCode=1;}).finally(()=>server?.kill());
