import { chromium } from '/workspace/tenkoshi/node_modules/playwright/index.mjs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
for(const [v,vp] of [['phoneLand',{width:844,height:390}],['phone',{width:390,height:844}]]){
const c=await b.newContext({viewport:vp,isMobile:true,hasTouch:true});const p=await c.newPage();
await p.addInitScript(()=>{localStorage.setItem('tenkoshi.chronicle.v1',JSON.stringify({version:1,seen:['C00','C01','C02'],pending:null,music:false,volume:.5,codeDownloaded:false,samiraBonded:false,pace:'manual'}))});
await p.goto('http://127.0.0.1:8137/?test=1');await p.waitForFunction(()=>window.__atlas);await p.evaluate(()=>{__atlas.start(0);__atlas.play()});await p.waitForTimeout(400);
const cdp=await c.newCDPSession(p);
const at=async a=>{const bb=await (await p.$(`[data-action="${a}"]`)).boundingBox();return {x:bb.x+bb.width/2,y:bb.y+bb.height/2}};
const R=await at('right'),Jp=await at('jump'),S=await at('attack');
const x0=await p.evaluate(()=>__atlas.state().w.player.x);
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:R.x,y:R.y,id:1}]});await p.waitForTimeout(1200);
const x1=await p.evaluate(()=>__atlas.state().w.player.x);
// simultaneous second finger: jump while holding right
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:R.x,y:R.y,id:1},{x:Jp.x,y:Jp.y,id:2}]});await p.waitForTimeout(150);
const air=await p.evaluate(()=>{const w=__atlas.state().w;return {y:w.player.y,ground:w.player.ground}});
await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[{x:R.x,y:R.y,id:1}]});await p.waitForTimeout(100);
await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(500);
const x2=await p.evaluate(()=>__atlas.state().w.player.x);await p.waitForTimeout(500);const x3=await p.evaluate(()=>__atlas.state().w.player.x);
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:S.x,y:S.y,id:3}]});await p.waitForTimeout(60);const atk=await p.evaluate(()=>__atlas.state().w.player.attack);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
const stage=await p.$eval('#screen',e=>{const r=e.getBoundingClientRect();return {w:Math.round(r.width),h:Math.round(r.height)}});
console.log(v,JSON.stringify({x0,x1,air,x2,x3,attackTimer:atk,stage,btn:R}));await c.close()}
await b.close();
