import { chromium } from '/workspace/tenkoshi/node_modules/playwright/index.mjs';
const ids=process.argv[2].split(',');
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1366,height:900}});
await p.addInitScript(()=>{localStorage.setItem('tenkoshi.chronicle.v1',JSON.stringify({version:1,seen:['C00','C01','C02'],pending:null,music:false,volume:.5,codeDownloaded:true,samiraBonded:true,pace:'manual'}))});
await p.goto('http://127.0.0.1:8137/?test=1');await p.waitForFunction(()=>window.__atlas);
const cins=(await import('/workspace/tenkoshi/src/game/atlas/cinematics-live.js')).cinematics;
for(const id of ids){const s=cins.find(x=>x.id===id);if(await p.$('#gallery'))await p.click('#gallery');await p.click(`[data-scene="${id}"]`);await p.waitForTimeout(800);
 for(let k=0;k<s.shots.length;k++){
  for(let tries=0;tries<10;tries++){const prog=await p.$eval('[data-c="progress"]',e=>e.textContent);const cur=Number(prog.split('/')[0]);if(cur===k+1)break;if(cur<k+1)await p.click('[data-c="next"]');else await p.click('[data-c="prev"]');await p.waitForTimeout(250)}
  await p.waitForFunction(()=>document.querySelector('.continuity-loading').hidden&&document.querySelector('.continuity-image').style.opacity==='1',{timeout:5000}).catch(()=>{});await p.waitForTimeout(300);
  const cap=await p.$eval('.chronicle-caption',e=>e.innerText.replace(/\n/g,' '));const prog=await p.$eval('[data-c="progress"]',e=>e.textContent);
  console.log(s.shots[k].id,prog,cap.slice(0,90));
  await (await p.$('.chronicle-media')).screenshot({path:`/workspace/tenkoshi-shots/cinematics/${s.shots[k].id}.png`});}
 await p.click('[data-c="skip"]');await p.waitForTimeout(300);}
await p.screenshot({path:'/workspace/tenkoshi-shots/ui/gallery-after-replay.png'});await b.close();
