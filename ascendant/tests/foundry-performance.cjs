// Same-machine/same-view comparison. Software RAF timing is not a device FPS claim.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{spawn}=require('node:child_process'),{chromium}=require('playwright'),V=require('@sparticuz/chromium').default;
const root=path.resolve(__dirname,'..'),workspace=path.resolve(root,'../..');let server;
(async()=>{
  server=spawn(process.execPath,[path.join(root,'scripts/serve.cjs'),workspace,'8080'],{stdio:['ignore','pipe','pipe']});await new Promise((resolve,reject)=>{let errors='';server.stderr.on('data',d=>errors+=d);server.stdout.on('data',d=>{if(d.toString().includes('server ready'))resolve();});server.once('error',reject);server.once('exit',code=>reject(Error('QA server exited '+code+' '+errors)));});
  const b=await chromium.launch({executablePath:await V.executablePath(),args:[...V.args,'--enable-unsafe-swiftshader'],headless:true}),report={environment:{browser:b.version(),os:os.platform()+' '+os.release(),cpu:os.cpus()[0]?.model,renderer:'SwiftShader software rendering',viewport:[1100,720],deviceScaleFactor:1,preset:'balanced',framesPerSample:32,physicalDevice:false},samples:[],errors:[]};
  try{for(const [label,url] of [['6.1 baseline','foundry-baseline/'],['6.2 foundry','tenkoshi-source/ascendant/dist/']]){
    const c=await b.newContext({viewport:{width:1100,height:720},deviceScaleFactor:1}),p=await c.newPage();p.on('pageerror',e=>report.errors.push(e.message));p.on('console',m=>{if(m.type()==='error')report.errors.push(m.text());});await p.goto('http://127.0.0.1:8080/'+url+'?qa=1');await p.click('#btn-start-new');
    for(const ch of ['P01','P02','P03','P04','P05']){
      if(ch!=='P01')await p.evaluate(ch=>__ascendantTest.chapter(ch),ch);
      await p.waitForFunction(()=>!window.__ascendantStatus().foundry||__ascendantStatus().foundry.status!=='loading');
      await p.waitForFunction(()=>!document.getElementById('scene-reveal').getAnimations().some(a=>a.playState==='running'));
      const timing=await p.evaluate(()=>new Promise(resolve=>{const a=[];let last,count=0;function step(now){if(last!==undefined&&count>3)a.push(now-last);last=now;if(++count<36)requestAnimationFrame(step);else{a.sort((x,y)=>x-y);resolve({meanRAFms:a.reduce((x,y)=>x+y,0)/a.length,p95RAFms:a[Math.floor(a.length*.95)],frames:a.length});}}requestAnimationFrame(step);}));
      const s=await p.evaluate(()=>__ascendantStatus());report.samples.push({label,chapter:ch,...timing,render:s.render,foundry:s.foundry||null,camera:s.camera,position:s.position});console.log(label,ch,s.render.calls,'calls',Math.round(timing.meanRAFms)+'ms mean RAF');
    }await c.close();}
  }finally{fs.writeFileSync(path.join(root,'tests/results-foundry-performance.json'),JSON.stringify(report,null,2)+'\n');await b.close();server.kill();}
  if(report.errors.length)throw Error(report.errors.join('; '));
})().catch(e=>{console.error(e.stack);server?.kill();process.exitCode=1;});
