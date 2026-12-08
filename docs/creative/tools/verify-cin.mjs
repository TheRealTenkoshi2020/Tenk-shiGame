import { chromium } from '/workspace/tenkoshi/node_modules/playwright/index.mjs';
const tag=process.argv[2]||'eab28a3';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const V={desktop:{viewport:{width:1366,height:900}},phone:{viewport:{width:390,height:844},isMobile:true,hasTouch:true},phoneLand:{viewport:{width:844,height:390},isMobile:true,hasTouch:true}};
for(const [v,o] of Object.entries(V)){const c=await b.newContext(o);const p=await c.newPage();
await p.addInitScript(()=>{localStorage.setItem('tenkoshi.chronicle.v1',JSON.stringify({version:1,seen:['C00','C01','C02'],pending:null,music:false,volume:.5,codeDownloaded:true,samiraBonded:true,pace:'manual'}))});
await p.goto('http://127.0.0.1:8137/?test=1');await p.waitForFunction(()=>window.__atlas);await p.click('#gallery');await p.click('[data-scene="C00"]');
for(let k=0;k<3;k++){await p.waitForTimeout(400);await p.click('[data-c="next"]')}await p.waitForTimeout(900);
const r=await p.$eval('.continuity-image',e=>{const b=e.getBoundingClientRect();return {w:b.width,h:b.height,x:b.x,fit:getComputedStyle(e).objectFit,float:getComputedStyle(e).float}});console.log(v,JSON.stringify(r));
await p.screenshot({path:`/workspace/tenkoshi-shots/ui/${tag}-C00-04-${v}.png`});await c.close()}
await b.close();
